// مهمة وسائط خلفية ميتة (بلا نبضة > 90 ثانية) تتحول لخطأ واضح
// بدل ما تفضل «شغالة» للأبد، والحية البطيئة لا تُلمس.
import assert from 'node:assert';
import worker, { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };
const { reconcileStaleMediaJob, MEDIA_JOB_STALE_MS, MEDIA_JOB_STALE_ERROR } = __test;

// قاعدة وهمية تنفّذ انتقال الصامتة الذرّي فعليًا على صف واحد
function fakeDb(job) {
  return {
    job,
    prepare(sql) {
      const db = this;
      return {
        binds: [],
        bind(...b) { this.binds = b; return this; },
        async first() { return /SELECT \* FROM media_jobs/.test(sql) ? { ...db.job } : null; },
        async all() { return { results: [{ ...db.job }] }; },
        async run() {
          if (/status='queued_retry'/.test(sql)) {
            const [now, id, cutoff] = this.binds;
            if (db.job.id === id && ['queued', 'running', 'queued_retry'].includes(db.job.status) && db.job.updated_at < cutoff) {
              db.job = { ...db.job, status: 'queued_retry', error: null, retry_count: (db.job.retry_count || 0) + 1, updated_at: now };
              return { meta: { changes: 1 } };
            }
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
          return { meta: { changes: 0 } };
        },
      };
    },
    async batch() { return []; },
  };
}
const base = (over) => ({
  id: 'job-stale-123', user_id: null, kind: 'image', chat_id: 'c1', prompt: 'قطة',
  status: 'running', error: null, result_mime: null, verified: null,
  created_at: Date.now() - 600000, updated_at: Date.now() - 600000, ...over,
});

// 1) صامتة من 10 دقائق: خطأ واضح، والصف نفسه اتحدّث
{
  const db = fakeDb(base());
  const out = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('مهمة صامتة تُحيا لإعادة مجدولة', out.status === 'queued_retry' && out.retry_count === 1);
  ok('الصف في القاعدة اتحدّث فعلًا', db.job.status === 'queued_retry');
  // بعد استنفاد محاولات الإحياء: خطأ واضح نهائي
  const db2 = fakeDb(base({ retry_count: 2 }));
  const dead = await reconcileStaleMediaJob({ db: db2 }, { ...db2.job });
  ok('بعد استنفاد الإحياء خطأ واضح', dead.status === 'error' && dead.error === MEDIA_JOB_STALE_ERROR);
  const again = await reconcileStaleMediaJob({ db: db2 }, { ...db2.job });
  ok('لا انتقال مكرر بعد الخطأ', again.status === 'error' && again.error === MEDIA_JOB_STALE_ERROR);
}

// 3) حية بتنبض من 10 ثوانٍ (بطيئة لكن شغالة): لا تُلمس
{
  const db = fakeDb(base({ updated_at: Date.now() - 10000 }));
  const out = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok('مهمة حية بطيئة تفضل شغالة', out.status === 'running' && db.job.status === 'running');
}

// 4) على الحد بالضبط: لسه مش صامتة
{
  const now = Date.now();
  const db = fakeDb(base({ updated_at: now - MEDIA_JOB_STALE_MS }));
  const out = await reconcileStaleMediaJob({ db }, { ...db.job }, now);
  ok('على حد الصمت بالضبط لا تُلمس', out.status === 'running');
}

// 5) منتهية أصلًا (done/error): لا تُلمس مهما قدمت
for (const status of ['done', 'error']) {
  const db = fakeDb(base({ status }));
  const out = await reconcileStaleMediaJob({ db }, { ...db.job });
  ok(`مهمة ${status} قديمة لا تُلمس`, out.status === status && db.job.status === status);
}

// 6) عبر /api/media/status: الصامتة ترجع خطأ لا «شغالة 50%»
{
  const db = fakeDb(base());
  const res = await worker.fetch(
    new Request('https://x.test/api/media/status?id=job-stale-123'), { DB: db });
  const data = await res.json();
  ok('حالة المهمة الصامتة إعادة مجدولة عبر الواجهة',
    res.status === 200 && data.status === 'queued_retry');
}

// 7) عبر /api/media/status: الحية ترجع شغالة بتقدمها
{
  const db = fakeDb(base({ updated_at: Date.now() - 5000 }));
  const res = await worker.fetch(
    new Request('https://x.test/api/media/status?id=job-stale-123'), { DB: db });
  const data = await res.json();
  ok('حالة المهمة الحية تفضل شغالة', data.status === 'running' && data.progress === 50);
}

console.log(`stale-media-job: ${passed}/${passed}`);
