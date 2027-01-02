import { BINS, PARTS, decode, encode, mapPart, partition, reduceBin, release, type Manifest, type Row, type Span } from './packed';
import { DAY, PREFIX, generation, getJson, range, replace, type Change, type Head } from './repository';

interface Job {
  id: string;
  parent: string | null;
  frozen: Change[];
  mapped?: boolean;
  stage: Span[][];
  nextBin: number;
  manifest: Manifest;
  checks: [string, string][];
  verified: number;
}

const jobKey = PREFIX + 'job';
const headKey = PREFIX + 'head';
let spareWorkspace: Uint32Array | undefined;
// One outstanding lease, validated against R2 even on a warm isolate. A
// different isolate (or an interrupted step) simply reloads the checkpoint.
let checkpoint: { data: Job; etag: string } | undefined;

async function resume(bucket: R2Bucket) {
  const cached = checkpoint;
  checkpoint = undefined;
  if (cached && (await bucket.head(jobKey))?.etag === cached.etag) return cached;
  const old = await getJson<Job>(bucket, jobKey);
  if (old) {
    const job = old.data;
    const prefix = generation(job.id);
    const merged = await getJson<Change[]>(bucket, prefix + 'merged');
    if (!merged || merged.etag !== job.checks[0]?.[1]) throw new Error('missing frozen changes');
    job.frozen = merged.data;
    if (job.mapped && job.nextBin < BINS) {
      const layout = await getJson<{ stage: Span[][]; blocks: Span[][] }>(bucket, prefix + 'stage/layout');
      if (!layout) throw new Error('missing directory layout');
      job.stage = layout.data.stage;
      job.manifest.blocks = layout.data.blocks;
    }
  }
  return old;
}

async function putChecked(bucket: R2Bucket, job: Job, file: string, bytes: Uint8Array) {
  const saved = await bucket.put(generation(job.id) + file, bytes);
  release(bytes.buffer);
  if (!saved) throw new Error('directory output missing');
  job.checks.push([file, saved.etag]);
}

async function mapBatch(bucket: R2Bucket, job: Job) {
  const first = job.stage.length;
  const changes = new Map<number, Change[]>();
  for (const change of job.frozen) {
    const part = partition(change[0]);
    const group = changes.get(part) ?? [];
    group.push(change);
    changes.set(part, group);
  }
  // Each pack is read and released independently. No million-row JS object.
  const parent = job.parent ? await getJson<Manifest>(bucket, generation(job.parent) + 'manifest') : null;
  if (job.parent && !parent) throw new Error('missing parent manifest');
  // Lease a buffer, not shared mutable state across overlapping invocations.
  const scratch = spareWorkspace ?? new Uint32Array(640000);
  spareWorkspace = undefined;
  for (let p = first; p < Math.min(first + 8, PARTS); p++) {
    let rows: Row[] = [];
    let original;
    const blocks = parent?.data.blocks[p] ?? [];
    if (blocks.length) {
      const last = blocks[blocks.length - 1];
      const bytes = await range(bucket, generation(job.parent!) + 'data/' + p, [0, last[0] + last[1]]);
      if (!changes.has(p)) original = { bytes: new Uint8Array(bytes), spans: blocks };
      for (const [offset,len] of blocks) {
        rows.push(...decode<Row[]>(new Uint8Array(bytes,offset,len)));
      }
      if (!original) release(bytes);
    }
    const updates = changes.get(p);
    if (updates) {
      const byId = new Map(rows);
      for (const [key,name] of updates) {
        if (name === null) byId.delete(key);
        else byId.set(key,name);
      }
      rows = [...byId];
    }
    const { data, stage } = mapPart(p, rows, scratch, original);
    job.manifest.count += rows.length;
    if (data.bytes.length) {
      await putChecked(bucket, job, 'data/' + p, data.bytes);
      await bucket.put(generation(job.id) + 'stage/' + p, stage.bytes);
    }
    job.manifest.blocks.push(data.spans);
    job.stage.push(stage.spans);
  }
  if (scratch.byteLength) spareWorkspace = scratch;
}

async function publish(bucket: R2Bucket, job: Job) {
  const obj = await getJson<Head>(bucket, headKey);
  if (obj?.data.active === job.id) return; // prior publish succeeded, cleanup was interrupted
  if (!obj || obj.data.active !== job.parent) throw new Error('directory head changed');
  const frozen = new Map(job.frozen.map(row => [row[0],row]));
  // Events arriving during a build must remain searchable after the pointer swap.
  const delta = obj.data.delta.filter(([id,name,at]) => {
    const old = frozen.get(id);
    return !old || at !== old[2] || name !== old[1];
  });
  const next: Head = { active: job.id, previous: job.parent, builtAt: Date.now(), delta };
  await replace(bucket, headKey, next, obj.etag);
}

// One bounded step per invocation. All writes target an unpublished generation.
// A failed step resumes from the last successful conditional checkpoint.
export async function compact(bucket: R2Bucket, now: number) {
  const old = await resume(bucket);
  let job = old?.data;
  if (!job) {
    const head = (await getJson<Head>(bucket, headKey))?.data;
    if (!head || !head.delta.length || (now - head.builtAt < DAY && head.delta.length < 12000)) return;
    job = {
      id: now + '-' + crypto.randomUUID(), parent: head.active, frozen: head.delta,
      nextBin: 0, stage: [], checks: [], verified: 0,
      manifest: { count: 0, blocks: [], tokens: {} },
    };
    await putChecked(bucket, job, 'merged', encode(job.frozen));
  }
  if (!job.mapped) {
    await mapBatch(bucket, job);
    if (job.stage.length === PARTS) {
      const layout = encode({ stage: job.stage, blocks: job.manifest.blocks });
      await bucket.put(generation(job.id) + 'stage/layout', layout);
      release(layout.buffer);
      job.mapped = true;
    }
  } else if (job.nextBin < BINS) {
    const b = job.nextBin;
    const result = await reduceBin(job.stage.map(spans => spans[b]), (p, span) =>
      range(bucket, generation(job.id) + 'stage/' + p, span));
    if (result.bytes.length) await putChecked(bucket, job, 'index/' + b, result.bytes);
    Object.assign(job.manifest.tokens, result.tokens);
    job.nextBin++;
    if (job.nextBin === BINS) {
      await putChecked(bucket, job, 'manifest', encode(job.manifest));
    }
  } else if (job.verified < job.checks.length) {
    const checks = job.checks.slice(job.verified, job.verified + 64);
    for (const [key, etag] of checks) {
      if ((await bucket.head(generation(job.id) + key))?.etag !== etag) {
        // Restart against the still-live parent. Never promote a damaged pack.
        await bucket.delete(jobKey);
        throw new Error('directory verification failed');
      }
    }
    job.verified += checks.length;
  } else {
    await publish(bucket, job);
    await bucket.delete(jobKey);
    return true;
  }
  // Persist immutable payloads once. A cold isolate can reconstruct the lease.
  const snapshot = { ...job, frozen: [], ...(job.mapped ? {
    stage: [], manifest: { ...job.manifest, blocks: [] },
  } : {}) };
  const etag = await replace(bucket, jobKey, snapshot, old?.etag);
  checkpoint = { data: job, etag };
}

// Only touch this feature's namespace. Keep active, previous and in-progress
// builds. Delete expired data a page at a time, including failed builds.
export async function pruneDirectory(bucket: R2Bucket, now: number) {
  const head = (await getJson<Head>(bucket, headKey))?.data;
  const job = (await getJson<Job>(bucket, jobKey))?.data;
  const preserve = new Set([head?.active, head?.previous, job?.id]);
  const prefix = PREFIX + 'build/';
  const page = await bucket.list({ prefix, delimiter: '/' });
  for (const path of page.delimitedPrefixes) {
    const id = path.slice(prefix.length, -1);
    if (!/^\d{13}-[a-f0-9-]+$/.test(id) || Number(id.slice(0,13)) > now - 2 * DAY) continue;
    if (id === job?.id || !head) continue;
    const items = await bucket.list({ prefix: preserve.has(id) ? path + 'stage/' : path });
    if (items.objects.length) await bucket.delete(items.objects.map(o => o.key));
  }
  for (const [key, days] of [['raw/',7], ['history/',90]] as const) {
    const list = await bucket.list({ prefix: PREFIX + key, limit: 400 });
    const expired = list.objects.filter(o => o.uploaded.getTime() < now - days * DAY);
    if (expired.length) await bucket.delete(expired.map(o => o.key));
  }
}
