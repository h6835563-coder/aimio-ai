// استرداد حصة الضيف عند فشل فيديو غير متزامن + كنس نتائج مهام
// الوسائط اليتيمة. فحوص اصطناعية محلية، بلا توليد ولا كريديت.
import assert from 'node:assert';
import worker from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };

function fakeDb(job) {
  const calls = [];
  return {
    calls,
    prepare(sql) {
      const q = { sql, binds: [] };
      return {
        bind(...b) { q.binds = b; return this; },
        async first() {
          if (/FROM video_jobs/.test(sql)) return job;
          return null;
        },
        async run() {
          calls.push(q);
          if (/UPDATE video_jobs SET status = 'error'/.test(sql)) {
            if (job.status === 'error' || job.status === 'done') return { meta: { changes: 0 } };
            job.status = 'error';
            return { meta: { changes: 1 } };
          }
          return { meta: { changes: 1 } };
        },
        async all() { return { results: [] }; },
      };
    },
    async batch(stmts) { calls.push(...stmts.map((s) => ({ sql: 'batch' }))); return []; },
  };
}
const guestJob = () => ({
  id: 'job-guest-1', user_id: null, provider: 'agnes', provider_job_id: 'p1',
  status: 'pending', error: null, result_mime: null, created_at: Date.now(),
  guest_ip: '203.0.113.7', quota_date: '2026-12-25',
});
const status = (db) => worker.fetch(
  new Request('https://x.test/api/video/status?id=job-guest-1'),
  { DB: db, AGNES_API_KEY: 'test-key-not-real' });

const realFetch = globalThis.fetch;
globalThis.fetch = async () => new Response(JSON.stringify({ status: 'failed' }),
  { status: 200, headers: { 'Content-Type': 'application/json' } });
try {
  // 1) فشل متأخر لفيديو ضيف: الحصة ترجع لعنوانه وبتاريخ الخصم نفسه.
  const job = guestJob();
  const db = fakeDb(job);
  const res = await status(db);
  const data = await res.json();
  ok('حالة الفيديو ترجع خطأ واضح', data.status === 'error' && Boolean(data.error));
  const refund = db.calls.find((c) => /UPDATE guest_usage/.test(c.sql));
  ok('حصة الضيف اتردت لعنوانه', Boolean(refund) && refund.binds[0] === '203.0.113.7');
  ok('الاسترداد بتاريخ الخصم لا اليوم', refund && refund.binds[1] === '2026-12-25');
  ok('لا استرداد لمسجّل في حالة الضيف',
    !db.calls.some((c) => /UPDATE usage SET/.test(c.sql)));

  // 2) استطلاع ثانٍ بعد الخطأ: لا استرداد مزدوج.
  const before = db.calls.filter((c) => /UPDATE guest_usage/.test(c.sql)).length;
  const res2 = await status(db);
  const data2 = await res2.json();
  const after = db.calls.filter((c) => /UPDATE guest_usage/.test(c.sql)).length;
  ok('استطلاع بعد الخطأ يفضل خطأ', data2.status === 'error');
  ok('لا استرداد مزدوج', after === before);

  // 3) وظيفة بلا عنوان ضيف (مفتاح خاص/قديمة): فشل بلا استرداد مخترع.
  const job3 = { ...guestJob(), id: 'job-guest-1', guest_ip: null, quota_date: null };
  const db3 = fakeDb(job3);
  await status(db3);
  ok('بلا صاحب حصة محفوظ لا استرداد',
    !db3.calls.some((c) => /UPDATE guest_usage/.test(c.sql)));
} finally { globalThis.fetch = realFetch; }

// 4) التنظيف اليومي يكنس نتائج med/medaudio اليتيمة بعد حذف مهامها.
{
  const sqls = [];
  const db = {
    prepare(sql) {
      sqls.push(sql);
      return { bind() { return this; }, async run() { return {}; },
        async first() { return null; }, async all() { return { results: [] }; } };
    },
    async batch() { return []; },
  };
  await worker.scheduled(null, { DB: db });
  const sweep = sqls.find((s) => /medaudio:/.test(s)) || '';
  ok('كنس med اليتيمة مربوط بمهام الوسائط',
    /owner LIKE 'med:%'/.test(sweep) && /NOT IN \(SELECT id FROM media_jobs\)/.test(sweep));
  ok('كنس medaudio اليتيمة مربوط بمهام الوسائط',
    /owner LIKE 'medaudio:%'/.test(sweep) && /substr\(owner, 10\)/.test(sweep));
}
console.log(`guest-video-refund: ${passed}/${passed}`);
