import { compact, pruneDirectory } from './directory/compact';
import { drain } from './directory/repository';

// Standalone scheduled Worker: no D1 binding, HTTP route or production service token.
export default {
  async scheduled(event: ScheduledEvent, env: { STREAMER_DIRECTORY: R2Bucket }) {
    const bucket = env.STREAMER_DIRECTORY;
    const now = event.scheduledTime;
    if (event.cron === '1 18 * * *') return pruneDirectory(bucket, now);
    if (event.cron !== '3-58/5 * * * *') return;
    // R2 limits writes to the same key. Publishing and draining both update
    // the head, so on publication ticks leave the inbox for the next run.
    let published = false;
    try { published = !!await compact(bucket, now); }
    finally { if (!published) await drain(bucket); }
  },
};
