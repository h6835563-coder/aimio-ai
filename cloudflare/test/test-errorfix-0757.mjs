import assert from 'node:assert';
import fs from 'node:fs';

// محاكاة: مزود الصورة المجاني يرد 402 (استنى دورك) ثم ينجح.
// المؤقتات مسرّعة ومسجلة: أي نوم طويل داخل المهمة يظهر هنا.
const realSetTimeout = setTimeout;
const sleeps = [];
globalThis.setTimeout = (fn, ms, ...a) => {
  const d = Number(ms) || 0;
  if (d >= 1000 && d !== 60000) sleeps.push(d); // 60000 = مؤقت مهلة fetch يُلغى
  return realSetTimeout(fn, Math.min(d / 1000, 5), ...a);
};
let classicCalls = 0;
let failTimes = 1;
globalThis.fetch = async (url) => {
  if (String(url).includes('image.pollinations.ai')) {
    classicCalls++;
    if (classicCalls <= failTimes) {
      return new Response('queue', { status: 402, headers: { 'retry-after': '45' } });
    }
    return new Response(new Uint8Array([137, 80, 78, 71, 1, 2, 3, 4]),
      { status: 200, headers: { 'content-type': 'image/png' } });
  }
  return new Response('{}', { status: 429, headers: { 'content-type': 'application/json' } });
};

const worker = await import('../src/worker.js');
const T = worker.__test;
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// الهوية: مسافة مفقودة تُصلح في كل مسار منظّف، والسؤال المركب معروف.
ok(T.isCreatorQuestion([{ role: 'user', content: 'انت مين ومين اللي عملك؟' }]), 'compound creator question');
ok(T.guardReply('أناAMXO AI، أنشأني وطوّرني أحمد مصطفى.') === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', 'guard identity space');
ok(T.cleanReplyText('أناAMXO AI وجاهز أساعدك') === 'أنا AMXO AI وجاهز أساعدك', 'clean identity space');

// كلاسيك وضع المهمة: محاولة واحدة، 402 يرجع فورًا بلا نوم 47 ثانية.
sleeps.length = 0; classicCalls = 0; failTimes = 1;
const cfg0 = T.config({});
await assert.rejects(
  T.pollinationsClassicImage(cfg0, 'adult young woman photorealistic', 7, {}, 0, 1),
  (e) => e.status === 402 && e.retryAfterSec === 45);
n++; ok(classicCalls === 1, 'job mode one classic call');
ok(!sleeps.includes(47000), 'job mode no 47s sleep: ' + sleeps);

// كلاسيك مباشر (بلا مهمة): 402 ثم نجاح بنومة واحدة فقط.
sleeps.length = 0; classicCalls = 0; failTimes = 1;
const img = await T.pollinationsClassicImage(cfg0, 'adult young woman photorealistic', 7, {}, 55000, 2);
ok(img.mimeType === 'image/png' && classicCalls === 2, 'direct 402 then success');
ok(sleeps.filter((s) => s === 47000).length === 1, 'direct exactly one wait');

// مهمة خلفية كاملة بـD1 وهمي: 402 يجدول queued_retry في D1 ويرجع
// فورًا، والتشغيل التالي (بعد مرور الدور) ينجح ويختم done.
const job = { status: 'queued', queue_waits: 0, next_attempt_at: null, error: null };
let pacer = null;
const stmt = (sql) => ({
  bind(...args) {
    return {
      async first() {
        if (sql.includes('FROM pacer')) return pacer;
        if (sql.includes('INSERT INTO pacer') && sql.includes('RETURNING')) {
          const now = args[1];
          const last = Math.max(now, (pacer ? pacer.last_start + 45000 : 0), pacer ? pacer.blocked_until : 0);
          pacer = { last_start: last, blocked_until: pacer ? pacer.blocked_until : 0 };
          return { last_start: last };
        }
        if (sql.includes('SELECT queue_waits')) return { queue_waits: job.queue_waits };
        return null;
      },
      async run() {
        if (sql.includes('INSERT INTO pacer') && sql.includes('blocked_until = MAX')) {
          pacer = { last_start: pacer ? pacer.last_start : 0, blocked_until: Math.max(pacer ? pacer.blocked_until : 0, args[1]) };
        } else if (sql.includes("status='queued_retry'")) {
          job.status = 'queued_retry'; job.queue_waits++; job.next_attempt_at = args[0];
        } else if (sql.includes('UPDATE media_jobs SET status=?')) {
          job.status = args[0]; job.error = args[1];
        }
        return { meta: { changes: 1 } };
      },
      async all() { return { results: [] }; },
    };
  },
});
const fakeDb = {
  prepare: stmt,
  async batch(stmts) { return stmts.map(() => ({ meta: { changes: 1 } })); },
};
const cfg = T.config({ DB: fakeDb });
const mkReq = () => new Request('https://amxo.local/api/image', {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ prompt: 'اعمل صورة بنت واقعية جدًا' }),
});
sleeps.length = 0; classicCalls = 0; failTimes = 1;
await T.runMediaJob(cfg, 'job-1', 'image', mkReq());
ok(job.status === 'queued_retry' && job.queue_waits === 1, '402 scheduled in D1: ' + JSON.stringify(job));
ok(job.next_attempt_at > Date.now() + 40000, 'next attempt ~45s ahead');
ok(!sleeps.includes(47000), 'background job did not sleep 47s');
// مرور الدور (محاكاة تقدم الوقت) ثم إعادة التشغيل كما يفعل الاستطلاع.
pacer = { last_start: Date.now() - 60000, blocked_until: 0 };
await T.runMediaJob(cfg, 'job-1', 'image', mkReq());
ok(job.status === 'done', 'retry after slot succeeds: ' + JSON.stringify(job));
ok(classicCalls === 2, 'exactly two classic calls total');

// مصدر: كلاسيك خارج السباق، والجولة الثانية للمحتوى غير المطابق فقط.
const src = fs.readFileSync(new URL('../src/worker.js', import.meta.url), 'utf8');
ok(/raceRuns = providerRuns\.filter/.test(src), 'classic excluded from race');
ok(/round === 1 && !\(lastError/.test(src), 'round 2 mismatch only');
ok(/next_attempt_at/.test(src) && /queueWait/.test(src), 'D1 scheduling present');

console.log(`test-errorfix-0757: ${n}/${n} passed`);
