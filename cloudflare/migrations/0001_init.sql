-- AIMIO AI على Cloudflare D1 — المخطط الأولي
-- التطبيق: npx wrangler d1 migrations apply aimio-db --remote
-- (وللتجربة المحلية: نفس الأمر مع --local)

-- حسابات جوجل وحالة كل مستخدم (دردشات/ذاكرة/إعدادات) — الضيف لا يُحفظ له شيء هنا
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  picture TEXT,
  created_at TEXT NOT NULL,
  last_login_at TEXT,
  state_json TEXT,
  state_updated_at TEXT
);

-- الحدود اليومية لكل حساب (رسائل/صور/فيديو)
CREATE TABLE IF NOT EXISTS usage (
  user_id TEXT NOT NULL,
  date TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  images INTEGER NOT NULL DEFAULT 0,
  videos INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, date)
);

-- حدود وسائط الضيف لكل IP في اليوم (حماية للحصة المجانية فقط)
CREATE TABLE IF NOT EXISTS guest_usage (
  ip TEXT NOT NULL,
  date TEXT NOT NULL,
  images INTEGER NOT NULL DEFAULT 0,
  videos INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (ip, date)
);

-- حد معدل الطلبات لكل IP (نافذة دقيقة)
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT NOT NULL,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, window_start)
);

-- إيقاع المسار المجاني المحدود (فاصل 45 ثانية) عبر كل الـisolates
CREATE TABLE IF NOT EXISTS pacer (
  name TEXT PRIMARY KEY,
  last_start INTEGER NOT NULL DEFAULT 0,
  blocked_until INTEGER NOT NULL DEFAULT 0
);

-- وظائف إنشاء الفيديو (النتيجة نفسها في blob_chunks)
CREATE TABLE IF NOT EXISTS video_jobs (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  provider TEXT NOT NULL,
  provider_job_id TEXT,
  status TEXT NOT NULL,
  error TEXT,
  result_mime TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_video_jobs_created ON video_jobs (created_at);

-- كاش صور المسار المجاني (نفس الوصف = نفس الصورة بدون دور جديد)
CREATE TABLE IF NOT EXISTS image_cache (
  owner TEXT PRIMARY KEY,
  mime TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

-- نتائج كبيرة مقسمة (حد صف D1 هو 2MB): owner = 'vid:<jobId>' أو 'img:<hash>'
CREATE TABLE IF NOT EXISTS blob_chunks (
  owner TEXT NOT NULL,
  idx INTEGER NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (owner, idx)
);
