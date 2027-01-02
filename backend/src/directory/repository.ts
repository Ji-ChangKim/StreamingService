import { normalizeStreamerQuery } from '../../../shared/statisticsStreamerSearch';
import { encode, lookup, release, type Manifest, type Row, type Span } from './packed';

export const PREFIX = 'directory/v1/';
export const DAY = 86400000;
export type Change = [key: string, name: string | null, observed: number];
export interface Head {
  active: string | null;
  previous: string | null;
  builtAt: number;
  delta: Change[];
}
export const emptyHead = (): Head => ({ active: null, previous: null, builtAt: 0, delta: [] });
export const generation = (id: string) => PREFIX + 'build/' + id + '/';

export function valid(key: string, name: string) {
  return /^(CHZZK:[0-9a-f]{32}|SOOP:[a-z0-9_]{1,64})$/.test(key) &&
    typeof name === 'string' && name.length <= 80 && !/[\u0000-\u001f\u007f]/.test(name) && !!normalizeStreamerQuery(name);
}

export async function getJson<T>(bucket: R2Bucket, key: string, max = 4_000_000) {
  const obj = await bucket.get(key);
  if (!obj) return null;
  if (obj.size > max) throw new Error('directory object too large');
  return { data: await obj.json<T>(), etag: obj.etag };
}

export async function replace(bucket: R2Bucket, key: string, value: unknown, etag?: string) {
  const bytes = encode(value);
  if (bytes.length > 4_000_000) throw new Error('directory checkpoint too large');
  const onlyIf = etag ? { etagMatches: etag } : { etagDoesNotMatch: '*' };
  const saved = await bucket.put(key, bytes, { onlyIf });
  release(bytes.buffer);
  if (!saved) throw new Error('directory write conflict');
  return saved.etag;
}

export async function range(bucket: R2Bucket, key: string, [offset, length]: Span) {
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(length) || length <= 0 || length > 9 * 1024 ** 2) {
    throw new Error('directory invalid range');
  }
  const obj = await bucket.get(key, { range: { offset, length } });
  if (!obj) throw new Error('directory file missing');
  const data = await obj.arrayBuffer();
  if (data.byteLength !== length) throw new Error('directory incomplete read');
  return data;
}

function applyChanges(byId: Map<string, Change>, incoming: Change[]) {
  for (const row of incoming) {
    const [key, name, at] = row;
    if (!valid(key, name ?? 'deleted') || !Number.isSafeInteger(at)) throw new Error('invalid directory change');
    const old = byId.get(key);
    if (!old || old[2] < at || (old[2] === at && name === null)) byId.set(key, row);
  }
}

export function mergeChanges(current: Change[], incoming: Change[]) {
  const byId = new Map(current.map(row => [row[0], row]));
  applyChanges(byId, incoming);
  return [...byId.values()];
}

// New discoveries come only from server-verified platform responses, never from
// a client-supplied name, URL or registration request. One immutable input per batch.
export async function enqueue(bucket: R2Bucket, rows: Row[], now: number) {
  const changes: Change[] = rows.filter(([k,n]) => valid(k,n)).map(([k,n]) => [k,n,now]);
  if (!changes.length) return;
  await bucket.put(PREFIX + 'inbox/' + now + '-' + crypto.randomUUID(), encode(changes));
}

export async function drain(bucket: R2Bucket) {
  const objects = (await bucket.list({ prefix: PREFIX + 'inbox/', limit: 80 })).objects;
  if (!objects.length) return;
  const key = PREFIX + 'head';
  const old = await getJson<Head>(bucket, key);
  const head = old?.data ?? emptyHead();
  const done: string[] = [];
  const byId = new Map(head.delta.map(row => [row[0],row]));
  let bytes = 0;
  for (const obj of objects) {
    if (bytes + obj.size > 3500000) break;
    bytes += obj.size;
    const item = await getJson<Change[]>(bucket, obj.key);
    if (!item) continue;
    const additions = new Set(item.data.filter(([key]) => !byId.has(key)).map(([key]) => key));
    if (byId.size + additions.size > 20000) break; // leave the rest queued until compaction
    applyChanges(byId, item.data);
    done.push(obj.key);
  }
  if (!done.length) throw new Error('directory inbox backpressure');
  await replace(bucket, key, { ...head, delta: [...byId.values()] }, old?.etag);
  // If the acknowledgement is lost, the next pass replays these same versions.
  await bucket.delete(done);
}

let cached: { bucket: R2Bucket; id: string; manifest: Manifest } | undefined;
// The collector and portal run separately. Keep only parsed, read-only data
// across requests, never a response stream, request-specific filter or promise.
type Overlay = {
  bucket: R2Bucket; until: number; active: string | null; previous: string | null;
  names: Map<string, string | null>; normalized: string[];
};
let overlay: Overlay | undefined;
async function readOverlay(bucket: R2Bucket) {
  if (overlay?.bucket === bucket && Date.now() < overlay.until) return overlay;
  const head = (await getJson<Head>(bucket, PREFIX + 'head'))?.data;
  if (!head) return;
  const names = new Map(head.delta.map(([key, name]) => [key, name]));
  overlay = {
    bucket, until: Date.now() + 30000, active: head.active, previous: head.previous, names,
    normalized: Array.from(names.values(), name => name ? normalizeStreamerQuery(name) : ''),
  };
  return overlay;
}
async function searchVersion(bucket: R2Bucket, id: string, q: string, accept: (row: Row) => boolean) {
  const prefix = generation(id);
  if (!cached || cached.bucket !== bucket || cached.id !== id) {
    const result = await getJson<Manifest>(bucket, prefix + 'manifest');
    if (!result) throw new Error('directory manifest missing');
    cached = { bucket, id, manifest: result.data };
  }
  let bytes = 0, calls = 0;
  return lookup(cached.manifest, q, (key, span) => {
    bytes += span[1];
    if (++calls > 36 || bytes > 8 * 1024 ** 2) throw new Error('directory read budget');
    return range(bucket, prefix + key, span);
  }, accept);
}

export async function searchDirectory(bucket: R2Bucket, query: string, platform: 'ALL' | 'SOOP' | 'CHZZK') {
  const q = normalizeStreamerQuery(query);
  if (!q) return [];
  const head = await readOverlay(bucket);
  if (!head) return [];
  const matches = (key: string) => platform === 'ALL' || key.startsWith(platform + ':');
  let delta = head.names;
  const accept = ([key]: Row) => !delta.has(key) && matches(key);
  let rows: Row[] = [];
  if (head.active) {
    try {
      rows = await searchVersion(bucket, head.active, q, accept);
    } catch (e) {
      console.warn('[Directory] active index unavailable', String(e));
      if (head.previous) {
        const backup = await getJson<Change[]>(bucket, generation(head.active) + 'merged');
        if (backup) {
          delta = new Map(delta);
          for (const [key,name] of backup.data) if (!delta.has(key)) delta.set(key,name);
          rows = await searchVersion(bucket, head.previous, q, accept);
        }
      }
    }
  }
  const recent: Row[] = [];
  let i = 0;
  for (const [key, name] of delta) {
    const normalized = head.normalized[i++] ?? (name ? normalizeStreamerQuery(name) : '');
    if (name && matches(key) && normalized.includes(q)) recent.push([key,name]);
  }
  return [...recent.slice(-8), ...rows];
}
