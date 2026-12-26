// إصلاح حزمة نسب مئوية/خطف أدوات (2026-12-27 00:00):
// 1) «الإيجار كام في المية من مرتبي؟» كانت تتخطف لتفصيل مرتب
//    يتجاهل الإيجار، وصياغات الدخل/القسط كانت تقع للمزود.
// 2) «يعني ايه المتوسط الحسابي؟»/«اشرحلي المتوسط» كانت أداة
//    الإحصاء تطلب أرقامًا بدل شرح/مسار عام.
// 3) «لو جبت 45 من 50، النسبة المئوية كام؟» و«زود/نقص 200
//    بنسبة 10%» كانت تقع للمزود رغم إنها حساب حتمي.
// اختبار محلي اصطناعي على الراوتر الكامل بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];
const has = (fn, s, sub) => ok(s + ' ← ' + sub, (fn(q(s)) || '').includes(sub), String(fn(q(s))));
const isNull = (fn, s) => ok('لا خطف: ' + s, fn(q(s)) === null, String(fn(q(s))));

// وحدة: نسبة جزء من المرتب/الدخل
has(__test.salaryReplyText, 'مرتبي 10000 وبدفع إيجار 2500، الإيجار كام في المية من مرتبي؟', 'الإيجار 2,500 من مرتبك 10,000 يعني 25٪ من مرتبك');
has(__test.salaryReplyText, 'مرتبي 10000 جنيه والإيجار 2500 جنيه، الإيجار يمثل كام في المية من المرتب؟', 'يعني 25٪ من مرتبك');
has(__test.salaryReplyText, 'دخلي 8000 وبصرف 2000 مصروف، المصروف كام في المية من دخلي؟', 'المصروف 2,000 من دخلك 8,000 يعني 25٪ من دخلك');
has(__test.salaryReplyText, 'مرتبي 10000 وقسطي 2000، القسط كام في المية من مرتبي؟', 'القسط 2,000 من مرتبك 10,000 يعني 20٪ من مرتبك');
has(__test.salaryReplyText, 'قسطي 2000 ومرتبي 10000، القسط نسبته كام من المرتب؟', 'يعني 20٪ من مرتبك');
has(__test.salaryReplyText, 'إيجار 2500 من مرتب 10000 يبقى كام في المية؟', 'يعني 25٪ من مرتبك');
has(__test.salaryReplyText, 'مصاريف البيت 3000 ودخلي الشهري 10000، المصاريف نسبتها كام من الدخل؟', 'يعني 30٪ من دخلك');
has(__test.salaryReplyText, 'مرتبي 10000 والإيجار 12000، الإيجار كام في المية من مرتبي؟', 'يعني 120٪ من مرتبك');
// حراس مرتب: عام بلا نسبة كما هو، وشرح/نصيحة تحويش للعام
has(__test.salaryReplyText, 'مرتبي 10000', 'مرتبك 10,000 في الشهر');
has(__test.salaryReplyText, 'مرتبي 10000 وبصرف 6000، بحوش كام؟', 'بتحوش 4,000 كل شهر');
has(__test.salaryReplyText, 'مرتبي 10000 عايز احوش 20%', 'تحويش 20٪ من مرتبك 10,000 يعني 2,000');
has(__test.salaryReplyText, 'زود مرتبي 8000 بنسبة 15%', 'مرتبك الجديد يبقى 9,200');
has(__test.salaryReplyText, 'نقص مرتبي 8000 بنسبة 10% يبقى كام؟', 'مرتبك الجديد يبقى 7,200');
isNull(__test.salaryReplyText, 'مرتبي 10000 عايز احوش كام في المية من مرتبي؟');
isNull(__test.salaryReplyText, 'اشرحلي ازاي احسب الإيجار كام في المية من مرتبي 10000 وإيجار 2500');
isNull(__test.salaryReplyText, 'دخلي كام؟');

// وحدة: شرح إحصاء للعام، وحساب بأرقام كما هو
isNull(__test.statsReplyText, 'يعني ايه المتوسط الحسابي؟');
isNull(__test.statsReplyText, 'اشرحلي المتوسط');
isNull(__test.statsReplyText, 'اشرح لي يعني ايه الوسيط؟');
isNull(__test.statsReplyText, 'يعني ايه المتوسط المرجح؟');
isNull(__test.statsReplyText, 'يعني ايه الوسيط والمنوال؟');
has(__test.statsReplyText, 'متوسط 10 و20 و30 كام؟', '= 20');
has(__test.statsReplyText, 'احسب المتوسط الحسابي للأرقام 4 و8 و15', '= 9');
has(__test.statsReplyText, 'الوسيط للأرقام 3 و1 و2 كام؟', 'الوسيط = 2');
has(__test.statsReplyText, 'متوسط الأرقام كام؟', 'ابعت لي الأرقام');

// وحدة: نسبة مئوية وزيادة/نقص
has(__test.gradesReplyText, 'لو جبت 45 من 50، النسبة المئوية كام؟', 'نسبتك 90%');
has(__test.gradesReplyText, 'جبت 45 من 50 في الامتحان، النسبة المئوية كام؟', 'نسبتك 90%');
has(__test.moneyReplyText, '45 من 50 النسبة المئوية كام؟', '45 من 50 يعني 90٪');
has(__test.moneyReplyText, 'النسبة المئوية لـ45 من 50 كام؟', 'يعني 90٪');
has(__test.moneyReplyText, '45 من 180 كام في المية؟', 'يعني 25٪');
has(__test.moneyReplyText, 'زود 200 بنسبة 10%', '200 بعد زيادة 10٪ تبقى 220');
has(__test.moneyReplyText, 'نقص 200 بنسبة 10%', '200 بعد نقص 10٪ تبقى 180');
has(__test.moneyReplyText, 'زود 200 بـ 10% يبقى كام؟', 'تبقى 220');
has(__test.moneyReplyText, '200 نقصها 10 في المية يبقى كام؟', 'تبقى 180');
has(__test.moneyReplyText, 'زود على 200 نسبة 10% كام؟', 'تبقى 220');
has(__test.moneyReplyText, 'زيادة 200 بنسبة 10 في المية كام؟', 'تبقى 220');
has(__test.moneyReplyText, 'قلل 200 بنسبة 10% يبقى كام؟', 'تبقى 180');
// حراس نسب: خصم/ضريبة/بقشيش/قسط/ربح/تغيّر سعر كما هي، وشرح للعام
has(__test.moneyReplyText, 'سعر حاجة 200 جنيه وعليها خصم 10% أدفع كام؟', 'السعر النهائي 180 جنيه');
has(__test.moneyReplyText, 'سعرها 200 وضريبة 14% الإجمالي كام؟', 'الإجمالي بعد الضريبة 228');
has(__test.moneyReplyText, 'فاتورة 200 وبقشيش 10% الإجمالي كام؟', 'الإجمالي 220');
has(__test.moneyReplyText, 'قسط 12000 على 12 شهر يبقى كام كل شهر؟', 'القسط الشهري على 12 شهر يبقى 1,000');
has(__test.moneyReplyText, 'اشتريت بـ300 وبعت بـ450 الربح كام؟', 'الربح 150');
has(__test.moneyReplyText, 'كان 200 بقى 250 الزيادة كام في المية؟', 'الزيادة 50 يعني 25٪');
isNull(__test.moneyReplyText, 'يعني ايه نسبة مئوية؟');
isNull(__test.gradesReplyText, 'يعني ايه نسبة مئوية؟');
isNull(__test.gradesReplyText, 'اشرحلي ازاي احسب نسبتي في الامتحان');
isNull(__test.gradesReplyText, 'درجة الحرارة 45 درجة مئوية');
has(__test.gradesReplyText, 'احسب نسبتي في الامتحان', 'جبت كام درجة والمجموع الكلي كام');

// راوتر كامل: مزود محاكى وقاعدة تنفجر لو لمستها الأدوات الفورية
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام.' }] } }] });
};
const env = { GEMINI_API_KEY: 'test', DB: { prepare() { throw new Error('D1 touched'); } } };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};
const replies = [];

let r = await post('مرتبي 10000 وبدفع إيجار 2500، الإيجار كام في المية من مرتبي؟');
replies.push(r.data.reply);
ok('راوتر: إيجار 25٪ فوري', r.status === 200 && r.data.reply.includes('يعني 25٪ من مرتبك') && providerCalls === 0, JSON.stringify(r));
r = await post('مرتبي 10000 وقسطي 2000، القسط كام في المية من مرتبي؟');
replies.push(r.data.reply);
ok('راوتر: قسط 20٪ فوري', r.status === 200 && r.data.reply.includes('يعني 20٪ من مرتبك') && providerCalls === 0, JSON.stringify(r));
r = await post('فاتورة الكهربا 500 ومرتبي 10000، الفاتورة كام في المية من مرتبي؟');
replies.push(r.data.reply);
ok('راوتر: فاتورة كهربا 5٪ من المرتب', r.status === 200 && r.data.reply.includes('يعني 5٪ من مرتبك') && providerCalls === 0, JSON.stringify(r));
r = await post('متوسط 10 و20 و30 كام؟');
replies.push(r.data.reply);
ok('راوتر: متوسط حساب فوري', r.status === 200 && r.data.reply.includes('= 20') && providerCalls === 0, JSON.stringify(r));
r = await post('لو جبت 45 من 50، النسبة المئوية كام؟');
replies.push(r.data.reply);
ok('راوتر: نسبة درجة 90 فورية', r.status === 200 && r.data.reply.includes('90%') && providerCalls === 0, JSON.stringify(r));
r = await post('زود 200 بنسبة 10%');
replies.push(r.data.reply);
ok('راوتر: زيادة بنسبة فورية', r.status === 200 && r.data.reply.includes('تبقى 220') && providerCalls === 0, JSON.stringify(r));
r = await post('نقص 200 بنسبة 10%');
replies.push(r.data.reply);
ok('راوتر: نقص بنسبة فوري', r.status === 200 && r.data.reply.includes('تبقى 180') && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
replies.push(r.data.reply);
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('كام مساعد عندك؟');
replies.push(r.data.reply);
ok('راوتر: مساعد واحد بلا أرقام', r.status === 200 && r.data.reply.includes('مساعد واحد') && !/\d/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
r = await post('يعني ايه المتوسط الحسابي؟');
ok('راوتر: شرح متوسط يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));
r = await post('اشرحلي المتوسط');
ok('راوتر: اشرح المتوسط يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 2, JSON.stringify(r));
r = await post('يعني ايه نسبة مئوية؟');
ok('راوتر: شرح نسبة يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 3, JSON.stringify(r));
r = await post('إيه عاصمة فرنسا؟');
ok('راوتر: عام يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 4, JSON.stringify(r));
ok('ردود نظيفة بلا نجوم', replies.every((x) => !x.includes('**')));

console.log('\nCHAT-REASON-0000 ' + pass + '/' + pass + ' passed');
