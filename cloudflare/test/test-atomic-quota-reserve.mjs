// حجز حد مهمة الوسائط ذرّيًا: الخصم وتسجيل علامة الحجز في معاملة
// واحدة، فلا نافذة يموت فيها التنفيذ بعد الخصم وقبل التسجيل فيضيع
// الرد. الاختبار بينفّذ SQL الحقيقي على SQLite فعلي (نفس لهجة D1).
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };
const { reserveMediaQuota, settleMediaJobQuota } = __test;

function realDb() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(`
    CREATE TABLE usage (user_id TEXT NOT NULL, date TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 0, images INTEGER NOT NULL DEFAULT 0,
      videos INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, date));
    CREATE TABLE guest_usage (ip TEXT NOT NULL, date TEXT NOT NULL,
      images INTEGER NOT NULL DEFAULT 0, videos INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (ip, date));
    CREATE TABLE media_jobs (id TEXT PRIMARY KEY, user_id TEXT, kind TEXT,
      status TEXT, error TEXT, created_at INTEGER, updated_at INTEGER,
      guest_ip TEXT, quota_date TEXT, quota_reserved INTEGER, video_job_id TEXT);
    CREATE TABLE video_jobs (id TEXT PRIMARY KEY, status TEXT, error TEXT);`);
  const db = {
    sqlite,
    prepare(sql) {
      return {
        sql, binds: [],
        bind(...b) { this.binds = b; return this; },
        async run() {
          const r = sqlite.prepare(sql).run(...this.binds);
          return { meta: { changes: Number(r.changes) } };
        },
        async first() { return sqlite.prepare(sql).get(...this.binds) || null; },
        async all() { return { results: sqlite.prepare(sql).all(...this.binds) }; },
      };
    },
    async batch(stmts) {
      // D1 بينفّذ الـbatch كطلب واحد على السيرفر: العبارات متتالية في
      // معاملة واحدة بلا تداخل من طلبات تانية، فننفّذها متزامنة هنا.
      sqlite.exec('BEGIN');
      try {
        const out = stmts.map((s) => ({
          meta: { changes: Number(sqlite.prepare(s.sql).run(...s.binds).changes) },
        }));
        sqlite.exec('COMMIT');
        return out;
      } catch (e) { sqlite.exec('ROLLBACK'); throw e; }
    },
  };
  return db;
}
const cfgOf = (db, over = {}) => ({
  db, imageDailyLimit: 10, videoDailyLimit: 5, timeZone: 'Africa/Cairo', ...over,
});
const addJob = (db, id, over = {}) => db.sqlite.prepare(
  `INSERT INTO media_jobs (id, user_id, kind, status, created_at, updated_at, quota_reserved)
   VALUES (?, ?, ?, 'running', ?, ?, 0)`)
  .run(id, over.user_id ?? 'u1', over.kind ?? 'image', Date.now(), Date.now());
const jobRow = (db, id) => db.sqlite.prepare('SELECT * FROM media_jobs WHERE id = ?').get(id);
const usageRow = (db) => db.sqlite.prepare('SELECT * FROM usage WHERE user_id = ?').get('u1');
const guestRow = (db) => db.sqlite.prepare('SELECT * FROM guest_usage WHERE ip = ?').get('2.2.2.2');

// 1) مسجّل: خصم وعلامة معًا، والرد عند الفشل مرة واحدة
{
  const db = realDb(); addJob(db, 'job-a');
  const q = await reserveMediaQuota(cfgOf(db), { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-a' }, 'image');
  ok('خصم وعلامة في معاملة واحدة', q.ok && usageRow(db).images === 1 && jobRow(db, 'job-a').quota_reserved === 1);
  ok('رمز المحاولة مسجل على صف الحد', String(usageRow(db).last_quota_token).startsWith('job-a:'));
  await q.refund();
  ok('الرد رجّع الحد ومسح العلامة', usageRow(db).images === 0 && jobRow(db, 'job-a').quota_reserved === 0);
}

// 2) الحد خلص: لا خصم ولا علامة، فلا رد لحد لم يُخصم
{
  const db = realDb(); addJob(db, 'job-b');
  const q1 = await reserveMediaQuota(cfgOf(db, { imageDailyLimit: 1 }),
    { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-b' }, 'image');
  addJob(db, 'job-c');
  const q2 = await reserveMediaQuota(cfgOf(db, { imageDailyLimit: 1 }),
    { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-c' }, 'image');
  ok('فوق الحد: رفض بلا علامة ولا خصم زائد',
    q1.ok && !q2.ok && usageRow(db).images === 1 && jobRow(db, 'job-c').quota_reserved === 0);
  await settleMediaJobQuota(cfgOf(db), { ...jobRow(db, 'job-c'), status: 'error', quota_reserved: 1 });
  ok('تسوية مهمة فوق الحد لا تردّ حدًا غير مستحق', usageRow(db).images === 1);
}

// 3) مهمتان تتنافسان على آخر مكان: واحدة بس تتخصم وتتعلّم
{
  const db = realDb(); addJob(db, 'job-d'); addJob(db, 'job-e');
  const cfg = cfgOf(db, { imageDailyLimit: 1 });
  const [r1, r2] = await Promise.all([
    reserveMediaQuota(cfg, { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-d' }, 'image'),
    reserveMediaQuota(cfg, { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-e' }, 'image'),
  ]);
  const marks = [jobRow(db, 'job-d').quota_reserved, jobRow(db, 'job-e').quota_reserved];
  ok('تنافس آخر مكان: خصم واحد وعلامة واحدة',
    [r1.ok, r2.ok].filter(Boolean).length === 1 && usageRow(db).images === 1 &&
    marks.filter((m) => m === 1).length === 1);
}

// 4) ضيف فيديو: خصم وعلامة ورد لحد الضيف
{
  const db = realDb(); addJob(db, 'job-f', { user_id: null, kind: 'video' });
  const q = await reserveMediaQuota(cfgOf(db), { user: null, ip: '2.2.2.2', mediaJobId: 'job-f' }, 'video');
  ok('ضيف: خصم وعلامة وعنوان مسجل',
    q.ok && guestRow(db).videos === 1 && jobRow(db, 'job-f').quota_reserved === 1 &&
    jobRow(db, 'job-f').guest_ip === '2.2.2.2');
  await q.refund();
  ok('ضيف: الرد رجّع الحد ومسح العلامة', guestRow(db).videos === 0 && jobRow(db, 'job-f').quota_reserved === 0);
}

// 5) حد صفر: لا خصم ولا علامة من أول مرة
{
  const db = realDb(); addJob(db, 'job-g');
  const q = await reserveMediaQuota(cfgOf(db, { imageDailyLimit: 0 }),
    { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-g' }, 'image');
  ok('حد صفر: رفض بلا صف حد ولا علامة', !q.ok && !usageRow(db) && jobRow(db, 'job-g').quota_reserved === 0);
}

// 6) صف المهمة مش موجود: الخصم يحصل والرد العادي يرجّعه عند الفشل
{
  const db = realDb();
  const q = await reserveMediaQuota(cfgOf(db), { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-missing' }, 'image');
  ok('بلا صف مهمة: خصم بلا علامة', q.ok && usageRow(db).images === 1);
  await q.refund();
  ok('بلا صف مهمة: الرد العادي رجّع الحد', usageRow(db).images === 0);
}

// 7) ماتت العملية بعد الحجز وقبل أي رد: التسوية تردّ مرة واحدة
{
  const db = realDb(); addJob(db, 'job-h');
  await reserveMediaQuota(cfgOf(db), { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: 'job-h' }, 'image');
  const dead = { ...jobRow(db, 'job-h'), status: 'error' };
  await settleMediaJobQuota(cfgOf(db), dead);
  ok('موت بعد الحجز الذرّي: التسوية ردّت الحد', usageRow(db).images === 0 && jobRow(db, 'job-h').quota_reserved === 0);
  await settleMediaJobQuota(cfgOf(db), { ...dead, quota_reserved: 1 });
  ok('تسوية تانية بلا رد مزدوج', usageRow(db).images === 0);
}

// 8) طلب مباشر بلا مهمة خلفية: السلوك القديم كما هو
{
  const db = realDb();
  const q = await reserveMediaQuota(cfgOf(db), { user: { id: 'u1' }, ip: '1.1.1.1', mediaJobId: null }, 'image');
  await q.refund();
  ok('طلب مباشر: خصم ورد عادي', q.ok && usageRow(db).images === 0);
}

console.log(`atomic-quota-reserve: ${passed}/${passed}`);
