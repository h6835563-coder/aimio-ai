# AIMIO AI على Cloudflare Workers

نسخة مجانية برابط قصير دائم `https://aimio.<subdomain-حسابك>.workers.dev`
— بلا فترة تجربة تنتهي وبلا بطاقة ائتمان على الخطة المجانية.
نفس واجهة `../public/` ونفس API نسخة Node (`/api/config`, `/api/me`,
`/api/auth/google`, `/api/auth/logout`, `/api/state`, `/api/chat`,
`/api/image`, `/api/video`, `/api/video/status`) وبنفس أسماء متغيرات البيئة.
التخزين في **D1** (حسابات جوجل، حالة كل مستخدم، الحدود اليومية، وظائف الفيديو).

## خطوات النشر (مرة واحدة)

1. اعمل حساب Cloudflare مجاني، واختار **subdomain قصير** لحساب Workers
   (هو الجزء اللي بعد `aimio.` في الرابط، فاختره قصيرًا من أول مرة).
2. من مجلد `cloudflare/`:
   ```bash
   npm install
   npx wrangler login
   npx wrangler d1 create aimio-db
   ```
   الصق `database_id` اللي يطلع في `wrangler.toml` مكان
   `REPLACE_WITH_D1_DATABASE_ID`.
3. طبّق مخطط قاعدة البيانات:
   ```bash
   npx wrangler d1 migrations apply aimio-db --remote
   ```
4. حط `GOOGLE_CLIENT_ID` في `[vars]` داخل `wrangler.toml` (معرّف عام)،
   وضيف رابط `https://aimio.<subdomain>.workers.dev` في
   **Authorized JavaScript origins** لعميل OAuth عند جوجل.
5. اضبط الأسرار (أسماؤها في `.dev.vars.example`، والقيم لا تدخل الكود أبدًا):
   ```bash
   npx wrangler secret put SESSION_SECRET
   npx wrangler secret put GEMINI_API_KEY
   # وكل مفتاح مزود آخر متوفر بنفس الطريقة
   ```
6. انشر:
   ```bash
   npx wrangler deploy
   ```
   هيطلع الرابط النهائي `https://aimio.<subdomain>.workers.dev`.

للتجربة المحلية: انسخ `.dev.vars.example` إلى `.dev.vars` واملأ القيم، ثم
`npx wrangler d1 migrations apply aimio-db --local` وبعدها `npm run dev`.
اختبار المحاكاة بدون نشر: `npm test`.

## ملحوظات مهمة

- **الحدود المجانية** (قابلة للتغيير من Cloudflare): Workers ‏100,000 طلب/يوم
  (الأصول الثابتة لا تُحسب)، D1 ‏5GB تخزين و5 ملايين صف قراءة و100 ألف صف
  كتابة/يوم. كافية للبداية، وليست «غير محدودة».
- **البيانات تبدأ جديدة**: حسابات/دردشات نسخة Railway في `data/db.json`
  لا تنتقل تلقائيًا؛ المستخدم يسجل دخول من جديد على الرابط الجديد.
- **SESSION_SECRET إلزامي** قبل النشر، وإلا الجلسات تنتهي مع إعادة تدوير
  الـisolate. تغييره لاحقًا يُخرج كل المستخدمين (يسجلون دخول من جديد).
- قيم `[vars]` في `wrangler.toml` تُكتب فوق تعديلات لوحة Cloudflare عند كل
  نشر من هذا المجلد؛ الأسرار المضبوطة بـ`secret put` لا تتأثر.
- إنشاء الفيديو بمفتاح Pollinations يعمل بوظيفة غير متزامنة تُستطلع حالتها؛
  فيديو Gemini متزامن داخل الطلب نفسه (قد ينتظر العميل حتى تجهز النتيجة)،
  لأن Workers لا يضمن إكمال عمل طويل بعد إرسال الرد.
- إيقاع المسار المجاني المحدود (فاصل 45 ثانية) محفوظ في D1 عبر كل
  الـisolates؛ لو الانتظار طويل يرجع رد «مشغول» بلا أرقام بدل تعليق الطلب.
- مفتاح شرعي واحد لكل موقع، والتبديل تلقائي خلف الكواليس فقط؛ لا أسماء
  مزودين ولا أرقام انتظار تظهر للمستخدم أبدًا.
