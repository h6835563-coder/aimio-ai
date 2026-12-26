// إصلاح 3 أخطاء تفكير/خطف أدوات (2026-12-26 23:27):
// 1) خصم عكسي بصياغات طبيعية («اشتريت بـ90 بعد خصم 10% كانت بكام
//    قبل الخصم؟» كانت ترجع 81 بدل 100، و«أصلها كام؟» كذلك).
// 2) سرعة/زمن/مسافة («سرعتها 60 كيلومتر في الساعة والمسافة 150
//    توصل في قد ايه؟» كانت تطلب السرعة المعطاة، و«قطار سرعته 60
//    هيمشي 3 ساعات هيقطع كام؟» كانت تقع للمزود بحارس القطر).
// 3) علاقات عمر («فرق العمر»/أكبر بـ/مجموع+فرق/ضعف+مجموع) كانت
//    كلها تقع للمزود رغم إنها حساب حتمي صريح.
// اختبار محلي اصطناعي على الراوتر الكامل بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];
const has = (fn, s, sub) => ok(s + ' ← ' + sub, (fn(q(s)) || '').includes(sub), String(fn(q(s))));
const isNull = (fn, s) => ok('لا خطف: ' + s, fn(q(s)) === null, String(fn(q(s))));

// وحدة: خصم عكسي
has(__test.moneyReplyText, 'اشتريت حاجة بـ 90 جنيه بعد خصم 10%، كانت بكام قبل الخصم؟', 'السعر الأصلي قبل الخصم 100 جنيه');
has(__test.moneyReplyText, 'دفعت 90 جنيه بعد خصم 10%، كانت بكام؟', 'السعر الأصلي قبل الخصم 100 جنيه');
has(__test.moneyReplyText, 'حاجة بـ90 بعد خصم 10% أصلها كام؟', 'السعر الأصلي قبل الخصم 100');
has(__test.moneyReplyText, 'سعرها قبل الخصم كام لو بعد خصم 20% بقت 80؟', 'السعر الأصلي قبل الخصم 100');
has(__test.moneyReplyText, 'حاجة بـ80 بعد خصم 20% سعرها الأصلي كام؟', 'السعر الأصلي قبل الخصم 100');
has(__test.moneyReplyText, 'بعد الخصم بقى 400 والخصم 20% الأصل كان كام', 'السعر الأصلي قبل الخصم 500');
// أمامي لا يُعكس
has(__test.moneyReplyText, 'سعر حاجة 100 جنيه وعليها خصم 20% أدفع كام؟', 'السعر النهائي 80 جنيه');
has(__test.moneyReplyText, 'سعرها الأصلي 100 جنيه وعليها خصم 20% أدفع كام؟', 'السعر النهائي 80 جنيه');
has(__test.moneyReplyText, 'الأصلي 100 خصم 20% كام؟', 'السعر النهائي 80');
has(__test.moneyReplyText, 'قبل الخصم كان سعرها 100 وعليها خصم 20% أدفع كام؟', 'السعر النهائي 80');
has(__test.moneyReplyText, 'حاجة سعرها 100 بعد خصم 20% هتبقى بكام؟', 'السعر النهائي 80');
isNull(__test.moneyReplyText, 'يعني ايه خصم؟');

// وحدة: سرعة/زمن/مسافة
has(__test.travelReplyText, 'عربية سرعتها 60 كيلومتر في الساعة والمسافة 150 كيلومتر، توصل في قد ايه؟', 'ساعتين و30 دقيقة');
has(__test.travelReplyText, 'عربية ماشية 60 كم/ساعة هتوصل بعد قد ايه لو المسافة 150 كم؟', 'ساعتين و30 دقيقة');
has(__test.travelReplyText, 'قطار سرعته 60 كم/ساعة هيمشي 3 ساعات، هيقطع كام كيلومتر؟', 'حوالي 180 كيلو');
has(__test.travelReplyText, 'عربية سرعته 60 كم/ساعة هتمشي ساعتين، هتقطع كام كيلومتر؟', 'حوالي 120 كيلو');
has(__test.travelReplyText, 'عربية مشيت 150 كم في ساعتين ونص، سرعتها كام؟', 'حوالي 60 كم في الساعة');
isNull(__test.travelReplyText, 'القطر بيطلع الساعة كام من رمسيس؟');
isNull(__test.travelReplyText, 'عايز احجز تذكرة قطر بكره');
isNull(__test.travelReplyText, 'يعني ايه السرعة والمسافة؟');

// وحدة: علاقات عمر
has(__test.relativeAgeReplyText, 'أنا عمري 30 سنة وأخويا عمره 20 سنة، فرق العمر بيننا كام؟', 'فرق العمر 10 سنة');
has(__test.relativeAgeReplyText, 'عمري 30 وأخويا 20 فرق العمر كام؟', 'فرق العمر 10 سنة');
has(__test.relativeAgeReplyText, 'أنا أكبر من أخويا بـ 5 سنين وأنا عمري 30، أخويا عمره كام؟', 'عمره 25 سنة');
has(__test.relativeAgeReplyText, 'أنا أكبر من أخويا بـ 5 سنين وأخويا عمره 20، أنا عمري كام؟', 'عمرك 25 سنة');
has(__test.relativeAgeReplyText, 'أنا أصغر من أخويا بـ 5 سنين وأخويا عمره 30، أنا عمري كام؟', 'عمرك 25 سنة');
has(__test.relativeAgeReplyText, 'أخويا أكبر مني بـ 5 سنين وأخويا عمره 20، أنا عمري كام؟', 'عمرك 15 سنة');
has(__test.relativeAgeReplyText, 'مجموع عمرينا 60 وأنا أكبر منه بـ 10 سنين، عمري كام وعمره كام؟', 'عمرك 35 سنة وعمره 25 سنة');
has(__test.relativeAgeReplyText, 'عمري ضعف عمر ابني ومجموع عمرينا 60 سنة، عمري كام؟', 'عمرك 40 سنة وعمره 20 سنة');
has(__test.relativeAgeReplyText, 'عمري 20 سنة، بعد 10 سنين عمري هيبقى كام؟', 'هيبقى عمرك 30 سنة');
has(__test.relativeAgeReplyText, 'عمري 30 سنة، من 5 سنين كان عمري كام؟', 'كان عمرك 25 سنة');
isNull(__test.relativeAgeReplyText, 'يعني ايه فرق العمر؟');
isNull(__test.relativeAgeReplyText, 'اشرحلي ازاي احسب فرق العمر بين شخصين');
isNull(__test.relativeAgeReplyText, 'فرق العمر بيننا 5 سنين وأنا عمري 30 هو عمره كام؟');
isNull(__test.relativeAgeReplyText, 'عمري 30 سنة اتولدت سنة كام؟');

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

let r = await post('اشتريت حاجة بـ 90 جنيه بعد خصم 10%، كانت بكام قبل الخصم؟');
ok('راوتر: خصم عكسي 100 فوري', r.status === 200 && r.data.reply.includes('السعر الأصلي قبل الخصم 100 جنيه') && providerCalls === 0, JSON.stringify(r));
r = await post('عربية سرعتها 60 كيلومتر في الساعة والمسافة 150 كيلومتر، توصل في قد ايه؟');
ok('راوتر: وقت مشوار فوري', r.status === 200 && r.data.reply.includes('ساعتين و30 دقيقة') && providerCalls === 0, JSON.stringify(r));
r = await post('قطار سرعته 60 كم/ساعة هيمشي 3 ساعات، هيقطع كام كيلومتر؟');
ok('راوتر: مسافة قطر فورية', r.status === 200 && r.data.reply.includes('حوالي 180 كيلو') && providerCalls === 0, JSON.stringify(r));
r = await post('أنا عمري 30 سنة وأخويا عمره 20 سنة، فرق العمر بيننا كام؟');
ok('راوتر: فرق عمر فوري', r.status === 200 && r.data.reply.includes('فرق العمر 10 سنة') && providerCalls === 0, JSON.stringify(r));
r = await post('متوسط 10 و20 و30 كام؟');
ok('راوتر: متوسط سليم', r.status === 200 && r.data.reply.includes('= 20') && providerCalls === 0, JSON.stringify(r));
r = await post('15% من 200 كام؟');
ok('راوتر: نسبة من عدد سليمة', r.status === 200 && r.data.reply.includes('= 30') && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('كام مساعد عندك؟');
ok('راوتر: مساعد واحد بلا أرقام', r.status === 200 && r.data.reply.includes('مساعد واحد') && !/\d/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
r = await post('يعني ايه خصم؟');
ok('راوتر: شرح خصم يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));
r = await post('يعني ايه فرق العمر؟');
ok('راوتر: شرح فرق عمر يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 2, JSON.stringify(r));
r = await post('إيه عاصمة فرنسا؟');
ok('راوتر: عام يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 3, JSON.stringify(r));
ok('ردود نظيفة بلا نجوم', ![r.data.reply].some((x) => x.includes('**')));

console.log('\nCHAT-REASON-2327 ' + pass + '/' + pass + ' passed');
