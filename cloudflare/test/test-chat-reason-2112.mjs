// إصلاح 3 أخطاء تفكير/خطف أدوات (2026-12-26 21:12):
// 1) عدّ حروف كلمة/نص قصير مذكور في السؤال نفسه بدل طلب إرسال النص.
// 2) مسألة كمية يومية لا تُخطف كتاريخ. 3) فرض يوم الأسبوع يُحترم.
// اختبار محلي اصطناعي على الراوتر الكامل بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];

// وحدة: عدّ الحروف داخل السؤال
ok('مصر 3 حروف', (__test.textReplyText(q('كم عدد الحروف في كلمة مصر؟')) || '').includes('«مصر» 3 حروف'));
ok('توضيح المسافات والتشكيل', (__test.textReplyText(q('كم عدد الحروف في كلمة مصر؟')) || '').includes('من غير المسافات والتشكيل'));
ok('كلمة بين علامات تنصيص', (__test.textReplyText(q('عدد حروف كلمة "مدرسة" كام؟')) || '').includes('5 حروف'));
ok('نص قصير بين علامات', (__test.textReplyText(q('كم عدد حروف «سلام عليكم»؟')) || '').includes('9 حروف'));
ok('عام عن الحروف لا خطف', __test.textReplyText(q('كم عدد حروف اللغة العربية؟')) === null);
ok('هجائية لا خطف', __test.textReplyText(q('كم عدد الحروف الهجائية؟')) === null);

// وحدة: كمية يومية وفرض يوم الأسبوع
ok('تفاح ينقص للصفر', (__test.dailyQuantityReplyText(q('عندي 5 تفاحات وكل يوم باكل واحدة، بعد 5 أيام هيبقى معايا كام؟')) || '').includes('معاك 0'));
ok('أرقام عربية ٥', (__test.dailyQuantityReplyText(q('عندي ٥ تفاحات وكل يوم باكل واحدة، بعد ٥ أيام هيبقى معايا كام؟')) || '').includes('معاك 0'));
ok('زيادة يومية', (__test.dailyQuantityReplyText(q('عندي 20 كتاب وكل يوم بشتري 2، بعد 4 أيام هيبقى معايا كام؟')) || '').includes('معاك 28'));
ok('لا ينزل تحت الصفر', (__test.dailyQuantityReplyText(q('عندي 3 برتقالات وكل يوم باكل واحدة، بعد 5 أيام هيبقى معايا كام؟')) || '').includes('مش بينزل تحت الصفر'));
ok('فرض الاتنين +100 = الأربعاء', (__test.hypotheticalWeekdayReplyText(q('لو النهارده الاتنين، بعد 100 يوم هيبقى يوم إيه؟')) || '').includes('هيبقى الأربعاء'));
ok('ذكر الفرض في الرد', (__test.hypotheticalWeekdayReplyText(q('لو النهارده الاتنين، بعد 100 يوم هيبقى يوم إيه؟')) || '').includes('على فرض إن النهارده الاتنين'));
ok('قبل 10 أيام من فرض الجمعة = الثلاثاء', (__test.hypotheticalWeekdayReplyText(q('إذا كان اليوم الجمعة، قبل 10 أيام كان يوم إيه؟')) || '').includes('هيبقى الثلاثاء'));
ok('بلا فرض لا فرض', __test.hypotheticalWeekdayReplyText(q('بعد 5 أيام هيبقى يوم إيه؟')) === null);

// راوتر كامل: مزود محاكى وقاعدة تنفجر لو لمستها الأدوات الفورية
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام.' }] } }] });
};
const env = { GEMINI_API_KEY: 'test-key', DB: { prepare() { throw new Error('D1 touched'); } } };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};

let r = await post('كم عدد الحروف في كلمة مصر؟');
ok('راوتر: مصر 3 حروف فوري', r.status === 200 && r.data.reply.includes('3 حروف') && !r.data.reply.includes('ابعت النص') && providerCalls === 0, JSON.stringify(r));
r = await post('عندي 5 تفاحات وكل يوم باكل واحدة، بعد 5 أيام هيبقى معايا كام؟');
ok('راوتر: تفاح صفر لا تاريخ', r.status === 200 && r.data.reply.includes('معاك 0') && !/الخميس|ديسمبر/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
r = await post('لو النهارده الاتنين، بعد 100 يوم هيبقى يوم إيه؟');
ok('راوتر: فرض الاتنين أربعاء', r.status === 200 && r.data.reply.includes('الأربعاء') && r.data.reply.includes('على فرض') && providerCalls === 0, JSON.stringify(r));
r = await post('بعد 5 أيام هيبقى يوم إيه؟');
ok('راوتر: تاريخ حقيقي بلا فرض يفضل تاريخ', r.status === 200 && /يبقى (الأحد|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|السبت)/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('كم عدد حروف اللغة العربية؟');
ok('راوتر: عام عن الحروف يروح للمسار العام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));
r = await post('إيه عاصمة فرنسا؟');
ok('راوتر: عام يروح للمسار العام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 2, JSON.stringify(r));
ok('ردود نظيفة بلا نجوم', ![r.data.reply].some((x) => x.includes('**')));

console.log('\nCHAT-REASON-2112 ' + pass + '/' + pass + ' passed');
