// تحقق فوري قبل قبول مهمة وسائط خلفية: الطلب الغلط أو فوق الحد
// يرجع بخطأ واضح فورًا، مش 202 وهمي يفشل بصمت في الخلفية.
import assert from 'node:assert';
import worker from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };

function fakeDb({ guestImages = 0 } = {}) {
  const inserts = [];
  return {
    inserts,
    prepare(sql) {
      const q = { sql, binds: [] };
      return {
        bind(...b) { q.binds = b; return this; },
        async first() {
          if (/FROM guest_usage/.test(sql)) return { value: guestImages };
          if (/INTO guest_usage/.test(sql)) return { value: guestImages + 1 };
          if (/INTO rate_limits/.test(sql)) return { count: 1 };
          return null;
        },
        async run() {
          if (/INSERT INTO media_jobs/.test(sql)) inserts.push(q);
          return {};
        },
        async all() { return { results: [] }; },
      };
    },
    async batch() { return []; },
  };
}
const post = (path, body, env, execCtx) => worker.fetch(new Request('https://x.test' + path, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '203.0.113.7' },
  body: JSON.stringify(body),
}), env, execCtx);

// 1) وصف فاضي: 400 فوري، ولا مهمة تُنشأ.
{
  const db = fakeDb();
  const res = await post('/api/image', { prompt: '   ' }, { DB: db });
  const data = await res.json();
  ok('وصف صورة فاضي يترفض فورًا', res.status === 400 && /وصف الصورة/.test(data.error));
  ok('وصف فاضي: لا مهمة خلفية', db.inserts.length === 0);
}
// 2) وصف فيديو فاضي ووصف طويل جدًا.
{
  const db = fakeDb();
  const res = await post('/api/video', {}, { DB: db });
  ok('وصف فيديو فاضي يترفض فورًا', res.status === 400);
  const res2 = await post('/api/image', { prompt: 'ق'.repeat(2001) }, { DB: db });
  ok('وصف أطول من الحد يترفض فورًا', res2.status === 400 && db.inserts.length === 0);
}
// 3) الوسائط متوقفة أو تسجيل الدخول مطلوب: خطأ فوري واضح.
{
  const db = fakeDb();
  const res = await post('/api/image', { prompt: 'قطة' }, { DB: db, MEDIA_ENABLED: 'false' });
  ok('وسائط متوقفة ترجع 503 فورًا', res.status === 503 && db.inserts.length === 0);
  const res2 = await post('/api/image', { prompt: 'قطة' }, { DB: db, REQUIRE_LOGIN: 'true' });
  ok('تسجيل دخول مطلوب يرجع 401 فورًا للضيف', res2.status === 401 && db.inserts.length === 0);
}
// 4) حد الضيف اليومي خلص: 429 فوري، بلا مهمة وبلا خصم جديد.
{
  const db = fakeDb({ guestImages: 10 });
  const res = await post('/api/image', { prompt: 'قطة سوداء' }, { DB: db });
  const data = await res.json();
  ok('حد صور الضيف خلص يرجع 429 فورًا', res.status === 429 && /حد صورك/.test(data.error));
  ok('فوق الحد: لا مهمة خلفية', db.inserts.length === 0);
}
// 5) طلب صحيح: 202 ومهمة واحدة، والتنفيذ الخلفي معزول بشبكة مقطوعة.
{
  const db = fakeDb({ guestImages: 0 });
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw Object.assign(new Error('offline'), { status: 0 }); };
  let bg = null;
  try {
    const res = await post('/api/image', { prompt: 'قطة سوداء على الشاطئ', chatId: 'c1' },
      { DB: db }, { waitUntil: (p) => { bg = p; } });
    const data = await res.json();
    ok('طلب صحيح يُقبل 202 برقم مهمة', res.status === 202 && Boolean(data.jobId) && data.background === true);
    ok('طلب صحيح: مهمة خلفية واحدة بوصفه', db.inserts.length === 1 &&
      db.inserts[0].binds.includes('قطة سوداء على الشاطئ'));
    if (bg) await bg.catch(() => {});
  } finally { globalThis.fetch = realFetch; }
}
console.log(`media-sync-validation: ${passed}/${passed}`);
