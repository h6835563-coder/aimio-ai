# أين تضع المفاتيح؟ — قائمة AIMIO AI البسيطة

> **القاعدة الذهبية:** المفاتيح السرية لا تُرسل في الشات أبدًا، ولا تُكتب في الكود.
> مكانها الوحيد هو **Render → خدمة aimio-ai → Environment**.
> ابدأ بالمفاتيح الخمسة الأولى فقط، والباقي على مهلك — كل مفتاح تضيفه يشتغل تلقائيًا، والمستخدم لا يختار أي مزود.

## خطوات Render بالصور الوصفية

1. **إنشاء حساب:** افتح [render.com](https://render.com) واضغط **Get Started**، وسجّل بحساب GitHub (الأسهل) أو بالبريد.
2. **ارفع المشروع على GitHub:** أنشئ مستودعًا جديدًا وارفع مجلد المشروع كله (فيه `render.yaml` في الجذر). تأكد أنه **لا يوجد أي مفتاح حقيقي** داخل الملفات.
3. **إنشاء الخدمة:** في لوحة Render اضغط **New +** (أعلى اليمين) ثم اختر **Blueprint**.
   - صورة وصفية: قائمة تنسدل فيها خيارات، اختر منها كلمة **Blueprint**.
4. **ربط GitHub:** اختر حسابك ثم مستودع المشروع، واضغط **Connect**. سيقرأ Render ملف `render.yaml` ويعرض خدمة باسم **aimio-ai** وخطة **Free**.
5. **شاشة المفاتيح الواحدة:** سيعرض Render قائمة متغيرات البيئة ويطلب قيمتها. الصق كل مفتاح أمام اسمه (الجدول تحت)، واترك ما ليس عندك فارغًا، ثم اضغط **Apply / Create**.
   - صورة وصفية: صفوف، كل صف فيه اسم مثل `GEMINI_API_KEY` وخانة فارغة بجانبه للصق المفتاح.
6. **إضافة أو تعديل مفتاح لاحقًا:** افتح خدمة **aimio-ai** ثم تبويب **Environment** على الشمال، واضغط **Add Environment Variable**، واكتب الاسم في خانة **Key** والمفتاح في خانة **Value**، ثم **Save Changes**. ستعيد الخدمة التشغيل تلقائيًا.
   - صورة وصفية: زر أزرق مكتوب عليه **Add Environment Variable**، وتحته خانتان: الأولى للاسم والثانية للقيمة.
7. **الرابط:** بعد انتهاء النشر يظهر رابط مثل `https://aimio-ai.onrender.com` أعلى صفحة الخدمة. هذا رابط تطبيقك؛ افتحه من الموبايل واختر «إضافة إلى الشاشة الرئيسية» لتثبيته.
8. **تسجيل دخول جوجل (بعد ظهور الرابط):** من [Google Cloud Console](https://console.cloud.google.com) أنشئ **OAuth client ID** نوع **Web application**، وضع رابط تطبيقك في **Authorized JavaScript origins**، وانشر شاشة الموافقة، ثم ضع الـ Client ID في Render باسم `GOOGLE_CLIENT_ID`.

## جدول المفاتيح

| الموقع | رابط إنشاء المفتاح | الاسم الذي تكتبه في Render | ملاحظة |
|---|---|---|---|
| Gemini ⭐ ابدأ به | https://aistudio.google.com/apikey | `GEMINI_API_KEY` و`GEMINI_MODEL` | حصة مجانية محدودة لكل مشروع. النموذج: اسم متاح في حسابك |
| Groq ⭐ | https://console.groq.com/keys | `GROQ_API_KEY` و`GROQ_MODEL` | طبقة مجانية بحدود؛ انسخ اسم نموذج متاح من حسابك |
| OpenRouter ⭐ | https://openrouter.ai/keys | `OPENROUTER_API_KEY` و`OPENROUTER_MODEL` | نماذج `:free` مجانية بحدود؛ الافتراضي `openrouter/free` |
| Cloudflare Workers AI ⭐ | https://dash.cloudflare.com → API Tokens | `CLOUDFLARE_ACCOUNT_ID` و`CLOUDFLARE_AI_API_TOKEN` و`CLOUDFLARE_MODEL` | التوكن بصلاحية Workers AI؛ Account ID من لوحة حسابك |
| Pollinations ⭐ | https://enter.pollinations.ai/keys | `POLLINATIONS_API_KEY` | اختياري: Classic المجاني يعمل بدونه بحدود صارمة وشعار صغير؛ بالمفتاح حدود أعلى وفيديو |
| SambaNova | https://cloud.sambanova.ai | `SAMBANOVA_API_KEY` و`SAMBANOVA_MODEL` | طبقة مجانية/تجريبية بحدود |
| NVIDIA NIM | https://build.nvidia.com/settings/api-keys | `NVIDIA_API_KEY` و`NVIDIA_MODEL` | تجريبي للتطوير غالبًا |
| Cerebras | https://cloud.cerebras.ai | `CEREBRAS_API_KEY` و`CEREBRAS_MODEL` | رصيد تجريبي/حدود مجانية |
| Mistral | https://console.mistral.ai/api-keys | `MISTRAL_API_KEY` و`MISTRAL_MODEL` | الوضع المجاني قد لا يشمل API؛ قد يحتاج فوترة |
| DeepSeek | https://platform.deepseek.com | `DEEPSEEK_API_KEY` و`DEEPSEEK_MODEL` | مدفوع رخيص غالبًا |
| Together | https://www.together.ai | `TOGETHER_API_KEY` و`TOGETHER_MODEL` | أرصدة بداية ثم مدفوع |
| Hugging Face | https://huggingface.co/settings/tokens | `HF_TOKEN` و`HF_MODEL` | توكن بصلاحية Inference Providers |
| Cohere | https://dashboard.cohere.com/api-keys | `COHERE_API_KEY` و`COHERE_MODEL` | ⚠️ مفتاح التجربة Trial ليس للإنتاج التجاري |
| Meta | منصة Meta للمطورين | `META_API_KEY` و`META_MODEL` | مدفوع غالبًا — يعمل أخيرًا تلقائيًا |
| OpenAI | https://platform.openai.com/api-keys | `OPENAI_API_KEY` و`OPENAI_MODEL` | مدفوع — يعمل أخيرًا تلقائيًا |
| أي موقع جديد | موقع المزود نفسه | `EXTRA_PROVIDERS_JSON` | مصفوفة JSON لأي OpenAI-compatible، بدون تعديل كود |

## متغيرات الوسائط (صور وفيديو)

| الاسم في Render | معناه |
|---|---|
| `POLLINATIONS_IMAGE_MODEL` / `POLLINATIONS_VIDEO_MODEL` | نموذج صورة/فيديو عند Pollinations بمفتاحك (اختياري) |
| `GEMINI_IMAGE_MODEL` / `GEMINI_VIDEO_MODEL` | نموذج صورة/فيديو Gemini من حسابك (يحتاج عادة فوترة) |
| `OPENAI_IMAGE_MODEL` | نموذج صور OpenAI من حسابك |
| `FREE_IMAGE_DAILY_LIMIT` / `FREE_VIDEO_DAILY_LIMIT` | حد الصور والفيديو اليومي لكل حساب (افتراضي 3 و1) |
| `MEDIA_ENABLED` | اكتب `false` لإيقاف الوسائط صراحة |

## متغيرات أساسية لا تنساها

| الاسم في Render | القيمة |
|---|---|
| `SESSION_SECRET` | سر طويل عشوائي تخترعه أنت (40 حرفًا فأكثر) — لا ترسله لأحد |
| `REQUIRE_LOGIN` | `true` قبل النشر العام |
| `GOOGLE_CLIENT_ID` | من Google Cloud بعد ظهور رابط Render |
| `FREE_DAILY_LIMIT` | حد الرسائل اليومي لكل حساب (افتراضي 30) |

> مفتاح واحد شرعي لكل موقع. لا تعمل حسابات كثيرة عند نفس الموقع لتجاوز حصته — التطبيق مصمم على مواقع مختلفة كثيرة، كل موقع بمفتاحه الواحد، والتبديل تلقائي.
