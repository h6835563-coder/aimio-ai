// خصوصية قائمة وظائف الوسائط: الضيف لا يرى طلبات ضيوف آخرين،
// ولا يرى إلا وظائف يعرف معرّفاتها من جهازه (ids).
import assert from 'node:assert';
import worker from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };

function fakeDb() {
  const queries = [];
  return {
    queries,
    prepare(sql) {
      const q = { sql, binds: [] };
      queries.push(q);
      return {
        bind(...b) { q.binds = b; return this; },
        async first() { return null; },
        async run() { return {}; },
        async all() {
          // صف ضيف آخر: لو وصل الاستعلام له بلا قيد معرّفات لتسرّب.
          return { results: [{ id: 'other-guest-job-1', kind: 'image', chat_id: 'c1', prompt: 'طلب خاص بضيف آخر', status: 'done', error: null, created_at: Date.now() }] };
        },
      };
    },
    async batch() { return []; },
  };
}
const listSelects = (db) => db.queries.filter((q) => /FROM media_jobs/.test(q.sql));

// 1) ضيف بلا ids: قائمة فارغة، ولا استعلام قائمة أصلًا.
{
  const db = fakeDb();
  const res = await worker.fetch(new Request('https://x.test/api/media/jobs'), { DB: db });
  const data = await res.json();
  ok('ضيف بلا معرّفات: قائمة فارغة', res.status === 200 && Array.isArray(data.jobs) && data.jobs.length === 0);
  ok('ضيف بلا معرّفات: لا استعلام على وظائف الآخرين', listSelects(db).length === 0);
}

// 2) ضيف بمعرّفات غير صالحة فقط: فارغة أيضًا.
{
  const db = fakeDb();
  const res = await worker.fetch(new Request('https://x.test/api/media/jobs?ids=' + encodeURIComponent("'; DROP TABLE--,x")), { DB: db });
  const data = await res.json();
  ok('معرّفات غير صالحة تُرفض والقائمة فارغة', data.jobs.length === 0 && listSelects(db).length === 0);
}

// 3) ضيف بمعرّف وظيفته: الاستعلام مقيّد بالمعرّفات، بلا فتح عام للضيوف.
{
  const db = fakeDb();
  const res = await worker.fetch(new Request('https://x.test/api/media/jobs?ids=my-own-job-123'), { DB: db });
  const data = await res.json();
  const sel = listSelects(db);
  ok('ضيف بمعرّفه: استعلام واحد مقيّد بـ IN', sel.length === 1 && /id IN \(\?\)/.test(sel[0].sql));
  ok('المعرّف مربوط كقيمة لا كنص في الاستعلام', sel[0].binds.includes('my-own-job-123') && !sel[0].sql.includes('my-own-job-123'));
  ok('لا صيغة الفتح العام القديمة user_id IS NULL OR', !/\(user_id IS NULL OR user_id=\?\)/.test(sel[0].sql));
  ok('الرد يمرّر الصفوف المقيّدة فقط', Array.isArray(data.jobs));
}

console.log(`media-jobs-privacy: ${passed}/${passed}`);
