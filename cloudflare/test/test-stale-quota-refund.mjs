// مهمة وسائط ماتت بعد خصم حد اليوم: الحد يرجع مرة واحدة بس لصاحبه
// (مسجّل أو ضيف)، ولا يرجع لو ما اتخصمش أصلًا أو الفيديو انتهى داخليًا.
import assert from 'node:assert';
import { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };
const { reconcileStaleMediaJob, MEDIA_JOB_STALE_ERROR } = __test;

function fakeDb(job, videoJob) {
  return {
    job, videoJob, usageRefunds: [], guestRefunds: [],
    prepare(sql) {
      const db = this;
      return {
        binds: [],
        bind(...b) { this.binds = b; return this; },
        async first() {
          if (/SELECT \* FROM media_jobs/.test(sql)) return { ...db.job };
          if (/FROM video_jobs/.test(sql) && db.videoJob) return { ...db.videoJob,
            user_id: db.job.user_id, guest_ip: db.job.guest_ip,
            quota_date: db.job.quota_date,
            quota_reserved: db.videoJob.status === 'pending' ? 1 : 0 };
          return null;
        },
        async all() { return { results: [{ ...db.job }] }; },
        async run() {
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
          if (/UPDATE media_jobs SET quota_reserved=0/.test(sql)) {
            if (db.job.quota_reserved === 1) { db.job = { ...db.job, quota_reserved: 0 }; return { meta: { changes: 1 } }; }
            return { meta: { changes: 0 } };
          }
          if (/UPDATE usage SET/.test(sql)) {
            if (/EXISTS/.test(sql) && db.job.quota_reserved !== 1) return { meta: { changes: 0 } };
            db.usageRefunds.push({ sql, binds: this.binds }); return { meta: { changes: 1 } };
          }
          if (/UPDATE guest_usage SET/.test(sql)) {
            if (/EXISTS/.test(sql) && db.job.quota_reserved !== 1) return { meta: { changes: 0 } };
            db.guestRefunds.push({ sql, binds: this.binds }); return { meta: { changes: 1 } };
          }
          return { meta: { changes: 0 } };
        },
      };
    },
    async batch(stmts) { const out = []; for (const s of stmts) out.push(await s.run()); return out; },
  };
}
const base = (over) => ({
  id: 'job-stale-456', user_id: 'u1', kind: 'image', chat_id: 'c1', prompt: 'قطة',
  status: 'running', error: null, result_mime: null, verified: null,
  created_at: Date.now() - 600000, updated_at: Date.now() - 600000,
  guest_ip: null, quota_date: '2026-12-26', quota_reserved: 1, video_job_id: null, retry_count: 2, ...over,
});

// 1) صورة مسجّل ماتت بعد الخصم: خطأ + رد صور مرة واحدة بتاريخ الخصم
{
  const db = fakeDb(base());
  const out = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('مهمة صامتة تتحول لخطأ واضح', out.status === 'error' && out.error === MEDIA_JOB_STALE_ERROR);
  ok('حد الصور رجع مرة واحدة للمسجّل', db.usageRefunds.length === 1 &&
    /images = MAX\(images - 1, 0\)/.test(db.usageRefunds[0].sql) &&
    db.usageRefunds[0].binds[0] === 'u1' && db.usageRefunds[0].binds[1] === '2026-12-26');
  const again = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('استطلاع تاني لا يردّ مرتين', again.status === 'error' && db.usageRefunds.length === 1);
}

// 2) ضيف: الرد يروح لحد الضيف بعنوانه
{
  const db = fakeDb(base({ user_id: null, guest_ip: '1.2.3.4' }));
  await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('حد الضيف رجع بعنوانه', db.guestRefunds.length === 1 && db.guestRefunds[0].binds[0] === '1.2.3.4' && db.usageRefunds.length === 0);
}

// 3) ما اتخصمش أصلًا (مفتاح خاص أو ماتت قبل الخصم): لا رد
{
  const db = fakeDb(base({ quota_reserved: 0 }));
  await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('بلا خصم مسجل لا رد', db.usageRefunds.length === 0 && db.guestRefunds.length === 0 && db.job.status === 'error');
}

// 4) فيديو ووظيفته الداخلية لسه pending: تتحول لخطأ والحد يرجع مرة
{
  const db = fakeDb(base({ kind: 'video', video_job_id: 'vj1' }), { id: 'vj1', status: 'pending' });
  await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('وظيفة الفيديو الداخلية أُغلقت والحد رجع', db.videoJob.status === 'error' &&
    db.usageRefunds.length === 1 && /videos = MAX\(videos - 1, 0\)/.test(db.usageRefunds[0].sql));
}

// 5) فيديو انتهى داخليًا بخطأ (الرد حصل هناك): لا رد مزدوج
{
  const db = fakeDb(base({ kind: 'video', video_job_id: 'vj1' }), { id: 'vj1', status: 'error' });
  await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('لا رد مزدوج بعد خطأ داخلي', db.usageRefunds.length === 0);
}

// 6) فيديو اتعمل فعلًا داخليًا: الحد مستحق، لا رد
{
  const db = fakeDb(base({ kind: 'video', video_job_id: 'vj1' }), { id: 'vj1', status: 'done' });
  await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('فيديو منجز داخليًا لا يُردّ حده', db.usageRefunds.length === 0 && db.videoJob.status === 'done');
}

// 7) حية بتنبض: لا انتقال ولا رد
{
  const db = fakeDb(base({ updated_at: Date.now() - 5000 }));
  const out = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('مهمة حية لا تُلمس ولا يُردّ حدها', out.status === 'running' && db.usageRefunds.length === 0);
}

console.log(`stale-quota-refund: ${passed}/${passed}`);
