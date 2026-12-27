// 2026-12-27 06:57: عائلة المنطق وجداول الصدق الفورية الجديدة غير
// المغطاة (تقييم بقيم/جدول صدق/تصنيف/تكافؤ/نفي وعكس ومقابل/دي مورغان)
// برموز وكلمات عربي وإنجليزي وحراس ضد الخطف.
// اختبار محلي اصطناعي بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];
const has = (s, sub) => ok(s + ' ← ' + sub, (L(q(s)) || '').includes(sub), String(L(q(s))));
const isNull = (s) => ok('لا خطف: ' + s, L(q(s)) === null, String(L(q(s))));
const L = __test.logicReplyText;
ok('logicReplyText مصدّرة', typeof L === 'function');

/* جداول صدق */
has('اعمل جدول صدق p → q', 'ص | خ | خ');
has('اعمل جدول صدق p → q', 'خ | خ | ص');
has('جدول صدق p ∧ ¬q', 'ص | خ | ص');
has('جدول صدق ن و ق', 'ن ∧ ق');
has('جدول صدق p ⊕ q', 'ص | ص | خ');
has('truth table for p and not q', 'p ∧ ¬q');
has('جدول صدق (p ∨ q) ∧ r', 'ص | خ | ص | ص');
has('جدول صدق p ↔ q', 'خ | ص | خ');
has('p ∧ ¬q', 'جدول صدق');

/* تصنيف */
has('صنف التعبير p ∨ ¬p', 'تحصيل حاصل');
has('هل p ∧ ¬p تحصيل حاصل؟', 'تناقض');
has('صنف (p → q) ↔ (¬q → ¬p)', 'تحصيل حاصل');
has('صنف p → q', 'تعبير ممكن');
has('صنف p او ليس p', 'تحصيل حاصل');
has('is p or not p a tautology?', 'تحصيل حاصل');
has('classify p and not p', 'تناقض');

/* تقييم بقيم معطاة */
has('احسب قيمة p → q عندما p صواب و q خطأ', 'قيمة p → q = خطأ');
has('احسب قيمة p → q عندما p خطأ و q خطأ', 'قيمة p → q = صواب');
has('اذا كان p فان q عندما p صواب وq خطأ', '= خطأ');
has('p ∧ q عندما p=١ و q=٠', 'قيمة p ∧ q = خطأ');
has('evaluate p -> q when p=true and q=false', '= خطأ');
has('احسب ¬(p ∧ q) عندما p صواب و q صواب', '= خطأ');
has('احسب ¬(p ∧ q) عندما p صواب و q صواب', 'p ∧ q = صواب');
has('احسب قيمة ¬صواب', 'قيمة ¬صواب = خطأ');
has('p ∧ q عندما p صواب', 'ناقصني قيمة q');
has('احسب p ∧ q عندما p صواب و p خطأ و q صواب', 'مرة صواب ومرة خطأ');

/* تكافؤ */
has('هل p → q يكافئ ¬q → ¬p؟', 'أيوه متكافئين');
has('هل p → q يكافئ q → p؟', 'مش متكافئين');
has('هل p → q يكافئ q → p؟', 'p = صواب، q = خطأ');
has('هل التعبيران p → q، ¬q → ¬p متكافئان؟', 'أيوه متكافئين');
has('هل ¬(p ∨ q) يكافئ ¬p ∧ ¬q؟', 'أيوه متكافئين');
has('هل p ∧ q يكافئ p ∨ q؟', 'مش متكافئين');

/* نفي وعكس ومعكوس ومقابل */
has('نفي العبارة p → q', 'p ∧ ¬q');
has('نفي p ∧ q', '¬p ∨ ¬q');
has('نفي ¬p', 'بيتبسط لـ p');
has('عكس العبارة p → q', 'العكس (نبدّل المقدم والتالي): q → p');
has('عكس العبارة p → q', 'المعكوس (ننفي الطرفين من غير تبديل): ¬p → ¬q');
has('المقابل العكسي للعبارة ¬p → q', 'المقابل العكسي (نبدّل وننفي): ¬q → p');
has('عكس العبارة p ∧ q', 'مش شرطية');

/* دي مورغان */
has('طبق قانون دي مورغان على ¬(p ∧ q)', '¬(p ∧ q) = ¬p ∨ ¬q');
has('طبق دي مورغان على ¬(p ∨ q)', '¬p ∧ ¬q');
has('طبق دي مورغان على p ∨ q', 'نفيه: ¬(p ∨ q) = ¬p ∧ ¬q');
has('طبق دي مورغان على p → q', 'مش على الصورة دي');

/* تصحيح بدل التخمين */
has('اعمل جدول صدق', 'محتاج التعبير نفسه');
has('جدول صدق المطر ينزل والشمس طالعة', 'رمّز كل عبارة بحرف');
has('جدول صدق p ∧ q ∧ r ∧ s ∧ t', '5 متغيرات');

/* حراس ضد الخطف */
isNull('اشرح المنطق');
isNull('اشرح جدول الصدق');
isNull('ما هو تحصيل الحاصل؟');
isNull('عندي امتحان منطق بكرة ادعيلي');
isNull('نفي الجملة دي ايه');
isNull('فيه تناقض في كلامك');
isNull('انت مين؟');
isNull('كام مساعد عندك؟');
isNull('مواقيت الصلاة امتى النهاردة');
isNull('ارسم صورة قطة');
isNull('اعمل فيديو عن المنطق');
isNull('اشتري ايفون بكام');
isNull('اجمع المتجهين (1, 2) و(3, 4)');
isNull('أوجد محدد المصفوفة [[1, 2], [3, 4]]');
isNull('اجمع (3+4i) و(1-2i)');
isNull('احسب 15% من 200');
isNull('جدول الضرب في 7');

/* راوتر بمزود محاكى: الفوري قبل المزود، والعام يروح للمزود */
let providerCalls = 0;
let providerText = 'رد من المسار العام.';
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: providerText }] } }] });
};
const env = { GEMINI_API_KEY: 'test-key' };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://amxo.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};
const replies = [];
const instant = async (content, sub, label) => {
  const before = providerCalls;
  const r = await post(content);
  replies.push(r.data.reply);
  ok('راوتر: ' + label, r.status === 200 && r.data.reply.includes(sub) && providerCalls === before,
    JSON.stringify(r) + ' calls=' + providerCalls);
};
await instant('اعمل جدول صدق p → q', 'جدول صدق التعبير p → q', 'جدول صدق فوري');
await instant('احسب قيمة p → q عندما p صواب و q خطأ', '= خطأ', 'تقييم فوري');
await instant('هل p → q يكافئ ¬q → ¬p؟', 'أيوه متكافئين', 'تكافؤ فوري');
await instant('انت مين؟', 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', 'هوية حرفية');
{
  const r = await post('انت مين؟');
  ok('راوتر: هوية حرفية بالضبط', r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0,
    JSON.stringify(r));
}
await instant('كام مساعد عندك؟', 'مساعد واحد', 'مساعد واحد بلا أرقام');
/* رجوع للعائلات السابقة */
await instant('اجمع المتجهين (1, 2) و(3, 4)', '= (4, 6)', 'متجهات 0612');
await instant('اجمع (3+4i) و(1-2i)', '= 4 + 2i', 'مركبة 0512');
await instant('أوجد محدد المصفوفة [[1, 2], [3, 4]]', 'محدد المصفوفة = -2', 'مصفوفات 0412');
await instant('احسب 15% من 200', '30', 'حاسبة نسبة');
{
  const r = await post('اشرح لي المنطق وجداول الصدق');
  ok('راوتر: شرح المنطق يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1,
    JSON.stringify(r));
}
ok('ردود نظيفة بلا ** وبلا $', replies.every((x) => !String(x).includes('**') && !String(x).includes('$')),
  JSON.stringify(replies));
ok('بلا ذكر مزودين', replies.every((x) => !/(gemini|openai|chatgpt|claude|مزود)/i.test(String(x))),
  JSON.stringify(replies));
console.log(`chat-reason-0657 ${pass}/${pass}`);
