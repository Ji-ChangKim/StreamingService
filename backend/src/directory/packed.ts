import { normalizeStreamerQuery as normalize } from '../../../shared/statisticsStreamerSearch';

// R2 offsets are bytes, ordinals address 128-row JSON blocks inside a pack.
// The low seven bits of a posting hold its UTF-16 position in the normalized name.
export type Row = [key: string, name: string];
export type Span = [offset: number, length: number];
export type Posting = [offset: number, length: number, bitmap: number, count: number];
export interface Manifest {
  count: number;
  blocks: Span[][];
  tokens: Record<number, Posting>;
}
export const PARTS = 256;
export const BINS = 32;
const STRIDE = 8192;
const BLOCK = 128;
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: false });
export const encode = (value: unknown) => encoder.encode(JSON.stringify(value));
export const decode = <T>(bytes: ArrayBuffer | Uint8Array): T => JSON.parse(decoder.decode(bytes));
export const bin = (key: number) => Math.imul(key, 0x9e3779b1) >>> 27;
// Release owned R2 buffers as soon as their last consumer finishes. Waiting
// for a heap collection can keep several completed index bins resident.
export function release(buffer: ArrayBufferLike) {
  if (buffer instanceof ArrayBuffer && buffer.byteLength) {
    (buffer as ArrayBuffer & { transfer?(size: number): ArrayBuffer }).transfer?.(0);
  }
}
export function partition(key: string): number {
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
  return hash >>> 24;
}

function pack(parts: (Uint8Array | Uint32Array)[]) {
  const bytes = new Uint8Array(parts.reduce((sum, p) => sum + p.byteLength, 0));
  const spans: Span[] = [];
  let offset = 0;
  for (const p of parts) {
    spans.push([offset, p.byteLength]);
    bytes.set(new Uint8Array(p.buffer, p.byteOffset, p.byteLength), offset);
    offset += p.byteLength;
  }
  return { bytes, spans };
}

// A single character uses channel ordinals. Adjacent pairs additionally retain
// position so repeated terms like "aaaaaa" do not force thousands of JSON reads.
export function mapPart(part: number, rows: Row[], scratch: Uint32Array = new Uint32Array(640000),
  original?: { bytes: Uint8Array; spans: Span[] }) {
  if (rows.length > STRIDE) throw new Error('directory partition overflow');
  const blocks: Uint8Array[] = [];
  const positions = new Map<number, number>();
  const names = rows.map(row => normalize(row[1]));
  const sizes = new Uint32Array(BINS);
  // First count postings, then reuse the counts as write cursors.
  function visit(write: boolean) {
    let units = 0;
    function add(key: number, value: number) {
      const pos = positions.get(key) ?? 0;
      if (write) scratch[pos] = value;
      else sizes[bin(key)] += pos ? 1 : 3;
      positions.set(key, pos + 1);
    }
    for (let i = 0; i < names.length; i++) {
      const ordinal = part * STRIDE + i;
      const s = names[i];
      units += s.length;
      if (units > 160000) throw new Error('directory name budget exceeded');
      for (let j = 0; j < s.length; j++) {
        const c = s.charCodeAt(j);
        if (s.indexOf(s[j]) === j) add(c, ordinal);
        if (j) add(s.charCodeAt(j - 1) * 65536 + c, ordinal * 128 + j - 1);
      }
    }
  }
  visit(false);
  const offsets = new Uint32Array(BINS);
  const spans: Span[] = [];
  let words = 0;
  for (let b = 0; b < BINS; b++) {
    offsets[b] = words;
    spans.push([words * 4, sizes[b] * 4]);
    words += sizes[b];
  }
  if (words > scratch.length) throw new Error('directory posting budget');
  positions.forEach((count,key) => {
    const b = bin(key);
    scratch[offsets[b]++] = key;
    scratch[offsets[b]++] = count;
    positions.set(key, offsets[b]);
    offsets[b] += count;
  });
  visit(true);
  if (!original) {
    for (let i = 0; i < rows.length; i += BLOCK) blocks.push(encode(rows.slice(i, i + BLOCK)));
  }
  return { data: original ?? pack(blocks), stage: { spans, bytes: new Uint8Array(scratch.buffer,0,words*4) } };
}

export async function reduceBin(ranges: Span[], read: (part: number, span: Span) => Promise<ArrayBuffer>) {
  if (ranges.reduce((sum, r) => sum + r[1], 0) > 9 * 1024 * 1024) throw new Error('directory bin overflow');
  const groups = new Map<number, { count: number; cursor: number; bitmap: boolean }>();
  const parts: Uint32Array[] = [];
  // Retain one view per partition, never one per token per partition.
  for (let i = 0; i < ranges.length; i += 4) {
    const chunk = await Promise.all(ranges.slice(i, i + 4).map((r, j) => r[1] ? read(i + j, r) : null));
    for (const buf of chunk) {
      if (!buf) continue;
      const view = new Uint32Array(buf);
      parts.push(view);
      for (let j = 0; j < view.length;) {
        const k = view[j++], length = view[j++];
        if (!length || j + length > view.length) throw new Error('invalid directory stage');
        const group = groups.get(k);
        if (group) group.count += length;
        else groups.set(k, { count: length, cursor: 0, bitmap: false });
        j += length;
      }
    }
  }
  const tokens: Record<number, Posting> = {};
  let words = 0;
  groups.forEach((group,key) => {
    group.bitmap = key < 65536 && group.count > STRIDE * PARTS / 32;
    const length = group.bitmap ? STRIDE * PARTS / 32 : group.count;
    group.cursor = words;
    tokens[key] = [words * 4, length * 4, Number(group.bitmap), group.count];
    words += length;
  });
  const values = new Uint32Array(words);
  for (const part of parts) {
    for (let i = 0; i < part.length;) {
      const group = groups.get(part[i++])!;
      const length = part[i++];
      const end = i + length;
      if (group.bitmap) {
        while (i < end) {
          const n = part[i++];
          values[group.cursor + (n >>> 5)] |= 1 << (n & 31);
        }
      } else {
        while (i < end) values[group.cursor++] = part[i++];
      }
    }
    release(part.buffer);
  }
  return { tokens, bytes: new Uint8Array(values.buffer) };
}

function* ordinals(a: Uint32Array, bitmap: number) {
  if (!bitmap) { yield* a; return; }
  for (let i = 0; i < a.length; i++) {
    let bits = a[i];
    while (bits) {
      yield i * 32 + 31 - Math.clz32(bits & -bits);
      bits &= bits - 1;
    }
  }
}

function contains(a: Uint32Array, x: number) {
  let l = 0, h = a.length;
  while (l < h) {
    const m = (l + h) >>> 1;
    if (a[m] < x) l = m + 1;
    else h = m;
  }
  return a[l] === x;
}

type Read = (key: string, span: Span) => Promise<ArrayBuffer>;

// Combine adjacent ranges on the same object. Never fetch the whole index.
async function readGrouped(items: Map<number, Span>, read: Read, keyOf: (id: number) => string) {
  const byKey = new Map<string, number[]>();
  const output = new Map<number, ArrayBuffer>();
  for (const id of items.keys()) {
    const key = keyOf(id);
    const list = byKey.get(key) ?? [];
    list.push(id);
    byKey.set(key, list);
  }
  for (const [key, ids] of byKey) {
    ids.sort((a, b) => items.get(a)![0] - items.get(b)![0]);
    for (let i = 0; i < ids.length;) {
      const start = items.get(ids[i])![0];
      let end = start, j = i;
      while (j < ids.length) {
        const [pos, length] = items.get(ids[j])!;
        if (pos - end > 24576) break;
        end = pos + length;
        j++;
      }
      const buf = await read(key, [start, end - start]);
      for (; i < j; i++) {
        const [pos, length] = items.get(ids[i])!;
        output.set(ids[i], pos === start && length === buf.byteLength ? buf : buf.slice(pos - start, pos - start + length));
      }
    }
  }
  return output;
}

export async function lookup(manifest: Manifest, query: string, read: Read, accept: (row: Row) => boolean) {
  const q = normalize(query);
  if (!q || q.includes('\0')) return [];
  const terms: { key: number; pos: number; posting: Posting }[] = [];
  const ranges = new Map<number, Span>();
  for (let pos = 0; pos < Math.max(1, q.length - 1); pos++) {
    const key = q.length === 1 ? q.charCodeAt(0) : q.charCodeAt(pos) * 65536 + q.charCodeAt(pos + 1);
    const posting = manifest.tokens[key];
    if (!posting) return [];
    terms.push({ key, pos, posting });
    ranges.set(key, [posting[0], posting[1]]);
  }
  terms.sort((a,b) => a.posting[3] - b.posting[3]);
  const [first, ...rest] = terms;
  const buffers = await readGrouped(ranges, read, k => 'index/' + bin(k));
  const lists = new Map<number, Uint32Array>();
  for (const [key, buf] of buffers) lists.set(key, new Uint32Array(buf));
  const hits: Row[] = [];
  const pending: number[] = [];
  async function resolve() {
    const blocks = new Map<number, Span>();
    for (const i of pending) {
      const part = Math.floor(i / STRIDE);
      blocks.set(Math.floor(i / BLOCK), manifest.blocks[part][Math.floor((i % STRIDE) / BLOCK)]);
    }
    const data = await readGrouped(blocks, read, b => 'data/' + Math.floor(b * BLOCK / STRIDE));
    const rows = new Map<number, Row[]>();
    for (const [b, bytes] of data) rows.set(b, decode<Row[]>(bytes));
    for (const i of pending) {
      const row = rows.get(Math.floor(i / BLOCK))![i % BLOCK];
      if (normalize(row[1]).includes(q) && accept(row)) hits.push(row);
    }
    pending.length = 0;
  }
  let last = -1;
  for (const value of ordinals(lists.get(first.key)!, first.posting[2])) {
    const id = q.length === 1 ? value : value >>> 7;
    if (id === last || (q.length > 1 && (value & 127) < first.pos)) continue;
    if (!rest.every(t => contains(lists.get(t.key)!, value - first.pos + t.pos))) continue;
    last = id;
    pending.push(id);
    if (pending.length === 8 - hits.length) await resolve();
    if (hits.length === 8) break;
  }
  if (pending.length) await resolve();
  return hits;
}
