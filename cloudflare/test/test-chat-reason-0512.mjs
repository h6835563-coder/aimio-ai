// 2026-12-27 05:12: (1) تنظيف LaTeX الخام من ردود المسار العام
// (ملحوظة حية: «$2 \times 3$») و(2) عائلة الأعداد المركبة الفورية
// الجديدة غير المغطاة. اختبار محلي اصطناعي بمزود محاكى، لا يثبت
// نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];
const has = (fn, s, sub) => ok(s + ' ← ' + sub, (fn(q(s)) || '').includes(sub), String(fn(q(s))));
const isNull = (fn, s) => ok('لا خطف: ' + s, fn(q(s)) === null, String(fn(q(s))));
const Z = __test.complexReplyText;
const L = __test.cleanReplyText;
ok('complexReplyText وcleanReplyText مصدّرتان', typeof Z === 'function' && typeof L === 'function');

/* --- 1) LaTeX: قبل/بعد --- */
const latexCases = [
  ['الناتج $2 \\times 3 = 6$ بالظبط', 'الناتج 2 × 3 = 6 بالظبط'],
  ['$$\\frac{1}{2} + \\sqrt{16} = \\frac{9}{2}$$', '(1)/(2) + √(16) = (9)/(2)'],
  ['\\(x^2 + y_{1} \\leq \\pi\\)', 'x² + y_(1) ≤ π'],
  ['\\[\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}\\]', 'Σ_(k=1)^(n) k = (n(n+1))/(2)'],
  ['$\\sin^2\\theta + \\cos^2\\theta = 1$', 'sin²θ + cos²θ = 1'],
  ['$a \\cdot b \\div c \\pm d \\approx \\infty$', 'a · b ÷ c ± d ≈ ∞'],
  ['$\\frac{\\frac{1}{2}}{3}$', '((1)/(2))/(3)'],
  ['$\\text{السرعة} = \\frac{\\text{المسافة}}{\\text{الزمن}}$', 'السرعة = (المسافة)/(الزمن)'],
  ['$e^{i\\pi} + 1 = 0$', 'e^(iπ) + 1 = 0'],
  ['$\\sqrt[3]{8} = 2$', '√[3](8) = 2'],
  ['2 \\times 3 = 6', '2 × 3 = 6'],
  ['$\\alpha + \\beta \\rightarrow \\gamma$', 'α + β → γ'],
  ['$x \\in \\mathbb{R}$', 'x ∈ R'],
  ['$50\\%$ من العدد', '50% من العدد'],
];
for (const [before, after] of latexCases) {
  ok('LaTeX: ' + before, L(before) === after, JSON.stringify(L(before)));
  ok('بلا $ ولا أوامر: ' + before, !L(before).includes('$') && !/\\[a-zA-Z]/.test(L(before)));
}
// ردود سليمة لا تُكسر
for (const s of ['السعر $5 والخصم $10 بس، يعني توفر $5.',
  'رد عادي سليم تمامًا من غير أي رموز.',
  'مسار الملف C:\\new\\test زي ما هو.',
  'الناتج 2 × 3 = 6 والجذر √16 = 4.',
  'الهوية: أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.']) {
  ok('سليم بلا كسر: ' + s, L(s) === s, JSON.stringify(L(s)));
}
ok('تنظيف ** يفضل شغال', L('**عريض** ونص') === 'عريض ونص');
ok('guardReply ينظف LaTeX كمان', __test.guardReply('الناتج $2 \\times 3$') === 'الناتج 2 × 3',
  __test.guardReply('الناتج $2 \\times 3$'));

/* --- 2) الأعداد المركبة --- */
// عمليات ثنائية بخطوات، وبصيغتي i وت وأرقام عربية
has(Z, 'اجمع (3+4i) و(1-2i)', '= 4 + 2i');
has(Z, 'اجمع ٣+٤ت و١-٢ت', '= 4 + 2i');
has(Z, 'اطرح (1+2i) من (5+7i)', '= 4 + 5i');
has(Z, '(5+7i) - (1+2i) كام؟', '= 4 + 5i');
has(Z, 'اضرب (3+4i) في (1+2i)', '= -5 + 10i');
has(Z, 'اضرب (3+4i) في (1+2i)', 'i^2 = -1');
has(Z, 'اقسم (3+4i) على (1-2i)', '= -1 + 2i');
has(Z, 'اقسم (1+i) على (1-i)', '= i');
has(Z, 'اجمع (1/2+1/3i) و(1/2-1/3i)', '= 1');
has(Z, 'اضرب (3+4i) في 2', '= 6 + 8i');
// مرافق ومقياس وسعة وصور
has(Z, 'مرافق 3 - 4i ايه؟', 'هو 3 + 4i');
has(Z, 'مقياس العدد المركب 3+4i كام؟', '= 5');
has(Z, 'مقياس 1+i كام؟', '1.4142');
has(Z, 'سعة العدد المركب 1+i كام؟', '45°');
has(Z, 'سعة العدد المركب 1+i كام؟', 'π/4');
has(Z, 'سعة العدد المركب -1+0i كام؟', '180°');
has(Z, 'اكتب 3+4i بالصورة القطبية', '5(cos 53.1301° + i sin 53.1301°)');
has(Z, 'اكتب 1+i بالصورة الأسية', 'e^(i×π/4)');
has(Z, 'حول 5(cos 60 + i sin 60) للصورة الجبرية', '2.5 + 4.3301i');
// قوى وجذر سالب وأجزاء ومعكوس وتساوي ونوع
has(Z, 'i^7 كام؟', 'i^7 = -i');
has(Z, 'ت أس 23 كام؟', 'i^23 = -i');
has(Z, '(1+i)^2 كام؟', '= 2i');
has(Z, 'جذر -16 كام؟', '= 4i');
has(Z, 'الجزء الحقيقي في 5-2i كام؟', 'هو 5');
has(Z, 'الجزء التخيلي في 5-2i كام؟', 'هو -2');
has(Z, 'معكوس 3+4i ايه؟', '3/25 - 4/25i');
has(Z, 'هل 3+4i يساوي 3+4i؟', 'متساويان');
has(Z, 'هل 3+4i يساوي 3-4i؟', 'مش متساويين');
has(Z, 'هل 5+0i عدد حقيقي؟', 'عدد حقيقي');
has(Z, 'هل 0+3i عدد حقيقي؟', 'تخيلي بحت');
// مستحيل وبيانات ناقصة
has(Z, 'اقسم (3+4i) على (0+0i)', 'غير معرّفة');
has(Z, 'سعة العدد المركب 0+0i كام؟', 'غير معرّفة');
has(Z, 'معكوس 0+0i ايه؟', 'مالوش معكوس');
has(Z, 'مقياس العدد المركب كام؟', 'ابعت لي العدد المركب نفسه');
has(Z, 'اجمع (3+4i)', 'عددين مركبين');
// حراس: شرح وهوية وصلاة وصور وفيديو وعائلات قريبة لا تُخطف
isNull(Z, 'اشرح لي الأعداد المركبة');
isNull(Z, 'يعني ايه عدد مركب؟');
isNull(Z, 'عندي امتحان أعداد مركبة بكره');
isNull(Z, 'انت مين؟');
isNull(Z, 'مواقيت الصلاة النهارده ايه؟');
isNull(Z, 'ارسم صورة عدد مركب 3+4i');
isNull(Z, 'اعمل فيديو عن الأعداد المركبة');
isNull(Z, 'احسب 15% من 200');
isNull(Z, 'أوجد محدد المصفوفة [[1, 2], [3, 4]]');
isNull(Z, 'عدد مركب 3+4i');

/* --- راوتر كامل بمزود محاكى --- */
let providerCalls = 0;
let providerText = 'رد من المسار العام.';
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: providerText }] } }] });
};
const env = { GEMINI_API_KEY: 'test-key' };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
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
await instant('اجمع (3+4i) و(1-2i)', '= 4 + 2i', 'جمع مركب فوري');
await instant('مقياس العدد المركب 3+4i كام؟', '= 5', 'مقياس فوري');
await instant('اقسم (3+4i) على (0+0i)', 'غير معرّفة', 'مستحيل قسمة على صفر');
await instant('انت مين؟', 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', 'هوية حرفية');
{
  const r = await post('انت مين؟');
  ok('راوتر: هوية حرفية بالضبط', r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0,
    JSON.stringify(r));
}
await instant('كام مساعد عندك؟', 'مساعد واحد', 'مساعد واحد بلا أرقام');
// رجوع للعائلات السابقة
await instant('أوجد محدد المصفوفة [[1, 2], [3, 4]]', 'محدد المصفوفة = -2', 'مصفوفات 0412');
await instant('حول 255 إلى النظام الثنائي', '11111111', 'أنظمة عد');
await instant('أوجد القاسم المشترك الأكبر للعددين 24 و36', 'هو 12', 'نظرية أعداد');
await instant('بسط الكسر 18/24', '3/4', 'جبر كسور');
await instant('احسب 15% من 200', '30', 'حاسبة نسبة');
// الشرح العام يروح للمزود وLaTeX فيه يتنظف قبل ما يوصل
{
  providerText = 'الضرب يعني تكرار الجمع: $2 \\times 3 = 6$ وكمان $\\frac{1}{2}$ نص.';
  const r = await post('اشرح لي يعني ايه ضرب الأعداد');
  replies.push(r.data.reply);
  ok('راوتر: شرح عام بـLaTeX يتنظف', r.status === 200 && providerCalls === 1
    && r.data.reply === 'الضرب يعني تكرار الجمع: 2 × 3 = 6 وكمان (1)/(2) نص.',
    JSON.stringify(r));
}
{
  providerText = 'رد من المسار العام.';
  const r = await post('اشرح لي الأعداد المركبة');
  ok('راوتر: شرح المركبة يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 2,
    JSON.stringify(r));
}
ok('ردود نظيفة بلا ** وبلا $', replies.every((x) => !String(x).includes('**') && !String(x).includes('$')),
  JSON.stringify(replies));
ok('بلا ذكر مزودين', replies.every((x) => !/(gemini|openai|chatgpt|claude|مزود)/i.test(String(x))),
  JSON.stringify(replies));
console.log(`chat-reason-0512 ${pass}/${pass}`);
