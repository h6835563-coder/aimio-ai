// ردّ حد الوسائط مرة واحدة بالضبط: فشل المزود يردّ ويمسح العلامة في
// معاملة واحدة، فتسوية الصامتة أو تنظيف اليوم لا يردّان مرة تانية،
// ولو ماتت العملية قبل الرد تفضل العلامة فيردّها التنظيف مرة واحدة.
import assert from 'node:assert';
import { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };
const { reserveMediaQuota, settleMediaJobQuota, reconcileStaleMediaJob } = __test;

function fakeDb(job, videoJob) {
  return {
    job, videoJob, usage: { images: 1, videos: 1 }, guest: { images: 1, videos: 1 },
    prepare(sql) {
      const db = this;
      return {
        sql, binds: [],
        bind(...b) { this.binds = b; return this; },
        async first() {
          if (/INSERT INTO usage/.test(sql)) { db.usage[sql.includes('images') ? 'images' : 'videos']++; return { value: 2 }; }
          if (/INSERT INTO guest_usage/.test(sql)) { db.guest[sql.includes('images') ? 'images' : 'videos']++; return { value: 2 }; }
          if (/SELECT \* FROM media_jobs/.test(sql)) return { ...db.job };
          if (/FROM video_jobs/.test(sql) && db.videoJob) return { ...db.videoJob,
            user_id: db.job.user_id, guest_ip: db.job.guest_ip,
            quota_date: db.job.quota_date,
            quota_reserved: db.videoJob.status === 'pending' ? 1 : 0 };
          return null;
        },
        async run() {
          if (/ALTER TABLE/.test(sql)) return { meta: { changes: 0 } };
          if (/INSERT INTO usage/.test(sql)) {
            db.usage[sql.includes('images') ? 'images' : 'videos']++;
            db.usageToken = this.binds[2];
            return { meta: { changes: 1 } };
          }
          if (/INSERT INTO guest_usage/.test(sql)) {
            db.guest[sql.includes('images') ? 'images' : 'videos']++;
            db.guestToken = this.binds[2];
            return { meta: { changes: 1 } };
          }
          if (/UPDATE media_jobs SET quota_reserved = 1/.test(sql)) {
            // الحجز الذرّي: العلامة مشروطة برمز المحاولة على صف الحد
            const guest = /guest_ip = \?/.test(sql);
            const token = this.binds[guest ? 5 : 4];
            if (token !== (guest ? db.guestToken : db.usageToken)) return { meta: { changes: 0 } };
            db.job = { ...db.job, quota_reserved: 1, quota_date: this.binds[0], guest_ip: guest ? this.binds[1] : null };
            return { meta: { changes: 1 } };
          }
          if (/UPDATE media_jobs SET quota_reserved ?=? ?0/.test(sql)) {
            if (db.job.quota_reserved === 1) { db.job = { ...db.job, quota_reserved: 0 }; return { meta: { changes: 1 } }; }
            return { meta: { changes: 0 } };
          }
          if (/UPDATE media_jobs SET status='error'/.test(sql)) {
            const [error, now, id, cutoff] = this.binds;
            if (db.job.id === id && ['queued', 'running', 'queued_retry'].includes(db.job.status) && db.job.updated_at < cutoff) {
              db.job = { ...db.job, status: 'error', error, updated_at: now };
              return { meta: { changes: 1 } };
            }
            return { meta: { changes: 0 } };
          }
          if (/UPDATE video_jobs SET status ?= ?'error'/.test(sql)) {
            const [, id] = this.binds;
            if (db.videoJob && db.videoJob.id === id && !['error', 'done'].includes(db.videoJob.status)) {
              db.videoJob = { ...db.videoJob, status: 'error' };
              return { meta: { changes: 1 } };
            }
            return { meta: { changes: 0 } };
          }
          const col = /images = MAX/.test(sql) ? 'images' : 'videos';
          const markerOk = !/EXISTS/.test(sql) || db.job.quota_reserved === 1;
          if (/UPDATE usage SET/.test(sql)) {
            if (markerOk) db.usage[col] = Math.max(db.usage[col] - 1, 0);
            return { meta: { changes: markerOk ? 1 : 0 } };
          }
          if (/UPDATE guest_usage SET/.test(sql)) {
            if (markerOk) db.guest[col] = Math.max(db.guest[col] - 1, 0);
            return { meta: { changes: markerOk ? 1 : 0 } };
          }
          return { meta: { changes: 0 } };
        },
      };
    },
    async batch(stmts) { const out = []; for (const s of stmts) out.push(await s.run()); return out; },
  };
}
const cfgOf = (db) => ({ db, imageDailyLimit: 10, videoDailyLimit: 5, timeZone: 'Africa/Cairo' });
const base = (over) => ({
  id: 'job-xo-789', user_id: 'u1', kind: 'image', status: 'running',
  created_at: Date.now() - 600000, updated_at: Date.now() - 600000,
  guest_ip: null, quota_date: '2026-12-26', quota_reserved: 1, video_job_id: null, retry_count: 2, ...over,
});

// 1) فشل مزود صورة مسجّل: رد واحد ومسح العلامة، والتسوية بعدها لا تردّ
{
  const db = fakeDb(base({ quota_reserved: 0 }));
  const quota = await reserveMediaQuota(cfgOf(db), { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: db.job.id }, 'image');
  ok('الخصم اتسجل على المهمة', quota.ok && db.usage.images === 2 && db.job.quota_reserved === 1);
  await quota.refund();
  ok('الرد رجّع الحد ومسح العلامة', db.usage.images === 1 && db.job.quota_reserved === 0);
  await quota.refund();
  await settleMediaJobQuota(cfgOf(db), { ...db.job, quota_reserved: 1 });
  ok('لا رد تاني من الاستدعاء أو التسوية', db.usage.images === 1);
}

// 2) ماتت قبل الرد: العلامة باقية والتسوية تردّ مرة واحدة بس
{
  const db = fakeDb(base({ status: 'error' }));
  await settleMediaJobQuota(cfgOf(db), { ...db.job });
  ok('تسوية التنظيف ردّت الحد مرة', db.usage.images === 0 && db.job.quota_reserved === 0);
  await settleMediaJobQuota(cfgOf(db), { ...db.job, quota_reserved: 1 });
  ok('تسوية تانية بلا رد مزدوج', db.usage.images === 0);
}

// 3) ضيف فيديو: الرد لحد الضيف ومسح العلامة
{
  const db = fakeDb(base({ kind: 'video', user_id: null, guest_ip: '2.2.2.2', quota_reserved: 0 }));
  const quota = await reserveMediaQuota(cfgOf(db), { user: null, ip: '2.2.2.2', mediaJobId: db.job.id }, 'video');
  await quota.refund();
  ok('حد فيديو الضيف رجع مرة والعلامة اتمسحت', db.guest.videos === 1 && db.job.quota_reserved === 0);
}

// 4) فيديو انتهى داخليًا بخطأ: التسوية تمسح العلامة بلا رد مزدوج
{
  const db = fakeDb(base({ kind: 'video', video_job_id: 'vj9', status: 'error' }), { id: 'vj9', status: 'error' });
  await settleMediaJobQuota(cfgOf(db), { ...db.job });
  ok('خطأ داخلي سابق: مسح علامة بلا رد', db.usage.videos === 1 && db.job.quota_reserved === 0);
}

// 5) مهمة صامتة بعد ردّ المزود: تتحول لخطأ بلا رد تاني
{
  const db = fakeDb(base({ quota_reserved: 0 }));
  const out = await reconcileStaleMediaJob(cfgOf(db), { ...db.job });
  ok('صامتة بعد الرد: خطأ واضح بلا رد مزدوج', out.status === 'error' && db.usage.images === 1);
}

console.log(`quota-exactly-once: ${passed}/${passed}`);
