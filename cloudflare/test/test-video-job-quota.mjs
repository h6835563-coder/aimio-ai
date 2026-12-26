// حد وظيفة الفيديو الداخلية: علامة حجز على صف الوظيفة نفسها، فالرد
// مرة واحدة بالضبط مهما ماتت العملية أو تكرر الاستطلاع والتسوية،
// وpending الصامتة تنتهي بردّ، و«تم» بلا نتيجة محفوظة تُردّ.
// الاختبار بينفّذ SQL الحقيقي على SQLite فعلي (نفس لهجة D1).
import assert from 'node:assert';
import { DatabaseSync } from 'node:sqlite';
import worker, { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };
const { failVideoJob, refundVideoJobQuota, settleMediaJobQuota, VIDEO_JOB_STALE_MS } = __test;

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
    CREATE TABLE video_jobs (id TEXT PRIMARY KEY, user_id TEXT, provider TEXT,
      provider_job_id TEXT, status TEXT, error TEXT, result_mime TEXT,
      created_at INTEGER, guest_ip TEXT, quota_date TEXT, quota_reserved INTEGER);
    CREATE TABLE blob_chunks (owner TEXT, idx INTEGER, data TEXT);
    CREATE TABLE rate_limits (bucket TEXT, window_start INTEGER, count INTEGER,
      PRIMARY KEY (bucket, window_start));
    CREATE TABLE image_cache (owner TEXT, created_at INTEGER);`);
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
const cfgOf = (db) => ({ db, timeZone: 'Africa/Cairo' });
const DATE = '2026-12-26';
const addVideo = (db, id, over = {}) => db.sqlite.prepare(
  `INSERT INTO video_jobs (id, user_id, provider, provider_job_id, status,
     created_at, guest_ip, quota_date, quota_reserved)
   VALUES (?, ?, 'agnes', 'p1', ?, ?, ?, ?, ?)`)
  .run(id, 'user_id' in over ? over.user_id : 'u1', over.status ?? 'pending',
    over.created_at ?? Date.now(), over.guest_ip ?? null,
    over.quota_date ?? DATE, over.quota_reserved ?? 1);
const vRow = (db, id) => db.sqlite.prepare('SELECT * FROM video_jobs WHERE id = ?').get(id);
const videos = (db) => db.sqlite.prepare(
  'SELECT videos FROM usage WHERE user_id = ?').get('u1')?.videos;
const guestVideos = (db) => db.sqlite.prepare(
  'SELECT videos FROM guest_usage WHERE ip = ?').get('2.2.2.2')?.videos;
const seedUsage = (db, n = 1) => db.sqlite.prepare(
  'INSERT INTO usage (user_id, date, videos) VALUES (?, ?, ?)').run('u1', DATE, n);

// 1) فشل مزود: تحويل لخطأ وردّ مرة واحدة، والتكرار لا يردّ تاني
{
  const db = realDb(); seedUsage(db); addVideo(db, 'v1');
  await failVideoJob(cfgOf(db), vRow(db, 'v1'), 'خطأ');
  ok('فشل الفيديو ردّ الحد ومسح العلامة',
    videos(db) === 0 && vRow(db, 'v1').status === 'error' && vRow(db, 'v1').quota_reserved === 0);
  await failVideoJob(cfgOf(db), vRow(db, 'v1'), 'خطأ');
  await refundVideoJobQuota(cfgOf(db), { ...vRow(db, 'v1'), quota_reserved: 1 });
  ok('تكرار التحويل والرد بلا رد مزدوج', videos(db) === 0);
}

// 2) ماتت العملية بعد التحويل لخطأ وقبل الرد: العلامة باقية والتسوية تردّ
{
  const db = realDb(); seedUsage(db); addVideo(db, 'v2', { status: 'error' });
  await refundVideoJobQuota(cfgOf(db), vRow(db, 'v2'));
  ok('علامة باقية بعد خطأ: الرد حصل مرة', videos(db) === 0 && vRow(db, 'v2').quota_reserved === 0);
  await refundVideoJobQuota(cfgOf(db), { ...vRow(db, 'v2'), quota_reserved: 1 });
  ok('رد تاني مستحيل بالعلامة الممسوحة', videos(db) === 0);
}

// 3) ضيف: الرد لحد الضيف بعنوانه وتاريخ الخصم
{
  const db = realDb();
  db.sqlite.prepare('INSERT INTO guest_usage (ip, date, videos) VALUES (?, ?, 1)')
    .run('2.2.2.2', DATE);
  addVideo(db, 'v3', { user_id: null, guest_ip: '2.2.2.2' });
  await failVideoJob(cfgOf(db), vRow(db, 'v3'), 'خطأ');
  ok('حد فيديو الضيف رجع مرة', guestVideos(db) === 0 && vRow(db, 'v3').quota_reserved === 0);
}

// 4) علامة صفر (مفتاح خاص أو نتيجة اتسلّمت): لا رد مخترع
{
  const db = realDb(); seedUsage(db); addVideo(db, 'v4', { quota_reserved: 0 });
  await failVideoJob(cfgOf(db), vRow(db, 'v4'), 'خطأ');
  ok('بلا علامة حجز لا رد', videos(db) === 1 && vRow(db, 'v4').status === 'error');
}

// 5) وظيفة قديمة بلا علامة: الرد العادي مرة، وتُعلَّم صفرًا في الانتقال
{
  const db = realDb(); seedUsage(db); addVideo(db, 'v5', { quota_reserved: null });
  await failVideoJob(cfgOf(db), vRow(db, 'v5'), 'خطأ');
  ok('وظيفة قديمة: رد عادي وعلامة صفر', videos(db) === 0 && vRow(db, 'v5').quota_reserved === 0);
}

// 6) تسوية مهمة وسائط: وظيفتها الداخلية خطأ بعلامة باقية تردّ مرة،
//    وpending تُغلق وتُردّ، وdone حدها مستحق
{
  const db = realDb(); seedUsage(db, 2);
  addVideo(db, 'v6', { status: 'error' });
  db.sqlite.prepare(
    `INSERT INTO media_jobs (id, user_id, kind, status, created_at, updated_at,
       quota_date, quota_reserved, video_job_id)
     VALUES ('m6', 'u1', 'video', 'error', ?, ?, ?, 1, 'v6')`)
    .run(Date.now(), Date.now(), DATE);
  const m6 = () => db.sqlite.prepare('SELECT * FROM media_jobs WHERE id = ?').get('m6');
  await settleMediaJobQuota(cfgOf(db), m6());
  ok('تسوية: خطأ داخلي بعلامة باقية ردّ مرة ومسح علامتيه',
    videos(db) === 1 && vRow(db, 'v6').quota_reserved === 0 && m6().quota_reserved === 0);
  await settleMediaJobQuota(cfgOf(db), { ...m6(), quota_reserved: 1 });
  ok('تسوية تانية بلا رد مزدوج', videos(db) === 1);

  addVideo(db, 'v7');
  db.sqlite.prepare(
    `INSERT INTO media_jobs (id, user_id, kind, status, created_at, updated_at,
       quota_date, quota_reserved, video_job_id)
     VALUES ('m7', 'u1', 'video', 'error', ?, ?, ?, 1, 'v7')`)
    .run(Date.now(), Date.now(), DATE);
  await settleMediaJobQuota(cfgOf(db),
    db.sqlite.prepare('SELECT * FROM media_jobs WHERE id = ?').get('m7'));
  ok('تسوية: pending داخلية أُغلقت ورُدّ حدها مرة',
    vRow(db, 'v7').status === 'error' && videos(db) === 0);

  db.sqlite.prepare('UPDATE usage SET videos = 1 WHERE user_id = ?').run('u1');
  addVideo(db, 'v8', { status: 'done', quota_reserved: 0 });
  db.sqlite.prepare(
    `INSERT INTO media_jobs (id, user_id, kind, status, created_at, updated_at,
       quota_date, quota_reserved, video_job_id)
     VALUES ('m8', 'u1', 'video', 'error', ?, ?, ?, 1, 'v8')`)
    .run(Date.now(), Date.now(), DATE);
  await settleMediaJobQuota(cfgOf(db),
    db.sqlite.prepare('SELECT * FROM media_jobs WHERE id = ?').get('m8'));
  ok('تسوية: فيديو منجز داخليًا حده مستحق', videos(db) === 1);
}

// 7) نقطة الحالة: pending صامتة من زمان تنتهي بخطأ وردّ، و«تم» بلا
//    نتيجة محفوظة من زمان تُردّ، و«تم» حديثة بلا نتيجة لسه pending
{
  const db = realDb(); seedUsage(db, 2);
  const old = Date.now() - VIDEO_JOB_STALE_MS - 60000;
  addVideo(db, 'v9', { user_id: null, guest_ip: '2.2.2.2', created_at: old });
  db.sqlite.prepare('INSERT INTO guest_usage (ip, date, videos) VALUES (?, ?, 1)')
    .run('2.2.2.2', DATE);
  const status = async (id) => {
    const res = await worker.fetch(
      new Request('https://x.test/api/video/status?id=' + id), { DB: db });
    return res.json();
  };
  const d9 = await status('v9');
  ok('pending صامتة: خطأ واضح وردّ حد الضيف',
    d9.status === 'error' && guestVideos(db) === 0 && vRow(db, 'v9').status === 'error');

  addVideo(db, 'v10', { user_id: null, guest_ip: '2.2.2.2', status: 'done', created_at: old });
  db.sqlite.prepare('UPDATE guest_usage SET videos = 1 WHERE ip = ?').run('2.2.2.2');
  const d10 = await status('v10');
  ok('تم بلا نتيجة من زمان: خطأ وردّ مرة',
    d10.status === 'error' && guestVideos(db) === 0 && vRow(db, 'v10').quota_reserved === 0);

  addVideo(db, 'v11', { user_id: null, guest_ip: '2.2.2.2', status: 'done' });
  const d11 = await status('v11');
  ok('تم حديثة ونتيجتها بتتحفظ: pending لا خطأ', d11.status === 'pending');
}

// 8) التنظيف اليومي: خطأ بعلامة باقية وصامتة بلا استطلاع يُردّان مرة
{
  const db = realDb(); seedUsage(db, 2);
  addVideo(db, 'v12', { status: 'error' });
  addVideo(db, 'v13', { created_at: Date.now() - VIDEO_JOB_STALE_MS - 60000 });
  await worker.scheduled(null, { DB: db });
  ok('تنظيف: العلامة الباقية والصامتة رُدّ حدهما',
    videos(db) === 0 && vRow(db, 'v13').status === 'error' &&
    vRow(db, 'v12').quota_reserved === 0 && vRow(db, 'v13').quota_reserved === 0);
  await worker.scheduled(null, { DB: db });
  ok('تنظيف تاني بلا رد مزدوج', videos(db) === 0);
}

console.log(`video-job-quota: ${passed}/${passed}`);
