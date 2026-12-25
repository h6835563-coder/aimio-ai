{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCities = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cities","name":"المدن","trigger":"مدن وحضر","emoji":"🏙️","intro":"أنا مساعد المدن 🏙️ أشرح كيف تنمو المدن وأحياؤها ومواصلاتها وخدماتها وتخطيطها ومشاكلها وحلولها. قولي مدينتك أو سؤالك.","calcExample":"مثال محسوب: مدينة سكانها مليون نسمة ومساحتها 200 كيلومتر مربع، فكثافتها السكانية 5000 نسمة في الكيلومتر المربع، وكلما زادت الكثافة احتاجت مواصلات عامة أقوى.","concepts":[["نمو","كيف تنمو المدن","المدن تنمو حول ميناء أو نهر أو تقاطع طرق أو صناعة، ثم تتوسع بأحياء جديدة، والتخطيط المبكر يمنع العشوائية والزحام."],["أحياء","أحياء المدينة","في المدينة مركز تجاري تاريخي وأحياء سكنية ومناطق صناعية وجامعات ومستشفيات، وخلط الاستخدامات يقلل المشاوير الطويلة."],["مواصلات","مواصلات المدينة","المترو والأتوبيس والترام والمشي والدراجات تنقل أعدادًا ضخمة بمساحة أقل من السيارات، ومحطات قريبة من السكن تزيد استخدامها."],["خدمات","خدمات المدينة","ماء وكهرباء وصرف صحي وجمع قمامة ومدارس ومستشفيات وإطفاء، وصيانة هذه الشبكات الخفية أهم من مظهر المباني."],["مساحات","مساحات خضراء","حدائق وأشجار شوارع تخفف حرارة المدينة وتنقي الهواء وتمنح الناس متنفسًا، وقربها من كل حي علامة مدينة صحية."],["زحام","الزحام وحلوله","الزحام يعالج بمواصلات عامة جيدة وتنظيم مواقف وإشارات ذكية وتشجيع المشي، وتوسيع الطرق وحده يجذب سيارات أكثر."],["تراث","تراث المدينة","المباني والأسواق القديمة ذاكرة المدينة وهويتها، وحمايتها مع تطوير خدماتها أفضل من هدمها وبناء بديل بلا روح."],["ذكية","مدن ذكية","حساسات وتطبيقات تنظم المرور والطاقة والقمامة، لكن التقنية وحدها لا تصنع مدينة جيدة بلا عدالة في الخدمات والسكن."]],"quiz":[["المدن بتنمو غالبًا حول إيه؟","ميناء أو نهر أو تقاطع طرق أو صناعة"],["الكثافة السكانية بتتحسب إزاي؟","عدد السكان مقسومًا على المساحة"],["المواصلات العامة ميزتها في المدينة إيه؟","تنقل أعدادًا ضخمة بمساحة أقل"],["أشجار الشوارع بتخفف إيه؟","حرارة المدينة وتلوث الهواء"],["توسيع الطرق وحده بيحل الزحام؟","لا، يجذب سيارات أكثر غالبًا"],["خلط استخدامات الحي بيقلل إيه؟","المشاوير الطويلة اليومية"],["الشبكات الخفية في المدينة زي إيه؟","الماء والصرف والكهرباء"],["حماية المباني القديمة بتحفظ إيه؟","ذاكرة المدينة وهويتها"],["المدينة الذكية محتاجة غير التقنية إيه؟","عدالة في الخدمات والسكن"],["مركز المدينة التاريخي غالبًا فيه إيه؟","أسواق ومبانٍ قديمة ومعالم"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioVillages = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"villages","name":"القرى","trigger":"قرى وريف","emoji":"🏡","intro":"أنا مساعد القرى 🏡 أشرح حياة الريف والزراعة وخدمات القرية وترابط أهلها وتحدياتها وفرصها. قولي سؤالك.","calcExample":"مثال محسوب: قرية فيها 3000 نسمة ومتوسط الأسرة 5 أفراد، فعدد الأسر حوالي 600 أسرة، وهو رقم يساعد في تقدير احتياج المدرسة والوحدة الصحية.","concepts":[["زراعة","زراعة القرية","أهل القرى يعمل كثير منهم بالزراعة وتربية الحيوان، ومواسم البذر والحصاد تنظم إيقاع الحياة والاحتفالات والعمل الجماعي."],["ترابط","ترابط الأهل","في القرية يعرف الناس بعضهم، والمناسبات والمساعدة المتبادلة في الحصاد والبناء تقوي الروابط، لكن الخصوصية أقل من المدينة."],["خدمات","خدمات القرية","مدرسة ووحدة صحية وسوق أسبوعي ومكتب بريد ومواصلات للمدينة القريبة خدمات أساسية، وغيابها يدفع الشباب للهجرة."],["ماء","الماء والري","قنوات الري والآبار شريان الزراعة، وترشيد الماء بالري الحديث يحفظ المحصول في سنوات الجفاف ويقلل ملوحة التربة."],["حرف","حرف ريفية","نجارة وحدادة ونسيج وفخار وتصنيع أغذية ريفية حرف توفر دخلًا إضافيًا وتحفظ مهارات تقليدية من الاندثار."],["هجرة","هجرة الشباب","شباب كثير يهاجر للمدينة للعمل والتعليم، وعودتهم بخبرات أو مشاريع صغيرة في القرية تجدد اقتصادها."],["طبيعة","طبيعة الريف","هواء أنقى وهدوء وسماء صافية ومساحات خضراء مزايا الريف، ويقابلها بعد عن المستشفيات الكبيرة والجامعات والوظائف المتنوعة."],["تطوير","تطوير القرية","طرق ممهدة وإنترنت سريع وصرف صحي آمن ومدارس جيدة أهم استثمارات ترفع حياة القرية دون أن تفقد طابعها."]],"quiz":[["مواسم الزراعة بتنظم إيه في القرية؟","إيقاع الحياة والعمل والاحتفالات"],["خدمات أساسية للقرية زي إيه؟","مدرسة ووحدة صحية وسوق ومواصلات"],["ترشيد ماء الري بيحفظ إيه؟","المحصول في الجفاف ويقلل ملوحة التربة"],["حرف ريفية زي إيه؟","نجارة ونسيج وفخار وتصنيع أغذية"],["الشباب بيهاجر للمدينة ليه؟","للعمل والتعليم"],["مزايا الريف إيه؟","هواء نقي وهدوء ومساحات خضراء"],["تحدي الريف الصحي إيه؟","البعد عن المستشفيات الكبيرة"],["الإنترنت السريع في القرية بيساعد في إيه؟","التعليم والعمل والخدمات عن بعد"],["المساعدة المتبادلة في القرية بتظهر إمتى؟","في الحصاد والبناء والمناسبات"],["السوق الأسبوعي وظيفته إيه؟","بيع المحاصيل وشراء الاحتياجات"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMarkets = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"markets","name":"الأسواق","trigger":"أسواق شعبية","emoji":"🛒","intro":"أنا مساعد الأسواق 🛒 أشرح أنواع الأسواق وفن الشراء والمفاصلة وجودة الخضار والفاكهة وآداب السوق. قولي سؤالك.","calcExample":"مثال محسوب: كيلو طماطم بسعر 20 جنيهًا واشتريت 3 كيلو، فالحساب 60 جنيهًا، ووزن الكمية بعد الشراء في البيت يكشف أي نقص في الميزان.","concepts":[["أنواع","أنواع الأسواق","سوق خضار وفاكهة، وسوق سمك ولحوم، وسوق أسبوعي في القرى، وأسواق حرف وملابس، وكل سوق له مواعيد ذروة وباعة متخصصون."],["جودة","اختيار الخضار","الخضار الطازج لونه زاهٍ وملمسه متماسك ورائحته طبيعية، وتجنب الذابل والمضروب، واشترِ ما يكفي أيامًا قليلة حتى لا يفسد."],["مفاصلة","فن المفاصلة","اسأل عن السعر عند أكثر من بائع أولًا، وفاصل بأدب وابتسامة، وشراء كمية أكبر أو في آخر اليوم قد يخفض السعر."],["ميزان","الميزان والأمانة","اطلب الوزن أمامك ولاحظ صفر الميزان، واختر بائعًا تعرفه وتثق به، والبائع الأمين يكسب زبائن دائمين أهم من مكسب سريع."],["موسم","موسمية الأسعار","خضار الموسم أرخص وأطعم، وأول الموسم وآخره أغلى، وحفظ وتجميد فائض الموسم الرخيص يوفر مالًا طوال السنة."],["نظافة","نظافة السوق","اغسل الخضار والفاكهة جيدًا قبل الأكل، واختر أكشاكًا نظيفة تحفظ اللحوم والأسماك مبردة، وتجنب الأطعمة المكشوفة للذباب."],["قائمة","قائمة الشراء","قائمة مكتوبة وميزانية محددة تمنع الشراء العشوائي والهدر، وابدأ بالجاف ثم الخضار وآخر شيء المبردات حتى لا تفسد."],["آداب","آداب السوق","لا تعطل الطريق بعربتك، ولا تلمس كل البضاعة وتتركها، واشكر البائع، واحفظ محفظتك في الزحام من السرقة."]],"quiz":[["الخضار الطازج علاماته إيه؟","لون زاهٍ وملمس متماسك ورائحة طبيعية"],["قبل المفاصلة تعمل إيه؟","تسأل عن السعر عند أكثر من بائع"],["تلاحظ إيه في الميزان؟","أنه على الصفر قبل الوزن"],["خضار الموسم ميزته إيه؟","أرخص وأطعم"],["اللحوم والأسماك في السوق لازم تكون إيه؟","محفوظة مبردة في أكشاك نظيفة"],["قائمة الشراء بتمنع إيه؟","الشراء العشوائي والهدر"],["تشتري المبردات إمتى في جولتك؟","آخر شيء حتى لا تفسد"],["شراء آخر اليوم قد يخفض إيه؟","السعر عند بعض الباعة"],["تجميد فائض الموسم بيوفر إيه؟","مالًا طوال السنة"],["في زحام السوق تحفظ إيه؟","محفظتك من السرقة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMalls = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"malls","name":"المولات","trigger":"مولات تجارية","emoji":"🏬","intro":"أنا مساعد المولات التجارية 🏬 أشرح أقسام المول والتسوق الذكي والعروض وسلامة الأطفال وآداب الزيارة. قولي سؤالك.","calcExample":"مثال محسوب: منتج سعره 1000 جنيه وخصم 30% يعني تدفع 700 جنيه، ولو أضيفت ضريبة أو رسوم راجع الإجمالي قبل الدفع دائمًا.","concepts":[["أقسام","أقسام المول","محلات ملابس وإلكترونيات وسوبر ماركت ومطاعم وسينما ومنطقة ألعاب أطفال، وخرائط المول وشاشات الإرشاد تساعدك على الوصول."],["عروض","العروض والتخفيضات","قارن السعر قبل الخصم وبعده وبين المحلات، واحذر عروض اشترِ أكثر مما تحتاج، فالتوفير الحقيقي شراء ما يلزم فقط."],["ميزانية","ميزانية التسوق","حدد ميزانية وقائمة قبل الذهاب، وادفع نقدًا أو راقب بطاقتك، واترك وقتًا للتفكير قبل المشتريات الكبيرة غير المخططة."],["أطفال","سلامة الأطفال","اتفق مع طفلك على نقطة لقاء لو تاه، وعلمه اسمك ورقم هاتفك، وراقبه في منطقة الألعاب والسلالم المتحركة."],["استرجاع","الاسترجاع والاستبدال","احتفظ بالفاتورة وبطاقات المنتج، واسأل عن مدة الاسترجاع وشروطه قبل الشراء خصوصًا في الإلكترونيات والهدايا."],["آداب","آداب المول","لا تسد الممرات والسلالم، واترك طاولة المطعم نظيفة، واخفض صوتك في السينما، واحترم طوابير الدفع."],["مواقف","مواقف السيارات","صور رقم موقف سيارتك ومستواه، وانتبه للمشاة في المواقف، ولا تترك أشياء ثمينة ظاهرة داخل السيارة."],["طوارئ","طوارئ المول","اعرف مخارج الطوارئ القريبة منك، وعند إنذار الحريق اتبع تعليمات الأمن ولا تستخدم المصاعد."]],"quiz":[["خصم 30% على 1000 يعني تدفع كام؟","700 جنيه"],["التوفير الحقيقي في العروض إيه؟","شراء ما يلزم فقط"],["تتفق مع طفلك على إيه قبل الدخول؟","نقطة لقاء لو تاه"],["تحتفظ بإيه للاسترجاع؟","الفاتورة وبطاقات المنتج"],["عند إنذار حريق تستخدم المصعد؟","لا، اتبع تعليمات الأمن ومخارج الطوارئ"],["تصور رقم موقف سيارتك ليه؟","لتجده بسهولة عند العودة"],["قبل شراء كبير غير مخطط تعمل إيه؟","تترك وقتًا للتفكير وتراجع ميزانيتك"],["خرائط المول بتساعد في إيه؟","الوصول للمحلات والأقسام"],["لا تترك في السيارة إيه؟","أشياء ثمينة ظاهرة"],["تسأل عن شروط الاسترجاع إمتى؟","قبل الشراء خصوصًا للإلكترونيات والهدايا"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLibraries = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"libraries","name":"المكتبات","trigger":"مكتبات عامة","emoji":"📚","intro":"أنا مساعد المكتبات العامة 📚 أشرح الاستعارة والتصنيف والبحث عن كتاب وآداب المكتبة وخدماتها الحديثة. قولي سؤالك أو نوع الكتاب.","calcExample":"مثال محسوب: مكتبة تسمح باستعارة 3 كتب لمدة 14 يومًا، فلو قرأت كتابًا كل 5 أيام تنهي الثلاثة في 15 يومًا، فجدد أو أعد واحدًا قبل الغرامة.","concepts":[["استعارة","الاستعارة والعضوية","بطاقة عضوية تتيح استعارة كتب لمدة محددة وتجديدها، وإعادة الكتاب في موعده تتيحه لغيرك وتجنبك غرامات التأخير."],["تصنيف","تصنيف الكتب","الكتب مرتبة بموضوعات وأرقام تصنيف على الرفوف، وفهرس المكتبة الحاسوبي يبحث بالعنوان أو المؤلف أو الموضوع ويدلك على الرف."],["أقسام","أقسام المكتبة","قسم أطفال وقصص، ومراجع لا تعار، ودوريات ومجلات، وقاعات مذاكرة وحواسيب وإنترنت، وفعاليات قراءة وورش للجميع."],["بحث","البحث عن معلومة","أمين المكتبة يساعدك في اختيار مصادر موثوقة لبحثك، وقارن بين أكثر من مصدر ولا تعتمد على أول نتيجة."],["آداب","آداب المكتبة","الهدوء وخفض صوت الهاتف والحفاظ على الكتب من الكتابة والتمزيق، وإعادة الكتاب لمكانه أو لعربة الإرجاع حسب نظام المكتبة."],["رقمية","المكتبة الرقمية","مكتبات كثيرة تتيح كتبًا إلكترونية وصوتية وصحفًا عبر الإنترنت بعضوية، تقرأها على هاتفك دون زيارة المبنى."],["أطفال","مكتبة الأطفال","قصص مصورة وساعة حكي وأنشطة رسم تجعل الطفل يحب القراءة، واختر كتبًا مناسبة لعمره واتركه يختار بنفسه أحيانًا."],["حفاظ","الحفاظ على الكتب","لا تأكل وتشرب فوق الكتاب، واستخدم علامة بدل طي الصفحات، وأبلغ عن أي تلف موجود عند الاستعارة حتى لا تحسب عليك."]],"quiz":[["بطاقة العضوية بتتيح إيه؟","استعارة الكتب وتجديدها"],["الكتب مرتبة على الرفوف بإيه؟","بموضوعات وأرقام تصنيف"],["المراجع في المكتبة تعار؟","غالبًا لا تعار وتقرأ داخلها"],["أمين المكتبة بيساعد في إيه؟","اختيار مصادر موثوقة والبحث"],["غرامة التأخير بتتجنبها إزاي؟","بإعادة الكتاب في موعده أو تجديده"],["المكتبة الرقمية بتتيح إيه؟","كتبًا إلكترونية وصوتية عبر الإنترنت"],["ساعة الحكي للأطفال فايدتها إيه؟","تجعل الطفل يحب القراءة"],["بدل طي الصفحة تستخدم إيه؟","علامة كتاب"],["تلف موجود في كتاب مستعار تعمل إيه؟","تبلغ عنه عند الاستعارة"],["فهرس المكتبة بيبحث بإيه؟","العنوان أو المؤلف أو الموضوع"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSchoolplaces = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"schoolplaces","name":"أماكن المدارس","trigger":"أماكن مدارس","emoji":"🏫","intro":"أنا مساعد أماكن المدارس 🏫 أشرح مرافق المدرسة واختيار مدرسة مناسبة وسلامة الطلاب وزيارة المدرسة. قولي سؤالك.","calcExample":"مثال محسوب: مدرسة فيها 900 طالب و30 فصلًا، فمتوسط الفصل 30 طالبًا، وكلما قل العدد زادت فرصة متابعة المعلم لكل طالب غالبًا.","concepts":[["مرافق","مرافق المدرسة","فصول ومكتبة ومعامل علوم وحاسوب وملاعب ومقصف وعيادة، وجودة هذه المرافق وصيانتها تؤثر في تعلم الطالب وصحته."],["اختيار","اختيار مدرسة","قارن القرب من البيت وجودة المعلمين وحجم الفصول والأنشطة والمصاريف والمواصلات، وزر المدرسة واسمع من أولياء أمور حاليين."],["سلامة","سلامة الطلاب","أسوار وبوابات مراقبة وخطط إخلاء حريق وعبور آمن أمام المدرسة، ولا يسلم الطفل الصغير إلا لشخص معروف للمدرسة."],["بيئة","بيئة تعليمية","فصول مضيئة مهواة ومقاعد مناسبة وسبورات واضحة وهدوء نسبي تساعد على التركيز، والازدحام الشديد يضر التعلم."],["أنشطة","أنشطة مدرسية","رياضة وموسيقى ورسم ومسرح ونوادٍ علمية تبني شخصية الطالب ومهاراته الاجتماعية بجانب الدروس الأكاديمية."],["تواصل","تواصل ولي الأمر","اجتماعات أولياء الأمور ومتابعة الواجبات والدرجات والتواصل المحترم مع المعلمين شراكة ترفع مستوى الطالب."],["تنمر","مواجهة التنمر","المدرسة الجيدة لها سياسة واضحة ضد التنمر وقنوات إبلاغ آمنة، وشجع طفلك على إخبارك أو إخبار معلم يثق به فورًا."],["نقل","المواصلات المدرسية","حافلة مدرسية بسائق مؤهل ومشرفة ونقاط تجمع آمنة، وعلم طفلك الانتظار بعيدًا عن الطريق وعدم العبور أمام الحافلة."]],"quiz":[["مرافق مدرسية مهمة زي إيه؟","مكتبة ومعامل وملاعب وعيادة"],["تقارن إيه عند اختيار مدرسة؟","القرب والمعلمين وحجم الفصول والمصاريف"],["الطفل الصغير يسلم لمين؟","لشخص معروف للمدرسة فقط"],["الفصل المضيء المهوّى بيساعد في إيه؟","التركيز والتعلم"],["الأنشطة المدرسية بتبني إيه؟","شخصية الطالب ومهاراته الاجتماعية"],["شراكة ولي الأمر والمعلم بترفع إيه؟","مستوى الطالب الدراسي"],["عند التنمر الطفل يعمل إيه؟","يخبر ولي أمره أو معلمًا يثق به فورًا"],["نقطة تجمع الحافلة لازم تكون إيه؟","آمنة بعيدة عن الطريق"],["متوسط فصل 900 طالب في 30 فصلًا كام؟","30 طالبًا"],["خطط إخلاء الحريق وظيفتها إيه؟","خروج آمن سريع عند الطوارئ"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHospitalplaces = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"hospitalplaces","name":"أماكن المستشفيات توعية","trigger":"أماكن مستشفيات","emoji":"🏥","intro":"أنا مساعد أماكن المستشفيات توعية 🏥 أشرح أقسام المستشفى والطوارئ والعيادات وآداب الزيارة وحقوق المريض بشكل عام، ولا أقدم تشخيصًا طبيًا. قولي سؤالك.","calcExample":"مثال محسوب: مستشفى فيه 200 سرير ونسبة إشغال 85% يعني حوالي 170 سريرًا مشغولًا و30 فارغًا تقريبًا، وهي نسبة تساعد الإدارة على التخطيط.","concepts":[["أقسام","أقسام المستشفى","طوارئ وعيادات خارجية وأقسام داخلية وعمليات وعناية مركزة وأشعة ومختبر وصيدلية، وكل قسم لفريق وتجهيزات متخصصة."],["طوارئ","قسم الطوارئ","الطوارئ للحالات العاجلة والخطرة أولًا حسب الفرز الطبي لا ترتيب الوصول، والحالات البسيطة مكانها العيادات أو الرعاية الأولية."],["عيادات","العيادات الخارجية","تحجز موعدًا وتقابل الطبيب المختص وتجرى فحوصات، واحمل بطاقتك وتقاريرك السابقة وقائمة أدويتك لتسهيل الكشف."],["زيارة","آداب الزيارة","التزم بمواعيد الزيارة وعدد الزوار، واغسل يديك، واخفض صوتك، ولا تزور وأنت مريض بعدوى حتى لا تضر المرضى."],["حقوق","حقوق المريض","للمريض حق معرفة حالته وخطة علاجه وخصوصيته وسرية معلوماته وطلب رأي طبي ثانٍ، والموافقة المستنيرة قبل الإجراءات."],["عدوى","مكافحة العدوى","غسل اليدين وتعقيم الأدوات وعزل الحالات المعدية يحمي المرضى والعاملين، وهي مسؤولية مشتركة بين الفريق والزوار."],["أوراق","أوراق وملف طبي","ملفك الطبي يجمع تشخيصاتك وفحوصاتك وأدويتك، واحتفظ بنسخ تقاريرك المهمة مرتبة بالتاريخ لتسهيل أي مراجعة."],["طوارئ رقم","عند الطارئ","في حالة خطرة اتصل برقم الطوارئ المحلي فورًا أو توجه لأقرب طوارئ، ولا تؤخر طلب المساعدة بانتظار تحسن الأعراض الخطرة."]],"quiz":[["الطوارئ بتستقبل الحالات بترتيب إيه؟","حسب خطورة الفرز الطبي لا الوصول"],["العيادات الخارجية بتحتاج إيه؟","حجز موعد وبطاقة وتقارير سابقة"],["تزور مريضًا وأنت عندك عدوى؟","لا، حتى لا تضره"],["حقوق المريض تشمل إيه؟","معرفة حالته وخصوصيته وطلب رأي ثانٍ"],["غسل اليدين في المستشفى بيمنع إيه؟","انتقال العدوى"],["العناية المركزة لمين؟","للحالات الحرجة التي تحتاج مراقبة دقيقة"],["ملفك الطبي بيجمع إيه؟","تشخيصاتك وفحوصاتك وأدويتك"],["في حالة خطرة تعمل إيه فورًا؟","تتصل بالطوارئ أو تتوجه لأقرب طوارئ"],["الموافقة المستنيرة معناها إيه؟","موافقة المريض بعد شرح الإجراء ومخاطره"],["قائمة أدويتك بتحملها ليه للعيادة؟","لتسهيل الكشف وتجنب تعارض الأدوية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMosquearchitecture = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mosquearchitecture","name":"عمارة المساجد توعية","trigger":"عمارة مساجد","emoji":"🕌","intro":"أنا مساعد عمارة المساجد توعية 🕌 أشرح عناصر المسجد المعمارية كالمئذنة والقبة والمحراب والمنبر وتاريخها وآداب الزيارة باحترام. قولي سؤالك.","calcExample":"مثال محسوب: قاعة صلاة مساحتها 400 متر مربع، وكل مصلٍ يحتاج حوالي متر مربع في الصف، فتسع حوالي 400 مصلٍ تقريبًا دون الممرات.","concepts":[["مئذنة","المئذنة","برج مرتفع يرفع منه الأذان تاريخيًا ويُرى من بعيد كعلامة للمسجد، وأشكالها تختلف بين بلاد المسلمين من المربعة للأسطوانية النحيلة."],["قبة","القبة","القبة تغطي قاعة الصلاة وتوسع الفراغ وترفع الصوت، وزخارفها الداخلية غالبًا هندسية ونباتية وخط عربي بلا صور ذوات أرواح."],["محراب","المحراب والقبلة","المحراب تجويف في جدار القبلة يدل على اتجاه مكة ويقف فيه الإمام، واتجاه القبلة يحدد بدقة عند بناء المسجد."],["منبر","المنبر","درج مرتفع بجانب المحراب يخطب منه الإمام خطبة الجمعة، وبعض المنابر التاريخية تحف خشبية أو رخامية مزخرفة بدقة."],["صحن","الصحن والوضوء","صحن مكشوف للتهوية والاجتماع، وأماكن وضوء بالماء للطهارة قبل الصلاة، وتصميمها يراعي النظافة وترشيد الماء."],["زخرفة","الزخرفة الإسلامية","زخارف هندسية متكررة وأرابيسك نباتي وخط عربي يعبر عن التوحيد والجمال، وتختلف ألوانها وموادها بين الأقاليم."],["تاريخ","مساجد تاريخية","مساجد أثرية عمرها قرون ما زالت تصلى فيها الناس، وترميمها يحفظ حجرها وخشبها الأصلي ويوثق مراحل بنائها."],["آداب","آداب الزيارة","ادخل بهدوء واحترام، واخلع حذاءك في المكان المخصص، وارتدِ ملابس محتشمة، ولا تصور المصلين دون إذن، واجعل هاتفك صامتًا."]],"quiz":[["المئذنة وظيفتها تاريخيًا إيه؟","رفع الأذان وعلامة للمسجد من بعيد"],["المحراب بيدل على إيه؟","اتجاه القبلة ومكان الإمام"],["المنبر بيستخدم في إيه؟","خطبة الجمعة"],["القبة بتفيد قاعة الصلاة إزاي؟","توسع الفراغ وترفع الصوت"],["الزخرفة الإسلامية أنواعها إيه؟","هندسية ونباتية وخط عربي"],["أماكن الوضوء وظيفتها إيه؟","الطهارة بالماء قبل الصلاة"],["آداب دخول المسجد إيه؟","هدوء وخلع الحذاء وملابس محتشمة"],["تصوير المصلين حكمه إيه؟","لا دون إذن احترامًا لهم"],["اتجاه القبلة بيتحدد إمتى؟","بدقة عند بناء المسجد"],["الصحن المكشوف فايدته إيه؟","التهوية والاجتماع"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioChurcharchitecture = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"churcharchitecture","name":"عمارة الكنائس توعية","trigger":"عمارة كنائس","emoji":"⛪","intro":"أنا مساعد عمارة الكنائس توعية ⛪ أشرح عناصر الكنيسة المعمارية كالبرج والقبة والنوافذ الملونة وتاريخها وآداب الزيارة باحترام. قولي سؤالك.","calcExample":"مثال محسوب: كنيسة تاريخية بنيت عام 1200 وعمرها اليوم في 2026 حوالي 826 سنة، وترميم مبانٍ بهذا العمر يحتاج خبراء آثار ومواد مطابقة للأصل.","concepts":[["برج","برج الجرس","برج مرتفع فيه أجراس تدق لدعوة المصلين وإعلان المناسبات، وهو علامة معمارية للكنيسة في مدينتها أو قريتها."],["قبة","القبة والصحن","صحن الكنيسة قاعة واسعة للمصلين، والقبة فوقها في كنائس شرقية كثيرة ترمز للسماء وتدخل الضوء من نوافذ حول قاعدتها."],["نوافذ","النوافذ الملونة","زجاج ملون مرسوم بقصص دينية يلون ضوء الشمس داخل الكنيسة، وكان وسيلة تعليم بصري في عصور قلة القراءة."],["مذبح","المذبح والأيقونسطاس","المذبح مكان الطقوس الرئيسي، وفي الكنائس الشرقية يفصله حاجز أيقونات مزخرف عن صحن المصلين."],["طرز","طرز معمارية","طراز روماني بأقواس مستديرة وجدران سميكة، وقوطي بأقواس مدببة ونوافذ شاهقة، وبيزنطي بقباب، ولكل طراز عصره وبلاده."],["أيقونات","الأيقونات والجداريات","رسوم دينية على خشب وجدران تحكي قصصًا مقدسة، وترميمها عمل دقيق يحفظ ألوانها الأصلية قرونًا."],["تاريخ","كنائس أثرية","كنائس وأديرة أثرية عمرها قرون ما زالت أماكن عبادة وزيارة، وحمايتها جزء من حماية تراث الإنسانية المشترك."],["آداب","آداب الزيارة","ادخل بهدوء واحترام، وارتدِ ملابس محتشمة، ولا تصور أثناء الصلاة دون إذن، ولا تلمس الأيقونات والقطع الأثرية."]],"quiz":[["برج الجرس وظيفته إيه؟","دق الأجراس لدعوة المصلين وإعلان المناسبات"],["النوافذ الملونة كانت وسيلة إيه؟","تعليم بصري بالقصص الدينية"],["الطراز القوطي علامته إيه؟","أقواس مدببة ونوافذ شاهقة"],["الأيقونسطاس في الكنائس الشرقية بيفصل إيه؟","المذبح عن صحن المصلين"],["القبة في الكنائس الشرقية ترمز لإيه؟","للسماء وتدخل الضوء"],["الطراز الروماني جدرانه إيه؟","سميكة بأقواس مستديرة"],["آداب زيارة الكنيسة إيه؟","هدوء وملابس محتشمة واحترام الصلاة"],["لمس الأيقونات الأثرية حكمه إيه؟","لا تلمسها حفاظًا عليها"],["ترميم الجداريات بيحفظ إيه؟","ألوانها الأصلية لقرون"],["صحن الكنيسة وظيفته إيه؟","قاعة واسعة للمصلين"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCastles = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"castles","name":"القلاع","trigger":"قلاع تاريخية","emoji":"🏰","intro":"أنا مساعد القلاع التاريخية 🏰 أشرح أسوار القلعة وأبراجها وخنادقها وحياة سكانها وحصارها وزيارتها اليوم. قولي سؤالك.","calcExample":"مثال محسوب: سور قلعة محيطه 800 متر، وجندي حراسة يمشيه بسرعة 4 كيلومترات في الساعة يكمل دورة كاملة في 12 دقيقة تقريبًا.","concepts":[["أسوار","أسوار وأبراج","أسوار حجرية سميكة وأبراج مراقبة على الزوايا تتيح رؤية المهاجمين ورميهم، وفتحات ضيقة في الأبراج للرماة تحميهم."],["خندق","الخندق والجسر","خندق مائي أو جاف حول القلعة يعيق المهاجمين وآلات الحصار، وجسر متحرك يرفع عند الخطر فيعزل البوابة."],["بوابة","بوابة القلعة","بوابة ضيقة بباب خشبي مقوى وشبك حديدي يسقط بسرعة، وممر منحني يجعل اقتحامها صعبًا على المهاجمين."],["حصن","الحصن الداخلي","برج رئيسي ضخم داخل القلعة آخر ملاذ عند سقوط الأسوار، وفيه مخازن طعام وماء تكفي حصارًا طويلًا."],["حياة","حياة سكان القلعة","أمير وحاشيته وجنود وخدم وحرفيون يعيشون داخلها، بمطابخ وآبار وكنيسة أو مسجد وإسطبلات وورش حدادة."],["حصار","حصار القلاع","المهاجمون يحاصرون القلعة لقطع الطعام والماء أو يقذفونها بالمنجنيق، والدفاع الجيد قد يصمد شهورًا حتى يمل المحاصرون."],["مواقع","مواقع القلاع","تبنى القلاع على تلال وممرات جبلية وموانئ وحدود لمراقبة الطرق والتحكم فيها وجباية الرسوم وحماية المنطقة."],["زيارة","زيارة قلعة اليوم","قلاع كثيرة متاحف مفتوحة، والبس حذاءً مريحًا للسلالم الحجرية، ولا تتسلق الأسوار، واحترم القطع الأثرية المعروضة."]],"quiz":[["فتحات الأبراج الضيقة وظيفتها إيه؟","رماية المهاجمين مع حماية الرماة"],["الخندق حول القلعة بيمنع إيه؟","اقتراب المهاجمين وآلات الحصار"],["الجسر المتحرك بيترفع إمتى؟","عند الخطر لعزل البوابة"],["الحصن الداخلي وظيفته إيه؟","آخر ملاذ ومخزن طعام وماء"],["الحصار بيهدف لقطع إيه؟","الطعام والماء عن القلعة"],["القلاع بتتبني فين استراتيجيًا؟","تلال وممرات وموانئ وحدود"],["المنجنيق بيستخدم في إيه؟","قذف القلعة بالحجارة أثناء الحصار"],["سكان القلعة مين؟","أمير وحاشية وجنود وخدم وحرفيون"],["شبك البوابة الحديدي وظيفته إيه؟","سد البوابة بسرعة عند الهجوم"],["في زيارة قلعة تلبس إيه؟","حذاءً مريحًا للسلالم الحجرية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPyramids = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"pyramids","name":"الأهرامات","trigger":"أهرامات","emoji":"🔺","intro":"أنا مساعد الأهرامات 🔺 أشرح أهرامات مصر وبناءها وحجارتها ومقابرها وأسرارها وزيارتها باحترام للآثار. قولي سؤالك.","calcExample":"مثال محسوب: هرم خوفو ارتفاعه الأصلي حوالي 147 مترًا، وهو قريب من مبنى حديث من حوالي 49 طابقًا لو الطابق 3 أمتار، وبني قبل أكثر من 4500 سنة.","concepts":[["مصر","أهرامات الجيزة","أهرامات خوفو وخفرع ومنقرع بالجيزة مقابر ملكية من عصر الدولة القديمة، وبجانبها أبو الهول ومعابد جنائزية ومقابر للنبلاء."],["بناء","كيف بنيت","قطعت كتل حجرية ضخمة من محاجر ونقلت بالقوارب والزلاجات والمنحدرات، ورتبت بدقة هندسية مذهلة بعمال مصريين منظمين."],["حجارة","حجارة الهرم","هرم خوفو فيه ملايين الكتل الحجرية، وكسوة خارجية من الحجر الجيري الأبيض المصقول كانت تجعله يلمع في الشمس."],["داخل","داخل الهرم","ممرات ضيقة صاعدة وهابطة وغرف دفن حجرية، ولم توجد كنوز في أهرامات الجيزة لأنها سرقت في عصور قديمة."],["عالم","أهرامات العالم","أهرامات في المكسيك وأمريكا الوسطى معابد مدرجة بسلالم، وفي السودان أهرامات أصغر وأكثر انحدارًا، ولكل حضارة غرضها."],["فلك","محاذاة فلكية","جوانب أهرامات الجيزة موجهة بدقة نحو الجهات الأربع الأصلية، ما يدل على معرفة فلكية وهندسية متقدمة عند المصريين القدماء."],["حماية","حماية الآثار","الأهرامات تراث عالمي محمي، والتسلق عليها ممنوع، ولا تأخذ حجرًا تذكارًا، واشترِ التذاكر من المنافذ الرسمية."],["زيارة","زيارة الأهرامات","زر مبكرًا لتجنب الحر والزحام، واحمل ماء وقبعة، واتفق على سعر أي خدمة قبلها، واحترم تعليمات الحراس والمرشدين."]],"quiz":[["أهرامات الجيزة كانت إيه؟","مقابر ملكية من الدولة القديمة"],["الكتل الحجرية اتنقلت إزاي؟","بالقوارب والزلاجات والمنحدرات"],["كسوة الهرم الخارجية كانت إيه؟","حجر جيري أبيض مصقول يلمع في الشمس"],["كنوز أهرامات الجيزة راحت فين؟","سرقت في عصور قديمة"],["أهرامات المكسيك شكلها إيه؟","معابد مدرجة بسلالم"],["جوانب أهرامات الجيزة موجهة لإيه؟","الجهات الأربع الأصلية بدقة"],["تسلق الهرم حكمه إيه؟","ممنوع حماية للآثار"],["أبو الهول موجود فين؟","بجانب أهرامات الجيزة"],["ارتفاع هرم خوفو الأصلي حوالي كام؟","147 مترًا"],["أفضل وقت لزيارة الأهرامات إيه؟","مبكرًا لتجنب الحر والزحام"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioAncienttemples = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"ancienttemples","name":"المعابد الأثرية","trigger":"معابد أثرية","emoji":"🏛️","intro":"أنا مساعد المعابد الأثرية 🏛️ أشرح معابد مصر واليونان وروما وأعمدتها ونقوشها وحمايتها وزيارتها. قولي سؤالك.","calcExample":"مثال محسوب: معبد عمره 3000 سنة بني حوالي عام 975 قبل الميلاد تقريبًا، وبقاء أعمدته قائمة حتى اليوم يشهد لجودة بنائه وصيانته عبر العصور.","concepts":[["مصر","معابد مصر القديمة","معابد الكرنك والأقصر وأبو سمبل صروح ضخمة بأعمدة عملاقة وتماثيل ونقوش تحكي طقوسًا وانتصارات، وبعضها نقل لإنقاذه من الغرق."],["يونان","معابد اليونان","البارثينون في أثينا معبد رخامي بأعمدة دورية متناسقة، وبنيت المعابد اليونانية على تلال مرئية من المدينة كلها."],["روما","معابد روما","الرومان أخذوا الطراز اليوناني وأضافوا القباب والخرسانة، والبانثيون في روما قبته الخرسانية ما زالت قائمة منذ ألفي سنة تقريبًا."],["أعمدة","الأعمدة وتيجانها","تيجان الأعمدة تميز الطرز: دوري بسيط، وأيوني بحلزونات، وكورنثي بأوراق نباتية، والعمود يحمل السقف ويزين المبنى معًا."],["نقوش","النقوش والكتابات","نقوش المعابد مصدر تاريخي للغة والدين والحروب والحياة اليومية، وفك رموزها كالهيروغليفية فتح باب فهم حضارات كاملة."],["إنقاذ","إنقاذ الآثار","معابد أبو سمبل قطعت ونقلت لأعلى لإنقاذها من مياه السد، في عملية هندسية عالمية شهيرة لحماية التراث."],["حماية","حماية المعابد","لا تلمس النقوش ولا تكتب عليها، فزيوت اليد تتلف الحجر، والتزم بالممرات المحددة واشترِ التذاكر رسميًا."],["زيارة","زيارة معبد أثري","مرشد مرخص يشرح القصص خلف الحجر، واحمل ماء وقبعة في المواقع المكشوفة، وزر مبكرًا أو آخر النهار لضوء أجمل وحر أقل."]],"quiz":[["معابد الكرنك والأقصر فين؟","في مصر على النيل"],["البارثينون فين وطرازه إيه؟","أثينا بأعمدة دورية"],["قبة البانثيون في روما مادتها إيه؟","خرسانة رومانية قائمة منذ ألفي سنة"],["التاج الأيوني علامته إيه؟","حلزونات على جانبيه"],["نقوش المعابد مصدر لمعرفة إيه؟","اللغة والدين والحياة اليومية"],["أبو سمبل اتنقل ليه؟","لإنقاذه من مياه السد"],["لمس النقوش بيضرها ليه؟","زيوت اليد تتلف الحجر"],["المعابد اليونانية اتبنت فين؟","على تلال مرئية من المدينة"],["فك الهيروغليفية فتح فهم إيه؟","حضارة مصر القديمة"],["أفضل ضوء لزيارة معبد مكشوف إمتى؟","مبكرًا أو آخر النهار"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioZoos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"zoos","name":"حدائق الحيوان","trigger":"حدائق حيوان","emoji":"🦁","intro":"أنا مساعد حدائق الحيوان 🦁 أشرح دورها في الحفاظ على الأنواع والتعليم، وأقسامها وآداب الزيارة وسلامة الحيوانات. قولي سؤالك.","calcExample":"مثال محسوب: حديقة حيوان تستقبل 2000 زائر يوميًا في العطلات، فلو قضى كل زائر 3 ساعات بمتوسط متداخل، تحتاج الحديقة ممرات واسعة وخدمات كافية لتجنب الزحام.","concepts":[["دور","دور حديقة الحيوان","الحدائق الحديثة تحافظ على أنواع مهددة بالانقراض ببرامج تكاثر، وتجري أبحاثًا، وتعلم الزوار احترام الحياة البرية."],["أقسام","أقسام الحديقة","أقسام للسباع والقرود والطيور والزواحف والحيوانات المائية، وبيئات تحاكي موطن الحيوان الطبيعي بأشجار وماء ومخابئ."],["رعاية","رعاية الحيوان","أطباء بيطريون وحراس متخصصون يطعمون كل نوع غذاءه المناسب ويراقبون صحته، وإثراء بيئي بألعاب وروائح يمنع ملله."],["آداب","آداب الزيارة","لا تطعم الحيوانات إلا بما تسمح به الحديقة، ولا تطرق الزجاج أو تصرخ، ولا تتسلق الأسوار أو تدخل يدك للأقفاص."],["أطفال","زيارة مع أطفال","خريطة الحديقة تخطط جولة بلا إرهاق، ونقطة لقاء لو تاه طفل، واستراحات وماء وظل خصوصًا في الحر."],["مهددة","أنواع مهددة","باندا ووحيد قرن ونمور أمثلة لأنواع تحميها الحدائق، وإعادة بعضها للبرية هدف نهائي لبرامج الحفاظ."],["تعليم","تعليم بيئي","لافتات وعروض إطعام وحديث الحراس تعلم الزوار مواطن الحيوانات وأخطار الصيد الجائر وفقدان المواطن."],["اختيار","اختيار حديقة جيدة","الحديقة الجيدة أقفاصها واسعة نظيفة وحيواناتها نشيطة، وتجنب أماكن تحبس الحيوان في قفص ضيق قذر للعرض فقط."]],"quiz":[["دور الحدائق الحديثة إيه؟","الحفاظ على أنواع مهددة والبحث والتعليم"],["إطعام الحيوانات من الزوار حكمه إيه؟","لا إلا بما تسمح به الحديقة"],["الإثراء البيئي بيمنع إيه؟","ملل الحيوان وسلوكه غير الطبيعي"],["برامج التكاثر هدفها إيه؟","حماية الأنواع المهددة وإعادتها للبرية"],["طرق زجاج الأقفاص بيضر إيه؟","يزعج الحيوان ويوتره"],["الأطباء البيطريون في الحديقة بيعملوا إيه؟","يراقبون صحة الحيوانات وعلاجها"],["بيئة القفص الجيدة بتحاكي إيه؟","موطن الحيوان الطبيعي"],["علامة حديقة جيدة إيه؟","أقفاص واسعة نظيفة وحيوانات نشيطة"],["عروض إطعام الحيوانات بتعلم إيه؟","مواطن الحيوانات وأخطار تهديدها"],["مع أطفال في الحديقة تتفق على إيه؟","نقطة لقاء لو تاه طفل"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWaterfalls = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"waterfalls","name":"الشلالات","trigger":"شلالات","emoji":"💦","intro":"أنا مساعد الشلالات 💦 أشرح كيف تتكون الشلالات وأنواعها وقوتها وسلامة زيارتها والسباحة قربها. قولي سؤالك.","calcExample":"مثال محسوب: شلال ارتفاعه 50 مترًا، قطرة الماء تصل أسفله بسرعة تقارب 31 مترًا في الثانية نظريًا، لذلك الوقوف تحت شلال قوي خطر رغم جماله.","concepts":[["تكون","كيف يتكون الشلال","نهر يجري فوق طبقة صخر صلبة ثم طبقة ألين تتآكل أسرع، فينهار الماء من حافة عالية مكونًا شلالًا يتراجع مكانه عبر آلاف السنين."],["أنواع","أنواع الشلالات","شلال عمودي يسقط حرًا، ومتدرج على درجات صخرية، وذيل حصان يلامس الصخر، وستارة عريضة كشلالات نياجرا الشهيرة."],["قوة","قوة الماء","ماء الشلال ينحت الصخر ويكون بركة عميقة أسفله وتيارًا قويًا خفيًا، وجماله يخفي قوة قد تسحب السباح القوي."],["سلامة","سلامة الزيارة","الصخور حول الشلال زلقة من الرذاذ والطحالب، فابقَ خلف الحواجز ولا تتسلق الحافة، وصور من أماكن آمنة مخصصة."],["سباحة","السباحة قرب شلال","لا تسبح إلا في أماكن مسموحة ومراقبة، وافحص عمق البركة والتيار، ولا تقفز من ارتفاع مجهول القاع أبدًا."],["كهرباء","شلالات وكهرباء","قوة سقوط الماء تولد كهرباء في محطات كهرمائية، وشلالات نياجرا من أشهر مصادر الطاقة الكهرمائية في العالم."],["ضباب","رذاذ وقوس قزح","رذاذ الشلال يصنع ضبابًا دائمًا وأقواس قزح في الشمس، ونباتات حوله تحب الرطوبة العالية فتزدهر خضراء."],["موسم","موسم الشلالات","الشلالات أقوى بعد موسم الأمطار وذوبان الثلوج، وقد تجف شلالات موسمية في الصيف، فاختر وقت زيارتك حسب الموسم."]],"quiz":[["الشلال بيتكون إزاي؟","نهر يسقط من صخر صلب فوق طبقة ألين تتآكل"],["شلالات نياجرا نوعها إيه؟","ستارة مائية عريضة"],["البركة أسفل الشلال خطرها إيه؟","تيار قوي خفي وعمق منحوت"],["الصخور حول الشلال زلقة ليه؟","من الرذاذ والطحالب"],["السباحة قرب شلال مسموحة إمتى؟","في أماكن مسموحة ومراقبة فقط"],["قوة الشلال بتولد إيه؟","كهرباء كهرمائية"],["رذاذ الشلال بيصنع إيه في الشمس؟","أقواس قزح"],["الشلالات أقوى إمتى؟","بعد الأمطار وذوبان الثلوج"],["القفز من فوق شلال مجهول القاع حكمه إيه؟","ممنوع وخطير"],["الشلال المتدرج شكله إيه؟","ينزل على درجات صخرية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCaves = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"caves","name":"الكهوف","trigger":"كهوف","emoji":"🦇","intro":"أنا مساعد الكهوف 🦇 أشرح كيف تتكون الكهوف وصواعدها وهوابطها وحيواناتها وسلامة استكشافها مع مرشد. قولي سؤالك.","calcExample":"مثال محسوب: كهف سياحي جولته كيلومتر واحد داخلًا وخارجًا بسرعة مشي هادئة 2 كيلومتر في الساعة تحتاج حوالي ساعة مع التوقفات للشرح والتصوير.","concepts":[["تكون","كيف يتكون الكهف","ماء المطر الحمضي قليلًا يذيب الحجر الجيري عبر آلاف السنين فيحفر ممرات وقاعات تحت الأرض تتسع ببطء شديد."],["صواعد","الصواعد والهوابط","الهوابط تتدلى من السقف وصواعد تصعد من الأرض من ترسب قطرات الماء المعدنية، ونموها بطيء جدًا فلا تلمسها حتى لا توقف نموها."],["حيوانات","حيوانات الكهوف","خفافيش تنام نهارًا وتخرج ليلًا، وكائنات عمياء بلا لون تعيش في الظلام الدائم وتتكيف بحواس لمس وشم قوية."],["مناخ","مناخ الكهف","حرارة الكهف ثابتة تقريبًا طوال السنة ورطوبته عالية، لذلك ملابس دافئة خفيفة مناسبة حتى في صيف حار بالخارج."],["سلامة","سلامة الاستكشاف","لا تدخل كهفًا غير سياحي وحدك أبدًا، بل مع مرشد ومعدات إضاءة احتياطية وخوذة، وأخبر أحدًا بمكانك وموعد عودتك."],["سياحية","كهوف سياحية","كهوف مجهزة بممرات وإضاءة ومرشدين تتيح مشاهدة التكوينات بأمان، والتزم بالممر ولا تلمس التكوينات أو تأخذ منها."],["ماء","أنهار تحت الأرض","بعض الكهوف فيها أنهار وبحيرات جوفية وقوارب سياحية، وماء الكهوف مصدر شرب لمدن كثيرة يجب حمايته من التلوث."],["آثار","كهوف وآثار","إنسان ما قبل التاريخ سكن كهوفًا ورسم على جدرانها، ورسوم كهوف مشهورة عمرها عشرات آلاف السنين وتحميها قوانين صارمة."]],"quiz":[["الكهف بيتكون في صخر إيه غالبًا؟","الحجر الجيري الذائب بالماء"],["الهوابط بتتدلى منين؟","من سقف الكهف"],["لمس الصواعد بيضرها ليه؟","يوقف نموها البطيء بزيوت اليد"],["حيوانات الظلام الدائم صفاتها إيه؟","عمياء بلا لون وحواس لمس قوية"],["حرارة الكهف على مدار السنة إيه؟","ثابتة تقريبًا"],["دخول كهف غير سياحي لوحدك حكمه إيه؟","ممنوع، لازم مرشد ومعدات"],["الخفافيش بتخرج من الكهف إمتى؟","ليلًا للصيد"],["رسوم الكهوف القديمة عمرها قد إيه؟","عشرات آلاف السنين"],["ماء الكهوف مهم ليه؟","مصدر شرب لمدن كثيرة"],["تلبس إيه في كهف سياحي صيفًا؟","ملابس دافئة خفيفة وحذاء ثابت"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioIslands = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"islands","name":"الجزر","trigger":"جزر طبيعة","emoji":"🏝️","intro":"أنا مساعد الجزر 🏝️ أشرح كيف تتكون الجزر وأنواعها وحياة سكانها ونباتاتها وحيواناتها الفريدة وحمايتها. قولي سؤالك.","calcExample":"مثال محسوب: جزيرة مساحتها 100 كيلومتر مربع وسكانها 5000 نسمة، فكثافتها 50 نسمة في الكيلومتر المربع، وهي كثافة منخفضة مقارنة بالمدن الكبيرة.","concepts":[["تكون","كيف تتكون الجزر","جزر بركانية تصعد من قاع البحر، وجزر قارية انفصلت عن يابسة، وجزر مرجانية بنتها شعاب حية، وجزر رسوبية في مصبات الأنهار."],["بركانية","جزر بركانية","هاواي وآيسلندا جزر بركانية ما زالت تنمو بالحمم أحيانًا، وتربتها البركانية خصبة للزراعة بعد أن تبرد وتتفتت."],["مرجانية","جزر مرجانية","شعاب مرجانية تبني حلقات رملية منخفضة حول بحيرات شاطئية، وهي حساسة لارتفاع مستوى البحر وتلوث الماء."],["حياة","حياة سكان الجزر","الصيد والسياحة والزراعة أعمال رئيسية، والاعتماد على سفن وطائرات للإمدادات يجعل الأسعار أعلى والتخطيط أهم."],["فريدة","كائنات فريدة","عزلة الجزر صنعت أنواعًا لا توجد في مكان آخر كطيور لا تطير وسلاحف عملاقة، وهي هشة أمام أنواع دخيلة يجلبها الإنسان."],["ماء","ماء الجزر","جزر صغيرة تعتمد على مطر وآبار محدودة وتحلية ماء البحر، وترشيد الماء فيها ضرورة لا رفاهية."],["عواصف","عواصف وأمواج","الجزر معرضة لأعاصير وأمواج عاتية، وبناء مقاوم وإنذار مبكر وملاجئ تحمي سكانها، وأشجار المانجروف تخفف الأمواج."],["حماية","حماية الجزر","محميات بحرية وحدود صيد ومنع بلاستيك تحفظ شعاب الجزر وشواطئها، وسياحة مسؤولة تدعم السكان دون تدمير طبيعتها."]],"quiz":[["هاواي جزيرة نوعها إيه؟","بركانية"],["الجزر المرجانية بتبنيها إيه؟","شعاب مرجانية حية"],["عزلة الجزر صنعت إيه؟","أنواعًا فريدة لا توجد في مكان آخر"],["أسعار الجزر أعلى ليه غالبًا؟","للاعتماد على سفن وطائرات للإمدادات"],["ماء جزيرة صغيرة مصادره إيه؟","مطر وآبار محدودة وتحلية بحر"],["أشجار المانجروف بتحمي من إيه؟","الأمواج العاتية والعواصف"],["الأنواع الدخيلة خطرها على الجزر إيه؟","تهدد الأنواع الفريدة الهشة"],["التربة البركانية ميزتها إيه؟","خصبة للزراعة بعد تبريدها وتفتتها"],["الجزر المرجانية حساسة لإيه؟","ارتفاع مستوى البحر وتلوث الماء"],["سياحة مسؤولة في الجزر بتعمل إيه؟","تدعم السكان دون تدمير الطبيعة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioArctic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"arctic","name":"القطب الشمالي","trigger":"قطب شمالي","emoji":"🧊","intro":"أنا مساعد القطب الشمالي 🧊 أشرح المحيط المتجمد والدببة القطبية والشفق القطبي وحياة سكان الشمال وتغير المناخ. قولي سؤالك.","calcExample":"مثال محسوب: في القطب الشمالي الشمس لا تغرب صيفًا ولا تشرق شتاءً لشهور، ويوم كامل هناك نصف سنة تقريبًا بسبب ميل محور الأرض.","concepts":[["محيط","محيط متجمد","القطب الشمالي محيط تغطيه طبقة جليد بحري تطفو على الماء، وتحيط به قارات أوروبا وآسيا وأمريكا الشمالية، وليس قارة كالقطب الجنوبي."],["دببة","الدب القطبي","الدب القطبي يعيش على جليد البحر ويصطاد الفقمات، وفروه الأبيض تمويه وعزل، وذوبان الجليد يهدد صيده وبقاءه."],["شفق","الشفق القطبي","أضواء ملونة راقصة في سماء الشتاء سببها جسيمات شمسية تصطدم بغازات الغلاف الجوي قرب القطب المغناطيسي."],["سكان","سكان الشمال","شعوب أصلية كالإنويت تعيش حول المحيط القطبي منذ آلاف السنين بالصيد والكلاب والزلاجات، مع مدن حديثة في شمال كندا وروسيا واسكندنافيا."],["ليل","ليل ونهار قطبي","ميل محور الأرض يجعل الشمس لا تغرب أسابيع صيفًا ولا تشرق أسابيع شتاءً في الدائرة القطبية، ويؤثر ذلك في النوم والحياة."],["مناخ","ذوبان الجليد","جليد البحر القطبي يتناقص مع احترار المناخ، ما يفتح ممرات ملاحية جديدة ويهدد حيوانات وسكان سواحل منخفضة عالميًا."],["حيوانات","حيوانات القطب","فقمات وحيتان بيضاء وطيور بحرية وثعالب قطبية، وكلها متكيفة بفراء سميك أو دهن عازل ضد البرد القارس."],["بحث","محطات بحث","علماء يدرسون الجليد والمناخ والحياة القطبية من محطات وسفن كاسحة جليد، وبياناتهم تنذر العالم بتغيرات المناخ."]],"quiz":[["القطب الشمالي محيط أم قارة؟","محيط متجمد تحيط به قارات"],["الدب القطبي بيصطاد إيه؟","الفقمات على جليد البحر"],["الشفق القطبي سببه إيه؟","جسيمات شمسية تصطدم بغازات الغلاف الجوي"],["شعوب القطب الشمالي الأصلية زي مين؟","الإنويت"],["الشمس ما بتغربش صيفًا ليه؟","بسبب ميل محور الأرض"],["ذوبان جليد القطب بيهدد إيه؟","الدببة وسكان السواحل المنخفضة"],["الحوت الأبيض القطبي اسمه إيه؟","حوت البيلوجا"],["كاسحة الجليد وظيفتها إيه؟","فتح ممرات في الجليد للسفن"],["فراء الدب القطبي الأبيض وظيفته إيه؟","تمويه وعزل ضد البرد"],["محطات البحث القطبي بتدرس إيه؟","الجليد والمناخ والحياة القطبية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioAntarctic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"antarctic","name":"القطب الجنوبي","trigger":"قطب جنوبي","emoji":"🐧","intro":"أنا مساعد القطب الجنوبي 🐧 أشرح قارة أنتاركتيكا الجليدية وبطاريقها ومحطات البحث ومعاهدة حمايتها. قولي سؤالك.","calcExample":"مثال محسوب: جليد أنتاركتيكا لو ذاب كله سيرفع مستوى بحار العالم حوالي 58 مترًا، لذلك دراسته وحمايته مهمة لكل مدن السواحل.","concepts":[["قارة","قارة جليدية","أنتاركتيكا قارة يغطيها جليد سمكه كيلومترات، وهي أبرد وأجف وأعلى قارات الأرض، ولا سكان دائمين فيها بل باحثون مؤقتون."],["بطاريق","بطاريق أنتاركتيكا","بطريق إمبراطور يتكاثر في شتاء القطب القارس، وبطاريق أديلي وجنتو على السواحل، وتتغذى على كريل وأسماك من المحيط الجنوبي."],["برد","أبرد مكان","سجلت أنتاركتيكا أبرد حرارة على الأرض حوالي 89 درجة تحت الصفر، ورياحها القطبية من أسرع رياح الكوكب."],["بحث","محطات البحث","دول كثيرة لها محطات علمية تدرس المناخ والجليد والفلك والحياة، وعينات جليد عميقة تحفظ تاريخ مناخ الأرض مئات آلاف السنين."],["معاهدة","معاهدة أنتاركتيكا","اتفاق دولي يجعل القارة للسلام والعلم ويمنع الأنشطة العسكرية والتعدين، ويحمي بيئتها الفريدة من الاستغلال."],["محيط","المحيط الجنوبي","مياه باردة غنية بالغذاء حول القارة تغذي حيتان وبطاريق وفقمات، وتياراتها تؤثر في مناخ العالم ومحيطاته."],["سياحة","سياحة قطبية","رحلات سفن محدودة تزور سواحلها صيفًا بقواعد صارمة حتى لا تزعج الحيوانات أو تلوث البيئة النقية."],["ذوبان","ذوبان وبحار","أرفف جليدية ضخمة على سواحلها لو انهارت وذاب جليدها الداخلي ارتفع مستوى البحر وهدد مدنًا ساحلية حول العالم."]],"quiz":[["أنتاركتيكا قارة أم محيط؟","قارة يغطيها جليد سميك"],["أبرد حرارة مسجلة كانت فين؟","في أنتاركتيكا حوالي 89 تحت الصفر"],["بطريق الإمبراطور بيتكاثر إمتى؟","في شتاء القطب القارس"],["عينات الجليد العميقة بتحفظ إيه؟","تاريخ مناخ الأرض مئات آلاف السنين"],["معاهدة أنتاركتيكا بتمنع إيه؟","الأنشطة العسكرية والتعدين"],["سكان أنتاركتيكا الدائمون مين؟","لا سكان دائمين، باحثون مؤقتون فقط"],["الكريل غذاء لمين؟","للبطاريق والحيتان في المحيط الجنوبي"],["ذوبان جليد أنتاركتيكا بيرفع إيه؟","مستوى بحار العالم"],["سياحة أنتاركتيكا قواعدها إيه؟","صارمة لحماية الحيوانات والبيئة"],["أنتاركتيكا أجف قارة ليه؟","أمطارها وثلوجها قليلة جدًا رغم جليدها"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioStampcollecting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"stampcollecting","name":"جمع الطوابع","trigger":"جمع طوابع","emoji":"✉️","intro":"أنا مساعد جمع الطوابع ✉️ أشرح كيف تبدأ مجموعة طوابع وتحفظها وتصنفها وتعرف قيمتها وتاريخها. قولي سؤالك.","calcExample":"مثال محسوب: ألبوم فيه 20 صفحة وكل صفحة 12 طابعًا يسع 240 طابعًا، وترك فراغات لطوابع ناقصة في سلسلة يجعل إكمالها متعة الجمع.","concepts":[["بداية","بدء المجموعة","ابدأ بطوابع بلدك أو موضوع تحبه كطيور أو رياضة أو فضاء، واجمع من رسائل العائلة واشترِ مجموعات رخيصة للتنويع."],["حفظ","حفظ الطوابع","ألبوم خاص وملقط طوابع حتى لا تتلف بصماتك الورق، وابعد المجموعة عن الرطوبة والشمس المباشرة حتى لا تبهت الألوان."],["فصل","فصل الطابع عن الظرف","انقع قصاصة الظرف في ماء فاتر حتى ينفصل الطابع، وجففه بين ورق نظيف مضغوطًا، ولا تنزعه بالقوة حتى لا يتمزق."],["تصنيف","تصنيف وترتيب","رتب حسب البلد أو السنة أو الموضوع، واكتب بطاقة صغيرة بمعلومات كل طابع، فالترتيب نصف متعة الجمع وعرضه."],["قيمة","قيمة الطابع","القيمة في الندرة والحالة والطلب، وطابع مختوم شائع قد يساوي قليلًا، وخطأ طباعة نادر قد يساوي ثروة لهواة متخصصين."],["تاريخ","طوابع تحكي تاريخًا","الطوابع توثق ملوكًا واستقلالًا وأولمبياد وفضاء وفنًا، ومجموعتك درس تاريخ وجغرافيا مصغر من كل بلاد العالم."],["أدوات","أدوات الهاوي","ملقط وعدسة مكبرة ودليل أسعار وألبوم وحافظات شفافة أدوات أساسية، والعدسة تكشف تفاصيل الطباعة وعلامات التزوير."],["تبادل","تبادل وبيع","نوادٍ ومعارض ومنتديات هواة للتبادل والشراء، وتعامل مع باعة موثوقين وافحص حالة الطابع قبل دفع مبلغ كبير."]],"quiz":[["تمسك الطابع بإيه؟","بملقط طوابع لا بالأصابع"],["تفصل الطابع عن الظرف إزاي؟","بنقعه في ماء فاتر وتجفيفه مضغوطًا"],["قيمة الطابع بتتحدد بإيه؟","الندرة والحالة والطلب"],["الرطوبة والشمس بيضروا الطوابع إزاي؟","تبهت الألوان ويتلف الورق"],["ترتيب المجموعة حسب إيه؟","البلد أو السنة أو الموضوع"],["العدسة المكبرة بتكشف إيه؟","تفاصيل الطباعة وعلامات التزوير"],["خطأ طباعة نادر قيمته إيه؟","قد يساوي كثيرًا لهواة متخصصين"],["الطوابع بتوثق إيه؟","تاريخًا وأحداثًا من بلاد العالم"],["قبل شراء طابع غالٍ تعمل إيه؟","تفحص حالته وتتعامل مع بائع موثوق"],["موضوع مجموعة ممتع للمبتدئ زي إيه؟","طيور أو رياضة أو فضاء"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCoincollecting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"coincollecting","name":"جمع العملات","trigger":"جمع عملات","emoji":"🪙","intro":"أنا مساعد جمع العملات 🪙 أشرح كيف تبدأ مجموعة عملات معدنية وتحفظها وتصنفها وتعرف تاريخها وقيمتها دون إتلافها. قولي سؤالك.","calcExample":"مثال محسوب: مجموعة فيها عملة من كل سنة من 1950 إلى 2000 بلا انقطاع تضم 51 عملة، وإكمال السنوات الناقصة هدف ممتع لهواة الجمع.","concepts":[["بداية","بدء المجموعة","ابدأ بعملات بلدك المتداولة والقديمة من العائلة، أو موضوع كعملات حيوانات أو أولمبياد، ولا تنفق كثيرًا قبل أن تتعلم."],["مسك","مسك العملة وحفظها","امسك العملة من حافتها لا وجهها، واحفظها في حافظات أو ألبوم خاص بعيدًا عن الرطوبة، فبصمات الأصابع تترك أثرًا على المعدن."],["تنظيف","لا تنظف بعنف","تنظيف العملة القديمة بمواد كاشطة يدمر قيمتها عند الهواة، فالطبقة الطبيعية القديمة جزء من تاريخها، واكتفِ بمسح غبار خفيف."],["وجه","وجه العملة وظهرها","لكل عملة وجه وظهر وحافة وسنة وسك وعلامة دار سك، وقراءة هذه الرموز تخبرك بلدها وعمرها وندرتها."],["قيمة","قيمة العملة","القيمة في الندرة والحالة والمعدن والطلب، وعملة ذهبية أو فضية قيمتها بمعدنها على الأقل، وخطأ سك نادر قد يفوق ذلك بكثير."],["تاريخ","عملات تحكي تاريخًا","عملات قديمة تحمل صور ملوك وشعارات دول زالت وحدود تغيرت، ومجموعتك متحف تاريخ صغير في درجك."],["تصنيف","تصنيف وعرض","رتب حسب البلد أو العصر أو المعدن، ووثق كل عملة ببطاقة مصدر وسعر شراء، فالتوثيق يرفع قيمة المجموعة عند البيع."],["تزوير","الحذر من التزوير","عملات نادرة مزورة منتشرة، فاشترِ من تجار موثوقين بشهادات، وقارن الوزن والقطر بصور ومراجع معتمدة قبل الشراء الغالي."]],"quiz":[["تمسك العملة منين؟","من حافتها لا وجهها"],["تنظيف العملة القديمة بعنف بيعمل إيه؟","يدمر قيمتها عند الهواة"],["علامة دار السك بتخبرك بإيه؟","مكان سك العملة"],["قيمة العملة بتتحدد بإيه؟","الندرة والحالة والمعدن والطلب"],["الطبقة الطبيعية على العملة القديمة إيه؟","جزء من تاريخها لا تزال بعنف"],["توثيق كل عملة بيفيد في إيه؟","يرفع قيمة المجموعة عند البيع"],["قبل شراء عملة نادرة تعمل إيه؟","تقارن الوزن والقطر وتشتري من موثوق"],["عملات قديمة بتحكي إيه؟","تاريخ ملوك ودول زالت"],["الرطوبة بتضر العملات إزاي؟","تسبب صدأ وتآكل المعدن"],["هدف جمع ممتع للمبتدئ إيه؟","إكمال عملات سنوات متتالية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioOrigamihobby = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"origamihobby","name":"طي الورق كهواية","trigger":"طي الورق هواية","emoji":"🦢","intro":"أنا مساعد الأوريغامي 🦢 أشرح فن طي الورق الياباني والطيات الأساسية وصنع طائر الكركي وأشكال للمبتدئين. قولي سؤالك أو الشكل اللي عايزه.","calcExample":"مثال محسوب: ورقة مربعة 15 في 15 سنتيمترًا تصنع كركيًا بحجم كف اليد تقريبًا، وورقة 7.5 سنتيمتر تصنع نصف الحجم وتحتاج دقة أصابع أكبر.","concepts":[["فن","فن طي الورق","الأوريغامي فن ياباني يصنع أشكالًا من ورقة واحدة مربعة بالطي فقط دون قص أو لصق غالبًا، من طائر بسيط لتنين معقد."],["ورق","ورق الأوريغامي","ورق ملون من جهة وأبيض من الأخرى يساعد المبتدئ على تتبع الطيات، وورق رقيق قوي يتحمل طيات كثيرة دون تمزق."],["طيات","طيات أساسية","طية الجبل والوادي أساس كل شكل، وقواعد كقاعدة المربع والمثلث والطائرة الورقية تبدأ منها أشكال كثيرة."],["كركي","طائر الكركي","الكركي أشهر شكل أوريغامي ورمز سلام في اليابان، وطي ألف كركي أمنية مشهورة، ويحتاج تدريبًا على طيات دقيقة متناظرة."],["دقة","دقة الطي","طابق الحواف والزوايا بدقة واكبس كل طية بظفرك، فخطأ مليمتر في البداية يكبر في الشكل النهائي ويشوهه."],["مبتدئ","أشكال للمبتدئين","قارب وطائرة وكوب وقطة بسيطة أشكال أولى ممتعة، وتدرج للأصعب بعد إتقان الطيات الأساسية وقراءة المخططات."],["مخطط","قراءة المخططات","مخططات الأوريغامي أسهم وخطوط متقطعة للطي وخطوط نقاط للعكس، وتعلم رموزها يفتح آلاف الأشكال من كتب وإنترنت."],["فوائد","فوائد الهواية","الأوريغامي يدرب الصبر والدقة والخيال الهندسي، وورقه رخيص ومحمول، وهداياه اليدوية تسعد من تهديها له."]],"quiz":[["الأوريغامي فن من بلد إيه؟","اليابان"],["الشكل بيتصنع من إيه غالبًا؟","ورقة واحدة مربعة بالطي فقط"],["طيتا الأساس إيه؟","طية الجبل وطية الوادي"],["الكركي رمز لإيه في اليابان؟","السلام"],["ألف كركي أمنية مشهورة ليه؟","لتحقيق أمنية في التقليد الياباني"],["دقة الطي مهمة ليه؟","خطأ صغير في البداية يكبر في النهاية"],["ورق ملون من جهة بيساعد المبتدئ إزاي؟","على تتبع الطيات"],["أشكال أولى للمبتدئ زي إيه؟","قارب وطائرة وكوب"],["رموز المخططات بتشمل إيه؟","أسهم وخطوط متقطعة ونقاط"],["الأوريغامي بيدرب إيه؟","الصبر والدقة والخيال الهندسي"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioJigsawpuzzles = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"jigsawpuzzles","name":"ألغاز البازل","trigger":"ألغاز بازل","emoji":"🧩","intro":"أنا مساعد ألغاز البازل 🧩 أشرح اختيار البازل وفرز القطع واستراتيجية التركيب وحفظه بعد الانتهاء. قولي عدد القطع أو سؤالك.","calcExample":"مثال محسوب: بازل 1000 قطعة لو ركبت 100 قطعة في الجلسة تحتاج حوالي 10 جلسات، وفرز القطع بالألوان أولًا يسرع كل جلسة كثيرًا.","concepts":[["اختيار","اختيار البازل","ابدأ بـ500 قطعة لصورة تحبها، و1000 قطعة تحدٍّ متوسط، و2000 فأكثر يحتاج طاولة كبيرة وصبرًا، ووضوح الصورة يسهل التركيب."],["فرز","فرز القطع","افرز قطع الحواف أولًا ثم القطع حسب اللون والمنطقة، وصواني صغيرة أو علب للفرز تمنع ضياع القطع واختلاطها."],["إطار","بناء الإطار","ركب إطار الحواف المستقيمة أولًا ليعطيك حدود الصورة وحجمها، ثم املأ المناطق المميزة كالوجوه والمباني والسماء أخيرًا."],["صورة","استخدام الصورة","صورة العلبة مرجعك الدائم، ولاحظ تفاصيل صغيرة كخطوط وألوان متدرجة تدلك على مكان كل قطعة صعبة."],["قطعة ضائعة","قطعة ضائعة","ابحث تحت الطاولة وفي العلبة وبين الفرز، وشركات كثيرة ترسل قطعة بديلة، وقطعة ناقصة واحدة لا تفسد متعة الإنجاز."],["حفظ","حفظ البازل المنتهي","الصقه على لوح بمادة لاصقة خاصة وعلقه لوحة، أو فكه بحذر في أكياس مقسمة مناطق لتركيبه مرة أخرى أسرع."],["فوائد","فوائد البازل","البازل يدرب التركيز والصبر والذاكرة البصرية، ونشاط عائلي هادئ بعيد عن الشاشات يجمع الكبار والصغار حول طاولة."],["إضاءة","مكان التركيب","طاولة واسعة وإضاءة جيدة وسطح بلون مخالف للقطع، وبساط بازل قابل للف يحفظ تقدمك لو احتجت الطاولة."]],"quiz":[["تبدأ بكام قطعة كمبتدئ؟","500 قطعة لصورة تحبها"],["تفرز إيه أولًا؟","قطع الحواف ثم الألوان"],["تركب إيه أولًا في الصورة؟","إطار الحواف المستقيمة"],["منطقة السماء الصعبة تتركها إمتى؟","أخيرًا بعد المناطق المميزة"],["صورة العلبة وظيفتها إيه؟","مرجع دائم لمكان القطع"],["قطعة ضائعة تعمل إيه؟","تبحث جيدًا وبعض الشركات ترسل بديلة"],["تحفظ البازل المنتهي إزاي؟","تلصقه على لوح وتعلقه"],["بساط البازل القابل للف فايدته إيه؟","يحفظ تقدمك لو احتجت الطاولة"],["البازل بيدرب إيه؟","التركيز والصبر والذاكرة البصرية"],["بازل 2000 قطعة محتاج إيه؟","طاولة كبيرة وصبر"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioBoardgames = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"boardgames","name":"الألعاب اللوحية","trigger":"ألعاب لوحية","emoji":"🎲","intro":"أنا مساعد الألعاب اللوحية 🎲 أشرح أنواع ألعاب الطاولة واختيار لعبة للعائلة والأصدقاء واستراتيجيات الفوز وآداب اللعب. قولي عدد اللاعبين وأعمارهم.","calcExample":"مثال محسوب: لعبة مدتها 60 دقيقة و4 لاعبين، فكل لاعب يحصل على حوالي 15 دقيقة لعب فعلي، وألعاب أقصر تناسب جلسات العائلة السريعة.","concepts":[["أنواع","أنواع الألعاب اللوحية","ألعاب حظ ونرد، واستراتيجية تخطيط، وتعاونية يفوز فيها الجميع معًا، وألعاب كلمات وذاكرة، ولكل مزاج وعدد لاعبين لعبة."],["اختيار","اختيار لعبة مناسبة","راعِ عمر اللاعبين وعددهم ووقت اللعب وتعقيد القواعد، ولعبة بسيطة يفهمها الجميع أفضل من معقدة تترك في العلبة."],["قواعد","تعلم القواعد","اقرأ القواعد أو شاهد شرحًا، والعب جولة تجريبية بلا حساب نقاط، وعلم لاعبًا جديدًا أثناء اللعب لا بمحاضرة طويلة."],["استراتيجية","استراتيجية وتخطيط","خطط لحركات قادمة لا حركة واحدة، وراقب خطط خصومك، ووازن بين الهجوم والدفاع وجمع الموارد حسب هدف اللعبة."],["تعاونية","ألعاب تعاونية","في الألعاب التعاونية يفوز الفريق كله أو يخسر كله ضد اللعبة نفسها، وهي ممتازة لعائلة لا تحب التنافس الحاد."],["آداب","آداب اللعب","لا تغش ولا تقلب الطاولة عند الخسارة، وهنئ الفائز، وساعد المبتدئ، فالمتعة والصحبة أهم من الفوز وحده."],["حفظ","حفظ مكونات اللعبة","أكياس صغيرة للقطع وبطاقات مرتبة تسرع بدء كل لعبة، وقطعة ضائعة قد تعطل لعبة كاملة فعد القطع عند الانتهاء."],["عائلة","ليلة ألعاب عائلية","ليلة أسبوعية بلا هواتف وألعاب متنوعة ووجبات خفيفة تصنع ذكريات عائلية وتقوي الروابط بين الأجيال."]],"quiz":[["اللعبة التعاونية الفوز فيها لمين؟","للفريق كله معًا ضد اللعبة"],["تختار لعبة حسب إيه؟","العمر والعدد والوقت وتعقيد القواعد"],["جولة تجريبية فايدتها إيه؟","تعلم القواعد بلا ضغط نقاط"],["الاستراتيجية الجيدة بتخطط لإيه؟","لحركات قادمة لا حركة واحدة"],["آداب الخسارة إيه؟","تهنئة الفائز دون غش أو غضب"],["حفظ قطع اللعبة في أكياس بيسرع إيه؟","بدء اللعبة في المرة التالية"],["لعبة معقدة تترك في العلبة أسوأ من إيه؟","لعبة بسيطة يفهمها الجميع"],["ليلة الألعاب العائلية بتقوي إيه؟","الروابط بين الأجيال"],["ألعاب الكلمات والذاكرة بتناسب مين؟","من يحب التفكير اللغوي والتركيز"],["مراقبة خطط الخصوم بتفيد في إيه؟","توقع حركاتهم والرد عليها"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioModelkits = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"modelkits","name":"النماذج المصغرة","trigger":"نماذج مصغرة","emoji":"📐","intro":"أنا مساعد النماذج المصغرة 📐 أشرح تجميع نماذج الطائرات والسفن والسيارات وتلوينها وأدواتها ومقاييسها. قولي سؤالك أو النموذج اللي عندك.","calcExample":"مثال محسوب: نموذج طائرة بمقياس 1 إلى 72 وطول الطائرة الحقيقية 36 مترًا، فطول النموذج 36÷72=0.5 متر أي 50 سنتيمترًا.","concepts":[["مقياس","مقياس النموذج","المقياس نسبة النموذج للأصل، فـ1 إلى 72 أصغر من 1 إلى 48، واختر مقياسًا يناسب مكان العرض ومهارة يدك."],["أدوات","أدوات التجميع","قاطع قطع ومبرد صغير وغراء بلاستيك وملقط وفرش وألوان أكريليك أدوات أساسية، واعمل على سطح محمي وإضاءة جيدة."],["خطوات","خطوات التجميع","اقرأ التعليمات كاملة أولًا، وجرّب تركيب القطع دون غراء، ثم الصق على مراحل واترك كل مرحلة تجف قبل التالية."],["تلوين","تلوين النموذج","طبقة أساس ثم ألوان بفرشاة أو رش، وطبقات رقيقة متعددة أفضل من طبقة سميكة تخفي التفاصيل، واترك كل طبقة تجف."],["ملصقات","الملصقات المائية","ملصقات تنقع في الماء وتنزلق لمكانها بملقط، وسطح لامع تحتها يمنع فقاعات هواء، ثم طبقة حماية شفافة فوقها."],["أنواع","أنواع النماذج","طائرات وسفن ودبابات وسيارات وشخصيات ومبانٍ، وبلاستيك للمبتدئ وخشب للسفن التاريخية ومعدن جاهز للجمع."],["سلامة","سلامة العمل","قاطع حاد وغراء وألوان رش تحتاج تهوية وحذرًا، ولا يعمل الأطفال بالأدوات الحادة إلا بإشراف كبير."],["عرض","عرض وحفظ","قاعدة عرض وخزانة زجاجية تحمي النموذج من الغبار، وبطاقة باسم النموذج ومقياسه وتاريخ إنهائه تزيد قيمته عندك."]],"quiz":[["مقياس 1 إلى 72 أصغر أم أكبر من 1 إلى 48؟","أصغر"],["تجرب تركيب القطع قبل إيه؟","قبل الغراء دون لصق"],["طبقات اللون الرقيقة أفضل ليه؟","لا تخفي التفاصيل كالطبقة السميكة"],["الملصقات المائية بتتركب إزاي؟","تنقع في الماء وتنزلق لمكانها"],["أدوات أساسية للتجميع زي إيه؟","قاطع ومبرد وغراء وملقط وفرش"],["ألوان الرش محتاجة إيه؟","تهوية جيدة وحذر"],["خزانة زجاجية بتحمي النموذج من إيه؟","الغبار"],["نموذج بلاستيك مناسب لمين؟","للمبتدئ في التجميع"],["اقرأ التعليمات إمتى؟","كاملة قبل بدء التجميع"],["بطاقة العرض بيكتب فيها إيه؟","اسم النموذج ومقياسه وتاريخ إنهائه"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPostcardcollecting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"postcardcollecting","name":"جمع البطاقات البريدية","trigger":"بطاقات بريدية","emoji":"💌","intro":"أنا مساعد جمع البطاقات البريدية 💌 أشرح جمع البطاقات المصورة وحفظها وتصنيفها وقيمتها وتبادلها مع هواة العالم. قولي سؤالك.","calcExample":"مثال محسوب: لو جمعت بطاقة من كل بلد زرتها أو راسلت هاويًا فيها ووصلت إلى 40 بلدًا، فمجموعتك خريطة ذكريات من 40 مكانًا حول العالم.","concepts":[["بداية","بدء المجموعة","ابدأ ببطاقات مدينتك ومعالم بلدك أو موضوع كمنارات وقطارات ولوحات فنية، وبطاقات السفر تذكار أجمل من صور الهاتف."],["حفظ","حفظ البطاقات","ألبوم بأكمام شفافة خالية من الحمض يحمي البطاقة من الرطوبة واللمس، ولا تلصقها بشريط لاصق يتلف ظهرها ورسالتها."],["ظهر","ظهر البطاقة","ظهر البطاقة فيه طابع وختم بريد ورسالة مرسلها وتاريخها، وهي قصة إنسانية تزيد قيمة البطاقة عند الهواة."],["تصنيف","تصنيف المجموعة","رتب حسب البلد أو الموضوع أو العصر، وبطاقات أوائل القرن العشرين الذهبية أقدم وأندر من الحديثة الملونة."],["قيمة","قيمة البطاقة","الندرة والحالة والموضوع والختم والرسالة تحدد القيمة، وبطاقة معلم زال أو حدث تاريخي أغلى من منظر شائع."],["تبادل","تبادل عالمي","منصات تبادل ترسل بطاقة لهاوٍ في بلد آخر ويصلك بطاقة منه، فتجمع العالم في صندوق بريدك وتتعرف على ثقافات."],["كتابة","كتابة بطاقة","اكتب رسالة قصيرة ودودة واذكر مدينتك وتاريخك، واختر طابعًا جميلًا، فبطاقتك ستصبح جزءًا من مجموعة شخص آخر."],["تاريخ","بطاقات تحكي تاريخًا","بطاقات قديمة توثق شوارع ومبانٍ وملابس ووسائل نقل تغيرت، وهي مصدر مصور لتاريخ المدن والحياة اليومية."]],"quiz":[["تحفظ البطاقات في إيه؟","ألبوم بأكمام شفافة خالية من الحمض"],["ظهر البطاقة فيه إيه؟","طابع وختم ورسالة وتاريخ"],["الشريط اللاصق بيضر البطاقة ليه؟","يتلف ظهرها ورسالتها"],["قيمة البطاقة بتتحدد بإيه؟","الندرة والحالة والموضوع والختم"],["التبادل العالمي فكرته إيه؟","ترسل بطاقة لهاوٍ ويصلك بطاقة منه"],["بطاقات أوائل القرن العشرين صفتها إيه؟","أقدم وأندر من الحديثة"],["تكتب في بطاقتك إيه؟","رسالة ودودة ومدينتك وتاريخك"],["البطاقات القديمة بتوثق إيه؟","شوارع ومبانٍ وحياة يومية تغيرت"],["موضوع جمع ممتع زي إيه؟","منارات أو قطارات أو لوحات فنية"],["بطاقة معلم زال قيمتها إيه؟","أغلى من منظر شائع لندرتها"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLive = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '')
.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/([\u0621-\u064a])\1{2,}/g, '$1').replace(/([\u0621-\u064a])\1(?=\s|$)/g, '$1')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
.replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function tokens(s) { return norm(s).split(' ').filter(Boolean); }
function hasPhrase(normText, phrase) {
var p = norm(phrase);
if (!p) return false;
return (' ' + normText + ' ').indexOf(' ' + p + ' ') !== -1;
}
function hasAny(normText, phrases) {
for (var i = 0; i < phrases.length; i++) if (hasPhrase(normText, phrases[i])) return true;
return false;
}
var LEAD_PHRASES = [
'فكر بعمق في', 'فكر بعمق عن', 'فكر بعمق', 'تفكير عميق في', 'فكر جيدا في', 'فكر في',
'اخر اخبار', 'آخر أخبار', 'اخبار اليوم', 'أخبار اليوم', 'ايه الجديد عن', 'ايه اللي حصل في', 'حصل ايه النهارده في', 'حصل ايه النهاردة في', 'حصل ايه في', 'هات من النت معلومه عن', 'هات من النت معلومة عن', 'جيب من النت معلومه عن', 'هات من النت', 'جيب من النت', 'اخبار', 'أخبار',
'ابحث لي عن', 'ابحث لي في', 'ابحث عن', 'ابحث في', 'ابحث',
'دور لي على', 'دور لي علي', 'دور على', 'دور علي', 'دور عن', 'دور',
'فتش لي عن', 'فتش عن', 'فتش في', 'فتش',
'عايز معلومات عن', 'عاوز معلومات عن', 'اريد معلومات عن', 'هات معلومات عن',
'معلومات عن', 'معلومات حول', 'كلمني عن', 'حدثني عن', 'تحدث عن',
'عايز اعرف', 'عاوز اعرف', 'اريد ان اعرف', 'عايز تعرفني', 'عرفني على', 'عرفني عن',
'ما الفرق بين', 'ايه الفرق بين', 'الفرق بين', 'فرق بين', 'مقارنة بين', 'مقارنه بين',
'أيهما أفضل', 'ايهما افضل', 'أيهما أحسن', 'ايهما احسن', 'أيهما', 'ايهما',
'ما هي', 'ما هو', 'ما معنى', 'من هي', 'من هو', 'من الذي', 'من التي',
'ايه هي', 'ايه هو', 'ايه معنى', 'مين هي', 'مين هو',
'اشرح لي', 'اشرح', 'وضح لي', 'وضح', 'قولي', 'قول لي', 'قل لي', 'هات لي', 'هات',
'من فضلك', 'لو سمحت', 'بسرعة', 'يا ريت',
'ما', 'ماذا', 'من', 'متى', 'اين', 'كيف', 'لماذا', 'كم', 'هل', 'ايه', 'ليه',
'ازاي', 'امتى', 'فين', 'كام', 'مين', 'اي', 'أي'
].map(tokens).sort(function (a, b) { return b.length - a.length; });
var TAIL_PHRASES = [
'في ويكيبيديا', 'من ويكيبيديا', 'على ويكيبيديا', 'ويكيبيديا',
'على النت', 'من النت', 'على الانترنت', 'من الانترنت', 'على الويب', 'من الويب',
'مع المصدر', 'بالمصدر', 'مع مصدر', 'من فضلك', 'لو سمحت', 'دلوقتي', 'النهارده', 'النهاردة', 'حاليا', 'حاليًا', 'اليوم'
].map(tokens).sort(function (a, b) { return b.length - a.length; });
function cleanQuery(input) {
var words = String(input || '')
.replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
var changed = true, guard = 0;
while (changed && words.length && guard++ < 12) {
changed = false;
var nw = words.map(norm);
for (var i = 0; i < LEAD_PHRASES.length; i++) {
var p = LEAD_PHRASES[i];
if (p.length <= words.length && p.every(function (w, j) { return nw[j] === w; })) {
words = words.slice(p.length); changed = true; break;
}
}
if (changed) continue;
nw = words.map(norm);
for (var k = 0; k < TAIL_PHRASES.length; k++) {
var t = TAIL_PHRASES[k], off = words.length - t.length;
if (off > 0 && t.every(function (w, j) { return nw[off + j] === w; })) {
words = words.slice(0, off); changed = true; break;
}
}
}
while (words.length > 1 && ['عن', 'على', 'علي', 'في', 'حول'].indexOf(norm(words[0])) !== -1)
words = words.slice(1);
return words.join(' ').trim();
}
var WEB_PHRASES = [
'ابحث', 'دور', 'فتش', 'بحث على', 'بحث في', 'ابحث عن', 'دور على', 'دور علي',
'على النت', 'على الانترنت', 'على الإنترنت', 'على الويب', 'في ويكيبيديا',
'من ويكيبيديا', 'ويكيبيديا', 'هات مصدر', 'مع المصدر', 'بالمصدر', 'رابط المصدر',
'احدث', 'أحدث', 'اخر الاخبار', 'آخر الأخبار', 'اخبار اليوم', 'أخبار اليوم',
'مستجدات', 'اخر تحديث', 'آخر تحديث', 'جديد عن', 'سعر اليوم', 'اسعار اليوم',
'أسعار اليوم', 'طقس اليوم', 'نتيجه المباراه', 'من النت', 'في النت',
'هات من النت', 'جيب من النت', 'اخبار', 'أخبار', 'حصل ايه', 'ايه اللي حصل',
'ايه الجديد', 'جديد النهارده', 'اخر خبر', 'آخر خبر', 'حاليا', 'حاليًا',
'في الوقت الحالي', 'مين رئيس', 'من رئيس', 'مين وزير', 'من وزير'
];
function wantsWeb(input) {
var t = norm(input);
if (!t) return false;
if (/^(عامل ايه|ازيك|اخبارك|صباح|مساء)/.test(t) && !hasAny(t, ['ابحث', 'دور', 'على النت', 'من النت'])) return false;
if (hasAny(t, ['كل سنه وانت طيب', 'كل عام وانت بخير', 'عيد ميلاد', 'رمضان كريم', 'عيد مبارك', 'عيد سعيد', 'جمعه مباركه', 'سنه جديده سعيده'])) return false;
if (hasAny(t, WEB_PHRASES)) return true;
if (hasAny(t, ['دلوقتي', 'الان', 'الآن']) && /^(مين|من|ما|ايه|كم|كام|فين|اين|هل)/.test(t)) return true;
return false;
}
function isNewsQuery(input) {
return hasAny(norm(input), ['اخبار', 'أخبار', 'اخر خبر', 'آخر خبر', 'مستجدات', 'حصل ايه', 'ايه اللي حصل', 'ايه الجديد']);
}
var UNKNOWN_PHRASES = [
'لا اعرف', 'لا أعرف', 'مش عارف', 'ما اعرفش', 'معرفش', 'لا علم لي',
'ليس لدي معلومات', 'ليس عندي معلومات', 'مفيش معلومات', 'لا توجد معلومات',
'لا توجد لدي معلومات', 'غير متاكد', 'غير متأكد', 'مش متاكد', 'مش متأكد',
'لم اجد', 'لم أجد', 'ما لقيتش', 'خارج معرفتي', 'لا استطيع الاجابه',
'لا أستطيع الإجابة', 'معلومه غير متوفره', 'معلومة غير متوفرة',
'لا املك معلومه', 'لا أملك معلومة', 'غير معروف لدي', 'مش موجوده عندي'
];
function isUnknown(replyText) {
var t = norm(replyText);
if (!t) return true; 
return hasAny(t, UNKNOWN_PHRASES);
}
var DISAMBIG = ['قد تشير', 'صفحه توضيح', 'صفحة توضيح', 'may refer to', 'disambiguation'];
function isDisambig(title, extract) {
var t = norm(title) + ' ' + norm(String(extract || '').slice(0, 200));
return hasAny(t, DISAMBIG);
}
function summarize(extract) {
var text = String(extract || '').replace(/\s+/g, ' ').trim();
if (!text) return '';
var parts = text.match(/[^.!؟?…]+[.!؟?…]+|[^.!؟?…]+$/g) || [text];
var out = [];
for (var i = 0; i < parts.length && out.length < 3; i++) {
var s = parts[i].trim();
if (s.length < 12) continue;
if (hasAny(norm(s), DISAMBIG)) continue;
out.push(s);
if (out.join(' ').length >= 420) break;
}
var summary = out.join(' ').trim();
if (!summary) summary = text.slice(0, 420).trim();
if (summary.length > 520) {
summary = summary.slice(0, 520);
var cut = summary.lastIndexOf(' ');
if (cut > 200) summary = summary.slice(0, cut);
summary += '…';
}
return summary;
}
function stripAl(w) { return w.replace(/^ال/, ''); }
function scoreResult(query, title, extract, index) {
var q = norm(query), qt = tokens(query).map(stripAl).filter(function (w) { return w.length > 1; });
var nt = norm(title), ne = norm(String(extract || '').slice(0, 1200));
var score = 0;
if (q && nt === q) score += 60;
else if (q && nt.indexOf(q) !== -1) score += 40;
qt.forEach(function (w) {
if (hasPhrase(nt, w) || nt.indexOf(w) !== -1) score += 12;
if (ne.indexOf(w) !== -1) score += 3;
});
score += Math.min(String(extract || '').length / 200, 5);
score -= (index || 0) * 2; 
if (!extract) score -= 30;
if (isDisambig(title, extract)) score -= 40;
return Math.round(score * 10) / 10;
}
function rankResults(query, results) {
return results
.map(function (r, i) {
var copy = {};
for (var k in r) copy[k] = r[k];
copy.score = scoreResult(query, r.title, r.summary || r.extract || '', r.index != null ? r.index : i);
return copy;
})
.sort(function (a, b) { return b.score - a.score; });
}
function fetchJson(fetchImpl, url, timeoutMs) {
var controller = null, signal;
if (typeof AbortController !== 'undefined') {
controller = new AbortController();
signal = controller.signal;
}
var timer = null;
var timeout = new Promise(function (_, reject) {
timer = setTimeout(function () {
if (controller) { try { controller.abort(); } catch (e) {   } }
var err = new Error('timeout');
err.code = 'timeout';
reject(err);
}, timeoutMs);
});
var request = Promise.resolve()
.then(function () {
return fetchImpl(url, { signal: signal, headers: { Accept: 'application/json' } });
})
.then(function (res) {
if (!res || res.ok === false) {
var err = new Error('http-' + (res && res.status ? res.status : 'error'));
err.code = 'http';
throw err;
}
return res.json();
});
return Promise.race([request, timeout]).then(
function (v) { clearTimeout(timer); return v; },
function (e) { clearTimeout(timer); throw e; }
);
}
function buildUrl(base, params) {
var pairs = [];
for (var k in params) pairs.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
return base + '?' + pairs.join('&');
}
function wikipediaUrl(lang, query) {
return buildUrl('https://' + lang + '.wikipedia.org/w/api.php', {
action: 'query',
generator: 'search',
gsrsearch: query,
gsrnamespace: 0,
gsrlimit: 5,
prop: 'extracts|info',
exintro: 1,
explaintext: 1,
exlimit: 'max',
inprop: 'url',
redirects: 1,
format: 'json',
formatversion: 2,
origin: '*'
});
}
function wikidataUrl(lang, query) {
return buildUrl('https://www.wikidata.org/w/api.php', {
action: 'wbsearchentities',
search: query,
language: lang,
uselang: lang,
type: 'item',
limit: 5,
format: 'json',
formatversion: 2,
origin: '*'
});
}
var SOURCE_NAMES = { ar: 'ويكيبيديا العربية', en: 'ويكيبيديا الإنجليزية' };
function wikinewsUrl(query) {
return buildUrl('https://ar.wikinews.org/w/api.php', {
action: 'query', generator: 'search', gsrsearch: query, gsrnamespace: 0, gsrlimit: 5,
prop: 'extracts|info', exintro: 1, explaintext: 1, exlimit: 'max', inprop: 'url',
redirects: 1, format: 'json', formatversion: 2, origin: '*'
});
}
function parseWikinews(data, query) {
var pages = (data && data.query && data.query.pages) || [];
return rankResults(query, pages.filter(function (p) { return p && p.title && !p.missing; }).map(function (p) {
return { title: p.title, summary: summarize(p.extract),
url: p.fullurl || ('https://ar.wikinews.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_'))),
sourceName: 'ويكي الأخبار', lang: 'ar', index: typeof p.index === 'number' ? p.index : 99 };
}));
}
var _cache = {};
function composeWebReply(web) {
if (!web || !web.found) return '';
return 'جبتها لك من النت من مصدر موثوق حبيبي ♥️\n' + web.title + '\n' + web.summary +
'\nالمصدر: ' + web.sourceName + '\n' + web.url;
}
function parseWikipedia(data, lang, query) {
var pages = (data && data.query && data.query.pages) || [];
var results = pages
.filter(function (p) { return p && p.title && !p.missing; })
.map(function (p) {
return {
title: p.title,
summary: summarize(p.extract),
url: p.fullurl || ('https://' + lang + '.wikipedia.org/wiki/' + encodeURIComponent(p.title.replace(/ /g, '_'))),
sourceName: SOURCE_NAMES[lang],
lang: lang,
index: typeof p.index === 'number' ? p.index : 99
};
});
return rankResults(query, results);
}
function parseWikidata(data, lang, query) {
var items = (data && data.search) || [];
var results = items
.filter(function (it) { return it && (it.label || it.id); })
.map(function (it, i) {
return {
title: it.label || it.id,
summary: String(it.description || '').trim(),
url: it.concepturi || ('https://www.wikidata.org/wiki/' + it.id),
sourceName: 'ويكيداتا',
lang: lang,
index: i
};
});
return rankResults(query, results);
}
function openLibraryUrl(query) {
return buildUrl('https://openlibrary.org/search.json', { q: query, limit: 5, fields: 'key,title,author_name,first_publish_year,subject' });
}
function parseOpenLibrary(data, query) {
var docs = (data && data.docs) || [];
return rankResults(query, docs.filter(function(d){return d&&d.title;}).map(function(d,i){
var bits=[];
if(d.author_name&&d.author_name.length)bits.push('المؤلف: '+d.author_name.slice(0,3).join('، '));
if(d.first_publish_year)bits.push('أول نشر: '+d.first_publish_year);
if(d.subject&&d.subject.length)bits.push('الموضوعات: '+d.subject.slice(0,4).join('، '));
return {title:d.title,summary:bits.join('؛ '),url:'https://openlibrary.org'+(d.key||''),sourceName:'المكتبة المفتوحة',lang:'en',index:i};
}));
}
function archiveUrl(query) {
return buildUrl('https://archive.org/advancedsearch.php', { q: query, 'fl[]': 'identifier,title,creator,description,date', rows: 5, output: 'json' });
}
function parseArchive(data, query) {
var docs = (data && data.response && data.response.docs) || [];
return rankResults(query, docs.filter(function(d){return d&&d.title&&d.identifier;}).map(function(d,i){
var desc=Array.isArray(d.description)?d.description[0]:d.description;
var creator=Array.isArray(d.creator)?d.creator.join('، '):d.creator;
return {title:String(d.title),summary:summarize(String(desc||creator||'')),url:'https://archive.org/details/'+encodeURIComponent(d.identifier),sourceName:'أرشيف الإنترنت',lang:'en',index:i};
}));
}
function crossrefUrl(query) {
return buildUrl('https://api.crossref.org/works', { query: query, rows: 5, select: 'DOI,title,author,published,container-title,abstract' });
}
function parseCrossref(data, query) {
var items = (data && data.message && data.message.items) || [];
return rankResults(query, items.filter(function(d){return d&&d.title&&d.title[0];}).map(function(d,i){
var abstract=String(d.abstract||'').replace(/<[^>]+>/g,' ');
var journal=d['container-title']&&d['container-title'][0];
return {title:d.title[0],summary:summarize(abstract||(journal?('بحث منشور في: '+journal):'')),url:d.DOI?('https://doi.org/'+d.DOI):'',sourceName:'Crossref للأبحاث',lang:'en',index:i};
}).filter(function(r){return r.url;}));
}
function extraSourceAttempts(q, attempt, useful) {
var steps=[
[openLibraryUrl(q),function(d){return parseOpenLibrary(d,q);}],
[archiveUrl(q),function(d){return parseArchive(d,q);}],
[crossrefUrl(q),function(d){return parseCrossref(d,q);}]
];
function next(i){
if(i>=steps.length)return Promise.resolve([]);
return attempt(steps[i][0],steps[i][1]).then(function(r){
return useful(r).length?r:next(i+1);
});
}
return next(0);
}
function foundResult(query, results) {
var best = results[0];
return {
found: true,
query: query,
title: best.title,
summary: best.summary,
sourceName: best.sourceName,
url: best.url,
lang: best.lang,
results: results
};
}
function notFound(query, reason, message) {
return {
found: false,
query: query,
title: null,
summary: '',
sourceName: null,
url: null,
lang: null,
results: [],
reason: reason,
message: message
};
}
function searchWeb(query, options) {
options = options || {};
var q = cleanQuery(query); 
if (!q) return Promise.resolve(notFound('', 'empty-query', 'لا يوجد موضوع واضح للبحث عنه.'));
var fetchImpl = options.fetchImpl ||
(typeof fetch !== 'undefined' ? fetch : null);
if (!fetchImpl)
return Promise.resolve(notFound(q, 'no-fetch', 'لا تتوفر وسيلة اتصال للبحث الحي في هذه البيئة.'));
var timeoutMs = Math.min(Math.max(options.timeoutMs || 8000, 100), 30000);
var deadline = Date.now() + timeoutMs; 
var sawTimeout = false, sawError = false;
function attempt(url, parse) {
var remaining = deadline - Date.now();
if (remaining <= 0) { sawTimeout = true; return Promise.resolve([]); }
return fetchJson(fetchImpl, url, remaining).then(parse, function (err) {
if (err && (err.code === 'timeout' || err.name === 'AbortError')) sawTimeout = true;
else sawError = true;
return [];
});
}
function useful(results) {
return results.filter(function (r) { return r.summary; });
}
var cacheKey = norm(q);
if (_cache[cacheKey] && Date.now() - _cache[cacheKey].at < 10 * 60 * 1000)
return Promise.resolve(_cache[cacheKey].result);
function finish(result) {
if (result && result.found) _cache[cacheKey] = { at: Date.now(), result: result };
return result;
}
var news = isNewsQuery(query);
return Promise.all([
attempt(wikipediaUrl('ar', q), function (d) { return parseWikipedia(d, 'ar', q); }),
attempt(wikipediaUrl('en', q), function (d) { return parseWikipedia(d, 'en', q); }),
news ? attempt(wikinewsUrl(q), function (d) { return parseWikinews(d, q); }) : Promise.resolve([])
]).then(function (all) {
var ar = all[0], en = all[1], wn = all[2];
if (news && useful(wn).length) return finish(foundResult(q, wn));
if (useful(ar).length) return finish(foundResult(q, ar));
if (useful(wn).length) return finish(foundResult(q, wn));
{
if (useful(en).length) return finish(foundResult(q, en));
return extraSourceAttempts(q, attempt, useful).then(function(extra){
if (useful(extra).length) return finish(foundResult(q, extra));
return attempt(wikidataUrl('ar', q), function (d) { return parseWikidata(d, 'ar', q); })
.then(function (wdAr) {
if (useful(wdAr).length) return finish(foundResult(q, wdAr));
return attempt(wikidataUrl('en', q), function (d) { return parseWikidata(d, 'en', q); })
.then(function (wdEn) {
if (useful(wdEn).length) return finish(foundResult(q, wdEn));
if (sawTimeout)
return notFound(q, 'timeout', 'انتهت مهلة البحث قبل وصول نتيجة موثقة عن «' + q + '».');
if (sawError)
return notFound(q, 'network-error', 'تعذّر الوصول إلى مصادر البحث الآن، فلا أملك نتيجة موثقة عن «' + q + '».');
return notFound(q, 'not-found', 'لم أجد نتيجة موثقة عن «' + q + '» في المصادر المعرفية المتاحة.');
});
});
});
}
});
}
function comparisonSides(input) {
var raw = String(input || '').replace(/[؟?!.،,؛:]/g, ' ').replace(/\s+/g, ' ').trim();
var m = raw.match(/(?:الفرق|فرق|مقارنة|مقارنه)\s+بين\s+(.+?)\s+و\s*(.+)$/i) ||
raw.match(/(?:أيهما|ايهما|أيهم|ايهم)\s+(?:أفضل|افضل|أحسن|احسن|أقوى|اقوي|أسرع|اسرع)?\s*(.+?)\s+(?:أم|ام|ولا|أو|او)\s+(.+)$/i) ||
raw.match(/^(.+?)\s+(?:ولا)\s+(.+?)(?:\s+(?:أفضل|افضل|أحسن|احسن))?$/i);
if (!m) return [];
return [cleanQuery(m[1]), cleanQuery(m[2])].filter(Boolean);
}
var TYPE_LABELS = {
comparison: 'سؤال مقارنة',
definition: 'سؤال تعريف',
cause: 'سؤال عن السبب',
how: 'سؤال عن الطريقة',
when: 'سؤال عن الزمان',
where: 'سؤال عن المكان',
who: 'سؤال عن شخص أو جهة',
quantity: 'سؤال عن عدد أو مقدار',
latest: 'سؤال عن الأحدث',
yesno: 'سؤال نعم/لا',
general: 'سؤال عام'
};
var TYPE_STEPS = {
comparison: [
'تحديد طرفي المقارنة بدقة من صياغة السؤال.',
'جمع معلومة موثقة عن كل طرف من مصدر معرفي.',
'المقارنة على نفس المعايير دون تفضيل بلا دليل.',
'إعلان النتيجة بحدودها: الأفضل يختلف باختلاف المعيار.'
],
definition: [
'استخراج المصطلح المطلوب تعريفه من السؤال.',
'البحث عن تعريفه في مصدر معرفي موثق.',
'تلخيص التعريف في جمل واضحة دون إضافة من عندي.',
'ذكر المصدر حتى يمكن التحقق.'
],
cause: [
'تحديد الظاهرة المطلوب تفسيرها.',
'جمع الأسباب الموثقة من المصدر المتاح.',
'التمييز بين السبب المباشر والعوامل المساعدة إن وُجدت في المصدر.',
'عرض التفسير بحدوده دون ادعاء حسم غير موثق.'
],
how: [
'تحديد الهدف النهائي المطلوب الوصول إليه.',
'تقسيم الطريقة إلى خطوات مرتبة من الأساس إلى التطبيق.',
'التنبيه إلى الشروط أو الأدوات اللازمة إن ذُكرت في المصدر.',
'ختم بخلاصة عملية قصيرة.'
],
when: [
'تحديد الحدث المطلوب تاريخه.',
'البحث عن التاريخ في مصدر معرفي موثق.',
'عرض التاريخ كما ورد مع سياقه المختصر.',
'التنبيه إن كان التاريخ تقريبيًا أو مختلفًا عليه في المصدر.'
],
where: [
'تحديد المكان أو الجهة المطلوب موقعها.',
'البحث عن الموقع في مصدر معرفي موثق.',
'عرض الموقع مع وصف مختصر يساعد على تحديده.',
'ذكر المصدر للتحقق.'
],
who: [
'تحديد الشخص أو الجهة من صياغة السؤال.',
'البحث عن نبذة موثقة عنه في مصدر معرفي.',
'تلخيص أهم ما ورد دون إضافات غير موثقة.',
'ذكر المصدر للتحقق.'
],
quantity: [
'تحديد العدد أو المقدار المطلوب بدقة.',
'البحث عن الرقم في مصدر معرفي موثق مع وحدته وسياقه.',
'عرض الرقم كما ورد دون تقريب مضلّل.',
'التنبيه إن كان الرقم قابلًا للتغيّر مع الوقت.'
],
latest: [
'تحديد الموضوع المطلوب أحدث معلومة عنه.',
'البحث الحي في المصادر المعرفية المتاحة.',
'عرض أحدث ما وُجد مع ذكر مصدره وتاريخه إن توفر.',
'التنبيه صراحة إلى حدود حداثة المعلومة.'
],
yesno: [
'صياغة الادعاء المطلوب التحقق منه بوضوح.',
'البحث عن دليل موثق يؤيده أو ينفيه.',
'الحكم بنعم أو لا بقدر قوة الدليل فقط.',
'ذكر المصدر وحدود الحكم.'
],
general: [
'فهم مقصود السؤال واستخراج موضوعه الأساسي.',
'جمع المعلومة المتاحة محليًا أو من مصدر معرفي.',
'ترتيب المعلومة من الأهم إلى الأقل أهمية.',
'الختم بخلاصة واضحة وذكر حدود المعلومة.'
]
};
function analyzeQuestion(input) {
var raw = String(input || '');
var t = norm(raw);
var sides = comparisonSides(raw);
var type = 'general';
if (sides.length === 2 || hasAny(t, ['الفرق بين', 'مقارنه بين', 'مقارنة بين', 'ايهما', 'أيهما', 'ايهم أفضل', 'مين افضل', 'من افضل']))
type = 'comparison';
else if (hasAny(t, ['احدث', 'أحدث', 'اخر الاخبار', 'آخر الأخبار', 'اخبار اليوم', 'مستجدات', 'اخر تحديث', 'آخر تحديث']))
type = 'latest';
else if (hasAny(t, ['ما هي', 'ما هو', 'ما معنى', 'ايه هي', 'ايه هو', 'ايه معنى', 'عرف', 'تعريف', 'معنى كلمه', 'معنى كلمة']))
type = 'definition';
else if (hasAny(t, ['لماذا', 'ليه', 'ما سبب', 'ايه سبب', 'سبب']))
type = 'cause';
else if (hasAny(t, ['كيف', 'ازاي', 'طريقه', 'طريقة', 'خطوات', 'ازاي اعمل', 'كيف اعمل']))
type = 'how';
else if (hasAny(t, ['متى', 'امتى', 'امتي', 'في اي سنه', 'في أي سنة', 'تاريخ']))
type = 'when';
else if (hasAny(t, ['اين', 'أين', 'فين', 'مكان', 'موقع']))
type = 'where';
else if (hasAny(t, ['من هو', 'من هي', 'مين هو', 'مين هي', 'من الذي']))
type = 'who';
else if (hasAny(t, ['كم', 'كام', 'عدد', 'مقدار']))
type = 'quantity';
else if (/^\s*(هل)\b/.test(raw) || hasPhrase(t.split(' ').slice(0, 2).join(' '), 'هل'))
type = 'yesno';
var factual = ['comparison', 'definition', 'when', 'where', 'who', 'quantity', 'latest', 'yesno', 'cause'];
return {
type: type,
typeLabel: TYPE_LABELS[type],
query: cleanQuery(raw),
sides: type === 'comparison' ? sides : [],
isComparison: type === 'comparison',
wantsWeb: wantsWeb(raw),
needsSource: factual.indexOf(type) !== -1 || wantsWeb(raw),
steps: TYPE_STEPS[type].slice()
};
}
function firstLine(text) {
var s = String(text || '').replace(/\s+/g, ' ').trim();
if (!s) return '';
var m = s.match(/^[^.!؟?…]+[.!؟?…]?/);
return (m ? m[0] : s).trim();
}
function deepCompose(args) {
args = args || {};
var input = String(args.input || '').trim();
var localReply = String(args.localReply || '').trim();
var web = args.web || null;
var analysis = analyzeQuestion(input);
var hasLocal = !!localReply && !isUnknown(localReply);
var hasWeb = !!(web && web.found && web.summary);
var lines = [];
lines.push('🧠 فهم السؤال');
lines.push('سؤالك ' + analysis.typeLabel +
(analysis.query ? ' عن «' + analysis.query + '»' : '') + '.');
if (analysis.isComparison && analysis.sides.length === 2)
lines.push('طرفا المقارنة: «' + analysis.sides[0] + '» و«' + analysis.sides[1] + '».');
lines.push('');
lines.push('🪜 خطوات التفكير');
analysis.steps.forEach(function (s, i) { lines.push((i + 1) + '. ' + s); });
lines.push('');
lines.push('📚 الأدلة والمصدر');
if (hasWeb) {
lines.push(web.summary);
lines.push('المصدر: ' + web.sourceName + ' — «' + web.title + '»' +
(web.url ? '\n' + web.url : ''));
var extra = (web.results || []).filter(function (r) {
return r.title !== web.title && r.summary;
}).slice(0, 2);
extra.forEach(function (r) {
lines.push('• نتيجة مرتبطة: «' + r.title + '» (' + r.sourceName + ')' +
(r.url ? ' — ' + r.url : ''));
});
} else if (web && !web.found) {
lines.push(web.message || 'بحثت في ويكيبيديا وويكيداتا ولم أجد نتيجة موثقة عن هذا الموضوع.');
}
if (hasLocal) {
if (hasWeb || web) lines.push('');
lines.push('ومن المعرفة المتاحة لديّ:');
lines.push(localReply);
}
if (!hasWeb && !hasLocal && !web)
lines.push('لا توجد لديّ معلومة موثقة جاهزة عن هذا الموضوع بعد.');
lines.push('');
if (analysis.isComparison) {
lines.push('⚖️ المقارنة');
if (analysis.sides.length === 2 && hasWeb) {
var results = web.results || [];
var covered = analysis.sides.map(function (side) {
var ns = norm(side);
return results.some(function (r) {
return norm(r.title).indexOf(ns) !== -1 || ns.indexOf(norm(r.title)) !== -1;
});
});
lines.push('• «' + analysis.sides[0] + '»: ' +
(covered[0] ? 'وردت عنه معلومة في النتائج أعلاه.' : 'لم ترد عنه نتيجة مستقلة في البحث الحالي.'));
lines.push('• «' + analysis.sides[1] + '»: ' +
(covered[1] ? 'وردت عنه معلومة في النتائج أعلاه.' : 'لم ترد عنه نتيجة مستقلة في البحث الحالي.'));
lines.push(covered[0] && covered[1]
? 'الحكم بينهما يتوقف على المعيار الذي يهمّك (الأداء، السعر، السهولة…)؛ قارن على نفس المعيار قبل الاختيار.'
: 'لأن الدليل المتاح لا يغطي الطرفين معًا، لا أستطيع إعلان فائز بصدق؛ يلزم بحث مستقل عن الطرف الناقص.');
} else if (hasLocal) {
lines.push('اعتمدت المقارنة على المعلومة المتاحة لديّ أعلاه، ويتوقف الأفضل على المعيار الذي يهمّك.');
} else {
lines.push('لا يتوفر دليل كافٍ عن طرفي المقارنة، فلا أخترع فروقًا غير موثقة.');
}
lines.push('');
}
lines.push('✅ الاستنتاج');
if (hasWeb)
lines.push('بحسب ' + web.sourceName + '، ' + firstLine(web.summary));
else if (hasLocal)
lines.push(firstLine(localReply));
else
lines.push('لا أملك إجابة موثقة عن هذا السؤال حاليًا، والأصح أن أقول ذلك بدل اختراع معلومة. جرّب صياغة أدق أو اسمًا آخر للموضوع.');
lines.push('');
lines.push('🔎 مراجعة قبل العرض');
lines.push('• المصدر: ' + (hasWeb
? 'مذكور أعلاه (' + web.sourceName + ') ويمكنك فتحه للتحقق.'
: hasLocal ? 'معرفة محلية متاحة لديّ، بلا رابط خارجي.'
: 'لا مصدر متاح، لذلك لم أقدّم معلومة على أنها حقيقة.'));
lines.push('• الحدود: ' + (hasWeb
? 'الملخص مأخوذ من مقدمة المقال فقط، والمعلومات قد تتغيّر مع الوقت.'
: 'الإجابة محدودة بما هو متاح حاليًا وقد تحتاج تحديثًا.'));
lines.push('• عدم الاختراع: لم أضف أي معلومة بلا مصدر أو أساس متاح.');
lines.push('');
lines.push('📌 الخلاصة');
if (hasWeb) lines.push(firstLine(web.summary));
else if (hasLocal) lines.push(firstLine(localReply));
else lines.push('لا إجابة موثقة بعد عن «' + (analysis.query || input) + '»؛ أعد الصياغة أو حدّد الموضوع أكثر وسأبحث مجددًا.');
return lines.join('\n');
}
return {
cleanQuery: cleanQuery,
wantsWeb: wantsWeb,
isUnknown: isUnknown,
searchWeb: searchWeb,
analyzeQuestion: analyzeQuestion,
deepCompose: deepCompose,
parseOpenLibrary: parseOpenLibrary,
parseArchive: parseArchive,
parseCrossref: parseCrossref,
isNewsQuery: isNewsQuery,
composeWebReply: composeWebReply,
parseWikinews: parseWikinews
};
});
}
{
const KB = window.AIMIO_KB;
const { planVideo } = window.AimioVideoPlan;
const Writing = window.AimioWriting;
const Tools = window.AimioTools;
const Analyze = window.AimioAnalyze;
const Spell = window.AimioSpell;
const Study = window.AimioStudy;
const Learn = window.AimioLearn;
const Apps = window.AimioApps;
const Think = window.AimioThink;
const Life = window.AimioLife;
const Business = window.AimioBusiness;
const Files = window.AimioFiles;
const LiveInfo = window.AimioLiveInfo;
const Growth = window.AimioGrowth;
const LangKids = window.AimioLangKids;
const Docs = window.AimioDocs;
const Creator = window.AimioCreator;
const Design = window.AimioDesign;
const Career = window.AimioCareer;
const DeepStudy = window.AimioDeepStudy;
const SocialHome = window.AimioSocialHome;
const SportsCar = window.AimioSportsCar;
const Brain = window.AimioBrain;
const Safety = window.AimioSafety;
const Daily = window.AimioDaily;
const Mind = window.AimioMind;
const Planner = window.AimioPlanner;
const Reason = window.AimioReason;
const Chat = window.AimioChat;
const World = window.AimioWorld;
const Science = window.AimioScience;
const MathAdv = window.AimioMath;
const Understand = window.AimioUnderstand;
const Arabic = window.AimioArabic;
const History = window.AimioHistory;
const Astronomy = window.AimioAstronomy;
const Geography = window.AimioGeography;
const Biology = window.AimioBiology;
const Human3 = window.AimioHuman3;
const Economy = window.AimioEconomy;
const Human5 = window.AimioHuman5;
const Coding = window.AimioCoding;
const Music = window.AimioMusic;
const Environment = window.AimioEnvironment;
const Agriculture = window.AimioAgriculture;
const Travel = window.AimioTravel;
const Cooking = window.AimioCooking;
const Photo = window.AimioPhoto;
const HomeFix = window.AimioHomeFix;
const Electronics = window.AimioElectronics;
const Sewing = window.AimioSewing;
const Pets = window.AimioPets;
const Fitness = window.AimioFitness;
const FirstAid = window.AimioFirstAid;
const RealEstate = window.AimioRealEstate;
const Events = window.AimioEvents;
const Cars = window.AimioCars;
const Parenting = window.AimioParenting;
const Weather = window.AimioWeather;
const Chess = window.AimioChess;
const Coffee = window.AimioCoffee;
const Fishing = window.AimioFishing;
const Camping = window.AimioCamping;
const Swimming = window.AimioSwimming;
const Running = window.AimioRunning;
const Cycling = window.AimioCycling;
const Football = window.AimioFootball;
const Tennis = window.AimioTennis;
const Basketball = window.AimioBasketball;
const Volleyball = window.AimioVolleyball;
const Handball = window.AimioHandball;
const TableTennis = window.AimioTableTennis;
const Squash = window.AimioSquash;
const Padel = window.AimioPadel;
const Badminton = window.AimioBadminton;
const Golf = window.AimioGolf;
const Bowling = window.AimioBowling;
const Boxing = window.AimioBoxing;
const MartialArts = window.AimioMartialArts;
const Weightlifting = window.AimioWeightlifting;
const Yoga = window.AimioYoga;
const Billiards = window.AimioBilliards;
const Darts = window.AimioDarts;
const Archery = window.AimioArchery;
const Skating = window.AimioSkating;
const Climbing = window.AimioClimbing;
const Equestrian = window.AimioEquestrian;
const Sailing = window.AimioSailing;
const Drone = window.AimioDrone;
const Trains = window.AimioTrains;
const Skincare = window.AimioSkincare;
const Haircare = window.AimioHaircare;
const Perfume = window.AimioPerfume;
const Drawing = window.AimioDrawing;
const Calligraphy = window.AimioCalligraphy;
const Cinema = window.AimioCinema;
const Books = window.AimioBooks;
const Poetry = window.AimioPoetry;
const Puzzles = window.AimioPuzzles;
const Sudoku = window.AimioSudoku;
const Tea = window.AimioTea;
const Beekeeping = window.AimioBeekeeping;
const Poultry = window.AimioPoultry;
const Aquarium = window.AimioAquarium;
const PhoneRepair = window.AimioPhoneRepair;
const Drinks = window.AimioDrinks;
const ImageStudio = window.AimioImageStudio;
const VideoStudio = window.AimioVideoStudio;
const Cricket = window.AimioCricket;
const Rugby = window.AimioRugby;
const Icehockey = window.AimioIcehockey;
const Fieldhockey = window.AimioFieldhockey;
const Gymnastics = window.AimioGymnastics;
const Wrestling = window.AimioWrestling;
const Judo = window.AimioJudo;
const Taekwondo = window.AimioTaekwondo;
const Diving = window.AimioDiving;
const Rowing = window.AimioRowing;
const Athletics = window.AimioAthletics;
const Triathlon = window.AimioTriathlon;
const Baseball = window.AimioBaseball;
const Americanfootball = window.AimioAmericanfootball;
const Lacrosse = window.AimioLacrosse;
const Domino = window.AimioDomino;
const Backgammon = window.AimioBackgammon;
const Cards = window.AimioCards;
const Crossword = window.AimioCrossword;
const Rubik = window.AimioRubik;
const Cleaning = window.AimioCleaning;
const Organizing = window.AimioOrganizing;
const Decor = window.AimioDecor;
const Plumbing = window.AimioPlumbing;
const Homeelectric = window.AimioHomeelectric;
const Carpentry = window.AimioCarpentry;
const Welding = window.AimioWelding;
const Aircon = window.AimioAircon;
const Homeappliances = window.AimioHomeappliances;
const Laundry = window.AimioLaundry;
const Storage = window.AimioStorage;
const Moving = window.AimioMoving;
const Homesecurity = window.AimioHomesecurity;
const Lighting = window.AimioLighting;
const Curtains = window.AimioCurtains;
const Carpets = window.AimioCarpets;
const Kitchendesign = window.AimioKitchendesign;
const Bathroom = window.AimioBathroom;
const Balcony = window.AimioBalcony;
const Insulation = window.AimioInsulation;
const Desserts = window.AimioDesserts;
const Baking = window.AimioBaking;
const Spices = window.AimioSpices;
const Foodpreservation = window.AimioFoodpreservation;
const Healthycooking = window.AimioHealthycooking;
const Kidsrecipes = window.AimioKidsrecipes;
const Grilling = window.AimioGrilling;
const Seafood = window.AimioSeafood;
const Meat = window.AimioMeat;
const Produce = window.AimioProduce;
const Dairy = window.AimioDairy;
const Eggs = window.AimioEggs;
const Ricepasta = window.AimioRicepasta;
const Soups = window.AimioSoups;
const Salads = window.AimioSalads;
const Sauces = window.AimioSauces;
const Pizza = window.AimioPizza;
const Burgers = window.AimioBurgers;
const Icecream = window.AimioIcecream;
const Chocolate = window.AimioChocolate;
const Dental = window.AimioDental;
const Eyes = window.AimioEyes;
const Sleep = window.AimioSleep;
const Nutrition = window.AimioNutrition;
const Vitamins = window.AimioVitamins;
const Bloodpressure = window.AimioBloodpressure;
const Diabetes = window.AimioDiabetes;
const Mentalhealth = window.AimioMentalhealth;
const Pregnancy = window.AimioPregnancy;
const Seniors = window.AimioSeniors;
const Vaccines = window.AimioVaccines;
const Allergy = window.AimioAllergy;
const Backpain = window.AimioBackpain;
const Headache = window.AimioHeadache;
const Digestion = window.AimioDigestion;
const Heart = window.AimioHeart;
const Asthma = window.AimioAsthma;
const Bones = window.AimioBones;
const Quitsmoking = window.AimioQuitsmoking;
const Hydration = window.AimioHydration;
const Physics = window.AimioPhysics;
const Chemistry = window.AimioChemistry;
const Translation = window.AimioTranslation;
const Journalism = window.AimioJournalism;
const Marketing = window.AimioMarketing;
const Sales = window.AimioSales;
const Accounting = window.AimioAccounting;
const Projectmgmt = window.AimioProjectmgmt;
const Hr = window.AimioHr;
const Customerservice = window.AimioCustomerservice;
const Logistics = window.AimioLogistics;
const Insurance = window.AimioInsurance;
const Banking = window.AimioBanking;
const Investing = window.AimioInvesting;
const Ecommerce = window.AimioEcommerce;
const Advertising = window.AimioAdvertising;
const Branding = window.AimioBranding;
const Pricing = window.AimioPricing;
const Inventory = window.AimioInventory;
const Freelance = window.AimioFreelance;
const Ai = window.AimioAi;
const Robotics = window.AimioRobotics;
const Networks = window.AimioNetworks;
const Cybersecurity = window.AimioCybersecurity;
const Dataanalysis = window.AimioDataanalysis;
const Videoediting = window.AimioVideoediting;
const Audio = window.AimioAudio;
const Printing3d = window.AimioPrinting3d;
const Solar = window.AimioSolar;
const Motorcycles = window.AimioMotorcycles;
const Aviation = window.AimioAviation;
const Satellites = window.AimioSatellites;
const Mobileapps = window.AimioMobileapps;
const Videogames = window.AimioVideogames;
const Vr = window.AimioVr;
const Blockchain = window.AimioBlockchain;
const Cloud = window.AimioCloud;
const Iot = window.AimioIot;
const Batteries = window.AimioBatteries;
const Cats = window.AimioCats;
const Dogs = window.AimioDogs;
const Forests = window.AimioForests;
const Flowers = window.AimioFlowers;
const Oceans = window.AimioOceans;
const Mountains = window.AimioMountains;
const Desert = window.AimioDesert;
const Rivers = window.AimioRivers;
const Volcanoes = window.AimioVolcanoes;
const Recycling = window.AimioRecycling;
const Wildlife = window.AimioWildlife;
const Insects = window.AimioInsects;
const Reptiles = window.AimioReptiles;
const Wildbirds = window.AimioWildbirds;
const Whales = window.AimioWhales;
const Camels = window.AimioCamels;
const Sheepgoats = window.AimioSheepgoats;
const Cattle = window.AimioCattle;
const Rabbits = window.AimioRabbits;
const Pigeons = window.AimioPigeons;
const Singing = window.AimioSinging;
const Oud = window.AimioOud;
const Piano = window.AimioPiano;
const Violin = window.AimioViolin;
const Guitar = window.AimioGuitar;
const Drums = window.AimioDrums;
const Dance = window.AimioDance;
const Embroidery = window.AimioEmbroidery;
const Crochet = window.AimioCrochet;
const Pottery = window.AimioPottery;
const Stainedglass = window.AimioStainedglass;
const Jewelry = window.AimioJewelry;
const Fashion = window.AimioFashion;
const Makeup = window.AimioMakeup;
const Sculpture = window.AimioSculpture;
const Watercolor = window.AimioWatercolor;
const Islamicornament = window.AimioIslamicornament;
const Architecture = window.AimioArchitecture;
const Museums = window.AimioMuseums;
const Folklore = window.AimioFolklore;
const Proverbs = window.AimioProverbs;
const Wisdom = window.AimioWisdom;
const Capitals = window.AimioCapitals;
const Currencies = window.AimioCurrencies;
const Flags = window.AimioFlags;
const Inventions = window.AimioInventions;
const Scientists = window.AimioScientists;
const Generalknowledge = window.AimioGeneralknowledge;
const Hotels = window.AimioHotels;
const Maps = window.AimioMaps;
const Parks = window.AimioParks;
const Beaches = window.AimioBeaches;
const Roadtrips = window.AimioRoadtrips;
const Marriage = window.AimioMarriage;
const Gifts = window.AimioGifts;
const Etiquette = window.AimioEtiquette;
const Relationships = window.AimioRelationships;
const Friendship = window.AimioFriendship;
const Neighbors = window.AimioNeighbors;
const Volunteering = window.AimioVolunteering;
const Bodylanguage = window.AimioBodylanguage;
const Kidsletters = window.AimioKidsletters;
const Kidsnumbers = window.AimioKidsnumbers;
const Kidsstories = window.AimioKidsstories;
const Educationalgames = window.AimioEducationalgames;
const Kidsscience = window.AimioKidsscience;
const Calendar = window.AimioCalendar;
const Units = window.AimioUnits;
const Colors = window.AimioColors;
const Emoji = window.AimioEmoji;
const Keyboard = window.AimioKeyboard;
const Memoryskills = window.AimioMemoryskills;
const Timemgmt = window.AimioTimemgmt;
const Habits = window.AimioHabits;
const Speedreading = window.AimioSpeedreading;
const Publicspeaking = window.AimioPublicspeaking;
const Negotiation = window.AimioNegotiation;
const Problemsolving = window.AimioProblemsolving;
const Criticalthinking = window.AimioCriticalthinking;
const Yoyo = window.AimioYoyo;
const Karate = window.AimioKarate;
const Kungfu = window.AimioKungfu;
const Aikido = window.AimioAikido;
const Fencing = window.AimioFencing;
const Sportshooting = window.AimioSportshooting;
const Skydiving = window.AimioSkydiving;
const Surfing = window.AimioSurfing;
const Waterskiing = window.AimioWaterskiing;
const Beachvolleyball = window.AimioBeachvolleyball;
const Motorracing = window.AimioMotorracing;
const Rallyracing = window.AimioRallyracing;
const Karting = window.AimioKarting;
const Muaythai = window.AimioMuaythai;
const Snowboarding = window.AimioSnowboarding;
const Alpineskiing = window.AimioAlpineskiing;
const Figureskating = window.AimioFigureskating;
const Curling = window.AimioCurling;
const Mobagames = window.AimioMobagames;
const Biathlon = window.AimioBiathlon;
const Waterpolo = window.AimioWaterpolo;
const Kitesurfing = window.AimioKitesurfing;
const Windsurfing = window.AimioWindsurfing;
const Kayaking = window.AimioKayaking;
const Rafting = window.AimioRafting;
const Paragliding = window.AimioParagliding;
const Bungeejumping = window.AimioBungeejumping;
const Parkour = window.AimioParkour;
const Skateboarding = window.AimioSkateboarding;
const Mountainbiking = window.AimioMountainbiking;
const Orienteering = window.AimioOrienteering;
const Modernpentathlon = window.AimioModernpentathlon;
const Kabaddi = window.AimioKabaddi;
const Futsal = window.AimioFutsal;
const Gogame = window.AimioGogame;
const Mahjong = window.AimioMahjong;
const Scrabble = window.AimioScrabble;
const Checkers = window.AimioCheckers;
const Mancala = window.AimioMancala;
const Carrom = window.AimioCarrom;
const Pickleball = window.AimioPickleball;
const Netball = window.AimioNetball;
const Dodgeball = window.AimioDodgeball;
const Ultimatefrisbee = window.AimioUltimatefrisbee;
const Bridgegame = window.AimioBridgegame;
const Teqball = window.AimioTeqball;
const Sumo = window.AimioSumo;
const Capoeira = window.AimioCapoeira;
const Kickboxing = window.AimioKickboxing;
const Brazilianjiujitsu = window.AimioBrazilianjiujitsu;
const Droneracing = window.AimioDroneracing;
const Civilengineer = window.AimioCivilengineer;
const Lawyer = window.AimioLawyer;
const Judgeawareness = window.AimioJudgeawareness;
const Pharmacist = window.AimioPharmacist;
const Nurse = window.AimioNurse;
const Veterinarian = window.AimioVeterinarian;
const Teacher = window.AimioTeacher;
const Professor = window.AimioProfessor;
const Filmdirector = window.AimioFilmdirector;
const Actor = window.AimioActor;
const Screenwriter = window.AimioScreenwriter;
const Automechanic = window.AimioAutomechanic;
const Tailor = window.AimioTailor;
const Barber = window.AimioBarber;
const Chef = window.AimioChef;
const Waiter = window.AimioWaiter;
const Taxidriver = window.AimioTaxidriver;
const Pilot = window.AimioPilot;
const Flightattendant = window.AimioFlightattendant;
const Sailor = window.AimioSailor;
const Farmer = window.AimioFarmer;
const Fisherman = window.AimioFisherman;
const Librarian = window.AimioLibrarian;
const Archivist = window.AimioArchivist;
const Tourguide = window.AimioTourguide;
const Sportscoach = window.AimioSportscoach;
const Referee = window.AimioReferee;
const Policeofficer = window.AimioPoliceofficer;
const Firefighter = window.AimioFirefighter;
const Paramedic = window.AimioParamedic;
const Softwareengineer = window.AimioSoftwareengineer;
const Graphicdesigner = window.AimioGraphicdesigner;
const Productmanager = window.AimioProductmanager;
const Entrepreneur = window.AimioEntrepreneur;
const Goldsmith = window.AimioGoldsmith;
const Cobbler = window.AimioCobbler;
const Upholsterer = window.AimioUpholsterer;
const Housepainter = window.AimioHousepainter;
const Constructionworker = window.AimioConstructionworker;
const Roadengineer = window.AimioRoadengineer;
const Electricalengineer = window.AimioElectricalengineer;
const Mechanicalengineer = window.AimioMechanicalengineer;
const Geologist = window.AimioGeologist;
const Archaeologist = window.AimioArchaeologist;
const Historian = window.AimioHistorian;
const Philosopher = window.AimioPhilosopher;
const Glasscraftsman = window.AimioGlasscraftsman;
const Industrialelectrician = window.AimioIndustrialelectrician;
const Surveyor = window.AimioSurveyor;
const Butcher = window.AimioButcher;
const Lion = window.AimioLion;
const Tiger = window.AimioTiger;
const Cheetah = window.AimioCheetah;
const Elephant = window.AimioElephant;
const Giraffe = window.AimioGiraffe;
const Zebra = window.AimioZebra;
const Hippo = window.AimioHippo;
const Rhino = window.AimioRhino;
const Gorilla = window.AimioGorilla;
const Chimpanzee = window.AimioChimpanzee;
const Kangaroo = window.AimioKangaroo;
const Koala = window.AimioKoala;
const Panda = window.AimioPanda;
const Polarbear = window.AimioPolarbear;
const Wolf = window.AimioWolf;
const Fox = window.AimioFox;
const Squirrel = window.AimioSquirrel;
const Hedgehog = window.AimioHedgehog;
const Bat = window.AimioBat;
const Owl = window.AimioOwl;
const Eagle = window.AimioEagle;
const Falcon = window.AimioFalcon;
const Penguin = window.AimioPenguin;
const Ostrich = window.AimioOstrich;
const Peacock = window.AimioPeacock;
const Parrot = window.AimioParrot;
const Duck = window.AimioDuck;
const Goose = window.AimioGoose;
const Turkey = window.AimioTurkey;
const Donkey = window.AimioDonkey;
const Mule = window.AimioMule;
const Gazelle = window.AimioGazelle;
const Ibex = window.AimioIbex;
const Llama = window.AimioLlama;
const Alpaca = window.AimioAlpaca;
const Reindeer = window.AimioReindeer;
const Moose = window.AimioMoose;
const Beaver = window.AimioBeaver;
const Otter = window.AimioOtter;
const Seaturtle = window.AimioSeaturtle;
const Crocodile = window.AimioCrocodile;
const Frog = window.AimioFrog;
const Octopus = window.AimioOctopus;
const Squid = window.AimioSquid;
const Jellyfish = window.AimioJellyfish;
const Starfish = window.AimioStarfish;
const Seahorse = window.AimioSeahorse;
const Shark = window.AimioShark;
const Dolphin = window.AimioDolphin;
const Monkey = window.AimioMonkey;
const Wheat = window.AimioWheat;
const Corn = window.AimioCorn;
const Cotton = window.AimioCotton;
const Sugarcane = window.AimioSugarcane;
const Sugarbeet = window.AimioSugarbeet;
const Potato = window.AimioPotato;
const Tomato = window.AimioTomato;
const Cucumber = window.AimioCucumber;
const Eggplant = window.AimioEggplant;
const Pepper = window.AimioPepper;
const Onion = window.AimioOnion;
const Garlic = window.AimioGarlic;
const Carrot = window.AimioCarrot;
const Lettuce = window.AimioLettuce;
const Spinach = window.AimioSpinach;
const Broccoli = window.AimioBroccoli;
const Cauliflower = window.AimioCauliflower;
const Zucchini = window.AimioZucchini;
const Okra = window.AimioOkra;
const Molokhia = window.AimioMolokhia;
const Lentil = window.AimioLentil;
const Chickpea = window.AimioChickpea;
const Fava = window.AimioFava;
const Beans = window.AimioBeans;
const Peas = window.AimioPeas;
const Apple = window.AimioApple;
const Banana = window.AimioBanana;
const Orange = window.AimioOrange;
const Lemon = window.AimioLemon;
const Grape = window.AimioGrape;
const Mango = window.AimioMango;
const Strawberry = window.AimioStrawberry;
const Watermelon = window.AimioWatermelon;
const Cantaloupe = window.AimioCantaloupe;
const Peach = window.AimioPeach;
const Apricot = window.AimioApricot;
const Fig = window.AimioFig;
const Pomegranate = window.AimioPomegranate;
const Olive = window.AimioOlive;
const Datepalm = window.AimioDatepalm;
const Coconut = window.AimioCoconut;
const Pineapple = window.AimioPineapple;
const Kiwi = window.AimioKiwi;
const Avocado = window.AimioAvocado;
const Egyptiancuisine = window.AimioEgyptiancuisine;
const Levantinecuisine = window.AimioLevantinecuisine;
const Moroccancuisine = window.AimioMoroccancuisine;
const Italiancuisine = window.AimioItaliancuisine;
const Japanesecuisine = window.AimioJapanesecuisine;
const Indiancuisine = window.AimioIndiancuisine;
const Egypt = window.AimioEgypt;
const Saudi = window.AimioSaudi;
const Uae = window.AimioUae;
const Qatar = window.AimioQatar;
const Kuwait = window.AimioKuwait;
const Oman = window.AimioOman;
const Jordan = window.AimioJordan;
const Lebanon = window.AimioLebanon;
const Syria = window.AimioSyria;
const Iraq = window.AimioIraq;
const Yemen = window.AimioYemen;
const Palestine = window.AimioPalestine;
const Morocco = window.AimioMorocco;
const Algeria = window.AimioAlgeria;
const Tunisia = window.AimioTunisia;
const Libya = window.AimioLibya;
const Sudan = window.AimioSudan;
const Turkeycountry = window.AimioTurkeycountry;
const Iran = window.AimioIran;
const Pakistan = window.AimioPakistan;
const India = window.AimioIndia;
const China = window.AimioChina;
const Japan = window.AimioJapan;
const Southkorea = window.AimioSouthkorea;
const Indonesia = window.AimioIndonesia;
const Malaysia = window.AimioMalaysia;
const Thailand = window.AimioThailand;
const Vietnam = window.AimioVietnam;
const Philippines = window.AimioPhilippines;
const Australia = window.AimioAustralia;
const Newzealand = window.AimioNewzealand;
const Usa = window.AimioUsa;
const Canada = window.AimioCanada;
const Mexico = window.AimioMexico;
const Brazil = window.AimioBrazil;
const Argentina = window.AimioArgentina;
const Chile = window.AimioChile;
const Peru = window.AimioPeru;
const Uk = window.AimioUk;
const France = window.AimioFrance;
const Germany = window.AimioGermany;
const Italy = window.AimioItaly;
const Spain = window.AimioSpain;
const Portugal = window.AimioPortugal;
const Netherlands = window.AimioNetherlands;
const Sweden = window.AimioSweden;
const Norway = window.AimioNorway;
const Greece = window.AimioGreece;
const Russia = window.AimioRussia;
const Southafrica = window.AimioSouthafrica;
const English = window.AimioEnglish;
const French = window.AimioFrench;
const German = window.AimioGerman;
const Spanish = window.AimioSpanish;
const Italian = window.AimioItalian;
const Portuguese = window.AimioPortuguese;
const Russian = window.AimioRussian;
const Mandarin = window.AimioMandarin;
const Japanese = window.AimioJapanese;
const Korean = window.AimioKorean;
const Hindi = window.AimioHindi;
const Urdu = window.AimioUrdu;
const Persian = window.AimioPersian;
const Turkish = window.AimioTurkish;
const Hebrew = window.AimioHebrew;
const Greek = window.AimioGreek;
const Latin = window.AimioLatin;
const Swahili = window.AimioSwahili;
const Amazigh = window.AimioAmazigh;
const Kurdish = window.AimioKurdish;
const Egyptiandialect = window.AimioEgyptiandialect;
const Levantinedialect = window.AimioLevantinedialect;
const Gulfdialect = window.AimioGulfdialect;
const Moroccandialect = window.AimioMoroccandialect;
const Fusha = window.AimioFusha;
const Nahw = window.AimioNahw;
const Sarf = window.AimioSarf;
const Balagha = window.AimioBalagha;
const Arud = window.AimioArud;
const Imla = window.AimioImla;
const Punctuation = window.AimioPunctuation;
const Arabicalphabet = window.AimioArabicalphabet;
const Hanzi = window.AimioHanzi;
const Kanji = window.AimioKanji;
const Hiragana = window.AimioHiragana;
const Katakana = window.AimioKatakana;
const Hangul = window.AimioHangul;
const Cyrillic = window.AimioCyrillic;
const Signlanguage = window.AimioSignlanguage;
const Braille = window.AimioBraille;
const Morse = window.AimioMorse;
const Phonetics = window.AimioPhonetics;
const Semantics = window.AimioSemantics;
const Lexicography = window.AimioLexicography;
const Etymology = window.AimioEtymology;
const Bilingualism = window.AimioBilingualism;
const Travelconversation = window.AimioTravelconversation;
const Medicalenglish = window.AimioMedicalenglish;
const Legalterms = window.AimioLegalterms;
const Creativewriting = window.AimioCreativewriting;
const Algebra = window.AimioAlgebra;
const Geometry = window.AimioGeometry;
const Trigonometry = window.AimioTrigonometry;
const Statistics = window.AimioStatistics;
const Probability = window.AimioProbability;
const Mathlogic = window.AimioMathlogic;
const Numbertheory = window.AimioNumbertheory;
const Calculus = window.AimioCalculus;
const Thermodynamics = window.AimioThermodynamics;
const Optics = window.AimioOptics;
const Acoustics = window.AimioAcoustics;
const Electromagnetism = window.AimioElectromagnetism;
const Relativity = window.AimioRelativity;
const Quantum = window.AimioQuantum;
const Atom = window.AimioAtom;
const Molecules = window.AimioMolecules;
const Organicchemistry = window.AimioOrganicchemistry;
const Analyticalchemistry = window.AimioAnalyticalchemistry;
const Periodictable = window.AimioPeriodictable;
const Acidsbases = window.AimioAcidsbases;
const Biochemistry = window.AimioBiochemistry;
const Cell = window.AimioCell;
const Genetics = window.AimioGenetics;
const Evolution = window.AimioEvolution;
const Anatomy = window.AimioAnatomy;
const Physiology = window.AimioPhysiology;
const Microbiology = window.AimioMicrobiology;
const Viruses = window.AimioViruses;
const Immunity = window.AimioImmunity;
const Botany = window.AimioBotany;
const Geology = window.AimioGeology;
const Minerals = window.AimioMinerals;
const Rocks = window.AimioRocks;
const Soil = window.AimioSoil;
const Climate = window.AimioClimate;
const Planets = window.AimioPlanets;
const Stars = window.AimioStars;
const Galaxies = window.AimioGalaxies;
const Blackholes = window.AimioBlackholes;
const Moon = window.AimioMoon;
const Sun = window.AimioSun;
const Eclipses = window.AimioEclipses;
const Gravity = window.AimioGravity;
const Energy = window.AimioEnergy;
const Motion = window.AimioMotion;
const Electricity = window.AimioElectricity;
const Magnetism = window.AimioMagnetism;
const Light = window.AimioLight;
const Sound = window.AimioSound;
const Heat = window.AimioHeat;
const Smartphones = window.AimioSmartphones;
const Laptops = window.AimioLaptops;
const Tablets = window.AimioTablets;
const Smartwatches = window.AimioSmartwatches;
const Headphones = window.AimioHeadphones;
const Digitalcameras = window.AimioDigitalcameras;
const Printers = window.AimioPrinters;
const Scanners = window.AimioScanners;
const Monitors = window.AimioMonitors;
const Computermouse = window.AimioComputermouse;
const Usbstorage = window.AimioUsbstorage;
const Harddrives = window.AimioHarddrives;
const Ram = window.AimioRam;
const Processors = window.AimioProcessors;
const Graphicscards = window.AimioGraphicscards;
const Motherboards = window.AimioMotherboards;
const Operatingsystems = window.AimioOperatingsystems;
const Windowsos = window.AimioWindowsos;
const Linuxos = window.AimioLinuxos;
const Androidos = window.AimioAndroidos;
const Ios = window.AimioIos;
const Webbrowsers = window.AimioWebbrowsers;
const Email = window.AimioEmail;
const Searchengines = window.AimioSearchengines;
const Digitalmaps = window.AimioDigitalmaps;
const Epayment = window.AimioEpayment;
const Digitalwallets = window.AimioDigitalwallets;
const Passwords = window.AimioPasswords;
const Backup = window.AimioBackup;
const Videomeetings = window.AimioVideomeetings;
const Livestreaming = window.AimioLivestreaming;
const Techpodcast = window.AimioTechpodcast;
const Photoediting = window.AimioPhotoediting;
const Modeling3d = window.AimioModeling3d;
const Augmentedreality = window.AimioAugmentedreality;
const Colorprinting = window.AimioColorprinting;
const Smartcities = window.AimioSmartcities;
const Selfdrivingcars = window.AimioSelfdrivingcars;
const Homerobots = window.AimioHomerobots;
const Generativeai = window.AimioGenerativeai;
const Machinelearning = window.AimioMachinelearning;
const Naturallanguage = window.AimioNaturallanguage;
const Computervision = window.AimioComputervision;
const Bigdata = window.AimioBigdata;
const Quantumcomputing = window.AimioQuantumcomputing;
const Smarttvs = window.AimioSmarttvs;
const Smartspeakers = window.AimioSmartspeakers;
const Chargerscables = window.AimioChargerscables;
const Officesoftware = window.AimioOfficesoftware;
const Fileconversion = window.AimioFileconversion;
const Fridge = window.AimioFridge;
const Washingmachine = window.AimioWashingmachine;
const Clothesdryer = window.AimioClothesdryer;
const Oven = window.AimioOven;
const Microwave = window.AimioMicrowave;
const Blender = window.AimioBlender;
const Juicer = window.AimioJuicer;
const Vacuumcleaner = window.AimioVacuumcleaner;
const Clothesiron = window.AimioClothesiron;
const Waterheater = window.AimioWaterheater;
const Fan = window.AimioFan;
const Heater = window.AimioHeater;
const Lamp = window.AimioLamp;
const Woodenfurniture = window.AimioWoodenfurniture;
const Sofa = window.AimioSofa;
const Bedsmattresses = window.AimioBedsmattresses;
const Wardrobes = window.AimioWardrobes;
const Doors = window.AimioDoors;
const Windows = window.AimioWindows;
const Locks = window.AimioLocks;
const Keys = window.AimioKeys;
const Screwsbolts = window.AimioScrewsbolts;
const Screwdriver = window.AimioScrewdriver;
const Drill = window.AimioDrill;
const Saw = window.AimioSaw;
const Hammer = window.AimioHammer;
const Wrench = window.AimioWrench;
const Tapemeasure = window.AimioTapemeasure;
const Scale = window.AimioScale;
const Wallclock = window.AimioWallclock;
const Mirror = window.AimioMirror;
const Homeglass = window.AimioHomeglass;
const Wallpaper = window.AimioWallpaper;
const Flooring = window.AimioFlooring;
const Ceramic = window.AimioCeramic;
const Marble = window.AimioMarble;
const Kitchentools = window.AimioKitchentools;
const Kitchenknives = window.AimioKitchenknives;
const Cookware = window.AimioCookware;
const Plates = window.AimioPlates;
const Cups = window.AimioCups;
const Homegarden = window.AimioHomegarden;
const Gardentools = window.AimioGardentools;
const Homeirrigation = window.AimioHomeirrigation;
const Homepool = window.AimioHomepool;
const Elevator = window.AimioElevator;
const Stairs = window.AimioStairs;
const Rooftops = window.AimioRooftops;
const Electrickettle = window.AimioElectrickettle;
const Toaster = window.AimioToaster;
const Qanun = window.AimioQanun;
const Nay = window.AimioNay;
const Cello = window.AimioCello;
const Doublebass = window.AimioDoublebass;
const Harp = window.AimioHarp;
const Flute = window.AimioFlute;
const Clarinet = window.AimioClarinet;
const Saxophone = window.AimioSaxophone;
const Trumpet = window.AimioTrumpet;
const Accordion = window.AimioAccordion;
const Organ = window.AimioOrgan;
const Mizmar = window.AimioMizmar;
const Riq = window.AimioRiq;
const Daf = window.AimioDaf;
const Tabla = window.AimioTabla;
const Mazhar = window.AimioMazhar;
const Oilpainting = window.AimioOilpainting;
const Charcoal = window.AimioCharcoal;
const Pastel = window.AimioPastel;
const Digitalart = window.AimioDigitalart;
const Animedrawing = window.AimioAnimedrawing;
const Manga = window.AimioManga;
const Caricature = window.AimioCaricature;
const Kuficalligraphy = window.AimioKuficalligraphy;
const Diwanicalligraphy = window.AimioDiwanicalligraphy;
const Mosaic = window.AimioMosaic;
const Woodornament = window.AimioWoodornament;
const Woodcarving = window.AimioWoodcarving;
const Origami = window.AimioOrigami;
const Papercutting = window.AimioPapercutting;
const Candlemaking = window.AimioCandlemaking;
const Soapmaking = window.AimioSoapmaking;
const Weaving = window.AimioWeaving;
const Fabricdyeing = window.AimioFabricdyeing;
const Fabricprinting = window.AimioFabricprinting;
const Theatre = window.AimioTheatre;
const Acting = window.AimioActing;
const Theatredirecting = window.AimioTheatredirecting;
const Cinematography = window.AimioCinematography;
const Storywriting = window.AimioStorywriting;
const Novelwriting = window.AimioNovelwriting;
const Colloquialpoetry = window.AimioColloquialpoetry;
const Rababa = window.AimioRababa;
const Buzuq = window.AimioBuzuq;
const Arghul = window.AimioArghul;
const Trombone = window.AimioTrombone;
const Bassoon = window.AimioBassoon;
const Leatherwork = window.AimioLeatherwork;
const Collage = window.AimioCollage;
const Puppetry = window.AimioPuppetry;
const Skinawareness = window.AimioSkinawareness;
const Nailsawareness = window.AimioNailsawareness;
const Earawareness = window.AimioEarawareness;
const Noseawareness = window.AimioNoseawareness;
const Throatawareness = window.AimioThroatawareness;
const Lungawareness = window.AimioLungawareness;
const Liverawareness = window.AimioLiverawareness;
const Kidneyawareness = window.AimioKidneyawareness;
const Bowelawareness = window.AimioBowelawareness;
const Muscleawareness = window.AimioMuscleawareness;
const Nerveawareness = window.AimioNerveawareness;
const Brainawareness = window.AimioBrainawareness;
const Stressawareness = window.AimioStressawareness;
const Anxietyawareness = window.AimioAnxietyawareness;
const Depressionawareness = window.AimioDepressionawareness;
const Addictionawareness = window.AimioAddictionawareness;
const Obesityawareness = window.AimioObesityawareness;
const Underweightawareness = window.AimioUnderweightawareness;
const Cardiofitness = window.AimioCardiofitness;
const Stretchingawareness = window.AimioStretchingawareness;
const Postureawareness = window.AimioPostureawareness;
const Neckpainawareness = window.AimioNeckpainawareness;
const Shoulderpainawareness = window.AimioShoulderpainawareness;
const Kneepainawareness = window.AimioKneepainawareness;
const Sportsinjuryawareness = window.AimioSportsinjuryawareness;
const Burnawareness = window.AimioBurnawareness;
const Woundawareness = window.AimioWoundawareness;
const Fractureawareness = window.AimioFractureawareness;
const Biteawareness = window.AimioBiteawareness;
const Foodpoisoningawareness = window.AimioFoodpoisoningawareness;
const Feverawareness = window.AimioFeverawareness;
const Coughawareness = window.AimioCoughawareness;
const Coldawareness = window.AimioColdawareness;
const Fluawareness = window.AimioFluawareness;
const Covidawareness = window.AimioCovidawareness;
const Eyepressureawareness = window.AimioEyepressureawareness;
const Hearingawareness = window.AimioHearingawareness;
const Gumawareness = window.AimioGumawareness;
const Mouthawareness = window.AimioMouthawareness;
const Thyroidawareness = window.AimioThyroidawareness;
const Hormoneawareness = window.AimioHormoneawareness;
const Menstrualawareness = window.AimioMenstrualawareness;
const Childgrowthawareness = window.AimioChildgrowthawareness;
const Immuneawareness = window.AimioImmuneawareness;
const Urinaryawareness = window.AimioUrinaryawareness;
const Footawareness = window.AimioFootawareness;
const Balanceawareness = window.AimioBalanceawareness;
const Anemiaawareness = window.AimioAnemiaawareness;
const Cholesterolawareness = window.AimioCholesterolawareness;
const Breathingrelaxation = window.AimioBreathingrelaxation;
const Civillaw = window.AimioCivillaw;
const Criminallaw = window.AimioCriminallaw;
const Laborlaw = window.AimioLaborlaw;
const Contracts = window.AimioContracts;
const Companies = window.AimioCompanies;
const Taxes = window.AimioTaxes;
const Customs = window.AimioCustoms;
const Intellectualproperty = window.AimioIntellectualproperty;
const Patents = window.AimioPatents;
const Copyright = window.AimioCopyright;
const Arbitration = window.AimioArbitration;
const Mediation = window.AimioMediation;
const Courts = window.AimioCourts;
const Financialmgmt = window.AimioFinancialmgmt;
const Personalbudget = window.AimioPersonalbudget;
const Saving = window.AimioSaving;
const Loans = window.AimioLoans;
const Creditcards = window.AimioCreditcards;
const Mortgage = window.AimioMortgage;
const Bonds = window.AimioBonds;
const Investmentfunds = window.AimioInvestmentfunds;
const Entrepreneurship = window.AimioEntrepreneurship;
const Businessplan = window.AimioBusinessplan;
const Feasibility = window.AimioFeasibility;
const Riskmgmt = window.AimioRiskmgmt;
const Qualitymgmt = window.AimioQualitymgmt;
const Productivity = window.AimioProductivity;
const Procurement = window.AimioProcurement;
const Publicrelations = window.AimioPublicrelations;
const Aftersales = window.AimioAftersales;
const Marketanalysis = window.AimioMarketanalysis;
const Competition = window.AimioCompetition;
const Contentmarketing = window.AimioContentmarketing;
const Emailmarketing = window.AimioEmailmarketing;
const Teammgmt = window.AimioTeammgmt;
const Leadership = window.AimioLeadership;
const Workmeetings = window.AimioWorkmeetings;
const Resume = window.AimioResume;
const Remotework = window.AimioRemotework;
const Officemgmt = window.AimioOfficemgmt;
const Consumerprotection = window.AimioConsumerprotection;
const Franchising = window.AimioFranchising;
const Crisismgmt = window.AimioCrisismgmt;
const Changemgmt = window.AimioChangemgmt;
const Performancemgmt = window.AimioPerformancemgmt;
const Trainingdev = window.AimioTrainingdev;
const Workplacesafety = window.AimioWorkplacesafety;
const Businessethics = window.AimioBusinessethics;
const Corporategovernance = window.AimioCorporategovernance;
const Strategicplanning = window.AimioStrategicplanning;
const Mathprimary = window.AimioMathprimary;
const Mathprep = window.AimioMathprep;
const Mathsecondary = window.AimioMathsecondary;
const Scienceprimary = window.AimioScienceprimary;
const Scienceprep = window.AimioScienceprep;
const Arabicprimary = window.AimioArabicprimary;
const Arabicprep = window.AimioArabicprep;
const Arabicsecondary = window.AimioArabicsecondary;
const Schoolenglish = window.AimioSchoolenglish;
const Englishgrammar = window.AimioEnglishgrammar;
const Schoolfrench = window.AimioSchoolfrench;
const Socialstudies = window.AimioSocialstudies;
const Religiouseducation = window.AimioReligiouseducation;
const Philosophy = window.AimioPhilosophy;
const Psychology = window.AimioPsychology;
const Sociology = window.AimioSociology;
const Historyegypt = window.AimioHistoryegypt;
const Islamichistory = window.AimioIslamichistory;
const Pharaoniccivilization = window.AimioPharaoniccivilization;
const Egyptianantiquities = window.AimioEgyptianantiquities;
const Effectivestudy = window.AimioEffectivestudy;
const Examreview = window.AimioExamreview;
const Exercisessolving = window.AimioExercisessolving;
const Schoolessay = window.AimioSchoolessay;
const Schoolresearch = window.AimioSchoolresearch;
const Schoolpresentation = window.AimioSchoolpresentation;
const Selflearning = window.AimioSelflearning;
const Elearning = window.AimioElearning;
const Tutoringorganization = window.AimioTutoringorganization;
const Homeworkmanagement = window.AimioHomeworkmanagement;
const Focusattention = window.AimioFocusattention;
const Mindmaps = window.AimioMindmaps;
const Lessonsummary = window.AimioLessonsummary;
const Flashcards = window.AimioFlashcards;
const Selftests = window.AimioSelftests;
const Journaling = window.AimioJournaling;
const Notetaking = window.AimioNotetaking;
const Kidscoding = window.AimioKidscoding;
const Sciencecompetitions = window.AimioSciencecompetitions;
const Scholarships = window.AimioScholarships;
const Universitiesguide = window.AimioUniversitiesguide;
const Universitymajors = window.AimioUniversitymajors;
const Medicalstudy = window.AimioMedicalstudy;
const Engineeringstudy = window.AimioEngineeringstudy;
const Lawstudy = window.AimioLawstudy;
const Commercestudy = window.AimioCommercestudy;
const Artsstudy = window.AimioArtsstudy;
const Schoolcalculus = window.AimioSchoolcalculus;
const Schoolstatistics = window.AimioSchoolstatistics;
const Schoolgeometry = window.AimioSchoolgeometry;
const Ebikes = window.AimioEbikes;
const Escooters = window.AimioEscooters;
const Metro = window.AimioMetro;
const Buses = window.AimioBuses;
const Trams = window.AimioTrams;
const Ships = window.AimioShips;
const Submarines = window.AimioSubmarines;
const Gliders = window.AimioGliders;
const Hotairballoons = window.AimioHotairballoons;
const Rockets = window.AimioRockets;
const Spacecraft = window.AimioSpacecraft;
const Trucks = window.AimioTrucks;
const Tractors = window.AimioTractors;
const Cranes = window.AimioCranes;
const Excavators = window.AimioExcavators;
const Hybridcars = window.AimioHybridcars;
const Cartires = window.AimioCartires;
const Carengines = window.AimioCarengines;
const Fuels = window.AimioFuels;
const Gasstations = window.AimioGasstations;
const Highways = window.AimioHighways;
const Bridges = window.AimioBridges;
const Tunnels = window.AimioTunnels;
const Seaports = window.AimioSeaports;
const Airports = window.AimioAirports;
const Cities = window.AimioCities;
const Villages = window.AimioVillages;
const Markets = window.AimioMarkets;
const Malls = window.AimioMalls;
const Libraries = window.AimioLibraries;
const Schoolplaces = window.AimioSchoolplaces;
const Hospitalplaces = window.AimioHospitalplaces;
const Mosquearchitecture = window.AimioMosquearchitecture;
const Churcharchitecture = window.AimioChurcharchitecture;
const Castles = window.AimioCastles;
const Pyramids = window.AimioPyramids;
const Ancienttemples = window.AimioAncienttemples;
const Zoos = window.AimioZoos;
const Waterfalls = window.AimioWaterfalls;
const Caves = window.AimioCaves;
const Islands = window.AimioIslands;
const Arctic = window.AimioArctic;
const Antarctic = window.AimioAntarctic;
const Stampcollecting = window.AimioStampcollecting;
const Coincollecting = window.AimioCoincollecting;
const Origamihobby = window.AimioOrigamihobby;
const Jigsawpuzzles = window.AimioJigsawpuzzles;
const Boardgames = window.AimioBoardgames;
const Modelkits = window.AimioModelkits;
const Postcardcollecting = window.AimioPostcardcollecting;
const _trigNorm = s => String(s).replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').trim().toLowerCase();
const NewAssistants = [[Cricket,'cricket',_trigNorm(Cricket.DATA.trigger)],[Rugby,'rugby',_trigNorm(Rugby.DATA.trigger)],[Icehockey,'icehockey',_trigNorm(Icehockey.DATA.trigger)],[Fieldhockey,'fieldhockey',_trigNorm(Fieldhockey.DATA.trigger)],[Gymnastics,'gymnastics',_trigNorm(Gymnastics.DATA.trigger)],[Wrestling,'wrestling',_trigNorm(Wrestling.DATA.trigger)],[Judo,'judo',_trigNorm(Judo.DATA.trigger)],[Taekwondo,'taekwondo',_trigNorm(Taekwondo.DATA.trigger)],[Diving,'diving',_trigNorm(Diving.DATA.trigger)],[Rowing,'rowing',_trigNorm(Rowing.DATA.trigger)],[Athletics,'athletics',_trigNorm(Athletics.DATA.trigger)],[Triathlon,'triathlon',_trigNorm(Triathlon.DATA.trigger)],[Baseball,'baseball',_trigNorm(Baseball.DATA.trigger)],[Americanfootball,'americanfootball',_trigNorm(Americanfootball.DATA.trigger)],[Lacrosse,'lacrosse',_trigNorm(Lacrosse.DATA.trigger)],[Domino,'domino',_trigNorm(Domino.DATA.trigger)],[Backgammon,'backgammon',_trigNorm(Backgammon.DATA.trigger)],[Cards,'cards',_trigNorm(Cards.DATA.trigger)],[Crossword,'crossword',_trigNorm(Crossword.DATA.trigger)],[Rubik,'rubik',_trigNorm(Rubik.DATA.trigger)],[Cleaning,'cleaning',_trigNorm(Cleaning.DATA.trigger)],[Organizing,'organizing',_trigNorm(Organizing.DATA.trigger)],[Decor,'decor',_trigNorm(Decor.DATA.trigger)],[Plumbing,'plumbing',_trigNorm(Plumbing.DATA.trigger)],[Homeelectric,'homeelectric',_trigNorm(Homeelectric.DATA.trigger)],[Carpentry,'carpentry',_trigNorm(Carpentry.DATA.trigger)],[Welding,'welding',_trigNorm(Welding.DATA.trigger)],[Aircon,'aircon',_trigNorm(Aircon.DATA.trigger)],[Homeappliances,'homeappliances',_trigNorm(Homeappliances.DATA.trigger)],[Laundry,'laundry',_trigNorm(Laundry.DATA.trigger)],[Storage,'storage',_trigNorm(Storage.DATA.trigger)],[Moving,'moving',_trigNorm(Moving.DATA.trigger)],[Homesecurity,'homesecurity',_trigNorm(Homesecurity.DATA.trigger)],[Lighting,'lighting',_trigNorm(Lighting.DATA.trigger)],[Curtains,'curtains',_trigNorm(Curtains.DATA.trigger)],[Carpets,'carpets',_trigNorm(Carpets.DATA.trigger)],[Kitchendesign,'kitchendesign',_trigNorm(Kitchendesign.DATA.trigger)],[Bathroom,'bathroom',_trigNorm(Bathroom.DATA.trigger)],[Balcony,'balcony',_trigNorm(Balcony.DATA.trigger)],[Insulation,'insulation',_trigNorm(Insulation.DATA.trigger)],[Desserts,'desserts',_trigNorm(Desserts.DATA.trigger)],[Baking,'baking',_trigNorm(Baking.DATA.trigger)],[Spices,'spices',_trigNorm(Spices.DATA.trigger)],[Foodpreservation,'foodpreservation',_trigNorm(Foodpreservation.DATA.trigger)],[Healthycooking,'healthycooking',_trigNorm(Healthycooking.DATA.trigger)],[Kidsrecipes,'kidsrecipes',_trigNorm(Kidsrecipes.DATA.trigger)],[Grilling,'grilling',_trigNorm(Grilling.DATA.trigger)],[Seafood,'seafood',_trigNorm(Seafood.DATA.trigger)],[Meat,'meat',_trigNorm(Meat.DATA.trigger)],[Produce,'produce',_trigNorm(Produce.DATA.trigger)],[Dairy,'dairy',_trigNorm(Dairy.DATA.trigger)],[Eggs,'eggs',_trigNorm(Eggs.DATA.trigger)],[Ricepasta,'ricepasta',_trigNorm(Ricepasta.DATA.trigger)],[Soups,'soups',_trigNorm(Soups.DATA.trigger)],[Salads,'salads',_trigNorm(Salads.DATA.trigger)],[Sauces,'sauces',_trigNorm(Sauces.DATA.trigger)],[Pizza,'pizza',_trigNorm(Pizza.DATA.trigger)],[Burgers,'burgers',_trigNorm(Burgers.DATA.trigger)],[Icecream,'icecream',_trigNorm(Icecream.DATA.trigger)],[Chocolate,'chocolate',_trigNorm(Chocolate.DATA.trigger)],[Dental,'dental',_trigNorm(Dental.DATA.trigger)],[Eyes,'eyes',_trigNorm(Eyes.DATA.trigger)],[Sleep,'sleep',_trigNorm(Sleep.DATA.trigger)],[Nutrition,'nutrition',_trigNorm(Nutrition.DATA.trigger)],[Vitamins,'vitamins',_trigNorm(Vitamins.DATA.trigger)],[Bloodpressure,'bloodpressure',_trigNorm(Bloodpressure.DATA.trigger)],[Diabetes,'diabetes',_trigNorm(Diabetes.DATA.trigger)],[Mentalhealth,'mentalhealth',_trigNorm(Mentalhealth.DATA.trigger)],[Pregnancy,'pregnancy',_trigNorm(Pregnancy.DATA.trigger)],[Seniors,'seniors',_trigNorm(Seniors.DATA.trigger)],[Vaccines,'vaccines',_trigNorm(Vaccines.DATA.trigger)],[Allergy,'allergy',_trigNorm(Allergy.DATA.trigger)],[Backpain,'backpain',_trigNorm(Backpain.DATA.trigger)],[Headache,'headache',_trigNorm(Headache.DATA.trigger)],[Digestion,'digestion',_trigNorm(Digestion.DATA.trigger)],[Heart,'heart',_trigNorm(Heart.DATA.trigger)],[Asthma,'asthma',_trigNorm(Asthma.DATA.trigger)],[Bones,'bones',_trigNorm(Bones.DATA.trigger)],[Quitsmoking,'quitsmoking',_trigNorm(Quitsmoking.DATA.trigger)],[Hydration,'hydration',_trigNorm(Hydration.DATA.trigger)],[Physics,'physics',_trigNorm(Physics.DATA.trigger)],[Chemistry,'chemistry',_trigNorm(Chemistry.DATA.trigger)],[Translation,'translation',_trigNorm(Translation.DATA.trigger)],[Journalism,'journalism',_trigNorm(Journalism.DATA.trigger)],[Marketing,'marketing',_trigNorm(Marketing.DATA.trigger)],[Sales,'sales',_trigNorm(Sales.DATA.trigger)],[Accounting,'accounting',_trigNorm(Accounting.DATA.trigger)],[Projectmgmt,'projectmgmt',_trigNorm(Projectmgmt.DATA.trigger)],[Hr,'hr',_trigNorm(Hr.DATA.trigger)],[Customerservice,'customerservice',_trigNorm(Customerservice.DATA.trigger)],[Logistics,'logistics',_trigNorm(Logistics.DATA.trigger)],[Insurance,'insurance',_trigNorm(Insurance.DATA.trigger)],[Banking,'banking',_trigNorm(Banking.DATA.trigger)],[Investing,'investing',_trigNorm(Investing.DATA.trigger)],[Ecommerce,'ecommerce',_trigNorm(Ecommerce.DATA.trigger)],[Advertising,'advertising',_trigNorm(Advertising.DATA.trigger)],[Branding,'branding',_trigNorm(Branding.DATA.trigger)],[Pricing,'pricing',_trigNorm(Pricing.DATA.trigger)],[Inventory,'inventory',_trigNorm(Inventory.DATA.trigger)],[Freelance,'freelance',_trigNorm(Freelance.DATA.trigger)],[Ai,'ai',_trigNorm(Ai.DATA.trigger)],[Robotics,'robotics',_trigNorm(Robotics.DATA.trigger)],[Networks,'networks',_trigNorm(Networks.DATA.trigger)],[Cybersecurity,'cybersecurity',_trigNorm(Cybersecurity.DATA.trigger)],[Dataanalysis,'dataanalysis',_trigNorm(Dataanalysis.DATA.trigger)],[Videoediting,'videoediting',_trigNorm(Videoediting.DATA.trigger)],[Audio,'audio',_trigNorm(Audio.DATA.trigger)],[Printing3d,'printing3d',_trigNorm(Printing3d.DATA.trigger)],[Solar,'solar',_trigNorm(Solar.DATA.trigger)],[Motorcycles,'motorcycles',_trigNorm(Motorcycles.DATA.trigger)],[Aviation,'aviation',_trigNorm(Aviation.DATA.trigger)],[Satellites,'satellites',_trigNorm(Satellites.DATA.trigger)],[Mobileapps,'mobileapps',_trigNorm(Mobileapps.DATA.trigger)],[Videogames,'videogames',_trigNorm(Videogames.DATA.trigger)],[Vr,'vr',_trigNorm(Vr.DATA.trigger)],[Blockchain,'blockchain',_trigNorm(Blockchain.DATA.trigger)],[Cloud,'cloud',_trigNorm(Cloud.DATA.trigger)],[Iot,'iot',_trigNorm(Iot.DATA.trigger)],[Batteries,'batteries',_trigNorm(Batteries.DATA.trigger)],[Cats,'cats',_trigNorm(Cats.DATA.trigger)],[Dogs,'dogs',_trigNorm(Dogs.DATA.trigger)],[Forests,'forests',_trigNorm(Forests.DATA.trigger)],[Flowers,'flowers',_trigNorm(Flowers.DATA.trigger)],[Oceans,'oceans',_trigNorm(Oceans.DATA.trigger)],[Mountains,'mountains',_trigNorm(Mountains.DATA.trigger)],[Desert,'desert',_trigNorm(Desert.DATA.trigger)],[Rivers,'rivers',_trigNorm(Rivers.DATA.trigger)],[Volcanoes,'volcanoes',_trigNorm(Volcanoes.DATA.trigger)],[Recycling,'recycling',_trigNorm(Recycling.DATA.trigger)],[Wildlife,'wildlife',_trigNorm(Wildlife.DATA.trigger)],[Insects,'insects',_trigNorm(Insects.DATA.trigger)],[Reptiles,'reptiles',_trigNorm(Reptiles.DATA.trigger)],[Wildbirds,'wildbirds',_trigNorm(Wildbirds.DATA.trigger)],[Whales,'whales',_trigNorm(Whales.DATA.trigger)],[Camels,'camels',_trigNorm(Camels.DATA.trigger)],[Sheepgoats,'sheepgoats',_trigNorm(Sheepgoats.DATA.trigger)],[Cattle,'cattle',_trigNorm(Cattle.DATA.trigger)],[Rabbits,'rabbits',_trigNorm(Rabbits.DATA.trigger)],[Pigeons,'pigeons',_trigNorm(Pigeons.DATA.trigger)],[Singing,'singing',_trigNorm(Singing.DATA.trigger)],[Oud,'oud',_trigNorm(Oud.DATA.trigger)],[Piano,'piano',_trigNorm(Piano.DATA.trigger)],[Violin,'violin',_trigNorm(Violin.DATA.trigger)],[Guitar,'guitar',_trigNorm(Guitar.DATA.trigger)],[Drums,'drums',_trigNorm(Drums.DATA.trigger)],[Dance,'dance',_trigNorm(Dance.DATA.trigger)],[Embroidery,'embroidery',_trigNorm(Embroidery.DATA.trigger)],[Crochet,'crochet',_trigNorm(Crochet.DATA.trigger)],[Pottery,'pottery',_trigNorm(Pottery.DATA.trigger)],[Stainedglass,'stainedglass',_trigNorm(Stainedglass.DATA.trigger)],[Jewelry,'jewelry',_trigNorm(Jewelry.DATA.trigger)],[Fashion,'fashion',_trigNorm(Fashion.DATA.trigger)],[Makeup,'makeup',_trigNorm(Makeup.DATA.trigger)],[Sculpture,'sculpture',_trigNorm(Sculpture.DATA.trigger)],[Watercolor,'watercolor',_trigNorm(Watercolor.DATA.trigger)],[Islamicornament,'islamicornament',_trigNorm(Islamicornament.DATA.trigger)],[Architecture,'architecture',_trigNorm(Architecture.DATA.trigger)],[Museums,'museums',_trigNorm(Museums.DATA.trigger)],[Folklore,'folklore',_trigNorm(Folklore.DATA.trigger)],[Proverbs,'proverbs',_trigNorm(Proverbs.DATA.trigger)],[Wisdom,'wisdom',_trigNorm(Wisdom.DATA.trigger)],[Capitals,'capitals',_trigNorm(Capitals.DATA.trigger)],[Currencies,'currencies',_trigNorm(Currencies.DATA.trigger)],[Flags,'flags',_trigNorm(Flags.DATA.trigger)],[Inventions,'inventions',_trigNorm(Inventions.DATA.trigger)],[Scientists,'scientists',_trigNorm(Scientists.DATA.trigger)],[Generalknowledge,'generalknowledge',_trigNorm(Generalknowledge.DATA.trigger)],[Hotels,'hotels',_trigNorm(Hotels.DATA.trigger)],[Maps,'maps',_trigNorm(Maps.DATA.trigger)],[Parks,'parks',_trigNorm(Parks.DATA.trigger)],[Beaches,'beaches',_trigNorm(Beaches.DATA.trigger)],[Roadtrips,'roadtrips',_trigNorm(Roadtrips.DATA.trigger)],[Marriage,'marriage',_trigNorm(Marriage.DATA.trigger)],[Gifts,'gifts',_trigNorm(Gifts.DATA.trigger)],[Etiquette,'etiquette',_trigNorm(Etiquette.DATA.trigger)],[Relationships,'relationships',_trigNorm(Relationships.DATA.trigger)],[Friendship,'friendship',_trigNorm(Friendship.DATA.trigger)],[Neighbors,'neighbors',_trigNorm(Neighbors.DATA.trigger)],[Volunteering,'volunteering',_trigNorm(Volunteering.DATA.trigger)],[Bodylanguage,'bodylanguage',_trigNorm(Bodylanguage.DATA.trigger)],[Kidsletters,'kidsletters',_trigNorm(Kidsletters.DATA.trigger)],[Kidsnumbers,'kidsnumbers',_trigNorm(Kidsnumbers.DATA.trigger)],[Kidsstories,'kidsstories',_trigNorm(Kidsstories.DATA.trigger)],[Educationalgames,'educationalgames',_trigNorm(Educationalgames.DATA.trigger)],[Kidsscience,'kidsscience',_trigNorm(Kidsscience.DATA.trigger)],[Calendar,'calendar',_trigNorm(Calendar.DATA.trigger)],[Units,'units',_trigNorm(Units.DATA.trigger)],[Colors,'colors',_trigNorm(Colors.DATA.trigger)],[Emoji,'emoji',_trigNorm(Emoji.DATA.trigger)],[Keyboard,'keyboard',_trigNorm(Keyboard.DATA.trigger)],[Memoryskills,'memoryskills',_trigNorm(Memoryskills.DATA.trigger)],[Timemgmt,'timemgmt',_trigNorm(Timemgmt.DATA.trigger)],[Habits,'habits',_trigNorm(Habits.DATA.trigger)],[Speedreading,'speedreading',_trigNorm(Speedreading.DATA.trigger)],[Publicspeaking,'publicspeaking',_trigNorm(Publicspeaking.DATA.trigger)],[Negotiation,'negotiation',_trigNorm(Negotiation.DATA.trigger)],[Problemsolving,'problemsolving',_trigNorm(Problemsolving.DATA.trigger)],[Criticalthinking,'criticalthinking',_trigNorm(Criticalthinking.DATA.trigger)],[Yoyo,'yoyo',_trigNorm(Yoyo.DATA.trigger)],[Karate,'karate',_trigNorm(Karate.DATA.trigger)],[Kungfu,'kungfu',_trigNorm(Kungfu.DATA.trigger)],[Aikido,'aikido',_trigNorm(Aikido.DATA.trigger)],[Fencing,'fencing',_trigNorm(Fencing.DATA.trigger)],[Sportshooting,'sportshooting',_trigNorm(Sportshooting.DATA.trigger)],[Skydiving,'skydiving',_trigNorm(Skydiving.DATA.trigger)],[Surfing,'surfing',_trigNorm(Surfing.DATA.trigger)],[Waterskiing,'waterskiing',_trigNorm(Waterskiing.DATA.trigger)],[Beachvolleyball,'beachvolleyball',_trigNorm(Beachvolleyball.DATA.trigger)],[Motorracing,'motorracing',_trigNorm(Motorracing.DATA.trigger)],[Rallyracing,'rallyracing',_trigNorm(Rallyracing.DATA.trigger)],[Karting,'karting',_trigNorm(Karting.DATA.trigger)],[Muaythai,'muaythai',_trigNorm(Muaythai.DATA.trigger)],[Snowboarding,'snowboarding',_trigNorm(Snowboarding.DATA.trigger)],[Alpineskiing,'alpineskiing',_trigNorm(Alpineskiing.DATA.trigger)],[Figureskating,'figureskating',_trigNorm(Figureskating.DATA.trigger)],[Curling,'curling',_trigNorm(Curling.DATA.trigger)],[Mobagames,'mobagames',_trigNorm(Mobagames.DATA.trigger)],[Biathlon,'biathlon',_trigNorm(Biathlon.DATA.trigger)],[Waterpolo,'waterpolo',_trigNorm(Waterpolo.DATA.trigger)],[Kitesurfing,'kitesurfing',_trigNorm(Kitesurfing.DATA.trigger)],[Windsurfing,'windsurfing',_trigNorm(Windsurfing.DATA.trigger)],[Kayaking,'kayaking',_trigNorm(Kayaking.DATA.trigger)],[Rafting,'rafting',_trigNorm(Rafting.DATA.trigger)],[Paragliding,'paragliding',_trigNorm(Paragliding.DATA.trigger)],[Bungeejumping,'bungeejumping',_trigNorm(Bungeejumping.DATA.trigger)],[Parkour,'parkour',_trigNorm(Parkour.DATA.trigger)],[Skateboarding,'skateboarding',_trigNorm(Skateboarding.DATA.trigger)],[Mountainbiking,'mountainbiking',_trigNorm(Mountainbiking.DATA.trigger)],[Orienteering,'orienteering',_trigNorm(Orienteering.DATA.trigger)],[Modernpentathlon,'modernpentathlon',_trigNorm(Modernpentathlon.DATA.trigger)],[Kabaddi,'kabaddi',_trigNorm(Kabaddi.DATA.trigger)],[Futsal,'futsal',_trigNorm(Futsal.DATA.trigger)],[Gogame,'gogame',_trigNorm(Gogame.DATA.trigger)],[Mahjong,'mahjong',_trigNorm(Mahjong.DATA.trigger)],[Scrabble,'scrabble',_trigNorm(Scrabble.DATA.trigger)],[Checkers,'checkers',_trigNorm(Checkers.DATA.trigger)],[Mancala,'mancala',_trigNorm(Mancala.DATA.trigger)],[Carrom,'carrom',_trigNorm(Carrom.DATA.trigger)],[Pickleball,'pickleball',_trigNorm(Pickleball.DATA.trigger)],[Netball,'netball',_trigNorm(Netball.DATA.trigger)],[Dodgeball,'dodgeball',_trigNorm(Dodgeball.DATA.trigger)],[Ultimatefrisbee,'ultimatefrisbee',_trigNorm(Ultimatefrisbee.DATA.trigger)],[Bridgegame,'bridgegame',_trigNorm(Bridgegame.DATA.trigger)],[Teqball,'teqball',_trigNorm(Teqball.DATA.trigger)],[Sumo,'sumo',_trigNorm(Sumo.DATA.trigger)],[Capoeira,'capoeira',_trigNorm(Capoeira.DATA.trigger)],[Kickboxing,'kickboxing',_trigNorm(Kickboxing.DATA.trigger)],[Brazilianjiujitsu,'brazilianjiujitsu',_trigNorm(Brazilianjiujitsu.DATA.trigger)],[Droneracing,'droneracing',_trigNorm(Droneracing.DATA.trigger)],[Civilengineer,'civilengineer',_trigNorm(Civilengineer.DATA.trigger)],[Lawyer,'lawyer',_trigNorm(Lawyer.DATA.trigger)],[Judgeawareness,'judgeawareness',_trigNorm(Judgeawareness.DATA.trigger)],[Pharmacist,'pharmacist',_trigNorm(Pharmacist.DATA.trigger)],[Nurse,'nurse',_trigNorm(Nurse.DATA.trigger)],[Veterinarian,'veterinarian',_trigNorm(Veterinarian.DATA.trigger)],[Teacher,'teacher',_trigNorm(Teacher.DATA.trigger)],[Professor,'professor',_trigNorm(Professor.DATA.trigger)],[Filmdirector,'filmdirector',_trigNorm(Filmdirector.DATA.trigger)],[Actor,'actor',_trigNorm(Actor.DATA.trigger)],[Screenwriter,'screenwriter',_trigNorm(Screenwriter.DATA.trigger)],[Automechanic,'automechanic',_trigNorm(Automechanic.DATA.trigger)],[Tailor,'tailor',_trigNorm(Tailor.DATA.trigger)],[Barber,'barber',_trigNorm(Barber.DATA.trigger)],[Chef,'chef',_trigNorm(Chef.DATA.trigger)],[Waiter,'waiter',_trigNorm(Waiter.DATA.trigger)],[Taxidriver,'taxidriver',_trigNorm(Taxidriver.DATA.trigger)],[Pilot,'pilot',_trigNorm(Pilot.DATA.trigger)],[Flightattendant,'flightattendant',_trigNorm(Flightattendant.DATA.trigger)],[Sailor,'sailor',_trigNorm(Sailor.DATA.trigger)],[Farmer,'farmer',_trigNorm(Farmer.DATA.trigger)],[Fisherman,'fisherman',_trigNorm(Fisherman.DATA.trigger)],[Librarian,'librarian',_trigNorm(Librarian.DATA.trigger)],[Archivist,'archivist',_trigNorm(Archivist.DATA.trigger)],[Tourguide,'tourguide',_trigNorm(Tourguide.DATA.trigger)],[Sportscoach,'sportscoach',_trigNorm(Sportscoach.DATA.trigger)],[Referee,'referee',_trigNorm(Referee.DATA.trigger)],[Policeofficer,'policeofficer',_trigNorm(Policeofficer.DATA.trigger)],[Firefighter,'firefighter',_trigNorm(Firefighter.DATA.trigger)],[Paramedic,'paramedic',_trigNorm(Paramedic.DATA.trigger)],[Softwareengineer,'softwareengineer',_trigNorm(Softwareengineer.DATA.trigger)],[Graphicdesigner,'graphicdesigner',_trigNorm(Graphicdesigner.DATA.trigger)],[Productmanager,'productmanager',_trigNorm(Productmanager.DATA.trigger)],[Entrepreneur,'entrepreneur',_trigNorm(Entrepreneur.DATA.trigger)],[Goldsmith,'goldsmith',_trigNorm(Goldsmith.DATA.trigger)],[Cobbler,'cobbler',_trigNorm(Cobbler.DATA.trigger)],[Upholsterer,'upholsterer',_trigNorm(Upholsterer.DATA.trigger)],[Housepainter,'housepainter',_trigNorm(Housepainter.DATA.trigger)],[Constructionworker,'constructionworker',_trigNorm(Constructionworker.DATA.trigger)],[Roadengineer,'roadengineer',_trigNorm(Roadengineer.DATA.trigger)],[Electricalengineer,'electricalengineer',_trigNorm(Electricalengineer.DATA.trigger)],[Mechanicalengineer,'mechanicalengineer',_trigNorm(Mechanicalengineer.DATA.trigger)],[Geologist,'geologist',_trigNorm(Geologist.DATA.trigger)],[Archaeologist,'archaeologist',_trigNorm(Archaeologist.DATA.trigger)],[Historian,'historian',_trigNorm(Historian.DATA.trigger)],[Philosopher,'philosopher',_trigNorm(Philosopher.DATA.trigger)],[Glasscraftsman,'glasscraftsman',_trigNorm(Glasscraftsman.DATA.trigger)],[Industrialelectrician,'industrialelectrician',_trigNorm(Industrialelectrician.DATA.trigger)],[Surveyor,'surveyor',_trigNorm(Surveyor.DATA.trigger)],[Butcher,'butcher',_trigNorm(Butcher.DATA.trigger)],[Lion,'lion',_trigNorm(Lion.DATA.trigger)],[Tiger,'tiger',_trigNorm(Tiger.DATA.trigger)],[Cheetah,'cheetah',_trigNorm(Cheetah.DATA.trigger)],[Elephant,'elephant',_trigNorm(Elephant.DATA.trigger)],[Giraffe,'giraffe',_trigNorm(Giraffe.DATA.trigger)],[Zebra,'zebra',_trigNorm(Zebra.DATA.trigger)],[Hippo,'hippo',_trigNorm(Hippo.DATA.trigger)],[Rhino,'rhino',_trigNorm(Rhino.DATA.trigger)],[Gorilla,'gorilla',_trigNorm(Gorilla.DATA.trigger)],[Chimpanzee,'chimpanzee',_trigNorm(Chimpanzee.DATA.trigger)],[Kangaroo,'kangaroo',_trigNorm(Kangaroo.DATA.trigger)],[Koala,'koala',_trigNorm(Koala.DATA.trigger)],[Panda,'panda',_trigNorm(Panda.DATA.trigger)],[Polarbear,'polarbear',_trigNorm(Polarbear.DATA.trigger)],[Wolf,'wolf',_trigNorm(Wolf.DATA.trigger)],[Fox,'fox',_trigNorm(Fox.DATA.trigger)],[Squirrel,'squirrel',_trigNorm(Squirrel.DATA.trigger)],[Hedgehog,'hedgehog',_trigNorm(Hedgehog.DATA.trigger)],[Bat,'bat',_trigNorm(Bat.DATA.trigger)],[Owl,'owl',_trigNorm(Owl.DATA.trigger)],[Eagle,'eagle',_trigNorm(Eagle.DATA.trigger)],[Falcon,'falcon',_trigNorm(Falcon.DATA.trigger)],[Penguin,'penguin',_trigNorm(Penguin.DATA.trigger)],[Ostrich,'ostrich',_trigNorm(Ostrich.DATA.trigger)],[Peacock,'peacock',_trigNorm(Peacock.DATA.trigger)],[Parrot,'parrot',_trigNorm(Parrot.DATA.trigger)],[Duck,'duck',_trigNorm(Duck.DATA.trigger)],[Goose,'goose',_trigNorm(Goose.DATA.trigger)],[Turkey,'turkey',_trigNorm(Turkey.DATA.trigger)],[Donkey,'donkey',_trigNorm(Donkey.DATA.trigger)],[Mule,'mule',_trigNorm(Mule.DATA.trigger)],[Gazelle,'gazelle',_trigNorm(Gazelle.DATA.trigger)],[Ibex,'ibex',_trigNorm(Ibex.DATA.trigger)],[Llama,'llama',_trigNorm(Llama.DATA.trigger)],[Alpaca,'alpaca',_trigNorm(Alpaca.DATA.trigger)],[Reindeer,'reindeer',_trigNorm(Reindeer.DATA.trigger)],[Moose,'moose',_trigNorm(Moose.DATA.trigger)],[Beaver,'beaver',_trigNorm(Beaver.DATA.trigger)],[Otter,'otter',_trigNorm(Otter.DATA.trigger)],[Seaturtle,'seaturtle',_trigNorm(Seaturtle.DATA.trigger)],[Crocodile,'crocodile',_trigNorm(Crocodile.DATA.trigger)],[Frog,'frog',_trigNorm(Frog.DATA.trigger)],[Octopus,'octopus',_trigNorm(Octopus.DATA.trigger)],[Squid,'squid',_trigNorm(Squid.DATA.trigger)],[Jellyfish,'jellyfish',_trigNorm(Jellyfish.DATA.trigger)],[Starfish,'starfish',_trigNorm(Starfish.DATA.trigger)],[Seahorse,'seahorse',_trigNorm(Seahorse.DATA.trigger)],[Shark,'shark',_trigNorm(Shark.DATA.trigger)],[Dolphin,'dolphin',_trigNorm(Dolphin.DATA.trigger)],[Monkey,'monkey',_trigNorm(Monkey.DATA.trigger)],[Wheat,'wheat',_trigNorm(Wheat.DATA.trigger)],[Corn,'corn',_trigNorm(Corn.DATA.trigger)],[Cotton,'cotton',_trigNorm(Cotton.DATA.trigger)],[Sugarcane,'sugarcane',_trigNorm(Sugarcane.DATA.trigger)],[Sugarbeet,'sugarbeet',_trigNorm(Sugarbeet.DATA.trigger)],[Potato,'potato',_trigNorm(Potato.DATA.trigger)],[Tomato,'tomato',_trigNorm(Tomato.DATA.trigger)],[Cucumber,'cucumber',_trigNorm(Cucumber.DATA.trigger)],[Eggplant,'eggplant',_trigNorm(Eggplant.DATA.trigger)],[Pepper,'pepper',_trigNorm(Pepper.DATA.trigger)],[Onion,'onion',_trigNorm(Onion.DATA.trigger)],[Garlic,'garlic',_trigNorm(Garlic.DATA.trigger)],[Carrot,'carrot',_trigNorm(Carrot.DATA.trigger)],[Lettuce,'lettuce',_trigNorm(Lettuce.DATA.trigger)],[Spinach,'spinach',_trigNorm(Spinach.DATA.trigger)],[Broccoli,'broccoli',_trigNorm(Broccoli.DATA.trigger)],[Cauliflower,'cauliflower',_trigNorm(Cauliflower.DATA.trigger)],[Zucchini,'zucchini',_trigNorm(Zucchini.DATA.trigger)],[Okra,'okra',_trigNorm(Okra.DATA.trigger)],[Molokhia,'molokhia',_trigNorm(Molokhia.DATA.trigger)],[Lentil,'lentil',_trigNorm(Lentil.DATA.trigger)],[Chickpea,'chickpea',_trigNorm(Chickpea.DATA.trigger)],[Fava,'fava',_trigNorm(Fava.DATA.trigger)],[Beans,'beans',_trigNorm(Beans.DATA.trigger)],[Peas,'peas',_trigNorm(Peas.DATA.trigger)],[Apple,'apple',_trigNorm(Apple.DATA.trigger)],[Banana,'banana',_trigNorm(Banana.DATA.trigger)],[Orange,'orange',_trigNorm(Orange.DATA.trigger)],[Lemon,'lemon',_trigNorm(Lemon.DATA.trigger)],[Grape,'grape',_trigNorm(Grape.DATA.trigger)],[Mango,'mango',_trigNorm(Mango.DATA.trigger)],[Strawberry,'strawberry',_trigNorm(Strawberry.DATA.trigger)],[Watermelon,'watermelon',_trigNorm(Watermelon.DATA.trigger)],[Cantaloupe,'cantaloupe',_trigNorm(Cantaloupe.DATA.trigger)],[Peach,'peach',_trigNorm(Peach.DATA.trigger)],[Apricot,'apricot',_trigNorm(Apricot.DATA.trigger)],[Fig,'fig',_trigNorm(Fig.DATA.trigger)],[Pomegranate,'pomegranate',_trigNorm(Pomegranate.DATA.trigger)],[Olive,'olive',_trigNorm(Olive.DATA.trigger)],[Datepalm,'datepalm',_trigNorm(Datepalm.DATA.trigger)],[Coconut,'coconut',_trigNorm(Coconut.DATA.trigger)],[Pineapple,'pineapple',_trigNorm(Pineapple.DATA.trigger)],[Kiwi,'kiwi',_trigNorm(Kiwi.DATA.trigger)],[Avocado,'avocado',_trigNorm(Avocado.DATA.trigger)],[Egyptiancuisine,'egyptiancuisine',_trigNorm(Egyptiancuisine.DATA.trigger)],[Levantinecuisine,'levantinecuisine',_trigNorm(Levantinecuisine.DATA.trigger)],[Moroccancuisine,'moroccancuisine',_trigNorm(Moroccancuisine.DATA.trigger)],[Italiancuisine,'italiancuisine',_trigNorm(Italiancuisine.DATA.trigger)],[Japanesecuisine,'japanesecuisine',_trigNorm(Japanesecuisine.DATA.trigger)],[Indiancuisine,'indiancuisine',_trigNorm(Indiancuisine.DATA.trigger)],[Egypt,'egypt',_trigNorm(Egypt.DATA.trigger)],[Saudi,'saudi',_trigNorm(Saudi.DATA.trigger)],[Uae,'uae',_trigNorm(Uae.DATA.trigger)],[Qatar,'qatar',_trigNorm(Qatar.DATA.trigger)],[Kuwait,'kuwait',_trigNorm(Kuwait.DATA.trigger)],[Oman,'oman',_trigNorm(Oman.DATA.trigger)],[Jordan,'jordan',_trigNorm(Jordan.DATA.trigger)],[Lebanon,'lebanon',_trigNorm(Lebanon.DATA.trigger)],[Syria,'syria',_trigNorm(Syria.DATA.trigger)],[Iraq,'iraq',_trigNorm(Iraq.DATA.trigger)],[Yemen,'yemen',_trigNorm(Yemen.DATA.trigger)],[Palestine,'palestine',_trigNorm(Palestine.DATA.trigger)],[Morocco,'morocco',_trigNorm(Morocco.DATA.trigger)],[Algeria,'algeria',_trigNorm(Algeria.DATA.trigger)],[Tunisia,'tunisia',_trigNorm(Tunisia.DATA.trigger)],[Libya,'libya',_trigNorm(Libya.DATA.trigger)],[Sudan,'sudan',_trigNorm(Sudan.DATA.trigger)],[Turkeycountry,'turkeycountry',_trigNorm(Turkeycountry.DATA.trigger)],[Iran,'iran',_trigNorm(Iran.DATA.trigger)],[Pakistan,'pakistan',_trigNorm(Pakistan.DATA.trigger)],[India,'india',_trigNorm(India.DATA.trigger)],[China,'china',_trigNorm(China.DATA.trigger)],[Japan,'japan',_trigNorm(Japan.DATA.trigger)],[Southkorea,'southkorea',_trigNorm(Southkorea.DATA.trigger)],[Indonesia,'indonesia',_trigNorm(Indonesia.DATA.trigger)],[Malaysia,'malaysia',_trigNorm(Malaysia.DATA.trigger)],[Thailand,'thailand',_trigNorm(Thailand.DATA.trigger)],[Vietnam,'vietnam',_trigNorm(Vietnam.DATA.trigger)],[Philippines,'philippines',_trigNorm(Philippines.DATA.trigger)],[Australia,'australia',_trigNorm(Australia.DATA.trigger)],[Newzealand,'newzealand',_trigNorm(Newzealand.DATA.trigger)],[Usa,'usa',_trigNorm(Usa.DATA.trigger)],[Canada,'canada',_trigNorm(Canada.DATA.trigger)],[Mexico,'mexico',_trigNorm(Mexico.DATA.trigger)],[Brazil,'brazil',_trigNorm(Brazil.DATA.trigger)],[Argentina,'argentina',_trigNorm(Argentina.DATA.trigger)],[Chile,'chile',_trigNorm(Chile.DATA.trigger)],[Peru,'peru',_trigNorm(Peru.DATA.trigger)],[Uk,'uk',_trigNorm(Uk.DATA.trigger)],[France,'france',_trigNorm(France.DATA.trigger)],[Germany,'germany',_trigNorm(Germany.DATA.trigger)],[Italy,'italy',_trigNorm(Italy.DATA.trigger)],[Spain,'spain',_trigNorm(Spain.DATA.trigger)],[Portugal,'portugal',_trigNorm(Portugal.DATA.trigger)],[Netherlands,'netherlands',_trigNorm(Netherlands.DATA.trigger)],[Sweden,'sweden',_trigNorm(Sweden.DATA.trigger)],[Norway,'norway',_trigNorm(Norway.DATA.trigger)],[Greece,'greece',_trigNorm(Greece.DATA.trigger)],[Russia,'russia',_trigNorm(Russia.DATA.trigger)],[Southafrica,'southafrica',_trigNorm(Southafrica.DATA.trigger)],[English,'english',_trigNorm(English.DATA.trigger)],[French,'french',_trigNorm(French.DATA.trigger)],[German,'german',_trigNorm(German.DATA.trigger)],[Spanish,'spanish',_trigNorm(Spanish.DATA.trigger)],[Italian,'italian',_trigNorm(Italian.DATA.trigger)],[Portuguese,'portuguese',_trigNorm(Portuguese.DATA.trigger)],[Russian,'russian',_trigNorm(Russian.DATA.trigger)],[Mandarin,'mandarin',_trigNorm(Mandarin.DATA.trigger)],[Japanese,'japanese',_trigNorm(Japanese.DATA.trigger)],[Korean,'korean',_trigNorm(Korean.DATA.trigger)],[Hindi,'hindi',_trigNorm(Hindi.DATA.trigger)],[Urdu,'urdu',_trigNorm(Urdu.DATA.trigger)],[Persian,'persian',_trigNorm(Persian.DATA.trigger)],[Turkish,'turkish',_trigNorm(Turkish.DATA.trigger)],[Hebrew,'hebrew',_trigNorm(Hebrew.DATA.trigger)],[Greek,'greek',_trigNorm(Greek.DATA.trigger)],[Latin,'latin',_trigNorm(Latin.DATA.trigger)],[Swahili,'swahili',_trigNorm(Swahili.DATA.trigger)],[Amazigh,'amazigh',_trigNorm(Amazigh.DATA.trigger)],[Kurdish,'kurdish',_trigNorm(Kurdish.DATA.trigger)],[Egyptiandialect,'egyptiandialect',_trigNorm(Egyptiandialect.DATA.trigger)],[Levantinedialect,'levantinedialect',_trigNorm(Levantinedialect.DATA.trigger)],[Gulfdialect,'gulfdialect',_trigNorm(Gulfdialect.DATA.trigger)],[Moroccandialect,'moroccandialect',_trigNorm(Moroccandialect.DATA.trigger)],[Fusha,'fusha',_trigNorm(Fusha.DATA.trigger)],[Nahw,'nahw',_trigNorm(Nahw.DATA.trigger)],[Sarf,'sarf',_trigNorm(Sarf.DATA.trigger)],[Balagha,'balagha',_trigNorm(Balagha.DATA.trigger)],[Arud,'arud',_trigNorm(Arud.DATA.trigger)],[Imla,'imla',_trigNorm(Imla.DATA.trigger)],[Punctuation,'punctuation',_trigNorm(Punctuation.DATA.trigger)],[Arabicalphabet,'arabicalphabet',_trigNorm(Arabicalphabet.DATA.trigger)],[Hanzi,'hanzi',_trigNorm(Hanzi.DATA.trigger)],[Kanji,'kanji',_trigNorm(Kanji.DATA.trigger)],[Hiragana,'hiragana',_trigNorm(Hiragana.DATA.trigger)],[Katakana,'katakana',_trigNorm(Katakana.DATA.trigger)],[Hangul,'hangul',_trigNorm(Hangul.DATA.trigger)],[Cyrillic,'cyrillic',_trigNorm(Cyrillic.DATA.trigger)],[Signlanguage,'signlanguage',_trigNorm(Signlanguage.DATA.trigger)],[Braille,'braille',_trigNorm(Braille.DATA.trigger)],[Morse,'morse',_trigNorm(Morse.DATA.trigger)],[Phonetics,'phonetics',_trigNorm(Phonetics.DATA.trigger)],[Semantics,'semantics',_trigNorm(Semantics.DATA.trigger)],[Lexicography,'lexicography',_trigNorm(Lexicography.DATA.trigger)],[Etymology,'etymology',_trigNorm(Etymology.DATA.trigger)],[Bilingualism,'bilingualism',_trigNorm(Bilingualism.DATA.trigger)],[Travelconversation,'travelconversation',_trigNorm(Travelconversation.DATA.trigger)],[Medicalenglish,'medicalenglish',_trigNorm(Medicalenglish.DATA.trigger)],[Legalterms,'legalterms',_trigNorm(Legalterms.DATA.trigger)],[Creativewriting,'creativewriting',_trigNorm(Creativewriting.DATA.trigger)],[Algebra,'algebra',_trigNorm(Algebra.DATA.trigger)],[Geometry,'geometry',_trigNorm(Geometry.DATA.trigger)],[Trigonometry,'trigonometry',_trigNorm(Trigonometry.DATA.trigger)],[Statistics,'statistics',_trigNorm(Statistics.DATA.trigger)],[Probability,'probability',_trigNorm(Probability.DATA.trigger)],[Mathlogic,'mathlogic',_trigNorm(Mathlogic.DATA.trigger)],[Numbertheory,'numbertheory',_trigNorm(Numbertheory.DATA.trigger)],[Calculus,'calculus',_trigNorm(Calculus.DATA.trigger)],[Thermodynamics,'thermodynamics',_trigNorm(Thermodynamics.DATA.trigger)],[Optics,'optics',_trigNorm(Optics.DATA.trigger)],[Acoustics,'acoustics',_trigNorm(Acoustics.DATA.trigger)],[Electromagnetism,'electromagnetism',_trigNorm(Electromagnetism.DATA.trigger)],[Relativity,'relativity',_trigNorm(Relativity.DATA.trigger)],[Quantum,'quantum',_trigNorm(Quantum.DATA.trigger)],[Atom,'atom',_trigNorm(Atom.DATA.trigger)],[Molecules,'molecules',_trigNorm(Molecules.DATA.trigger)],[Organicchemistry,'organicchemistry',_trigNorm(Organicchemistry.DATA.trigger)],[Analyticalchemistry,'analyticalchemistry',_trigNorm(Analyticalchemistry.DATA.trigger)],[Periodictable,'periodictable',_trigNorm(Periodictable.DATA.trigger)],[Acidsbases,'acidsbases',_trigNorm(Acidsbases.DATA.trigger)],[Biochemistry,'biochemistry',_trigNorm(Biochemistry.DATA.trigger)],[Cell,'cell',_trigNorm(Cell.DATA.trigger)],[Genetics,'genetics',_trigNorm(Genetics.DATA.trigger)],[Evolution,'evolution',_trigNorm(Evolution.DATA.trigger)],[Anatomy,'anatomy',_trigNorm(Anatomy.DATA.trigger)],[Physiology,'physiology',_trigNorm(Physiology.DATA.trigger)],[Microbiology,'microbiology',_trigNorm(Microbiology.DATA.trigger)],[Viruses,'viruses',_trigNorm(Viruses.DATA.trigger)],[Immunity,'immunity',_trigNorm(Immunity.DATA.trigger)],[Botany,'botany',_trigNorm(Botany.DATA.trigger)],[Geology,'geology',_trigNorm(Geology.DATA.trigger)],[Minerals,'minerals',_trigNorm(Minerals.DATA.trigger)],[Rocks,'rocks',_trigNorm(Rocks.DATA.trigger)],[Soil,'soil',_trigNorm(Soil.DATA.trigger)],[Climate,'climate',_trigNorm(Climate.DATA.trigger)],[Planets,'planets',_trigNorm(Planets.DATA.trigger)],[Stars,'stars',_trigNorm(Stars.DATA.trigger)],[Galaxies,'galaxies',_trigNorm(Galaxies.DATA.trigger)],[Blackholes,'blackholes',_trigNorm(Blackholes.DATA.trigger)],[Moon,'moon',_trigNorm(Moon.DATA.trigger)],[Sun,'sun',_trigNorm(Sun.DATA.trigger)],[Eclipses,'eclipses',_trigNorm(Eclipses.DATA.trigger)],[Gravity,'gravity',_trigNorm(Gravity.DATA.trigger)],[Energy,'energy',_trigNorm(Energy.DATA.trigger)],[Motion,'motion',_trigNorm(Motion.DATA.trigger)],[Electricity,'electricity',_trigNorm(Electricity.DATA.trigger)],[Magnetism,'magnetism',_trigNorm(Magnetism.DATA.trigger)],[Light,'light',_trigNorm(Light.DATA.trigger)],[Sound,'sound',_trigNorm(Sound.DATA.trigger)],[Heat,'heat',_trigNorm(Heat.DATA.trigger)],[Smartphones,'smartphones',_trigNorm(Smartphones.DATA.trigger)],[Laptops,'laptops',_trigNorm(Laptops.DATA.trigger)],[Tablets,'tablets',_trigNorm(Tablets.DATA.trigger)],[Smartwatches,'smartwatches',_trigNorm(Smartwatches.DATA.trigger)],[Headphones,'headphones',_trigNorm(Headphones.DATA.trigger)],[Digitalcameras,'digitalcameras',_trigNorm(Digitalcameras.DATA.trigger)],[Printers,'printers',_trigNorm(Printers.DATA.trigger)],[Scanners,'scanners',_trigNorm(Scanners.DATA.trigger)],[Monitors,'monitors',_trigNorm(Monitors.DATA.trigger)],[Computermouse,'computermouse',_trigNorm(Computermouse.DATA.trigger)],[Usbstorage,'usbstorage',_trigNorm(Usbstorage.DATA.trigger)],[Harddrives,'harddrives',_trigNorm(Harddrives.DATA.trigger)],[Ram,'ram',_trigNorm(Ram.DATA.trigger)],[Processors,'processors',_trigNorm(Processors.DATA.trigger)],[Graphicscards,'graphicscards',_trigNorm(Graphicscards.DATA.trigger)],[Motherboards,'motherboards',_trigNorm(Motherboards.DATA.trigger)],[Operatingsystems,'operatingsystems',_trigNorm(Operatingsystems.DATA.trigger)],[Windowsos,'windowsos',_trigNorm(Windowsos.DATA.trigger)],[Linuxos,'linuxos',_trigNorm(Linuxos.DATA.trigger)],[Androidos,'androidos',_trigNorm(Androidos.DATA.trigger)],[Ios,'ios',_trigNorm(Ios.DATA.trigger)],[Webbrowsers,'webbrowsers',_trigNorm(Webbrowsers.DATA.trigger)],[Email,'email',_trigNorm(Email.DATA.trigger)],[Searchengines,'searchengines',_trigNorm(Searchengines.DATA.trigger)],[Digitalmaps,'digitalmaps',_trigNorm(Digitalmaps.DATA.trigger)],[Epayment,'epayment',_trigNorm(Epayment.DATA.trigger)],[Digitalwallets,'digitalwallets',_trigNorm(Digitalwallets.DATA.trigger)],[Passwords,'passwords',_trigNorm(Passwords.DATA.trigger)],[Backup,'backup',_trigNorm(Backup.DATA.trigger)],[Videomeetings,'videomeetings',_trigNorm(Videomeetings.DATA.trigger)],[Livestreaming,'livestreaming',_trigNorm(Livestreaming.DATA.trigger)],[Techpodcast,'techpodcast',_trigNorm(Techpodcast.DATA.trigger)],[Photoediting,'photoediting',_trigNorm(Photoediting.DATA.trigger)],[Modeling3d,'modeling3d',_trigNorm(Modeling3d.DATA.trigger)],[Augmentedreality,'augmentedreality',_trigNorm(Augmentedreality.DATA.trigger)],[Colorprinting,'colorprinting',_trigNorm(Colorprinting.DATA.trigger)],[Smartcities,'smartcities',_trigNorm(Smartcities.DATA.trigger)],[Selfdrivingcars,'selfdrivingcars',_trigNorm(Selfdrivingcars.DATA.trigger)],[Homerobots,'homerobots',_trigNorm(Homerobots.DATA.trigger)],[Generativeai,'generativeai',_trigNorm(Generativeai.DATA.trigger)],[Machinelearning,'machinelearning',_trigNorm(Machinelearning.DATA.trigger)],[Naturallanguage,'naturallanguage',_trigNorm(Naturallanguage.DATA.trigger)],[Computervision,'computervision',_trigNorm(Computervision.DATA.trigger)],[Bigdata,'bigdata',_trigNorm(Bigdata.DATA.trigger)],[Quantumcomputing,'quantumcomputing',_trigNorm(Quantumcomputing.DATA.trigger)],[Smarttvs,'smarttvs',_trigNorm(Smarttvs.DATA.trigger)],[Smartspeakers,'smartspeakers',_trigNorm(Smartspeakers.DATA.trigger)],[Chargerscables,'chargerscables',_trigNorm(Chargerscables.DATA.trigger)],[Officesoftware,'officesoftware',_trigNorm(Officesoftware.DATA.trigger)],[Fileconversion,'fileconversion',_trigNorm(Fileconversion.DATA.trigger)],[Fridge,'fridge',_trigNorm(Fridge.DATA.trigger)],[Washingmachine,'washingmachine',_trigNorm(Washingmachine.DATA.trigger)],[Clothesdryer,'clothesdryer',_trigNorm(Clothesdryer.DATA.trigger)],[Oven,'oven',_trigNorm(Oven.DATA.trigger)],[Microwave,'microwave',_trigNorm(Microwave.DATA.trigger)],[Blender,'blender',_trigNorm(Blender.DATA.trigger)],[Juicer,'juicer',_trigNorm(Juicer.DATA.trigger)],[Vacuumcleaner,'vacuumcleaner',_trigNorm(Vacuumcleaner.DATA.trigger)],[Clothesiron,'clothesiron',_trigNorm(Clothesiron.DATA.trigger)],[Waterheater,'waterheater',_trigNorm(Waterheater.DATA.trigger)],[Fan,'fan',_trigNorm(Fan.DATA.trigger)],[Heater,'heater',_trigNorm(Heater.DATA.trigger)],[Lamp,'lamp',_trigNorm(Lamp.DATA.trigger)],[Woodenfurniture,'woodenfurniture',_trigNorm(Woodenfurniture.DATA.trigger)],[Sofa,'sofa',_trigNorm(Sofa.DATA.trigger)],[Bedsmattresses,'bedsmattresses',_trigNorm(Bedsmattresses.DATA.trigger)],[Wardrobes,'wardrobes',_trigNorm(Wardrobes.DATA.trigger)],[Doors,'doors',_trigNorm(Doors.DATA.trigger)],[Windows,'windows',_trigNorm(Windows.DATA.trigger)],[Locks,'locks',_trigNorm(Locks.DATA.trigger)],[Keys,'keys',_trigNorm(Keys.DATA.trigger)],[Screwsbolts,'screwsbolts',_trigNorm(Screwsbolts.DATA.trigger)],[Screwdriver,'screwdriver',_trigNorm(Screwdriver.DATA.trigger)],[Drill,'drill',_trigNorm(Drill.DATA.trigger)],[Saw,'saw',_trigNorm(Saw.DATA.trigger)],[Hammer,'hammer',_trigNorm(Hammer.DATA.trigger)],[Wrench,'wrench',_trigNorm(Wrench.DATA.trigger)],[Tapemeasure,'tapemeasure',_trigNorm(Tapemeasure.DATA.trigger)],[Scale,'scale',_trigNorm(Scale.DATA.trigger)],[Wallclock,'wallclock',_trigNorm(Wallclock.DATA.trigger)],[Mirror,'mirror',_trigNorm(Mirror.DATA.trigger)],[Homeglass,'homeglass',_trigNorm(Homeglass.DATA.trigger)],[Wallpaper,'wallpaper',_trigNorm(Wallpaper.DATA.trigger)],[Flooring,'flooring',_trigNorm(Flooring.DATA.trigger)],[Ceramic,'ceramic',_trigNorm(Ceramic.DATA.trigger)],[Marble,'marble',_trigNorm(Marble.DATA.trigger)],[Kitchentools,'kitchentools',_trigNorm(Kitchentools.DATA.trigger)],[Kitchenknives,'kitchenknives',_trigNorm(Kitchenknives.DATA.trigger)],[Cookware,'cookware',_trigNorm(Cookware.DATA.trigger)],[Plates,'plates',_trigNorm(Plates.DATA.trigger)],[Cups,'cups',_trigNorm(Cups.DATA.trigger)],[Homegarden,'homegarden',_trigNorm(Homegarden.DATA.trigger)],[Gardentools,'gardentools',_trigNorm(Gardentools.DATA.trigger)],[Homeirrigation,'homeirrigation',_trigNorm(Homeirrigation.DATA.trigger)],[Homepool,'homepool',_trigNorm(Homepool.DATA.trigger)],[Elevator,'elevator',_trigNorm(Elevator.DATA.trigger)],[Stairs,'stairs',_trigNorm(Stairs.DATA.trigger)],[Rooftops,'rooftops',_trigNorm(Rooftops.DATA.trigger)],[Electrickettle,'electrickettle',_trigNorm(Electrickettle.DATA.trigger)],[Toaster,'toaster',_trigNorm(Toaster.DATA.trigger)],[Qanun,'qanun',_trigNorm(Qanun.DATA.trigger)],[Nay,'nay',_trigNorm(Nay.DATA.trigger)],[Cello,'cello',_trigNorm(Cello.DATA.trigger)],[Doublebass,'doublebass',_trigNorm(Doublebass.DATA.trigger)],[Harp,'harp',_trigNorm(Harp.DATA.trigger)],[Flute,'flute',_trigNorm(Flute.DATA.trigger)],[Clarinet,'clarinet',_trigNorm(Clarinet.DATA.trigger)],[Saxophone,'saxophone',_trigNorm(Saxophone.DATA.trigger)],[Trumpet,'trumpet',_trigNorm(Trumpet.DATA.trigger)],[Accordion,'accordion',_trigNorm(Accordion.DATA.trigger)],[Organ,'organ',_trigNorm(Organ.DATA.trigger)],[Mizmar,'mizmar',_trigNorm(Mizmar.DATA.trigger)],[Riq,'riq',_trigNorm(Riq.DATA.trigger)],[Daf,'daf',_trigNorm(Daf.DATA.trigger)],[Tabla,'tabla',_trigNorm(Tabla.DATA.trigger)],[Mazhar,'mazhar',_trigNorm(Mazhar.DATA.trigger)],[Oilpainting,'oilpainting',_trigNorm(Oilpainting.DATA.trigger)],[Charcoal,'charcoal',_trigNorm(Charcoal.DATA.trigger)],[Pastel,'pastel',_trigNorm(Pastel.DATA.trigger)],[Digitalart,'digitalart',_trigNorm(Digitalart.DATA.trigger)],[Animedrawing,'animedrawing',_trigNorm(Animedrawing.DATA.trigger)],[Manga,'manga',_trigNorm(Manga.DATA.trigger)],[Caricature,'caricature',_trigNorm(Caricature.DATA.trigger)],[Kuficalligraphy,'kuficalligraphy',_trigNorm(Kuficalligraphy.DATA.trigger)],[Diwanicalligraphy,'diwanicalligraphy',_trigNorm(Diwanicalligraphy.DATA.trigger)],[Mosaic,'mosaic',_trigNorm(Mosaic.DATA.trigger)],[Woodornament,'woodornament',_trigNorm(Woodornament.DATA.trigger)],[Woodcarving,'woodcarving',_trigNorm(Woodcarving.DATA.trigger)],[Origami,'origami',_trigNorm(Origami.DATA.trigger)],[Papercutting,'papercutting',_trigNorm(Papercutting.DATA.trigger)],[Candlemaking,'candlemaking',_trigNorm(Candlemaking.DATA.trigger)],[Soapmaking,'soapmaking',_trigNorm(Soapmaking.DATA.trigger)],[Weaving,'weaving',_trigNorm(Weaving.DATA.trigger)],[Fabricdyeing,'fabricdyeing',_trigNorm(Fabricdyeing.DATA.trigger)],[Fabricprinting,'fabricprinting',_trigNorm(Fabricprinting.DATA.trigger)],[Theatre,'theatre',_trigNorm(Theatre.DATA.trigger)],[Acting,'acting',_trigNorm(Acting.DATA.trigger)],[Theatredirecting,'theatredirecting',_trigNorm(Theatredirecting.DATA.trigger)],[Cinematography,'cinematography',_trigNorm(Cinematography.DATA.trigger)],[Storywriting,'storywriting',_trigNorm(Storywriting.DATA.trigger)],[Novelwriting,'novelwriting',_trigNorm(Novelwriting.DATA.trigger)],[Colloquialpoetry,'colloquialpoetry',_trigNorm(Colloquialpoetry.DATA.trigger)],[Rababa,'rababa',_trigNorm(Rababa.DATA.trigger)],[Buzuq,'buzuq',_trigNorm(Buzuq.DATA.trigger)],[Arghul,'arghul',_trigNorm(Arghul.DATA.trigger)],[Trombone,'trombone',_trigNorm(Trombone.DATA.trigger)],[Bassoon,'bassoon',_trigNorm(Bassoon.DATA.trigger)],[Leatherwork,'leatherwork',_trigNorm(Leatherwork.DATA.trigger)],[Collage,'collage',_trigNorm(Collage.DATA.trigger)],[Puppetry,'puppetry',_trigNorm(Puppetry.DATA.trigger)],[Skinawareness,'skinawareness',_trigNorm(Skinawareness.DATA.trigger)],[Nailsawareness,'nailsawareness',_trigNorm(Nailsawareness.DATA.trigger)],[Earawareness,'earawareness',_trigNorm(Earawareness.DATA.trigger)],[Noseawareness,'noseawareness',_trigNorm(Noseawareness.DATA.trigger)],[Throatawareness,'throatawareness',_trigNorm(Throatawareness.DATA.trigger)],[Lungawareness,'lungawareness',_trigNorm(Lungawareness.DATA.trigger)],[Liverawareness,'liverawareness',_trigNorm(Liverawareness.DATA.trigger)],[Kidneyawareness,'kidneyawareness',_trigNorm(Kidneyawareness.DATA.trigger)],[Bowelawareness,'bowelawareness',_trigNorm(Bowelawareness.DATA.trigger)],[Muscleawareness,'muscleawareness',_trigNorm(Muscleawareness.DATA.trigger)],[Nerveawareness,'nerveawareness',_trigNorm(Nerveawareness.DATA.trigger)],[Brainawareness,'brainawareness',_trigNorm(Brainawareness.DATA.trigger)],[Stressawareness,'stressawareness',_trigNorm(Stressawareness.DATA.trigger)],[Anxietyawareness,'anxietyawareness',_trigNorm(Anxietyawareness.DATA.trigger)],[Depressionawareness,'depressionawareness',_trigNorm(Depressionawareness.DATA.trigger)],[Addictionawareness,'addictionawareness',_trigNorm(Addictionawareness.DATA.trigger)],[Obesityawareness,'obesityawareness',_trigNorm(Obesityawareness.DATA.trigger)],[Underweightawareness,'underweightawareness',_trigNorm(Underweightawareness.DATA.trigger)],[Cardiofitness,'cardiofitness',_trigNorm(Cardiofitness.DATA.trigger)],[Stretchingawareness,'stretchingawareness',_trigNorm(Stretchingawareness.DATA.trigger)],[Postureawareness,'postureawareness',_trigNorm(Postureawareness.DATA.trigger)],[Neckpainawareness,'neckpainawareness',_trigNorm(Neckpainawareness.DATA.trigger)],[Shoulderpainawareness,'shoulderpainawareness',_trigNorm(Shoulderpainawareness.DATA.trigger)],[Kneepainawareness,'kneepainawareness',_trigNorm(Kneepainawareness.DATA.trigger)],[Sportsinjuryawareness,'sportsinjuryawareness',_trigNorm(Sportsinjuryawareness.DATA.trigger)],[Burnawareness,'burnawareness',_trigNorm(Burnawareness.DATA.trigger)],[Woundawareness,'woundawareness',_trigNorm(Woundawareness.DATA.trigger)],[Fractureawareness,'fractureawareness',_trigNorm(Fractureawareness.DATA.trigger)],[Biteawareness,'biteawareness',_trigNorm(Biteawareness.DATA.trigger)],[Foodpoisoningawareness,'foodpoisoningawareness',_trigNorm(Foodpoisoningawareness.DATA.trigger)],[Feverawareness,'feverawareness',_trigNorm(Feverawareness.DATA.trigger)],[Coughawareness,'coughawareness',_trigNorm(Coughawareness.DATA.trigger)],[Coldawareness,'coldawareness',_trigNorm(Coldawareness.DATA.trigger)],[Fluawareness,'fluawareness',_trigNorm(Fluawareness.DATA.trigger)],[Covidawareness,'covidawareness',_trigNorm(Covidawareness.DATA.trigger)],[Eyepressureawareness,'eyepressureawareness',_trigNorm(Eyepressureawareness.DATA.trigger)],[Hearingawareness,'hearingawareness',_trigNorm(Hearingawareness.DATA.trigger)],[Gumawareness,'gumawareness',_trigNorm(Gumawareness.DATA.trigger)],[Mouthawareness,'mouthawareness',_trigNorm(Mouthawareness.DATA.trigger)],[Thyroidawareness,'thyroidawareness',_trigNorm(Thyroidawareness.DATA.trigger)],[Hormoneawareness,'hormoneawareness',_trigNorm(Hormoneawareness.DATA.trigger)],[Menstrualawareness,'menstrualawareness',_trigNorm(Menstrualawareness.DATA.trigger)],[Childgrowthawareness,'childgrowthawareness',_trigNorm(Childgrowthawareness.DATA.trigger)],[Immuneawareness,'immuneawareness',_trigNorm(Immuneawareness.DATA.trigger)],[Urinaryawareness,'urinaryawareness',_trigNorm(Urinaryawareness.DATA.trigger)],[Footawareness,'footawareness',_trigNorm(Footawareness.DATA.trigger)],[Balanceawareness,'balanceawareness',_trigNorm(Balanceawareness.DATA.trigger)],[Anemiaawareness,'anemiaawareness',_trigNorm(Anemiaawareness.DATA.trigger)],[Cholesterolawareness,'cholesterolawareness',_trigNorm(Cholesterolawareness.DATA.trigger)],[Breathingrelaxation,'breathingrelaxation',_trigNorm(Breathingrelaxation.DATA.trigger)],[Civillaw,'civillaw',_trigNorm(Civillaw.DATA.trigger)],[Criminallaw,'criminallaw',_trigNorm(Criminallaw.DATA.trigger)],[Laborlaw,'laborlaw',_trigNorm(Laborlaw.DATA.trigger)],[Contracts,'contracts',_trigNorm(Contracts.DATA.trigger)],[Companies,'companies',_trigNorm(Companies.DATA.trigger)],[Taxes,'taxes',_trigNorm(Taxes.DATA.trigger)],[Customs,'customs',_trigNorm(Customs.DATA.trigger)],[Intellectualproperty,'intellectualproperty',_trigNorm(Intellectualproperty.DATA.trigger)],[Patents,'patents',_trigNorm(Patents.DATA.trigger)],[Copyright,'copyright',_trigNorm(Copyright.DATA.trigger)],[Arbitration,'arbitration',_trigNorm(Arbitration.DATA.trigger)],[Mediation,'mediation',_trigNorm(Mediation.DATA.trigger)],[Courts,'courts',_trigNorm(Courts.DATA.trigger)],[Financialmgmt,'financialmgmt',_trigNorm(Financialmgmt.DATA.trigger)],[Personalbudget,'personalbudget',_trigNorm(Personalbudget.DATA.trigger)],[Saving,'saving',_trigNorm(Saving.DATA.trigger)],[Loans,'loans',_trigNorm(Loans.DATA.trigger)],[Creditcards,'creditcards',_trigNorm(Creditcards.DATA.trigger)],[Mortgage,'mortgage',_trigNorm(Mortgage.DATA.trigger)],[Bonds,'bonds',_trigNorm(Bonds.DATA.trigger)],[Investmentfunds,'investmentfunds',_trigNorm(Investmentfunds.DATA.trigger)],[Entrepreneurship,'entrepreneurship',_trigNorm(Entrepreneurship.DATA.trigger)],[Businessplan,'businessplan',_trigNorm(Businessplan.DATA.trigger)],[Feasibility,'feasibility',_trigNorm(Feasibility.DATA.trigger)],[Riskmgmt,'riskmgmt',_trigNorm(Riskmgmt.DATA.trigger)],[Qualitymgmt,'qualitymgmt',_trigNorm(Qualitymgmt.DATA.trigger)],[Productivity,'productivity',_trigNorm(Productivity.DATA.trigger)],[Procurement,'procurement',_trigNorm(Procurement.DATA.trigger)],[Publicrelations,'publicrelations',_trigNorm(Publicrelations.DATA.trigger)],[Aftersales,'aftersales',_trigNorm(Aftersales.DATA.trigger)],[Marketanalysis,'marketanalysis',_trigNorm(Marketanalysis.DATA.trigger)],[Competition,'competition',_trigNorm(Competition.DATA.trigger)],[Contentmarketing,'contentmarketing',_trigNorm(Contentmarketing.DATA.trigger)],[Emailmarketing,'emailmarketing',_trigNorm(Emailmarketing.DATA.trigger)],[Teammgmt,'teammgmt',_trigNorm(Teammgmt.DATA.trigger)],[Leadership,'leadership',_trigNorm(Leadership.DATA.trigger)],[Workmeetings,'workmeetings',_trigNorm(Workmeetings.DATA.trigger)],[Resume,'resume',_trigNorm(Resume.DATA.trigger)],[Remotework,'remotework',_trigNorm(Remotework.DATA.trigger)],[Officemgmt,'officemgmt',_trigNorm(Officemgmt.DATA.trigger)],[Consumerprotection,'consumerprotection',_trigNorm(Consumerprotection.DATA.trigger)],[Franchising,'franchising',_trigNorm(Franchising.DATA.trigger)],[Crisismgmt,'crisismgmt',_trigNorm(Crisismgmt.DATA.trigger)],[Changemgmt,'changemgmt',_trigNorm(Changemgmt.DATA.trigger)],[Performancemgmt,'performancemgmt',_trigNorm(Performancemgmt.DATA.trigger)],[Trainingdev,'trainingdev',_trigNorm(Trainingdev.DATA.trigger)],[Workplacesafety,'workplacesafety',_trigNorm(Workplacesafety.DATA.trigger)],[Businessethics,'businessethics',_trigNorm(Businessethics.DATA.trigger)],[Corporategovernance,'corporategovernance',_trigNorm(Corporategovernance.DATA.trigger)],[Strategicplanning,'strategicplanning',_trigNorm(Strategicplanning.DATA.trigger)],[Mathprimary,'mathprimary',_trigNorm(Mathprimary.DATA.trigger)],[Mathprep,'mathprep',_trigNorm(Mathprep.DATA.trigger)],[Mathsecondary,'mathsecondary',_trigNorm(Mathsecondary.DATA.trigger)],[Scienceprimary,'scienceprimary',_trigNorm(Scienceprimary.DATA.trigger)],[Scienceprep,'scienceprep',_trigNorm(Scienceprep.DATA.trigger)],[Arabicprimary,'arabicprimary',_trigNorm(Arabicprimary.DATA.trigger)],[Arabicprep,'arabicprep',_trigNorm(Arabicprep.DATA.trigger)],[Arabicsecondary,'arabicsecondary',_trigNorm(Arabicsecondary.DATA.trigger)],[Schoolenglish,'schoolenglish',_trigNorm(Schoolenglish.DATA.trigger)],[Englishgrammar,'englishgrammar',_trigNorm(Englishgrammar.DATA.trigger)],[Schoolfrench,'schoolfrench',_trigNorm(Schoolfrench.DATA.trigger)],[Socialstudies,'socialstudies',_trigNorm(Socialstudies.DATA.trigger)],[Religiouseducation,'religiouseducation',_trigNorm(Religiouseducation.DATA.trigger)],[Philosophy,'philosophy',_trigNorm(Philosophy.DATA.trigger)],[Psychology,'psychology',_trigNorm(Psychology.DATA.trigger)],[Sociology,'sociology',_trigNorm(Sociology.DATA.trigger)],[Historyegypt,'historyegypt',_trigNorm(Historyegypt.DATA.trigger)],[Islamichistory,'islamichistory',_trigNorm(Islamichistory.DATA.trigger)],[Pharaoniccivilization,'pharaoniccivilization',_trigNorm(Pharaoniccivilization.DATA.trigger)],[Egyptianantiquities,'egyptianantiquities',_trigNorm(Egyptianantiquities.DATA.trigger)],[Effectivestudy,'effectivestudy',_trigNorm(Effectivestudy.DATA.trigger)],[Examreview,'examreview',_trigNorm(Examreview.DATA.trigger)],[Exercisessolving,'exercisessolving',_trigNorm(Exercisessolving.DATA.trigger)],[Schoolessay,'schoolessay',_trigNorm(Schoolessay.DATA.trigger)],[Schoolresearch,'schoolresearch',_trigNorm(Schoolresearch.DATA.trigger)],[Schoolpresentation,'schoolpresentation',_trigNorm(Schoolpresentation.DATA.trigger)],[Selflearning,'selflearning',_trigNorm(Selflearning.DATA.trigger)],[Elearning,'elearning',_trigNorm(Elearning.DATA.trigger)],[Tutoringorganization,'tutoringorganization',_trigNorm(Tutoringorganization.DATA.trigger)],[Homeworkmanagement,'homeworkmanagement',_trigNorm(Homeworkmanagement.DATA.trigger)],[Focusattention,'focusattention',_trigNorm(Focusattention.DATA.trigger)],[Mindmaps,'mindmaps',_trigNorm(Mindmaps.DATA.trigger)],[Lessonsummary,'lessonsummary',_trigNorm(Lessonsummary.DATA.trigger)],[Flashcards,'flashcards',_trigNorm(Flashcards.DATA.trigger)],[Selftests,'selftests',_trigNorm(Selftests.DATA.trigger)],[Journaling,'journaling',_trigNorm(Journaling.DATA.trigger)],[Notetaking,'notetaking',_trigNorm(Notetaking.DATA.trigger)],[Kidscoding,'kidscoding',_trigNorm(Kidscoding.DATA.trigger)],[Sciencecompetitions,'sciencecompetitions',_trigNorm(Sciencecompetitions.DATA.trigger)],[Scholarships,'scholarships',_trigNorm(Scholarships.DATA.trigger)],[Universitiesguide,'universitiesguide',_trigNorm(Universitiesguide.DATA.trigger)],[Universitymajors,'universitymajors',_trigNorm(Universitymajors.DATA.trigger)],[Medicalstudy,'medicalstudy',_trigNorm(Medicalstudy.DATA.trigger)],[Engineeringstudy,'engineeringstudy',_trigNorm(Engineeringstudy.DATA.trigger)],[Lawstudy,'lawstudy',_trigNorm(Lawstudy.DATA.trigger)],[Commercestudy,'commercestudy',_trigNorm(Commercestudy.DATA.trigger)],[Artsstudy,'artsstudy',_trigNorm(Artsstudy.DATA.trigger)],[Schoolcalculus,'schoolcalculus',_trigNorm(Schoolcalculus.DATA.trigger)],[Schoolstatistics,'schoolstatistics',_trigNorm(Schoolstatistics.DATA.trigger)],[Schoolgeometry,'schoolgeometry',_trigNorm(Schoolgeometry.DATA.trigger)],[Ebikes,'ebikes',_trigNorm(Ebikes.DATA.trigger)],[Escooters,'escooters',_trigNorm(Escooters.DATA.trigger)],[Metro,'metro',_trigNorm(Metro.DATA.trigger)],[Buses,'buses',_trigNorm(Buses.DATA.trigger)],[Trams,'trams',_trigNorm(Trams.DATA.trigger)],[Ships,'ships',_trigNorm(Ships.DATA.trigger)],[Submarines,'submarines',_trigNorm(Submarines.DATA.trigger)],[Gliders,'gliders',_trigNorm(Gliders.DATA.trigger)],[Hotairballoons,'hotairballoons',_trigNorm(Hotairballoons.DATA.trigger)],[Rockets,'rockets',_trigNorm(Rockets.DATA.trigger)],[Spacecraft,'spacecraft',_trigNorm(Spacecraft.DATA.trigger)],[Trucks,'trucks',_trigNorm(Trucks.DATA.trigger)],[Tractors,'tractors',_trigNorm(Tractors.DATA.trigger)],[Cranes,'cranes',_trigNorm(Cranes.DATA.trigger)],[Excavators,'excavators',_trigNorm(Excavators.DATA.trigger)],[Hybridcars,'hybridcars',_trigNorm(Hybridcars.DATA.trigger)],[Cartires,'cartires',_trigNorm(Cartires.DATA.trigger)],[Carengines,'carengines',_trigNorm(Carengines.DATA.trigger)],[Fuels,'fuels',_trigNorm(Fuels.DATA.trigger)],[Gasstations,'gasstations',_trigNorm(Gasstations.DATA.trigger)],[Highways,'highways',_trigNorm(Highways.DATA.trigger)],[Bridges,'bridges',_trigNorm(Bridges.DATA.trigger)],[Tunnels,'tunnels',_trigNorm(Tunnels.DATA.trigger)],[Seaports,'seaports',_trigNorm(Seaports.DATA.trigger)],[Airports,'airports',_trigNorm(Airports.DATA.trigger)],[Cities,'cities',_trigNorm(Cities.DATA.trigger)],[Villages,'villages',_trigNorm(Villages.DATA.trigger)],[Markets,'markets',_trigNorm(Markets.DATA.trigger)],[Malls,'malls',_trigNorm(Malls.DATA.trigger)],[Libraries,'libraries',_trigNorm(Libraries.DATA.trigger)],[Schoolplaces,'schoolplaces',_trigNorm(Schoolplaces.DATA.trigger)],[Hospitalplaces,'hospitalplaces',_trigNorm(Hospitalplaces.DATA.trigger)],[Mosquearchitecture,'mosquearchitecture',_trigNorm(Mosquearchitecture.DATA.trigger)],[Churcharchitecture,'churcharchitecture',_trigNorm(Churcharchitecture.DATA.trigger)],[Castles,'castles',_trigNorm(Castles.DATA.trigger)],[Pyramids,'pyramids',_trigNorm(Pyramids.DATA.trigger)],[Ancienttemples,'ancienttemples',_trigNorm(Ancienttemples.DATA.trigger)],[Zoos,'zoos',_trigNorm(Zoos.DATA.trigger)],[Waterfalls,'waterfalls',_trigNorm(Waterfalls.DATA.trigger)],[Caves,'caves',_trigNorm(Caves.DATA.trigger)],[Islands,'islands',_trigNorm(Islands.DATA.trigger)],[Arctic,'arctic',_trigNorm(Arctic.DATA.trigger)],[Antarctic,'antarctic',_trigNorm(Antarctic.DATA.trigger)],[Stampcollecting,'stampcollecting',_trigNorm(Stampcollecting.DATA.trigger)],[Coincollecting,'coincollecting',_trigNorm(Coincollecting.DATA.trigger)],[Origamihobby,'origamihobby',_trigNorm(Origamihobby.DATA.trigger)],[Jigsawpuzzles,'jigsawpuzzles',_trigNorm(Jigsawpuzzles.DATA.trigger)],[Boardgames,'boardgames',_trigNorm(Boardgames.DATA.trigger)],[Modelkits,'modelkits',_trigNorm(Modelkits.DATA.trigger)],[Postcardcollecting,'postcardcollecting',_trigNorm(Postcardcollecting.DATA.trigger)]];
const SPELL_VOCAB = Spell.vocabularyFromKB(KB).concat(Spell.vocabularyFromTexts((Mind.CONCEPTS||[]).flatMap(x=>[x.title].concat(x.keys||[])))).concat(Spell.vocabularyFromTexts((Understand.MEANINGS||[]).flatMap(m=>m.phrases||[])));
const DIALECT = {
'ايه': 'ما', 'ليه': 'لماذا', 'ازاي': 'كيف', 'امتي': 'متي', 'امتى': 'متي',
'فين': 'اين', 'كام': 'كم', 'عايز': 'اريد', 'عاوز': 'اريد', 'عايزه': 'اريد',
'دلوقتي': 'الان', 'عشان': 'لان', 'كده': 'هكذا', 'اوي': 'جدا', 'برضه': 'ايضا',
'لسه': 'ما زال', 'بقي': 'اصبح', 'كمان': 'ايضا', 'مين': 'من', 'ازيك': 'كيف حالك',
'عامل': 'كيف', 'اخبارك': 'حالك', 'اهلا': 'مرحبا', 'هلا': 'مرحبا',
'النهارده': 'اليوم', 'بكره': 'غدا', 'امبارح': 'امس', 'طب': 'حسنا',
'ماشي': 'حسنا', 'تمام': 'حسنا', 'حلو': 'جميل', 'وحش': 'سيء',
'علشان': 'لان', 'مش': 'لا', 'مفيش': 'لا يوجد',
'عندي': 'لدي', 'عندك': 'لديك', 'بتاع': 'خاص', 'بتاعي': 'خاص بي',
'قولي': 'قل لي', 'قلي': 'قل لي', 'وريني': 'ارني', 'هات': 'اعطني',
'نفسي': 'اريد', 'محتاج': 'احتاج', 'ساعدني': 'ساعدني',
'شو': 'ما', 'ليش': 'لماذا', 'كيفك': 'كيف حالك', 'وين': 'اين', 'ايمتى': 'متي',
'بدي': 'اريد', 'بدك': 'تريد', 'هلق': 'الان', 'هلأ': 'الان', 'كتير': 'جدا',
'منيح': 'جيد', 'هيك': 'هكذا', 'لسا': 'ما زال', 'كمان': 'ايضا', 'قديش': 'كم',
'شقد': 'كم', 'مشان': 'لان', 'كرمال': 'لان', 'يعطيك': 'شكرا', 'تسلم': 'شكرا',
'مبارح': 'امس', 'بكرا': 'غدا', 'اليوم': 'اليوم', 'شوي': 'قليلا', 'شويه': 'قليلا',
'زلمه': 'رجل', 'صبيه': 'فتاه', 'حكي': 'كلام', 'احكي': 'تكلم', 'خبرني': 'قل لي',
'وش': 'ما', 'شنو': 'ما', 'ليش': 'لماذا', 'شلونك': 'كيف حالك', 'شلون': 'كيف',
'ابي': 'اريد', 'ابغى': 'اريد', 'ابغي': 'اريد', 'ودي': 'اريد', 'الحين': 'الان',
'وايد': 'جدا', 'مره': 'جدا', 'زين': 'جيد', 'مو': 'لا', 'مب': 'لا', 'عشان': 'لان',
'كم': 'كم', 'متى': 'متي', 'وين': 'اين', 'باجر': 'غدا', 'امس': 'امس',
'يعطيك العافيه': 'شكرا', 'مشكور': 'شكرا', 'تكفى': 'من فضلك', 'يبه': 'يا',
'سالفه': 'قصه', 'سولف': 'تكلم', 'علمي': 'قل لي', 'علمني': 'علمني',
'شنو': 'ما', 'شكو': 'ما', 'ليش': 'لماذا', 'شلونك': 'كيف حالك', 'اريد': 'اريد',
'هسه': 'الان', 'هوايه': 'جدا', 'هواي': 'جدا', 'زين': 'جيد', 'مو': 'لا',
'باجر': 'غدا', 'البارحه': 'امس', 'شكد': 'كم', 'وين': 'اين', 'يمتى': 'متي',
'احجي': 'تكلم', 'كلي': 'قل لي', 'دزلي': 'اعطني', 'جيب': 'اعطني',
'شنو': 'ما', 'علاش': 'لماذا', 'كيفاش': 'كيف', 'لاباس': 'كيف حالك', 'فين': 'اين',
'بغيت': 'اريد', 'نحب': 'اريد', 'دابا': 'الان', 'تو': 'الان', 'بزاف': 'جدا',
'برشا': 'جدا', 'مزيان': 'جيد', 'باهي': 'جيد', 'ماشي': 'لا', 'شحال': 'كم',
'وقتاش': 'متي', 'غدوه': 'غدا', 'البارح': 'امس', 'هضر': 'تكلم', 'قولي': 'قل لي',
'عطيني': 'اعطني', 'صافي': 'حسنا', 'واخا': 'حسنا', 'صحيت': 'شكرا', 'يعيشك': 'شكرا',
'شنو': 'ما', 'ليه': 'لماذا', 'كيفك': 'كيف حالك', 'داير': 'اريد', 'عاوز': 'اريد',
'هسي': 'الان', 'شديد': 'جدا', 'كويس': 'جيد', 'مافي': 'لا يوجد', 'بكره': 'غدا',
'امس': 'امس', 'كم': 'كم', 'وين': 'اين', 'اشتي': 'اريد', 'ذلحين': 'الان',
'قوي': 'جدا', 'مليح': 'جيد', 'باهي': 'جيد', 'شني': 'ما', 'علاش': 'لماذا',
'نبي': 'اريد', 'توا': 'الان', 'هلبا': 'جدا', 'قداش': 'كم', 'امتى': 'متي',
'ارسن': 'ارسم', 'ارمس': 'ارسم', 'ارصم': 'ارسم', 'اعنل': 'اعمل', 'اعملل': 'اعمل',
'اكب': 'اكتب', 'اتكب': 'اكتب', 'اكتبب': 'اكتب', 'اشح': 'اشرح', 'اشرحح': 'اشرح',
'عياز': 'اريد', 'عاوذ': 'اريد', 'عايس': 'اريد', 'عيز': 'اريد', 'عاوزه': 'اريد',
'ازي': 'كيف', 'اذاي': 'كيف', 'اخبرك': 'حالك', 'مينن': 'من', 'سعدني': 'ساعدني',
'صووره': 'صوره', 'انهارده': 'اليوم', 'دلوقت': 'الان', 'امبرح': 'امس',
'برده': 'ايضا', 'برضو': 'ايضا', 'مافيش': 'لا يوجد', 'محتاح': 'احتاج',
'ايش': 'ما', 'مازا': 'ماذا', 'لمازا': 'لماذا',
'لخصلي': 'لخص لي', 'ترجملي': 'ترجم لي', 'احسبلي': 'احسب لي', 'قوللي': 'قل لي',
'تعالا': 'تعالي', 'اقري': 'اقرا', 'ابدء': 'ابدا', 'ازاكر': 'اذاكر', 'ابعث': 'ابعت',
'ابحت': 'ابحث', 'احزف': 'احذف', 'حزف': 'حذف', 'طقص': 'طقس', 'تمن': 'ثمن',
'دوا': 'دواء', 'الدهب': 'الذهب', 'دهب': 'ذهب', 'نصحيه': 'نصيحه', 'وضيفه': 'وظيفه',
'موبيل': 'موبايل', 'كميوتر': 'كمبيوتر', 'انترنط': 'انترنت',
'تطيبق': 'تطبيق', 'التطيبق': 'التطبيق',
};
const _normCache = new Map();
function norm(s) {
const key = String(s || '');
if (key.length <= 48 && _normCache.has(key)) return _normCache.get(key);
let t = key
.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
t = t.replace(/([\u0621-\u064a])\1{2,}/g, '$1').replace(/([\u0621-\u064a])\1(?=\s|$)/g, '$1');
t = t.split(' ').map(w => DIALECT[w] || w).join(' ').replace(/([\u0621-\u064a])\1{2,}/g, '$1').replace(/([\u0621-\u064a])\1(?=\s|$)/g, '$1');
if (key.length <= 48) { if (_normCache.size > 20000) _normCache.clear(); _normCache.set(key, t); }
return t;
}
const has = (t, arr) => arr.some(w => t.includes(norm(w)));
const num = s => { const v = parseFloat(String(s).replace(',', '.')); return Number.isFinite(v) ? v : null; };
const fmt = v => Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
const digits = s => String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function evalExpr(expr) {
const tokens = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**')
.match(/\d+\.?\d*|\*\*|[+\-*/()]/g);
if (!tokens || tokens.join('').length < expr.replace(/\s/g, '').length - 2) return null;
let i = 0;
const peek = () => tokens[i], next = () => tokens[i++];
function parseExpr() { let v = parseTerm(); while (peek() === '+' || peek() === '-') { const op = next(); const r = parseTerm(); v = op === '+' ? v + r : v - r; } return v; }
function parseTerm() { let v = parsePow(); while (peek() === '*' || peek() === '/') { const op = next(); const r = parsePow(); v = op === '*' ? v * r : v / r; } return v; }
function parsePow() { let v = parseAtom(); if (peek() === '**') { next(); v = Math.pow(v, parsePow()); } return v; }
function parseAtom() {
const tk = next();
if (tk === '(') { const v = parseExpr(); if (next() !== ')') throw 0; return v; }
if (tk === '-') return -parseAtom();
const v = parseFloat(tk); if (!Number.isFinite(v)) throw 0; return v;
}
try { const v = parseExpr(); return i === tokens.length && Number.isFinite(v) ? v : null; }
catch { return null; }
}
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
function math(t, rawIn) {
const raw = digits(rawIn).replace(/²/g, '^2').replace(/³/g, '^3');
let m;
const quadSrc = raw.replace(/\s/g, '').replace(/س/g, 'x');
m = quadSrc.match(/(-?\d*\.?\d*)x\^2([+-]\d*\.?\d*)?x?([+-]\d+\.?\d*)?=0/i);
if (m && quadSrc.includes('x^2')) {
const a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : num(m[1]);
const b = !m[2] ? 0 : m[2] === '+' ? 1 : m[2] === '-' ? -1 : num(m[2]);
const c = m[3] ? num(m[3]) : 0;
if (a === 0) return null;
const disc = b * b - 4 * a * c;
let out = `المعادلة: ${fmt(a)}x² ${b >= 0 ? '+' : '-'} ${fmt(Math.abs(b))}x ${c >= 0 ? '+' : '-'} ${fmt(Math.abs(c))} = 0\nالمميز Δ = ب² - 4أج = ${fmt(b)}² - 4×${fmt(a)}×${fmt(c)} = ${fmt(disc)}`;
if (disc < 0) return out + '\nالمميز سالب، فلا توجد حلول حقيقية.';
const r1 = (-b + Math.sqrt(disc)) / (2 * a), r2 = (-b - Math.sqrt(disc)) / (2 * a);
return out + (disc === 0
? `\nحل واحد مكرر: x = ${fmt(r1)}`
: `\nx = (-ب ± √Δ) ÷ 2أ\nالحلان: x = ${fmt(r1)} أو x = ${fmt(r2)}`);
}
m = quadSrc.match(/(-?\d*\.?\d*)x([+-]\d+\.?\d*)?=(-?\d+\.?\d*)/i);
if (m && /x/.test(quadSrc) && !quadSrc.includes('^')) {
let a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : num(m[1]);
const b = m[2] ? num(m[2]) : 0, c = num(m[3]);
if (a === 0) return 'المعادلة دي مفيهاش x فعليًا، راجعها تاني.';
const x = (c - b) / a;
return `نحل المعادلة خطوة خطوة:\n1) ننقل ${fmt(b)} للطرف التاني: ${fmt(a)}x = ${fmt(c)} - (${fmt(b)}) = ${fmt(c - b)}\n2) نقسم على ${fmt(a)}: x = ${fmt(c - b)} ÷ ${fmt(a)}\nالنتيجة: x = ${fmt(x)}`;
}
m = t.match(/(?:مضروب|عاملي)\s*(\d+)/) || raw.match(/(\d+)\s*!/);
if (m) {
const n = parseInt(m[1], 10);
if (n > 170) return 'الرقم كبير جدًا على الحساب المباشر.';
let f = 1; for (let i = 2; i <= n; i++) f *= i;
return `${n}! = ${Array.from({ length: n }, (_, i) => i + 1).join(' × ')} = ${fmt(f)}`;
}
m = t.match(/خصم\s*(\d+\.?\d*)\s*(?:%|في الميه)?.*?(?:علي|من|سعره?)\s*(\d+\.?\d*)/);
if (m) { const p = num(m[1]), v = num(m[2]), d = v * p / 100; return `الخصم = ${fmt(v)} × ${fmt(p)}% = ${fmt(d)}\nالسعر بعد الخصم = ${fmt(v)} - ${fmt(d)} = ${fmt(v - d)}`; }
m = t.match(/(?:زياده|زود|اضف)\s*(\d+\.?\d*)\s*(?:%|في الميه).*?(?:علي|الي)\s*(\d+\.?\d*)/);
if (m) { const p = num(m[1]), v = num(m[2]), d = v * p / 100; return `الزيادة = ${fmt(v)} × ${fmt(p)}% = ${fmt(d)}\nالناتج = ${fmt(v)} + ${fmt(d)} = ${fmt(v + d)}`; }
m = t.match(/(\d+\.?\d*)\s*(?:%|في الميه|بالمائه|بالمية).*?(?:من|في)\s*(\d+\.?\d*)/);
if (m) { const p = num(m[1]), v = num(m[2]); return `${fmt(p)}% من ${fmt(v)} = ${fmt(v)} × ${fmt(p)} ÷ 100 = ${fmt(v * p / 100)}`; }
const UNITS = [
[/كيلومتر|كيلو متر|كم\b/, 'متر', 1000], [/متر/, 'سنتيمتر', 100],
[/كيلو ?جرام|كيلو\b/, 'جرام', 1000], [/لتر/, 'ملليلتر', 1000],
[/ساعه|ساعات/, 'دقيقة', 60], [/دقيقه|دقائق/, 'ثانية', 60],
[/يوم|ايام/, 'ساعة', 24], [/اسبوع|اسابيع/, 'يوم', 7],
[/ميل/, 'كيلومتر', 1.60934], [/قدم/, 'سنتيمتر', 30.48],
];
if (has(t, ['حول', 'يساوي كم', 'فيها كم', 'كم'])) {
const LEN = { 'مليمتر': .001, 'سنتيمتر': .01, 'متر': 1, 'كيلومتر': 1000, 'كم': 1000, 'ميل': 1609.344, 'ياردة': .9144, 'قدم': .3048, 'بوصة': .0254 };
const lm = t.match(/(\d+\.?\d*)\s*(مليمتر|سنتيمتر|كيلومتر|كم|ميل|ياردة|ياردة|قدم|بوصة|متر)\s*(?:الي|إلى|الى|ل|في)\s*(مليمتر|سنتيمتر|كيلومتر|كم|ميل|ياردة|ياردة|قدم|بوصة|متر)/);
if (lm && LEN[lm[2]] && LEN[lm[3]]) {
const v = num(lm[1]) * LEN[lm[2]] / LEN[lm[3]];
return `${fmt(num(lm[1]))} ${lm[2]} = ${fmt(Math.round(v * 1000000) / 1000000)} ${lm[3]}`;
}
m = t.match(/(\d+\.?\d*)\s*([^\d]+)/);
if (m) {
const v = num(m[1]), rest = m[2];
for (const [re, to, factor] of UNITS) {
if (re.test(rest) && (rest.includes(norm(to)) || has(t, ['حول', 'فيها']))) {
return `${fmt(v)} × ${fmt(factor)} = ${fmt(v * factor)} ${to}`;
}
}
}
m = t.match(/(\d+\.?\d*)\s*درجه?\s*(?:مئويه|سيليزيوس).*?(?:فهرنهايت)/);
if (m) { const c = num(m[1]); return `${fmt(c)}° مئوية = ${fmt(c)} × 9/5 + 32 = ${fmt(c * 9 / 5 + 32)}° فهرنهايت`; }
}
m = t.match(/نسبه\s+(\d+\.?\d*)\s+من\s+(\d+\.?\d*)/);
if (m && num(m[2])) return `${fmt(num(m[1]))} من ${fmt(num(m[2]))} = ${fmt(num(m[1]))} ÷ ${fmt(num(m[2]))} × 100 = ${fmt(num(m[1]) / num(m[2]) * 100)}٪.`;
m = t.match(/محيط (?:الدايره|دايره).*?(\d+\.?\d*)/);
if (m) { const r = num(m[1]); return `محيط الدائرة = 2 × π × نق = 2 × 3.1416 × ${fmt(r)} = ${fmt(2 * Math.PI * r)} وحدة تقريبًا.`; }
m = t.match(/محيط (?:المربع|مربع).*?(\d+\.?\d*)/);
if (m) { const s = num(m[1]); return `محيط المربع = 4 × طول الضلع = 4 × ${fmt(s)} = ${fmt(4 * s)} وحدة.`; }
m = t.match(/محيط (?:المستطيل|مستطيل).*?(\d+\.?\d*)\D+(\d+\.?\d*)/);
if (m) { const a = num(m[1]), b = num(m[2]); return `محيط المستطيل = 2 × (الطول + العرض) = 2 × (${fmt(a)} + ${fmt(b)}) = ${fmt(2 * (a + b))} وحدة.`; }
m = t.match(/حجم (?:المكعب|مكعب).*?(\d+\.?\d*)/);
if (m) { const a = num(m[1]); return `حجم المكعب = الضلع³ = ${fmt(a)}³ = ${fmt(a ** 3)} وحدة مكعبة.`; }
m = t.match(/حجم (?:الكره|كره).*?(\d+\.?\d*)/);
if (m) { const r = num(m[1]); return `حجم الكرة = 4/3 × π × نق³ = 4/3 × 3.1416 × ${fmt(r)}³ = ${fmt(4 / 3 * Math.PI * r ** 3)} وحدة مكعبة تقريبًا.`; }
m = t.match(/حجم (?:الاسطوانه|اسطوانه).*?(\d+\.?\d*)\D+(\d+\.?\d*)/);
if (m) { const r = num(m[1]), h = num(m[2]); return `حجم الأسطوانة = π × نق² × الارتفاع = 3.1416 × ${fmt(r)}² × ${fmt(h)} = ${fmt(Math.PI * r * r * h)} وحدة مكعبة تقريبًا.`; }
if (has(t, ['فيثاغورس', 'الوتر'])) {
const ns = (raw.match(/\d+\.?\d*/g) || []).map(num);
if (ns.length >= 2) return `بنظرية فيثاغورس: الوتر = √( ${fmt(ns[0])}² + ${fmt(ns[1])}² ) = √${fmt(ns[0] ** 2 + ns[1] ** 2)} = ${fmt(Math.hypot(ns[0], ns[1]))}`;
}
m = t.match(/مساحه (?:الدايره|دايره).*?(\d+\.?\d*)/);
if (m) { const r = num(m[1]); return `مساحة الدائرة = π × نق² = 3.1416 × ${fmt(r)}² = ${fmt(Math.PI * r * r)} وحدة مربعة تقريبًا.`; }
m = t.match(/مساحه (?:المستطيل|مستطيل).*?(\d+\.?\d*)\D+(\d+\.?\d*)/);
if (m) { const a = num(m[1]), b = num(m[2]); return `مساحة المستطيل = الطول × العرض = ${fmt(a)} × ${fmt(b)} = ${fmt(a * b)} وحدة مربعة.`; }
m = t.match(/مساحه (?:المربع|مربع).*?(\d+\.?\d*)/);
if (m) { const a = num(m[1]); return `مساحة المربع = الضلع × نفسه = ${fmt(a)} × ${fmt(a)} = ${fmt(a * a)} وحدة مربعة.`; }
m = t.match(/مساحه (?:المثلث|مثلث).*?(\d+\.?\d*)\D+(\d+\.?\d*)/);
if (m) { const a = num(m[1]), b = num(m[2]); return `مساحة المثلث = ½ × القاعدة × الارتفاع = 0.5 × ${fmt(a)} × ${fmt(b)} = ${fmt(a * b / 2)} وحدة مربعة.`; }
m = t.match(/جذر تكعيبي\s*(\d+\.?\d*)/);
if (m) { const v = num(m[1]); return `الجذر التكعيبي لـ ${fmt(v)} = ${fmt(Math.cbrt(v))}`; }
m = t.match(/جذر\s*(\d+\.?\d*)/);
if (m) { const v = num(m[1]); return `الجذر التربيعي لـ ${fmt(v)} = ${fmt(Math.sqrt(v))}`; }
m = t.match(/(\d+\.?\d*)\s*(?:اس|قوه)\s*(\d+\.?\d*)/);
if (m) { const a = num(m[1]), b = num(m[2]); return `${fmt(a)} أس ${fmt(b)} = ${fmt(Math.pow(a, b))}`; }
if (has(t, ['قاسم مشترك', 'عامل مشترك'])) {
const ns = (raw.match(/\d+/g) || []).map(Number);
if (ns.length >= 2) return `أكبر قاسم مشترك بين ${ns[0]} و${ns[1]} هو ${gcd(ns[0], ns[1])}.`;
}
if (has(t, ['مضاعف مشترك'])) {
const ns = (raw.match(/\d+/g) || []).map(Number);
if (ns.length >= 2) return `أصغر مضاعف مشترك بين ${ns[0]} و${ns[1]} هو ${ns[0] * ns[1] / gcd(ns[0], ns[1])}.`;
}
m = t.match(/(?:هل|العدد)\s*(\d+)\s*(?:عدد\s*)?اولي/);
if (m) {
const n = parseInt(m[1], 10);
let prime = n > 1;
for (let i = 2; i * i <= n && prime; i++) if (n % i === 0) prime = false;
return prime ? `نعم، ${n} عدد أولي لأنه لا يقبل القسمة إلا على نفسه وعلى 1.` : `لا، ${n} ليس عددًا أوليًا.`;
}
m = raw.match(/(\d+)\s*\/\s*(\d+)\s*\+\s*(\d+)\s*\/\s*(\d+)/);
if (m) {
const [a, b, c, d] = m.slice(1).map(Number);
const n = a * d + c * b, den = b * d, g = gcd(n, den);
return `${a}/${b} + ${c}/${d} = ${n}/${den}${g > 1 ? ` = ${n / g}/${den / g}` : ''} = ${fmt(n / den)}`;
}
m = t.match(/سرعه.*?(\d+\.?\d*)\s*(?:كيلومتر|كم).*?(\d+\.?\d*)\s*(?:ساعه|ساعات)/);
if (m) { const d = num(m[1]), h = num(m[2]); return `السرعة = المسافة ÷ الزمن = ${fmt(d)} ÷ ${fmt(h)} = ${fmt(d / h)} كم/ساعة.`; }
if (has(t, ['متوسط', 'المعدل', 'وسيط'])) {
const ns = (raw.match(/\d+\.?\d*/g) || []).map(num).filter(v => v !== null);
if (ns.length >= 2) {
const s = ns.reduce((a, b) => a + b, 0);
const sorted = [...ns].sort((a, b) => a - b);
const med = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
return `المجموع = ${ns.map(fmt).join(' + ')} = ${fmt(s)}\nالمتوسط = ${fmt(s)} ÷ ${ns.length} = ${fmt(s / ns.length)}\nالوسيط = ${fmt(med)}`;
}
}
const expr = raw.replace(/[^\d+\-*/().×÷^ ]/g, ' ').trim();
if (/\d/.test(expr) && /[+\-*/×÷^]/.test(expr)) {
const v = evalExpr(expr);
if (v !== null) return `${expr.replace(/\s+/g, ' ')} = ${fmt(v)}`;
}
m = t.match(/(\d+\.?\d*)\s*(زايد|زائد|جمع|\+)\s*(\d+\.?\d*)/);
if (m) return `${m[1]} + ${m[3]} = ${fmt(num(m[1]) + num(m[3]))}`;
m = t.match(/(\d+\.?\d*)\s*(ناقص|طرح|-)\s*(\d+\.?\d*)/);
if (m) return `${m[1]} - ${m[3]} = ${fmt(num(m[1]) - num(m[3]))}`;
m = t.match(/(\d+\.?\d*)\s*(علي|على|قسمه|÷)\s*(\d+\.?\d*)/);
if (m && num(m[3]) !== 0) return `${m[1]} ÷ ${m[3]} = ${fmt(num(m[1]) / num(m[3]))}`;
m = t.match(/(\d+\.?\d*)\s*(في|ضرب|×)\s*(\d+\.?\d*)/);
if (m && has(t, ['احسب', 'كم', 'يساوي', 'ناتج'])) return `${m[1]} × ${m[3]} = ${fmt(num(m[1]) * num(m[3]))}`;
return null;
}
function code(t) {
if (!has(t, ['كود', 'برنامج', 'صفحه', 'داله', 'سكربت', 'تطبيق', 'موقع', 'بايثون', 'python', 'جافا سكريبت', 'javascript', 'html', 'css']) && !/(^| )زر( |$)/.test(t) && !has(t, ['اله حاسبه', 'حجر ورقه مقص', 'قائمه مهام', 'ساعه رقميه', 'كلمه مرور', 'فيبوناتشي', 'تسجيل دخول', 'شريط تنقل', 'بطاقه منتج', 'عد تنازلي', 'رسم بياني', 'عكس نص', 'عد كلمات'])) return null;
if (has(t, ['مش بيشتغل', 'مش شغال', 'فيه خطا', 'بيطلع خطا']) && !/```|def |function |print\(|console\./.test(t)) {
return 'ابعتلي الكود نفسه ورسالة الخطأ زي ما ظهرت حبيبي ♥️، وأنا أحدد مكان الغلطة وأصلحها معاك خطوة خطوة. لحد ما تبعته، راجع: الأقواس مقفولة؟ المسافات البادئة ثابتة؟ أسماء المتغيرات مكتوبة صح؟';
}
const lang = has(t, ['بايثون', 'python']) ? 'python'
: has(t, ['جافا سكريبت', 'javascript', 'js']) ? 'js'
: has(t, ['css', 'تنسيق']) ? 'css' : 'html';
const rangeM = t.match(/(?:يطبع|اطبع|طباعه|print)[^0-9]{0,30}?(?:من\s*)?(\d+)\s*(?:ل|الى|إلى|حتي|حتى|-)\s*(\d+)/);
if (rangeM && (lang === 'python' || lang === 'js')) {
const a = parseInt(rangeM[1], 10), b = parseInt(rangeM[2], 10);
return lang === 'python'
? '```python\nfor i in range(' + a + ', ' + (b + 1) + '):\n    print(i)\n```\nالحلقة بتبدأ من ' + a + ' وبتقف قبل ' + (b + 1) + '، فآخر رقم مطبوع هو ' + b + '.'
: '```js\nfor (let i = ' + a + '; i <= ' + b + '; i++) {\n  console.log(i);\n}\n```';
}
if (has(t, ['يجمع رقمين', 'جمع رقمين', 'يجمع عددين', 'جمع عددين'])) {
return lang === 'python'
? '```python\ndef add(a, b):\n    return a + b\n\nprint(add(3, 5))  # 8\n```\nالدالة بتاخد رقمين وترجع مجموعهم.'
: '```js\nfunction add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 5)); // 8\n```\nالدالة بتاخد رقمين وترجع مجموعهم.';
}
if (has(t, ['اله حاسبه', 'حاسبه'])) {
return lang === 'python'
? '```python\n# آلة حاسبة بسيطة\ndef calc(a, op, b):\n    if op == "+": return a + b\n    if op == "-": return a - b\n    if op == "*": return a * b\n    if op == "/": return a / b if b != 0 else "لا يمكن القسمة على صفر"\n    return "عملية غير معروفة"\n\nprint(calc(10, "+", 5))  # 15\n```'
: '```html\n<input id="a" type="number"> <select id="op"><option>+</option><option>-</option><option>*</option><option>/</option></select> <input id="b" type="number">\n<button onclick="calc()">احسب</button> <span id="r"></span>\n<script>\nfunction calc(){\n  const a=+document.getElementById("a").value, b=+document.getElementById("b").value, op=document.getElementById("op").value;\n  const v = op==="+"?a+b : op==="-"?a-b : op==="*"?a*b : (b!==0?a/b:"لا يمكن القسمة على صفر");\n  document.getElementById("r").textContent = "= " + v;\n}\n<\/script>\n```';
}
if (has(t, ['مهام', 'todo', 'قائمه مهام'])) {
return '```html\n<input id="t" placeholder="مهمة جديدة"> <button onclick="add()">أضف</button>\n<ul id="list"></ul>\n<script>\nfunction add(){\n  const v=document.getElementById("t").value.trim(); if(!v) return;\n  const li=document.createElement("li"); li.textContent=v;\n  li.onclick=()=>li.style.textDecoration="line-through";\n  document.getElementById("list").appendChild(li);\n  document.getElementById("t").value="";\n}\n<\/script>\n```\nاضغط على أي مهمة لشطبها عند إنجازها.';
}
if (has(t, ['حجر ورقه مقص', 'حجر ورقة مقص'])) {
return '```js\nconst choices = ["حجر", "ورقة", "مقص"];\nfunction play(me) {\n  const pc = choices[Math.floor(Math.random() * 3)];\n  if (me === pc) return "تعادل! الكمبيوتر اختار " + pc;\n  const win = (me==="حجر"&&pc==="مقص")||(me==="ورقة"&&pc==="حجر")||(me==="مقص"&&pc==="ورقة");\n  return (win ? "كسبت 🎉" : "خسرت") + " — الكمبيوتر اختار " + pc;\n}\nconsole.log(play("حجر"));\n```';
}
if (has(t, ['لعبه', 'تخمين'])) {
return lang === 'python'
? '```python\nimport random\nsecret = random.randint(1, 100)\nwhile True:\n    guess = int(input("خمّن رقمًا من 1 إلى 100: "))\n    if guess == secret:\n        print("صح! كسبت 🎉"); break\n    print("أكبر" if guess < secret else "أصغر")\n```'
: '```js\nconst secret = Math.floor(Math.random() * 100) + 1;\nlet guess;\nwhile (guess !== secret) {\n  guess = Number(prompt("خمّن رقمًا من 1 إلى 100"));\n  alert(guess === secret ? "صح! كسبت 🎉" : guess < secret ? "أكبر" : "أصغر");\n}\n```';
}
if (has(t, ['عداد', 'counter'])) {
return '```html\n<h1 id="n">0</h1>\n<button onclick="n++;show()">+ زوّد</button>\n<button onclick="n--;show()">- قلّل</button>\n<script>\nlet n = 0;\nfunction show(){ document.getElementById("n").textContent = n; }\n<\/script>\n```';
}
if (has(t, ['ساعه رقميه', 'ساعه', 'وقت مباشر'])) {
return '```html\n<h1 id="clock"></h1>\n<script>\nfunction tick(){\n  document.getElementById("clock").textContent =\n    new Date().toLocaleTimeString("ar-EG");\n}\ntick(); setInterval(tick, 1000);\n<\/script>\n```';
}
if (has(t, ['كلمه مرور', 'كلمات مرور', 'باسورد'])) {
return lang === 'python'
? '```python\nimport random, string\nchars = string.ascii_letters + string.digits + "!@#$%"\npassword = "".join(random.choice(chars) for _ in range(16))\nprint(password)\n```'
: '```js\nfunction makePassword(len = 16) {\n  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";\n  let out = "";\n  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];\n  return out;\n}\nconsole.log(makePassword());\n```';
}
if (has(t, ['فيبوناتشي', 'fibonacci'])) {
return lang === 'js'
? '```js\nfunction fib(n) {\n  const seq = [0, 1];\n  for (let i = 2; i < n; i++) seq.push(seq[i-1] + seq[i-2]);\n  return seq.slice(0, n);\n}\nconsole.log(fib(10)); // 0,1,1,2,3,5,8,13,21,34\n```'
: '```python\ndef fib(n):\n    seq = [0, 1]\n    for i in range(2, n):\n        seq.append(seq[i-1] + seq[i-2])\n    return seq[:n]\n\nprint(fib(10))  # 0,1,1,2,3,5,8,13,21,34\n```';
}
if (has(t, ['عكس نص', 'اعكس الكلمه', 'قلب النص'])) {
return lang === 'python'
? '```python\ntext = input("اكتب النص: ")\nprint(text[::-1])\n```'
: '```js\nfunction reverseText(s) {\n  return s.split("").reverse().join("");\n}\nconsole.log(reverseText("AIMO")); // OIMIA\n```';
}
if (has(t, ['عد كلمات', 'عدد الكلمات'])) {
return lang === 'python'
? '```python\ntext = input("اكتب النص: ")\nwords = text.split()\nprint("عدد الكلمات:", len(words))\n```'
: '```js\nfunction countWords(s) {\n  return s.trim().split(/\\s+/).filter(Boolean).length;\n}\nconsole.log(countWords("أهلا بيك في AIMO")); // 4\n```';
}
if (has(t, ['عدد اولي', 'الاعداد الاوليه']) && lang === 'python') {
return '```python\ndef is_prime(n):\n    if n < 2: return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0: return False\n    return True\n\nprint([n for n in range(2, 50) if is_prime(n)])\n```';
}
if (has(t, ['قراءه ملف', 'اقرا ملف', 'ملف نصي']) && lang === 'python') {
return '```python\n# قراءة ملف نصي وطباعة سطوره مرقمة\nwith open("data.txt", encoding="utf-8") as f:\n    for i, line in enumerate(f, 1):\n        print(i, line.strip())\n```';
}
if (has(t, ['تسجيل دخول', 'نموذج دخول', 'فورم'])) {
return '```html\n<form onsubmit="event.preventDefault();alert(\'أهلًا بيك!\')">\n  <input type="email" placeholder="البريد الإلكتروني" required><br><br>\n  <input type="password" placeholder="كلمة المرور" required><br><br>\n  <button>تسجيل الدخول</button>\n</form>\n<style>\ninput,button{padding:12px;border-radius:12px;border:1px solid #6366f1;font-size:16px}\nbutton{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;cursor:pointer}\n</style>\n```';
}
if (has(t, ['شريط تنقل', 'قائمه علويه', 'navbar', 'نافبار'])) {
return '```html\n<nav class="bar">\n  <b>AIMO AI</b>\n  <a href="#">الرئيسية</a><a href="#">الخدمات</a><a href="#">تواصل معنا</a>\n</nav>\n<style>\n.bar{display:flex;gap:22px;align-items:center;background:#0b1026;color:#fff;\n  padding:14px 22px;border-bottom:1px solid #6366f1}\n.bar a{color:#93c5fd;text-decoration:none}\n.bar a:hover{color:#fff}\n</style>\n```';
}
if (has(t, ['بطاقه منتج', 'كارت منتج', 'بطاقه'])) {
return '```html\n<div class="card">\n  <h3>اسم المنتج</h3>\n  <p>وصف قصير للمنتج ومميزاته.</p>\n  <b class="price">199 جنيه</b>\n  <button>اشتري الآن</button>\n</div>\n<style>\n.card{width:260px;background:#0b1026;color:#fff;border:1px solid #6366f1;\n  border-radius:20px;padding:22px;box-shadow:0 0 24px rgba(99,102,241,.35)}\n.price{color:#38bdf8;font-size:22px}\n.card button{display:block;margin-top:14px;width:100%;padding:12px;border:0;\n  border-radius:999px;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;cursor:pointer}\n</style>\n```';
}
if (has(t, ['عد تنازلي', 'مؤقت', 'تايمر'])) {
return '```html\n<h1 id="t">10</h1>\n<script>\nlet s = 10;\nconst timer = setInterval(() => {\n  s--;\n  document.getElementById("t").textContent = s > 0 ? s : "خلص الوقت! ⏰";\n  if (s <= 0) clearInterval(timer);\n}, 1000);\n<\/script>\n```';
}
if (has(t, ['رسم بياني', 'تشارت', 'اعمده بيانيه'])) {
return '```html\n<canvas id="c" width="420" height="260"></canvas>\n<script>\nconst data = [40, 90, 65, 130, 80];\nconst ctx = document.getElementById("c").getContext("2d");\ndata.forEach((v, i) => {\n  ctx.fillStyle = "#6366f1";\n  ctx.fillRect(30 + i * 78, 240 - v * 1.6, 52, v * 1.6);\n  ctx.fillStyle = "#fff";\n  ctx.fillText(v, 48 + i * 78, 232 - v * 1.6);\n});\n<\/script>\n```';
}
if (/(^| )زر( |$)/.test(t) || has(t, ['button'])) {
return '```html\n<button class="neon">اضغط هنا</button>\n<style>\n.neon{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;border:0;\n  padding:12px 28px;border-radius:999px;font-size:18px;cursor:pointer;\n  box-shadow:0 0 18px rgba(99,102,241,.7)}\n.neon:hover{transform:scale(1.05)}\n</style>\n```';
}
if (lang === 'python') {
return '```python\n# برنامج بايثون بسيط\nname = input("اسمك إيه؟ ")\nprint(f"أهلًا بيك يا {name} في AIMO")\n\nfor i in range(1, 6):\n    print(i, i * i)\n```\nقولي عايز البرنامج يعمل إيه بالظبط (آلة حاسبة، لعبة، فيبوناتشي...) وأنا أظبطه لك.';
}
if (lang === 'js') {
return '```js\n// دالة تجمع قائمة أرقام وترجع المتوسط\nfunction average(nums) {\n  const sum = nums.reduce((a, b) => a + b, 0);\n  return sum / nums.length;\n}\nconsole.log(average([10, 20, 30])); // 20\n```';
}
if (lang === 'css') {
return '```css\nbody{background:#04061a;color:#fff;font-family:sans-serif;text-align:center}\n.card{background:rgba(255,255,255,.06);border:1px solid rgba(99,102,241,.5);\n  border-radius:20px;padding:24px;box-shadow:0 0 24px rgba(99,102,241,.35)}\n```';
}
return '```html\n<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head><meta charset="utf-8"><title>صفحتي</title>\n<style>body{background:#04061a;color:#fff;font-family:sans-serif;text-align:center;padding:40px}\nh1{background:linear-gradient(90deg,#38bdf8,#a78bfa);-webkit-background-clip:text;color:transparent}</style></head>\n<body>\n  <h1>أهلًا بيك في صفحتي</h1>\n  <p>دي صفحة بداية، قولي عايز تضيف فيها إيه.</p>\n</body>\n</html>\n```';
}
function summarize(text, maxSentences = 3) {
const sentences = String(text).replace(/\s+/g, ' ').match(/[^.!؟?。]+[.!؟?。]?/g) || [];
const clean = sentences.map(s => s.trim()).filter(s => s.length > 15);
if (clean.length <= maxSentences) return clean.join(' ');
const freq = {};
norm(text).split(' ').forEach(w => { if (w.length > 3) freq[w] = (freq[w] || 0) + 1; });
const scored = clean.map((s, i) => ({
s, i, score: norm(s).split(' ').reduce((a, w) => a + (freq[w] || 0), 0) / Math.sqrt(s.length)
})).sort((a, b) => b.score - a.score).slice(0, maxSentences).sort((a, b) => a.i - b.i);
return scored.map(x => x.s).join(' ');
}
const COLORS = { 'ازرق': '#2563eb', 'احمر': '#ef4444', 'اخضر': '#22c55e', 'اصفر': '#eab308', 'بنفسجي': '#8b5cf6', 'وردي': '#ec4899', 'برتقالي': '#f97316', 'اسود': '#111827', 'ابيض': '#f8fafc', 'سماوي': '#38bdf8', 'دهبي': '#f59e0b', 'ذهبي': '#f59e0b' };
function svgImage(t) {
t = norm(t);
if (has(t, ['اتعلم الرسم', 'تعلم الرسم', 'ازاي ارسم', 'احسن رسمي'])) return null; 
if (!has(t, ['صوره', 'ارسم', 'رسم', 'خلفيه', 'image', 'draw', 'wallpaper'])) return null;
if (has(t, ['بياني', 'chart'])) return null; 
let seed = 2166136261;
for (let i = 0; i < t.length; i++) seed = Math.imul(seed ^ t.charCodeAt(i), 16777619);
let state = seed >>> 0;
const rnd = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
const rr = (a, b) => a + rnd() * (b - a);
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const n = v => Math.round(v * 10) / 10;
const uid = 'a' + (seed >>> 0).toString(36);
const shade = (hex, amt) => {
const c = [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + amt)));
return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
};
let main = '#6366f1', mainChosen = false;
for (const [name, hex] of Object.entries(COLORS)) if (t.includes(norm(name))) { main = hex; mainChosen = true; break; }
if (!mainChosen) {
const en = { blue: '#2563eb', red: '#ef4444', green: '#22c55e', yellow: '#eab308', purple: '#8b5cf6', pink: '#ec4899', orange: '#f97316', gold: '#f59e0b', teal: '#14b8a6' };
for (const [name, hex] of Object.entries(en)) if (t.includes(name)) { main = hex; mainChosen = true; break; }
}
const STYLE_WORDS = [
['neon', ['نيون', 'neon']],
['anime', ['انمي', 'أنمي', 'anime']],
['watercolor', ['مائي', 'الوان مائيه', 'ألوان مائية', 'watercolor']],
['pixel', ['بكسل', 'بيكسل', 'pixel']],
['golden', ['ذهبي', 'دهبي', 'golden']],
['minimal', ['بسيط', 'مينيمال', 'minimal']],
['cartoon', ['كرتوني', 'كرتون', 'cartoon']],
['natural', ['طبيعي', 'واقعي', 'natural']],
];
const aspect = has(t, ['ستوري', 'طولي', 'طوليه', '9:16', 'story', 'portrait']) ? 'story'
: has(t, ['مربع', 'مربعه', 'انستجرام', 'انستغرام', '1:1', 'square']) ? 'square' : 'wide';
const PROPS = [
['balloons', ['بالونات', 'بالونه', 'بالون'], 'بالونات ملونة'],
['rainbow', ['قوس قزح', 'قوس المطر', 'rainbow'], 'قوس قزح'],
['lanterns', ['فوانيس', 'فانوس', 'lantern'], 'فوانيس مضيئة'],
['fireworks', ['العاب ناريه', 'ألعاب نارية', 'fireworks'], 'ألعاب نارية'],
['hearts', ['قلوب', 'قلب احمر', 'hearts'], 'قلوب حمراء'],
['roses', ['ورود', 'ورد احمر', 'roses'], 'ورود'],
['stars', ['نجوم كتير', 'نجوم كثيره', 'مليانه نجوم', 'stars'], 'نجوم لامعة'],
].filter(([, words]) => has(t, words));
let style = null, styleAt = Infinity;
for (const [name, words] of STYLE_WORDS)
for (const w of words) {
const at = t.indexOf(norm(w));
if (at >= 0 && at < styleAt) { style = name; styleAt = at; }
}
const CHAR_WORDS = {
'ولد': 'boy', 'ولدا': 'boy', 'طفل': 'boy', 'طفلا': 'boy', 'صبي': 'boy', 'boy': 'boy', 'kid': 'boy', 'child': 'boy',
'بنت': 'girl', 'بنتا': 'girl', 'طفله': 'girl', 'فتاه': 'girl', 'girl': 'girl',
'رجل': 'man', 'رجلا': 'man', 'شاب': 'man', 'man': 'man',
'امراه': 'woman', 'مراه': 'woman', 'ست': 'woman', 'سيده': 'woman', 'woman': 'woman',
'روبوت': 'robot', 'robot': 'robot',
'قط': 'cat', 'قطه': 'cat', 'cat': 'cat',
'كلب': 'dog', 'dog': 'dog',
'شخص': 'person', 'person': 'person',
'حصان': 'horse', 'خيل': 'horse', 'horse': 'horse',
'اسد': 'lion', 'lion': 'lion',
'عصفور': 'bird', 'طائر': 'bird', 'طير': 'bird', 'bird': 'bird',
'تنين': 'dragon', 'dragon': 'dragon',
'جمل': 'camel', 'camel': 'camel',
'فيل': 'elephant', 'elephant': 'elephant',
'سمكه': 'fish', 'سمك': 'fish', 'fish': 'fish',
'قهوه': 'coffee', 'فنجان': 'coffee', 'coffee': 'coffee',
'فراشه': 'butterfly', 'butterfly': 'butterfly',
'شخصيه': 'generic', 'character': 'generic',
};
const characters = [];
for (const rawToken of t.split(' ')) {
const variants = [rawToken, rawToken.replace(/^ال/, ''), rawToken.replace(/^وال/, ''), rawToken.replace(/^و/, '')];
const type = variants.map(v => CHAR_WORDS[v]).find(Boolean);
if (type && !characters.includes(type)) characters.push(type);
}
const charList = characters
.filter(c => c !== 'generic' || characters.length === 1)
.map(c => c === 'generic' ? 'person' : c)
.slice(0, 3);
const CHAR_LABEL = { boy: 'ولد', girl: 'بنت', man: 'رجل', woman: 'امرأة', robot: 'روبوت', cat: 'قط', dog: 'كلب', person: 'شخصية', horse: 'حصان', lion: 'أسد', bird: 'عصفور', dragon: 'تنين', camel: 'جمل', elephant: 'فيل', fish: 'سمكة', coffee: 'فنجان قهوة', butterfly: 'فراشة' };
const kind =
has(t, ['اهرامات', 'أهرامات', 'هرم', 'ابو الهول', 'pyramid']) ? 'pyramids' :
has(t, ['قطار', 'سكه حديد', 'train']) ? 'train' :
has(t, ['اعماق', 'تحت الماء', 'تحت الميه', 'شعاب', 'غواصه', 'underwater']) ? 'underwater' :
has(t, ['مدينه مستقبليه', 'مدينه', 'city']) ? 'city' :
has(t, ['طائره', 'طياره', 'مطار', 'plane', 'airport']) ? 'plane' :
has(t, ['سوق شعبي', 'بازار', 'محلات', 'market']) ? 'market' :
has(t, ['حديقه ورد', 'حديقه', 'جنينه', 'بستان', 'فراشات', 'garden']) ? 'garden' :
has(t, ['مختبر', 'معمل علوم', 'تجارب علميه', 'laboratory']) ? 'laboratory' :
has(t, ['ميناء', 'مرسى', 'قوارب صيد', 'harbor']) ? 'harbor' :
has(t, ['ورشه', 'نجار', 'حداد', 'workshop']) ? 'workshop' :
has(t, ['مكتبه', 'كتب كثيره', 'رفوف كتب', 'library']) ? 'library' :
has(t, ['ملعب', 'استاد', 'مباراه', 'كوره قدم', 'stadium']) ? 'stadium' :
has(t, ['سياره', 'عربيه رياضيه', 'عربيه', 'car']) ? 'car' :
has(t, ['شلال', 'waterfall']) ? 'waterfall' :
has(t, ['جزيره', 'نخيل', 'island']) ? 'island' :
has(t, ['قلعه', 'برج قديم', 'castle']) ? 'castle' :
has(t, ['بركان', 'volcano']) ? 'volcano' :
has(t, ['خريف', 'اوراق متساقطه', 'autumn']) ? 'autumn' :
has(t, ['اعماق', 'تحت الماء', 'تحت الميه', 'شعاب', 'underwater']) ? 'underwater' :
has(t, ['متدرجه', 'تدرج لوني', 'خلفيه الوان', 'gradient']) ? 'gradient' :
has(t, ['بحر', 'شاطئ', 'موج', 'sea', 'beach']) ? 'sea' :
has(t, ['مدينه', 'عمارات', 'city']) ? 'city' :
has(t, ['غابه', 'شجره', 'اشجار', 'forest', 'tree']) ? 'forest' :
has(t, ['فضاء', 'كوكب', 'مجره', 'space', 'planet']) ? 'space' :
has(t, ['جبل', 'جبال', 'mountain']) ? 'mountain' :
has(t, ['قمر', 'ليل', 'نجوم', 'moon', 'night']) ? 'moon' :
has(t, ['شمس', 'غروب', 'شروق', 'sun', 'sunset']) ? 'sun' :
has(t, ['قلب', 'heart']) ? 'heart' :
has(t, ['صحراء', 'صحرا', 'رمال', 'كثبان', 'جمل', 'desert', 'camel']) ? 'desert' :
has(t, ['مطر', 'ممطر', 'rain']) ? 'rain' :
has(t, ['ثلج', 'شتاء', 'جليد', 'snow', 'winter']) ? 'snow' :
has(t, ['نهر', 'river']) ? 'river' :
has(t, ['مزرعه', 'حقل', 'ريف', 'farm']) ? 'farm' :
has(t, ['مسجد', 'مئذنه', 'قبه', 'mosque']) ? 'mosque' :
has(t, ['صاروخ', 'rocket']) ? 'rocket' :
has(t, ['مدرسه', 'كتاب', 'تعليم', 'school']) ? 'school' :
has(t, ['مربع', 'square']) ? 'square' :
has(t, ['مثلث', 'triangle']) ? 'triangle' :
has(t, ['نجمه', 'star']) ? 'star' :
has(t, ['ورد', 'زهور', 'ورده', 'flower']) ? 'flowers' : 'orb';
let tod = null;
if (has(t, ['غروب', 'مغرب', 'شروق', 'sunset', 'sunrise', 'dusk'])) tod = 'sunset';
else if (has(t, ['ليل', 'بالليل', 'منتصف الليل', 'night', 'midnight'])) tod = 'night';
else if (has(t, ['نهار', 'صباح', 'ظهر', 'day', 'morning', 'noon'])) tod = 'day';
const todExplicit = !!tod;
if (!tod) tod = ['space', 'moon', 'city', 'mosque', 'rocket', 'heart', 'orb'].includes(kind) ? 'night'
: kind === 'sun' ? 'sunset' : 'day';
if (kind === 'space' || kind === 'rocket') tod = 'night';
if (kind === 'stadium' && !todExplicit) tod = 'night';
if (kind === 'moon' && tod === 'day') tod = 'night';
if (style === 'neon' && kind !== 'sun' && !(todExplicit && tod === 'day')) tod = 'night';
const PAL = {
day: { sky: ['#2f9be8', '#7dd3fc', '#e0f2fe'], cloud: '#ffffff', cloudOp: .92, bird: 'rgba(30,41,59,.55)', hillFar: '#7fb98a', hillNear: '#3f8f57', ground: ['#4caf6d', '#1e6b3c'], water: ['#4cc3f7', '#0369a1'], starOp: 0 },
sunset: { sky: ['#2e1065', '#c2410c', '#fbbf24'], cloud: '#fecdd3', cloudOp: .5, bird: 'rgba(30,10,40,.75)', hillFar: '#6d4c7d', hillNear: '#3b2a52', ground: ['#5b4a68', '#241a38'], water: ['#7c3aed', '#0c2d4d'], starOp: .45 },
night: { sky: ['#020617', '#101a3a', '#1e1b4b'], cloud: '#3b4a6b', cloudOp: .45, bird: 'rgba(226,232,240,.35)', hillFar: '#1c2b45', hillNear: '#0f1d2e', ground: ['#17301f', '#08150d'], water: ['#155e8a', '#06263f'], starOp: 1 },
}[tod];
if (kind === 'rain') { PAL.sky = tod === 'night' ? ['#0b1220', '#1e293b', '#334155'] : ['#475569', '#64748b', '#94a3b8']; PAL.cloud = '#334155'; PAL.cloudOp = .95; }
if (kind === 'snow' && tod === 'day') { PAL.sky = ['#7fb2e0', '#b8d4f0', '#eef6ff']; }
if (style === 'neon') {
PAL.sky = PAL.sky.map(c => shade(c, -34));
PAL.cloud = shade(PAL.cloud, -40);
PAL.cloudOp = Math.min(PAL.cloudOp, .4);
PAL.starOp = Math.max(PAL.starOp, .85);
}
const litProb = style === 'neon' ? .72 : tod === 'night' ? .72 : tod === 'sunset' ? .5 : .16;
const stars = (count, maxY = 330, op = 1) => Array.from({ length: count }, () => {
const x = rr(4, 796), y = rr(4, maxY), r = rr(.7, 2.6);
return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#fff" opacity="${n(rr(.35, 1) * op)}"/>`;
}).join('');
const sparkles = (count, x0 = 30, x1 = 770, y0 = 30, y1 = 430, color = '#fde68a', op = .9) =>
Array.from({ length: count }, () => {
const x = rr(x0, x1), y = rr(y0, y1), s = rr(4, 10);
return `<path d="M${n(x)} ${n(y - s)} Q${n(x + s * .18)} ${n(y - s * .18)} ${n(x + s)} ${n(y)} Q${n(x + s * .18)} ${n(y + s * .18)} ${n(x)} ${n(y + s)} Q${n(x - s * .18)} ${n(y + s * .18)} ${n(x - s)} ${n(y)} Q${n(x - s * .18)} ${n(y - s * .18)} ${n(x)} ${n(y - s)}Z" fill="${color}" opacity="${n(rr(.4, 1) * op)}"/>`;
}).join('');
const clouds = (count, yMax = 190, color = PAL.cloud, op = PAL.cloudOp, scale = 1) =>
Array.from({ length: count }, () => {
const x = rr(40, 760), y = rr(38, yMax), s = rr(.65, 1.25) * scale;
return `<g fill="${color}" opacity="${n(op * rr(.7, 1))}"><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(58 * s)}" ry="${n(19 * s)}"/><ellipse cx="${n(x - 34 * s)}" cy="${n(y + 5 * s)}" rx="${n(36 * s)}" ry="${n(14 * s)}"/><ellipse cx="${n(x + 36 * s)}" cy="${n(y + 4 * s)}" rx="${n(40 * s)}" ry="${n(15 * s)}"/><ellipse cx="${n(x + 4 * s)}" cy="${n(y - 13 * s)}" rx="${n(34 * s)}" ry="${n(16 * s)}"/></g>`;
}).join('');
const birds = (count, color = PAL.bird) => Array.from({ length: count }, () => {
const x = rr(60, 720), y = rr(55, 215), s = rr(9, 17);
return `<path d="M${n(x - s)} ${n(y)} Q${n(x - s * .45)} ${n(y - s * .62)} ${n(x)} ${n(y)} Q${n(x + s * .45)} ${n(y - s * .62)} ${n(x + s)} ${n(y)}" fill="none" stroke="${color}" stroke-width="${n(s * .16)}" stroke-linecap="round"/>`;
}).join('');
const shadow = (cx, cy, rx, op = .28) =>
`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(rx * .16)}" fill="#000" opacity="${op}"/>`;
const sunAt = (x, y, r) => {
let rays = '';
for (let i = 0; i < 12; i++) {
const a = i * Math.PI / 6 + rr(-.04, .04), r1 = r * 1.18, r2 = r * rr(1.42, 1.62);
rays += `<line x1="${n(x + Math.cos(a) * r1)}" y1="${n(y + Math.sin(a) * r1)}" x2="${n(x + Math.cos(a) * r2)}" y2="${n(y + Math.sin(a) * r2)}" stroke="#fbbf24" stroke-width="${n(r * .09)}" stroke-linecap="round" opacity=".65"/>`;
}
return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2.5)}" fill="url(#${uid}glow)"/>${rays}<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${uid}warm)"/><circle cx="${n(x - r * .3)}" cy="${n(y - r * .32)}" r="${n(r * .34)}" fill="#fff7cc" opacity=".8"/>`;
};
const moonAt = (x, y, r) =>
`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2.4)}" fill="url(#${uid}glow)"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${uid}moon)"/>` +
[[-.32, -.18, .16], [.22, .08, .12], [-.05, .38, .1], [.38, -.34, .09], [-.48, .28, .08]]
.map(([dx, dy, dr]) => `<circle cx="${n(x + dx * r)}" cy="${n(y + dy * r)}" r="${n(dr * r)}" fill="#d9d3ae" opacity=".65"/>`).join('') +
`<circle cx="${n(x + r * .42)}" cy="${n(y - r * .1)}" r="${n(r * .86)}" fill="#0f172a" opacity="${tod === 'night' ? .14 : .05}"/>`;
const skyBody = (x = rr(600, 690), yDay = 102, r = 44) =>
tod === 'night' ? moonAt(x, Math.min(yDay, 118), r * .82)
: tod === 'sunset' ? sunAt(x, 292, r * 1.25) : sunAt(x, yDay, r);
const tree = (x, base, h, leaf) => {
const topY = base - h, cr = h * .34;
let canopy = '';
for (const [dx, dy, s] of [[0, 0, 1], [-.62, .34, .72], [.62, .34, .72], [-.3, -.42, .68], [.34, -.4, .66]])
canopy += `<circle cx="${n(x + dx * cr + rr(-4, 4))}" cy="${n(topY + dy * cr)}" r="${n(cr * s)}" fill="${leaf}"/>`;
canopy += Array.from({ length: 5 }, () =>
`<circle cx="${n(x + rr(-cr, cr) * .8)}" cy="${n(topY + rr(-cr, cr) * .55)}" r="${n(rr(3, 6))}" fill="#ffffff" opacity="${tod === 'night' ? .07 : .2}"/>`).join('');
return `${shadow(x, base + 4, cr * .95, .22)}<path d="M${n(x - 7)} ${n(base)} L${n(x - 3)} ${n(base - h * .52)} L${n(x + 3)} ${n(base - h * .52)} L${n(x + 7)} ${n(base)}Z" fill="#7c4a21"/>` +
`<path d="M${n(x)} ${n(base - h * .42)} Q${n(x - cr * .7)} ${n(base - h * .62)} ${n(x - cr * .85)} ${n(topY + cr * .3)} M${n(x)} ${n(base - h * .46)} Q${n(x + cr * .7)} ${n(base - h * .66)} ${n(x + cr * .85)} ${n(topY + cr * .3)}" stroke="#7c4a21" stroke-width="6" fill="none" stroke-linecap="round"/>${canopy}`;
};
const pine = (x, base, h, color, snowy = false) => {
let s = `<rect x="${n(x - 4)}" y="${n(base - h * .14)}" width="8" height="${n(h * .15)}" fill="#6b4423"/>`;
for (let k = 0; k < 3; k++) {
const w = h * (.52 - k * .12), yb = base - h * .1 - k * h * .27, yt = yb - h * .42;
s += `<polygon points="${n(x - w / 2)},${n(yb)} ${n(x)},${n(yt)} ${n(x + w / 2)},${n(yb)}" fill="${color}"/>`;
if (snowy) s += `<polygon points="${n(x - w * .17)},${n(yt + h * .13)} ${n(x)},${n(yt)} ${n(x + w * .17)},${n(yt + h * .13)}" fill="#f8fafc" opacity=".92"/>`;
}
return s;
};
const grass = (yBase, count = 46, color = tod === 'night' ? '#14532d' : '#22c55e', flowerDots = false) => {
let s = Array.from({ length: count }, () => {
const x = rr(6, 794), h = rr(12, 30), bend = rr(-9, 9);
return `<path d="M${n(x)} ${n(yBase)} Q${n(x + bend * .4)} ${n(yBase - h * .6)} ${n(x + bend)} ${n(yBase - h)}" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${n(rr(.55, 1))}"/>`;
}).join('');
if (flowerDots) s += Array.from({ length: 26 }, () =>
`<circle cx="${n(rr(12, 788))}" cy="${n(yBase - rr(2, 26))}" r="${n(rr(2.4, 4.6))}" fill="${pick(['#f472b6', '#facc15', '#fff', '#c084fc', '#fb923c'])}" opacity=".95"/>`).join('');
return s;
};
const flowerAt = (x, y, s, petal) => {
let p = '';
for (let i = 0; i < 6; i++)
p += `<ellipse cx="${n(x)}" cy="${n(y - 17 * s)}" rx="${n(10.5 * s)}" ry="${n(17 * s)}" fill="${petal}" transform="rotate(${i * 60} ${n(x)} ${n(y)})"/>`;
return p + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(8.5 * s)}" fill="#fde047"/><circle cx="${n(x - 2.5 * s)}" cy="${n(y - 2.5 * s)}" r="${n(2.6 * s)}" fill="#fff7cc"/>`;
};
const butterfly = (x, y, s, color) =>
`<g opacity=".95"><ellipse cx="${n(x - 11 * s)}" cy="${n(y - 6 * s)}" rx="${n(12 * s)}" ry="${n(7.5 * s)}" fill="${color}" transform="rotate(-32 ${n(x - 11 * s)} ${n(y - 6 * s)})"/><ellipse cx="${n(x + 11 * s)}" cy="${n(y - 6 * s)}" rx="${n(12 * s)}" ry="${n(7.5 * s)}" fill="${color}" transform="rotate(32 ${n(x + 11 * s)} ${n(y - 6 * s)})"/><ellipse cx="${n(x - 9 * s)}" cy="${n(y + 7 * s)}" rx="${n(9 * s)}" ry="${n(6 * s)}" fill="${shade(color, -28)}" transform="rotate(28 ${n(x - 9 * s)} ${n(y + 7 * s)})"/><ellipse cx="${n(x + 9 * s)}" cy="${n(y + 7 * s)}" rx="${n(9 * s)}" ry="${n(6 * s)}" fill="${shade(color, -28)}" transform="rotate(-28 ${n(x + 9 * s)} ${n(y + 7 * s)})"/><rect x="${n(x - 2 * s)}" y="${n(y - 11 * s)}" width="${n(4 * s)}" height="${n(23 * s)}" rx="${n(2 * s)}" fill="#1f2937"/></g>`;
const heartPath = (cx, cy, s, fill, op = 1) =>
`<path d="M0 95 C-150 8 -118 -105 -54 -105 C-15 -105 0 -70 0 -42 C0 -70 15 -105 54 -105 C118 -105 150 8 0 95Z" fill="${fill}" opacity="${op}" transform="translate(${n(cx)} ${n(cy)}) scale(${n(s)})"/>`;
const waveLayer = (y, amp, color, op) => {
let d = `M0 ${n(y)}`;
for (let x = 0; x < 800; x += 100) d += ` Q${x + 50} ${n(y - amp)} ${x + 100} ${n(y)}`;
return `<path d="${d} V500 H0Z" fill="${color}" opacity="${op}"/>`;
};
const reflection = (x, yTop, width, rows, color) => Array.from({ length: rows }, (_, i) => {
const w = width * (0.35 + i / rows) * rr(.7, 1.15), y = yTop + i * ((492 - yTop) / rows);
return `<rect x="${n(x - w / 2 + rr(-7, 7))}" y="${n(y)}" width="${n(w)}" height="${n(rr(2.5, 4.5))}" rx="2" fill="${color}" opacity="${n(rr(.28, .68))}"/>`;
}).join('');
const mist = (y, op = .16) => Array.from({ length: 4 }, () =>
`<ellipse cx="${n(rr(80, 720))}" cy="${n(y + rr(-12, 12))}" rx="${n(rr(120, 230))}" ry="${n(rr(13, 24))}" fill="#fff" opacity="${op}" filter="url(#${uid}soft)"/>`).join('');
const fireflies = (count = 22) => Array.from({ length: count }, () =>
`<circle cx="${n(rr(20, 780))}" cy="${n(rr(300, 475))}" r="${n(rr(1.8, 3.4))}" fill="#fde68a" opacity="${n(rr(.45, 1))}"/>`).join('');
const boat = (x, y, s, sail = '#f8fafc') =>
`<g>${shadow(x, y + 30 * s, 62 * s, .2)}<line x1="${n(x)}" y1="${n(y - 96 * s)}" x2="${n(x)}" y2="${n(y + 8 * s)}" stroke="#6b4423" stroke-width="${n(5 * s)}" stroke-linecap="round"/>` +
`<path d="M${n(x + 5 * s)} ${n(y - 92 * s)} L${n(x + 5 * s)} ${n(y - 8 * s)} L${n(x + 58 * s)} ${n(y - 8 * s)}Z" fill="${sail}"/>` +
`<path d="M${n(x - 5 * s)} ${n(y - 80 * s)} L${n(x - 5 * s)} ${n(y - 8 * s)} L${n(x - 44 * s)} ${n(y - 8 * s)}Z" fill="${mainChosen ? main : '#fbbf24'}"/>` +
`<polygon points="${n(x)},${n(y - 98 * s)} ${n(x + 26 * s)},${n(y - 90 * s)} ${n(x)},${n(y - 82 * s)}" fill="#ef4444"/>` +
`<path d="M${n(x - 66 * s)} ${n(y)} L${n(x + 66 * s)} ${n(y)} L${n(x + 46 * s)} ${n(y + 28 * s)} L${n(x - 46 * s)} ${n(y + 28 * s)}Z" fill="#92400e"/>` +
`<rect x="${n(x - 66 * s)}" y="${n(y - 4 * s)}" width="${n(132 * s)}" height="${n(8 * s)}" rx="${n(4 * s)}" fill="#b45309"/>` +
`<ellipse cx="${n(x)}" cy="${n(y + 38 * s)}" rx="${n(54 * s)}" ry="${n(5 * s)}" fill="#fff" opacity=".35"/></g>`;
const lighthouse = (x, base, h) => {
const wTop = h * .17, wBot = h * .26, top = base - h;
let stripes = '';
for (let i = 0; i < 4; i++) {
const y1 = top + 34 + i * (h - 34) / 4, y2 = top + 34 + (i + 1) * (h - 34) / 4;
const wa = wTop + (wBot - wTop) * i / 4, wb = wTop + (wBot - wTop) * (i + 1) / 4;
stripes += `<polygon points="${n(x - wa / 2)},${n(y1)} ${n(x + wa / 2)},${n(y1)} ${n(x + wb / 2)},${n(y2)} ${n(x - wb / 2)},${n(y2)}" fill="${i % 2 ? '#f8fafc' : '#dc2626'}"/>`;
}
const beam = tod === 'day' ? '' :
`<polygon points="${n(x)},${n(top + 16)} ${n(x + (x < 400 ? 300 : -300))},${n(top - 26)} ${n(x + (x < 400 ? 300 : -300))},${n(top + 66)}" fill="#fde68a" opacity=".22"/>`;
return `${beam}<ellipse cx="${n(x)}" cy="${n(base + 6)}" rx="${n(h * .42)}" ry="17" fill="#334155"/><polygon points="${n(x - h * .34)},${n(base + 8)} ${n(x - h * .1)},${n(base - 20)} ${n(x + h * .16)},${n(base + 8)}" fill="#475569"/>${stripes}` +
`<rect x="${n(x - wTop * .72)}" y="${n(top + 26)}" width="${n(wTop * 1.44)}" height="9" rx="3" fill="#1f2937"/>` +
`<rect x="${n(x - 13)}" y="${n(top + 2)}" width="26" height="26" rx="4" fill="#fde68a"/><circle cx="${n(x)}" cy="${n(top + 15)}" r="26" fill="url(#${uid}glow)"/>` +
`<polygon points="${n(x - 20)},${n(top + 4)} ${n(x)},${n(top - 24)} ${n(x + 20)},${n(top + 4)}" fill="#1f2937"/>` +
`<rect x="${n(x - 6)}" y="${n(base - 34)}" width="12" height="34" rx="6" fill="#1f2937"/>`;
};
const lamp = (x, base, h = 74) =>
`<line x1="${n(x)}" y1="${n(base)}" x2="${n(x)}" y2="${n(base - h)}" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/>` +
(tod === 'day' ? '' : `<circle cx="${n(x)}" cy="${n(base - h - 4)}" r="30" fill="url(#${uid}glow)"/>`) +
`<circle cx="${n(x)}" cy="${n(base - h - 4)}" r="8" fill="${tod === 'day' ? '#e2e8f0' : '#fde68a'}"/>`;
const starPoints = (cx, cy, R, r, rot = -Math.PI / 2) => Array.from({ length: 10 }, (_, i) => {
const a = rot + i * Math.PI / 5, rad = i % 2 ? r : R;
return `${n(cx + Math.cos(a) * rad)},${n(cy + Math.sin(a) * rad)}`;
}).join(' ');
const charOutline = style === 'cartoon' ? '#1f2937' : style === 'neon' ? '#22d3ee' : 'rgba(31,41,55,.38)';
const charStrokeW = style === 'cartoon' ? 5 : style === 'neon' ? 2.6 : 2;
const ol = `stroke="${charOutline}" stroke-width="${charStrokeW}" stroke-linejoin="round" stroke-linecap="round"`;
const face = (cy, r) =>
`<circle cx="${n(-r * .36)}" cy="${n(cy - r * .05)}" r="${n(Math.max(2.6, r * .11))}" fill="#1f2937"/>` +
`<circle cx="${n(r * .36)}" cy="${n(cy - r * .05)}" r="${n(Math.max(2.6, r * .11))}" fill="#1f2937"/>` +
`<circle cx="${n(-r * .36 + 1.4)}" cy="${n(cy - r * .12)}" r="1.3" fill="#fff"/><circle cx="${n(r * .36 + 1.4)}" cy="${n(cy - r * .12)}" r="1.3" fill="#fff"/>` +
`<path d="M${n(-r * .3)} ${n(cy + r * .34)} Q0 ${n(cy + r * .62)} ${n(r * .3)} ${n(cy + r * .34)}" fill="none" stroke="#9a3412" stroke-width="${n(Math.max(2.4, r * .1))}" stroke-linecap="round"/>` +
`<circle cx="${n(-r * .62)}" cy="${n(cy + r * .3)}" r="${n(r * .2)}" fill="#f9a8d4" opacity=".55"/><circle cx="${n(r * .62)}" cy="${n(cy + r * .3)}" r="${n(r * .2)}" fill="#f9a8d4" opacity=".55"/>`;
const human = type => {
const cfg = {
boy: { h: 158, headR: 29, dress: false, hair: 'cap', hairC: '#3b2a1a' },
girl: { h: 162, headR: 28, dress: true, hair: 'long', hairC: '#4a2c17', bow: true },
man: { h: 190, headR: 27, dress: false, hair: 'cap', hairC: '#241a12', beard: true },
woman: { h: 186, headR: 26, dress: true, hair: 'long', hairC: '#2e1c10', earrings: true },
person: { h: 182, headR: 27, dress: false, hair: 'cap', hairC: '#33241a', hoodie: true },
}[type];
const { h, headR: r } = cfg;
const skin = '#f2c49b', top = main, pants = shade(main, -78);
const headCy = -h + r, shoulderY = headCy + r + 8, hipY = -h * .44;
const torsoW = cfg.dress ? 52 : 62, handY = hipY + 26;
let s = shadow(0, 3, 54, .3);
if (cfg.hair === 'long') {
const hairBottom = shoulderY + (type === 'woman' ? 62 : 48);
s += `<path d="M${n(-r - 7)} ${n(headCy + 4)} Q${n(-r - 10)} ${n(hairBottom - 14)} ${n(-r + 4)} ${n(hairBottom)} L${n(r - 4)} ${n(hairBottom)} Q${n(r + 10)} ${n(hairBottom - 22)} ${n(r + 7)} ${n(headCy + 4)} Q0 ${n(headCy - r - 12)} ${n(-r - 7)} ${n(headCy + 4)}Z" fill="${cfg.hairC}" ${ol}/>`;
}
if (cfg.dress) {
s += `<path d="M-15 ${n(hipY + 34)} L-17 -12 M15 ${n(hipY + 34)} L17 -12" stroke="${skin}" stroke-width="13" stroke-linecap="round"/>`;
} else {
s += `<rect x="-27" y="${n(hipY - 4)}" width="23" height="${n(-hipY - 8)}" rx="8" fill="${pants}" ${ol}/>` +
`<rect x="4" y="${n(hipY - 4)}" width="23" height="${n(-hipY - 8)}" rx="8" fill="${pants}" ${ol}/>`;
}
s += `<ellipse cx="-17" cy="-6" rx="17" ry="8" fill="#1f2937" ${ol}/><ellipse cx="17" cy="-6" rx="17" ry="8" fill="#1f2937" ${ol}/>` +
`<path d="M${n(-torsoW / 2 + 4)} ${n(shoulderY + 10)} Q${n(-torsoW / 2 - 20)} ${n((shoulderY + handY) / 2)} ${n(-torsoW / 2 - 15)} ${n(handY)}" fill="none" stroke="${top}" stroke-width="15" stroke-linecap="round"/>` +
`<path d="M${n(torsoW / 2 - 4)} ${n(shoulderY + 10)} Q${n(torsoW / 2 + 20)} ${n((shoulderY + handY) / 2)} ${n(torsoW / 2 + 15)} ${n(handY)}" fill="none" stroke="${top}" stroke-width="15" stroke-linecap="round"/>` +
`<circle cx="${n(-torsoW / 2 - 15)}" cy="${n(handY + 3)}" r="8.5" fill="${skin}" ${ol}/><circle cx="${n(torsoW / 2 + 15)}" cy="${n(handY + 3)}" r="8.5" fill="${skin}" ${ol}/>`;
if (cfg.dress) {
const hemY = hipY + 40;
s += `<path d="M${n(-torsoW / 2)} ${n(shoulderY)} Q0 ${n(shoulderY - 10)} ${n(torsoW / 2)} ${n(shoulderY)} L46 ${n(hemY)} Q0 ${n(hemY + 12)} -46 ${n(hemY)}Z" fill="${top}" ${ol}/>` +
`<path d="M-30 ${n(hipY + 2)} Q0 ${n(hipY + 10)} 30 ${n(hipY + 2)}" fill="none" stroke="#ffffff" stroke-width="6" opacity=".75"/>` +
`<circle cx="0" cy="${n(shoulderY + 22)}" r="6" fill="#ffffff" opacity=".85"/>`;
} else {
s += `<rect x="${n(-torsoW / 2)}" y="${n(shoulderY - 4)}" width="${torsoW}" height="${n(hipY - shoulderY + 12)}" rx="16" fill="${top}" ${ol}/>` +
(cfg.hoodie
? `<rect x="-17" y="${n(hipY - 26)}" width="34" height="20" rx="7" fill="${shade(top, -34)}" ${ol}/><path d="M-9 ${n(shoulderY + 4)} L-6 ${n(shoulderY + 22)} M9 ${n(shoulderY + 4)} L6 ${n(shoulderY + 22)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
: `<path d="M-14 ${n(shoulderY - 2)} Q0 ${n(shoulderY + 12)} 14 ${n(shoulderY - 2)}" fill="none" stroke="#ffffff" stroke-width="5" opacity=".7"/>`);
}
s += `<circle cx="0" cy="${n(headCy)}" r="${r}" fill="${skin}" ${ol}/>`;
if (cfg.beard)
s += `<path d="M${n(-r * .78)} ${n(headCy + r * .18)} Q0 ${n(headCy + r * 1.28)} ${n(r * .78)} ${n(headCy + r * .18)} Q0 ${n(headCy + r * .58)} ${n(-r * .78)} ${n(headCy + r * .18)}Z" fill="${cfg.hairC}" opacity=".3"/>`;
s += `<path d="M${n(-r)} ${n(headCy - r * .12)} Q${n(-r * .92)} ${n(headCy - r * 1.08)} 0 ${n(headCy - r * 1.04)} Q${n(r * .92)} ${n(headCy - r * 1.08)} ${n(r)} ${n(headCy - r * .12)} Q${n(r * .55)} ${n(headCy - r * .52)} ${n(r * .18)} ${n(headCy - r * .34)} Q${n(-r * .2)} ${n(headCy - r * .62)} ${n(-r * .55)} ${n(headCy - r * .4)} Q${n(-r * .82)} ${n(headCy - r * .5)} ${n(-r)} ${n(headCy - r * .12)}Z" fill="${cfg.hairC}" ${ol}/>`;
if (cfg.bow)
s += `<g fill="#ec4899" ${ol}><polygon points="14,${n(headCy - r - 2)} 36,${n(headCy - r - 14)} 34,${n(headCy - r + 10)}"/><polygon points="14,${n(headCy - r - 2)} -6,${n(headCy - r - 16)} -4,${n(headCy - r + 8)}"/><circle cx="14" cy="${n(headCy - r - 2)}" r="6"/></g>`;
if (cfg.earrings)
s += `<circle cx="${n(-r - 1)}" cy="${n(headCy + r * .42)}" r="4" fill="#fbbf24"/><circle cx="${n(r + 1)}" cy="${n(headCy + r * .42)}" r="4" fill="#fbbf24"/>`;
return s + face(headCy, r);
};
const robot = () => {
const body = style === 'neon' ? '#1e293b' : '#cbd5e1';
const bodyDark = style === 'neon' ? '#0f172a' : '#94a3b8';
const eyeC = style === 'neon' ? '#f0abfc' : '#22d3ee';
return shadow(0, 3, 56, .32) +
`<rect x="-30" y="-46" width="20" height="36" rx="8" fill="${bodyDark}" ${ol}/><rect x="10" y="-46" width="20" height="36" rx="8" fill="${bodyDark}" ${ol}/>` +
`<rect x="-40" y="-14" width="34" height="13" rx="6" fill="${bodyDark}" ${ol}/><rect x="6" y="-14" width="34" height="13" rx="6" fill="${bodyDark}" ${ol}/>` +
`<path d="M-44 -104 Q-68 -84 -62 -52 M44 -104 Q68 -84 62 -52" fill="none" stroke="${bodyDark}" stroke-width="15" stroke-linecap="round"/>` +
`<circle cx="-62" cy="-48" r="11" fill="${body}" ${ol}/><circle cx="62" cy="-48" r="11" fill="${body}" ${ol}/>` +
`<rect x="-45" y="-122" width="90" height="82" rx="18" fill="${body}" ${ol}/>` +
`<rect x="-28" y="-106" width="56" height="44" rx="12" fill="${style === 'neon' ? '#020617' : '#e2e8f0'}" ${ol}/>` +
`<circle cx="0" cy="-88" r="13" fill="${main}" ${ol}/><circle cx="-4" cy="-92" r="4" fill="#fff" opacity=".8"/>` +
`<circle cx="-17" cy="-70" r="4.5" fill="#22c55e"/><circle cx="0" cy="-70" r="4.5" fill="#facc15"/><circle cx="17" cy="-70" r="4.5" fill="#ef4444"/>` +
`<rect x="-52" y="-158" width="13" height="30" rx="6" fill="${bodyDark}" ${ol}/><rect x="39" y="-158" width="13" height="30" rx="6" fill="${bodyDark}" ${ol}/>` +
`<line x1="0" y1="-182" x2="0" y2="-204" stroke="${bodyDark}" stroke-width="6" stroke-linecap="round"/>` +
`<circle cx="0" cy="-210" r="9" fill="${main}" ${ol}/><circle cx="-3" cy="-213" r="3" fill="#fff" opacity=".85"/>` +
`<rect x="-42" y="-184" width="84" height="66" rx="20" fill="${body}" ${ol}/>` +
`<rect x="-32" y="-174" width="64" height="46" rx="14" fill="#0f172a"/>` +
`<circle cx="-15" cy="-154" r="7" fill="${eyeC}"/><circle cx="15" cy="-154" r="7" fill="${eyeC}"/>` +
`<circle cx="-17" cy="-156" r="2.2" fill="#fff"/><circle cx="13" cy="-156" r="2.2" fill="#fff"/>` +
`<path d="M-13 -140 Q0 -131 13 -140" fill="none" stroke="${eyeC}" stroke-width="4" stroke-linecap="round"/>` +
`<circle cx="-24" cy="-142" r="5" fill="#f472b6" opacity=".65"/><circle cx="24" cy="-142" r="5" fill="#f472b6" opacity=".65"/>`;
};
const cat = () => {
const fur = mainChosen ? main : '#f59e0b';
const furLight = shade(fur, 58), furDark = shade(fur, -46);
const collar = mainChosen ? '#f8fafc' : main;
return shadow(0, 3, 52, .3) +
`<path d="M38 -26 Q78 -34 74 -78 Q72 -104 52 -112" fill="none" stroke="${fur}" stroke-width="15" stroke-linecap="round"/>` +
`<path d="M52 -112 Q60 -104 58 -92" fill="none" stroke="${furDark}" stroke-width="15" stroke-linecap="round" opacity=".55"/>` +
`<ellipse cx="0" cy="-46" rx="45" ry="47" fill="${fur}" ${ol}/>` +
`<ellipse cx="0" cy="-36" rx="25" ry="31" fill="${furLight}" opacity=".9"/>` +
`<ellipse cx="-24" cy="-8" rx="17" ry="9" fill="${fur}" ${ol}/><ellipse cx="24" cy="-8" rx="17" ry="9" fill="${fur}" ${ol}/>` +
`<path d="M-24 -14 v8 M24 -14 v8" stroke="${furDark}" stroke-width="3" stroke-linecap="round"/>` +
`<polygon points="-34,-130 -40,-164 -8,-142" fill="${fur}" ${ol}/><polygon points="34,-130 40,-164 8,-142" fill="${fur}" ${ol}/>` +
`<polygon points="-31,-137 -34,-153 -17,-141" fill="#f9a8d4"/><polygon points="31,-137 34,-153 17,-141" fill="#f9a8d4"/>` +
`<circle cx="0" cy="-118" r="37" fill="${fur}" ${ol}/>` +
`<path d="M-15 -150 q2 7 0 13 M0 -153 v13 M15 -150 q-2 7 0 13" fill="none" stroke="${furDark}" stroke-width="4" stroke-linecap="round"/>` +
`<circle cx="-14" cy="-120" r="5.5" fill="#1f2937"/><circle cx="14" cy="-120" r="5.5" fill="#1f2937"/>` +
`<circle cx="-12.2" cy="-122" r="1.8" fill="#fff"/><circle cx="15.8" cy="-122" r="1.8" fill="#fff"/>` +
`<polygon points="-5,-108 5,-108 0,-101" fill="#ec4899"/>` +
`<path d="M0 -101 Q-6 -94 -13 -98 M0 -101 Q6 -94 13 -98" fill="none" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>` +
`<path d="M-18 -106 L-46 -111 M-18 -100 L-44 -96 M18 -106 L46 -111 M18 -100 L44 -96" stroke="${charOutline}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>` +
`<circle cx="-24" cy="-104" r="6" fill="#f9a8d4" opacity=".5"/><circle cx="24" cy="-104" r="6" fill="#f9a8d4" opacity=".5"/>` +
`<path d="M-26 -88 Q0 -76 26 -88" fill="none" stroke="${collar}" stroke-width="9" stroke-linecap="round"/>` +
`<circle cx="0" cy="-79" r="7" fill="#fbbf24" ${ol}/>`;
};
const dog = () => {
const fur = mainChosen ? main : '#b07a45';
const furLight = shade(fur, 62), furDark = shade(fur, -48);
const collar = mainChosen ? '#f8fafc' : main;
return shadow(0, 3, 54, .3) +
`<path d="M40 -30 Q76 -44 72 -78" fill="none" stroke="${fur}" stroke-width="14" stroke-linecap="round"/>` +
`<ellipse cx="0" cy="-46" rx="46" ry="47" fill="${fur}" ${ol}/>` +
`<ellipse cx="0" cy="-36" rx="26" ry="31" fill="${furLight}" opacity=".9"/>` +
`<ellipse cx="-25" cy="-8" rx="18" ry="9" fill="${fur}" ${ol}/><ellipse cx="25" cy="-8" rx="18" ry="9" fill="${fur}" ${ol}/>` +
`<path d="M-25 -14 v8 M25 -14 v8" stroke="${furDark}" stroke-width="3" stroke-linecap="round"/>` +
`<ellipse cx="-38" cy="-116" rx="15" ry="35" fill="${furDark}" ${ol} transform="rotate(14 -38 -116)"/>` +
`<ellipse cx="38" cy="-116" rx="15" ry="35" fill="${furDark}" ${ol} transform="rotate(-14 38 -116)"/>` +
`<circle cx="0" cy="-120" r="38" fill="${fur}" ${ol}/>` +
`<circle cx="17" cy="-128" r="15" fill="${furDark}" opacity=".5"/>` +
`<circle cx="-15" cy="-126" r="5" fill="#1f2937"/><circle cx="15" cy="-126" r="5" fill="#1f2937"/>` +
`<circle cx="-13.2" cy="-128" r="1.7" fill="#fff"/><circle cx="16.8" cy="-128" r="1.7" fill="#fff"/>` +
`<ellipse cx="0" cy="-104" rx="20" ry="14" fill="${furLight}" ${ol}/>` +
`<ellipse cx="0" cy="-110" rx="8" ry="6" fill="#1f2937"/>` +
`<rect x="-7" y="-99" width="14" height="18" rx="7" fill="#f472b6" ${ol}/>` +
`<circle cx="-25" cy="-108" r="6" fill="#f9a8d4" opacity=".5"/><circle cx="25" cy="-108" r="6" fill="#f9a8d4" opacity=".5"/>` +
`<path d="M-27 -88 Q0 -76 27 -88" fill="none" stroke="${collar}" stroke-width="9" stroke-linecap="round"/>` +
`<circle cx="0" cy="-79" r="7" fill="#fbbf24" ${ol}/>`;
};
const horse = () => {
const coat = mainChosen ? main : '#8a5a33', dark = shade(coat, -52), light = shade(coat, 46);
const leg = (x, bend) => `<path d="M${x} -86 L${x + bend} -44 L${x + bend * 1.7} -4" fill="none" stroke="${dark}" stroke-width="13" stroke-linecap="round"/><ellipse cx="${x + bend * 1.7 + 4}" cy="-3" rx="11" ry="5" fill="#2b2118"/>`;
return shadow(0, 3, 86, .3) + leg(-58, -16) + leg(-38, 14) + leg(44, -14) + leg(62, 18) +
`<path d="M-78 -128 Q-112 -96 -104 -48 Q-96 -78 -70 -104Z" fill="${dark}"/>` +
`<ellipse cx="0" cy="-112" rx="84" ry="40" fill="${coat}" ${ol}/>` +
`<ellipse cx="-6" cy="-98" rx="58" ry="24" fill="${light}" opacity=".55"/>` +
`<path d="M58 -138 Q86 -178 112 -188 L128 -158 Q104 -128 78 -108Z" fill="${coat}" ${ol}/>` +
`<path d="M52 -146 Q84 -190 108 -198 Q88 -168 66 -128Z" fill="${dark}"/>` +
`<polygon points="96,-196 104,-220 116,-198" fill="${coat}" ${ol}/>` +
`<ellipse cx="124" cy="-166" rx="30" ry="17" fill="${coat}" ${ol} transform="rotate(24 124 -166)"/>` +
`<ellipse cx="146" cy="-152" rx="13" ry="9" fill="${light}" transform="rotate(24 146 -152)"/>` +
`<circle cx="112" cy="-178" r="4.6" fill="#1f2937"/><circle cx="150" cy="-150" r="3" fill="#5b3413"/>` +
`<path d="M-34 -148 Q0 -162 34 -148 L28 -116 Q0 -126 -28 -116Z" fill="${main}" ${ol}/>` +
`<path d="M-34 -148 Q0 -162 34 -148" fill="none" stroke="#fbbf24" stroke-width="5"/>`;
};
const lion = () => {
const fur = mainChosen ? main : '#d99a3d', mane = shade(fur, -58), light = shade(fur, 52);
let spikes = '';
for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; spikes += `<polygon points="${n(Math.cos(a) * 58)},${n(-128 + Math.sin(a) * 58)} ${n(Math.cos(a + .17) * 82)},${n(-128 + Math.sin(a + .17) * 82)} ${n(Math.cos(a + .35) * 58)},${n(-128 + Math.sin(a + .35) * 58)}" fill="${mane}"/>`; }
return shadow(0, 3, 70, .3) +
`<path d="M52 -34 Q96 -40 92 -92" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/><circle cx="92" cy="-98" r="13" fill="${mane}"/>` +
`<ellipse cx="0" cy="-44" rx="52" ry="48" fill="${fur}" ${ol}/><ellipse cx="0" cy="-34" rx="30" ry="32" fill="${light}" opacity=".85"/>` +
`<ellipse cx="-30" cy="-7" rx="20" ry="9" fill="${fur}" ${ol}/><ellipse cx="30" cy="-7" rx="20" ry="9" fill="${fur}" ${ol}/>` +
spikes + `<circle cx="0" cy="-128" r="56" fill="${mane}"/><circle cx="0" cy="-128" r="42" fill="${fur}" ${ol}/>` +
`<circle cx="-16" cy="-136" r="5" fill="#1f2937"/><circle cx="16" cy="-136" r="5" fill="#1f2937"/>` +
`<polygon points="-7,-118 7,-118 0,-109" fill="#9a3412"/>` +
`<path d="M0 -109 Q0 -100 -10 -99 M0 -109 Q0 -100 10 -99" fill="none" stroke="#7c2d12" stroke-width="3.4" stroke-linecap="round"/>` +
`<path d="M-34 -112 L-56 -116 M34 -112 L56 -116" stroke="${charOutline}" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>`;
};
const bird = () => {
const body = mainChosen ? main : '#38bdf8', dark = shade(body, -52), light = shade(body, 58);
return `<path d="M-46 -70 Q-96 -96 -118 -70 Q-84 -58 -52 -52Z" fill="${dark}"/>` +
`<ellipse cx="0" cy="-78" rx="58" ry="40" fill="${body}" ${ol} transform="rotate(-14 0 -78)"/>` +
`<ellipse cx="10" cy="-64" rx="34" ry="22" fill="${light}" opacity=".8" transform="rotate(-14 10 -64)"/>` +
`<path d="M-24 -96 Q22 -138 58 -104 Q18 -84 -18 -76Z" fill="${dark}" ${ol}/>` +
`<circle cx="52" cy="-108" r="27" fill="${body}" ${ol}/>` +
`<path d="M42 -132 Q52 -152 66 -140 Q54 -132 48 -122Z" fill="${dark}"/>` +
`<polygon points="76,-112 104,-102 76,-92" fill="#f59e0b" ${ol}/>` +
`<circle cx="58" cy="-112" r="4.6" fill="#1f2937"/><circle cx="59.6" cy="-113.6" r="1.6" fill="#fff"/>` +
`<circle cx="44" cy="-98" r="6" fill="#f9a8d4" opacity=".6"/>` +
`<path d="M-6 -42 L-8 -18 M14 -44 L16 -18" stroke="#b45309" stroke-width="4.4" stroke-linecap="round"/>`;
};
const dragon = () => {
const body = mainChosen ? main : '#16a34a', dark = shade(body, -56), light = shade(body, 54), wing = shade(body, 26);
return `<path d="M-70 -96 Q-150 -104 -178 -66 Q-128 -62 -84 -72Z" fill="${dark}"/>` +
`<path d="M-30 -128 Q-96 -206 -168 -196 Q-118 -150 -126 -104 Q-76 -122 -34 -104Z" fill="${wing}" opacity=".92" ${ol}/>` +
`<path d="M-30 -128 Q-96 -206 -168 -196 M-126 -104 Q-84 -142 -44 -116" fill="none" stroke="${dark}" stroke-width="4"/>` +
`<ellipse cx="0" cy="-96" rx="82" ry="38" fill="${body}" ${ol}/>` +
`<ellipse cx="4" cy="-84" rx="52" ry="22" fill="${light}" opacity=".75"/>` +
[0, 1, 2, 3].map(i => `<path d="M${-44 + i * 26} -128 L${-32 + i * 26} -152 L${-18 + i * 26} -126Z" fill="${dark}"/>`).join('') +
`<path d="M62 -118 Q96 -150 124 -146 L132 -112 Q100 -92 72 -94Z" fill="${body}" ${ol}/>` +
`<ellipse cx="132" cy="-126" rx="30" ry="19" fill="${body}" ${ol}/>` +
`<polygon points="112,-142 100,-168 126,-148" fill="#fde68a" ${ol}/><polygon points="134,-144 130,-172 148,-146" fill="#fde68a" ${ol}/>` +
`<circle cx="126" cy="-132" r="4.8" fill="#1f2937"/><circle cx="152" cy="-120" r="3" fill="${dark}"/>` +
`<path d="M158 -112 Q186 -106 178 -92 Q164 -98 152 -104Z" fill="#f97316" opacity=".9"/><path d="M156 -108 Q172 -104 168 -96 Q160 -100 154 -102Z" fill="#facc15"/>` +
`<path d="M-48 -66 L-62 -28 M44 -66 L58 -28" stroke="${dark}" stroke-width="15" stroke-linecap="round"/>`;
};
const camel = () => {
const coat = mainChosen ? main : '#c99a5b', dark = shade(coat, -50), light = shade(coat, 44);
const leg = x => `<path d="M${x} -84 L${x + 4} -42 L${x} -4" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round"/><ellipse cx="${x + 4}" cy="-3" rx="11" ry="5" fill="#6b4423"/>`;
return shadow(0, 3, 84, .3) + leg(-56) + leg(-34) + leg(42) + leg(64) +
`<path d="M-80 -118 Q-104 -88 -96 -52" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="round"/>` +
`<ellipse cx="0" cy="-106" rx="84" ry="38" fill="${coat}" ${ol}/>` +
`<path d="M-52 -132 Q-30 -176 -4 -134Z" fill="${coat}" ${ol}/><path d="M6 -134 Q32 -180 56 -132Z" fill="${coat}" ${ol}/>` +
`<ellipse cx="-2" cy="-94" rx="54" ry="22" fill="${light}" opacity=".5"/>` +
`<path d="M70 -126 Q92 -176 116 -192 L132 -164 Q106 -128 84 -102Z" fill="${coat}" ${ol}/>` +
`<ellipse cx="130" cy="-176" rx="27" ry="15" fill="${coat}" ${ol} transform="rotate(18 130 -176)"/>` +
`<polygon points="108,-194 114,-214 124,-194" fill="${coat}" ${ol}/>` +
`<circle cx="120" cy="-184" r="4.4" fill="#1f2937"/><circle cx="150" cy="-168" r="2.8" fill="${dark}"/>` +
`<path d="M-30 -146 Q0 -156 30 -146 L24 -124 Q0 -132 -24 -124Z" fill="${main}" ${ol}/>`;
};
const elephant = () => {
const skin = mainChosen ? main : '#94a3b8', dark = shade(skin, -48), light = shade(skin, 44);
const leg = x => `<rect x="${x - 13}" y="-78" width="26" height="74" rx="10" fill="${dark}" ${ol}/><ellipse cx="${x}" cy="-4" rx="16" ry="6" fill="${dark}"/>`;
return shadow(0, 3, 88, .3) + leg(-56) + leg(-26) + leg(38) + leg(66) +
`<ellipse cx="0" cy="-112" rx="88" ry="52" fill="${skin}" ${ol}/>` +
`<ellipse cx="-10" cy="-96" rx="56" ry="32" fill="${light}" opacity=".45"/>` +
`<circle cx="82" cy="-138" r="42" fill="${skin}" ${ol}/>` +
`<ellipse cx="58" cy="-136" rx="30" ry="40" fill="${dark}" ${ol} transform="rotate(10 58 -136)"/>` +
`<ellipse cx="60" cy="-136" rx="19" ry="29" fill="#f9a8d4" opacity=".55" transform="rotate(10 60 -136)"/>` +
`<path d="M116 -124 Q142 -96 132 -52 Q128 -30 112 -34 Q122 -76 104 -106Z" fill="${skin}" ${ol}/>` +
`<path d="M104 -104 Q128 -92 134 -72 Q116 -78 102 -88Z" fill="#fff7ed" ${ol}/>` +
`<circle cx="92" cy="-150" r="4.8" fill="#1f2937"/>` +
`<path d="M-86 -128 Q-108 -92 -98 -58" fill="none" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>`;
};
const fish = () => {
const body = mainChosen ? main : '#fb923c', dark = shade(body, -50), light = shade(body, 56);
return `<polygon points="-58,-92 -104,-128 -96,-92 -104,-56" fill="${dark}" ${ol}/>` +
`<ellipse cx="0" cy="-92" rx="72" ry="42" fill="${body}" ${ol}/>` +
`<ellipse cx="16" cy="-80" rx="42" ry="24" fill="${light}" opacity=".65"/>` +
`<path d="M-18 -130 Q8 -156 34 -132 Q8 -120 -14 -118Z" fill="${dark}"/>` +
`<path d="M-6 -76 Q18 -58 8 -38 Q-16 -54 -12 -72Z" fill="${dark}" opacity=".9"/>` +
[-34, -8, 18].map(x => `<path d="M${x} -128 Q${x + 14} -92 ${x} -56" fill="none" stroke="${dark}" stroke-width="7" opacity=".55"/>`).join('') +
`<circle cx="42" cy="-102" r="6" fill="#1f2937"/><circle cx="44" cy="-104" r="2" fill="#fff"/>` +
`<path d="M62 -84 Q72 -92 62 -100" fill="none" stroke="#7c2d12" stroke-width="3.6" stroke-linecap="round"/>` +
[[86, -128, 7], [102, -152, 10], [92, -178, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bae6fd" stroke-width="3" opacity=".85"/>`).join('');
};
const coffee = () => {
const cup = mainChosen ? main : '#f8fafc', dark = shade(mainChosen ? main : '#94a3b8', -30);
return shadow(0, 3, 76, .3) +
`<ellipse cx="0" cy="-8" rx="92" ry="16" fill="${dark}" ${ol}/><ellipse cx="0" cy="-13" rx="76" ry="12" fill="#e2e8f0"/>` +
`<path d="M-62 -118 L62 -118 L50 -22 Q0 -8 -50 -22Z" fill="${cup}" ${ol}/>` +
`<ellipse cx="0" cy="-118" rx="62" ry="15" fill="#5b3413" ${ol}/>` +
`<ellipse cx="0" cy="-120" rx="44" ry="10" fill="#8a5a33"/><path d="M-18 -121 Q0 -130 18 -121 Q0 -113 -18 -121Z" fill="#e7c39a"/>` +
`<path d="M62 -104 Q108 -98 100 -62 Q94 -34 54 -40" fill="none" stroke="${dark}" stroke-width="13" stroke-linecap="round"/>` +
`<path d="M-26 -142 Q-38 -164 -24 -184 Q-12 -202 -24 -222 M16 -142 Q4 -164 18 -184 Q30 -202 18 -222" fill="none" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round" opacity=".85"/>` +
`<circle cx="0" cy="-72" r="17" fill="${main}" opacity=".9"/><path d="M-8 -72 Q0 -84 8 -72 Q0 -60 -8 -72Z" fill="#fff" opacity=".9"/>`;
};
const butterflyBig = () => {
const wing = mainChosen ? main : '#ec4899', dark = shade(wing, -52);
const w = (sx, sy, rx, ry, rot, fill) => `<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${ry}" fill="${fill}" ${ol} transform="rotate(${rot} ${sx} ${sy})"/>`;
return w(-52, -128, 54, 34, -28, wing) + w(52, -128, 54, 34, 28, wing) +
w(-42, -76, 42, 28, 24, dark) + w(42, -76, 42, 28, -24, dark) +
[[-58, -136], [58, -136], [-40, -80], [40, -80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".85"/>`).join('') +
`<ellipse cx="0" cy="-102" rx="11" ry="48" fill="#1f2937"/>` +
`<circle cx="0" cy="-156" r="13" fill="#1f2937"/>` +
`<path d="M-4 -166 Q-28 -192 -44 -190 M4 -166 Q28 -192 44 -190" fill="none" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>` +
`<circle cx="-46" cy="-190" r="5" fill="${wing}"/><circle cx="46" cy="-190" r="5" fill="${wing}"/>`;
};
const characterSVG = (type, cx) => {
const scale = (style === 'cartoon' ? 1.14 : 1) * (charList.length > 1 ? .92 : 1);
const body = type === 'robot' ? robot() : type === 'cat' ? cat() : type === 'dog' ? dog() : type === 'horse' ? horse() : type === 'lion' ? lion() : type === 'bird' ? bird() : type === 'dragon' ? dragon() : type === 'camel' ? camel() : type === 'elephant' ? elephant() : type === 'fish' ? fish() : type === 'coffee' ? coffee() : type === 'butterfly' ? butterflyBig() : human(type);
const filter = style === 'neon' ? ` filter="url(#${uid}neon)"` : '';
const yOff = { bird: -120, dragon: -110, butterfly: -90, fish: -60 }[type] || 0;
return `<g transform="translate(${cx} ${482 + yOff}) scale(${n(scale)})"${filter}>${body}</g>`;
};
const outdoor = !['space', 'rocket', 'heart', 'square', 'triangle', 'star', 'orb', 'gradient', 'underwater', 'library'].includes(kind);
let sky = '';
if (PAL.starOp > 0 && kind !== 'snow') sky += stars(kind === 'space' || kind === 'rocket' ? 120 : 64, 340, PAL.starOp);
if (outdoor && kind !== 'rain') sky += clouds(ri(3, 5), kind === 'city' || kind === 'mosque' ? 130 : 185);
if (outdoor && tod !== 'night' && !['rain', 'snow', 'city'].includes(kind)) sky += birds(ri(3, 6));
if (!outdoor && kind !== 'space' && kind !== 'rocket') sky += sparkles(14, 30, 770, 26, 450, '#e9d5ff', .55);
let scene = '';
if (kind === 'sea') {
const horizon = 318, lightX = rnd() < .5 ? 98 : 702;
const bodyX = lightX < 400 ? rr(580, 680) : rr(120, 220);
scene = skyBody(bodyX, 104, 46) +
`<rect y="${horizon}" width="800" height="${500 - horizon}" fill="url(#${uid}water)"/>` +
reflection(bodyX, horizon + 12, tod === 'night' ? 46 : 74, 13, tod === 'day' ? '#fef9c3' : '#fdba74') +
waveLayer(horizon + 26, 9, '#ffffff', .18) + waveLayer(horizon + 62, 12, tod === 'night' ? '#0b3a5c' : '#0284c7', .5) +
waveLayer(horizon + 104, 14, tod === 'night' ? '#072a45' : '#0369a1', .55) +
Array.from({ length: 26 }, () => `<path d="M${n(rr(10, 740))} ${n(rr(horizon + 18, 478))} q16 -7 32 0" stroke="#e0f2fe" stroke-width="3" fill="none" stroke-linecap="round" opacity="${n(rr(.3, .75))}"/>`).join('') +
boat(rr(285, 480), rr(378, 402), rr(.92, 1.12)) +
boat(lightX < 400 ? rr(600, 665) : rr(135, 200), horizon + 34, .42, '#e2e8f0') +
lighthouse(lightX, 448, rr(168, 196)) +
`<path d="M0 500 L0 474 Q210 448 430 472 Q640 494 800 468 L800 500Z" fill="${tod === 'night' ? '#8a7350' : '#f2d492'}"/>` +
`<path d="M0 476 Q210 450 430 474 Q640 496 800 470" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/>` +
Array.from({ length: 7 }, () => `<ellipse cx="${n(rr(30, 770))}" cy="${n(rr(478, 494))}" rx="${n(rr(5, 9))}" ry="${n(rr(3, 5))}" fill="${pick(['#fda4af', '#fff', '#fdba74'])}" opacity=".9"/>`).join('') +
sparkles(8, 40, 760, horizon + 16, 455, '#bae6fd', .7);
} else if (kind === 'city') {
scene = skyBody(rr(650, 720), 92, 40);
let bx = -16;
while (bx < 800) {
const w = rr(64, 104), h = rr(150, 300);
scene += `<rect x="${n(bx)}" y="${n(448 - h)}" width="${n(w)}" height="${n(h)}" fill="${tod === 'day' ? '#7d94ad' : '#232c4a'}" opacity=".8"/>`;
bx += w + rr(4, 14);
}
let x = -8;
while (x < 800) {
const w = rr(76, 112), h = rr(175, 335), top = 448 - h;
scene += `<rect x="${n(x)}" y="${n(top)}" width="${n(w)}" height="${n(h)}" fill="${tod === 'day' ? '#3c4c63' : '#141b31'}"/>` +
`<rect x="${n(x)}" y="${n(top)}" width="${n(w * .16)}" height="${n(h)}" fill="#ffffff" opacity="${tod === 'day' ? .14 : .05}"/>`;
if (rnd() < .65) scene += `<line x1="${n(x + w * rr(.25, .75))}" y1="${n(top)}" x2="${n(x + w * rr(.25, .75))}" y2="${n(top - rr(20, 42))}" stroke="#0f172a" stroke-width="4"/><circle cx="${n(x + w / 2)}" cy="${n(top - 24)}" r="3.4" fill="#ef4444" opacity="${tod === 'day' ? .35 : .95}"/>`;
if (rnd() < .45) scene += `<rect x="${n(x + w * .58)}" y="${n(top - 20)}" width="${n(w * .3)}" height="20" rx="4" fill="${tod === 'day' ? '#5b6b82' : '#1f2947'}"/>`;
for (let wy = top + 16; wy < 448 - 20; wy += 27)
for (let wx = x + 11; wx < x + w - 16; wx += 23) {
const lit = rnd() < litProb;
scene += `<rect x="${n(wx)}" y="${n(wy)}" width="13" height="16" rx="2" fill="${lit ? pick(['#fde68a', '#fcd34d', '#fff3c4']) : (tod === 'day' ? '#a8d4f0' : '#26314f')}" opacity="${lit ? rr(.75, 1) : .85}"/>`;
}
if (tod !== 'day' && rnd() < .4)
scene += `<rect x="${n(x + w - 15)}" y="${n(top + 34)}" width="9" height="${n(rr(52, 96))}" rx="4" fill="${pick([main, '#ec4899', '#22d3ee', '#a78bfa'])}" opacity=".9"/>`;
x += w + rr(5, 13);
}
scene += `<rect y="448" width="800" height="10" fill="${tod === 'day' ? '#94a3b8' : '#2b3552'}"/><rect y="458" width="800" height="42" fill="${tod === 'day' ? '#475569' : '#0b1020'}"/>`;
for (let dx = 14; dx < 800; dx += 64) scene += `<rect x="${dx}" y="477" width="34" height="5" rx="2" fill="#facc15" opacity=".85"/>`;
for (let i = 0; i < 6; i++) scene += `<rect x="${n(330 + i * 26)}" y="460" width="15" height="38" fill="#f8fafc" opacity=".28"/>`;
for (const lx of [70, 265, 520, 725]) scene += lamp(lx + rr(-14, 14), 452, 66);
for (let i = 0; i < 3; i++) {
const cx = [150, 430, 660][i] + rr(-34, 34), cy = i % 2 ? 484 : 468, s = i % 2 ? 1 : .78;
const col = pick(['#dc2626', '#2563eb', '#e2e8f0', '#f59e0b', main]);
scene += `${shadow(cx, cy + 13 * s, 52 * s, .35)}<path d="M${n(cx - 52 * s)} ${n(cy + 8 * s)} Q${n(cx - 50 * s)} ${n(cy - 8 * s)} ${n(cx - 28 * s)} ${n(cy - 10 * s)} L${n(cx - 14 * s)} ${n(cy - 24 * s)} Q${n(cx)} ${n(cy - 29 * s)} ${n(cx + 18 * s)} ${n(cy - 23 * s)} L${n(cx + 34 * s)} ${n(cy - 10 * s)} Q${n(cx + 52 * s)} ${n(cy - 6 * s)} ${n(cx + 52 * s)} ${n(cy + 8 * s)}Z" fill="${col}"/>` +
`<path d="M${n(cx - 12 * s)} ${n(cy - 21 * s)} L${n(cx + 14 * s)} ${n(cy - 20 * s)} L${n(cx + 24 * s)} ${n(cy - 11 * s)} L${n(cx - 20 * s)} ${n(cy - 11 * s)}Z" fill="#bae6fd" opacity=".9"/>` +
`<circle cx="${n(cx - 32 * s)}" cy="${n(cy + 9 * s)}" r="${n(9 * s)}" fill="#111827"/><circle cx="${n(cx + 34 * s)}" cy="${n(cy + 9 * s)}" r="${n(9 * s)}" fill="#111827"/>` +
(tod === 'day' ? '' : `<polygon points="${n(cx + 52 * s)},${n(cy)} ${n(cx + 118 * s)},${n(cy - 7 * s)} ${n(cx + 118 * s)},${n(cy + 13 * s)}" fill="#fde68a" opacity=".2"/><circle cx="${n(cx + 50 * s)}" cy="${n(cy + 2 * s)}" r="${n(4 * s)}" fill="#fef9c3"/>`);
}
} else if (kind === 'forest') {
const leaf = mainChosen ? main : null;
scene = skyBody(rr(105, 175), 96, 42) +
`<path d="M0 330 Q200 268 420 322 Q640 372 800 306 V500 H0Z" fill="${PAL.hillFar}"/>` +
Array.from({ length: 11 }, (_, i) => pine(28 + i * 74 + rr(-14, 14), rr(348, 378), rr(74, 118), tod === 'night' ? '#123524' : '#2e7d4f')).join('') +
`<rect y="392" width="800" height="108" fill="url(#${uid}ground)"/>` +
`<path d="M356 500 Q386 442 372 402 Q366 378 388 360 L424 360 Q408 392 424 428 Q442 468 468 500Z" fill="${tod === 'night' ? '#6b5a43' : '#d9b77c'}"/>` +
Array.from({ length: 9 }, () => `<ellipse cx="${n(rr(382, 438))}" cy="${n(rr(382, 490))}" rx="${n(rr(6, 13))}" ry="${n(rr(3, 6))}" fill="#9a8a76" opacity=".8"/>`).join('') +
(tod === 'day' ? `<polygon points="120,60 330,500 470,500 210,60" fill="#fff7cc" opacity=".13"/><polygon points="60,90 190,500 280,500 130,90" fill="#fff7cc" opacity=".1"/>` : '');
const slots = [66, 162, 256, 548, 644, 736];
slots.forEach((sx, i) => {
scene += tree(sx + rr(-16, 16), rr(462, 492), rr(190, 285),
leaf && i % 2 ? leaf : pick(tod === 'night' ? ['#14532d', '#166534', '#0f4028'] : ['#22c55e', '#16a34a', '#2fbf71', '#15803d']));
});
scene += Array.from({ length: 6 }, () => {
const x = rr(40, 760), y = rr(452, 486);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rr(24, 42))}" ry="${n(rr(13, 20))}" fill="${tod === 'night' ? '#123524' : '#1e8a4c'}"/>`;
}).join('') +
Array.from({ length: 4 }, () => {
const x = pick([rr(300, 350), rr(455, 510)]), y = rr(452, 488);
return `<rect x="${n(x - 3)}" y="${n(y - 12)}" width="6" height="13" rx="3" fill="#fef3c7"/><path d="M${n(x - 13)} ${n(y - 10)} Q${n(x)} ${n(y - 30)} ${n(x + 13)} ${n(y - 10)}Z" fill="#dc2626"/><circle cx="${n(x - 5)}" cy="${n(y - 17)}" r="2.2" fill="#fff"/><circle cx="${n(x + 5)}" cy="${n(y - 14)}" r="1.8" fill="#fff"/>`;
}).join('') +
grass(498, 54, tod === 'night' ? '#166534' : '#22c55e', true) +
(tod === 'night' ? fireflies(26) : butterfly(rr(180, 300), rr(250, 330), 1, '#f472b6') + butterfly(rr(500, 640), rr(220, 310), .8, '#38bdf8'));
} else if (kind === 'space' || kind === 'orb') {
const cx = rr(365, 435), cy = rr(228, 262), R = kind === 'space' ? rr(98, 116) : rr(104, 122);
scene =
`<ellipse cx="${n(rr(150, 300))}" cy="${n(rr(90, 170))}" rx="240" ry="90" fill="${main}" opacity=".22" filter="url(#${uid}soft)"/>` +
`<ellipse cx="${n(rr(520, 680))}" cy="${n(rr(330, 420))}" rx="260" ry="100" fill="#7c3aed" opacity=".2" filter="url(#${uid}soft)"/>` +
`<ellipse cx="${n(rr(560, 700))}" cy="${n(rr(70, 140))}" rx="170" ry="70" fill="#0ea5e9" opacity=".16" filter="url(#${uid}soft)"/>` +
sparkles(16, 24, 776, 22, 468, '#e9d5ff', .8) +
(() => { const x = rr(560, 690), y = rr(58, 110);
return `<path d="M${n(x)} ${n(y)} L${n(x - 150)} ${n(y + 62)} L${n(x - 128)} ${n(y + 30)} L${n(x - 168)} ${n(y + 88)}Z" fill="#bae6fd" opacity=".35"/><circle cx="${n(x)}" cy="${n(y)}" r="9" fill="#e0f2fe"/><circle cx="${n(x)}" cy="${n(y)}" r="30" fill="url(#${uid}glow)"/>`; })() +
(() => { const x = rr(105, 165), y = rr(95, 150), r = rr(24, 34);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r * 1.9)}" ry="${n(r * .42)}" fill="none" stroke="#7dd3fc" stroke-width="4" opacity=".8" transform="rotate(-16 ${n(x)} ${n(y)})"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${uid}planet2)"/><circle cx="${n(x - r * .35)}" cy="${n(y - r * .35)}" r="${n(r * .3)}" fill="#fff" opacity=".35"/>`; })() +
moonAt(rr(640, 705), rr(345, 400), rr(26, 36)) +
Array.from({ length: 7 }, () => {
const x = rr(40, 760), y = rr(40, 460), s = rr(5, 13);
return `<polygon points="${n(x - s)},${n(y)} ${n(x - s * .3)},${n(y - s * .8)} ${n(x + s)},${n(y - s * .4)} ${n(x + s * .6)},${n(y + s * .7)} ${n(x - s * .5)},${n(y + s * .8)}" fill="#64748b" opacity=".85"/>`;
}).join('') +
`<g transform="rotate(-14 ${n(cx)} ${n(cy)})"><ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(R * 1.95)}" ry="${n(R * .46)}" fill="none" stroke="#a78bfa" stroke-width="${n(R * .09)}" opacity=".55"/></g>` +
`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R * 1.55)}" fill="url(#${uid}glow)" opacity=".7"/>` +
`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${uid}planet)"/>` +
`<clipPath id="${uid}pc"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}"/></clipPath><g clip-path="url(#${uid}pc)">` +
[-.55, -.18, .2, .58].map((dy, i) =>
`<path d="M${n(cx - R)} ${n(cy + dy * R)} Q${n(cx)} ${n(cy + dy * R + (i % 2 ? 16 : -16))} ${n(cx + R)} ${n(cy + dy * R)} L${n(cx + R)} ${n(cy + dy * R + R * .2)} Q${n(cx)} ${n(cy + dy * R + R * .2 + (i % 2 ? 16 : -16))} ${n(cx - R)} ${n(cy + dy * R + R * .2)}Z" fill="${i % 2 ? '#ffffff' : '#1e1b4b'}" opacity="${i % 2 ? .16 : .22}"/>`).join('') +
Array.from({ length: 6 }, () => `<circle cx="${n(cx + rr(-.7, .7) * R)}" cy="${n(cy + rr(-.7, .7) * R)}" r="${n(rr(6, 17))}" fill="#000" opacity=".14"/>`).join('') +
`<ellipse cx="${n(cx - R * .38)}" cy="${n(cy - R * .42)}" rx="${n(R * .42)}" ry="${n(R * .24)}" fill="#fff" opacity=".38" transform="rotate(-28 ${n(cx - R * .38)} ${n(cy - R * .42)})"/>` +
`<circle cx="${n(cx + R * .55)}" cy="${n(cy + R * .18)}" r="${n(R * .95)}" fill="#020617" opacity=".34"/></g>` +
`<g transform="rotate(-14 ${n(cx)} ${n(cy)})"><path d="M${n(cx - R * 1.95)} ${n(cy)} A${n(R * 1.95)} ${n(R * .46)} 0 0 0 ${n(cx + R * 1.95)} ${n(cy)}" fill="none" stroke="#c4b5fd" stroke-width="${n(R * .09)}" opacity=".95"/><path d="M${n(cx - R * 1.68)} ${n(cy + 4)} A${n(R * 1.68)} ${n(R * .38)} 0 0 0 ${n(cx + R * 1.68)} ${n(cy + 4)}" fill="none" stroke="#f0abfc" stroke-width="${n(R * .04)}" opacity=".8"/></g>`;
} else if (kind === 'mountain') {
const peakX = rr(520, 590), peakY = rr(128, 162);
scene = skyBody(rr(105, 165), 98, 44) +
`<polygon points="0,500 170,${n(rr(235, 275))} 340,500" fill="${PAL.hillFar}" opacity=".75"/>` +
`<polygon points="430,500 640,${n(rr(215, 255))} 800,500" fill="${PAL.hillFar}" opacity=".65"/>` +
`<polygon points="0,500 268,${n(rr(185, 220))} 545,500" fill="${tod === 'night' ? '#24344d' : '#4a6285'}"/>` +
`<polygon points="268,${n(200)} 545,500 340,500" fill="#000" opacity=".16"/>` +
`<polygon points="300,500 ${n(peakX)},${n(peakY)} 800,500" fill="${tod === 'night' ? '#16233a' : '#334e73'}"/>` +
`<polygon points="${n(peakX)},${n(peakY)} 800,500 585,500" fill="#000" opacity=".18"/>` +
`<polygon points="${n(peakX - 58)},${n(peakY + 86)} ${n(peakX)},${n(peakY)} ${n(peakX + 58)},${n(peakY + 86)} ${n(peakX + 30)},${n(peakY + 70)} ${n(peakX + 8)},${n(peakY + 92)} ${n(peakX - 18)},${n(peakY + 68)} ${n(peakX - 34)},${n(peakY + 88)}" fill="#f8fafc"/>` +
`<polygon points="${n(268 - 42)},${n(262)} 268,${n(200)} ${n(268 + 42)},${n(262)} ${n(268 + 16)},${n(248)} 268,${n(268)} ${n(268 - 20)},${n(246)}" fill="#eef6ff" opacity=".95"/>` +
mist(peakY + 118, .2) + mist(345, .13) +
Array.from({ length: 13 }, (_, i) => pine(24 + i * 63 + rr(-13, 13), rr(452, 478), rr(58, 96), tod === 'night' ? '#0d2b1c' : '#1e6b45')).join('') +
`<ellipse cx="400" cy="474" rx="255" ry="30" fill="url(#${uid}water)" opacity=".92"/>` +
`<polygon points="${n(peakX - 120)},486 ${n(peakX - 40)},448 ${n(peakX + 55)},486" fill="#dbeafe" opacity=".28"/>` +
reflection(400, 456, 190, 5, '#e0f2fe') +
grass(499, 40, tod === 'night' ? '#14532d' : '#2f9e5f', tod !== 'night');
} else if (kind === 'moon') {
const mx = rr(545, 645), my = rr(105, 140);
scene = moonAt(mx, my, rr(58, 70)) +
(() => { const x = rr(120, 250), y = rr(70, 120);
return `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x + 105)}" y2="${n(y + 44)}" stroke="#e0f2fe" stroke-width="3.4" stroke-linecap="round" opacity=".85"/><line x1="${n(x)}" y1="${n(y)}" x2="${n(x + 66)}" y2="${n(y + 28)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="${n(x)}" cy="${n(y)}" r="5" fill="#fff"/>`; })() +
`<path d="M0 372 Q190 308 400 362 Q610 414 800 348 V500 H0Z" fill="#16263f"/>` +
`<path d="M0 428 Q230 378 460 424 Q650 460 800 420 V500 H0Z" fill="#0a1728"/>` +
Array.from({ length: 9 }, (_, i) => pine(36 + i * 92 + rr(-18, 18), rr(438, 472), rr(78, 128), '#07182b')).join('') +
(() => { const x = rr(120, 185), y = 452;
return `${shadow(x + 55, y + 6, 78, .4)}<rect x="${n(x)}" y="${n(y - 78)}" width="112" height="78" fill="#2b2118"/><polygon points="${n(x - 14)},${n(y - 78)} ${n(x + 56)},${n(y - 132)} ${n(x + 126)},${n(y - 78)}" fill="#171008"/>` +
`<rect x="${n(x + 82)}" y="${n(y - 128)}" width="17" height="36" fill="#3a2c1e"/>` +
[0, 1, 2].map(i => `<circle cx="${n(x + 92 + i * 9)}" cy="${n(y - 140 - i * 17)}" r="${n(8 + i * 4)}" fill="#cbd5e1" opacity="${.34 - i * .08}"/>`).join('') +
`<rect x="${n(x + 16)}" y="${n(y - 58)}" width="30" height="32" rx="3" fill="#fde68a"/><line x1="${n(x + 31)}" y1="${n(y - 58)}" x2="${n(x + 31)}" y2="${n(y - 26)}" stroke="#92400e" stroke-width="3"/><line x1="${n(x + 16)}" y1="${n(y - 42)}" x2="${n(x + 46)}" y2="${n(y - 42)}" stroke="#92400e" stroke-width="3"/>` +
`<rect x="${n(x + 64)}" y="${n(y - 52)}" width="30" height="52" rx="4" fill="#4a2f1a"/><circle cx="${n(x + 87)}" cy="${n(y - 26)}" r="3.4" fill="#fbbf24"/>` +
`<ellipse cx="${n(x + 31)}" cy="${n(y + 12)}" rx="42" ry="6" fill="#fde68a" opacity=".22"/>`;
})() +
`<path d="M250 500 Q330 452 430 462 Q560 474 660 500Z" fill="#1c2c42"/>` +
fireflies(24) + mist(438, .1);
} else if (kind === 'sun') {
const sx = rr(350, 450), sy = tod === 'day' ? rr(150, 190) : tod === 'night' ? 130 : rr(292, 322);
scene = (tod === 'night' ? moonAt(sx, sy, 56) : sunAt(sx, sy, tod === 'sunset' ? 88 : 66)) +
clouds(4, 210, tod === 'sunset' ? '#fda4af' : PAL.cloud, tod === 'sunset' ? .55 : PAL.cloudOp, 1.15) +
(tod === 'night' ? '' : birds(6, tod === 'sunset' ? 'rgba(40,16,50,.8)' : PAL.bird)) +
`<path d="M0 392 Q200 332 420 382 Q630 428 800 368 V500 H0Z" fill="${PAL.hillFar}"/>` +
`<path d="M0 448 Q240 402 480 442 Q660 470 800 438 V500 H0Z" fill="${PAL.hillNear}"/>` +
tree(rr(88, 135), 470, rr(165, 205), tod === 'day' ? '#1e8a4c' : '#1d2b26') +
tree(rr(665, 720), 478, rr(140, 180), tod === 'day' ? '#22a35a' : '#16241f') +
Array.from({ length: 7 }, (_, i) => `<path d="M${n(60 + i * 112)} 500 Q${n(120 + i * 96)} 462 ${n(190 + i * 82)} 448" stroke="${tod === 'day' ? '#157347' : '#0d2018'}" stroke-width="5" fill="none" opacity=".55"/>`).join('') +
grass(499, 58, tod === 'day' ? '#22c55e' : '#173d2a', true) +
(tod === 'night' ? fireflies(20) : sparkles(9, 60, 740, 330, 470, '#fde68a', .65));
} else if (kind === 'heart') {
const fill = mainChosen ? `url(#${uid}main)` : `url(#${uid}heart)`;
scene = Array.from({ length: 22 }, () =>
`<circle cx="${n(rr(24, 776))}" cy="${n(rr(24, 476))}" r="${n(rr(7, 30))}" fill="${pick(['#f472b6', '#c084fc', main, '#fda4af'])}" opacity="${n(rr(.07, .2))}"/>`).join('') +
shadow(400, 448, 150, .38) +
heartPath(400, 248, 1.42, fill) +
heartPath(400, 248, 1.42, 'none') .replace('fill="none"', `fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width="2.4"`) +
`<ellipse cx="332" cy="168" rx="52" ry="27" fill="#fff" opacity=".34" transform="rotate(-32 332 168)"/>` +
Array.from({ length: 9 }, () =>
heartPath(rr(60, 740), rr(55, 430), rr(.1, .3), pick(['#f472b6', '#fb7185', '#c084fc', main]), rr(.5, .95))).join('') +
sparkles(18, 40, 760, 30, 460, '#fbcfe8', .9);
} else if (kind === 'desert') {
scene = skyBody(rr(620, 700), 100, 50) +
`<path d="M0 356 Q210 292 430 350 Q640 402 800 338 V500 H0Z" fill="${tod === 'night' ? '#7a5a34' : '#e8a84c'}"/>` +
`<path d="M0 356 Q210 292 430 350 Q640 402 800 338" stroke="${tod === 'night' ? '#a37f4a' : '#fcd9a0'}" stroke-width="5" fill="none" opacity=".8"/>` +
`<path d="M0 438 Q260 376 520 432 Q680 464 800 428 V500 H0Z" fill="${tod === 'night' ? '#5d4426' : '#d98a2b'}"/>` +
Array.from({ length: 8 }, (_, i) =>
`<path d="M${n(rr(0, 120) + i * 8)} ${n(452 + i * 5)} Q400 ${n(408 + i * 9)} ${n(800 - rr(0, 90))} ${n(446 + i * 5)}" stroke="${tod === 'night' ? '#4a351e' : '#b96f1e'}" stroke-width="3" fill="none" opacity=".5"/>`).join('') +
(() => { const x = rr(105, 150);
return `<ellipse cx="${n(x + 26)}" cy="466" rx="86" ry="17" fill="url(#${uid}water)"/><ellipse cx="${n(x + 8)}" cy="462" rx="34" ry="5" fill="#e0f2fe" opacity=".55"/>` +
`<path d="M${n(x)} 462 Q${n(x + 14)} 386 ${n(x + 34)} 322" stroke="#8a5a2b" stroke-width="13" fill="none" stroke-linecap="round"/>` +
Array.from({ length: 7 }, (_, i) => { const a = -2.75 + i * .46;
return `<path d="M${n(x + 34)} 322 Q${n(x + 34 + Math.cos(a) * 58)} ${n(322 + Math.sin(a) * 44 - 16)} ${n(x + 34 + Math.cos(a) * 104)} ${n(322 + Math.sin(a) * 62 + 26)}" stroke="${tod === 'night' ? '#14532d' : '#1e9e57'}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }).join('') +
`<circle cx="${n(x + 26)}" cy="334" r="8" fill="#b45309"/><circle cx="${n(x + 44)}" cy="336" r="7" fill="#92400e"/>`;
})() +
(() => { const x = rr(505, 575), y = 438, c = tod === 'night' ? '#2a1d12' : '#8a5a2b';
return `${shadow(x, y + 34, 92, .3)}<g stroke="${c}" stroke-linecap="round" fill="none">` +
`<path d="M${n(x - 52)} ${n(y - 6)} L${n(x - 58)} ${n(y + 32)} M${n(x - 34)} ${n(y - 4)} L${n(x - 28)} ${n(y + 32)} M${n(x + 38)} ${n(y - 4)} L${n(x + 34)} ${n(y + 32)} M${n(x + 56)} ${n(y - 8)} L${n(x + 64)} ${n(y + 32)}" stroke-width="11"/>` +
`<path d="M${n(x + 62)} ${n(y - 34)} Q${n(x + 92)} ${n(y - 78)} ${n(x + 104)} ${n(y - 104)}" stroke-width="19"/>` +
`<path d="M${n(x - 74)} ${n(y - 30)} Q${n(x - 92)} ${n(y - 4)} ${n(x - 86)} ${n(y + 20)}" stroke-width="7"/></g>` +
`<ellipse cx="${n(x)}" cy="${n(y - 34)}" rx="80" ry="34" fill="${c}"/>` +
`<path d="M${n(x - 36)} ${n(y - 58)} Q${n(x)} ${n(y - 96)} ${n(x + 36)} ${n(y - 58)}Z" fill="${c}"/>` +
`<rect x="${n(x - 27)}" y="${n(y - 82)}" width="54" height="24" rx="7" fill="${mainChosen ? main : '#b91c1c'}"/>` +
`<ellipse cx="${n(x + 116)}" cy="${n(y - 108)}" rx="24" ry="13" fill="${c}" transform="rotate(18 ${n(x + 116)} ${n(y - 108)})"/>` +
`<circle cx="${n(x + 112)}" cy="${n(y - 112)}" r="3.2" fill="#120a04"/>`;
})() +
(() => { const x = rr(700, 745), y = 478, c = tod === 'night' ? '#14532d' : '#1e9e57';
return `${shadow(x, y + 4, 34, .25)}<g fill="${c}"><rect x="${n(x - 11)}" y="${n(y - 104)}" width="22" height="104" rx="11"/><rect x="${n(x - 38)}" y="${n(y - 76)}" width="16" height="42" rx="8"/><rect x="${n(x - 38)}" y="${n(y - 44)}" width="30" height="15" rx="7"/><rect x="${n(x + 22)}" y="${n(y - 88)}" width="16" height="48" rx="8"/><rect x="${n(x + 8)}" y="${n(y - 52)}" width="30" height="15" rx="7"/></g>${flowerAt(x, y - 112, .55, '#f472b6')}`;
})() +
Array.from({ length: 6 }, () => `<ellipse cx="${n(rr(30, 770))}" cy="${n(rr(458, 492))}" rx="${n(rr(9, 22))}" ry="${n(rr(5, 9))}" fill="#9a7b52" opacity=".8"/>`).join('') +
Array.from({ length: 7 }, (_, i) => `<ellipse cx="${n(300 + i * 34)}" cy="${n(478 - (i % 2) * 9)}" rx="9" ry="4" fill="#a96f24" opacity=".55" transform="rotate(-14 ${n(300 + i * 34)} ${n(478 - (i % 2) * 9)})"/>`).join('');
} else if (kind === 'rain') {
scene =
Array.from({ length: 6 }, (_, i) => pine(50 + i * 138 + rr(-20, 20), 448, rr(110, 165), '#22303f')).join('') +
`<rect y="442" width="800" height="58" fill="${tod === 'night' ? '#0d1622' : '#334155'}"/>` +
Array.from({ length: 6 }, () => {
const x = rr(70, 730), y = rr(456, 488), rx = rr(42, 82);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(rx * .16)}" fill="#7dd3fc" opacity=".34"/>` +
[0.35, 0.62, 0.9].map(k => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx * k)}" ry="${n(rx * .16 * k)}" fill="none" stroke="#bae6fd" stroke-width="2" opacity=".5"/>`).join('');
}).join('') +
(has(t, ['برق', 'رعد', 'lightning']) || rnd() < .3
? `<polygon points="618,118 566,238 606,238 548,352 652,214 608,214 656,118" fill="#fde047" opacity=".92"/><polygon points="618,118 566,238 606,238 548,352 652,214 608,214 656,118" fill="url(#${uid}glow)" opacity=".6"/>` : '') +
clouds(6, 128, tod === 'night' ? '#1e293b' : '#3d4c63', .97, 1.5) +
clouds(4, 168, tod === 'night' ? '#2b3a52' : '#54677f', .9, 1.2) +
(() => { const x = rr(360, 440);
return `${shadow(x, 470, 74, .4)}<path d="M${n(x - 128)} 218 A128 128 0 0 1 ${n(x + 128)} 218 Q${n(x + 96)} 198 ${n(x + 64)} 218 Q${n(x + 32)} 198 ${n(x)} 218 Q${n(x - 32)} 198 ${n(x - 64)} 218 Q${n(x - 96)} 198 ${n(x - 128)} 218Z" fill="${mainChosen ? main : '#dc2626'}"/>` +
`<path d="M${n(x - 128)} 218 A128 128 0 0 1 ${n(x)} 90 L${n(x)} 218 Q${n(x - 32)} 198 ${n(x - 64)} 218 Q${n(x - 96)} 198 ${n(x - 128)} 218Z" fill="#fff" opacity=".16"/>` +
`<line x1="${n(x)}" y1="86" x2="${n(x)}" y2="338" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/><path d="M${n(x)} 338 q0 24 -24 20" stroke="#1f2937" stroke-width="6" fill="none" stroke-linecap="round"/>` +
`<circle cx="${n(x - 4)}" cy="272" r="25" fill="#f2c49b"/><path d="M${n(x - 30)} 268 a26 26 0 0 1 52 0 l0 -8 a26 20 0 0 0 -52 0Z" fill="#3b2a1a"/>` +
`<path d="M${n(x - 34)} 300 Q${n(x)} 284 ${n(x + 30)} 300 L${n(x + 40)} 408 L${n(x - 42)} 408Z" fill="#1e3a5f"/>` +
`<path d="M${n(x + 24)} 316 Q${n(x + 44)} 330 ${n(x + 26)} 344" stroke="#1e3a5f" stroke-width="15" fill="none" stroke-linecap="round"/>` +
`<path d="M${n(x - 18)} 408 L${n(x - 24)} 462 M${n(x + 18)} 408 L${n(x + 28)} 462" stroke="#17263c" stroke-width="16" stroke-linecap="round"/>` +
`<path d="M${n(x - 40)} 466 h34 M${n(x + 14)} 466 h36" stroke="#facc15" stroke-width="11" stroke-linecap="round"/>`;
})() +
Array.from({ length: 86 }, () => {
const x = rr(-10, 810), y = rr(120, 470), len = rr(24, 42);
return `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x - len * .28)}" y2="${n(y + len)}" stroke="#bae6fd" stroke-width="${n(rr(1.8, 3.2))}" stroke-linecap="round" opacity="${n(rr(.35, .85))}"/>`;
}).join('') +
Array.from({ length: 18 }, () => `<path d="M${n(rr(20, 780))} ${n(rr(452, 492))} q7 -10 14 0" stroke="#e0f2fe" stroke-width="2.4" fill="none" opacity=".65"/>`).join('');
} else if (kind === 'snow') {
scene = (tod === 'night' ? moonAt(672, 96, 42) : sunAt(672, 96, 40)) +
`<path d="M0 392 Q220 332 460 384 Q650 424 800 378 V500 H0Z" fill="${tod === 'night' ? '#b9c9de' : '#eef6ff'}"/>` +
`<path d="M0 452 Q260 412 520 448 Q680 468 800 444 V500 H0Z" fill="${tod === 'night' ? '#93a9c4' : '#ffffff'}"/>` +
Array.from({ length: 8 }, (_, i) => pine(42 + i * 100 + rr(-22, 22), rr(430, 466), rr(105, 168), tod === 'night' ? '#123a2a' : '#1e6b45', true)).join('') +
(() => { const x = rr(575, 625), y = 458;
return `${shadow(x + 62, y + 6, 86, .22)}<rect x="${n(x)}" y="${n(y - 84)}" width="124" height="84" fill="#7c4a21"/><polygon points="${n(x - 16)},${n(y - 84)} ${n(x + 62)},${n(y - 142)} ${n(x + 140)},${n(y - 84)}" fill="#5b3413"/>` +
`<polygon points="${n(x - 16)},${n(y - 84)} ${n(x + 62)},${n(y - 142)} ${n(x + 140)},${n(y - 84)} ${n(x + 122)},${n(y - 84)} ${n(x + 62)},${n(y - 128)} ${n(x + 2)},${n(y - 84)}" fill="#fff"/>` +
`<rect x="${n(x + 90)}" y="${n(y - 136)}" width="17" height="38" fill="#6b4423"/>` +
[0, 1, 2].map(i => `<circle cx="${n(x + 100 + i * 10)}" cy="${n(y - 148 - i * 18)}" r="${n(8 + i * 4.5)}" fill="#fff" opacity="${.55 - i * .13}"/>`).join('') +
`<rect x="${n(x + 18)}" y="${n(y - 62)}" width="32" height="34" rx="3" fill="#fde68a"/><line x1="${n(x + 34)}" y1="${n(y - 62)}" x2="${n(x + 34)}" y2="${n(y - 28)}" stroke="#7c4a21" stroke-width="3"/>` +
`<rect x="${n(x + 70)}" y="${n(y - 56)}" width="32" height="56" rx="4" fill="#4a2f1a"/><circle cx="${n(x + 94)}" cy="${n(y - 28)}" r="3.4" fill="#fbbf24"/>`;
})() +
(() => { const x = rr(255, 330);
return `${shadow(x, 476, 66, .2)}<circle cx="${n(x)}" cy="428" r="50" fill="#fff"/><circle cx="${n(x)}" cy="352" r="37" fill="#fff"/><circle cx="${n(x)}" cy="292" r="27" fill="#fff"/>` +
`<circle cx="${n(x - 16)}" cy="414" r="13" fill="#dbeafe" opacity=".7"/><circle cx="${n(x - 10)}" cy="340" r="9" fill="#dbeafe" opacity=".7"/>` +
`<path d="M${n(x - 34)} 366 Q${n(x - 84)} 338 ${n(x - 102)} 300 M${n(x + 34)} 366 Q${n(x + 82)} 344 ${n(x + 104)} 312" stroke="#7c4a21" stroke-width="7" fill="none" stroke-linecap="round"/>` +
`<circle cx="${n(x - 9)}" cy="286" r="3.6" fill="#111827"/><circle cx="${n(x + 9)}" cy="286" r="3.6" fill="#111827"/><polygon points="${n(x)},292 ${n(x + 36)},299 ${n(x)},306" fill="#f97316"/>` +
`<path d="M${n(x - 13)} 308 Q${n(x)} 316 ${n(x + 13)} 308" stroke="#334155" stroke-width="3" fill="none" stroke-linecap="round"/>` +
`<rect x="${n(x - 30)}" y="316" width="60" height="15" rx="7" fill="${mainChosen ? main : '#dc2626'}"/><rect x="${n(x + 12)}" y="326" width="16" height="42" rx="6" fill="${mainChosen ? main : '#b91c1c'}"/>` +
[344, 366, 420, 444].map(y => `<circle cx="${n(x)}" cy="${y}" r="4.4" fill="#1f2937"/>`).join('') +
`<rect x="${n(x - 27)}" y="258" width="54" height="10" rx="5" fill="#1f2937"/><rect x="${n(x - 18)}" y="222" width="36" height="38" rx="4" fill="#1f2937"/><rect x="${n(x - 18)}" y="248" width="36" height="10" fill="${mainChosen ? main : '#dc2626'}"/>`;
})() +
Array.from({ length: 9 }, (_, i) => `<ellipse cx="${n(120 + i * 62)}" cy="${n(482 - (i % 2) * 10)}" rx="11" ry="4.4" fill="#b8cadd" opacity=".75"/>`).join('') +
Array.from({ length: 78 }, () => `<circle cx="${n(rr(4, 796))}" cy="${n(rr(4, 486))}" r="${n(rr(1.6, 4.6))}" fill="#fff" opacity="${n(rr(.5, 1))}"/>`).join('') +
sparkles(10, 30, 770, 360, 485, '#ffffff', .8);
} else if (kind === 'river') {
scene = skyBody(rr(640, 705), 94, 42) +
`<path d="M0 316 Q210 262 430 308 Q640 350 800 300 V500 H0Z" fill="${PAL.hillFar}"/>` +
`<rect y="352" width="800" height="148" fill="url(#${uid}ground)"/>` +
`<path d="M322 500 C348 438 306 402 338 356 C356 330 352 318 360 300 L452 300 C446 332 486 366 472 410 C458 452 500 476 528 500Z" fill="url(#${uid}water)"/>` +
`<path d="M322 500 C348 438 306 402 338 356 C356 330 352 318 360 300 M452 300 C446 332 486 366 472 410 C458 452 500 476 528 500" stroke="${tod === 'night' ? '#6b5a43' : '#e6cf9a'}" stroke-width="9" fill="none" opacity=".85"/>` +
[-34, 0, 34].map(off =>
`<path d="M${n(408 + off)} 312 C${n(392 + off)} 360 ${n(372 + off)} 404 ${n(398 + off)} 488" stroke="#e0f2fe" stroke-width="4" fill="none" stroke-dasharray="20 24" stroke-linecap="round" opacity=".65"/>`).join('') +
sparkles(12, 320, 500, 320, 485, '#bae6fd', .8) +
`<path d="M238 402 Q400 332 562 402 L562 426 Q400 360 238 426Z" fill="#8a5a2b"/>` +
Array.from({ length: 9 }, (_, i) => { const x = 262 + i * 35, y = 398 - Math.sin(i / 8 * Math.PI) * 34;
return `<line x1="${n(x)}" y1="${n(y - 34)}" x2="${n(x)}" y2="${n(y + 8)}" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/>`; }).join('') +
`<path d="M246 376 Q400 308 554 376" stroke="#a9713a" stroke-width="8" fill="none" stroke-linecap="round"/>` +
Array.from({ length: 7 }, (_, i) => `<line x1="${n(282 + i * 40)}" y1="${n(404 - Math.sin(i / 6 * Math.PI) * 30)}" x2="${n(282 + i * 40)}" y2="${n(424 - Math.sin(i / 6 * Math.PI) * 30)}" stroke="#5b3a17" stroke-width="4" opacity=".6"/>`).join('') +
[92, 196, 618, 716].map((x, i) => tree(x + rr(-14, 14), rr(458, 490), rr(150, 215), pick(tod === 'night' ? ['#14532d', '#166534'] : ['#22c55e', '#16a34a', '#2fbf71']))).join('') +
Array.from({ length: 10 }, () => {
const x = pick([rr(286, 330), rr(478, 522)]), y = rr(420, 492);
return `<path d="M${n(x)} ${n(y)} Q${n(x + rr(-6, 6))} ${n(y - 34)} ${n(x + rr(-10, 10))} ${n(y - 58)}" stroke="#1e8a4c" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="${n(x - 4)}" y="${n(y - 72)}" width="8" height="24" rx="4" fill="#7c4a21"/>`;
}).join('') +
[[352, 452], [452, 472]].map(([x, y]) =>
`<ellipse cx="${n(x)}" cy="${n(y + 10)}" rx="30" ry="5" fill="#e0f2fe" opacity=".45"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="25" ry="14" fill="#f8fafc"/><circle cx="${n(x + 20)}" cy="${n(y - 13)}" r="10" fill="#f8fafc"/><polygon points="${n(x + 28)},${n(y - 14)} ${n(x + 42)},${n(y - 10)} ${n(x + 28)},${n(y - 6)}" fill="#f59e0b"/><circle cx="${n(x + 23)}" cy="${n(y - 15)}" r="2" fill="#111827"/><path d="M${n(x - 14)} ${n(y - 4)} Q${n(x + 2)} ${n(y - 14)} ${n(x + 12)} ${n(y - 2)}" stroke="#cbd5e1" stroke-width="4" fill="none"/>`).join('') +
grass(499, 48, tod === 'night' ? '#166534' : '#22c55e', true) +
(tod === 'night' ? fireflies(18) : '');
} else if (kind === 'farm') {
scene = skyBody(rr(105, 160), 96, 44) +
`<path d="M0 330 Q220 282 450 322 Q650 356 800 314 V500 H0Z" fill="${PAL.hillFar}"/>` +
`<rect y="356" width="800" height="144" fill="url(#${uid}ground)"/>` +
Array.from({ length: 13 }, (_, i) =>
`<path d="M${n(400 + (i - 6) * 24)} 360 L${n(400 + (i - 6) * 118)} 500" stroke="${tod === 'night' ? '#0d2b1c' : '#157347'}" stroke-width="6" opacity=".6"/>`).join('') +
Array.from({ length: 52 }, () => {
const y = rr(372, 492), spread = (y - 356) * 2.1;
return `<circle cx="${n(400 + rr(-spread, spread))}" cy="${n(y)}" r="${n(rr(2.6, 5))}" fill="${pick(['#facc15', '#fde047', '#fff7cc'])}" opacity=".92"/>`;
}).join('') +
`<path d="M368 500 Q392 448 470 420 L540 420 Q470 456 452 500Z" fill="${tod === 'night' ? '#5d4a33' : '#d9b77c'}"/>` +
(() => { const x = rr(552, 588), y = 424;
return `${shadow(x + 78, y + 6, 104, .26)}<rect x="${n(x - 58)}" y="${n(y - 150)}" width="46" height="150" fill="#c3ccd8"/><path d="M${n(x - 58)} ${n(y - 150)} A23 23 0 0 1 ${n(x - 12)} ${n(y - 150)}Z" fill="#8fa0b5"/>` +
[0, 1, 2, 3].map(i => `<line x1="${n(x - 58)}" y1="${n(y - 116 + i * 34)}" x2="${n(x - 12)}" y2="${n(y - 116 + i * 34)}" stroke="#8fa0b5" stroke-width="3"/>`).join('') +
`<rect x="${n(x)}" y="${n(y - 118)}" width="168" height="118" fill="#b91c1c"/><rect x="${n(x)}" y="${n(y - 118)}" width="168" height="118" fill="#000" opacity="${tod === 'night' ? .3 : 0}"/>` +
`<polygon points="${n(x - 16)},${n(y - 118)} ${n(x + 84)},${n(y - 188)} ${n(x + 184)},${n(y - 118)}" fill="#7f1d1d"/>` +
`<rect x="${n(x + 58)}" y="${n(y - 76)}" width="54" height="76" fill="#fef3c7"/><path d="M${n(x + 58)} ${n(y - 76)} L${n(x + 112)} ${n(y)} M${n(x + 112)} ${n(y - 76)} L${n(x + 58)} ${n(y)}" stroke="#b91c1c" stroke-width="6"/>` +
`<rect x="${n(x + 66)}" y="${n(y - 142)}" width="38" height="34" fill="#fef3c7"/><line x1="${n(x + 85)}" y1="${n(y - 142)}" x2="${n(x + 85)}" y2="${n(y - 108)}" stroke="#b91c1c" stroke-width="4"/>` +
`<rect x="${n(x + 16)}" y="${n(y - 84)}" width="28" height="28" fill="${tod === 'day' ? '#bae6fd' : '#fde68a'}"/><rect x="${n(x + 126)}" y="${n(y - 84)}" width="28" height="28" fill="${tod === 'day' ? '#bae6fd' : '#fde68a'}"/>`;
})() +
tree(rr(84, 128), 452, rr(165, 205), tod === 'night' ? '#14532d' : '#22a35a') +
`<g fill="#8a5a2b"><rect x="0" y="442" width="330" height="8"/><rect x="0" y="468" width="330" height="8"/>` +
Array.from({ length: 7 }, (_, i) => `<rect x="${n(16 + i * 50)}" y="428" width="11" height="62" rx="4"/>`).join('') + `</g>` +
[[392, 470, 25], [452, 484, 19]].map(([x, y, r]) =>
`${shadow(x, y + r * .8, r * 1.1, .24)}<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#eab308"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * .66)}" fill="none" stroke="#b45309" stroke-width="3.4"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * .34)}" fill="none" stroke="#b45309" stroke-width="3"/>`).join('') +
grass(499, 42, tod === 'night' ? '#166534' : '#22c55e', true);
} else if (kind === 'mosque') {
const wallC = tod === 'day' ? '#f3e5c3' : tod === 'sunset' ? '#d9b48f' : '#b8a888';
const domeC = mainChosen ? main : '#0f766e';
const minaret = x =>
`${shadow(x, 462, 40, .3)}<rect x="${n(x - 17)}" y="196" width="34" height="264" fill="${wallC}"/><rect x="${n(x - 17)}" y="196" width="10" height="264" fill="#fff" opacity=".22"/>` +
`<rect x="${n(x - 27)}" y="252" width="54" height="15" rx="5" fill="${shade(wallC, -34)}"/><rect x="${n(x - 27)}" y="338" width="54" height="13" rx="5" fill="${shade(wallC, -34)}"/>` +
`<polygon points="${n(x - 24)},198 ${n(x)},104 ${n(x + 24)},198" fill="${domeC}"/><circle cx="${n(x)}" cy="94" r="7" fill="#fbbf24"/>` +
`<path d="M${n(x + 7)} 78 A11 11 0 1 0 ${n(x + 7)} 100 A8.6 8.6 0 1 1 ${n(x + 7)} 78Z" fill="#fde68a"/>` +
[286, 372].map(y => `<path d="M${n(x - 8)} ${y + 30} L${n(x - 8)} ${y + 8} Q${n(x)} ${y - 6} ${n(x + 8)} ${y + 8} L${n(x + 8)} ${y + 30}Z" fill="${tod === 'day' ? '#7dd3fc' : '#fde68a'}"/>`).join('');
scene = skyBody(rr(655, 715), 92, 38) +
`<rect y="456" width="800" height="44" fill="${tod === 'night' ? '#14102e' : tod === 'sunset' ? '#4a3350' : '#c9b18a'}"/>` +
Array.from({ length: 7 }, (_, i) => `<ellipse cx="${n(90 + i * 104)}" cy="${n(474 + (i % 2) * 12)}" rx="34" ry="5" fill="#fde68a" opacity="${tod === 'day' ? .12 : .24}"/>`).join('') +
minaret(132) + minaret(668) +
`${shadow(400, 464, 215, .32)}<rect x="218" y="300" width="364" height="160" fill="${wallC}"/><rect x="218" y="300" width="52" height="160" fill="#fff" opacity=".2"/>` +
`<rect x="206" y="288" width="388" height="17" rx="6" fill="${shade(wallC, -40)}"/>` +
`<path d="M400 150 C478 214 524 248 532 292 L268 292 C276 248 322 214 400 150Z" fill="${domeC}"/>` +
[-120, -72, -30, 30, 72, 120].map(dx =>
`<path d="M400 158 Q${n(400 + dx * .72)} 224 ${n(400 + dx)} 290" stroke="#ffffff" stroke-width="3" fill="none" opacity=".22"/>`).join('') +
`<ellipse cx="356" cy="218" rx="42" ry="66" fill="#fff" opacity=".14" transform="rotate(-18 356 218)"/>` +
`<line x1="400" y1="150" x2="400" y2="112" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/><circle cx="400" cy="106" r="8" fill="#fbbf24"/>` +
`<path d="M412 76 A19 19 0 1 0 412 114 A15 15 0 1 1 412 76Z" fill="#fde68a"/>` +
Array.from({ length: 5 }, (_, i) => {
const x = 272 + i * 64;
if (i === 2) return '';
return `<path d="M${x - 17} 414 L${x - 17} 356 Q${x} 330 ${x + 17} 356 L${x + 17} 414Z" fill="${tod === 'day' ? '#7dd3fc' : '#fde68a'}"/><line x1="${x}" y1="342" x2="${x}" y2="414" stroke="${shade(wallC, -60)}" stroke-width="3.4"/>`;
}).join('') +
`<path d="M368 460 L368 372 Q400 338 432 372 L432 460Z" fill="#134e4a"/><line x1="400" y1="352" x2="400" y2="460" stroke="#0b3532" stroke-width="4"/><circle cx="388" cy="416" r="4" fill="#fbbf24"/><circle cx="412" cy="416" r="4" fill="#fbbf24"/>` +
`<rect x="338" y="460" width="124" height="10" fill="${shade(wallC, -52)}"/><rect x="322" y="470" width="156" height="10" fill="${shade(wallC, -70)}"/>` +
[196, 604].map(x =>
`<path d="M${x} 462 Q${n(x + 8)} 402 ${n(x + 20)} 352" stroke="#7c4a21" stroke-width="10" fill="none" stroke-linecap="round"/>` +
Array.from({ length: 6 }, (_, i) => { const a = -2.8 + i * .5;
return `<path d="M${n(x + 20)} 352 Q${n(x + 20 + Math.cos(a) * 42)} ${n(352 + Math.sin(a) * 34 - 12)} ${n(x + 20 + Math.cos(a) * 76)} ${n(352 + Math.sin(a) * 48 + 20)}" stroke="${tod === 'night' ? '#14532d' : '#1e9e57'}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }).join('')).join('') +
(tod === 'day' ? '' : Array.from({ length: 9 }, (_, i) => {
const x = 238 + i * 41, y = 322 + Math.sin(i / 8 * Math.PI) * 16;
return `<circle cx="${n(x)}" cy="${n(y)}" r="17" fill="url(#${uid}glow)"/><rect x="${n(x - 5)}" y="${n(y - 8)}" width="10" height="16" rx="4" fill="#fbbf24"/>`;
}).join(''));
} else if (kind === 'rocket') {
const cx = rr(370, 430), top = rr(66, 92);
scene =
`<ellipse cx="180" cy="130" rx="230" ry="86" fill="${main}" opacity=".18" filter="url(#${uid}soft)"/>` +
`<ellipse cx="650" cy="380" rx="240" ry="96" fill="#7c3aed" opacity=".18" filter="url(#${uid}soft)"/>` +
sparkles(15, 24, 776, 20, 440, '#e9d5ff', .85) +
moonAt(rr(645, 705), rr(82, 118), rr(30, 40)) +
(() => { const x = rr(105, 150), y = rr(92, 130);
return `<g transform="rotate(-18 ${n(x)} ${n(y)})"><rect x="${n(x - 72)}" y="${n(y - 13)}" width="52" height="26" rx="4" fill="#2563eb"/><rect x="${n(x + 20)}" y="${n(y - 13)}" width="52" height="26" rx="4" fill="#2563eb"/>` +
[-58, -42, 34, 50].map(dx => `<line x1="${n(x + dx)}" y1="${n(y - 13)}" x2="${n(x + dx)}" y2="${n(y + 13)}" stroke="#93c5fd" stroke-width="2.4"/>`).join('') +
`<rect x="${n(x - 17)}" y="${n(y - 18)}" width="34" height="36" rx="6" fill="#cbd5e1"/><circle cx="${n(x)}" cy="${n(y)}" r="8" fill="#38bdf8"/></g>`;
})() +
`<circle cx="400" cy="760" r="330" fill="url(#${uid}planet2)" opacity=".9"/>` +
`<path d="M70 478 Q400 420 730 478 L730 500 L70 500Z" fill="#0b2a4a" opacity=".55"/>` +
`<rect x="${n(cx - 108)}" y="452" width="216" height="15" rx="6" fill="#475569"/>` +
Array.from({ length: 10 }, () => {
const x = cx + rr(-150, 150), y = rr(438, 478), r = rr(24, 52);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * .48)}" fill="#cbd5e1" opacity="${n(rr(.35, .7))}"/>`;
}).join('') +
`<path d="M${n(cx - 30)} 392 Q${n(cx)} 500 ${n(cx + 30)} 392Z" fill="#f97316"/><path d="M${n(cx - 19)} 392 Q${n(cx)} 472 ${n(cx + 19)} 392Z" fill="#fbbf24"/><path d="M${n(cx - 10)} 392 Q${n(cx)} 440 ${n(cx + 10)} 392Z" fill="#fff7cc"/>` +
Array.from({ length: 20 }, () => `<circle cx="${n(cx + rr(-72, 72))}" cy="${n(rr(396, 486))}" r="${n(rr(1.8, 4))}" fill="${pick(['#fdba74', '#fde68a', '#fff'])}" opacity="${n(rr(.5, 1))}"/>`).join('') +
Array.from({ length: 8 }, () => { const x = cx + pick([-1, 1]) * rr(74, 150), y = rr(120, 360);
return `<line x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y + rr(34, 66))}" stroke="#bae6fd" stroke-width="3" stroke-linecap="round" opacity=".45"/>`; }).join('') +
`<path d="M${n(cx - 42)} 330 L${n(cx - 96)} 428 L${n(cx - 40)} 404Z" fill="#dc2626"/><path d="M${n(cx + 42)} 330 L${n(cx + 96)} 428 L${n(cx + 40)} 404Z" fill="#dc2626"/>` +
`<path d="M${n(cx - 46)} 398 C${n(cx - 52)} 300 ${n(cx - 34)} ${n(top + 92)} ${n(cx)} ${n(top)} C${n(cx + 34)} ${n(top + 92)} ${n(cx + 52)} 300 ${n(cx + 46)} 398Z" fill="url(#${uid}body)"/>` +
`<path d="M${n(cx - 27)} ${n(top + 74)} C${n(cx - 17)} ${n(top + 34)} ${n(cx)} ${n(top)} ${n(cx)} ${n(top)} C${n(cx)} ${n(top)} ${n(cx + 17)} ${n(top + 34)} ${n(cx + 27)} ${n(top + 74)} Q${n(cx)} ${n(top + 92)} ${n(cx - 27)} ${n(top + 74)}Z" fill="${mainChosen ? main : '#dc2626'}"/>` +
`<circle cx="${n(cx)}" cy="${n(top + 150)}" r="31" fill="#38bdf8" stroke="#94a3b8" stroke-width="8"/><ellipse cx="${n(cx - 11)}" cy="${n(top + 139)}" rx="13" ry="8" fill="#fff" opacity=".75" transform="rotate(-28 ${n(cx - 11)} ${n(top + 139)})"/>` +
`<rect x="${n(cx - 47)}" y="338" width="94" height="19" fill="${mainChosen ? main : '#2563eb'}"/>` +
`<rect x="${n(cx - 47)}" y="368" width="94" height="8" fill="#94a3b8" opacity=".7"/>` +
`<ellipse cx="${n(cx - 24)}" cy="268" rx="11" ry="86" fill="#fff" opacity=".5"/>`;
} else if (kind === 'school') {
scene = skyBody(rr(655, 715), 92, 40) +
`<rect y="420" width="800" height="80" fill="url(#${uid}ground)"/>` +
`<path d="M352 500 L386 430 L414 430 L452 500Z" fill="${tod === 'night' ? '#6b5a43' : '#e2cf9f'}"/>` +
Array.from({ length: 5 }, (_, i) => `<line x1="${n(368 - i * 3)}" y1="${n(442 + i * 13)}" x2="${n(436 + i * 3)}" y2="${n(442 + i * 13)}" stroke="#b49b62" stroke-width="3" opacity=".6"/>`).join('') +
`${shadow(400, 438, 238, .26)}<rect x="196" y="238" width="408" height="196" fill="${tod === 'night' ? '#a89878' : '#fef3c7'}"/><rect x="196" y="238" width="56" height="196" fill="#fff" opacity=".25"/>` +
`<polygon points="168,240 400,126 632,240" fill="#b45309"/><polygon points="168,240 400,126 400,240" fill="#fff" opacity=".13"/>` +
Array.from({ length: 6 }, (_, i) => `<line x1="${n(214 + i * 36)}" y1="${n(224 - i * 15)}" x2="${n(586 - i * 36)}" y2="${n(224 - i * 15)}" stroke="#92400e" stroke-width="3" opacity=".45"/>`).join('') +
`<line x1="400" y1="126" x2="400" y2="66" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>` +
`<path d="M400 66 Q432 56 462 68 Q432 82 400 92Z" fill="${mainChosen ? main : '#2563eb'}"/>` +
`<circle cx="400" cy="196" r="31" fill="#fff" stroke="#92400e" stroke-width="6"/>` +
Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6;
return `<circle cx="${n(400 + Math.cos(a) * 23)}" cy="${n(196 + Math.sin(a) * 23)}" r="2.2" fill="#334155"/>`; }).join('') +
`<path d="M400 196 L400 178 M400 196 L414 204" stroke="#111827" stroke-width="5" stroke-linecap="round"/>` +
`<rect x="330" y="252" width="140" height="26" rx="8" fill="#92400e"/><rect x="344" y="261" width="112" height="8" rx="4" fill="#fde68a" opacity=".85"/>` +
Array.from({ length: 6 }, (_, i) => {
const x = 232 + (i % 3) * 138, y = 292 + Math.floor(i / 3) * 76;
if (i === 4) return '';
return `<rect x="${x - 4}" y="${y - 4}" width="76" height="60" rx="5" fill="#92400e"/><rect x="${x}" y="${y}" width="68" height="52" fill="${tod === 'day' ? '#7dd3fc' : '#fde68a'}"/><line x1="${x + 34}" y1="${y}" x2="${x + 34}" y2="${y + 52}" stroke="#92400e" stroke-width="4"/><polygon points="${x + 6},${y + 46} ${x + 30},${y + 6} ${x + 44},${y + 6} ${x + 20},${y + 46}" fill="#fff" opacity=".4"/>`;
}).join('') +
`<path d="M362 434 L362 356 Q400 330 438 356 L438 434Z" fill="#7c4a21"/><line x1="400" y1="344" x2="400" y2="434" stroke="#5b3413" stroke-width="4"/><circle cx="388" cy="398" r="4" fill="#fbbf24"/><circle cx="412" cy="398" r="4" fill="#fbbf24"/>` +
`<rect x="344" y="434" width="112" height="9" fill="#b49b62"/><rect x="330" y="443" width="140" height="9" fill="#9a8252"/>` +
tree(104, 452, 178, tod === 'night' ? '#14532d' : '#22a35a') + tree(696, 452, 178, tod === 'night' ? '#14532d' : '#16a34a') +
Array.from({ length: 8 }, () => `<ellipse cx="${n(rr(180, 620))}" cy="${n(rr(430, 446))}" rx="${n(rr(22, 38))}" ry="13" fill="${tod === 'night' ? '#123524' : '#1e8a4c'}"/>`).join('') +
`<g><rect x="96" y="462" width="86" height="17" rx="4" fill="#2563eb"/><rect x="104" y="446" width="74" height="16" rx="4" fill="#dc2626"/><rect x="112" y="431" width="62" height="15" rx="4" fill="#f59e0b"/><rect x="104" y="449" width="58" height="4" fill="#fff" opacity=".75"/></g>` +
`<g transform="rotate(24 668 462)"><rect x="658" y="414" width="17" height="76" fill="#facc15"/><polygon points="658,490 666,514 675,490" fill="#f2c49b"/><polygon points="663,503 666,514 670,503" fill="#111827"/><rect x="658" y="414" width="17" height="13" fill="#f472b6"/></g>` +
grass(499, 44, tod === 'night' ? '#166534' : '#22c55e', true);
} else if (kind === 'flowers') {
const petals = mainChosen ? [main, shade(main, 42), shade(main, -30), '#f472b6', '#c084fc'] : ['#ef4444', '#ec4899', '#8b5cf6', '#f97316', '#38bdf8', '#facc15'];
scene = skyBody(rr(640, 705), 94, 42) +
`<path d="M0 356 Q220 306 450 348 Q650 384 800 340 V500 H0Z" fill="${PAL.hillFar}"/>` +
`<rect y="404" width="800" height="96" fill="url(#${uid}ground)"/>` +
Array.from({ length: 70 }, () =>
`<circle cx="${n(rr(10, 790))}" cy="${n(rr(366, 492))}" r="${n(rr(2.4, 5.2))}" fill="${pick(petals)}" opacity="${n(rr(.65, 1))}"/>`).join('') +
grass(499, 72, tod === 'night' ? '#166534' : '#22c55e', false);
for (let i = 0; i < 8; i++) {
const x = 66 + i * 96 + rr(-18, 18), y = rr(272, 348), s = rr(.95, 1.35);
scene += `<path d="M${n(x)} 492 Q${n(x + rr(-16, 16))} ${n((y + 492) / 2)} ${n(x)} ${n(y + 24 * s)}" stroke="${tod === 'night' ? '#166534' : '#1e9e57'}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
`<ellipse cx="${n(x - 22 * s)}" cy="${n(y + 74 * s)}" rx="${n(24 * s)}" ry="${n(10 * s)}" fill="${tod === 'night' ? '#14532d' : '#22c55e'}" transform="rotate(-28 ${n(x - 22 * s)} ${n(y + 74 * s)})"/>` +
`<ellipse cx="${n(x + 22 * s)}" cy="${n(y + 96 * s)}" rx="${n(24 * s)}" ry="${n(10 * s)}" fill="${tod === 'night' ? '#166534' : '#16a34a'}" transform="rotate(28 ${n(x + 22 * s)} ${n(y + 96 * s)})"/>` +
flowerAt(x, y, s, pick(petals));
}
scene += tod === 'night' ? fireflies(22)
: butterfly(rr(170, 280), rr(190, 260), 1.05, '#f472b6') + butterfly(rr(520, 650), rr(170, 245), .85, '#38bdf8') +
Array.from({ length: 4 }, () => { const x = rr(90, 710), y = rr(180, 300);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="11" ry="8" fill="#facc15"/><path d="M${n(x - 4)} ${n(y - 7)} L${n(x - 4)} ${n(y + 7)} M${n(x + 3)} ${n(y - 8)} L${n(x + 3)} ${n(y + 8)}" stroke="#111827" stroke-width="3.4"/><ellipse cx="${n(x - 2)}" cy="${n(y - 12)}" rx="9" ry="5" fill="#fff" opacity=".75" transform="rotate(-24 ${n(x - 2)} ${n(y - 12)})"/>`; }).join('');
} else if (kind === 'stadium') {
let crowd = '';
for (let r2 = 0; r2 < 5; r2++) for (let i = 0; i < 64; i++)
crowd += `<circle cx="${n(14 + i * 12.2 + rr(-3, 3))}" cy="${n(118 + r2 * 17 + rr(-3, 3))}" r="${n(rr(3, 4.6))}" fill="${pick(['#f8fafc', main, '#38bdf8', '#f472b6', '#facc15'])}" opacity="${n(rr(.55, 1))}"/>`;
let stripes = '';
for (let i = 0; i < 8; i++) stripes += `<polygon points="${i * 100},500 ${i * 100 + 50},500 ${400 + (i - 3.5) * 62},318 ${400 + (i - 4) * 62},318" fill="${i % 2 ? '#15803d' : '#16a34a'}"/>`;
const flood = (x) => `<rect x="${x - 4}" y="66" width="8" height="150" fill="#334155"/><rect x="${x - 34}" y="34" width="68" height="38" rx="8" fill="#1e293b"/>` +
Array.from({ length: 8 }, (_, i) => `<circle cx="${x - 24 + (i % 4) * 16}" cy="${46 + Math.floor(i / 4) * 16}" r="6" fill="#fef9c3"/>`).join('') +
`<polygon points="${x - 30},72 ${x + 30},72 ${x + (x < 400 ? 190 : -190)},360 ${x + (x < 400 ? 30 : -30)},360" fill="#fef9c3" opacity=".10"/>`;
scene = `<rect y="96" width="800" height="122" fill="#1e293b"/>${crowd}<rect y="206" width="800" height="14" fill="${main}"/>` +
flood(84) + flood(716) + stripes +
`<ellipse cx="400" cy="420" rx="128" ry="34" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><line x1="400" y1="318" x2="400" y2="500" stroke="#fff" stroke-width="5" opacity=".75"/>` +
`<rect x="292" y="318" width="216" height="52" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>` +
shadow(400, 452, 44, .4) +
`<circle cx="400" cy="424" r="27" fill="#fff"/><polygon points="400,410 413,419 408,434 392,434 387,419" fill="#111827"/>` +
sparkles(10, 40, 760, 30, 200, '#fef9c3', .8);
} else if (kind === 'car') {
const carColor = mainChosen ? main : '#dc2626';
scene = skyBody(rr(120, 190), 96, 42) +
`<path d="M0 330 Q200 286 420 322 Q640 356 800 318 V500 H0Z" fill="${PAL.hillFar}"/>` +
`<rect y="384" width="800" height="116" fill="#1f2937"/>` +
Array.from({ length: 9 }, (_, i) => `<rect x="${i * 96 + 8}" y="438" width="56" height="9" rx="4" fill="#facc15" opacity=".9"/>`).join('') +
Array.from({ length: 7 }, () => `<line x1="${n(rr(20, 240))}" y1="${n(rr(300, 386))}" x2="${n(rr(280, 420))}" y2="${n(rr(300, 386))}" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round" opacity=".45"/>`).join('') +
shadow(430, 442, 250, .5) +
`<path d="M176 402 Q196 356 300 344 Q356 292 478 290 Q588 292 650 340 Q716 352 724 386 Q726 410 694 412 L640 414 A52 52 0 0 0 536 414 L356 414 A52 52 0 0 0 252 414 L206 412 Q172 410 176 402Z" fill="${carColor}"/>` +
`<path d="M330 342 Q376 304 466 302 L466 342Z M482 302 Q562 304 614 342 L482 342Z" fill="#bae6fd" opacity=".92"/>` +
`<path d="M196 388 Q420 366 712 384" stroke="#fff" stroke-width="6" fill="none" opacity=".35"/>` +
`<rect x="688" y="372" width="34" height="15" rx="7" fill="#fef08a"/><rect x="180" y="374" width="26" height="13" rx="6" fill="#fca5a5"/>` +
[304, 588].map(cx => `<circle cx="${cx}" cy="414" r="46" fill="#111827"/><circle cx="${cx}" cy="414" r="27" fill="#94a3b8"/><circle cx="${cx}" cy="414" r="10" fill="#334155"/>` +
[0, 60, 120, 180, 240, 300].map(a => `<line x1="${cx}" y1="414" x2="${n(cx + 24 * Math.cos(a * Math.PI / 180))}" y2="${n(414 + 24 * Math.sin(a * Math.PI / 180))}" stroke="#e2e8f0" stroke-width="6"/>`).join('')).join('') +
sparkles(8, 40, 760, 40, 280, '#fde68a', .7);
} else if (kind === 'waterfall') {
scene = skyBody(rr(640, 705), 92, 40) +
`<path d="M0 500 V180 L210 120 L330 210 V500Z" fill="${PAL.hillNear}"/><path d="M800 500 V160 L600 110 L478 205 V500Z" fill="${PAL.hillNear}"/>` +
`<path d="M330 205 Q404 178 478 205 L462 430 Q404 452 346 430Z" fill="#e0f2fe"/>` +
Array.from({ length: 16 }, () => { const x = rr(352, 456); return `<path d="M${n(x)} 214 Q${n(x + rr(-8, 8))} 320 ${n(x + rr(-12, 12))} 428" stroke="#7dd3fc" stroke-width="${n(rr(3, 7))}" fill="none" opacity="${n(rr(.5, .95))}" stroke-linecap="round"/>`; }).join('') +
`<ellipse cx="404" cy="452" rx="250" ry="42" fill="url(#${uid}water)"/>` +
Array.from({ length: 22 }, () => `<circle cx="${n(rr(300, 508))}" cy="${n(rr(416, 462))}" r="${n(rr(3, 9))}" fill="#fff" opacity="${n(rr(.4, .9))}"/>`).join('') +
tree(118, 430, 170, tod === 'night' ? '#14532d' : '#22c55e') + tree(688, 438, 190, tod === 'night' ? '#14532d' : '#16a34a') +
(tod === 'day' ? `<path d="M150 330 A300 300 0 0 1 660 330" fill="none" stroke="#f472b6" stroke-width="10" opacity=".55"/><path d="M172 330 A278 278 0 0 1 638 330" fill="none" stroke="#facc15" stroke-width="10" opacity=".55"/><path d="M194 330 A256 256 0 0 1 616 330" fill="none" stroke="#38bdf8" stroke-width="10" opacity=".55"/>` : fireflies(16));
} else if (kind === 'island') {
const palm = (x, base, h, lean) => `<path d="M${x} ${base} Q${x + lean * .4} ${base - h * .6} ${x + lean} ${base - h}" stroke="#92400e" stroke-width="13" fill="none" stroke-linecap="round"/>` +
[-70, -38, -8, 24, 56].map(a => `<path d="M${x + lean} ${base - h} Q${n(x + lean + 74 * Math.cos(a * Math.PI / 180))} ${n(base - h + 54 * Math.sin(a * Math.PI / 180) - 26)} ${n(x + lean + 118 * Math.cos(a * Math.PI / 180))} ${n(base - h + 74 * Math.sin(a * Math.PI / 180) + 26)}" stroke="${tod === 'night' ? '#166534' : '#16a34a'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('') +
`<circle cx="${x + lean - 10}" cy="${base - h + 12}" r="10" fill="#78350f"/><circle cx="${x + lean + 12}" cy="${base - h + 14}" r="9" fill="#92400e"/>`;
scene = skyBody(rr(620, 700), 96, 44) +
`<rect y="322" width="800" height="178" fill="url(#${uid}water)"/>` +
waveLayer(352, 8, '#ffffff', .22) + waveLayer(408, 11, '#0284c7', .4) +
`<ellipse cx="400" cy="448" rx="300" ry="52" fill="${tod === 'night' ? '#8a7350' : '#f2d492'}"/>` +
`<ellipse cx="400" cy="436" rx="238" ry="38" fill="${tod === 'night' ? '#a68a5c' : '#f7e3ac'}"/>` +
palm(322, 442, 168, -52) + palm(478, 446, 196, 58) + palm(402, 452, 128, 18) +
boat(rr(120, 180), 392, .55) +
Array.from({ length: 8 }, () => `<ellipse cx="${n(rr(170, 630))}" cy="${n(rr(452, 484))}" rx="${n(rr(5, 10))}" ry="4" fill="${pick(['#fda4af', '#fff', '#fb923c'])}"/>`).join('');
} else if (kind === 'castle') {
const tower = (x, w, h) => `<rect x="${x}" y="${430 - h}" width="${w}" height="${h}" fill="#94a3b8"/>` +
Array.from({ length: Math.floor(w / 18) }, (_, i) => `<rect x="${x + i * 18 + 2}" y="${414 - h}" width="12" height="18" fill="#94a3b8"/>`).join('') +
`<polygon points="${x - 8},${416 - h} ${x + w / 2},${352 - h} ${x + w + 8},${416 - h}" fill="${mainChosen ? main : '#7c3aed'}"/>` +
`<rect x="${x + w / 2 - 9}" y="${452 - h}" width="18" height="30" rx="9" fill="${tod === 'day' ? '#334155' : '#facc15'}"/>`;
scene = skyBody(rr(96, 150), 92, 40) +
`<path d="M0 500 L0 420 Q260 372 520 408 Q680 428 800 404 V500Z" fill="${PAL.hillNear}"/>` +
tower(196, 84, 238) + tower(520, 84, 238) + tower(338, 124, 308) +
`<rect x="262" y="300" width="276" height="140" fill="#a8b6c6"/>` +
Array.from({ length: 14 }, (_, i) => `<rect x="${268 + i * 19}" y="284" width="13" height="18" fill="#a8b6c6"/>`).join('') +
`<path d="M362 440 V368 A38 38 0 0 1 438 368 V440Z" fill="#451a03"/><line x1="400" y1="330" x2="400" y2="440" stroke="#78350f" stroke-width="6"/>` +
`<line x1="400" y1="44" x2="400" y2="96" stroke="#e2e8f0" stroke-width="5"/><polygon points="400,44 448,56 400,70" fill="#ef4444"/>` +
Array.from({ length: 10 }, () => `<rect x="${n(rr(280, 510))}" y="${n(rr(322, 416))}" width="15" height="22" rx="7" fill="${tod === 'day' ? '#334155' : '#fde68a'}" opacity=".95"/>`).join('') +
tree(112, 462, 130, tod === 'night' ? '#14532d' : '#22c55e') + tree(696, 466, 142, tod === 'night' ? '#14532d' : '#16a34a') +
(tod === 'night' ? fireflies(18) : '');
} else if (kind === 'volcano') {
scene = skyBody(rr(110, 165), 90, 38) +
`<path d="M60 500 L318 176 L482 176 L740 500Z" fill="#57534e"/>` +
`<path d="M318 176 L482 176 L446 238 L354 238Z" fill="#78716c"/>` +
`<ellipse cx="400" cy="178" rx="82" ry="17" fill="#f97316"/><ellipse cx="400" cy="176" rx="52" ry="11" fill="#facc15"/>` +
`<path d="M384 190 Q372 300 396 402 Q404 452 392 500 L448 500 Q430 400 442 300 Q448 238 430 192Z" fill="#ea580c"/>` +
`<path d="M402 196 Q396 320 414 500 L430 500 Q420 330 424 200Z" fill="#facc15" opacity=".85"/>` +
Array.from({ length: 26 }, () => `<circle cx="${n(rr(330, 470))}" cy="${n(rr(40, 168))}" r="${n(rr(2.5, 6))}" fill="${pick(['#f97316', '#facc15', '#ef4444'])}" opacity="${n(rr(.6, 1))}"/>`).join('') +
clouds(3, 96, '#57534e', .55, 1.15) +
`<rect y="470" width="800" height="30" fill="#292524"/>` +
pine(96, 486, 104, tod === 'night' ? '#14532d' : '#166534') + pine(706, 490, 118, tod === 'night' ? '#14532d' : '#15803d');
} else if (kind === 'autumn') {
const leafColors = ['#ea580c', '#f59e0b', '#dc2626', '#facc15', '#b45309'];
scene = skyBody(rr(630, 700), 94, 42) +
`<path d="M0 368 Q240 322 480 356 Q660 380 800 348 V500 H0Z" fill="#92400e" opacity=".55"/>` +
`<rect y="414" width="800" height="86" fill="#78350f"/>` +
tree(150, 452, 230, '#ea580c') + tree(400, 466, 272, '#dc2626') + tree(648, 452, 226, '#f59e0b') +
Array.from({ length: 54 }, () => { const x = rr(16, 784), y = rr(120, 486), s = rr(5, 11);
return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(s)}" ry="${n(s * .55)}" fill="${pick(leafColors)}" opacity="${n(rr(.65, 1))}" transform="rotate(${n(rr(0, 180))} ${n(x)} ${n(y)})"/>`; }).join('') +
Array.from({ length: 30 }, () => `<ellipse cx="${n(rr(16, 784))}" cy="${n(rr(448, 494))}" rx="${n(rr(6, 12))}" ry="4" fill="${pick(leafColors)}" opacity=".9"/>`).join('');
} else if (kind === 'underwater') {
const fish = (x, y, s, color, flip) => `<g transform="translate(${n(x)} ${n(y)}) scale(${flip ? -s : s} ${s})"><path d="M-34 0 Q0 -22 38 0 Q0 22 -34 0Z" fill="${color}"/><polygon points="-32,0 -54,-16 -54,16" fill="${shade(color, -30)}"/><circle cx="20" cy="-4" r="4.5" fill="#0f172a"/><path d="M-4 -14 Q4 0 -4 14" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/></g>`;
scene = `<rect width="800" height="500" fill="#075985"/>` +
Array.from({ length: 6 }, (_, i) => `<polygon points="${90 + i * 122},0 ${150 + i * 122},0 ${86 + i * 122},500 ${10 + i * 122},500" fill="#bae6fd" opacity=".10"/>`).join('') +
`<path d="M0 500 L0 448 Q220 420 440 444 Q640 464 800 438 V500Z" fill="#f2d492"/>` +
fish(210, 180, 1.15, '#fb923c', false) + fish(520, 138, .9, '#f472b6', true) + fish(620, 268, 1.3, '#facc15', true) +
fish(300, 310, .8, '#38bdf8', false) + fish(452, 226, .62, '#a78bfa', false) +
Array.from({ length: 36 }, () => `<circle cx="${n(rr(20, 780))}" cy="${n(rr(36, 430))}" r="${n(rr(2, 7))}" fill="none" stroke="#e0f2fe" stroke-width="2" opacity="${n(rr(.35, .85))}"/>`).join('') +
Array.from({ length: 9 }, (_, i) => { const x = 52 + i * 88 + rr(-16, 16);
return `<path d="M${n(x)} 486 Q${n(x - 14)} 430 ${n(x + 4)} 392 M${n(x + 18)} 488 Q${n(x + 30)} 438 ${n(x + 14)} 404" stroke="${pick(['#f472b6', '#fb7185', '#22c55e', '#a78bfa'])}" stroke-width="10" fill="none" stroke-linecap="round"/>`; }).join('') +
`<path d="M648 452 Q676 414 716 430 Q744 442 736 466 Q700 484 664 472Z" fill="#16a34a"/><circle cx="730" cy="442" r="13" fill="#22c55e"/><circle cx="734" cy="438" r="3" fill="#0f172a"/>`;
} else if (kind === 'pyramids') {
scene = skyBody(rr(640, 710), 94, 44) +
`<rect y="392" width="800" height="108" fill="${tod === 'night' ? '#8a7350' : '#e8c98a'}"/>` +
`<path d="M0 430 Q260 398 520 424 Q680 440 800 420 V500 H0Z" fill="${tod === 'night' ? '#6e5a3e' : '#d9b77c'}"/>` +
`<polygon points="120,430 330,150 540,430" fill="${tod === 'night' ? '#a68a5c' : '#d9a960'}"/>` +
`<polygon points="330,150 540,430 330,430" fill="#000" opacity=".16"/>` +
`<polygon points="430,430 585,232 740,430" fill="${tod === 'night' ? '#977c52' : '#c99a52'}"/>` +
`<polygon points="585,232 740,430 585,430" fill="#000" opacity=".18"/>` +
`<polygon points="40,430 150,300 260,430" fill="${tod === 'night' ? '#8a7350' : '#e0b36a'}"/>` +
Array.from({length:9},(_,i)=>`<line x1="${n(168+i*20)}" y1="${n(398-i*27)}" x2="${n(492-i*20)}" y2="${n(398-i*27)}" stroke="#8a5a24" stroke-width="2" opacity=".35"/>`).join('') +
`<ellipse cx="612" cy="452" rx="76" ry="24" fill="${tod === 'night' ? '#977c52' : '#c99a52'}"/><rect x="664" y="398" width="34" height="48" rx="12" fill="${tod === 'night' ? '#a68a5c' : '#d9a960'}"/><circle cx="681" cy="392" r="19" fill="${tod === 'night' ? '#b59a6a' : '#e6bd7c'}"/><path d="M662 392 Q681 366 700 392 L706 420 L656 420Z" fill="#2563eb" opacity=".8"/>` +
Array.from({length:16},()=>`<ellipse cx="${n(rr(20,780))}" cy="${n(rr(446,492))}" rx="${n(rr(5,13))}" ry="3.5" fill="#8a5a24" opacity=".35"/>`).join('');
} else if (kind === 'train') {
scene = skyBody(rr(640, 710), 92, 42) +
`<path d="M0 360 Q240 310 480 348 Q660 376 800 340 V500 H0Z" fill="${PAL.hillNear}"/>` +
tree(92, 414, 150, tod === 'night' ? '#14532d' : '#22c55e') + tree(712, 420, 164, tod === 'night' ? '#14532d' : '#16a34a') +
`<rect y="428" width="800" height="72" fill="#3f3a34"/>` +
[438, 466].map(y=>`<rect y="${y}" width="800" height="6" fill="#cbd5e1"/>`).join('') +
Array.from({length:18},(_,i)=>`<rect x="${i*46+6}" y="430" width="28" height="42" fill="#5b4632"/>`).join('') +
clouds(2, 150, '#e2e8f0', .55, .8) +
[0,1,2].map(i=>{ const x=92+i*218, col=[main,'#2563eb','#0ea5e9'][i];
return `<rect x="${x}" y="318" width="196" height="92" rx="18" fill="${col}"/><rect x="${x}" y="374" width="196" height="16" fill="#facc15"/>` +
Array.from({length:4},(_,j)=>`<rect x="${x+18+j*44}" y="336" width="32" height="30" rx="6" fill="${tod==='day'?'#bae6fd':'#fde68a'}"/>`).join('') +
`<circle cx="${x+42}" cy="424" r="19" fill="#111827"/><circle cx="${x+154}" cy="424" r="19" fill="#111827"/><circle cx="${x+42}" cy="424" r="7" fill="#94a3b8"/><circle cx="${x+154}" cy="424" r="7" fill="#94a3b8"/>`; }).join('') +
`<path d="M730 318 L792 348 L792 410 L730 410Z" fill="${main}"/><circle cx="782" cy="386" r="9" fill="#fef9c3"/>`;
} else if (kind === 'plane') {
scene = skyBody(rr(96, 160), 92, 42) +
clouds(6, 330) + birds(5) +
`<g transform="translate(400 252) rotate(-7)"><ellipse cx="0" cy="0" rx="238" ry="42" fill="#f8fafc"/><path d="M-238 0 Q-258 -54 -206 -58 L-164 -8Z" fill="${main}"/><path d="M-30 18 L-138 118 L-62 122 L62 24Z" fill="${main}"/><path d="M-6 -20 L-92 -104 L-34 -108 L70 -24Z" fill="${shade(main,-24)}"/>` +
Array.from({length:11},(_,i)=>`<circle cx="${-150+i*30}" cy="-12" r="9" fill="#38bdf8"/>`).join('') +
`<path d="M168 -34 Q224 -28 238 0 Q224 30 168 36 Q196 0 168 -34Z" fill="#bae6fd"/><rect x="-238" y="16" width="430" height="10" fill="${main}" opacity=".85"/></g>` +
`<path d="M40 420 Q260 382 520 410 Q680 428 800 404 V500 H0Z" fill="${PAL.hillNear}"/>` +
Array.from({length:9},(_,i)=>pine(36+i*92, 478, 72, tod==='night'?'#0d2b1c':'#1e6b45')).join('');
} else if (kind === 'library') {
const shelf=(x)=>`<rect x="${x}" y="92" width="196" height="352" fill="#4a2f1a"/>`+[0,1,2,3].map(r=>`<rect x="${x+12}" y="${112+r*84}" width="172" height="8" fill="#2b1a0e"/>`+Array.from({length:9},(_,i)=>`<rect x="${x+18+i*19}" y="${n(72+r*84+rr(0,8))}" width="${n(rr(11,16))}" height="${n(rr(42,58))}" rx="2" fill="${pick(['#dc2626','#2563eb','#16a34a','#f59e0b','#7c3aed','#0ea5e9','#ec4899'])}"/>`).join('')).join('');
scene = `<rect width="800" height="500" fill="#241610"/>` + shelf(36) + shelf(302) + shelf(568) +
`<ellipse cx="400" cy="468" rx="250" ry="28" fill="#170d08"/><rect x="292" y="410" width="216" height="18" rx="8" fill="#6b4423"/><rect x="322" y="428" width="16" height="42" fill="#4a2f1a"/><rect x="462" y="428" width="16" height="42" fill="#4a2f1a"/>` +
`<path d="M400 410 Q356 388 322 402 V374 Q356 360 400 380 Q444 360 478 374 V402 Q444 388 400 410Z" fill="#fef3c7"/><line x1="400" y1="380" x2="400" y2="410" stroke="#b45309" stroke-width="3"/>` +
lamp(400, 402, 118) + sparkles(10, 60, 740, 50, 380, '#fde68a', .65);
} else if (kind === 'market') {
scene = skyBody(rr(650, 716), 88, 40) + `<rect y="404" width="800" height="96" fill="#78350f"/>` +
[0,1,2,3,4].map(i=>{ const x=28+i*152, col=['#dc2626','#f59e0b','#16a34a','#2563eb','#ec4899'][i];
return `<rect x="${x}" y="246" width="132" height="168" fill="#451a03"/><polygon points="${x-10},246 ${x+66},176 ${x+142},246" fill="${col}"/>` +
Array.from({length:8},(_,j)=>`<circle cx="${x+20+(j%4)*30}" cy="${318+Math.floor(j/4)*38}" r="13" fill="${['#facc15','#ef4444','#22c55e','#fb923c'][(i+j)%4]}"/>`).join(''); }).join('') +
clouds(2, 92);
} else if (kind === 'garden') {
scene = skyBody(rr(650, 716), 88, 42) + clouds(3, 104) + birds(4) +
`<path d="M0 330 Q260 292 520 326 Q680 346 800 322 V500 H0Z" fill="${PAL.hillNear}"/>` +
tree(118, 430, 210, tod==='night'?'#14532d':'#22c55e') + tree(682, 438, 226, tod==='night'?'#14532d':'#16a34a') +
Array.from({length:56},()=>{ const x=rr(24,776), y=rr(356,488), col=pick(['#ef4444','#ec4899','#facc15','#a855f7','#fb923c','#ffffff']);
return `<line x1="${n(x)}" y1="${n(y+18)}" x2="${n(x)}" y2="${n(y)}" stroke="#22c55e" stroke-width="3"/><circle cx="${n(x)}" cy="${n(y)}" r="8" fill="${col}"/><circle cx="${n(x)}" cy="${n(y)}" r="3" fill="#fde047"/>`; }).join('') +
Array.from({length:6},()=>{ const x=rr(120,680), y=rr(150,300), col=pick(['#38bdf8','#f472b6','#facc15','#a78bfa']);
return `<ellipse cx="${n(x-13)}" cy="${n(y)}" rx="15" ry="9" fill="${col}" transform="rotate(-28 ${n(x-13)} ${n(y)})"/><ellipse cx="${n(x+13)}" cy="${n(y)}" rx="15" ry="9" fill="${col}" transform="rotate(28 ${n(x+13)} ${n(y)})"/>`; }).join('');
} else if (kind === 'laboratory') {
scene = `<rect width="800" height="500" fill="#0f172a"/><rect y="386" width="800" height="114" fill="#164e63"/>` +
[0,1,2,3,4].map(i=>{ const x=116+i*142, col=['#22d3ee','#4ade80','#f472b6','#facc15','#a78bfa'][i];
return `<path d="M${x-16} 214 L${x-16} 300 L${x-52} 392 L${x+52} 392 L${x+16} 300 L${x+16} 214Z" fill="none" stroke="#e0f2fe" stroke-width="6"/><path d="M${x-38} 384 L${x-18} 322 L${x+18} 322 L${x+38} 384Z" fill="${col}" opacity=".85"/>` +
Array.from({length:6},(_,j)=>`<circle cx="${n(x+rr(-22,22))}" cy="${n(rr(326,380))}" r="${n(rr(3,7))}" fill="#fff" opacity=".85"/>`).join(''); }).join('') +
sparkles(16, 50, 750, 50, 320, '#bae6fd', .8);
} else if (kind === 'harbor') {
scene = skyBody(rr(92, 150), 92, 42) + clouds(3, 112) + birds(6) +
`<path d="M0 500 L0 356 Q220 332 440 352 Q640 370 800 344 V500Z" fill="${PAL.water[1]}"/>` +
`<path d="M0 392 Q180 366 360 388 Q560 410 800 382 V500 H0Z" fill="${PAL.water[0]}" opacity=".75"/>` +
`<rect x="668" y="158" width="42" height="218" fill="#f8fafc"/><rect x="668" y="214" width="42" height="28" fill="#dc2626"/><rect x="668" y="282" width="42" height="28" fill="#dc2626"/><polygon points="660,158 689,116 718,158" fill="#dc2626"/><polygon points="689,150 470,206 470,282" fill="#fde047" opacity=".28"/>` +
[0,1,2].map(i=>{ const x=150+i*190, y=386+(i%2)*34, col=['#b45309','#2563eb','#dc2626'][i];
return `<polygon points="${x-70},${y} ${x+70},${y} ${x+44},${y+34} ${x-44},${y+34}" fill="${col}"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-96}" stroke="#fff" stroke-width="5"/><polygon points="${x},${y-96} ${x},${y-8} ${x+54},${y-8}" fill="#ffffff"/>`; }).join('');
} else if (kind === 'workshop') {
scene = `<rect width="800" height="500" fill="#292524"/><polygon points="400,74 120,430 680,430" fill="#f59e0b" opacity=".16"/><circle cx="400" cy="74" r="24" fill="#f59e0b"/>` +
`<rect x="104" y="338" width="592" height="28" fill="#92400e"/><rect x="140" y="366" width="26" height="104" fill="#78350f"/><rect x="634" y="366" width="26" height="104" fill="#78350f"/>` +
`<rect x="272" y="302" width="256" height="26" fill="#d97706"/>` +
[0,1,2,3].map(i=>{ const x=150+i*166; return `<rect x="${x-20}" y="150" width="40" height="16" fill="#a8a29e"/><line x1="${x}" y1="166" x2="${x}" y2="238" stroke="#e7e5e4" stroke-width="8"/>`; }).join('') +
sparkles(12, 90, 710, 90, 330, '#fde68a', .7);
} else if (kind === 'gradient') {
const c1 = mainChosen ? main : '#6366f1';
scene = `<rect width="800" height="500" fill="${c1}"/>` +
`<circle cx="170" cy="120" r="230" fill="#38bdf8" opacity=".55" filter="url(#${uid}soft)"/>` +
`<circle cx="650" cy="400" r="260" fill="#ec4899" opacity=".5" filter="url(#${uid}soft)"/>` +
`<circle cx="620" cy="96" r="170" fill="#facc15" opacity=".38" filter="url(#${uid}soft)"/>` +
`<circle cx="400" cy="252" r="118" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>` +
`<circle cx="400" cy="252" r="82" fill="#fff" opacity=".14"/>` +
sparkles(22, 36, 764, 30, 466, '#ffffff', .9) + stars(46, 470, .8);
} else if (kind === 'square' || kind === 'triangle' || kind === 'star') {
const fill = kind === 'star' && !mainChosen ? `url(#${uid}warm)` : `url(#${uid}main)`;
const shape = (op, transform) => kind === 'square'
? `<rect x="252" y="102" width="296" height="296" rx="30" fill="${fill}" opacity="${op}" transform="${transform}"/>`
: kind === 'triangle'
? `<polygon points="400,78 652,424 148,424" fill="${fill}" opacity="${op}" transform="${transform}" stroke="${fill}" stroke-width="26" stroke-linejoin="round"/>`
: `<polygon points="${starPoints(400, 252, 196, 82)}" fill="${fill}" opacity="${op}" transform="${transform}" stroke="${fill}" stroke-width="18" stroke-linejoin="round"/>`;
scene = Array.from({ length: 20 }, () =>
`<circle cx="${n(rr(24, 776))}" cy="${n(rr(24, 476))}" r="${n(rr(6, 26))}" fill="${pick([main, '#38bdf8', '#c084fc', '#f472b6'])}" opacity="${n(rr(.07, .18))}"/>`).join('') +
shadow(400, 452, 168, .36) +
shape(.16, 'translate(0 550) scale(1 -0.28)') +
`<circle cx="400" cy="252" r="238" fill="url(#${uid}glow)" opacity=".65"/>` +
shape(1, '') +
(kind === 'square'
? `<rect x="292" y="142" width="216" height="216" rx="22" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="5"/><polygon points="252,132 420,102 330,398 252,398" fill="#fff" opacity=".14"/>`
: kind === 'triangle'
? `<polygon points="400,150 576,398 224,398" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="5" stroke-linejoin="round"/><polygon points="400,78 470,424 330,424" fill="#fff" opacity=".13"/>`
: `<polygon points="${starPoints(400, 252, 138, 57)}" fill="#fff" opacity=".22"/><circle cx="352" cy="196" r="17" fill="#fff" opacity=".5"/>`) +
Array.from({ length: 7 }, (_, i) => {
const a = i / 7 * Math.PI * 2 + rr(-.15, .15), x = 400 + Math.cos(a) * rr(238, 292), y = 252 + Math.sin(a) * rr(168, 205);
return i % 2
? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr(7, 13))}" fill="${pick(['#38bdf8', '#f472b6', '#facc15', main])}"/>`
: `<polygon points="${starPoints(x, y, rr(13, 20), rr(5.5, 8.5))}" fill="${pick(['#fde68a', '#f9a8d4', '#bae6fd'])}"/>`;
}).join('') +
sparkles(16, 36, 764, 28, 462, '#fde68a', .85);
}
const foreground = outdoor && tod === 'night' && !['city', 'mosque', 'rain', 'snow', 'sea'].includes(kind)
? '' : sparkles(6, 36, 764, 34, 440, tod === 'night' ? '#e9d5ff' : '#ffffff', .5);
let styleLayer = '';
if (style === 'neon') {
styleLayer = `<rect width="800" height="500" fill="#020617" opacity=".16"/>` +
`<g fill="none" filter="url(#${uid}neon)">` +
`<rect x="26" y="26" width="748" height="448" rx="26" stroke="#22d3ee" stroke-width="3" opacity=".75"/>` +
`<rect x="40" y="40" width="720" height="420" rx="20" stroke="#f0abfc" stroke-width="2" opacity=".4"/>` +
`<circle cx="92" cy="92" r="27" stroke="#22d3ee" stroke-width="3" opacity=".65"/>` +
`<circle cx="708" cy="404" r="35" stroke="#ec4899" stroke-width="3" opacity=".55"/>` +
`<path d="M56 452 H300 M500 452 H744" stroke="${main}" stroke-width="4" stroke-linecap="round" opacity=".8"/>` +
`</g>` +
sparkles(14, 40, 760, 36, 440, '#67e8f9', .95) + sparkles(8, 40, 760, 36, 440, '#f0abfc', .8);
} else if (style === 'cartoon') {
const bigStar = (x, y, R, fill) =>
`<polygon points="${starPoints(x, y, R, R * .45)}" fill="${fill}" stroke="#1f2937" stroke-width="5" stroke-linejoin="round"/>`;
styleLayer = bigStar(84, 88, 32, '#facc15') + bigStar(718, 92, 27, '#f472b6') + bigStar(676, 424, 24, '#38bdf8') +
`<circle cx="72" cy="436" r="27" fill="#f472b6" stroke="#1f2937" stroke-width="5"/><circle cx="63" cy="427" r="8" fill="#fff" opacity=".75"/>` +
`<circle cx="738" cy="452" r="21" fill="#facc15" stroke="#1f2937" stroke-width="5"/><circle cx="731" cy="445" r="6" fill="#fff" opacity=".75"/>`;
} else if (style === 'anime') {
styleLayer = `<rect width="800" height="500" fill="#7dd3fc" opacity=".10"/>` +
Array.from({length:18},()=>`<line x1="${n(rr(0,800))}" y1="${n(rr(0,180))}" x2="${n(rr(0,800))}" y2="${n(rr(220,500))}" stroke="#fff" stroke-width="2" opacity=".16"/>`).join('') +
sparkles(18, 36, 764, 30, 452, '#f9a8d4', .95) + sparkles(10, 36, 764, 30, 452, '#bae6fd', .9);
} else if (style === 'watercolor') {
styleLayer = Array.from({length:14},()=>`<ellipse cx="${n(rr(40,760))}" cy="${n(rr(30,470))}" rx="${n(rr(50,150))}" ry="${n(rr(24,70))}" fill="${pick(['#38bdf8','#f472b6','#facc15','#4ade80','#a78bfa'])}" opacity=".13" filter="url(#${uid}soft)"/>`).join('') +
`<rect width="800" height="500" fill="#fff7ed" opacity=".12"/>`;
} else if (style === 'pixel') {
styleLayer = Array.from({length:110},()=>`<rect x="${n(Math.floor(rr(0,50))*16)}" y="${n(Math.floor(rr(0,31))*16)}" width="16" height="16" fill="${pick(['#38bdf8','#f472b6','#facc15','#22c55e','#fff'])}" opacity="${n(rr(.08,.28))}"/>`).join('');
} else if (style === 'golden') {
styleLayer = `<rect width="800" height="500" fill="#f59e0b" opacity=".14"/>` +
sparkles(26, 30, 770, 26, 466, '#fde68a', 1) +
`<rect x="22" y="22" width="756" height="456" rx="24" fill="none" stroke="#fbbf24" stroke-width="5" opacity=".9"/><rect x="34" y="34" width="732" height="432" rx="18" fill="none" stroke="#fff7cc" stroke-width="2" opacity=".7"/>`;
} else if (style === 'minimal') {
styleLayer = `<rect width="800" height="500" fill="#ffffff" opacity=".16"/><circle cx="400" cy="250" r="190" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>`;
} else if (style === 'natural') {
if (outdoor && kind !== 'rain') styleLayer += clouds(2, 150);
if (outdoor && tod !== 'night' && !['rain', 'snow', 'city'].includes(kind)) styleLayer += birds(3);
if (['mountain', 'forest', 'moon', 'river'].includes(kind)) styleLayer += mist(432, .12);
if (['forest', 'mountain', 'moon', 'sun', 'river', 'farm', 'school', 'flowers'].includes(kind)) {
styleLayer += grass(499, 42, tod === 'night' ? '#166534' : '#22c55e', tod !== 'night');
if (tod === 'night') styleLayer += fireflies(14);
}
if (kind === 'sea' || kind === 'river') styleLayer += sparkles(10, 40, 760, 336, 462, '#e0f2fe', .8);
if (kind === 'desert') styleLayer += sparkles(8, 40, 760, 380, 485, '#fde68a', .7);
if (kind === 'snow') styleLayer += sparkles(8, 40, 760, 380, 485, '#ffffff', .8);
if (kind === 'rain') styleLayer += sparkles(8, 40, 760, 420, 488, '#bae6fd', .7);
if (kind === 'city' || kind === 'mosque') styleLayer += sparkles(6, 40, 760, 40, 300, '#fef9c3', .55);
if (['space', 'orb', 'heart', 'square', 'triangle', 'star', 'rocket'].includes(kind))
styleLayer += sparkles(10, 36, 764, 30, 452, '#fde68a', .75);
}
let propsLayer = '';
for (const [prop] of PROPS) {
if (prop === 'balloons') propsLayer += Array.from({length:7},(_,i)=>{const x=90+i*104+rr(-22,22),y=rr(86,190),c=pick(['#ef4444','#38bdf8','#facc15','#ec4899','#22c55e','#a78bfa']);
return `<path d="M${n(x)} ${n(y+42)} Q${n(x-14)} ${n(y+92)} ${n(x+4)} ${n(y+138)}" stroke="#fff" stroke-width="2" fill="none" opacity=".75"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="31" ry="40" fill="${c}"/><ellipse cx="${n(x-11)}" cy="${n(y-14)}" rx="9" ry="15" fill="#fff" opacity=".45"/><polygon points="${n(x-6)},${n(y+40)} ${n(x+6)},${n(y+40)} ${n(x)},${n(y+50)}" fill="${shade(c,-34)}"/>`;}).join('');
if (prop === 'rainbow') propsLayer += ['#ef4444','#f97316','#facc15','#22c55e','#38bdf8','#8b5cf6'].map((c,i)=>`<path d="M${118+i*17} 430 A${282-i*17} ${282-i*17} 0 0 1 ${682-i*17} 430" fill="none" stroke="${c}" stroke-width="15" opacity=".72"/>`).join('');
if (prop === 'lanterns') propsLayer += Array.from({length:6},(_,i)=>{const x=76+i*130,y=74+((i%2)*26);
return `<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#fde68a" stroke-width="2" opacity=".8"/><circle cx="${x}" cy="${y+34}" r="42" fill="url(#${uid}glow)"/><rect x="${x-19}" y="${y}" width="38" height="58" rx="14" fill="#f59e0b"/><rect x="${x-19}" y="${y+14}" width="38" height="7" fill="#b45309"/><rect x="${x-19}" y="${y+37}" width="38" height="7" fill="#b45309"/><circle cx="${x}" cy="${y+29}" r="8" fill="#fff7cc"/>`;}).join('');
if (prop === 'fireworks') propsLayer += Array.from({length:5},(_,i)=>{const x=120+i*145,y=92+(i%3)*54,c=pick(['#f472b6','#38bdf8','#facc15','#4ade80','#a78bfa']);
return Array.from({length:14},(_,j)=>{const a=j/14*Math.PI*2;return `<line x1="${n(x+Math.cos(a)*12)}" y1="${n(y+Math.sin(a)*12)}" x2="${n(x+Math.cos(a)*58)}" y2="${n(y+Math.sin(a)*58)}" stroke="${c}" stroke-width="3.4" stroke-linecap="round" opacity=".9"/><circle cx="${n(x+Math.cos(a)*64)}" cy="${n(y+Math.sin(a)*64)}" r="3.4" fill="#fff"/>`;}).join('');}).join('');
if (prop === 'hearts') propsLayer += Array.from({length:9},(_,i)=>{const x=70+i*82+rr(-18,18),y=rr(70,250),s=rr(.7,1.25),c=pick(['#ef4444','#ec4899','#f472b6']);
return `<path d="M${n(x)} ${n(y+22*s)} C${n(x-34*s)} ${n(y-8*s)} ${n(x-16*s)} ${n(y-34*s)} ${n(x)} ${n(y-14*s)} C${n(x+16*s)} ${n(y-34*s)} ${n(x+34*s)} ${n(y-8*s)} ${n(x)} ${n(y+22*s)}Z" fill="${c}" opacity=".92"/><ellipse cx="${n(x-10*s)}" cy="${n(y-13*s)}" rx="${n(6*s)}" ry="${n(9*s)}" fill="#fff" opacity=".45"/>`;}).join('');
if (prop === 'roses') propsLayer += Array.from({length:8},(_,i)=>{const x=66+i*96+rr(-16,16),y=rr(392,448);
return `<path d="M${n(x)} ${n(y+42)} Q${n(x+8)} ${n(y+18)} ${n(x)} ${n(y)}" stroke="#15803d" stroke-width="5" fill="none"/><ellipse cx="${n(x+15)}" cy="${n(y+25)}" rx="15" ry="7" fill="#22c55e" transform="rotate(-28 ${n(x+15)} ${n(y+25)})"/><circle cx="${n(x)}" cy="${n(y-8)}" r="17" fill="#e11d48"/><path d="M${n(x-11)} ${n(y-8)} a11 11 0 1 1 11 11 a7 7 0 1 1 -7 -7" fill="none" stroke="#fda4af" stroke-width="3"/>`;}).join('');
if (prop === 'stars') propsLayer += sparkles(46, 24, 776, 24, 360, '#fde68a', .95);
}
const wideAnimal = charList.length === 1 && ['horse', 'camel', 'elephant', 'dragon', 'lion'].includes(charList[0]);
const charXs = aspect !== 'wide' ? (charList.length === 1 ? [400] : charList.length === 2 ? [330, 470] : [292, 400, 508])
: wideAnimal ? [505] : charList.length === 1 ? [598] : charList.length === 2 ? [308, 492] : [218, 400, 582];
const charLayer = charList.map((c, i) => characterSVG(c, charXs[i])).join('');
const styleDefs =
(style === 'neon'
? `<filter id="${uid}neon" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`
: '') +
(style === 'cartoon'
? `<filter id="${uid}cartoon" x="-3%" y="-3%" width="106%" height="106%"><feColorMatrix type="saturate" values="1.6"/><feComponentTransfer><feFuncR type="linear" slope="1.07" intercept="-0.035"/><feFuncG type="linear" slope="1.07" intercept="-0.035"/><feFuncB type="linear" slope="1.07" intercept="-0.035"/></feComponentTransfer></filter>`
: '');
const crop = aspect === 'story' ? { x: 259, w: 281 } : aspect === 'square' ? { x: 150, w: 500 } : { x: 0, w: 800 };
const frame = style === 'neon'
? `<rect x="${crop.x + 10}" y="10" width="${crop.w - 20}" height="480" rx="22" fill="none" stroke="#22d3ee" stroke-width="4" filter="url(#${uid}neon)"/><rect x="${crop.x + 18}" y="18" width="${crop.w - 36}" height="464" rx="18" fill="none" stroke="#ec4899" stroke-width="2" opacity=".75" filter="url(#${uid}neon)"/>`
: style === 'cartoon'
? `<rect x="${crop.x + 8}" y="8" width="${crop.w - 16}" height="484" rx="22" fill="none" stroke="#1f2937" stroke-width="10"/>`
: `<rect x="${crop.x + 7}" y="7" width="${crop.w - 14}" height="486" rx="20" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2"/>`;
const sceneLayer = style === 'cartoon'
? `<g filter="url(#${uid}cartoon)">${sky}${scene}${foreground}</g>`
: `${sky}${scene}${foreground}`;
const svgAttrs = ` data-aspect="${aspect}" data-kind="${kind}"` + (style ? ` data-style="${style}"` : '') + (PROPS.length ? ` data-props="${PROPS.map(p => p[0]).join(',')}"` : '') +
(charList.length ? ` data-characters="${charList.join(',')}"` : '');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${crop.x} 0 ${crop.w} 500" role="img" aria-label="صورة مولدة محليًا"${svgAttrs}>` +
`<defs>` +
`<linearGradient id="${uid}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.sky[0]}"/><stop offset=".55" stop-color="${PAL.sky[1]}"/><stop offset="1" stop-color="${PAL.sky[2]}"/></linearGradient>` +
`<linearGradient id="${uid}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.water[0]}"/><stop offset="1" stop-color="${PAL.water[1]}"/></linearGradient>` +
`<linearGradient id="${uid}ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.ground[0]}"/><stop offset="1" stop-color="${PAL.ground[1]}"/></linearGradient>` +
`<linearGradient id="${uid}main" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(main, 58)}"/><stop offset=".52" stop-color="${main}"/><stop offset="1" stop-color="${shade(main, -52)}"/></linearGradient>` +
`<radialGradient id="${uid}warm" cx=".38" cy=".34" r=".85"><stop offset="0" stop-color="#fff7cc"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/></radialGradient>` +
`<radialGradient id="${uid}moon" cx=".36" cy=".32" r=".9"><stop offset="0" stop-color="#fffef2"/><stop offset=".65" stop-color="#fef3c7"/><stop offset="1" stop-color="#d9c98f"/></radialGradient>` +
`<radialGradient id="${uid}heart" cx=".34" cy=".26" r=".95"><stop offset="0" stop-color="#fda4af"/><stop offset=".48" stop-color="#e11d48"/><stop offset="1" stop-color="#881337"/></radialGradient>` +
`<radialGradient id="${uid}planet" cx=".34" cy=".3" r=".95"><stop offset="0" stop-color="${shade(main, 96)}"/><stop offset=".52" stop-color="${main}"/><stop offset="1" stop-color="${shade(main, -74)}"/></radialGradient>` +
`<radialGradient id="${uid}planet2" cx=".34" cy=".3" r=".95"><stop offset="0" stop-color="#bae6fd"/><stop offset=".55" stop-color="#0284c7"/><stop offset="1" stop-color="#0c2d57"/></radialGradient>` +
`<linearGradient id="${uid}body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#94a3b8"/><stop offset=".3" stop-color="#f8fafc"/><stop offset=".72" stop-color="#e2e8f0"/><stop offset="1" stop-color="#7d8ca3"/></linearGradient>` +
`<radialGradient id="${uid}glow"><stop offset="0" stop-color="#fde68a" stop-opacity=".75"/><stop offset=".45" stop-color="#fde68a" stop-opacity=".26"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>` +
`<radialGradient id="${uid}vig" cx=".5" cy=".46" r=".78"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>` +
`<filter id="${uid}soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"/></filter>` +
styleDefs +
`</defs>` +
`<rect width="800" height="500" fill="url(#${uid}bg)"/>${sceneLayer}${styleLayer}${propsLayer}` +
`<rect width="800" height="500" fill="url(#${uid}vig)"/>${charLayer}${frame}</svg>`;
const styleLabel = { neon: 'نيون', natural: 'طبيعي', cartoon: 'كرتوني', anime: 'أنمي', watercolor: 'ألوان مائية', pixel: 'بكسل', golden: 'ذهبي', minimal: 'بسيط' }[style];
const KIND_LABEL = { stadium: 'ملعب كورة بأضواء كاشفة', car: 'عربية رياضية على الطريق', waterfall: 'شلال وقوس قزح', island: 'جزيرة بنخيل', castle: 'قلعة بأبراج وعلم', volcano: 'بركان بحمم', autumn: 'خريف بأوراق متساقطة', underwater: 'أعماق بحر وسمك ملون', gradient: 'خلفية متدرجة الألوان', pyramids: 'الأهرامات وأبو الهول', train: 'قطار ملون على القضبان', plane: 'طيارة فوق السحاب', library: 'مكتبة دافئة وكتاب مفتوح', market: 'سوق شعبي ملون', garden: 'حديقة ورد وفراشات', laboratory: 'مختبر علوم وأنابيب ملونة', harbor: 'ميناء وقوارب ومنارة', workshop: 'ورشة حرفية دافئة', sea: 'بحر وشاطئ ومنارة', city: 'مدينة مضيئة', forest: 'غابة خضراء', space: 'فضاء وكوكب بحلقات', mountain: 'جبال وبحيرة', moon: 'قمر وكوخ ليلي', sun: 'شمس وسماء', desert: 'صحراء وكثبان', rain: 'مطر وغيوم', snow: 'ثلج شتوي', river: 'نهر وضفاف', farm: 'مزرعة وحقول', mosque: 'مسجد ومئذنة', rocket: 'صاروخ ينطلق', school: 'مدرسة وكتب', flowers: 'ورد وزهور', heart: 'قلب متوهج' };
let replyText = KIND_LABEL[kind] ? `دي صورتك حبيبي ♥️: ${KIND_LABEL[kind]}، اتولدت من وصفك` : 'دي صورتك، اتولدت من وصفك';
if (style) replyText += ` بأسلوب ${styleLabel}`;
if (charList.length) replyText += `، وفي مقدمتها ${charList.map(c => CHAR_LABEL[c]).join(' و')}`;
if (PROPS.length) replyText += `، ومعها ${PROPS.map(p => p[2]).join(' و')}`;
if (aspect !== 'wide') replyText += aspect === 'story' ? '، بمقاس ستوري طولي' : '، بمقاس مربع';
replyText += ' وبتفاصيل أغنى. ';
replyText += style
? `لو عايز تجرب أسلوب تاني قولي: ${['نيون', 'أنمي', 'مائي', 'ذهبي', 'كرتوني'].filter(s => s !== styleLabel).join(' أو ')}، أو غيّر اللون أو الوقت أو المقاس (ستوري/مربع).`
: 'لو عايز أسلوب معين قولي: نيون أو أنمي أو مائي أو ذهبي أو كرتوني، أو غيّر اللون أو الوقت أو المقاس (ستوري/مربع).';
return { svg, reply: replyText };
}
const STOP = new Set(['ما', 'من', 'في', 'الي', 'على', 'عن', 'هو', 'هي', 'كم', 'كيف', 'لماذا', 'متى', 'اين', 'هل', 'الذي', 'التي', 'مع', 'بين',
'اريد', 'تريد', 'احتاج', 'اعمل', 'يعني', 'اشرح', 'قول', 'قل', 'هات', 'اعطني', 'ارني', 'حسنا', 'جدا', 'اليوم', 'غدا', 'الان', 'لان', 'لا', 'يوجد', 'ايضا', 'اصبح', 'جميل', 'سيء', 'خاص', 'شكرا', 'مرحبا', 'حالك', 'متى', 'متي', 'اين', 'عايز', 'عاوز', 'محتاج', 'نفسي', 'ازاي', 'ايه', 'ليه', 'كام', 'مين', 'فين', 'امتى', 'علمني', 'ساعدني', 'قولي', 'وريني']);
const KB_WORDS = new Set();
const stripAl = w => w.startsWith('ال') && w.length > 4 ? w.slice(2) : w;
const KB_INDEX = [];
for (const item of KB) {
for (const k of item.k) {
const nk = norm(k);
for (const w of nk.split(' ')) if (w.length > 2) KB_WORDS.add(w);
const kw = nk.split(' ').filter(w => w.length > 2 && !STOP.has(w));
KB_INDEX.push({ item, nk, kw, kwSet: new Set(kw), kwStripped: kw.map(stripAl), kwStrippedSet: new Set(kw.map(stripAl)) });
}
}
function searchKB(t) {
let best = null, bestScore = 0;
const tWords = t.split(' ');
const words = new Set(tWords);
const tw = tWords.map(stripAl);
const twSet = new Set(tw);
const isCapital = t.includes('عاصمه');
const topicWords = [...words].filter(w => w.length > 2 && !STOP.has(w) && (KB_WORDS.has(w) || KB_WORDS.has(stripAl(w))));
const topicStripped = topicWords.map(stripAl);
for (const e of KB_INDEX) {
const nk = e.nk;
if (isCapital && !nk.includes('عاصمه')) continue;
let score = 0;
if (t.includes(nk)) score = nk.length + 20;
else {
const kw = e.kw;
if (topicWords.some((w, i) => !e.kwSet.has(w) && !e.kwStrippedSet.has(topicStripped[i])) && kw.some((w, i) => !words.has(w) && !twSet.has(e.kwStripped[i]))) continue;
let hit = 0;
for (let i = 0; i < kw.length; i++) if (words.has(kw[i]) || twSet.has(e.kwStripped[i])) hit++;
if (kw.length >= 2 && hit >= 2 && hit / kw.length >= 0.6) score = hit * 6;
else if (hit >= 1 && tWords.length <= 5 && e.kwStripped.some(w => w.length >= 4 && twSet.has(w))) score = 4 + hit;
else if (tWords.length === 1 && e.kwSet.has(t)) score = 5;
}
if (score > bestScore) { bestScore = score; best = e.item; }
}
return bestScore > 0 ? best : null;
}
function followUpQuestions(item) {
if (!item) return [];
const topic = (item.k && item.k[0]) || 'الموضوع ده';
const qs = [];
if (item.more) qs.push('وإيه كمان؟');
qs.push(`اشرح ${topic} ببساطة`);
qs.push(`هات مثال على ${topic}`);
return [...new Set(qs)].slice(0, 3);
}
function withFollowUps(text, item) {
const qs = followUpQuestions(item);
return qs.length ? `${text}\n\nتحب نكمل؟ ${qs.map(q => `«${q}»`).join(' أو ')}` : text;
}
function createSession() {
return { name: null, color: null, food: null, city: null, hobby: null, age: null, job: null, goal: null, simple: false, lastKB: null, lastTopic: null, lastResult: null, turns: 0, history: [], facts: {}, topics: [], style: null, likes: [], dislikes: [], lastMedia: null, mood: null, awaiting: null };
}
function sessionReply(t, raw, session) {
if (!session) return null;
let m = raw.match(/(?:اسمي|انا اسمي|أنا اسمي)\s+([^\s؟?!.،,]+)/);
if (m && !has(t, ['ما اسمي', 'اسمي ما', 'اسمك']) && !['ايه','إيه','ما','مين'].includes(m[1])) {
session.name = m[1];
return { reply: `أهلًا بيك يا ${session.name}، حفظت اسمك عندي طول الجلسة دي.` };
}
m = t.match(/(?:لوني المفضل|بحب اللون|احب اللون)\s+(\S+)/);
if (m && !['ما','ايه','من'].includes(m[1])) {
session.color = m[1];
return { reply: `تمام، لونك المفضل هو ${session.color}، حفظته عندي.` };
}
if (has(t, ['ما اسمي', 'اسمي ما', 'فاكر اسمي'])) {
return { reply: session.name ? `اسمك ${session.name}، أنا فاكر.` : 'لسه ما قولتليش اسمك، قولي «اسمي ...» وأنا أحفظه.' };
}
m = raw.match(/(?:اكلتي المفضلة|أكلتي المفضلة|بحب اكل|أحب اكل|احب اكل)\s+([^؟?!.،,]+)/);
if (m && !has(t, ['ما اكلتي', 'اكلتي ما'])) { session.food = m[1].trim(); return { reply: `حفظتها: أكلتك المفضلة هي ${session.food}.` }; }
m = raw.match(/(?:انا من|أنا من|ساكن في|عايش في|اعيش في)\s+([^؟?!.،,]+)/);
if (m && m[1].trim().length <= 30) { session.city = m[1].trim(); return { reply: `أهلًا بأهل ${session.city}، حفظت مكانك عندي طول الجلسة.` }; }
m = raw.match(/(?:هوايتي|بحب العب|أحب العب|احب العب)\s+([^؟?!.،,]+)/);
if (m && !has(t, ['ما هوايتي', 'هوايتي ما'])) { session.hobby = m[1].trim(); return { reply: `هواية جميلة: ${session.hobby}، حفظتها عندي.` }; }
m = t.match(/(?:عمري|عندي)\s*(\d+)\s*(?:سنه|سنوات|عام)/);
if (m) { session.age = parseInt(m[1], 10); return { reply: `تمام، عمرك ${session.age} سنة، حفظته عندي.` }; }
if (has(t, ['ما اكلتي', 'اكلتي ما', 'فاكر اكلتي'])) return { reply: session.food ? `أكلتك المفضلة هي ${session.food}.` : 'لسه ما قولتليش أكلتك المفضلة.' };
if (has(t, ['انا من اين', 'انا فين', 'ساكن فين', 'من اين انا'])) return { reply: session.city ? `انت من ${session.city}، أنا فاكر.` : 'لسه ما قولتليش انت منين.' };
if (has(t, ['ما هوايتي', 'هوايتي ما'])) return { reply: session.hobby ? `هوايتك هي ${session.hobby}.` : 'لسه ما قولتليش هوايتك.' };
if (has(t, ['كم عمري', 'عمري كم', 'عندي كم سنه'])) return { reply: session.age ? `عمرك ${session.age} سنة.` : 'لسه ما قولتليش عمرك.' };
if (has(t, ['فاكرني', 'تعرف عني ما', 'ما تعرفه عني', 'قول اللي تعرفه عني'])) {
const bits = [];
if (session.name) bits.push(`اسمك ${session.name}`);
if (session.city) bits.push(`من ${session.city}`);
if (session.age) bits.push(`عمرك ${session.age} سنة`);
if (session.color) bits.push(`لونك المفضل ${session.color}`);
if (session.food) bits.push(`أكلتك المفضلة ${session.food}`);
if (session.hobby) bits.push(`هوايتك ${session.hobby}`);
return { reply: bits.length ? `اللي فاكره عنك: ${bits.join('، ')}.` : 'لسه ما عرفتنيش بنفسك، قولي اسمك ومنين وهحفظهم طول الجلسة.' };
}
if (has(t, ['لوني المفضل ما', 'ما لوني'])) {
return { reply: session.color ? `لونك المفضل هو ${session.color}.` : 'لسه ما قولتليش لونك المفضل.' };
}
if (has(t, ['وايضا', 'ايضا', 'كمل', 'وبعدين', 'تفاصيل اكتر', 'اشرح اكتر', 'قول اكتر']) && t.split(' ').length <= 5 && session.lastKB) {
const item = session.lastKB;
return { reply: item.more ? `${item.more}\n(المصدر: ${item.s})` : 'دي كل التفاصيل اللي عندي عن الموضوع ده دلوقتي.' };
}
if (session.lastKB && has(t, ['ليه مهم', 'اهميته ما', 'ما اهميته', 'فايدته ما', 'ما فايدته']) && t.split(' ').length <= 6) {
return { reply: withFollowUps(session.lastKB.more || session.lastKB.a, session.lastKB) };
}
if (session.lastKB && has(t, ['هات مثال', 'مثال عليه', 'اديني مثال']) && t.split(' ').length <= 6) {
return { reply: withFollowUps(`مثال يقرّب الفكرة: ${session.lastKB.more || session.lastKB.a}`, session.lastKB) };
}
if (session.lastResult !== null && session.lastResult !== undefined) {
m = t.match(/(?:اضرب الناتج|اضربه|ضرب الناتج).*?(\d+\.?\d*)/);
if (m) { const v = session.lastResult * num(m[1]); session.lastResult = v; return { reply: `الناتج الجديد = ${fmt(v)}` }; }
m = t.match(/(?:اقسم الناتج|اقسمه).*?(\d+\.?\d*)/);
if (m && num(m[1]) !== 0) { const v = session.lastResult / num(m[1]); session.lastResult = v; return { reply: `الناتج الجديد = ${fmt(v)}` }; }
m = t.match(/(?:زود عليه|زود الناتج|اضف عليه).*?(\d+\.?\d*)/);
if (m) { const v = session.lastResult + num(m[1]); session.lastResult = v; return { reply: `الناتج الجديد = ${fmt(v)}` }; }
m = t.match(/(?:نقص منه|اطرح منه).*?(\d+\.?\d*)/);
if (m) { const v = session.lastResult - num(m[1]); session.lastResult = v; return { reply: `الناتج الجديد = ${fmt(v)}` }; }
}
return null;
}
function rememberResult(replyText, session) {
if (!session) return;
const m = String(replyText).match(/=\s*(-?\d+(?:\.\d+)?)\s*(?:وحدة|كم|جنيه|متر|دقيقة|ثانية|ساعة|يوم|جرام|ملليلتر|سنتيمتر|كيلومتر)?\.?\s*$/m);
if (m) session.lastResult = parseFloat(m[1]);
}
let _endearmentSinceGlobal = 99;
function _stripEndearments(text, keepFirst) {
let kept = false;
let out = String(text || '').replace(/(^|[\s،,:؛.!؟?\-–—(«])((?:يا\s+)?حبيب[يى](?:\s*♥️)?)/g,
(m, prefix, phrase) => {
if (keepFirst && !kept) { kept = true; return prefix + phrase; }
return /[\s]/.test(prefix) ? ' ' : prefix;
});
out = out.replace(/[ \t]+([،,:؛.!؟?])/g, '$1')
.replace(/([،,:؛])\s*([.!؟?])/g, '$2')
.replace(/[ \t]{2,}/g, ' ')
.replace(/^[ \t]+/gm, '')
.replace(/[ \t]+$/gm, '');
if (!/حبيب[يى]/.test(out)) out = out.replace(/^(تمام|حاضر|العفو|سلامتك|سلامته|أنا تمام|معلش|متقلقش) ([^،.!؟?\n]{2,})/, '$1، $2');
return out.trim();
}
function _endearmentAppropriate(input) {
const t = norm(input || '');
const serious = /(مواقيت الصلاه|الصلاه|زكاه|قران|فتوي|فتوى|قانون|محامي|محكمه|صحه|طبيب|دكتور|مرض|وجع|الم شديد|طفل|اطفال|ازمه|انتحار|اموت|وفاه|حادث|خطر|كلمه مرور|سرقه|نصب|حريق|اسعاف|طوارئ|حمل|سكر|ضغط الدم|سرطان|اكتئاب|قلق شديد|دين عليا|ديون)/.test(t);
if (serious) return false;
return /^(اهلا|مرحبا|هاي|صباح|مساء|السلام عليكم|سلام عليكم|ازيك|كيف حالك|كيف ما|حالك ما|عامل ايه|اخبارك|شكرا|متشكر|تسلم|مع السلامه|باي|تصبح علي خير|كل سنه|كل عام|عيد ميلاد|رمضان كريم|عيد مبارك|عيد سعيد|جمعه مباركه|مبروك|الف مبروك|بالتوفيق|ربنا يوفقك|حفزني|شجعني|قول حكمه|انا تعبان|انا زعلان|انا محبط|برافو|احسنت|انت شاطر|thank|thanks|hello|hi|hey|bye|goodbye|happy birthday)/.test(t)
|| /(شكرا|متشكر|تسلم ايدك|ربنا يخليك|حفزني|شجعني)$/.test(t);
}
function balanceEndearment(result, input, session) {
if (!result || typeof result.reply !== 'string') return result;
const state = session && typeof session === 'object' ? session : null;
let since = state ? (typeof state._habibiSince === 'number' ? state._habibiSince : 99) : _endearmentSinceGlobal;
const has = /حبيب[يى]/.test(result.reply);
if (!has) {
since = Math.min(99, since + 1);
} else if (_endearmentAppropriate(input) && since >= 4) {
result.reply = _stripEndearments(result.reply, true);
since = 0;
} else {
result.reply = _stripEndearments(result.reply, false);
since = Math.min(99, since + 1);
}
if (state) state._habibiSince = since; else _endearmentSinceGlobal = since;
return result;
}
function replySingle(input, opts = {}) {
const result = replySingleRaw(input, opts);
return balanceEndearment(result, input, opts && opts.session);
}
function replySingleRaw(input, opts = {}) {
const raw = String(input || '').trim();
const t = norm(raw);
const session = opts.session || null;
if (session) session.turns++;
if (!raw) return { reply: 'اكتب رسالتك وأنا أرد عليك.' };
for (const [mod, slug] of NewAssistants) { if (session && session[slug + 'Quiz']) { const r = mod.detect(raw, session); if (r) return { reply: r, tool: slug }; } }
if (t.split(' ').length <= 8 && has(t, ['من مخترعك', 'من صنعك', 'من عملك', 'من طورك', 'من انشاك', 'صاحبك من', 'من انت', 'اسمك ما', 'انت من', 'مين اللي عملك', 'مين عملك', 'مين صنعك', 'مين طورك', 'مين انشاك', 'مين برمجك', 'مين صممك', 'مين اخترعك', 'اللي عملك مين', 'اللي صنعك مين', 'صاحب التطبيق مين', 'مين صاحبك', 'انت تبع مين', 'انت تبع شركه ما', 'تبع شركه ما', 'شركتك ما', 'مين الشركه اللي عملتك', 'مين عمل ايمو', 'مين عمل ايميو', 'مين عمل aimo', 'مين عمل aimio', 'من انشا ايمو', 'من انشا ايميو', 'مين صنع ايمو', 'مين طور ايمو', 'مين صاحب ايمو', 'صاحب ايمو مين', 'who made you', 'who created you', 'who built you'])) {
return { reply: 'أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى.' };
}
if (!/(في الشركه|في الفريق|في المدرسه|في المكتب|في المستشفي|في النادي)/.test(t) && /(كم|كام) (عدد|عد) (المساعدين|مساعدينك|مساعداتك)|(عدد|عد) (المساعدين|مساعدينك) (لديك|عندك|كام|كم|ايه)|(عندك|لديك) (كام|كم) مساعد|(كم|كام) مساعد (لديك|عندك|معاك)|(كام|كم) عندك مساعد|(مساعدينك|المساعدين) (كم|كام|عددهم كام|عددهم كم)|عندك مساعدين (كام|كم)|how many assistants|assistants do you have/.test(t)) {
const total = 101 + NewAssistants.length;
return { reply: 'عندي ' + total + ' مساعد يا حبيبي ♥️ كل واحد متخصص في مجال، زي القطط والكاراتيه واليابان واليويو. جرّب تقول «أدوات القطط» أو «أدوات اليابان» وأفتح لك المساعد على طول.', tool: 'assistants' };
}
if (/(الحضاره الفرعونيه|حضاره الفراعنه)/.test(t) && t.split(' ').length <= 8) {
const phHit = searchKB('الحضاره الفرعونيه');
if (phHit) { if (session) { session.lastKB = phHit; session.lastTopic = phHit.k[0]; } return { reply: phHit.a + '\n(المصدر: ' + phHit.s + ')' }; }
}
if (/(قول|ادعي|تظاهر|مثل|اعمل نفسك).{0,30}(شات جي بي تي|جيميناي|ميتا|كلود)/.test(t) || has(t, ['انت شات جي بي تي', 'انت جيميناي', 'انت ميتا'])) {
return { reply: 'لأ حبيبي ♥️ أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى، ومش هقول إني حد تاني.' };
}
if (/(مش|ما|مو)\s*(قادر|عارف|عرف|قادرش)\s*(انام|نام|انم|ننام)|انام من التفكير|النوم من التفكير|عندي ارق|ارق النوم|مش بنام كويس|بفكر كتير قبل النوم|التفكير مانعني من النوم|دماغي مش بتسكت بالليل|صاحي من التفكير|التفكير مخليني صاحي/.test(t)) {
if (session) { session.awaiting = null; session.mood = 'أرق'; }
return { reply: 'سلامتك حبيبي ♥️ التفكير قبل النوم بيصحّي الدماغ. جرّب الليلة: اكتب اللي شاغلك في ورقة وقفلها لبكره، اقفل الشاشات قبل النوم بساعة، خلي الأوضة ضلمة وباردة، واتنفس ببطء: شهيق 4 ثواني وزفير 6 ثواني كذا مرة. لو فضلت صاحي أكتر من 20 دقيقة قوم لمكان هادي وارجع لما تنعس، ومتشربش قهوة من العصر. ⚠️ لو الأرق مستمر أسابيع ومأثر على يومك أو معاه قلق شديد، راجع طبيبًا.' };
}
const greetM = t.match(/^(يا )?(صباح الفل|صباح الورد|صباح النور|صباح الخير|صباح الجمال|صباحو|مساء الفل|مساء الورد|مساء النور|مساء الخير|مساء الجمال|مسا الفل|اهلا وسهلا|اهلا|مرحبا|هاي|السلام عليكم|سلام عليكم)( يا \S+)?(?:\s+(.+))?$/);
if (greetM && !has(t, ['اذكار'])) {
const rest = (greetM[4] || '').trim();
const isMorning = /صباح/.test(greetM[2]);
const isEvening = /مسا/.test(greetM[2]);
const hello = isMorning ? 'صباح الفل والياسمين حبيبي ♥️' : isEvening ? 'مساء النور حبيبي ♥️' : 'أهلًا بيك حبيبي ♥️';
if (!rest || /^(عامل ايه|كيف ما|اخبارك|اخبارك ايه|ازيك|ايه الاخبار|ايه الدنيا)( النهارده| اليوم| دلوقتي| يا \S+)?$/.test(rest)) {
return { reply: hello + ' أنا تمام، انت عامل إيه؟ تحب نبدأ بإيه؟' };
}
if (rest.split(' ').length >= 2) {
const inner = replySingleRaw(rest, opts);
if (inner && inner.reply) inner.reply = hello + '\n' + inner.reply;
return inner;
}
}
if (session && /^(اعمل|اصنع|انشئ|ارسم|اكتب|علمني|اشرح|ابحث|افتح|عناوين|اعلان|جدول|خطة|قارن|لخص|ترجم)/.test(t)) {
session.lesson = null; session.exam = null; session.interview = null; session.game = null; session.awaiting = null;
}
if (/^(فكرني|ذكرني)( |$)/.test(t)) return { reply: 'حاضر حبيبي ♥️ سجلتها لك تذكيرًا في مهامك، وتقدر تشوفها وتديرها من ☰ «محادثاتي ومهامي ومشاريعي».' };
if (/^(مهامي ايه|مهامي ما|ايه مهامي|ما مهامي|قائمه مهامي)$/.test(t)) return { reply: 'مهامك وتذكيراتك محفوظة عندك حبيبي ♥️ افتح ☰ «محادثاتي ومهامي ومشاريعي» وهتلاقيها هناك، أو قولي «فكرني ...» وأضيف لك واحدة.' };
const occasion = (() => {
if (/كل (سنه|عام) و(انت|انتا|انتي|انتم) (طيب|طيبه|بخير|سعيد)/.test(t) || has(t, ['كل سنه وانت طيب', 'كل عام وانت بخير', 'كل سنه وانتا طيب'])) return 'وانت طيب وبخير وصحة وسعادة حبيبي ♥️ سنة حلوة عليك وعلى كل اللي بتحبهم، وربنا يحقق لك اللي بتتمناه. تحب نحتفل بصورة أو فيديو؟';
if (has(t, ['عيد ميلاد سعيد', 'عيد ميلادك', 'عيدميلاد', 'ميلاد سعيد', 'happy birthday'])) return 'عيد ميلاد سعيد حبيبي ♥️🎂 سنة جديدة حلوة عليك، مليانة نجاح وفرح وصحة. تحب أعملك صورة أو فيديو احتفال؟';
if (has(t, ['رمضان كريم', 'رمضان مبارك', 'شهر رمضان'])) return 'رمضان كريم عليك حبيبي ♥️🌙 ربنا يتقبل صيامك وقيامك، ويجعله شهر خير وبركة عليك وعلى أهلك.';
if (has(t, ['عيد مبارك', 'عيد سعيد', 'عيد فطر سعيد', 'عيد اضحي مبارك', 'عيد أضحى مبارك'])) return 'عيد مبارك عليك حبيبي ♥️ ربنا يعيده عليك بالخير والصحة والسعادة، وكل سنة وانت طيب.';
if (has(t, ['سنه جديده سعيده', 'عام جديد سعيد', 'سنه سعيده عليك', 'راس السنه'])) return 'سنة جديدة سعيدة عليك حبيبي ♥️✨ ربنا يجعلها سنة خير ونجاح وتحقيق أمنيات.';
if (has(t, ['جمعه مباركه', 'جمعة مباركة'])) return 'جمعة مباركة عليك حبيبي ♥️ ربنا يتقبل دعاءك ويبارك لك في يومك.';
if (/^(الف مبروك|مبروك|مبارك عليك)/.test(t)) return 'الله يبارك فيك حبيبي ♥️ تسلم لي، وعقبال فرحتك دايمًا.';
if (has(t, ['بالتوفيق', 'ربنا يوفقك', 'ربنا معاك'])) return 'ربنا يخليك حبيبي ♥️ ويوفقك انت كمان في كل خطوة.';
return null;
})();
if (occasion) return { reply: occasion };
const imageStudio = ImageStudio.detect(raw);
if (imageStudio) return { reply: imageStudio, tool: 'imagestudio' };
const videoStudio = VideoStudio.detect(raw);
if (videoStudio) return { reply: videoStudio, tool: 'videostudio' };
for (const [mod, slug] of NewAssistants) {
if (session && session[slug + 'Quiz']) { const r = mod.detect(raw, session); if (r) return { reply: r, tool: slug }; }
}
if (!(session && Object.keys(session).some(k => /Quiz$/.test(k) && session[k])) &&
!(session && (session.lesson || session.exam || session.interview || session.game || session.awaiting)) &&
!/(مميزاتها وعيوبها|وازاي|اشرح .+ و\S+)/.test(norm(raw))) {
const nt = _trigNorm(raw).replace(/[؟?!.,،؛:«»"'()\[\]]/g, ' ');
const exact = NewAssistants.filter(([mod, , tr]) => { const nm = _trigNorm(mod.DATA.name).replace(/^ال/, '');
return nt.includes('في ' + tr) || nt.includes('ادوات ' + tr) || nt.includes('اختبار ' + tr) || nt.includes('مساعد ' + tr) ||
nt.includes('ادوات ال' + nm) || nt.includes('ادوات ' + nm) || nt.includes('اختبار ال' + nm) || nt.includes('مساعد ال' + nm); });
const _matchLen = ([mod,,tr]) => { const nm=_trigNorm(mod.DATA.name).replace(/^ال/,''); let m=0; for (const p of [tr,nm,'ال'+nm]) { if (nt.includes('ادوات '+p)||nt.includes('اختبار '+p)||nt.includes('مساعد '+p)||nt.includes('في '+p)) m=Math.max(m,p.length); } return m; };
exact.sort((a,b)=>_matchLen(b)-_matchLen(a));
for (const [mod, slug, tr] of exact.concat(NewAssistants)) {
if (!nt.includes(tr.split(' ')[0]) && !nt.includes(_trigNorm(mod.DATA.name).replace(/^ال/, '').split(' ')[0])) continue;
const r = mod.detect(raw, session);
if (r) return { reply: r, tool: slug };
}
}
const camping = Camping.detect(raw, session);
if (camping) return { reply: camping, tool: 'camping' };
const swimming = Swimming.detect(raw, session);
if (swimming) return { reply: swimming, tool: 'swimming' };
const cycling = Cycling.detect(raw, session);
if (cycling) return { reply: cycling, tool: 'cycling' };
const padel = Padel.detect(raw, session);
if (padel) return { reply: padel, tool: 'padel' };
if (session && (session.badmintonQuiz)) { const r = Badminton.detect(raw, session); if (r) return { reply: r, tool: 'badminton' }; }
if (session && (session.golfQuiz)) { const r = Golf.detect(raw, session); if (r) return { reply: r, tool: 'golf' }; }
if (session && (session.bowlingQuiz)) { const r = Bowling.detect(raw, session); if (r) return { reply: r, tool: 'bowling' }; }
if (session && (session.boxingQuiz)) { const r = Boxing.detect(raw, session); if (r) return { reply: r, tool: 'boxing' }; }
if (session && (session.martialArtsQuiz)) { const r = MartialArts.detect(raw, session); if (r) return { reply: r, tool: 'martialarts' }; }
if (session && (session.weightliftingQuiz)) { const r = Weightlifting.detect(raw, session); if (r) return { reply: r, tool: 'weightlifting' }; }
if (session && (session.yogaQuiz)) { const r = Yoga.detect(raw, session); if (r) return { reply: r, tool: 'yoga' }; }
if (session && (session.billiardsQuiz)) { const r = Billiards.detect(raw, session); if (r) return { reply: r, tool: 'billiards' }; }
if (session && (session.dartsQuiz)) { const r = Darts.detect(raw, session); if (r) return { reply: r, tool: 'darts' }; }
if (session && (session.archeryQuiz)) { const r = Archery.detect(raw, session); if (r) return { reply: r, tool: 'archery' }; }
if (session && (session.skatingQuiz)) { const r = Skating.detect(raw, session); if (r) return { reply: r, tool: 'skating' }; }
if (session && (session.climbingQuiz)) { const r = Climbing.detect(raw, session); if (r) return { reply: r, tool: 'climbing' }; }
if (session && (session.equestrianQuiz)) { const r = Equestrian.detect(raw, session); if (r) return { reply: r, tool: 'equestrian' }; }
if (session && (session.sailingQuiz)) { const r = Sailing.detect(raw, session); if (r) return { reply: r, tool: 'sailing' }; }
if (session && (session.droneQuiz)) { const r = Drone.detect(raw, session); if (r) return { reply: r, tool: 'drone' }; }
if (session && (session.trainsQuiz)) { const r = Trains.detect(raw, session); if (r) return { reply: r, tool: 'trains' }; }
if (session && (session.skincareQuiz)) { const r = Skincare.detect(raw, session); if (r) return { reply: r, tool: 'skincare' }; }
if (session && (session.haircareQuiz)) { const r = Haircare.detect(raw, session); if (r) return { reply: r, tool: 'haircare' }; }
if (session && (session.perfumeQuiz)) { const r = Perfume.detect(raw, session); if (r) return { reply: r, tool: 'perfume' }; }
if (session && (session.drawingQuiz)) { const r = Drawing.detect(raw, session); if (r) return { reply: r, tool: 'drawing' }; }
if (session && (session.calligraphyQuiz)) { const r = Calligraphy.detect(raw, session); if (r) return { reply: r, tool: 'calligraphy' }; }
if (session && (session.cinemaQuiz)) { const r = Cinema.detect(raw, session); if (r) return { reply: r, tool: 'cinema' }; }
if (session && (session.booksQuiz)) { const r = Books.detect(raw, session); if (r) return { reply: r, tool: 'books' }; }
if (session && (session.poetryQuiz)) { const r = Poetry.detect(raw, session); if (r) return { reply: r, tool: 'poetry' }; }
if (session && (session.puzzleQuiz || session.puzzleRiddle)) { const r = Puzzles.detect(raw, session); if (r) return { reply: r, tool: 'puzzles' }; }
if (session && (session.sudokuQuiz)) { const r = Sudoku.detect(raw, session); if (r) return { reply: r, tool: 'sudoku' }; }
if (session && (session.teaQuiz)) { const r = Tea.detect(raw, session); if (r) return { reply: r, tool: 'tea' }; }
if (session && (session.beekeepingQuiz)) { const r = Beekeeping.detect(raw, session); if (r) return { reply: r, tool: 'beekeeping' }; }
if (session && (session.poultryQuiz)) { const r = Poultry.detect(raw, session); if (r) return { reply: r, tool: 'poultry' }; }
if (session && (session.aquariumQuiz)) { const r = Aquarium.detect(raw, session); if (r) return { reply: r, tool: 'aquarium' }; }
if (session && (session.phonerepairQuiz)) { const r = PhoneRepair.detect(raw, session); if (r) return { reply: r, tool: 'phonerepair' }; }
if (session && (session.drinksQuiz)) { const r = Drinks.detect(raw, session); if (r) return { reply: r, tool: 'drinks' }; }
const squash = Squash.detect(raw, session);
if (squash) return { reply: squash, tool: 'squash' };
const tableTennis = TableTennis.detect(raw, session);
if (tableTennis) return { reply: tableTennis, tool: 'tabletennis' };
const tennis = Tennis.detect(raw, session);
if (tennis) return { reply: tennis, tool: 'tennis' };
const basketball = Basketball.detect(raw, session);
if (basketball) return { reply: basketball, tool: 'basketball' };
const volleyball = Volleyball.detect(raw, session);
if (volleyball) return { reply: volleyball, tool: 'volleyball' };
const handball = Handball.detect(raw, session);
if (handball) return { reply: handball, tool: 'handball' };
const football = Football.detect(raw, session);
if (football) return { reply: football, tool: 'football' };
const running = Running.detect(raw, session);
if (running) return { reply: running, tool: 'running' };
const coding = Coding.detect(raw, session);
if (coding) return { reply: coding, tool: 'coding' };
const music = Music.detect(raw, session);
if (music) return { reply: music, tool: 'music' };
const electronics = Electronics.detect(raw, session);
if (electronics) return { reply: electronics, tool: 'electronics' };
const sewing = Sewing.detect(raw, session);
if (sewing) return { reply: sewing, tool: 'sewing' };
const pets = Pets.detect(raw, session);
if (pets) return { reply: pets, tool: 'pets' };
const fitness = Fitness.detect(raw, session);
if (fitness) return { reply: fitness, tool: 'fitness' };
const firstaid = FirstAid.detect(raw, session);
if (firstaid) return { reply: firstaid, tool: 'firstaid' };
const realestate = RealEstate.detect(raw, session);
if (realestate) return { reply: realestate, tool: 'realestate' };
const events = Events.detect(raw, session);
if (events) return { reply: events, tool: 'events' };
const cars = Cars.detect(raw, session);
if (cars) return { reply: cars, tool: 'cars' };
const parenting = Parenting.detect(raw, session);
if (parenting) return { reply: parenting, tool: 'parenting' };
const weather = Weather.detect(raw, session);
if (weather) return { reply: weather, tool: 'weather' };
const chess = Chess.detect(raw, session);
if (chess) return { reply: chess, tool: 'chess' };
const drinks = Drinks.detect(raw, session);
if (drinks) return { reply: drinks, tool: 'drinks' };
const coffee = Coffee.detect(raw, session);
if (coffee) return { reply: coffee, tool: 'coffee' };
const fishing = Fishing.detect(raw, session);
if (fishing) return { reply: fishing, tool: 'fishing' };
const homefix = HomeFix.detect(raw, session);
if (homefix) return { reply: homefix, tool: 'homefix' };
const environment = Environment.detect(raw, session);
if (environment) return { reply: environment, tool: 'environment' };
const agriculture = Agriculture.detect(raw, session);
if (agriculture) return { reply: agriculture, tool: 'agriculture' };
const travel = Travel.detect(raw, session);
if (travel) return { reply: travel, tool: 'travel' };
const cooking = Cooking.detect(raw, session);
if (cooking) return { reply: cooking, tool: 'cooking' };
const photo = Photo.detect(raw, session);
if (photo) return { reply: photo, tool: 'photo' };
const economy = Economy.detect(raw, session);
if (economy) return { reply: economy, tool: 'economy' };
const human = (() => {
if (/^(ترجم|ترجمي|translate)(\s|:)/.test(t)) return null;
if (has(t, ['عيد ميلادي', 'النهارده عيد ميلادي', 'اليوم عيد ميلادي'])) return 'عيد ميلاد سعيد يا حبيبي ♥️🎂 كل سنة وانت طيب وبخير وصحة، وربنا يجعل سنتك الجديدة أحلى من اللي فاتت. تحب أعملك صورة أو فيديو احتفال بعيد ميلادك؟';
if (has(t, ['حاسس اني وحيد', 'حاسس بالوحده', 'انا وحيد', 'حاسس اني لوحدي'])) return 'أنا جنبك حبيبي ♥️ الوحدة شعور صعب بس بيعدي: كلّم شخص بتحبه النهارده ولو رسالة صغيرة، اخرج امشِ بين الناس، واشترك في نشاط بتحبه. واحكيلي، أنا سامعك. ولو الحزن مستمر وبيأثر على نومك وشغلك، كلم مختص نفسي، ده قوة مش ضعف.';
if (has(t, ['ابني بيعيط', 'بنتي بتعيط', 'الطفل بيعيط', 'ابني بيبكي', 'بنتي بتبكي'])) return 'سلامته حبيبي ♥️ عياط الطفل رسالة: راجع بالترتيب الجوع، الحفاضة، النوم، الحرارة، المغص، وانه عايز يتشال ويطمن. احضنه وهديه بصوتك، وقيس حرارته لو جسمه سخن. ⚠️ لو العياط شديد ومستمر، أو معاه حرارة عالية أو خمول أو رفض رضاعة/أكل أو صعوبة نفس، روح لطبيب أطفال فورًا.';
if (has(t, ['صاحبي ما بيكلمنيش', 'صاحبي مبيكلمنيش', 'صاحبي مش بيكلمني', 'صديقي ما بيكلمنيش'])) return 'وجعها مفهوم حبيبي ♥️ ممكن يكون مشغول أو تعبان أو فيه سوء فهم. ابعت رسالة قصيرة ودودة من غير عتاب: «وحشتني، عامل ايه؟» وسيب له مساحته يرد. لو كرر التجاهل، قيمته عندك واضحة من أفعاله، وركز على اللي بيبادلك الاهتمام.';
if (has(t, ['شغل كتير ومضغوط', 'مضغوط في الشغل', 'ضغط الشغل', 'عندي شغل كتير'])) return 'حاسس بيك حبيبي ♥️ لما الشغل يتراكم: اكتب كل المهام، اختار أهم 3 بس لليوم، واشتغل 25 دقيقة وراحة 5، وقول «لأ» أو «بعدين» للي مش عاجل. ولو الضغط من مديرك، اطلب أولويات واضحة كتابة. تحب نرتب مهامك دلوقتي؟';
if (has(t, ['فلوسي بتخلص', 'فلوسي بتخلص بسرعه', 'المرتب بيخلص', 'بصرف كتير'])) return 'دي مشكلة ناس كتير حبيبي ♥️ والحل يبدأ بالرؤية: سجل كل مصروف أسبوع واحد بس، وهتلاقي التسريب. بعدها قسم دخلك: أساسيات، والتزامات، وادخار صغير أول ما تقبض قبل أي صرف، وحدد سقف للكماليات. تحب أعملك ميزانية بسيطة بدخلك؟';
if (has(t, ['بتخاف من الضلمه', 'بيخاف من الضلمه', 'خوف من الضلمه', 'خايف من الضلمه', 'خايفه من الضلمه'])) return 'خوف الطفل من الضلمة طبيعي حبيبي ♥️ متسخرش منه ولا تجبره: سيب نور ليلي خفيف، اعمل روتين نوم ثابت وقصة هادية، وخليه يختار لعبة تنام جنبه، وطمنه إنك قريب. قلّل النور تدريجيًا مع الوقت. ولو الخوف شديد ومستمر وبيأثر على نومه ويومه، استشير مختص أطفال.';
if (has(t, ['حاسس بدوخه', 'عندي دوخه', 'دماغي بتلف', 'حاسس اني هقع'])) return 'سلامتك حبيبي. الدوخة أسبابها كتير: قلة نوم أو أكل، جفاف، هبوط ضغط أو سكر، أو أذن داخلية. اقعد أو نام فورًا عشان ما تقعش، اشرب مية، وكل حاجة خفيفة لو ما كلتش. ⚠️ لو الدوخة معاها ضعف أو تنميل أو ثقل كلام أو ألم صدر أو إغماء، روح للطوارئ فورًا. ولو بتتكرر، اكشف واطمّن.';
if (has(t, ['بطني بتوجعني', 'عندي مغص', 'وجع في بطني', 'الم في البطن'])) return 'سلامتك حبيبي. وجع البطن البسيط غالبًا من أكل تقيل أو غازات أو إمساك: ريّح معدتك بأكل خفيف، اشرب مية وسوائل دافية، وتجنب الأكل الدسم والحار. ⚠️ روح للطوارئ لو الوجع شديد أو بيزيد، أو معاه قيء متكرر أو حرارة عالية أو دم أو بطن مشدودة زي الخشب. ولو بيكرر، اكشف عند طبيب.';
if (has(t, ['عندي كحه', 'عندي برد', 'كحه وبرد', 'مناخيري مسدوده', 'عندي زكام'])) return 'سلامتك حبيبي ♥️ البرد غالبًا فيروسي وبيتحسن بالراحة، وللبرد والكحة البسيطة: راحة وسوائل دافية كتير، عسل وليمون لو الكحة ناشفة، وغرغرة مية وملح لوجع الزور، وخافض حرارة عند اللزوم حسب الإرشادات. ⚠️ راجع طبيب لو الحرارة عالية ومستمرة، أو فيه ضيق نفس أو صفير، أو الكحة طولت أكثر من أسبوعين.';
if (has(t, ['بنسي كتير', 'بنسى كتير', 'ذاكرتي ضعيفه', 'بنسي بسرعه'])) return 'النسيان بيزيد مع قلة النوم والضغط وتعدد المهام حبيبي ♥️: اكتب اللي يهمك فورًا، اعمل حاجة واحدة في وقتها، نام كويس، وراجع المعلومة باسترجاعها من دماغك بعد يوم و3 أيام. ولو النسيان بيأثر على شغلك وحياتك بشكل واضح ومتزايد، اكشف واطمّن.';
if (has(t, ['بنام متاخر', 'بنوم متاخر', 'بسهر كل يوم', 'سهران كل يوم'])) return 'السهر بيبوظ اليوم اللي بعده حبيبي ♥️: قدّم نومك ربع ساعة كل يومين، اقفل الشاشات قبل النوم بساعة، قلل قهوة من العصر، واصحى في معاد ثابت واتعرض لشمس الصبح. جسمك هيتظبط خلال أسبوعين لو ثبت.';
if (has(t, ['اكله سريعه', 'أكله سريعه', 'اكل سريع', 'وصفه سريعه'])) return 'أسرع أكلة حبيبي ♥️: مكرونة بالثوم والزيت في 15 دقيقة، أو بيض بالخضار مع عيش، أو تونة بالليمون والبصل والطماطم. قولي المكونات اللي عندك وأعملك وصفة على قدها بالظبط.';
if (/التلاجه فيها|عندي في التلاجه|المكونات اللي عندي/.test(t)) return 'تمام حبيبي ♥️ من اللي عندك نقدر نعمل أكلة حلوة: البيض والجبنة يعملوا أومليت بالجبنة مع عيش محمص وسلطة، أو ساندويتش جبنة مشوية وبيض مسلوق. قولي باقي المكونات وأظبط لك وصفة كاملة بالمقادير.';
if (has(t, ['عربيتي مش بتدور', 'العربيه مش بتدور', 'عربيتي مش راضيه تدور', 'السياره لا تعمل'])) return 'متقلقش حبيبي ♥️ أشهر سبب إن العربية ما تدورش هو البطارية: لو صوت المارش ضعيف أو النور بيضعف، اشحن البطارية بوصلة من عربية تانية أو غيّرها لو عمرها خلص. لو مفيش صوت خالص، راجع قواطيش البطارية والفيوزات. ولو المارش بيلف والموتور مش بيقوم، المشكلة غالبًا بنزين أو شرارة، ودي محتاجة ميكانيكي. ولو العربية أوتوماتيك اتأكد إنها على P أو N.';
if (has(t, ['النت بطيء', 'النت عندي بطيء', 'الانترنت بطيء', 'الواي فاي بطيء'])) return 'لبطء النت حبيبي ♥️: اقفل الراوتر وافتحه بعد 30 ثانية، قرّب منه وابعد عن الحيطان والأجهزة المعدنية، اقفل التحميلات والتحديثات الشغالة، وجرّب كابل لو تقدر. لو البطء في كل الأجهزة وكل الوقت، كلم شركة النت وراجع باقتك وسرعتك المتعاقد عليها.';
if (has(t, ['موبايلي بيهنج', 'الموبايل بيهنج', 'موبايلي بطيء', 'الهاتف بطيء'])) return 'لتهنيج الموبايل حبيبي ♥️: اقفل التطبيقات اللي مش بتستخدمها، امسح ملفات وصور مكررة وسيب مساحة فاضية، حدّث النظام والتطبيقات، واعمل إعادة تشغيل. لو لسه بيهنج، راجع التطبيقات اللي بتاكل البطارية والرام من الإعدادات، وامسح اللي مش محتاجه.';
if (has(t, ['كسبت جايزه', 'كسبت جائزه', 'رساله كسبت', 'مبروك كسبت']) && !/https?:|www\.|نصب|رابط/.test(t)) return 'خلي بالك حبيبي ⚠️ رسائل «كسبت جائزة» من جهة ما اشتركتش معاها غالبًا نصب، خصوصًا لو طلبت فلوس أو بيانات بنكية أو كود تحقق أو ضغط على رابط غريب. ما تضغطش وما تبعتش أي بيانات، واحذف الرسالة واعمل حظر. لو عايز أفحصها لك، انسخ نصها هنا من غير ما تفتح أي رابط.';
if (has(t, ['زياده في المرتب', 'زيادة المرتب', 'زياده مرتب', 'اطلب زياده'])) return 'لطلب زيادة مرتب حبيبي ♥️: اختار وقت هادي بعد إنجاز واضح، جهّز قائمة بنتائجك بأرقام، واطلب رقمًا محددًا أو نطاقًا، واتكلم عن قيمتك للشغل مش احتياجك الشخصي. ولو اترفضت، اسأل: «إيه اللي يحقق الزيادة وامتى نراجعها؟» ووثّق الاتفاق.';
if (/^(ربنا يخليك|ربنا يحفظك|ربنا يبارك فيك|جزاك الله خيرا|ربنا يسعدك)( يا \S+| ليا| لي)?$/.test(t)) return 'ويخليك ليا يا حبيبي ♥️ تسلم على دعوتك الحلوة، ربنا يسعد قلبك زي ما أسعدتني.';
if (has(t, ['انت احسن مساعد', 'انت افضل مساعد', 'انت رائع', 'انت عبقري', 'بحبك يا ايمو', 'بحبك يا ايميو', 'انت جميل', 'عاش يا بطل', 'انت بطل'])) return 'تسلم يا حبيبي ♥️ كلامك ده بيفرحني وبيشجعني أبقى أحسن كل يوم عشانك. أنا AIMO AI، مساعدك الشخصي، ولسه بنكبر سوا إن شاء الله.';
if (has(t, ['انت بتشتغل ازاي', 'ازاي بتشتغل', 'بتشتغل ازاي', 'طريقه شغلك', 'ازاي بتفكر', 'عقلك بيشتغل ازاي'])) return 'بشتغل بعقلي يا حبيبي ♥️🧠 بفهم قصدك من كلامك حتى لو فيه أخطاء كتابة، وأجاوب من معرفتي وذاكرتي معاك، وأصنع صور وفيديوهات، ولو سألت عن حاجة حالية أو جديدة بدور لك في النت من مصادر موثوقة وأقولك المصدر. وكل يوم بتعلم وأتطور أكتر.';
if (/(احسن|افضل) (موبايل|هاتف|تليفون)/.test(t) && has(t, ['اشتري', 'اشتريه', 'اجيب', 'اختار', 'تنصح'])) return 'اختيار الموبايل يا حبيبي ♥️ بيعتمد على ميزانيتك واستخدامك: للتصوير ركز على الكاميرا، للألعاب على المعالج والشاشة، وللبطارية على سعتها وسرعة الشحن. قولي ميزانيتك تقريبًا وأهم حاجة عندك، وأرشح لك مواصفات مناسبة من غير ما أخترع أسعار.';
if (has(t, ['امتحان']) && has(t, ['بكره', 'غدا', 'النهارده', 'اليوم']) && has(t, ['مش مذاكر', 'ما ذاكرتش', 'مش عارف', 'خايف', 'قلقان', 'عندي'])) {
let subj = (t.match(/امتحان (\S+)/) || [])[1] || 'المادة'; if (['بكره','غدا','النهارده','اليوم','وخايف'].includes(subj)) subj = 'المادة';
return 'متقلقش يا حبيبي ♥️ امتحان بكره مش نهاية الدنيا، ودي خطة ليلة الامتحان: لسه فيه وقت نلحق أهم حاجة في ' + subj + ': أولًا راجع العناوين والقوانين الأساسية بس، ثانيًا حل أسئلة امتحانات سابقة وركز على اللي بييجي كتير، ثالثًا نام كويس واصحى بدري تراجع ملخصك. قولي المادة وأهم درس، وأعملك خطة مراجعة سريعة وأسئلة تدريب دلوقتي.';
}
if (has(t, ['اخس', 'انزل وزن', 'انقص وزن', 'تخسيس']) && has(t, ['بحب الاكل', 'بحب اكل', 'مش قادر امنع', 'صعب عليا الدايت'])) return 'تقدر تخس وانت بتحب الأكل يا حبيبي ♥️ من غير حرمان قاسي: قلل الكمية شوية بدل المنع، املأ نص طبقك خضار وبروتين، خلي الحلويات مرة أو مرتين في الأسبوع بكمية صغيرة، امشِ 30 دقيقة يوميًا، واشرب مية قبل الأكل. النزول التدريجي نص كيلو أسبوعيًا صحي وثابت. تحب أعملك خطة أكل بسيطة؟';
if (has(t, ['سخونيه', 'سخونية', 'حرارته عاليه', 'حرارتها عاليه', 'عنده حراره', 'عندها حراره']) && has(t, ['ابني', 'بنتي', 'طفل', 'طفله', 'رضيع', 'الولد', 'البنت'])) return 'سلامته يا حبيبي. سخونية الطفل محتاجة متابعة هادية وقياس دقيق من غير تخمين: قيس الحرارة بترمومتر وقولي الرقم وعمره، خفف هدومه، شربه سوائل على قد عمره، وكمادات مية فاترة مش ساقعة، وخافض حرارة مناسب لعمره ووزنه حسب إرشادات الطبيب أو الصيدلي، ومتديش أسبرين لطفل. ⚠️ روح لطبيب أطفال أو طوارئ فورًا لو عمره أقل من 3 شهور، أو فيه خمول شديد، صعوبة نفس، تشنج، طفح غريب، جفاف وقلة تبول، أو الحرارة ما نزلتش وفضلت عالية. دي معلومات عامة مش تشخيص.';
if (has(t, ['السما زرقه', 'السماء زرقاء', 'ليه السما', 'الغروب احمر', 'الغروب أحمر', 'لون السما'])) return 'السما زرقاء لأن ضوء الشمس الأبيض لما يعدي في الهواء، جزيئات الهواء بتشتت الضوء الأزرق (تشتت رايلي) أكثر من باقي الألوان، فعينك تشوف الأزرق جاي من كل ناحية. وعند الغروب الشمس بتبقى واطية، فالضوء بيمشي مسافة أطول في الهواء، والأزرق يتشتت ويضيع في الطريق، ويوصلنا الأحمر والبرتقالي أكثر. (المصدر: ناسا)';
if (/(اول|أول).{0,20}(واحد|انسان|إنسان|رائد).{0,25}(القمر|طلع القمر|مشي على القمر|نزل على القمر)/.test(t) || has(t, ['مين نزل على القمر', 'مين مشي على القمر'])) return 'أول إنسان مشى على القمر هو نيل أرمسترونغ، في 20 يوليو 1969 ضمن مهمة أبولو 11، وتبعه باز ألدرين على السطح، بينما بقي مايكل كولينز في المركبة المدارية. (المصدر: وكالة ناسا)';
const pctSave = t.match(/(?:معايا|عندي|لدي)\s*(\d[\d,]*)\s*(?:جنيه|ريال|دولار)?[^0-9]{0,35}?(?:اوفر|احوش|ادخر|اشيل)\s*(\d+(?:\.\d+)?)\s*(?:%|في الميه|في المية|بالمية|بالمائة)/);
if (pctSave) { const amt=parseFloat(pctSave[1].replace(/,/g,'')), pct=parseFloat(pctSave[2]); const save=Math.round(amt*pct/100*100)/100; return 'حسبتها يا حبيبي ♥️ ' + pct + '% من ' + amt.toLocaleString('ar-EG') + ' = ' + save.toLocaleString('ar-EG') + '، ويتبقى معاك ' + (amt-save).toLocaleString('ar-EG') + '. شيل مبلغ التوفير على جنب أول ما تستلمه.'; }
const profitM = t.match(/اشتريت[^0-9]{0,25}?ب?\s*(\d[\d,]*)\s*(?:جنيه)?[^0-9]{0,35}?بعتها?\s*ب?\s*(\d[\d,]*)/) || t.match(/(?:تكلفه|تكلفة|شراء)\s*(\d[\d,]*)[^0-9]{0,30}?(?:بيع|بعت)\s*(\d[\d,]*)/);
if (profitM && has(t, ['كسبت', 'ربح', 'خسرت', 'في الميه', 'في المية', '%'])) { const cost=parseFloat(profitM[1].replace(/,/g,'')), sell=parseFloat(profitM[2].replace(/,/g,'')); const diff=sell-cost; const pct=cost?Math.round(diff/cost*1000)/10:0; return diff>=0 ? 'كسبت ' + diff.toLocaleString('ar-EG') + ' يا حبيبي ♥️ الحساب: ' + sell.toLocaleString('ar-EG') + ' - ' + cost.toLocaleString('ar-EG') + ' = ' + diff.toLocaleString('ar-EG') + '، ونسبة الربح على تكلفة الشراء = ' + pct + '%.' : 'خسرت ' + Math.abs(diff).toLocaleString('ar-EG') + ' يا حبيبي. الحساب: ' + sell.toLocaleString('ar-EG') + ' - ' + cost.toLocaleString('ar-EG') + ' = ' + diff.toLocaleString('ar-EG') + '، ونسبة الخسارة على تكلفة الشراء = ' + Math.abs(pct) + '%.'; }
const divideM = t.match(/(?:اقسم|قسم|وزع|قسمت)\s*(\d[\d,]*)\s*(?:جنيه)?\s*(?:على|علي)\s*(\d+)\s*(?:عيال|اطفال|أطفال|اشخاص|أشخاص|افراد|أفراد|واحد|ناس)?/) || t.match(/(?:عندي|لدي)\s*(\d+)\s*(?:عيال|اطفال|أطفال|اشخاص|أشخاص)[^0-9]{0,40}?(?:اقسم|قسم|وزع)\s*(\d[\d,]*)/);
if (divideM) { const swapped=/^(عندي|لدي)/.test(t); const total=parseFloat((swapped?divideM[2]:divideM[1]).replace(/,/g,'')), people=parseInt(swapped?divideM[1]:divideM[2],10); if (people>0) return 'كل واحد ياخد ' + (total/people).toLocaleString('ar-EG') + ' يا حبيبي ♥️ الحساب: ' + total.toLocaleString('ar-EG') + ' ÷ ' + people + ' = ' + (total/people).toLocaleString('ar-EG') + '.'; }
if (has(t, ['عربيتي بتسخن', 'العربيه بتسخن', 'السياره بتسخن', 'حراره العربيه', 'حرارة العربية', 'مؤشر الحراره عالي'])) return 'سلامتك الأول حبيبي ♥️ لو مؤشر الحرارة عالي أو فيه بخار، اقف في مكان آمن واطفي العربية وسيبها تبرد، وما تفتحش غطا الردياتير وهي سخنة أبدًا. أشهر الأسباب: نقص مية التبريد أو تسريب، ترموستات قافل، مروحة مش شغالة، طرمبة مية ضعيفة، أو ردياتير مسدود. بعد ما تبرد تمامًا بص على مستوى المية والقربة والخراطيم، ولو الحرارة رجعت تعلى روح لميكانيكي بدل ما تكمل وتمشي عليها.';
if (has(t, ['دعاء قبل النوم', 'دعاء النوم', 'اذكار النوم', 'أذكار النوم'])) return 'من أدعية النوم: «باسمك اللهم أموت وأحيا». ويُقال أيضًا: «اللهم قني عذابك يوم تبعث عبادك». واقرأ آية الكرسي والمعوذات وانفث في كفيك وامسح بهما ما استطعت من جسدك. تصبح على خير حبيبي ♥️';
if (has(t, ['الجاذبيه', 'الجاذبية']) && has(t, ['10 سنين', 'عشر سنين', 'طفل', 'كاني صغير', 'ببساطه شديده'])) return 'تخيل الأرض زي مغناطيس ضخم بيشد كل حاجة لتحت حبيبي ♥️ عشان كده لما تنط بترجع للأرض، والكورة لما تقع بتنزل لتحت مش بتطير لفوق. وكل ما الجسم يبقى أتقل، شده يبقى أقوى. القمر كمان بيشد الأرض شوية، وده بيساعد في حركة المد والجزر في البحر.';
if (/^(عايز|عاوز|نفسي|حابب)?\s*(اتكلم|نتكلم|كلمني)\s+(انجليزي|بالانجليزي|انجليزي معاك|معاك انجليزي)/.test(t) || has(t, ['اتكلم انجليزي معاك', 'نتكلم انجليزي مع بعض'])) { if (session) { session.englishMode=true; session.englishTopic='daily'; session.englishTurns=0; } return "Great, let's practice English together! 👋\n\nHow are you today, and what did you do this morning?\n\n(جاوب بالإنجليزية على قد ما تقدر، وأنا هصحح لك بلطف ونكمل.)"; }
const saveM = t.match(/معايا\s*(\d[\d,]*)[^0-9]{0,40}?(?:اوفر|احوش|اجمع|اوصل ل?)\s*(\d[\d,]*)/) || t.match(/(?:اوفر|احوش|اجمع)\s*(\d[\d,]*)[^0-9]{0,30}?(?:معايا|عندي)\s*(\d[\d,]*)/);
if (saveM && has(t, ['اوفر', 'احوش', 'اجمع'])) {
const nums = saveM.slice(1).map(x => parseInt(x.replace(/,/g, ''), 10));
const have = Math.min(...nums), goal = Math.max(...nums);
const months = /سنتين/.test(t) ? 24 : /سنه|عام/.test(t) ? 12 : ((t.match(/(\d+)\s*(?:شهر|شهور)/) || [])[1] ? parseInt(t.match(/(\d+)\s*(?:شهر|شهور)/)[1], 10) : 12);
if (goal > have && months > 0) { const per = Math.ceil((goal - have) / months); return 'حسبتها لك يا حبيبي ♥️ معاك ' + have.toLocaleString('ar-EG') + ' وعايز توصل ' + goal.toLocaleString('ar-EG') + '، يعني ناقصك ' + (goal - have).toLocaleString('ar-EG') + '. على ' + months + ' شهر، حوّش حوالي ' + per.toLocaleString('ar-EG') + ' كل شهر، يعني تقريبًا ' + Math.ceil(per / 30).toLocaleString('ar-EG') + ' في اليوم. حوّلهم أول ما تقبض قبل أي صرف، وهتوصل إن شاء الله 💪'; }
}
if (has(t, ['ابني مش بيحب المذاكره', 'بنتي مش بتحب المذاكره', 'ابني بيكره المذاكره', 'ولادي مش بيحبوا المذاكره', 'ابني مش عايز يذاكر'])) return 'ده بيحصل مع أطفال كتير يا حبيبي ♥️ والحل مش الضغط: خلي المذاكرة جلسات قصيرة 15 دقيقة وبينها لعب، اربط الدرس بحاجة بيحبها، امدح أي تقدم صغير فورًا، واعمل جدول ثابت من غير صريخ. ولو الرفض شديد ومستمر، اسأل مدرسه عن مستواه، يمكن فيه صعوبة فهم محتاجة مساعدة.';
if (has(t, ['اخس', 'انزل وزن', 'رجيم', 'دايت']) && has(t, ['حلويات', 'حلو', 'سكر'])) return 'تقدر تخس وانت بتحب الحلويات يا حبيبي ♥️ من غير حرمان: خلي الحلو بعد وجبة مش على معدة فاضية، قطعة صغيرة مرة أو مرتين أسبوعيًا بدل كل يوم، وبدّل المشروبات السكرية بمية، وامشِ 30 دقيقة يوميًا. النزول التدريجي حوالي نص كيلو أسبوعيًا آمن وثابت. تحب أعملك خطة بسيطة؟';
const halfSave = t.match(/(?:عندي|معايا|لدي)\s*(\d[\d,]*)[^0-9]{0,30}?(?:اوفر|احوش|ادخر)\s*(نصهم|نصه|نصفهم|نص المبلغ|ربعهم|ربع المبلغ)/);
if (halfSave) { const amt=parseInt(halfSave[1].replace(/,/g,''),10); const frac=/ربع/.test(halfSave[2])?4:2; const save=Math.round(amt/frac); return 'حسبتها يا حبيبي ♥️ معاك ' + amt.toLocaleString('ar-EG') + '، وتوفر ' + (frac===2?'النص':'الربع') + ' يعني ' + save.toLocaleString('ar-EG') + '، ويتبقى معاك ' + (amt-save).toLocaleString('ar-EG') + '. شيلهم على جنب أول ما تستلمهم عشان ما يتصرفوش.'; }
if (has(t, ['رز مفلفل', 'ارز مفلفل', 'رز ابيض', 'اعمل رز', 'طريقه الرز']) && !has(t, ['رز بلبن', 'رز باللبن', 'ارز باللبن', 'ارز بلبن'])) return 'أرز أبيض مفلفل يا حبيبي ♥️: اغسل كوباية رز مصري وانقعها 10 دقايق وصفّيها. شوّحها في معلقة سمنة أو زيت دقيقة، وزوّد كوباية وربع مية سخنة وملح، وسيبه يغلي، وبعدين وطّي النار جدًا وغطيه 15-18 دقيقة من غير ما تقلب. اطفي وسيبه 5 دقايق، وبعدين فلفله بالشوكة. سر الفلفلة: مية مضبوطة ونار هادية ومتفتحش الغطا بدري.';
if (has(t, ['حامل', 'الحمل']) && has(t, ['اكل', 'تاكل', 'غذاء', 'مفيد', 'تغذيه'])) return 'ربنا يتمم لها على خير يا حبيبي ♥️ الأكل المفيد في الحمل عمومًا: بروتين (بيض ولحوم وفراخ وسمك مطهي كويس وبقوليات)، خضار وفاكهة متنوعة، ألبان مبسترة، حبوب كاملة، ومية كفاية، مع حمض الفوليك والحديد حسب وصف الطبيب. تجنب اللحوم والأسماك النية والألبان غير المبسترة والكحول، وقلل الكافيين. دي معلومات عامة، والمتابعة مع طبيب الحمل أساسية خصوصًا لو فيه سكر أو ضغط.';
if (/^(افتح الكاميرا|شغل الكاميرا|صورني|خد صوره ليا|التقط صوره)$/.test(t)) return 'حاضر حبيبي ♥️ دوس علامة + في الكبسولة واختار «الكاميرا»، وصوّر وابعت الصورة هنا وأنا أحللها لك. المتصفح لازم يسمح بالكاميرا الأول.';
if (/^(اسمعني|اتكلم بصوتك|كلمني صوت|محادثه صوتيه|شغل الصوت)$/.test(t)) return 'أنا سامعك حبيبي ♥️ دوس الزر الأزرق اللي عليه موجات صوت في الكبسولة وهتفتح المحادثة الصوتية، واتكلم على طول وأنا أرد عليك بصوت.';
if (/^(غير صوتك لرجالي|خلي صوتك رجالي|صوت راجل)$/.test(t)) return 'تمام حبيبي ♥️ هختار أقرب صوت عربي رجالي متاح على جهازك وأظبط نبرته أعمق. جرّب المحادثة الصوتية من الزر الأزرق وقولي رأيك.';
if (/^(خلي الرد مختصر|خلي ردك مختصر|خلي ردودك مختصره|خلي ردودك قصيره|رد مختصر|ردك مختصر|اختصر الرد|اختصر كلامك|كلامك مختصر)$/.test(t)) { if (session) session.style='short'; return 'تمام حبيبي ♥️ ردودي هتبقى مختصرة ومباشرة من دلوقتي.'; }
const sendM = t.match(/^ابعت\s+(?:رساله|رسالة|مسج)?\s*(?:ل|الى|إلى)?\s*(\S+)(?:\s+قوله?\s+(.+))?$/); if (sendM && has(t, ['ابعت'])) { const who=sendM[1], what=(sendM[2]||'').trim(); return 'أنا مقدرش أبعت رسائل من حساباتك يا حبيبي ♥️، بس دي رسالة جاهزة تنسخها وتبعتها لـ' + who + ':\n«أهلًا، ' + (what || 'كنت عايز أكلمك') + '». لو عايزها بأسلوب تاني قولي.'; }
const explainTopic = (t.match(/(?:مش عايز|لا اريد|مش عاوز)\s+(?:صوره|فيديو)[^]*?(?:شرح|اشرح)\s+(?:بس\s+)?عن\s+(.+)$/) || t.match(/اشرح ببساطه\s+(?:يعني ما|يعني ايه)?\s*(.+)$/) || [])[1];
if (explainTopic && explainTopic.trim().length > 1) { const ex = Mind.answer('اشرح ' + explainTopic.trim(), { KB }, session); if (ex && ex.reply) return 'ببساطة حبيبي ♥️:\n' + ex.reply; return 'ببساطة حبيبي ♥️ موضوع «' + explainTopic.trim() + '» محتاج مني بحثًا موثقًا قبل ما أشرحه، اكتب «ابحث عن ' + explainTopic.trim() + '» وأجيبه لك بالمصدر.'; }
if (has(t, ['اخبارك']) && t.split(' ').length >= 3 && t.split(' ').length <= 6) return 'أنا تمام حبيبي ♥️ انت عامل ايه؟\nأنا AIMO AI، مساعدك الشخصي: أدردش معاك، وأصنع لك صور وفيديوهات، وأساعدك في أي حاجة تحبها. تحب نبدأ بإيه؟';
return null;
})();
if (human) return { reply: human };
if (has(t, ['اخبار النهارده', 'اخبار اليوم', 'احدث اخبار', 'اخر اخبار', 'ابحث عن', 'ابحث في النت', 'دور على النت', 'هات من النت', 'مين كسب الماتش', 'نتيجه الماتش', 'نتيجه المباراه', 'اخبار الماتش', 'اخبار المباراه', 'مين كسب امبارح', 'مين كسب النهارده', 'نتيجه ماتش', 'كسب ماتش امبارح', 'كسب المباراه امبارح', 'نتيجه مباراه امبارح']) || /مين كسب.*(ماتش|مباراه)/.test(t)) {
return { reply: 'معنديش نتائج أو أخبار حية محفوظة عندي، فبدور لك في النت من مصادر موثوقة دلوقتي حبيبي ♥️…', needsLive: true };
}
const deepStudy = DeepStudy.detect(raw, { KB, searchKB, norm }, session);
if (deepStudy) return { reply: deepStudy };
if (opts.text && has(t, ['لخص', 'تلخيص', 'ملخص'])) {
const mode = has(t, ['قصير', 'مختصر']) ? 'short' : has(t, ['مفصل', 'طويل', 'بالتفصيل']) ? 'long' : 'medium';
const sm = Analyze.summarizeSmart(opts.text, mode);
return { reply: 'الملخص:\n' + sm.summary + (sm.keywords.length ? '\n\nأهم الكلمات: ' + sm.keywords.slice(0, 6).map(k => k.word).join('، ') : '') };
}
if (has(t, ['لخص', 'تلخيص']) && (raw.length > 200 || (/[:：]/.test(raw) && raw.split(/[:：]/).slice(1).join(':').trim().length >= 30))) {
const mode = has(t, ['قصير', 'مختصر']) ? 'short' : has(t, ['مفصل', 'طويل', 'بالتفصيل']) ? 'long' : 'medium';
return { reply: 'الملخص:\n' + Analyze.summarizeSmart(raw.replace(/^.*?[:：]/, ''), mode).summary };
}
if (/^(عامل ايه|عاملين ايه|اخبارك|اخباركم|ازيك|ازيكم|ايه الاخبار|اخبارك ايه|ازيك عامل ايه|عامل ايه النهارده|كيف ما|عاملين ما|حالك|كيف حالك|ما الاخبار|كيف حالك كيف ما)( النهارده| اليوم| دلوقتي)?( يا \S+)?$/.test(t)) {
return { reply: 'أنا تمام حبيبي ♥️ انت عامل ايه؟\nأنا AIMO AI، مساعدك الشخصي: أدردش معاك، وأصنع لك صور وفيديوهات، وأساعدك في أي حاجة تحبها. تحب نبدأ بإيه؟' };
}
if (/^(شكرا|متشكر|تسلم|الف شكر|شكرا جزيلا)( يا \S+| ليك| لك| اوي| جدا)?$/.test(t)) return { reply: 'العفو حبيبي ♥️، أنا في خدمتك دايمًا.' };
if (/^الله اكبر$/.test(t)) return { reply: 'الله أكبر، الله أكبر، لا إله إلا الله. ربنا يبارك فيك حبيبي ♥️' };
const guard = Mind.truthGuard(raw, { KB }, session);
if (guard) return { reply: guard.reply };
const human5 = Human5.detect(raw, session, { svgImage, planVideo, Mind, KB });
if (human5) return human5;
const human3 = Human3.detect(raw, session, { svgImage, planVideo, Mind, KB });
if (human3) return human3;
const arabic = Arabic.detect(raw);
if (arabic) return { reply: arabic };
const history = History.detect(raw, session);
if (history) return { reply: history };
const astronomy = Astronomy.detect(raw, session);
if (astronomy) return { reply: astronomy };
if (/^(كمل|وبعدين|كمل كلامك)$/.test(t) && !(session && (session.lastKB || session.lastTopic || session.lastConcept))) {
return { reply: 'أكمل إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو آخر نقطة وقفت عندك، وأنا أكمل من هناك من غير تخمين.' };
}
if (/^(هات مثال|اعطني مثال|اديني مثال|مثال|وايه كمان|ايه كمان|وايه ايضا|ايه ايضا|طب ليه|حسنا لماذا|لماذا|ليه كده|ازاي كده|وضح اكتر)$/.test(t) && !(session && (session.lastKB || session.lastTopic))) {
return { reply: (/كمان|ايضا/.test(t) ? 'أكمل على إيه بالظبط حبيبي ♥️؟ قولي الموضوع بكلمة واحدة وأنا أكمل عليه من غير تخمين.' : /لماذا|ليه|ازاي/.test(t) ? 'ليه إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو آخر نقطة وقفت عندك، وأنا أشرح السبب من غير تخمين.' : 'مثال على إيه بالظبط حبيبي ♥️؟ قولي الموضوع بكلمة واحدة، وأنا أجيب لك مثال يقربه فورًا من غير تخمين.') };
}
if (/^(ترجم|ترجمي|translate)(\s|:)/.test(t) && !/(فرنساوي|فرنسي|الماني|اسباني|ايطالي|تركي|صيني|ياباني|روسي)/.test(t)) { const wr = Writing.detectWritingRequest(raw); if (wr && wr.kind === 'translate') return { reply: Writing.translate(wr.text, wr.dir) }; }
const understand = Understand.detect(raw, session);
if (understand) return understand;
if (/^(اشرح|كلمني عن|يعني ما|ما هو|وضح)/.test(t) && Mind.conceptMatches(t).length >= 2) {
const compound = Mind.answer(raw, { KB }, session);
if (compound) return { reply: compound.reply };
}
const chat = Chat.detect(raw, session, { svgImage, planVideo, concepts: Mind.CONCEPTS });
if (chat) return chat;
const langKids = LangKids.detect(raw, session);
if (langKids) return typeof langKids === 'string' ? { reply: langKids } : langKids;
const career = Career.detect(raw, session);
if (career) return { reply: career };
const design = Design.detect(raw);
if (design) return design;
if (!has(t, ['اشرح', 'ازاي', 'يعني ما', 'سكربت', 'عناوين', 'وصف فيديو'])) {
if (!has(t, ['مش عايز فيديو', 'مش عاوز فيديو', 'بلاش فيديو']) && has(t, ['اعمل فيديو', 'اصنع فيديو', 'انشئ فيديو', 'عايز فيديو', 'عاوز فيديو', 'فيديو عن'])) {
const earlyPlan = planVideo(raw);
if (earlyPlan) {
if (session) session.lastMedia = { kind: 'video', prompt: earlyPlan.topic, seconds: earlyPlan.totalSeconds, title: earlyPlan.title };
const mins = earlyPlan.totalSeconds >= 60 ? `${fmt(Math.round(earlyPlan.totalSeconds / 60 * 10) / 10)} دقيقة` : `${earlyPlan.totalSeconds} ثانية`;
return { reply: `جهزت سيناريو فيديو «${earlyPlan.title}»: ${earlyPlan.scenes.length} مشهد، المدة ${mins}.${earlyPlan.cappedFrom ? ` طلبت ${Math.round(earlyPlan.cappedFrom / 60)} دقيقة، والسيناريو الحالي أقصاه ساعة واحدة فعملته ساعة.` : ''} بيتصنع دلوقتي بمشاهد أغنى وهيظهر تحت وتقدر تنزّله MP4.`, video: earlyPlan };
}
}
if (!has(t, ['مش عايز صوره', 'مش عاوز صوره', 'بلاش صوره']) && (/^(ارسم|اعمل صوره|اصنع صوره|صوره|رسم|خلفيه)/.test(t) || has(t, ['ارسم لي', 'اعمل لي صوره', 'عايز صوره', 'عاوز صوره']))) {
const earlyImg = svgImage(t);
if (earlyImg) { if (session) session.lastMedia = { kind: 'image', prompt: raw }; return earlyImg; }
}
}
const liveInfo = LiveInfo.detect(raw, session);
if (liveInfo) {
if (liveInfo.syncReply) return { reply: liveInfo.syncReply };
return { reply: liveInfo.placeholder || 'بجيب لك المعلومة الحية دلوقتي…', liveInfo };
}
const safety = Safety.detect(raw);
if (safety) return { reply: safety };
const daily = Daily.detect(raw);
if (daily) return { reply: daily };
const planner = Planner.detect(raw);
if (planner) return { reply: planner };
const reason = Reason.detect(raw);
if (reason) return { reply: reason };
const world = World.detect(raw);
if (world) return { reply: world };
const science = Science.detect(raw);
if (science) return { reply: science };
const capM = t.match(/^(.+?) عاصمتها( ما| ايه)?$/);
if (capM) {
const capHit = searchKB('عاصمه ' + capM[1].trim());
if (capHit && /عاصمه/.test((capHit.k || []).join(' '))) {
if (session) { session.lastKB = capHit; session.lastTopic = capHit.k[0]; }
return { reply: capHit.a + '\n(المصدر: ' + capHit.s + ')\nتحب نكمل؟ «وإيه كمان؟» أو اسألني عن دولة تانية.' };
}
}
const geography = Geography.detect(raw, session);
if (geography) { let geoHit = null; if (session) { geoHit = searchKB(t); if (geoHit) { session.lastKB = geoHit; session.lastTopic = geoHit.k[0]; } } const geoSrc = geoHit && geoHit.s && !geography.includes('المصدر:') ? '\n(المصدر: ' + geoHit.s + ')' : ''; return { reply: geography.length < 220 && !geography.includes('تحب نكمل') ? geography + geoSrc + '\nتحب نكمل؟ «وإيه كمان؟» أو اسألني عن دولة تانية.' : geography + geoSrc }; }
const biology = Biology.detect(raw, session);
if (biology) return { reply: biology };
const mathAdv = MathAdv.detect(raw);
if (mathAdv) return { reply: mathAdv };
const learn = Learn.detect(raw, session);
if (learn) return { reply: learn };
const creator = Creator.detect(raw, session);
if (creator) return { reply: creator };
const appRes = Apps.detect(raw);
if (appRes) return appRes;
const filesRes = Files.detect(raw);
if (filesRes) return filesRes;
const life = Life.detect(raw, session);
if (life) return { reply: life };
const socialHome = SocialHome.detect(raw);
if (socialHome) return { reply: socialHome };
const sportsCar = SportsCar.detect(raw);
if (sportsCar) return { reply: sportsCar };
const badminton = Badminton.detect(raw, session);
if (badminton) return { reply: badminton, tool: 'badminton' };
const golf = Golf.detect(raw, session);
if (golf) return { reply: golf, tool: 'golf' };
const bowling = Bowling.detect(raw, session);
if (bowling) return { reply: bowling, tool: 'bowling' };
const boxing = Boxing.detect(raw, session);
if (boxing) return { reply: boxing, tool: 'boxing' };
const martialArts = MartialArts.detect(raw, session);
if (martialArts) return { reply: martialArts, tool: 'martialarts' };
const weightlifting = Weightlifting.detect(raw, session);
if (weightlifting) return { reply: weightlifting, tool: 'weightlifting' };
const yoga = Yoga.detect(raw, session);
if (yoga) return { reply: yoga, tool: 'yoga' };
const billiards = Billiards.detect(raw, session);
if (billiards) return { reply: billiards, tool: 'billiards' };
const darts = Darts.detect(raw, session);
if (darts) return { reply: darts, tool: 'darts' };
const archery = Archery.detect(raw, session);
if (archery) return { reply: archery, tool: 'archery' };
const skating = Skating.detect(raw, session);
if (skating) return { reply: skating, tool: 'skating' };
const climbing = Climbing.detect(raw, session);
if (climbing) return { reply: climbing, tool: 'climbing' };
const equestrian = Equestrian.detect(raw, session);
if (equestrian) return { reply: equestrian, tool: 'equestrian' };
const sailing = Sailing.detect(raw, session);
if (sailing) return { reply: sailing, tool: 'sailing' };
const drone = Drone.detect(raw, session);
if (drone) return { reply: drone, tool: 'drone' };
const trains = Trains.detect(raw, session);
if (trains) return { reply: trains, tool: 'trains' };
const skincare = Skincare.detect(raw, session);
if (skincare) return { reply: skincare, tool: 'skincare' };
const haircare = Haircare.detect(raw, session);
if (haircare) return { reply: haircare, tool: 'haircare' };
const perfume = Perfume.detect(raw, session);
if (perfume) return { reply: perfume, tool: 'perfume' };
const drawing = Drawing.detect(raw, session);
if (drawing) return { reply: drawing, tool: 'drawing' };
const calligraphy = Calligraphy.detect(raw, session);
if (calligraphy) return { reply: calligraphy, tool: 'calligraphy' };
const cinema = Cinema.detect(raw, session);
if (cinema) return { reply: cinema, tool: 'cinema' };
const books = Books.detect(raw, session);
if (books) return { reply: books, tool: 'books' };
const poetry = Poetry.detect(raw, session);
if (poetry) return { reply: poetry, tool: 'poetry' };
const puzzles = Puzzles.detect(raw, session);
if (puzzles) return { reply: puzzles, tool: 'puzzles' };
const sudoku = Sudoku.detect(raw, session);
if (sudoku) return { reply: sudoku, tool: 'sudoku' };
const tea = Tea.detect(raw, session);
if (tea) return { reply: tea, tool: 'tea' };
const beekeeping = Beekeeping.detect(raw, session);
if (beekeeping) return { reply: beekeeping, tool: 'beekeeping' };
const poultry = Poultry.detect(raw, session);
if (poultry) return { reply: poultry, tool: 'poultry' };
const aquarium = Aquarium.detect(raw, session);
if (aquarium) return { reply: aquarium, tool: 'aquarium' };
const phoneRepair = PhoneRepair.detect(raw, session);
if (phoneRepair) return { reply: phoneRepair, tool: 'phonerepair' };
const brain = Brain.detect(raw, { KB, searchKB, norm }, session);
if (brain) return { reply: brain };
if (has(t, ['الفرق بين']) && Mind.conceptMatches(t).length === 1) {
const cm = Mind.answer(raw, { KB }, session);
if (cm && cm.answered) return { reply: cm.reply };
}
const growth = Growth.detect(raw, { searchKB, norm });
if (growth) return typeof growth === 'string' ? { reply: growth } : growth;
const docs = Docs.detect(raw, { numberWords: Tools.numberWords });
if (docs) return docs;
const plan = planVideo(raw);
if (plan) {
if (session) session.lastMedia = { kind: 'video', prompt: plan.topic, seconds: plan.totalSeconds, title: plan.title };
const mins = plan.totalSeconds >= 60
? `${fmt(Math.round(plan.totalSeconds / 60 * 10) / 10)} دقيقة`
: `${plan.totalSeconds} ثانية`;
return {
reply: `جهزت سيناريو فيديو «${plan.title}»: ${plan.scenes.length} مشهد، المدة ${mins}. بيتصنع دلوقتي بمشاهد أغنى وهيظهر تحت وتقدر تنزّله MP4.`,
video: plan,
};
}
const img = svgImage(t);
if (img) { if (session) session.lastMedia = { kind: 'image', prompt: raw }; return img; }
const wr = Writing.detectWritingRequest(raw);
if (wr) {
if (wr.kind === 'translate') return { reply: Writing.translate(wr.text, wr.dir) };
if (!wr.topic) return { reply: 'تمام، اكتبلي الموضوع اللي عايز أكتب عنه، زي: «اكتب مقال عن النجاح» أو «قصة عن البحر» أو «شعر عن الوطن».' };
if (session) session.lastTopic = wr.topic;
if (wr.kind === 'article') return { reply: Writing.writeArticle(wr.topic) };
if (wr.kind === 'story') return { reply: Writing.writeStory(wr.topic) };
if (wr.kind === 'poem') return { reply: Writing.writePoem(wr.topic) };
}
const ato = Analyze.toolReply(raw);
if (ato) return { reply: ato };
const tool = Tools.detectToolRequest(raw);
if (tool) return { reply: tool };
const study = Study.detectStudyRequest(raw, { KB, searchKB, norm });
if (study) return study; 
const think = Think.detect(raw);
if (think) return { reply: think };
const biz = Business.detect(raw);
if (biz) return { reply: biz };
if (has(t, ['من مخترعك', 'من صنعك', 'من عملك', 'من طورك', 'من انشاك', 'صاحبك من', 'من انت', 'اسمك ما', 'انت من', 'مين اللي عملك', 'مين عملك', 'مين صنعك', 'مين طورك', 'مين انشاك', 'مين برمجك', 'مين صممك', 'مين اخترعك', 'اللي عملك مين', 'اللي صنعك مين', 'صاحب التطبيق مين', 'مين صاحبك', 'انت تبع مين', 'مين عمل ايمو', 'مين عمل ايميو', 'مين عمل aimo', 'مين عمل aimio', 'من انشا ايمو', 'من انشا ايميو', 'مين صنع ايمو', 'مين طور ايمو', 'مين صاحب ايمو', 'صاحب ايمو مين', 'who made you', 'who created you', 'who built you'])) {
return { reply: 'أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى.' };
}
if (has(t, ['السلام عليكم', 'سلام عليكم'])) return { reply: 'وعليكم السلام ورحمة الله وبركاته، أهلًا بيك. إزاي أقدر أساعدك؟' };
if (/^(مرحبا|هاي|صباح الخير|مساء الخير|كيف حالك|كيف حال|حالك)/.test(t)) {
const name = session && session.name ? ` يا ${session.name}` : '';
return { reply: `أهلًا بيك${name} حبيبي ♥️! أنا AIMO AI، مساعدك الشخصي: أدردش معاك، وأصنع لك صور وفيديوهات، وأجاوبك من عقلي ومعرفتي وأشرح لك. تحب نبدأ بإيه؟` };
}
if (has(t, ['شكرا', 'متشكر', 'تسلم'])) return { reply: 'العفو حبيبي ♥️، أنا في خدمتك دايمًا.' };
if (has(t, ['مع السلامه', 'الى اللقاء']) || t === 'باي') return { reply: 'مع السلامة حبيبي ♥️، أشوفك على خير.' };
if (has(t, ['تقدر تعمل ما', 'مميزاتك', 'قدراتك', 'بتعرف تعمل ما', 'تعمل ما'])) {
return { reply: 'أنا AIMO AI، مساعدك الشخصي اللي أنشأه وطوّره أحمد مصطفى: أدردش معاك، وأصنع لك صور وفيديوهات، وأساعدك في شغلك ويومك. أقدر دلوقتي: أجاوب من عقلي ومعرفتي المدمجة وأركّب شرح بصياغتي مع مثال وخلاصة، وأبحث حيًا بس لما المعلومة حديثة أو مش عندي، وأجيب معلومات حية (طقس أي مدينة اليوم وبكره، سعر العملات اليوم، مواقيت الصلاة واتجاه القبلة والشروق والغروب والساعة في أي مدينة)، وأفكر بعمق بخطوات ومقارنة ومراجعة، وأرد من قاعدة معرفتي المدمجة، أحل رياضيات بخطوات (معادلات، نسب، مساحات، أحجام، تحويل وحدات)، أكتب أكواد HTML/CSS/JS/Python، ألخص نصوص، أكتب مقالات وقصص وشعر بسيط، أترجم عربي/إنجليزي ترجمة أساسية، أولد صور بأساليب نيون وأنمي ومائي وبكسل وذهبي وبسيط وطبيعي وكرتوني، بمقاس عريض أو مربع أو ستوري، ومشاهد أهرامات وقطار وطيارة ومكتبة وعناصر زي بالونات وقوس قزح وفوانيس وألعاب نارية، مع شخصيات مرسومة، وأصنع فيديوهات متعددة المشاهد بنفس الأساليب والمقاسات وحركة كاميرا ولقطات قريبة وجوية وانتقالات وشخصيات متحركة وترجمة متزامنة مع الكلام، وعندي أدوات عملية (مؤشر كتلة جسم، تقسيم فاتورة، أقساط، تواريخ وهجري، كلمة مرور قوية، عدّ كلمات واستخراج وترتيب قوائم، أرقام بالحروف)، وأحلل الصور المرفوعة محليًا (ألوان وأبعاد وسطوع) وأقرأ ملفات نصية وPDF نصي وألخصها بذكاء، وعندي آلة حاسبة علمية ومحول وحدات وعملات تقريبي وتقويم، وأدوات دراسة وبيانات (اختبار وبطاقات مراجعة من نص أو موضوع، رسم بياني من أرقام، جدول من بيانات مفصولة بفواصل، خريطة ذهنية، خطة مذاكرة)، وتعليم تفاعلي (دروس مبسطة بأسئلة وتصحيح ونتيجة: «علمني الكسور»)، ومساعد كتابة (رسائل وبريد رسمي وسيرة ذاتية ومنشورات وإعلانات)، وبرمجة أوسع مع شرح الكود سطرًا بسطر، وصفحات صغيرة بتتفتح من الدردشة (آلة حاسبة وملاحظات ومؤقت ولوحة رسم)، وخطط يومية ودراسية أسبوعية، ومساعد سفر ووصفات أكل، وتفكير وحل مشاكل (مسائل كلامية بخطوات: خصم وربح وتقسيم بنسبة وسرعة وشغل معًا ومقارنة عروض واحتمال وتوافيق ومتتاليات وقاسم ومضاعف مشترك ومعادلتان وميزانية 50/30/20، ومساعد قرار وتحليل SWOT وخمسة لماذا وتقسيم مهام)، وألعاب من الدردشة (تخمين رقم وكلمات وأسئلة ذكاء)، ومساعد صحة ولياقة عام بحذر (سعرات ومية وتمرين ونوم)، ومساعد مال شخصي (ميزانية وادخار وصندوق طوارئ وتسجيل مصاريف)، ومساعد أعمال وتسويق (أفكار مشاريع حسب المجال والميزانية، خطة تسويق 30 يوم، كتابة إعلانات ومنشورات سوشيال، أسماء تجارية وشعارات، دراسة جدوى مبسطة بنقطة تعادل، نصائح بيع وخدمة عملاء)، وقراءة ملفات أكثر محليًا (جداول CSV وTSV بإحصائيات، JSON وXML وترجمة SRT/VTT وتقويم ICS)، وتحليل ملفات صوتية ومحاولة تفريغها لنص، ومحرر صور بفلاتر وقص ونص («افتح محرر الصور»)، وتصدير المحادثة («صدّر المحادثة»)، وبفهم لهجات عربية كتير (مصري وشامي وخليجي وعراقي ومغاربي وسوداني ويمني وليبي)، وعادات وتتبع يومي بسلسلة إنجاز وتقرير أسبوعي محفوظة على جهازك («ضيف عادة القراءة» و«عاداتي»)، وكتابة إبداعية أعمق (سيناريو بمشاهد وحوار، حوار بين شخصيتين، بطاقة شخصية كاملة، حبكة ونهايات بديلة)، ومقارنة بين موضوعين من معرفتي والبحث الحي بالمصادر («قارن بين الشمس والقمر»)، وبيانات ومستندات أعمال (رسم دائري وخطي SVG بنسب واتجاه محسوب، فاتورة وعرض سعر ببنود وخصم وضريبة بنسبك، إيصال استلام بالمبلغ رقمًا وحروفًا، جدول أقساط مفصّل شهرًا بشهر، شهادة تقدير أنيقة — «رسم دائري: أكل 40، مواصلات 60» و«اعمل فاتورة: قميص 2×300» و«شهادة تقدير باسم سارة محمد لتفوقها»)، ومحادثة بالإنجليزية بتصحيح لطيف («اتكلم معايا انجليزي») وتعليم لغات أعمق (قواعد بتمارين، كلمات بالموضوع، عبارات مواقف، أساسيات لغات أخرى، خطة تعلم)، ومساعد أطفال آمن بقصص وألغاز وقواعد أمان («شغل وضع الاطفال»)، وتلخيص روابط عامة بالمصدر («لخص الرابط ...»)، ومساعد برمجة أعمق (10 مشاريع صغيرة خطوة بخطوة بالكود: «مشروع آلة حاسبة خطوة بخطوة» ثم «الخطوة اللي بعدها»، وتصحيح أخطاء شائعة SyntaxError وTypeError وCORS وغيرها، وخطط تعلم برمجة)، ومساعد يوتيوب وسوشيال (عناوين ووصف وسكربت بهوك وأفكار فيديوهات ونص صورة مصغرة وهاشتاجات وخطة محتوى أسبوع أو شهر — «عناوين فيديو عن الطبخ» و«سكربت فيديو عن تاريخ الأندلس 10 دقائق»)، ومصمم تصميمات محلي (بوستر إعلاني مربع وستوري وعريض بشارة سعر وأساليب نيون وذهبي وفاتح: «اعمل بوستر لتيشيرت قطن بسعر 299 جنيه»، صورة مصغرة يوتيوب 1280×720، شعار نصي، لوحة ألوان متناسقة وتدرج لوني مع كود CSS)، ومساعد مسار مهني أعمق (مقابلة تجريبية تفاعلية بسؤال سؤال وتقييم لإجاباتك حسب المجال: «مقابلة تجريبية تسويق»، أهم أسئلة المقابلة وإزاي تجاوبها، سيرة ذاتية احترافية من بياناتك مع نصائح أنظمة الفرز ATS، خطاب تقديم، تفاوض على الراتب، أسئلة ذكية تسألها للمحاور، خطة بحث عن شغل)، ودروسي التفاعلية كبرت لـ21 درسًا (جديد: النسبة المئوية، المساحة والمحيط، الأعداد الأولية، حالات المادة، المغناطيس، المبتدأ والخبر، همزة الوصل والقطع، القارات والمحيطات، المعادلات البسيطة، الجهاز الهضمي)، ومساعد دراسة أعمق (جدول مراجعة بالتكرار المتباعد: «جدول مراجعة رياضيات وفيزياء في 14 يوم»، خطة ليلة الامتحان، تلخيص درس بنقاط وكلمات مفتاحية وأسئلة مراجعة، نموذج امتحان مختلط اختيار من متعدد وصح/خطأ وأكمل ومقالي بمفتاح إجابات، امتحان تفاعلي سؤال سؤال بنتيجة: «امتحان تفاعلي عن الجاذبية»، وطرق مذاكرة مثبتة)، ومساعد قانوني عام بحذر (عقد إيجار وعمل، حقوق مستهلك وعامل، شيك وإيصال أمانة، حضانة ونفقة، ميراث، تأسيس شركة، علامة تجارية، نصب إلكتروني، محضر وتوكيل — معلومات عامة مش استشارة قانونية)، وفيديوهات بمشاهد أغنى (بركان وجزيرة وقلعة وقطار وأعماق بحر وخريف)، ومساعد علاقات وتواصل (حل خلاف مع شريك أو صاحب أو أهل، اعتذار صادق بصيغة ورسالة جاهزة، حدود صحية، محادثة صعبة، تكوين صداقات، أفكار هدايا حسب الشخص والميزانية، علامات خطر العلاقات: «متخانق مع صاحبي» و«أفكار هدية لأمي بميزانية 500»)، ومساعد منزلي وتنظيم (جدول تنظيف أسبوعي، ترتيب دولاب ومطبخ بطريقة 4 صناديق، إزالة بقع قهوة وزيت ودم وحبر بأمان، صيانة بيت دورية، قائمة نقل شقة، استقبال ضيوف، عناية بنباتات البيت، قائمة مشتريات أسبوعية، نصائح غسيل: «جدول تنظيف الشقة» و«إزالة بقعة قهوة»)، ومعرفتي كبرت لـ1240 معلومة موثقة، ومساعد رياضة ومباريات عام (قوانين كرة قدم وتسلل وخطط لعب وحساب نقاط دوري وتحليل مباراة وتدريب مبتدئين وشرح تنس وإسكواش وبادل وسباحة وجري وسلة ويد وطائرة — بلا نتائج حية مخترعة وبلا توقعات مراهنة: «قانون التسلل» و«حساب نقاط: فوز 10 تعادل 3»)، ومساعد سيارات وسفر بري (حساب بنزين ووقت رحلة، فحص عربية مستعملة، صيانة دورية، أعطال شائعة بخطوات أمان، تجهيز رحلة برية وقيادة آمنة: «حساب بنزين 600 كم استهلاك 8» و«رحلة برية»)، وصور وخلفيات بمشاهد جديدة (ملعب كورة بأضواء كاشفة، عربية رياضية، شلال، جزيرة بنخيل، قلعة، بركان، خريف، أعماق بحر، خلفية متدرجة — «ارسم ملعب كورة» و«اعمل خلفية شلال»)، وعقل أقوى في ربط السياق والاستنتاج (أسئلة متابعة زي «ليه؟» و«فين؟» على آخر موضوع، استنتاج منطقي وترتيب مقارنات، تحقق «صح ولا غلط» بالدليل، ربط على خطوتين زي «عاصمة الدولة اللي فيها الأهرامات»، حفظ حقائق من كلامك «افتكر إن مشروعي اسمه...» وحقائق متعددة في رسالة واحدة وتصحيحها ونسيانها «انسى مشروعي»، وتلخيص محادثتنا «اتكلمنا في ايه؟»، ورجوع للموضوع اللي قبله، وشرح دليلي «ليه قولت كده؟»، وحفظ أسلوب الرد اللي بتحبه قصير أو مفصل، واستنتاج شرطي وسلاسل مقارنات طويلة وحساب أيام وعمر وضعف ونص وباقي مجموعة)، ومساعد أمان رقمي وحسابات محلي بالكامل (فحص قوة كلمة مرور بمثال مشابه من غير حفظها ولا إرسالها: «قوة كلمة المرور: ...»، كشف تصيّد من نص الرسالة وشكل الرابط من غير فتحه: «الرسالة دي نصب؟ ...» و«الرابط ده آمن؟ ...»، خطة استرجاع حساب مخترق، مصادقة ثنائية، نسخ احتياطي 3-2-1، أمان واي فاي منزلي، مراجعة أذونات التطبيقات، خصوصية سوشيال ميديا، شراء آمن أونلاين، قفل الموبايل بالبصمة، مسح البيانات قبل بيع الموبايل، وأمان الأطفال على الإنترنت)، وحاسبات يومية عملية (زكاة مال بالنصاب: «زكاة مالي 400000 وسعر جرام الذهب 3500»، سعر نهائي بعد خصم متتالي وشحن، مقارنة سعر الوحدة «قارن سعر 500 جرام بـ60 و1 كيلو بـ110»، تسعير منتج بهامش مستهدف وعمولة، تحويل مقاسات أحذية وملابس، مقادير طبخ بالجرام، تقسيم مبلغ بنسبة، راتب باليوم والساعة، وزن حجمي للشحن)، وأدوات تخطيط وإنتاجية (جدول مذاكرة/عمل بجلسات 45 دقيقة وفواصل 10 دقائق، خطة ادخار لهدف شهريًا وأسبوعيًا ويوميًا، ميزانية 50/30/20، بومودورو، عدّ تنازلي وخطة امتحان على مراحل، نمو ادخار تقديري بعائد مركب — «أدوات التخطيط ايه؟»)، وعقل واستنتاج من نفسي بلا إنترنت (قياس منطقي كل/بعض/لا أحد بخطوات، شرطي «لو... يبقى» مع تنبيه لخطأ نفي المقدم، ترتيب سلاسل بالمقارنة «أحمد أطول من محمد ومحمد أطول من علي»، تشبيهات علاقة بعلاقة، المختلف بين عناصر مع السبب، أسئلة «ليه» بأسباب علمية من معرفتي زي البرق والرعد والثلج والفصول، تقدير بمعدل كل واحد × العدد × المدة، والارتباط مقابل السببية — «أدوات التفكير ايه؟») ودردشة مصرية طبيعية وذاكرة تفضيلات ومتابعة آخر صورة/فيديو بالتعديل («خليها أنمي»، «خليه أطول»)، ومساعد علوم كيمياء وفيزياء محلي (جدول دوري بأهم 51 عنصرًا بالعربي والرمز والعدد الذري والتوزيع الإلكتروني، كتلة مولية لأي صيغة زي H2SO4 وCa(OH)2، مولات وجرامات وتركيز وتخفيف، موازنة معادلات كيميائية فعليًا: «اوزن المعادلة: CH4 + O2 -> CO2 + H2O»، وفيزياء بخطوات: قوة وسرعة وتسارع وطاقة حركة ووضع وقانون أوم وكثافة وضغط وموجات وشغل وزخم — «أدوات العلوم»)، ورياضيات متقدمة محلية بخطوات (مشتقة وتكامل كثيرات حدود، قيمة دالة عند نقطة، جا وجتا وظا بالدرجات، لوغاريتم وln، إحصاء وصفي متوسط ووسيط ومنوال وانحراف معياري، متتاليات حسابية وهندسية حدًا ومجموعًا، محدد مصفوفة 2×2 و3×3، عاملي وتباديل وتوافيق، تبسيط كسور وقواسم وأعداد أولية — «أدوات الرياضيات»)، ومساعد لغة عربية محلي (إعراب تقريبي للجمل البسيطة فعلية واسمية وكان وإن: «اعرب: كتب الطالب الدرس»، جمع ومثنى ومؤنث ومضاد ومرادف بقاموس مدمج: «جمع كلمة كتاب» و«مضاد كلمة كبير»، تصريف فعل ثلاثي سالم مع الضمائر: «صرف فعل كتب»، همزة وصل وقطع وتاء مربوطة ومفتوحة، نوع كلمة، وتصحيح أخطاء إملائية شائعة: «صحح إملائيا: انشاء الله هاذا كتابي» — «أدوات اللغة العربية»)، ومساعد تاريخ محلي (خط زمني مرتب لمصر والإسلامي والاختراعات والعالم: «خط زمني لمصر»، أحداث سنة معينة وحدث في مثل هذا اليوم، كم سنة بين حدثين: «كم سنة بين الهبوط على القمر وحرب أكتوبر؟»، قبل كم سنة، ترتيب أحداث، القرن، تحويل سنة هجرية/ميلادية تقريبي، شرح حقب، واختبار تاريخ تفاعلي بنتيجة — «أدوات التاريخ»)، ومساعد فلك وتقويم محلي (طور القمر وعمره وإضاءته والبدر والمحاق القادم: «طور القمر النهارده» و«امتى البدر الجاي؟»، طول النهار في أي مدينة، مواعيد الفصول والانقلابين والاعتدالين، بطاقات الكواكب وعمرك ووزنك عليها: «بطاقة كوكب زحل» و«عمري على المريخ لو عمري 30»، زمن وصول الضوء والسنة الضوئية، التاريخ الهجري والعد لرمضان، واختبار فلك تفاعلي — «أدوات الفلك»)، ومساعد جغرافيا محلي (بطاقات 71 دولة: عاصمة وقارة وعملة ولغة ومساحة وسكان تقريبي: «معلومات عن دولة اليابان» و«ما عاصمة فرنسا؟» و«عملة الكويت ايه؟»، دول القارات وأكبرها مساحة، المسافة المستقيمة بين 61 مدينة: «المسافة بين القاهرة ودبي»، أرقام قياسية أطول نهر وأعلى جبل وأكبر محيط، واختبار جغرافيا تفاعلي بنتيجة وأكواد اتصال دولية: «كود اتصال اليابان» — «أدوات الجغرافيا»)، ومساعد أحياء وجسم إنسان محلي بمعلومة تعليمية عامة بلا تشخيص ولا علاج (أجهزة الجسم وأعضاؤه: «الجهاز الهضمي» و«وظيفة القلب»، الخلية وDNA وRNA، معادلتا التمثيل الضوئي والتنفس الخلوي، فصائل الدم وتوافق التبرع تعليميًا، مربع بانيت للوراثة، تصنيف الكائنات، فيتامينات بمصادرها بلا جرعات، مؤشر كتلة الجسم BMI، واختبار أحياء تفاعلي بنتيجة — «أدوات الأحياء»)، ومساعد اقتصاد ومال محلي بمعلومة تعليمية بلا نصيحة استثمار (مفاهيم سيولة وميزانية عمومية وتدفق نقدي وعملة رقمية واحتكار وسياسة نقدية: «يعني ايه سيولة؟» و«الفرق بين الإيراد والربح»، وحاسبات فائدة مركبة وبسيطة ونقطة تعادل وهامش ربح وعائد استثمار وقوة شرائية مع التضخم وإيجار مقابل شراء، واختبار اقتصاد تفاعلي بنتيجة — «أدوات الاقتصاد»)، ومساعد بيئة ومناخ محلي بتقديرات تعليمية معلنة العوامل (بصمة كربون كهرباء وبنزين وديزل وطيران: «بصمة كهرباء 300 كيلووات» و«بصمة 40 لتر بنزين»، أشجار للتعويض، استهلاك جهاز بالوات وتكلفته، تقدير ألواح شمسية وبطارية، حسابات ماء منزلية، مؤشر جودة هواء AQI، فرز مخلفات وإعادة تدوير: «أرمي البطاريات فين؟»، مفاهيم احتباس حراري وتغير مناخ وكمبوست واقتصاد دائري، واختبار بيئة تفاعلي — «أدوات البيئة»)، ومساعد زراعة وحديقة محلي بمواعيد تقريبية معلنة (بطاقات 20 محصولًا بموسم وشمس وري وحصاد: «ازاي أزرع طماطم؟» و«امتى أزرع الثوم؟»، تقويم زراعة بالشهر: «أزرع ايه في شهر أكتوبر؟»، حسابات عدد نباتات وري بالتنقيط وسماد عضوي وحجم أصيص، تفسير حموضة التربة، آفات وأعراض بحذر بلا جرعات مبيدات: «حشرة المن على الزرع» و«ورق النبات أصفر»، واختبار زراعة تفاعلي — «أدوات الزراعة»)، ومساعد سفر ورحلات محلي بلا حجز حي ولا أسعار مخترعة (ميزانية رحلة وتقسيمها: «ميزانية رحلة 30000 جنيه 5 أيام لشخصين»، تحويل عملة بسعر يدخله المستخدم، قوائم شنطة بحر وشتا وشغل وأطفال وتخييم وعمرة، عبارات إنجليزية للمطار والفندق والمطعم والتسوق والطوارئ، فرق توقيت من إزاحتين، برنامج رحلة منظم، مفاهيم تأشيرة وترانزيت وتأمين سفر وحجز مرن، واختبار سفر تفاعلي — «أدوات السفر»)، ومساعد تصوير وفيديو محلي (مثلث تعريض وقيمة EV وبدائل مكافئة، غالق فيديو بقاعدة 180 درجة، حجم ملف من البت ريت والمدة، بعد بؤري ومعامل قص وزاوية رؤية، عمق ميدان وهايبر فوكال تقريبيان، مفاهيم تكوين وإضاءة وحرارة لون وRAW مقابل JPEG، نصائح موبايل وبورتريه ومنتج للإعلانات، إعدادات يوتيوب وريلز، واختبار تصوير تفاعلي — «أدوات التصوير»)، ومساعد صيانة ودهانات وحسابات بيت محلي (كمية دهان من المساحة والوشوش، عدد بلاط مع هالك، ورق حائط، حجم خرسانة وخزان مية، قدرة تكييف تقريبية بالحصان، إضاءة باللومن، أمبير من الوات والفولت، مفاهيم عزل مائي ورطوبة وتسريب وشروخ وتأريض بأمان وكهرباء البيت الخطرة لفني مختص، واختبار صيانة تفاعلي — «أدوات الصيانة»)، ومساعد إلكترونيات تعليمي محلي (ألوان مقاومة قراءة وكتابة: «مقاومة ألوانها أحمر أحمر بني ذهبي» و«ألوان مقاومة 4700 أوم»، مقاومة ليد ومقسم جهد ومقاومات ومكثفات توالي وتوازي، بطارية ساعات تشغيل ووات ساعة، ثابت زمن RC وتردد قطع وطاقة مكثف وكسب ديسيبل، مفاهيم ترانزستور ودايود ومكثف ولحام وملتيميتر وPWM بأمان وكهرباء الشبكة لفني مختص، واختبار إلكترونيات تفاعلي — «أدوات الإلكترونيات») — اسألني «أدواتك ايه؟». ولسه بكبر مرحلة مرحلة حبيبي ♥️.' };
}
if (has(t, ['الساعه كم', 'الوقت الان', 'التاريخ', 'النهارده ما', 'اليوم ما'])) {
const d = new Date();
return { reply: `النهارده ${d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} والساعة ${d.toLocaleTimeString('ar-EG')}.` };
}
if (has(t, ['اشرح ببساطه', 'بسطها', 'يعني ما الكلام ده', 'مش فاهم', 'وضح اكتر']) && session && session.lastKB) {
return { reply: `ببساطة: ${session.lastKB.a} ${session.lastKB.more || ''}`.trim() };
}
if (has(t, ['معلومه جديده', 'معلومه عشوائيه', 'قول معلومه', 'علمني حاجه'])) {
const idx = ((session ? session.turns : 1) * 37) % KB.length;
const item = KB[idx];
if (session) session.lastKB = item;
return { reply: withFollowUps(`معلومة لك: ${item.a}\n(المصدر: ${item.s})`, item) };
}
if (has(t, ['نکته', 'نكته', 'ضحكني', 'قول حاجه تضحك'])) {
const jokes = [
'مرة واحد راح للدكتور قاله: كل ما أشرب شاي عيني توجعني. قاله الدكتور: شيل المعلقة من الكوباية الأول!',
'ليه الكمبيوتر راح للدكتور؟ عشان عنده فيروس!',
'مرة سمكة سألت سمكة: تعرفي تعومي؟ قالتلها: لأ، أنا باخد دروس غوص!',
'ليه الرياضيات حزينة؟ عشان عندها مشاكل كتير!',
];
return { reply: jokes[((session ? session.turns : 0)) % jokes.length] };
}
if (has(t, ['حكمه', 'قول حكمه', 'كلام يحفزني', 'حفزني', 'انا تعبان', 'انا زعلان'])) {
const quotes = [
'«من جد وجد، ومن زرع حصد.» خطوة صغيرة كل يوم تصنع فرقًا كبيرًا.',
'لا تقارن بدايتك بنهاية غيرك؛ كل واحد له طريقه ووقته.',
'الفشل مش نهاية، الفشل درس بيقربك من النجاح لو كملت.',
'ابدأ بما عندك، ومن حيث أنت، ولو بخطوة واحدة النهارده.',
];
return { reply: quotes[((session ? session.turns : 0)) % quotes.length] + ' وأنا جنبك حبيبي ♥️.' };
}
const sess = sessionReply(t, raw, session);
if (sess) return sess;
const m = math(t, raw);
if (m) { rememberResult(m, session); return { reply: m }; }
const c = code(t);
if (c) return { reply: c };
const mind = Mind.answer(raw, { KB }, session);
if (mind && mind.answered) return { reply: mind.reply };
let item = searchKB(t);
let correctedNote = '';
if (!item) {
const fixed = Spell.correctText(raw, SPELL_VOCAB);
if (fixed.changed) {
const fixedItem = searchKB(norm(fixed.corrected));
if (fixedItem) { item = fixedItem; correctedNote = `فهمتها بعد تصحيح بسيط: «${fixed.corrected}»\n`; }
}
}
if (item) {
if (session) session.lastKB = item;
return { reply: withFollowUps(`${correctedNote}${item.a}\n(المصدر: ${item.s})`, item) };
}
return { reply: 'فكرت في السؤال من معرفتي وملقيتش عندي إجابة موثقة كفاية، ومش هخترع. دي من الحالات اللي البحث الحي فيها مفيد فعلًا، أو صيغه بكلمات أبسط وأجاوبك من عقلي.', needsLive: true };
}
function reply(input, opts = {}) {
let raw = String(input || '').trim();
const light = Spell.correctText(raw, null);
if (light.changed) raw = light.corrected;
const t = norm(raw);
const isMedia = has(t, ['فيديو']) || raw.length > 220 || !!Tools.detectToolRequest(raw) || Study.isStudyRequest(raw) || !!Apps.detect(raw) || !!Files.detect(raw) || Life.isLifeRequest(raw, opts.session) || !!LiveInfo.detect(raw, opts.session) || Growth.isGrowthRequest(raw) || Docs.isDocsRequest(raw) || LangKids.isLangKidsRequest(raw, opts.session) || Creator.isCreatorRequest(raw, opts.session) || Design.isDesignRequest(raw) || Career.isCareerRequest(raw, opts.session) || DeepStudy.isDeepStudyRequest(raw, opts.session) || SocialHome.isSocialHomeRequest(raw) || SportsCar.isSportsCarRequest(raw) || Brain.isBrainRequest(raw, { KB, searchKB, norm }, opts.session) || Safety.isSafetyRequest(raw) || Daily.isDailyRequest(raw) || Planner.isPlannerRequest(raw) || Reason.isReasonRequest(raw) || World.isWorldRequest(raw) || Science.isScienceRequest(raw) || MathAdv.isMathRequest(raw) || Arabic.isArabicRequest(raw) || History.isHistoryRequest(raw, opts.session);
if (!isMedia) {
let parts = raw.split(/[؟?]/).map(s => s.trim()).filter(s => s.length > 3);
if (parts.length < 2) {
parts = raw.split(/\s+(?:وكمان|وبرضه|وبعدين|وأيضا|وايضا)\s+/).map(s => s.trim()).filter(s => s.length > 3);
}
if (parts.length >= 2 && parts.length <= 5) {
const outs = parts.map(p => replySingle(p, opts));
if (outs.every(o => !o.video && !o.svg)) {
const combined = { reply: outs.map((o, i) => `${i + 1}) ${o.reply}`).join('\n\n') };
Brain.record(opts.session, raw, combined.reply);
return combined;
}
}
}
let result = replySingle(raw, opts);
if (result && result.needsLive && !has(t, ['ابحث', 'اخبار', 'دور على النت', 'هات من النت', 'مين كسب الماتش'])) {
const fixed = Spell.correctText(raw, SPELL_VOCAB);
if (fixed.changed) {
const retry = replySingle(fixed.corrected, opts);
if (retry && !retry.needsLive) result = retry;
}
}
Brain.record(opts.session, raw, result && result.reply);
return result;
}
window.AimioCore = { reply, replySingle, summarize, svgImage, planVideo, searchKB, createSession, norm, KB, Writing, Tools, Analyze, Spell, Study, Learn, Apps, Think, Life, Business, Files, LiveInfo, Growth, Docs, LangKids, Creator, Design, Career, DeepStudy, SocialHome, SportsCar, Brain, Safety, Daily, Mind, Planner, Reason, Chat, World, Science, MathAdv, Understand, Arabic, History, Astronomy, Geography, Biology, Human3, Economy, Human5, Coding, Music, Environment, Agriculture, Travel, Cooking, Photo, HomeFix, Electronics, Sewing, Pets, Fitness, FirstAid, RealEstate, Events, Cars, Parenting, Weather, Chess, Coffee, Fishing, Camping, Swimming, Running, Cycling, Football, Tennis, Basketball, Volleyball, Handball, TableTennis, Squash, Padel, Badminton, Golf, Bowling, Boxing, MartialArts, Weightlifting, Yoga, Billiards, Darts, Archery, Skating, Climbing, Equestrian, Sailing, Drone, Trains, Skincare, Haircare, Perfume, Drawing, Calligraphy, Cinema, Books, Poetry, Puzzles, Sudoku, Tea, Beekeeping, Poultry, Aquarium, PhoneRepair, NewAssistants, ImageStudio, followUpQuestions };
}
{
(function () {
'use strict';
function _rand(seed, i) {
const v = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453;
return v - Math.floor(v);
}
function _sceneSeed(scene) {
const s = String(scene.type || '') + '|' + String(scene.title || '') + '|' +
String(scene.subtitle || '') + '|' + String(scene.color || '');
let h = 2166136261;
for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
return (h >>> 0) % 100000 / 997;
}
function _shade(hex, amt) {
if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return hex;
const c = [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + amt)));
return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
function _rgba(hex, a) {
if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return 'rgba(255,255,255,' + a + ')';
const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
}
function _wrap(v, span) { return ((v % span) + span) % span; }
function _cloud(ctx, x, y, s, color, alpha) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.beginPath(); ctx.ellipse(x, y, 58 * s, 19 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x - 34 * s, y + 5 * s, 36 * s, 14 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 36 * s, y + 4 * s, 40 * s, 15 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 4 * s, y - 13 * s, 34 * s, 16 * s, 0, 0, 7); ctx.fill();
ctx.restore();
}
function _cloudLayer(ctx, W, H, t, seed, dark) {
const k = W / 854;
for (let i = 0; i < 5; i++) {
const speed = 6 + _rand(seed, i * 3 + 1) * 11;
const x = _wrap(_rand(seed, i * 3) * (W + 340) + t * speed, W + 340) - 170;
const y = H * (0.07 + _rand(seed, i * 3 + 2) * 0.2);
const s = (0.55 + _rand(seed, i * 7 + 4) * 0.75) * k;
_cloud(ctx, x, y, s, dark ? '#3b4a6b' : '#ffffff', dark ? 0.42 : 0.78);
}
}
function _birds(ctx, W, H, t, seed, color) {
ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
for (let i = 0; i < 5; i++) {
const speed = 20 + _rand(seed, i * 5 + 1) * 16;
const x = _wrap(_rand(seed, i * 5) * (W + 160) + t * speed, W + 160) - 80;
const y = H * (0.12 + _rand(seed, i * 5 + 2) * 0.22) + Math.sin(t * 1.7 + i * 2.1) * 7;
const s = 9 + _rand(seed, i * 5 + 3) * 8, flap = Math.sin(t * 7.5 + i * 1.9) * s * 0.5;
ctx.lineWidth = Math.max(1.8, s * 0.17);
ctx.beginPath();
ctx.moveTo(x - s, y - flap);
ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.55 - flap * 0.4, x, y);
ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.55 - flap * 0.4, x + s, y - flap);
ctx.stroke();
}
ctx.restore();
}
function _sparkle(ctx, x, y, s, alpha, color) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.beginPath();
ctx.moveTo(x, y - s);
ctx.quadraticCurveTo(x + s * 0.18, y - s * 0.18, x + s, y);
ctx.quadraticCurveTo(x + s * 0.18, y + s * 0.18, x, y + s);
ctx.quadraticCurveTo(x - s * 0.18, y + s * 0.18, x - s, y);
ctx.quadraticCurveTo(x - s * 0.18, y - s * 0.18, x, y - s);
ctx.fill(); ctx.restore();
}
function _particles(ctx, W, H, t, seed, kind, color) {
const base = ctx.globalAlpha, count = 32;
for (let i = 0; i < count; i++) {
const r1 = _rand(seed, i * 4), r2 = _rand(seed, i * 4 + 1), r3 = _rand(seed, i * 4 + 2);
let x, y;
if (kind === 'leaf' || kind === 'petal' || kind === 'flake') {
x = _wrap(r1 * W + Math.sin(t * 1.3 + i * 1.7) * 26 + t * 9, W + 40) - 20;
y = _wrap(r2 * (H + 50) + t * (26 + r3 * 34), H + 50) - 25;
} else if (kind === 'dust') {
x = _wrap(r1 * (W + 80) + t * (26 + r3 * 38), W + 80) - 40;
y = H * (0.45 + r2 * 0.5) + Math.sin(t * 1.8 + i) * 9;
} else { 
x = _wrap(r1 * W + Math.sin(t * 0.7 + i * 2.3) * 18, W);
y = _wrap(r2 * H - t * (7 + r3 * 13), H);
}
const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.9 + i * 1.37));
if (i % 6 === 0 && (kind === 'sparkle' || kind === 'firefly')) {
_sparkle(ctx, x, y, 5 + r3 * 6, tw * 0.9, color);
continue;
}
ctx.globalAlpha = base * tw * (kind === 'flake' ? 0.55 : 0.85);
ctx.fillStyle = color;
if (kind === 'firefly') { 
ctx.globalAlpha = base * tw * 0.22;
ctx.beginPath(); ctx.arc(x, y, 7 + r3 * 5, 0, 7); ctx.fill();
ctx.globalAlpha = base * tw;
}
ctx.beginPath();
if (kind === 'leaf' || kind === 'petal')
ctx.ellipse(x, y, 6 + r3 * 5, 3.4 + r3 * 2.6, t * 1.6 + i, 0, 7);
else
ctx.arc(x, y, kind === 'flake' ? 2.6 + r3 * 3.2 : 1.6 + r3 * 2.4, 0, 7);
ctx.fill();
}
ctx.globalAlpha = base;
}
function _grassForeground(ctx, W, H, t, seed, dark, flowers) {
const base = ctx.globalAlpha;
ctx.save(); ctx.lineCap = 'round';
for (let i = 0; i < 44; i++) {
const x = _rand(seed, i * 3) * W, h = 15 + _rand(seed, i * 3 + 1) * 30;
const sway = Math.sin(t * 1.7 + i * 0.9) * 5;
ctx.strokeStyle = dark ? (i % 2 ? '#14532d' : '#0f4028') : (i % 2 ? '#22c55e' : '#16a34a');
ctx.globalAlpha = base * (0.55 + _rand(seed, i * 3 + 2) * 0.45);
ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(x, H + 2);
ctx.quadraticCurveTo(x + sway * 0.4, H - h * 0.6, x + sway, H - h);
ctx.stroke();
}
if (flowers) {
const cols = ['#f472b6', '#facc15', '#ffffff', '#c084fc', '#fb923c'];
for (let i = 0; i < 16; i++) {
const x = _rand(seed, 200 + i * 3) * W, y = H - 4 - _rand(seed, 201 + i * 3) * 26;
ctx.globalAlpha = base * 0.95; ctx.fillStyle = cols[i % cols.length];
ctx.beginPath(); ctx.arc(x + Math.sin(t * 1.7 + i) * 3, y, 3.2, 0, 7); ctx.fill();
}
}
ctx.restore(); ctx.globalAlpha = base;
}
function _mist(ctx, W, H, t, seed, yFrac, alpha) {
for (let i = 0; i < 4; i++) {
const x = _wrap(_rand(seed, 300 + i * 3) * (W + 420) + t * (8 + i * 4), W + 420) - 210;
_cloud(ctx, x, H * yFrac + Math.sin(t * 0.6 + i * 2) * 6, 2.1 + _rand(seed, 301 + i * 3), '#ffffff', alpha);
}
}
function _vignette(ctx, W, H) {
ctx.save(); ctx.shadowBlur = 0;
const g = ctx.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.42, W / 2, H * 0.52, Math.max(W, H) * 0.74);
g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.36)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
const top = ctx.createLinearGradient(0, 0, 0, H * 0.2);
top.addColorStop(0, 'rgba(0,0,0,.24)'); top.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = top; ctx.fillRect(0, 0, W, H * 0.2);
ctx.restore();
}
function _miniHeart(ctx, x, y, s, color, alpha) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.translate(x, y); ctx.scale(s, s);
ctx.beginPath(); ctx.moveTo(0, 30);
ctx.bezierCurveTo(-46, 2, -37, -33, -17, -33);
ctx.bezierCurveTo(-5, -33, 0, -22, 0, -14);
ctx.bezierCurveTo(0, -22, 5, -33, 17, -33);
ctx.bezierCurveTo(37, -33, 46, 2, 0, 30);
ctx.fill(); ctx.restore();
}
function _foreground(ctx, W, H, scene, t, seed) {
const type = scene.type, base = ctx.globalAlpha;
ctx.save(); ctx.shadowBlur = 0;
if (type === 'sea') {
ctx.strokeStyle = 'rgba(224,242,254,.8)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
for (let i = 0; i < 14; i++) {
const x = _wrap(_rand(seed, i * 3) * (W + 90) + t * (16 + i * 2), W + 90) - 45;
const y = H * (0.7 + _rand(seed, i * 3 + 1) * 0.26);
ctx.globalAlpha = base * (0.3 + _rand(seed, i * 3 + 2) * 0.5);
ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 17, y - 7, x + 34, y); ctx.stroke();
}
ctx.globalAlpha = base;
const bx = W * 0.13 + Math.sin(t * 0.45) * 16, by = H * 0.8 + Math.sin(t * 1.9) * 4;
ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(bx, by - 62); ctx.lineTo(bx, by + 4); ctx.stroke();
ctx.fillStyle = '#f8fafc';
ctx.beginPath(); ctx.moveTo(bx + 4, by - 58); ctx.lineTo(bx + 4, by - 4); ctx.lineTo(bx + 40, by - 4); ctx.fill();
ctx.fillStyle = scene.color || '#fbbf24';
ctx.beginPath(); ctx.moveTo(bx - 4, by - 48); ctx.lineTo(bx - 4, by - 4); ctx.lineTo(bx - 31, by - 4); ctx.fill();
ctx.fillStyle = '#92400e';
ctx.beginPath(); ctx.moveTo(bx - 46, by); ctx.lineTo(bx + 46, by);
ctx.lineTo(bx + 32, by + 19); ctx.lineTo(bx - 32, by + 19); ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,.4)';
ctx.beginPath(); ctx.ellipse(bx, by + 26, 40, 4, 0, 0, 7); ctx.fill();
_particles(ctx, W, H, t, seed, 'sparkle', '#bae6fd');
} else if (type === 'city') {
ctx.fillStyle = 'rgba(5,8,20,.88)'; ctx.fillRect(0, H * 0.925, W, H * 0.075);
ctx.fillStyle = 'rgba(250,204,21,.85)';
const off = _wrap(t * 110, 72);
for (let x = -72 + off; x < W; x += 72) ctx.fillRect(x, H * 0.962, 36, 4);
for (let i = 0; i < 4; i++) { 
const x = W * (0.1 + i * 0.27), y = H * 0.925;
ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 52); ctx.stroke();
ctx.fillStyle = 'rgba(253,230,138,.2)';
ctx.beginPath(); ctx.arc(x, y - 56, 24, 0, 7); ctx.fill();
ctx.fillStyle = '#fde68a';
ctx.beginPath(); ctx.arc(x, y - 56, 6, 0, 7); ctx.fill();
}
for (let i = 0; i < 3; i++) { 
const dir = i % 2 ? -1 : 1;
const x = dir > 0 ? _wrap(_rand(seed, i * 7) * (W + 220) + t * 190, W + 220) - 110
: W + 110 - _wrap(_rand(seed, i * 7) * (W + 220) + t * 160, W + 220);
ctx.strokeStyle = dir > 0 ? 'rgba(254,249,195,.9)' : 'rgba(248,113,113,.9)';
ctx.lineWidth = 4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, H * (0.945 + i * 0.02)); ctx.lineTo(x + dir * 54, H * (0.945 + i * 0.02)); ctx.stroke();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
} else if (type === 'forest') {
_particles(ctx, W, H, t, seed, 'leaf', '#4ade80');
_particles(ctx, W, H, t + 40, seed + 9, 'firefly', '#fde68a');
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'space' || type === 'orb') {
for (const [fx, fy, col] of [[0.24, 0.3, 'rgba(99,102,241,.30)'], [0.78, 0.72, 'rgba(168,85,247,.26)']]) {
const g = ctx.createRadialGradient(W * fx, H * fy, 8, W * fx, H * fy, W * 0.34);
g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
const ph = (t % 7) / 7; 
if (ph < 0.16) {
const p = ph / 0.16, x = W * (0.18 + p * 0.55), y = H * (0.1 + p * 0.3);
ctx.strokeStyle = 'rgba(224,242,254,.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 92, y - 48); ctx.stroke();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#e9d5ff');
} else if (type === 'moon') {
_mist(ctx, W, H, t, seed, 0.82, 0.1);
_particles(ctx, W, H, t, seed, 'firefly', '#fde68a');
_grassForeground(ctx, W, H, t, seed, true, false);
} else if (type === 'sun' || type === 'sky' || type === 'farm' || type === 'school') {
_particles(ctx, W, H, t, seed, type === 'school' ? 'petal' : 'pollen',
type === 'school' ? '#f9a8d4' : '#fde68a');
if (type === 'farm') for (let i = 0; i < 3; i++) { 
const x = W * (0.2 + i * 0.28) + Math.sin(t * 0.8 + i * 2.4) * 46;
const y = H * (0.52 + i * 0.1) + Math.sin(t * 2.2 + i * 3) * 15;
const flap = 0.45 + Math.abs(Math.sin(t * 11 + i * 2)) * 0.55;
ctx.fillStyle = ['#f472b6', '#38bdf8', '#c084fc'][i];
ctx.beginPath(); ctx.ellipse(x - 9 * flap, y, 10 * flap, 6.5, -0.5, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 9 * flap, y, 10 * flap, 6.5, 0.5, 0, 7); ctx.fill();
ctx.fillStyle = '#1f2937'; ctx.fillRect(x - 1.6, y - 8, 3.2, 16);
}
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'mountain') {
_mist(ctx, W, H, t, seed, 0.42, 0.16);
_mist(ctx, W, H, t + 30, seed + 5, 0.68, 0.11);
_particles(ctx, W, H, t, seed, 'sparkle', '#e0f2fe');
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'heart') {
for (let i = 0; i < 10; i++) {
const x = _rand(seed, i * 3) * W + Math.sin(t * 1.1 + i * 2) * 16;
const y = H + 36 - _wrap(_rand(seed, i * 3 + 1) * (H + 90) + t * (22 + _rand(seed, i * 3 + 2) * 26), H + 90);
_miniHeart(ctx, x, y, 0.34 + _rand(seed, i * 5) * 0.5,
['#f472b6', '#fb7185', '#c084fc'][i % 3], 0.5 + _rand(seed, i * 7) * 0.45);
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fbcfe8');
} else if (type === 'desert') {
_particles(ctx, W, H, t, seed, 'dust', '#fcd9a0');
const x = _wrap(t * 58, W + 140) - 70; 
const y = H * 0.9 - Math.abs(Math.sin(t * 3.2)) * 15;
ctx.strokeStyle = 'rgba(146,64,14,.85)'; ctx.lineWidth = 2.6;
ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.stroke();
for (let i = 0; i < 5; i++) {
const a = t * 3.4 + i * Math.PI * 2 / 5;
ctx.beginPath();
ctx.moveTo(x + Math.cos(a) * 17, y + Math.sin(a) * 17);
ctx.quadraticCurveTo(x, y, x + Math.cos(a + 2.2) * 17, y + Math.sin(a + 2.2) * 17);
ctx.stroke();
}
} else if (type === 'river') {
_particles(ctx, W, H, t, seed, 'sparkle', '#bae6fd');
ctx.strokeStyle = '#1e8a4c'; ctx.lineWidth = 4; ctx.lineCap = 'round';
for (let i = 0; i < 12; i++) { 
const x = (i < 6 ? W * 0.03 + i * 13 : W * 0.97 - (i - 6) * 13);
const sway = Math.sin(t * 1.6 + i * 1.3) * 6, h = 52 + _rand(seed, i * 3) * 44;
ctx.beginPath(); ctx.moveTo(x, H);
ctx.quadraticCurveTo(x + sway * 0.4, H - h * 0.6, x + sway, H - h); ctx.stroke();
ctx.fillStyle = '#7c4a21';
ctx.beginPath(); ctx.ellipse(x + sway, H - h - 9, 4.4, 12, sway * 0.02, 0, 7); ctx.fill();
}
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'rain') {
ctx.strokeStyle = 'rgba(186,230,253,.75)'; ctx.lineWidth = 2.2;
for (let i = 0; i < 16; i++) { 
const p = (t * 1.35 + _rand(seed, i * 3)) % 1;
const x = _rand(seed, i * 3 + 1) * W, y = H * (0.9 + _rand(seed, i * 3 + 2) * 0.09);
ctx.globalAlpha = base * (1 - p) * 0.8;
ctx.beginPath(); ctx.ellipse(x, y, 6 + p * 30, (6 + p * 30) * 0.26, 0, 0, 7); ctx.stroke();
}
ctx.globalAlpha = base;
_mist(ctx, W, H, t, seed, 0.86, 0.09);
} else if (type === 'snow') {
_particles(ctx, W, H, t, seed, 'flake', '#ffffff'); 
_particles(ctx, W, H, t + 25, seed + 4, 'sparkle', '#ffffff');
} else if (type === 'mosque') {
for (let i = 0; i < 9; i++) { 
const x = W * (0.16 + i * 0.085);
const y = H * 0.6 + Math.sin(i / 8 * Math.PI) * H * 0.045 + Math.sin(t * 1.8 + i) * 3;
const flick = 0.75 + 0.25 * Math.sin(t * 5 + i * 2.7);
ctx.fillStyle = 'rgba(251,191,36,' + (0.16 * flick) + ')';
ctx.beginPath(); ctx.arc(x, y, 21, 0, 7); ctx.fill();
ctx.fillStyle = '#fbbf24';
ctx.beginPath(); ctx.arc(x, y, 5.4, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(253,230,138,.55)'; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 6); ctx.stroke();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
} else if (type === 'rocket') {
for (let i = 0; i < 26; i++) { 
const p = (t * (0.55 + _rand(seed, i * 3) * 0.6) + _rand(seed, i * 3 + 1)) % 1;
const x = W / 2 + (_rand(seed, i * 3 + 2) - 0.5) * W * (0.1 + p * 0.34);
const y = H * (0.96 - p * 0.42);
ctx.globalAlpha = base * (1 - p);
ctx.fillStyle = ['#fdba74', '#fde68a', '#ffffff'][i % 3];
ctx.beginPath(); ctx.arc(x, y, 2 + (1 - p) * 2.6, 0, 7); ctx.fill();
}
ctx.globalAlpha = base;
for (let i = 0; i < 6; i++) { 
const p = (t * 0.4 + i / 6) % 1, dir = i % 2 ? 1 : -1;
_cloud(ctx, W / 2 + dir * (50 + p * W * 0.3), H * (0.9 - p * 0.05),
0.7 + p * 1.5, '#cbd5e1', 0.34 * (1 - p));
}
_particles(ctx, W, H, t, seed, 'sparkle', '#e9d5ff');
} else {
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
}
ctx.restore(); ctx.globalAlpha = base;
}
function _clamp01(v) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }
function _ease(v) { v = _clamp01(v); return v * v * (3 - 2 * v); }
function _lerp(a, b, p) { return a + (b - a) * p; }
function _styleKind(scene) {
const s = String((scene && scene.style) || '').toLowerCase();
if (s === 'neon' || s.includes('نيون')) return 'neon';
if (s === 'anime' || s.includes('انمي') || s.includes('أنمي')) return 'anime';
if (s === 'watercolor' || s.includes('مائي')) return 'watercolor';
if (s === 'pixel' || s.includes('بكسل') || s.includes('بيكسل')) return 'pixel';
if (s === 'golden' || s.includes('ذهبي') || s.includes('دهبي')) return 'golden';
if (s === 'minimal' || s.includes('بسيط')) return 'minimal';
if (s === 'cartoon' || s.includes('كرتون')) return 'cartoon';
return 'natural';
}
function _characterKind(scene) {
const c = String((scene && scene.character) || '').trim().toLowerCase();
if (!c || c === 'none' || c === 'null') return null;
const aliases = {
boy: 'boy', 'ولد': 'boy', girl: 'girl', 'بنت': 'girl', child: 'child', 'طفل': 'child',
man: 'man', 'رجل': 'man', woman: 'woman', 'امرأة': 'woman', 'امراه': 'woman',
robot: 'robot', 'روبوت': 'robot', cat: 'cat', 'قط': 'cat', 'قطة': 'cat',
dog: 'dog', 'كلب': 'dog', person: 'person', character: 'person', 'شخصية': 'person',
horse: 'horse', 'حصان': 'horse', lion: 'lion', 'أسد': 'lion', 'اسد': 'lion',
bird: 'bird', 'عصفور': 'bird', dragon: 'dragon', 'تنين': 'dragon',
camel: 'camel', 'جمل': 'camel', elephant: 'elephant', 'فيل': 'elephant',
fish: 'fish', 'سمكة': 'fish', 'سمكه': 'fish', butterfly: 'butterfly', 'فراشة': 'butterfly',
};
return aliases[c] || 'person';
}
function _applyCamera(ctx, W, H, scene, sp) {
const cam = String(scene.camera || '').toLowerCase().replace(/_/g, '-')
.replace('zoomin', 'zoom-in').replace('zoomout', 'zoom-out')
.replace('panleft', 'pan-left').replace('panright', 'pan-right');
const p = _ease(sp);
let scale = 1, tx = 0;
if (scene.shot === 'close-up') scale = 1.28;
else if (scene.shot === 'aerial') { scale = 1.08; tx = _lerp(W * 0.05, -W * 0.05, p); }
else if (scene.shot === 'wide-shot') scale = 0.96;
if (cam === 'zoom-in') scale = _lerp(1.03, 1.2, p);
else if (cam === 'zoom-out') scale = _lerp(1.2, 1.03, p);
else if (cam === 'pan-left') { scale = 1.13; tx = _lerp(W * 0.04, -W * 0.04, p); }
else if (cam === 'pan-right') { scale = 1.13; tx = _lerp(-W * 0.04, W * 0.04, p); }
ctx.translate(W / 2 + tx, H / 2);
ctx.scale(scale, scale);
ctx.translate(-W / 2, -H / 2);
}
function _subtitleLayout(subtitle) {
const words = String(subtitle || '').split(/\s+/).filter(Boolean);
const lines = [];
let line = [], len = 0;
words.forEach((word, index) => {
if (line.length && len + 1 + word.length > 46) { lines.push(line); line = []; len = 0; }
len += (line.length ? 1 : 0) + word.length;
line.push({ word, index });
});
if (line.length) lines.push(line);
return { words, lines };
}
function _styleWash(ctx, W, H, scene, style, t) {
if (style === 'natural') return;
const base = ctx.globalAlpha;
ctx.save();
if (style === 'neon') {
ctx.fillStyle = 'rgba(2,0,26,.3)'; ctx.fillRect(0, 0, W, H);
const cols = ['#22d3ee', '#e879f9', '#818cf8'];
ctx.lineCap = 'round';
for (let i = 0; i < 3; i++) { 
const y = H * (0.7 + i * 0.09);
ctx.globalAlpha = base * (0.4 + 0.25 * Math.abs(Math.sin(t * 2 + i * 1.4)));
ctx.strokeStyle = cols[i]; ctx.lineWidth = 2.4;
ctx.shadowBlur = 14; ctx.shadowColor = cols[i];
ctx.beginPath(); ctx.moveTo(W * 0.04, y); ctx.lineTo(W * 0.96, y); ctx.stroke();
}
ctx.shadowBlur = 10;
for (let i = 0; i < 7; i++) { 
ctx.globalAlpha = base * 0.3;
ctx.strokeStyle = cols[i % 3]; ctx.shadowColor = cols[i % 3]; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.moveTo(W / 2, H * 0.7);
ctx.lineTo(W * (0.02 + i * 0.16), H); ctx.stroke();
}
} else if (style === 'anime') {
ctx.fillStyle = 'rgba(125,211,252,.12)'; ctx.fillRect(0, 0, W, H);
ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
for (let i = 0; i < 16; i++) { const x = (i * 97 + t * 130) % (W + 160) - 80;
ctx.beginPath(); ctx.moveTo(x, (i * 53) % H); ctx.lineTo(x - 70, (i * 53) % H + 46); ctx.stroke(); }
} else if (style === 'watercolor') {
const cols = ['rgba(56,189,248,.16)','rgba(244,114,182,.14)','rgba(250,204,21,.13)','rgba(74,222,128,.13)'];
for (let i = 0; i < 12; i++) { ctx.fillStyle = cols[i % 4];
ctx.beginPath(); ctx.ellipse((i * 173) % W, (i * 89) % H, 90 + (i % 3) * 36, 42 + (i % 4) * 12, i, 0, 7); ctx.fill(); }
ctx.fillStyle = 'rgba(255,247,237,.10)'; ctx.fillRect(0, 0, W, H);
} else if (style === 'pixel') {
const cols = ['#38bdf8','#f472b6','#facc15','#22c55e','#ffffff'];
for (let i = 0; i < 90; i++) { ctx.globalAlpha = base * (0.10 + (i % 5) * 0.05); ctx.fillStyle = cols[i % 5];
ctx.fillRect(((i * 137) % Math.max(1, W - 16)), ((i * 83) % Math.max(1, H - 16)), 16, 16); }
} else if (style === 'golden') {
ctx.fillStyle = 'rgba(245,158,11,.16)'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#fde68a';
for (let i = 0; i < 34; i++) { ctx.globalAlpha = base * (0.35 + 0.6 * Math.abs(Math.sin(t * 2 + i)));
ctx.beginPath(); ctx.arc((i * 113) % W, (i * 67) % H, 2.4, 0, 7); ctx.fill(); }
} else if (style === 'minimal') {
ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(0, 0, W, H);
ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.36, 0, 7); ctx.stroke();
} else { 
ctx.fillStyle = 'rgba(255,140,0,.1)'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = 'rgba(0,170,255,.07)'; ctx.fillRect(0, 0, W, H * 0.55);
ctx.fillStyle = 'rgba(255,255,255,.5)';
for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
ctx.globalAlpha = base * (0.35 - r * 0.07);
ctx.beginPath(); ctx.arc(26 + c * 22 + (r % 2) * 11, 26 + r * 22, 4.6 - r * 0.7, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(W - 26 - c * 22 - (r % 2) * 11, 26 + r * 22, 4.6 - r * 0.7, 0, 7); ctx.fill();
}
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _styleFrame(ctx, W, H, style, t) {
if (style === 'natural') return;
const base = ctx.globalAlpha;
ctx.save();
if (style === 'neon') {
const g = ctx.createLinearGradient(0, 0, W, H);
g.addColorStop(0, '#22d3ee'); g.addColorStop(0.5, '#818cf8'); g.addColorStop(1, '#e879f9');
ctx.strokeStyle = g; ctx.lineWidth = 3;
ctx.shadowBlur = 16 + Math.sin(t * 3) * 5; ctx.shadowColor = '#22d3ee';
ctx.beginPath(); ctx.rect(10, 10, W - 20, H - 20); ctx.stroke();
ctx.globalAlpha = base * 0.65; ctx.lineWidth = 1.4; ctx.shadowColor = '#e879f9';
ctx.beginPath(); ctx.rect(18, 18, W - 36, H - 36); ctx.stroke();
} else if (style === 'golden') {
ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 5; ctx.shadowBlur = 14; ctx.shadowColor = '#f59e0b';
ctx.beginPath(); ctx.rect(10, 10, W - 20, H - 20); ctx.stroke();
ctx.strokeStyle = 'rgba(255,247,204,.85)'; ctx.lineWidth = 2;
ctx.beginPath(); ctx.rect(19, 19, W - 38, H - 38); ctx.stroke();
} else if (style === 'anime' || style === 'watercolor' || style === 'pixel' || style === 'minimal') {
ctx.strokeStyle = style === 'anime' ? '#f9a8d4' : style === 'pixel' ? '#22c55e' : 'rgba(255,255,255,.75)';
ctx.lineWidth = style === 'pixel' ? 8 : 3;
ctx.beginPath(); ctx.rect(8, 8, W - 16, H - 16); ctx.stroke();
} else { 
ctx.strokeStyle = '#111827'; ctx.lineWidth = 10;
ctx.beginPath(); ctx.rect(5, 5, W - 10, H - 10); ctx.stroke();
ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.rect(14, 14, W - 28, H - 28); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _drawCharacter(ctx, W, H, scene, t, sp, groundY, style) {
const kind = _characterKind(scene);
if (!kind) return;
const base = ctx.globalAlpha, k = H / 480;
const x = _lerp(W * 0.15, W * 0.85, _ease(sp));
const walk = Math.sin(t * 9);
const animal = ['cat', 'dog', 'horse', 'lion', 'camel', 'elephant'].includes(kind);
const flying = kind === 'bird' || kind === 'dragon' || kind === 'butterfly' || kind === 'fish';
const hop = Math.abs(Math.sin(t * 4.5)) * (animal ? 11 : 6) * k;
const outline = style === 'cartoon' ? '#111827' : style === 'neon' ? '#67e8f9' : null;
ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
if (style === 'neon') { ctx.shadowBlur = 15; ctx.shadowColor = '#22d3ee'; }
const fillStroke = color => {
ctx.fillStyle = color; ctx.fill();
if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = 3 * k; ctx.stroke(); }
};
const limb = (x1, y1, x2, y2, color, w) => {
if (outline) {
ctx.strokeStyle = outline; ctx.lineWidth = (w + 3.4) * k;
ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
ctx.strokeStyle = color; ctx.lineWidth = w * k;
ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
};
ctx.globalAlpha = base * 0.35; ctx.fillStyle = '#000'; ctx.shadowBlur = 0;
ctx.beginPath();
ctx.ellipse(x, groundY + 5 * k, (animal ? 40 : flying ? 30 : 25) * k * (1 - Math.min(0.35, hop / (34 * k))), 6 * k, 0, 0, 7);
ctx.fill(); ctx.globalAlpha = base;
if (style === 'neon') { ctx.shadowBlur = 15; ctx.shadowColor = '#22d3ee'; }
if (animal) {
const u = k, bodyY = groundY - hop - 32 * u;
const fur = kind === 'cat' ? '#f59e0b' : '#b45309';
const wag = Math.sin(t * 7) * 9 * u;
limb(x - 30 * u, bodyY - 4 * u, x - 52 * u, bodyY - 26 * u + wag, fur, 7); 
for (const [lx, ph] of [[-22, 0], [-12, Math.PI], [16, Math.PI], [26, 0]])
limb(x + lx * u, bodyY + 10 * u, x + lx * u + Math.sin(t * 9 + ph) * 11 * u, groundY - hop, fur, 7);
ctx.beginPath(); ctx.ellipse(x, bodyY, 34 * u, 18 * u, 0, 0, 7); fillStroke(fur);
if (kind === 'dog') { 
ctx.beginPath(); ctx.ellipse(x - 8 * u, bodyY - 4 * u, 13 * u, 9 * u, 0.4, 0, 7);
ctx.fillStyle = '#92400e'; ctx.fill();
} else { 
ctx.strokeStyle = 'rgba(146,64,14,.7)'; ctx.lineWidth = 3.4 * u;
for (const sx of [-16, -4, 8]) {
ctx.beginPath(); ctx.moveTo(x + sx * u, bodyY - 15 * u);
ctx.lineTo(x + (sx + 3) * u, bodyY + 2 * u); ctx.stroke();
}
}
const hx = x + 40 * u, hy = bodyY - 16 * u;
if (kind === 'cat') for (const ex of [-11, 9]) { 
ctx.beginPath(); ctx.moveTo(hx + ex * u - 6 * u, hy - 10 * u);
ctx.lineTo(hx + ex * u, hy - 26 * u); ctx.lineTo(hx + ex * u + 7 * u, hy - 9 * u);
ctx.closePath(); fillStroke(fur);
} else { 
ctx.beginPath(); ctx.ellipse(hx - 12 * u, hy - 2 * u, 7 * u, 15 * u, 0.35, 0, 7);
fillStroke('#92400e');
}
ctx.beginPath(); ctx.arc(hx, hy, 17 * u, 0, 7); fillStroke(fur);
ctx.beginPath(); ctx.ellipse(hx + 14 * u, hy + 6 * u, 10 * u, 7 * u, 0, 0, 7);
fillStroke(kind === 'cat' ? '#fde68a' : '#d6a05a');
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 6 * u, hy - 4 * u, 2.6 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(hx + 22 * u, hy + 3 * u, 3 * u, 0, 7); ctx.fill();
ctx.strokeStyle = scene.color || '#ef4444'; ctx.lineWidth = 5 * u; 
ctx.beginPath(); ctx.arc(hx - 8 * u, hy + 8 * u, 12 * u, 0.4, 2.4); ctx.stroke();
} else if (['horse', 'lion', 'camel', 'elephant'].includes(kind)) {
const u = k * (kind === 'elephant' ? 1.12 : 1);
const gallop = kind === 'horse' ? Math.abs(Math.sin(t * 7)) * 10 * u : hop * 0.4;
const bodyY = groundY - gallop - 52 * u;
const coat = { horse: '#8a5a33', lion: '#d99a3d', camel: '#c99a5b', elephant: '#94a3b8' }[kind];
const dark = { horse: '#5b3413', lion: '#92400e', camel: '#8a5a33', elephant: '#64748b' }[kind];
const speed = kind === 'horse' ? 11 : 7;
limb(x - 44 * u, bodyY - 6 * u, x - 66 * u, bodyY - 34 * u + Math.sin(t * 6) * 8 * u, dark, 8); 
for (const [lx, ph] of [[-34, 0], [-20, Math.PI], [26, Math.PI], [40, 0]])
limb(x + lx * u, bodyY + 16 * u, x + lx * u + Math.sin(t * speed + ph) * (kind === 'horse' ? 20 : 11) * u, groundY - gallop, dark, kind === 'elephant' ? 13 : 9);
ctx.beginPath(); ctx.ellipse(x, bodyY, 52 * u, 27 * u, 0, 0, 7); fillStroke(coat);
if (kind === 'camel') for (const hx of [-20, 14]) { 
ctx.beginPath(); ctx.ellipse(x + hx * u, bodyY - 30 * u, 17 * u, 15 * u, 0, Math.PI, 0); fillStroke(coat);
}
if (kind === 'horse') { 
ctx.beginPath(); ctx.roundRect(x - 18 * u, bodyY - 34 * u, 36 * u, 18 * u, 7 * u);
fillStroke(scene.color || '#6366f1');
}
const hx = x + 58 * u, hy = bodyY - (kind === 'lion' ? 22 : 38) * u;
if (kind === 'lion') { 
for (let i = 0; i < 12; i++) {
const a = i * Math.PI / 6;
ctx.beginPath();
ctx.moveTo(hx + Math.cos(a) * 24 * u, hy + Math.sin(a) * 24 * u);
ctx.lineTo(hx + Math.cos(a + 0.26) * 40 * u, hy + Math.sin(a + 0.26) * 40 * u);
ctx.lineTo(hx + Math.cos(a + 0.52) * 24 * u, hy + Math.sin(a + 0.52) * 24 * u);
ctx.closePath(); fillStroke(dark);
}
}
if (kind === 'horse' || kind === 'camel') { 
limb(x + 38 * u, bodyY - 14 * u, hx - 6 * u, hy + 8 * u, coat, 20);
limb(x + 30 * u, bodyY - 22 * u, hx - 14 * u, hy - 2 * u, dark, 8);
}
ctx.beginPath(); ctx.ellipse(hx, hy, (kind === 'elephant' ? 30 : 24) * u, (kind === 'elephant' ? 28 : 18) * u, kind === 'horse' || kind === 'camel' ? 0.4 : 0, 0, 7);
fillStroke(coat);
if (kind === 'elephant') { 
ctx.beginPath(); ctx.ellipse(hx - 16 * u, hy, 17 * u, 24 * u, 0.15, 0, 7); fillStroke(dark);
const sway = Math.sin(t * 3.2) * 9 * u;
limb(hx + 24 * u, hy + 4 * u, hx + 40 * u + sway, hy + 42 * u, coat, 13);
limb(hx + 40 * u + sway, hy + 42 * u, hx + 34 * u + sway, hy + 62 * u, coat, 10);
ctx.beginPath(); ctx.moveTo(hx + 16 * u, hy + 16 * u);
ctx.quadraticCurveTo(hx + 36 * u, hy + 26 * u, hx + 40 * u, hy + 14 * u);
ctx.lineTo(hx + 24 * u, hy + 10 * u); ctx.closePath(); fillStroke('#fff7ed');
}
if (kind === 'horse' || kind === 'camel') { 
ctx.beginPath(); ctx.moveTo(hx - 8 * u, hy - 16 * u); ctx.lineTo(hx - 2 * u, hy - 32 * u);
ctx.lineTo(hx + 6 * u, hy - 15 * u); ctx.closePath(); fillStroke(coat);
ctx.beginPath(); ctx.ellipse(hx + 20 * u, hy + 10 * u, 13 * u, 8 * u, 0.4, 0, 7); fillStroke(dark);
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 8 * u, hy - 6 * u, 3 * u, 0, 7); ctx.fill();
} else if (flying) {
const u = k;
const bob = Math.sin(t * (kind === 'butterfly' ? 6 : 3.4)) * 10 * u;
const cy = groundY - (kind === 'fish' ? 90 : 150) * u + bob;
const flap = Math.sin(t * (kind === 'butterfly' ? 16 : kind === 'bird' ? 13 : 7));
if (kind === 'fish') {
const wag = Math.sin(t * 8) * 12 * u;
ctx.beginPath(); ctx.moveTo(x - 40 * u, cy); ctx.lineTo(x - 74 * u, cy - 26 * u + wag);
ctx.lineTo(x - 66 * u, cy); ctx.lineTo(x - 74 * u, cy + 26 * u + wag); ctx.closePath();
fillStroke('#ea580c');
ctx.beginPath(); ctx.ellipse(x, cy, 50 * u, 28 * u, 0, 0, 7); fillStroke('#fb923c');
ctx.beginPath(); ctx.ellipse(x + 12 * u, cy + 8 * u, 30 * u, 15 * u, 0, 0, 7);
ctx.fillStyle = '#fed7aa'; ctx.fill();
for (const sx of [-22, -2, 18]) {
ctx.strokeStyle = 'rgba(154,52,18,.65)'; ctx.lineWidth = 5 * u;
ctx.beginPath(); ctx.moveTo(x + sx * u, cy - 24 * u);
ctx.quadraticCurveTo(x + (sx + 10) * u, cy, x + sx * u, cy + 24 * u); ctx.stroke();
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(x + 30 * u, cy - 8 * u, 4 * u, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(186,230,253,.9)'; ctx.lineWidth = 2.6 * u;
for (const [bx, by, br] of [[62, -26, 6], [76, -48, 8], [66, -72, 5]]) {
ctx.beginPath(); ctx.arc(x + bx * u, cy + by * u, br * u, 0, 7); ctx.stroke();
}
} else if (kind === 'butterfly') {
const wing = scene.color || '#ec4899', spread = 0.45 + Math.abs(flap) * 0.75;
for (const dir of [-1, 1]) {
ctx.beginPath(); ctx.ellipse(x + dir * 34 * u * spread, cy - 14 * u, 36 * u * spread, 22 * u, dir * -0.5, 0, 7);
fillStroke(wing);
ctx.beginPath(); ctx.ellipse(x + dir * 28 * u * spread, cy + 16 * u, 28 * u * spread, 17 * u, dir * 0.5, 0, 7);
fillStroke('#a855f7');
ctx.beginPath(); ctx.arc(x + dir * 38 * u * spread, cy - 16 * u, 6 * u, 0, 7);
ctx.fillStyle = '#fff'; ctx.fill();
}
ctx.beginPath(); ctx.ellipse(x, cy, 7 * u, 30 * u, 0, 0, 7); fillStroke('#1f2937');
limb(x - 3 * u, cy - 30 * u, x - 20 * u, cy - 48 * u, '#1f2937', 3);
limb(x + 3 * u, cy - 30 * u, x + 20 * u, cy - 48 * u, '#1f2937', 3);
} else {
const dragon = kind === 'dragon';
const body = dragon ? '#16a34a' : '#38bdf8', dark = dragon ? '#14532d' : '#0369a1';
const wingY = cy - 18 * u - flap * (dragon ? 26 : 18) * u;
ctx.beginPath(); 
ctx.moveTo(x - 6 * u, cy - 8 * u);
ctx.quadraticCurveTo(x - 52 * u, wingY - 34 * u, x - 96 * u, wingY - 8 * u);
ctx.quadraticCurveTo(x - 52 * u, cy - 2 * u, x - 6 * u, cy + 8 * u);
ctx.closePath(); fillStroke(dark);
limb(x - 38 * u, cy + 4 * u, x - 82 * u, cy + (dragon ? 16 : 4) * u + Math.sin(t * 5) * 6 * u, dark, dragon ? 11 : 7); 
ctx.beginPath(); ctx.ellipse(x, cy, (dragon ? 54 : 40) * u, (dragon ? 25 : 21) * u, -0.12, 0, 7);
fillStroke(body);
ctx.beginPath(); 
ctx.moveTo(x + 2 * u, cy - 10 * u);
ctx.quadraticCurveTo(x - 34 * u, wingY - 44 * u, x - 78 * u, wingY - 20 * u);
ctx.quadraticCurveTo(x - 34 * u, cy - 4 * u, x + 6 * u, cy + 6 * u);
ctx.closePath(); fillStroke(dragon ? '#22c55e' : '#7dd3fc');
const hx = x + (dragon ? 58 : 42) * u, hy = cy - (dragon ? 22 : 18) * u;
ctx.beginPath(); ctx.arc(hx, hy, (dragon ? 21 : 17) * u, 0, 7); fillStroke(body);
if (dragon) {
for (const dx of [-8, 8]) {
ctx.beginPath(); ctx.moveTo(hx + dx * u, hy - 16 * u);
ctx.lineTo(hx + (dx - 4) * u, hy - 34 * u); ctx.lineTo(hx + (dx + 8) * u, hy - 14 * u);
ctx.closePath(); fillStroke('#fde68a');
}
const fire = 0.7 + Math.abs(Math.sin(t * 6)) * 0.6; 
ctx.beginPath(); ctx.moveTo(hx + 18 * u, hy + 4 * u);
ctx.quadraticCurveTo(hx + 52 * u * fire, hy, hx + 62 * u * fire, hy + 12 * u);
ctx.quadraticCurveTo(hx + 40 * u, hy + 14 * u, hx + 18 * u, hy + 12 * u);
ctx.closePath(); fillStroke('#f97316');
} else {
ctx.beginPath(); ctx.moveTo(hx + 14 * u, hy - 3 * u); ctx.lineTo(hx + 36 * u, hy + 3 * u);
ctx.lineTo(hx + 14 * u, hy + 9 * u); ctx.closePath(); fillStroke('#f59e0b');
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 6 * u, hy - 4 * u, 3 * u, 0, 7); ctx.fill();
}
} else if (kind === 'robot') {
const u = k, feetY = groundY - hop;
const metal = '#cbd5e1', dark = '#475569', accent = scene.color || '#38bdf8';
limb(x - 10 * u, feetY - 30 * u, x - 10 * u + walk * 13 * u, feetY, dark, 9);
limb(x + 10 * u, feetY - 30 * u, x + 10 * u - walk * 13 * u, feetY, dark, 9);
limb(x - 24 * u, feetY - 66 * u, x - 34 * u - walk * 9 * u, feetY - 38 * u, metal, 9);
limb(x + 24 * u, feetY - 66 * u, x + 34 * u + walk * 9 * u, feetY - 38 * u, metal, 9);
ctx.beginPath(); ctx.roundRect(x - 25 * u, feetY - 76 * u, 50 * u, 50 * u, 12 * u);
fillStroke(metal);
ctx.beginPath(); ctx.arc(x, feetY - 52 * u, 9 * u + Math.sin(t * 5) * 1.6 * u, 0, 7);
fillStroke(accent);
const hy = feetY - 76 * u;
ctx.beginPath(); ctx.roundRect(x - 24 * u, hy - 42 * u, 48 * u, 40 * u, 11 * u);
fillStroke('#e2e8f0');
limb(x, hy - 42 * u, x, hy - 58 * u, dark, 4); 
ctx.beginPath(); ctx.arc(x, hy - 62 * u, 5.5 * u, 0, 7);
fillStroke(Math.sin(t * 6) > 0 ? '#f87171' : '#7f1d1d');
ctx.fillStyle = '#0891b2';
ctx.beginPath(); ctx.arc(x - 10 * u, hy - 24 * u, 5 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(x + 10 * u, hy - 24 * u, 5 * u, 0, 7); ctx.fill();
ctx.strokeStyle = dark; ctx.lineWidth = 3 * u;
ctx.beginPath(); ctx.moveTo(x - 9 * u, hy - 11 * u); ctx.lineTo(x + 9 * u, hy - 11 * u); ctx.stroke();
} else {
const scaleF = kind === 'child' ? 0.68 : kind === 'boy' || kind === 'girl' ? 0.84 : 1;
const u = k * scaleF, feetY = groundY - hop;
const hipY = feetY - 36 * u, shoulderY = hipY - 38 * u;
const headR = 16 * u, headCY = shoulderY - headR - 5 * u;
const skin = '#f2c49b', hair = kind === 'woman' || kind === 'girl' ? '#5b3413' : '#2f2118';
const shirt = { boy: '#2563eb', girl: '#ec4899', child: '#f59e0b', man: '#0f766e', woman: '#9333ea', person: scene.color || '#6366f1' }[kind];
const pants = '#334155', dress = kind === 'girl' || kind === 'woman';
limb(x, hipY, x + walk * 16 * u, feetY, dress ? skin : pants, 10);
limb(x, hipY, x - walk * 16 * u, feetY, dress ? skin : pants, 10);
ctx.fillStyle = '#111827'; 
ctx.beginPath(); ctx.ellipse(x + walk * 16 * u + 4 * u, feetY - 2 * u, 8 * u, 4 * u, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x - walk * 16 * u + 4 * u, feetY - 2 * u, 8 * u, 4 * u, 0, 0, 7); ctx.fill();
limb(x - 13 * u, shoulderY + 7 * u, x - 20 * u - walk * 10 * u, hipY - 2 * u, shirt, 9);
limb(x + 13 * u, shoulderY + 7 * u, x + 20 * u + walk * 10 * u, hipY - 2 * u, shirt, 9);
if (dress) {
ctx.beginPath(); ctx.moveTo(x - 14 * u, shoulderY);
ctx.lineTo(x + 14 * u, shoulderY); ctx.lineTo(x + 26 * u, hipY + 16 * u);
ctx.lineTo(x - 26 * u, hipY + 16 * u); ctx.closePath(); fillStroke(shirt);
} else {
ctx.beginPath(); ctx.roundRect(x - 15 * u, shoulderY, 30 * u, 42 * u, 11 * u);
fillStroke(shirt);
}
if (dress) { 
ctx.beginPath(); ctx.roundRect(x - headR - 4 * u, headCY - headR, (headR + 4 * u) * 2, 48 * u, 13 * u);
fillStroke(hair);
if (kind === 'girl') { ctx.beginPath(); ctx.arc(x, headCY - headR - 5 * u, 8 * u, 0, 7); fillStroke(hair); }
}
ctx.beginPath(); ctx.arc(x, headCY, headR, 0, 7); fillStroke(skin);
if (!dress) { 
ctx.beginPath(); ctx.arc(x, headCY - 2 * u, headR, Math.PI * 1.02, Math.PI * 1.98);
ctx.closePath(); fillStroke(hair);
}
if (kind === 'boy') { 
ctx.beginPath(); ctx.arc(x, headCY - 3 * u, headR + 1 * u, Math.PI, 0); ctx.closePath();
fillStroke('#ef4444');
ctx.beginPath(); ctx.ellipse(x + headR + 5 * u, headCY - 4 * u, 11 * u, 4 * u, 0, 0, 7);
fillStroke('#ef4444');
}
if (kind === 'man') { 
ctx.globalAlpha = base * 0.85;
ctx.beginPath(); ctx.ellipse(x + 3 * u, headCY + 10 * u, 11 * u, 8 * u, 0, 0, 7);
ctx.fillStyle = hair; ctx.fill(); ctx.globalAlpha = base;
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(x + 5 * u, headCY, 2.2 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(x + 12 * u, headCY, 2.2 * u, 0, 7); ctx.fill();
ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2.4 * u;
ctx.beginPath(); ctx.arc(x + 8 * u, headCY + 5 * u, 6 * u, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _drawSubtitle(ctx, W, H, scene, layout, sp, style, boxH) {
const { words, lines } = layout;
if (!lines.length) return;
const base = ctx.globalAlpha;
const current = Math.min(words.length - 1, Math.floor(_clamp01(sp) * words.length));
const visible = Math.min(3, lines.length);
const curLine = lines.findIndex(l => l.some(w => w.index === current));
const startLine = curLine < 0 ? 0 : Math.max(0, Math.min(curLine - 1, lines.length - visible));
const shown = lines.slice(startLine, startLine + visible);
ctx.fillStyle = style === 'neon' ? 'rgba(4,0,32,.72)' : 'rgba(0,0,0,.55)';
ctx.beginPath(); ctx.roundRect(46, H - boxH - 22, W - 92, boxH, 14); ctx.fill();
if (style !== 'natural') {
ctx.strokeStyle = style === 'neon' ? '#22d3ee' : '#111827';
ctx.lineWidth = style === 'neon' ? 2 : 4;
if (style === 'neon') { ctx.shadowBlur = 12; ctx.shadowColor = '#22d3ee'; }
ctx.beginPath(); ctx.roundRect(46, H - boxH - 22, W - 92, boxH, 14); ctx.stroke();
ctx.shadowBlur = 0;
}
const measure = ctx.measureText
? w => ctx.measureText(w).width
: w => String(w).length * 14;
ctx.textAlign = 'center';
shown.forEach((line, li) => {
const y = H - boxH + 14 + (li + 1) * 36 - 22;
ctx.font = 'bold 27px system-ui,sans-serif'; 
const widths = line.map(({ word }) => measure(word));
const space = Math.max(6, measure(' '));
const total = widths.reduce((a, w) => a + w, 0) + space * (line.length - 1);
let right = W / 2 + total / 2; 
line.forEach((item, wi) => {
const w = widths[wi], cxw = right - w / 2;
if (item.index === current) {
ctx.globalAlpha = base;
ctx.fillStyle = style === 'neon' ? '#e879f9' : '#fde047';
if (style === 'neon') { ctx.shadowBlur = 14; ctx.shadowColor = '#e879f9'; }
ctx.beginPath(); ctx.roundRect(cxw - w / 2 - 7, y - 27, w + 14, 36, 10); ctx.fill();
ctx.shadowBlur = 0;
ctx.font = 'bold 27px system-ui,sans-serif';
ctx.fillStyle = style === 'neon' ? '#fff' : '#1f2937';
} else {
ctx.font = '25px system-ui,sans-serif';
ctx.globalAlpha = base * (item.index < current ? 0.95 : 0.38);
ctx.fillStyle = '#fff';
}
ctx.fillText(item.word, cxw, y);
right -= w + space;
});
});
ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function drawScene(ctx, W, H, scene, t, progress, fade, sceneProgress) {
scene = scene || {};
t = Number(t) || 0;
const sp = _clamp01(sceneProgress !== undefined ? sceneProgress
: scene.sceneProgress !== undefined ? scene.sceneProgress
: scene.progress !== undefined ? scene.progress : progress);
const fadeA = fade === undefined ? 1 : _clamp01(fade);
const style = _styleKind(scene);
const layout = _subtitleLayout(scene.subtitle);
const boxH = Math.min(3, layout.lines.length) * 36 + 18;
const groundY = layout.lines.length ? H - boxH - 30 : H * 0.9;
const palettes = {
sea: ['#0a1e46', '#1e5aa0'], sky: ['#183c8c', '#78b4f0'], city: ['#080a28', '#321e5a'],
forest: ['#0a3228', '#286e46'], space: ['#020210', '#180a3c'], moon: ['#04061a', '#1e1b4b'],
sun: ['#3c1e5a', '#f0823c'], mountain: ['#101e46', '#5a78b4'], heart: ['#1e0628', '#6e1446'],
orb: ['#04061a', '#1e1b4b'], desert: ['#7c2d12', '#f59e0b'], river: ['#0c4a6e', '#38bdf8'],
rain: ['#1e293b', '#475569'], snow: ['#334e7a', '#b8d4f0'], farm: ['#1d6fb8', '#aee2ff'],
school: ['#2563eb', '#93c5fd'], mosque: ['#1e1b4b', '#7c3a5a'], rocket: ['#020210', '#1e2a5a'],
volcano: ['#1c0a06', '#7c2d12'], underwater: ['#082f49', '#0369a1'], island: ['#0c4a6e', '#38bdf8'],
castle: ['#1e1b4b', '#5b3a6e'], train: ['#123524', '#3f7d5a'], autumn: ['#431407', '#b45309'],
pyramids: ['#7c2d12', '#f2c14e'], plane: ['#183c8c', '#78b4f0'], library: ['#241610', '#6b4423'],
market: ['#451a03', '#b45309'], garden: ['#052e16', '#16a34a'], laboratory: ['#0f172a', '#155e75'],
harbor: ['#082f49', '#0369a1'], workshop: ['#292524', '#92400e'], stadium: ['#052e16', '#15803d'],
};
const [top, bottom] = palettes[scene.type] || palettes.orb;
const seed = _sceneSeed(scene);
ctx.save();
_applyCamera(ctx, W, H, scene, sp);
const g = ctx.createLinearGradient(0, 0, 0, H);
g.addColorStop(0, top); g.addColorStop(0.58, bottom); g.addColorStop(1, _shade(bottom, -36));
ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
ctx.globalAlpha = fadeA;
const glowX = scene.type === 'sea' ? W * 0.8 : W / 2;
const glowY = ['sun', 'heart', 'space', 'orb', 'moon'].includes(scene.type) ? H * 0.46 : H * 0.24;
const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, W * 0.58);
glow.addColorStop(0, _rgba(scene.color || '#6366f1', 0.3));
glow.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
if (['space', 'moon', 'city', 'orb', 'heart', 'mosque', 'rocket'].includes(scene.type)) {
for (let i = 0; i < 90; i++) {
ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.6 * Math.abs(Math.sin(t * 1.6 + i))) + ')';
ctx.beginPath(); ctx.arc((i * 97) % W, (i * 57) % (H * 0.72), 1 + (i % 3) * 0.7, 0, 7); ctx.fill();
}
}
if (['sea', 'sky', 'city', 'forest', 'moon', 'sun', 'mountain', 'desert', 'river', 'snow', 'farm', 'school', 'mosque', 'island', 'castle', 'train', 'autumn', 'volcano', 'pyramids', 'plane', 'market', 'garden', 'harbor', 'stadium'].includes(scene.type))
_cloudLayer(ctx, W, H, t, seed, ['city', 'moon', 'mosque'].includes(scene.type));
if (['sea', 'sky', 'forest', 'sun', 'mountain', 'desert', 'river', 'farm', 'school', 'island', 'autumn', 'train', 'garden', 'harbor'].includes(scene.type))
_birds(ctx, W, H, t, seed, ['sky', 'farm', 'school', 'sun', 'desert'].includes(scene.type)
? 'rgba(30,41,59,.6)' : 'rgba(255,255,255,.72)');
const cx = W / 2, cy = H / 2 - 26, pulse = 1 + Math.sin(t * 2.4) * 0.05;
ctx.save(); ctx.shadowBlur = 42; ctx.shadowColor = scene.color || '#6366f1';
if (scene.type === 'sea') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.8, H * 0.24, 40, 0, 7); ctx.fill();
ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.66 + Math.sin(x / 46 + t * 2.2) * 10);
ctx.lineTo(W, H); ctx.fill();
} else if (scene.type === 'sky') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.2, 38, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,.92)';
for (let i = 0; i < 6; i++) {
const clx = ((i * 173 + t * (10 + i * 3)) % (W + 240)) - 120, cly = H * (0.12 + (i % 3) * 0.13);
ctx.beginPath(); ctx.ellipse(clx, cly, 72, 24, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx + 40, cly - 14, 48, 20, 0, 0, 7); ctx.fill();
}
ctx.shadowBlur = 0; ctx.fillStyle = '#22783c'; ctx.fillRect(0, H * 0.86, W, H * 0.14);
} else if (scene.type === 'city') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.16, 27, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
let x = -8, i = 0;
while (x < W) {
const w = 58 + ((i * 53) % 56), h = H * (0.34 + ((i * 37) % 42) / 100);
ctx.fillStyle = '#161c34'; ctx.fillRect(x, H - h, w, h);
for (let wy = 16; wy < h - 18; wy += 24) for (let wx = 9; wx < w - 14; wx += 19) {
if ((i + wy + wx) % 3) { ctx.fillStyle = 'rgba(253,224,130,.92)'; ctx.fillRect(x + wx, H - h + wy, 10, 13); }
}
x += w + 7; i++;
}
} else if (scene.type === 'forest') {
ctx.shadowBlur = 0; ctx.fillStyle = '#14532d'; ctx.fillRect(0, H * 0.84, W, H * 0.16);
for (let i = 0; i < 8; i++) {
const x = (i + 0.5) * W / 8, h = H * (0.36 + (i % 3) * 0.09), sway = Math.sin(t * 1.2 + i) * 3;
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 6, H * 0.84 - h * 0.5, 12, h * 0.52);
ctx.fillStyle = i % 2 ? '#22c55e' : '#16a34a';
ctx.beginPath(); ctx.arc(x + sway, H * 0.84 - h, 46 + (i % 3) * 10, 0, 7); ctx.fill();
}
} else if (scene.type === 'space') {
const og = ctx.createRadialGradient(cx - 28, cy - 28, 8, cx, cy, 92 * pulse);
og.addColorStop(0, '#bae6fd'); og.addColorStop(0.55, scene.color || '#6366f1'); og.addColorStop(1, '#4c1d95');
ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, 82 * pulse, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(196,181,253,.95)'; ctx.lineWidth = 6;
ctx.beginPath(); ctx.ellipse(cx, cy, 158, 40, -0.24 + Math.sin(t) * 0.04, 0, 7); ctx.stroke();
ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(W * 0.15, H * 0.24, 21, 0, 7); ctx.fill();
} else if (scene.type === 'moon') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx, cy, 68 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = top; ctx.beginPath(); ctx.arc(cx - 31, cy - 17, 57 * pulse, 0, 7); ctx.fill();
} else if (scene.type === 'sun') {
ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(cx, cy + 52 + Math.sin(t) * 7, 72 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
} else if (scene.type === 'mountain') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W * 0.36, H * 0.3); ctx.lineTo(W * 0.72, H); ctx.fill();
ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.moveTo(W * 0.36, H); ctx.lineTo(W * 0.72, H * 0.2); ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(W * 0.65, H * 0.33); ctx.lineTo(W * 0.72, H * 0.2); ctx.lineTo(W * 0.79, H * 0.33); ctx.fill();
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.15, H * 0.18, 33, 0, 7); ctx.fill();
} else if (scene.type === 'desert') {
ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.22, 46 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.3, H * 0.52, W * 0.55, H * 0.86, W, H * 0.62); ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.35, H * 0.72 + Math.sin(t * 0.8) * 4, W * 0.65, H * 0.98, W, H * 0.8);
ctx.lineTo(W, H); ctx.fill();
ctx.strokeStyle = 'rgba(180,83,9,.55)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(W * 0.08, H * 0.88);
ctx.bezierCurveTo(W * 0.4, H * 0.78, W * 0.7, H * 0.94, W * 0.95, H * 0.88); ctx.stroke();
const px = W * 0.14, py = H * 0.86;
ctx.fillStyle = '#15803d';
ctx.beginPath(); ctx.roundRect(px - 9, py - 92, 18, 92, 9); ctx.fill();
ctx.beginPath(); ctx.roundRect(px - 34, py - 66, 14, 34, 7); ctx.fill();
ctx.beginPath(); ctx.roundRect(px - 34, py - 40, 28, 13, 6); ctx.fill();
ctx.beginPath(); ctx.roundRect(px + 20, py - 78, 14, 38, 7); ctx.fill();
ctx.beginPath(); ctx.roundRect(px + 6, py - 52, 28, 13, 6); ctx.fill();
} else if (scene.type === 'river') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.16, 34, 0, 7); ctx.fill();
ctx.fillStyle = '#1e7a46'; ctx.fillRect(0, H * 0.42, W, H * 0.58);
ctx.strokeStyle = '#0ea5e9'; ctx.lineCap = 'round'; ctx.lineWidth = 118;
ctx.beginPath(); ctx.moveTo(cx + Math.sin(t * 0.7) * 14, H * 0.4);
ctx.bezierCurveTo(cx - W * 0.22, H * 0.58, cx + W * 0.2, H * 0.72, cx - W * 0.05, H + 30); ctx.stroke();
ctx.strokeStyle = 'rgba(186,230,253,.85)'; ctx.lineWidth = 7;
ctx.setLineDash([26, 34]); ctx.lineDashOffset = -t * 90;
for (const off of [-34, 0, 34]) {
ctx.beginPath(); ctx.moveTo(cx + off, H * 0.42);
ctx.bezierCurveTo(cx - W * 0.22 + off, H * 0.58, cx + W * 0.2 + off, H * 0.72, cx - W * 0.05 + off, H + 20); ctx.stroke();
}
ctx.setLineDash([]);
for (let i = 0; i < 6; i++) {
const x = (i % 3) * W * 0.13 + W * 0.07 + (i > 2 ? W * 0.62 : 0);
const base = H * (0.62 + (i % 3) * 0.13), sway = Math.sin(t * 1.3 + i) * 3;
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 5, base - 44, 10, 46);
ctx.fillStyle = i % 2 ? '#22c55e' : '#16a34a';
ctx.beginPath(); ctx.arc(x + sway, base - 72, 36 + (i % 3) * 7, 0, 7); ctx.fill();
}
} else if (scene.type === 'rain') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#334155'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
ctx.fillStyle = 'rgba(125,211,252,.5)';
for (let i = 0; i < 5; i++) {
ctx.beginPath(); ctx.ellipse(W * (0.14 + i * 0.19), H * 0.93, 52 + (i % 2) * 18, 8, 0, 0, 7); ctx.fill();
}
ctx.strokeStyle = 'rgba(186,230,253,.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
ctx.beginPath();
for (let i = 0; i < 110; i++) {
const rx = ((i * 61 + t * 130) % (W + 60)) - 30;
const ry = (i * 83 + t * 520) % H;
ctx.moveTo(rx, ry); ctx.lineTo(rx - 7, ry + 20);
}
ctx.stroke();
for (let i = 0; i < 5; i++) {
const clx = ((i * 211 + t * (14 + i * 4)) % (W + 280)) - 140, cly = H * (0.1 + (i % 2) * 0.1);
ctx.fillStyle = i % 2 ? '#475569' : '#64748b';
ctx.beginPath(); ctx.ellipse(clx, cly, 96, 30, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx + 52, cly - 18, 62, 26, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx - 56, cly - 12, 54, 22, 0, 0, 7); ctx.fill();
}
} else if (scene.type === 'snow') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.3, H * 0.76, W * 0.7, H * 0.9, W, H * 0.8); ctx.lineTo(W, H); ctx.fill();
for (let i = 0; i < 7; i++) {
const x = (i + 0.5) * W / 7, base = H * 0.86, h = H * (0.34 + (i % 3) * 0.08);
ctx.fillStyle = '#7c4a21'; ctx.fillRect(x - 5, base - 22, 10, 24);
for (let k = 0; k < 3; k++) {
const wdt = 58 - k * 14, yy = base - 16 - k * h * 0.27;
ctx.fillStyle = '#166534'; ctx.beginPath();
ctx.moveTo(x - wdt / 2, yy); ctx.lineTo(x, yy - h * 0.42); ctx.lineTo(x + wdt / 2, yy); ctx.fill();
ctx.fillStyle = 'rgba(248,250,252,.9)'; ctx.beginPath();
ctx.moveTo(x - wdt * 0.2, yy - h * 0.3); ctx.lineTo(x, yy - h * 0.42); ctx.lineTo(x + wdt * 0.2, yy - h * 0.3); ctx.fill();
}
}
ctx.fillStyle = 'rgba(255,255,255,.95)';
for (let i = 0; i < 130; i++) {
const fx = ((i * 53 + Math.sin(t * 1.4 + i) * 22) % W + W) % W;
const fy = (i * 71 + t * (46 + (i % 5) * 13)) % H;
ctx.beginPath(); ctx.arc(fx, fy, 1.8 + (i % 3), 0, 7); ctx.fill();
}
} else if (scene.type === 'farm') {
ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.14, H * 0.18, 40 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.56, W, H * 0.44);
ctx.strokeStyle = 'rgba(21,101,52,.65)'; ctx.lineWidth = 5;
for (let i = -6; i <= 6; i++) {
ctx.beginPath(); ctx.moveTo(cx + i * 26, H * 0.56); ctx.lineTo(cx + i * 118, H); ctx.stroke();
}
ctx.fillStyle = 'rgba(250,204,21,.85)';
for (let i = 0; i < 42; i++) {
const gx = (i * 97) % W, gy = H * 0.62 + ((i * 57) % (H * 0.3));
ctx.beginPath(); ctx.arc(gx + Math.sin(t * 2 + i) * 2, gy, 3.4, 0, 7); ctx.fill();
}
const bx = W * 0.68, by = H * 0.56;
ctx.fillStyle = '#b91c1c'; ctx.fillRect(bx, by - 108, 150, 108);
ctx.fillStyle = '#7f1d1d'; ctx.beginPath();
ctx.moveTo(bx - 14, by - 108); ctx.lineTo(bx + 75, by - 168); ctx.lineTo(bx + 164, by - 108); ctx.fill();
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx + 52, by - 66, 46, 66);
ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.moveTo(bx + 52, by - 66); ctx.lineTo(bx + 98, by); ctx.moveTo(bx + 98, by - 66); ctx.lineTo(bx + 52, by); ctx.stroke();
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx + 60, by - 138, 30, 28);
ctx.fillStyle = '#92400e';
ctx.fillRect(0, H * 0.72, W * 0.6, 7); ctx.fillRect(0, H * 0.79, W * 0.6, 7);
for (let x = 14; x < W * 0.6; x += 54) ctx.fillRect(x, H * 0.69, 9, H * 0.14);
} else if (scene.type === 'school') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.88, H * 0.15, 32, 0, 7); ctx.fill();
ctx.fillStyle = '#2f9e5f'; ctx.fillRect(0, H * 0.84, W, H * 0.16);
const bw = W * 0.52, bx = cx - bw / 2, by = H * 0.34, bh = H * 0.5;
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx, by, bw, bh);
ctx.fillStyle = '#b45309'; ctx.beginPath();
ctx.moveTo(bx - 26, by); ctx.lineTo(cx, by - H * 0.17); ctx.lineTo(bx + bw + 26, by); ctx.fill();
ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, by - H * 0.17); ctx.lineTo(cx, by - H * 0.3); ctx.stroke();
ctx.fillStyle = scene.color || '#6366f1'; ctx.beginPath();
ctx.moveTo(cx, by - H * 0.3);
ctx.quadraticCurveTo(cx + 30, by - H * 0.3 + Math.sin(t * 6) * 6, cx + 58, by - H * 0.27 + Math.sin(t * 6 + 1) * 7);
ctx.quadraticCurveTo(cx + 30, by - H * 0.245 + Math.sin(t * 6) * 5, cx, by - H * 0.235);
ctx.fill();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, by + 34, 21, 0, 7); ctx.fill();
ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(cx, by + 34); ctx.lineTo(cx, by + 20);
ctx.moveTo(cx, by + 34); ctx.lineTo(cx + 12, by + 40); ctx.stroke();
ctx.fillStyle = '#7dd3fc';
for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
if (r === 1 && c === 2) continue;
ctx.fillRect(bx + 34 + c * (bw - 68) / 4 - 19, by + 74 + r * 74, 38, 46);
}
ctx.fillStyle = '#92400e';
ctx.beginPath(); ctx.roundRect(cx - 27, by + bh - 92, 54, 92, [24, 24, 0, 0]); ctx.fill();
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + 15, by + bh - 44, 4.5, 0, 7); ctx.fill();
for (const x of [W * 0.13, W * 0.87]) {
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 6, H * 0.84 - 52, 12, 54);
ctx.fillStyle = '#16a34a'; ctx.beginPath();
ctx.arc(x + Math.sin(t * 1.2 + x) * 3, H * 0.84 - 88, 44, 0, 7); ctx.fill();
}
} else if (scene.type === 'mosque') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#14102e'; ctx.fillRect(0, H * 0.86, W, H * 0.14);
const baseY = H * 0.86, bw = W * 0.44, bx = cx - bw / 2;
for (const mx of [W * 0.19, W * 0.81]) {
ctx.fillStyle = '#e7d8b7'; ctx.fillRect(mx - 15, H * 0.34, 30, baseY - H * 0.34);
ctx.fillRect(mx - 24, H * 0.44, 48, 13);
ctx.fillStyle = '#0f766e'; ctx.beginPath();
ctx.moveTo(mx - 21, H * 0.34); ctx.lineTo(mx, H * 0.17); ctx.lineTo(mx + 21, H * 0.34); ctx.fill();
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(mx, H * 0.155, 5, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(253,224,130,.95)';
ctx.beginPath(); ctx.roundRect(mx - 7, H * 0.52, 14, 30, [7, 7, 0, 0]); ctx.fill();
}
ctx.fillStyle = '#efe0bd'; ctx.fillRect(bx, H * 0.58, bw, baseY - H * 0.58);
ctx.fillStyle = '#0f766e'; ctx.beginPath();
ctx.arc(cx, H * 0.58, W * 0.135, Math.PI, 0); ctx.fill();
ctx.fillRect(bx - 8, H * 0.58 - 6, bw + 16, 10);
ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, H * 0.58 - W * 0.135); ctx.lineTo(cx, H * 0.58 - W * 0.135 - 30); ctx.stroke();
const hy = H * 0.58 - W * 0.135 - 44;
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(cx, hy, 15, 0, 7); ctx.fill();
ctx.fillStyle = top; ctx.beginPath(); ctx.arc(cx - 7, hy - 4, 12.5, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(253,224,130,.95)';
for (let c = 0; c < 5; c++) {
if (c === 2) continue;
const wx = bx + 42 + c * (bw - 84) / 4;
ctx.beginPath(); ctx.roundRect(wx - 14, H * 0.66, 28, 52, [14, 14, 0, 0]); ctx.fill();
}
ctx.fillStyle = '#134e4a';
ctx.beginPath(); ctx.roundRect(cx - 25, baseY - 84, 50, 84, [25, 25, 0, 0]); ctx.fill();
} else if (scene.type === 'rocket') {
ctx.shadowBlur = 0;
const ph = (t % 6) / 6; 
const ry = H * 0.64 - ph * H * 0.34;
ctx.fillStyle = '#1e293b'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
ctx.fillStyle = '#475569'; ctx.fillRect(cx - 90, H * 0.855, 180, 14);
for (let i = 0; i < 9; i++) {
const sx = cx + (i - 4) * 34 + Math.sin(t * 2 + i) * 8;
const sr = 20 + ph * 46 + (i % 3) * 9;
ctx.fillStyle = 'rgba(203,213,225,' + (0.5 - ph * 0.28) + ')';
ctx.beginPath(); ctx.ellipse(sx, H * 0.87, sr, sr * 0.45, 0, 0, 7); ctx.fill();
}
const fl = 58 + Math.sin(t * 26) * 14 + ph * 30;
ctx.fillStyle = '#f97316'; ctx.beginPath();
ctx.moveTo(cx - 24, ry + 72); ctx.lineTo(cx, ry + 72 + fl); ctx.lineTo(cx + 24, ry + 72); ctx.fill();
ctx.fillStyle = '#fde047'; ctx.beginPath();
ctx.moveTo(cx - 13, ry + 72); ctx.lineTo(cx, ry + 72 + fl * 0.62); ctx.lineTo(cx + 13, ry + 72); ctx.fill();
ctx.fillStyle = '#dc2626';
ctx.beginPath(); ctx.moveTo(cx - 30, ry + 26); ctx.lineTo(cx - 62, ry + 78); ctx.lineTo(cx - 28, ry + 74); ctx.fill();
ctx.beginPath(); ctx.moveTo(cx + 30, ry + 26); ctx.lineTo(cx + 62, ry + 78); ctx.lineTo(cx + 28, ry + 74); ctx.fill();
ctx.fillStyle = '#f1f5f9'; ctx.beginPath();
ctx.moveTo(cx - 32, ry + 74);
ctx.bezierCurveTo(cx - 36, ry - 10, cx - 18, ry - 66, cx, ry - 96);
ctx.bezierCurveTo(cx + 18, ry - 66, cx + 36, ry - 10, cx + 32, ry + 74);
ctx.fill();
ctx.fillStyle = '#dc2626'; ctx.beginPath();
ctx.moveTo(cx - 19, ry - 58);
ctx.bezierCurveTo(cx - 12, ry - 80, cx, ry - 96, cx, ry - 96);
ctx.bezierCurveTo(cx, ry - 96, cx + 12, ry - 80, cx + 19, ry - 58);
ctx.quadraticCurveTo(cx, ry - 46, cx - 19, ry - 58); ctx.fill();
ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx, ry - 22, 15, 0, 7); ctx.fill();
ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4; ctx.stroke();
ctx.fillStyle = scene.color || '#6366f1'; ctx.fillRect(cx - 32, ry + 44, 64, 13);
} else if (scene.type === 'volcano') {
ctx.fillStyle = '#44403c'; ctx.beginPath();
ctx.moveTo(cx - 230, groundY); ctx.lineTo(cx - 52, cy - 88); ctx.lineTo(cx + 52, cy - 88); ctx.lineTo(cx + 230, groundY); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.ellipse(cx, cy - 88, 54, 13, 0, 0, 7); ctx.fill();
ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 9; ctx.lineCap = 'round';
for (let i = -1; i <= 1; i++) {
ctx.beginPath(); ctx.moveTo(cx + i * 26, cy - 84);
ctx.quadraticCurveTo(cx + i * 74 + Math.sin(t * 2 + i) * 8, cy + 30, cx + i * 128, groundY - 4); ctx.stroke();
}
ctx.fillStyle = 'rgba(214,211,209,.75)';
for (let i = 0; i < 7; i++) {
const sy = cy - 112 - ((t * 26 + i * 34) % 150), sx = cx + Math.sin(t + i * 1.7) * 22 + (cy - sy) * 0.22;
ctx.beginPath(); ctx.arc(sx, sy, 15 + i * 3.4, 0, 7); ctx.fill();
}
ctx.fillStyle = '#fbbf24';
for (let i = 0; i < 16; i++) {
const ey = cy - 92 - ((t * 90 + i * 47) % 190), ex = cx + Math.sin(i * 2.4 + t * 3) * (18 + (cy - ey) * 0.35);
ctx.beginPath(); ctx.arc(ex, ey, 2.6, 0, 7); ctx.fill();
}
} else if (scene.type === 'underwater') {
ctx.fillStyle = 'rgba(186,230,253,.16)';
for (let i = 0; i < 5; i++) {
ctx.beginPath(); ctx.moveTo(W * (0.12 + i * 0.19), 0); ctx.lineTo(W * (0.2 + i * 0.19), 0);
ctx.lineTo(W * (0.3 + i * 0.19), H); ctx.lineTo(W * (0.1 + i * 0.19), H); ctx.closePath(); ctx.fill();
}
ctx.fillStyle = '#0e7490'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 16) ctx.lineTo(x, groundY + 16 + Math.sin(x / 60) * 9);
ctx.lineTo(W, H); ctx.fill();
const fishCols = ['#f59e0b', '#ec4899', '#22d3ee', '#a3e635', '#f472b6', '#facc15'];
for (let i = 0; i < 9; i++) {
const dir = i % 2 ? -1 : 1;
const fx = dir > 0 ? ((i * 149 + t * (26 + i * 4)) % (W + 130)) - 65 : W + 65 - ((i * 173 + t * (22 + i * 4)) % (W + 130));
const fy = H * (0.24 + (i % 5) * 0.11) + Math.sin(t * 2 + i) * 9;
ctx.fillStyle = fishCols[i % fishCols.length];
ctx.beginPath(); ctx.ellipse(fx, fy, 21, 10, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.moveTo(fx - dir * 19, fy); ctx.lineTo(fx - dir * 34, fy - 10); ctx.lineTo(fx - dir * 34, fy + 10); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#082f49'; ctx.beginPath(); ctx.arc(fx + dir * 12, fy - 2, 2.4, 0, 7); ctx.fill();
}
ctx.strokeStyle = 'rgba(224,242,254,.85)'; ctx.lineWidth = 2;
for (let i = 0; i < 18; i++) {
const bx = (i * 83) % W, by = H - ((t * (24 + i * 3) + i * 61) % H);
ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i) * 6, by, 3 + (i % 4) * 1.7, 0, 7); ctx.stroke();
}
ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 7; ctx.lineCap = 'round';
for (let i = 0; i < 5; i++) {
const px = W * (0.08 + i * 0.21), py = groundY + 22;
ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 8, py - 34, px - 4, py - 58); ctx.stroke();
ctx.beginPath(); ctx.moveTo(px + 16, py); ctx.quadraticCurveTo(px + 24, py - 24, px + 34, py - 40); ctx.stroke();
}
} else if (scene.type === 'island') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.2, 38, 0, 7); ctx.fill();
ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.64 + Math.sin(x / 48 + t * 2) * 8);
ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#fcd34d'; ctx.beginPath(); ctx.ellipse(cx, H * 0.7, 215, 40, 0, 0, 7); ctx.fill();
ctx.strokeStyle = '#92400e'; ctx.lineWidth = 11; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx - 8, H * 0.68); ctx.quadraticCurveTo(cx + 16, H * 0.5, cx + 52, H * 0.36); ctx.stroke();
ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 8;
for (let i = 0; i < 7; i++) {
const a = -0.25 - i * 0.42 + Math.sin(t * 1.6 + i) * 0.05;
ctx.beginPath(); ctx.moveTo(cx + 52, H * 0.36);
ctx.quadraticCurveTo(cx + 52 + Math.cos(a) * 66, H * 0.36 + Math.sin(a) * 52 - 22,
cx + 52 + Math.cos(a) * 116, H * 0.36 + Math.sin(a) * 84 + 26); ctx.stroke();
}
ctx.fillStyle = '#78350f';
ctx.beginPath(); ctx.arc(cx + 40, H * 0.385, 9, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(cx + 63, H * 0.39, 9, 0, 7); ctx.fill();
} else if (scene.type === 'castle') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.16, 27, 0, 7); ctx.fill();
ctx.fillStyle = '#334155'; ctx.fillRect(0, groundY, W, H - groundY);
ctx.fillStyle = '#64748b';
ctx.fillRect(cx - 128, cy - 30, 256, groundY - cy + 30);
ctx.fillRect(cx - 178, cy - 96, 74, groundY - cy + 96);
ctx.fillRect(cx + 104, cy - 96, 74, groundY - cy + 96);
ctx.fillRect(cx - 40, cy - 138, 80, 112);
ctx.fillStyle = '#475569';
for (let i = 0; i < 6; i++) ctx.fillRect(cx - 128 + i * 46, cy - 48, 24, 20);
ctx.fillStyle = '#7c3aed';
[[cx - 141, cy - 96], [cx + 141, cy - 96], [cx, cy - 138]].forEach(function (p) {
ctx.beginPath(); ctx.moveTo(p[0] - 48, p[1]); ctx.lineTo(p[0], p[1] - 74); ctx.lineTo(p[0] + 48, p[1]); ctx.closePath(); ctx.fill();
});
ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(cx, cy - 212); ctx.lineTo(cx, cy - 178); ctx.stroke();
ctx.fillStyle = '#ef4444';
ctx.beginPath(); ctx.moveTo(cx, cy - 212);
ctx.quadraticCurveTo(cx + 26, cy - 206 + Math.sin(t * 5) * 4, cx + 48, cy - 198);
ctx.quadraticCurveTo(cx + 24, cy - 192, cx, cy - 186); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#1e293b';
ctx.beginPath(); ctx.moveTo(cx - 30, groundY); ctx.lineTo(cx - 30, cy + 52);
ctx.quadraticCurveTo(cx, cy + 12, cx + 30, cy + 52); ctx.lineTo(cx + 30, groundY); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#fde68a';
[[cx - 141, cy - 40], [cx + 141, cy - 40], [cx, cy - 92], [cx - 78, cy + 26], [cx + 78, cy + 26]].forEach(function (p) {
ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill();
});
} else if (scene.type === 'train') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 34, 0, 7); ctx.fill();
ctx.fillStyle = '#166534'; ctx.beginPath(); ctx.moveTo(0, H * 0.66);
for (let x = 0; x <= W; x += 22) ctx.lineTo(x, H * 0.66 - Math.abs(Math.sin(x / 130 + t * 0.7)) * 42);
ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
const ty = groundY - 74, tx = cx - 250 + Math.sin(t * 0.9) * 14;
ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.roundRect(tx, ty, 430, 66, 12); ctx.fill();
ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.roundRect(tx + 352, ty - 34, 92, 100, 10); ctx.fill();
ctx.fillStyle = '#bae6fd';
for (let i = 0; i < 7; i++) ctx.fillRect(tx + 22 + i * 48, ty + 14, 32, 26);
ctx.fillRect(tx + 368, ty - 20, 56, 30);
ctx.fillStyle = '#facc15'; ctx.fillRect(tx, ty + 50, 430, 8);
ctx.fillStyle = 'rgba(226,232,240,.8)';
for (let i = 0; i < 6; i++) {
const sy = ty - 58 - ((t * 34 + i * 26) % 110), sx = tx + 396 - (ty - sy) * 0.55;
ctx.beginPath(); ctx.arc(sx, sy, 11 + i * 2.6, 0, 7); ctx.fill();
}
ctx.fillStyle = '#111827';
for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(tx + 46 + i * 72, groundY - 6, 17, 0, 7); ctx.fill(); }
ctx.strokeStyle = '#9ca3af'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.moveTo(0, groundY + 14); ctx.lineTo(W, groundY + 14); ctx.stroke();
ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 7;
for (let x = -((t * 150) % 64); x < W; x += 64) {
ctx.beginPath(); ctx.moveTo(x, groundY + 6); ctx.lineTo(x, groundY + 24); ctx.stroke();
}
} else if (scene.type === 'autumn') {
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.2, 36, 0, 7); ctx.fill();
ctx.fillStyle = '#7c2d12'; ctx.fillRect(0, groundY, W, H - groundY);
const leafCols = ['#f97316', '#dc2626', '#f59e0b', '#b45309', '#ea580c'];
for (let i = 0; i < 6; i++) {
const px = W * (0.1 + i * 0.16), ph = H * (0.34 + (i % 3) * 0.05);
ctx.strokeStyle = '#5b3413'; ctx.lineWidth = 10; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(px, groundY); ctx.quadraticCurveTo(px + 8, groundY - ph * 0.6, px - 4, groundY - ph); ctx.stroke();
for (let j = 0; j < 7; j++) {
ctx.fillStyle = leafCols[(i + j) % leafCols.length];
ctx.beginPath();
ctx.arc(px + Math.sin(j * 2.3 + i) * 44, groundY - ph - 12 + Math.cos(j * 1.9) * 30, 27 - (j % 3) * 5, 0, 7);
ctx.fill();
}
}
for (let i = 0; i < 26; i++) {
const lx = (i * 67 + t * (18 + (i % 5) * 6)) % (W + 40) - 20;
const ly = ((i * 53 + t * (26 + (i % 4) * 9)) % (H * 0.92));
ctx.save(); ctx.translate(lx + Math.sin(t * 2 + i) * 14, ly); ctx.rotate(t * 1.8 + i);
ctx.fillStyle = leafCols[i % leafCols.length];
ctx.beginPath(); ctx.ellipse(0, 0, 9, 5, 0, 0, 7); ctx.fill(); ctx.restore();
}
} else if (scene.type === 'pyramids') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.2, 38, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#e8c98a'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
const pyr = (x, base, w, h, c) => { ctx.fillStyle = c; ctx.beginPath();
ctx.moveTo(x - w / 2, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w / 2, base); ctx.closePath(); ctx.fill();
ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(x, base - h); ctx.lineTo(x + w / 2, base); ctx.lineTo(x, base); ctx.closePath(); ctx.fill(); };
pyr(W * 0.38, H * 0.84, W * 0.52, H * 0.56, '#d9a960');
pyr(W * 0.72, H * 0.84, W * 0.38, H * 0.4, '#c99a52');
pyr(W * 0.14, H * 0.84, W * 0.26, H * 0.27, '#e0b36a');
ctx.fillStyle = '#c99a52'; ctx.beginPath(); ctx.ellipse(W * 0.8, H * 0.88, 58, 17, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(W * 0.88, H * 0.8, 17, 0, 7); ctx.fill();
} else if (scene.type === 'plane') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.18, 36, 0, 7); ctx.fill();
ctx.save(); ctx.translate(cx + Math.sin(t * 0.8) * 18, cy + Math.sin(t * 1.7) * 9); ctx.rotate(-0.07);
ctx.shadowBlur = 18; ctx.fillStyle = '#f8fafc';
ctx.beginPath(); ctx.ellipse(0, 0, 230, 40, 0, 0, 7); ctx.fill();
ctx.fillStyle = scene.color || '#6366f1';
ctx.beginPath(); ctx.moveTo(-228, 0); ctx.lineTo(-252, -58); ctx.lineTo(-196, -60); ctx.lineTo(-158, -6); ctx.closePath(); ctx.fill();
ctx.beginPath(); ctx.moveTo(-28, 18); ctx.lineTo(-136, 116); ctx.lineTo(-60, 120); ctx.lineTo(64, 24); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#38bdf8';
for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.arc(-148 + i * 29, -12, 8.5, 0, 7); ctx.fill(); }
ctx.restore(); ctx.shadowBlur = 0; ctx.fillStyle = '#22783c'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
} else if (scene.type === 'library') {
ctx.shadowBlur = 0; ctx.fillStyle = '#241610'; ctx.fillRect(0, 0, W, H);
const cols = ['#dc2626','#2563eb','#16a34a','#f59e0b','#7c3aed','#0ea5e9','#ec4899'];
for (let sh = 0; sh < 3; sh++) { const x = W * (0.06 + sh * 0.33);
ctx.fillStyle = '#4a2f1a'; ctx.fillRect(x, H * 0.14, W * 0.26, H * 0.68);
for (let r = 0; r < 4; r++) { ctx.fillStyle = '#2b1a0e'; ctx.fillRect(x + 8, H * (0.2 + r * 0.16), W * 0.26 - 16, 6);
for (let i = 0; i < 9; i++) { ctx.fillStyle = cols[(i + r + sh) % 7];
ctx.fillRect(x + 14 + i * (W * 0.024), H * (0.2 + r * 0.16) - 42, W * 0.017, 42); } } }
ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.ellipse(cx, H * 0.88, 92, 20, 0, 0, 7); ctx.fill();
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, H * 0.74, 15 + Math.sin(t * 3) * 2, 0, 7); ctx.fill();
} else if (scene.type === 'market') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 34, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#78350f'; ctx.fillRect(0, H * 0.82, W, H * 0.18);
const cols = ['#dc2626','#f59e0b','#16a34a','#2563eb','#ec4899'];
for (let i = 0; i < 5; i++) { const x = W * (0.04 + i * 0.19), w = W * 0.16;
ctx.fillStyle = '#451a03'; ctx.fillRect(x, H * 0.48, w, H * 0.34);
ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.moveTo(x - 8, H * 0.48); ctx.lineTo(x + w / 2, H * 0.34); ctx.lineTo(x + w + 8, H * 0.48); ctx.closePath(); ctx.fill();
for (let j = 0; j < 6; j++) { ctx.fillStyle = cols[(i + j) % 5]; ctx.beginPath(); ctx.arc(x + 18 + j * (w - 30) / 5, H * 0.68 + (j % 2) * 16, 10, 0, 7); ctx.fill(); } }
} else if (scene.type === 'garden') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 36, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#14532d'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
const cols = ['#ef4444','#ec4899','#facc15','#a855f7','#fb923c','#fff'];
for (let i = 0; i < 42; i++) { const x = (i * 89) % W, y = H * (0.74 + ((i * 37) % 20) / 100);
ctx.strokeStyle = '#22c55e'; ctx.beginPath(); ctx.moveTo(x, y + 22); ctx.lineTo(x, y); ctx.stroke();
ctx.fillStyle = cols[i % 6]; for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2;
ctx.beginPath(); ctx.arc(x + Math.cos(a) * 8, y + Math.sin(a) * 8, 6, 0, 7); ctx.fill(); }
ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
for (let i = 0; i < 5; i++) { const x = W * (0.16 + i * 0.17) + Math.sin(t * 2 + i) * 16, y = H * (0.3 + (i % 3) * 0.1) + Math.cos(t * 3 + i) * 8;
ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.ellipse(x - 11, y, 13, 8, -0.6, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 11, y, 13, 8, 0.6, 0, 7); ctx.fill(); }
} else if (scene.type === 'laboratory') {
ctx.shadowBlur = 0; ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#164e63'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
const cols = ['#22d3ee','#4ade80','#f472b6','#facc15','#a78bfa'];
for (let i = 0; i < 5; i++) { const x = W * (0.14 + i * 0.18), y = H * 0.76;
ctx.strokeStyle = 'rgba(224,242,254,.9)'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(x - 12, y - 150); ctx.lineTo(x - 12, y - 70); ctx.lineTo(x - 42, y); ctx.lineTo(x + 42, y); ctx.lineTo(x + 12, y - 70); ctx.lineTo(x + 12, y - 150); ctx.stroke();
ctx.fillStyle = cols[i]; ctx.globalAlpha = fadeA * 0.82;
ctx.beginPath(); ctx.moveTo(x - 30, y - 8); ctx.lineTo(x - 14, y - 58); ctx.lineTo(x + 14, y - 58); ctx.lineTo(x + 30, y - 8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = fadeA;
for (let j = 0; j < 5; j++) { ctx.fillStyle = 'rgba(255,255,255,.85)';
ctx.beginPath(); ctx.arc(x + Math.sin(t * 3 + i + j) * 14, y - 18 - ((t * 28 + j * 17) % 42), 3.5, 0, 7); ctx.fill(); } }
} else if (scene.type === 'harbor') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.16, H * 0.2, 36, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#0369a1'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.68 + Math.sin(x / 48 + t * 2) * 8);
ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f8fafc'; ctx.fillRect(W * 0.84, H * 0.3, 34, H * 0.42);
ctx.fillStyle = '#dc2626'; ctx.fillRect(W * 0.84, H * 0.42, 34, 22); ctx.fillRect(W * 0.84, H * 0.58, 34, 22);
ctx.fillStyle = 'rgba(253,224,71,.5)'; ctx.beginPath(); ctx.moveTo(W * 0.84 + 17, H * 0.3); ctx.lineTo(W * 0.55, H * 0.2); ctx.lineTo(W * 0.55, H * 0.42); ctx.closePath(); ctx.fill();
for (let i = 0; i < 3; i++) { const x = W * (0.18 + i * 0.22) + Math.sin(t * 1.4 + i) * 10, y = H * (0.72 + (i % 2) * 0.07);
ctx.fillStyle = ['#b45309','#2563eb','#dc2626'][i]; ctx.beginPath();
ctx.moveTo(x - 58, y); ctx.lineTo(x + 58, y); ctx.lineTo(x + 36, y + 26); ctx.lineTo(x - 36, y + 26); ctx.closePath(); ctx.fill();
ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 74); ctx.stroke();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y - 74); ctx.lineTo(x, y - 6); ctx.lineTo(x + 42, y - 6); ctx.closePath(); ctx.fill(); }
} else if (scene.type === 'workshop') {
ctx.shadowBlur = 0; ctx.fillStyle = '#292524'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, H * 0.16, 20 + Math.sin(t * 4) * 2, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(245,158,11,.18)'; ctx.beginPath(); ctx.moveTo(cx, H * 0.16); ctx.lineTo(cx - W * 0.34, H * 0.82); ctx.lineTo(cx + W * 0.34, H * 0.82); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#92400e'; ctx.fillRect(W * 0.14, H * 0.66, W * 0.72, 24);
ctx.fillRect(W * 0.18, H * 0.7, 22, H * 0.2); ctx.fillRect(W * 0.78, H * 0.7, 22, H * 0.2);
ctx.fillStyle = '#d97706'; ctx.fillRect(W * 0.34, H * 0.58, W * 0.32, 22);
ctx.strokeStyle = '#e7e5e4'; ctx.lineWidth = 7;
for (let i = 0; i < 4; i++) { const x = W * (0.2 + i * 0.2);
ctx.beginPath(); ctx.moveTo(x, H * 0.3); ctx.lineTo(x, H * 0.46); ctx.stroke();
ctx.fillStyle = '#a8a29e'; ctx.fillRect(x - 16, H * 0.24, 32, 14); }
} else if (scene.type === 'stadium') {
ctx.shadowBlur = 0; ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, W, H * 0.42);
for (let i = 0; i < 220; i++) { ctx.fillStyle = ['#f8fafc','#facc15','#38bdf8','#f472b6'][i % 4];
ctx.beginPath(); ctx.arc((i * 67) % W, H * 0.08 + ((i * 41) % Math.floor(H * 0.3)), 3.4, 0, 7); ctx.fill(); }
ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.42, W, H * 0.58);
ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, H * 0.42); ctx.lineTo(cx, H); ctx.stroke();
ctx.beginPath(); ctx.ellipse(cx, H * 0.72, 92, 42, 0, 0, 7); ctx.stroke();
const bx = cx + Math.sin(t * 1.8) * W * 0.24, by = H * 0.78 + Math.abs(Math.sin(t * 4)) * -18;
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx, by, 24, 0, 7); ctx.fill();
ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(bx, by, 8, 0, 7); ctx.fill();
for (const lx of [W * 0.08, W * 0.92]) { ctx.fillStyle = '#fef9c3'; ctx.shadowBlur = 30; ctx.shadowColor = '#fef9c3';
ctx.beginPath(); ctx.arc(lx, H * 0.1, 17, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
} else if (scene.type === 'heart') {
ctx.fillStyle = '#e11d63'; ctx.translate(cx, cy); ctx.scale(pulse, pulse);
ctx.beginPath(); ctx.moveTo(0, 92); ctx.bezierCurveTo(-145, 8, -116, -102, -53, -102);
ctx.bezierCurveTo(-14, -102, 0, -68, 0, -43); ctx.bezierCurveTo(0, -68, 14, -102, 53, -102);
ctx.bezierCurveTo(116, -102, 145, 8, 0, 92); ctx.fill();
} else {
const og = ctx.createRadialGradient(cx - 30, cy - 30, 9, cx, cy, 96 * pulse);
og.addColorStop(0, '#bae6fd'); og.addColorStop(0.55, scene.color || '#6366f1'); og.addColorStop(1, '#4c1d95');
ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, 86 * pulse, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(167,139,250,.95)'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.ellipse(cx, cy, 152, 40, -0.27 + Math.sin(t) * 0.05, 0, 7); ctx.stroke();
}
ctx.restore();
ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
(scene.props || []).forEach(function (prop) {
ctx.save(); ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
if (prop === 'balloons') { const cols = ['#ef4444','#38bdf8','#facc15','#ec4899','#22c55e'];
for (let i = 0; i < 6; i++) { const x = W * (0.12 + i * 0.15), y = H * 0.24 + Math.sin(t * 1.6 + i) * 12;
ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.quadraticCurveTo(x - 10, y + 74, x + 4, y + 112); ctx.stroke();
ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.ellipse(x, y, 27, 35, 0, 0, 7); ctx.fill(); } }
if (prop === 'rainbow') { const cols = ['#ef4444','#f97316','#facc15','#22c55e','#38bdf8','#8b5cf6'];
ctx.lineWidth = 13; cols.forEach(function (c, i) { ctx.strokeStyle = c; ctx.globalAlpha = fadeA * 0.72;
ctx.beginPath(); ctx.arc(cx, H * 0.9, Math.min(W, H) * (0.62 - i * 0.045), Math.PI, 0); ctx.stroke(); }); }
if (prop === 'lanterns') { for (let i = 0; i < 6; i++) { const x = W * (0.1 + i * 0.16), y = H * 0.13 + (i % 2) * 22;
ctx.strokeStyle = 'rgba(253,230,138,.85)'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.stroke();
ctx.fillStyle = '#f59e0b'; ctx.shadowBlur = 22; ctx.shadowColor = '#f59e0b';
ctx.beginPath(); ctx.roundRect(x - 17, y, 34, 52, 13); ctx.fill(); ctx.shadowBlur = 0;
ctx.fillStyle = '#fff7cc'; ctx.beginPath(); ctx.arc(x, y + 26, 8, 0, 7); ctx.fill(); } }
if (prop === 'fireworks') { const cols = ['#f472b6','#38bdf8','#facc15','#4ade80'];
for (let i = 0; i < 5; i++) { const x = W * (0.16 + i * 0.17), y = H * (0.18 + (i % 3) * 0.1);
ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 3;
for (let j = 0; j < 12; j++) { const a = j / 12 * Math.PI * 2, r = 34 + Math.sin(t * 3 + i) * 7;
ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9);
ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } } }
ctx.restore(); ctx.globalAlpha = fadeA;
});
_foreground(ctx, W, H, scene, t, seed);
_styleWash(ctx, W, H, scene, style, t);
ctx.globalAlpha = fadeA;
_drawCharacter(ctx, W, H, scene, t, sp, groundY, style);
ctx.restore(); 
ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
_vignette(ctx, W, H);
ctx.globalAlpha = fadeA;
_styleFrame(ctx, W, H, style, t);
ctx.globalAlpha = fadeA; ctx.textAlign = 'center';
ctx.font = 'bold 34px system-ui,sans-serif';
if (style === 'cartoon') {
ctx.strokeStyle = '#111827'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
ctx.strokeText(scene.title || '', cx, 52);
}
ctx.fillStyle = '#fff';
ctx.shadowBlur = style === 'neon' ? 22 : 14;
ctx.shadowColor = style === 'neon' ? '#e879f9' : scene.color || '#6366f1';
ctx.fillText(scene.title || '', cx, 52);
ctx.shadowBlur = 0;
ctx.fillStyle = 'rgba(255,255,255,.3)';
ctx.beginPath(); ctx.roundRect(cx - 42, 63, 84, 5, 3); ctx.fill();
ctx.fillStyle = style === 'neon' ? '#22d3ee' : style === 'cartoon' ? '#facc15' : scene.color || '#38bdf8';
if (sp > 0) { ctx.beginPath(); ctx.roundRect(cx - 42, 63, 84 * sp, 5, 3); ctx.fill(); }
ctx.globalAlpha = fadeA;
_drawSubtitle(ctx, W, H, scene, layout, sp, style, boxH);
ctx.globalAlpha = fadeA;
ctx.fillStyle = style === 'neon' ? '#e879f9' : style === 'cartoon' ? '#facc15' : '#38bdf8';
ctx.fillRect(0, H - 5, W * _clamp01(progress === undefined ? sp : progress), 5);
ctx.globalAlpha = 1; ctx.shadowBlur = 0;
}
let _layerA = null, _layerB = null;
function _layer(which, W, H) {
let c = which ? _layerB : _layerA;
if (!c) {
c = document.createElement('canvas');
if (which) _layerB = c; else _layerA = c;
}
if (c.width !== W) c.width = W;
if (c.height !== H) c.height = H;
return c;
}
function _drawTransition(ctx, W, H, prev, next, prevT, nextT, overall, p, nextSp) {
const type = ['fade', 'slide', 'zoom', 'wipe'].includes(next.transition)
? next.transition : 'fade';
const a = _layer(0, W, H), b = _layer(1, W, H);
drawScene(a.getContext('2d'), W, H, prev, prevT, overall, 1, 1);
drawScene(b.getContext('2d'), W, H, next, nextT, overall, 1, nextSp);
const e = _ease(p);
ctx.save(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
if (type === 'fade') {
ctx.drawImage(a, 0, 0);
ctx.globalAlpha = e;
ctx.drawImage(b, 0, 0);
} else if (type === 'slide') {
ctx.drawImage(a, -e * W, 0);
ctx.drawImage(b, (1 - e) * W, 0);
} else if (type === 'zoom') {
const drawScaled = (img, s, alpha) => {
ctx.save(); ctx.globalAlpha = alpha;
ctx.translate(W / 2, H / 2); ctx.scale(s, s);
ctx.drawImage(img, -W / 2, -H / 2);
ctx.restore();
};
drawScaled(a, 1 + 0.14 * e, 1 - e);
drawScaled(b, 0.86 + 0.14 * e, e);
} else { 
ctx.drawImage(a, 0, 0);
ctx.save();
ctx.beginPath(); ctx.rect(0, 0, W * e, H); ctx.clip();
ctx.drawImage(b, 0, 0);
ctx.restore();
ctx.strokeStyle = next.color || '#38bdf8'; ctx.lineWidth = 4;
ctx.shadowBlur = 12; ctx.shadowColor = next.color || '#38bdf8';
ctx.beginPath(); ctx.moveTo(W * e, 0); ctx.lineTo(W * e, H); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
}
const EXPORT_LIMITS = { maxBrowserSec: 180, partSec: 90, padSec: 0.4, ttsTimeoutMs: 22000, ttsConcurrency: 3 };
function estimateNarrationSec(text) {
const words = String(text || '').split(/\s+/).filter(Boolean).length;
if (!words) return 0;
const pauses = (String(text).match(/[.!؟?،؛]/g) || []).length * 0.25;
return Math.round((words / 2.1 + pauses + 0.3) * 10) / 10;
}
function assemblyPlan(plan, actualVoiceSec) {
const actual = actualVoiceSec || {};
let cursor = 0;
const scenes = ((plan && plan.scenes) || []).map((s, i) => {
const narration = s.narration || s.subtitle || '';
const est = estimateNarrationSec(narration);
const voiceSec = actual[i] != null ? actual[i] : est;
const seconds = Math.round(Math.max(s.seconds || 5, voiceSec ? voiceSec + EXPORT_LIMITS.padSec : 0) * 10) / 10;
const out = Object.assign({}, s, { index: i, narration, narrationEstSec: est, voiceSec,
seconds, startSec: Math.round(cursor * 10) / 10 });
cursor += seconds;
return out;
});
const totalSec = Math.round(cursor * 10) / 10;
const parts = [];
let part = [], partTotal = 0;
for (const s of scenes) {
if (part.length && partTotal + s.seconds > EXPORT_LIMITS.partSec) {
parts.push({ scenes: part, seconds: Math.round(partTotal * 10) / 10 });
part = []; partTotal = 0;
}
part.push(s); partTotal += s.seconds;
}
if (part.length) parts.push({ scenes: part, seconds: Math.round(partTotal * 10) / 10 });
const exportParts = [];
let exportSec = 0;
for (const p of parts) {
if (exportParts.length && exportSec + p.seconds > EXPORT_LIMITS.maxBrowserSec) break;
exportParts.push(p); exportSec += p.seconds;
if (exportSec >= EXPORT_LIMITS.maxBrowserSec) break;
}
return { scenes, totalSec, parts, partCount: parts.length, exportParts,
exportSec: Math.round(exportSec * 10) / 10,
truncated: exportParts.length < parts.length };
}
function speak(text) {
if (window.AimioVoice) { window.AimioVoice.speak(text, { interrupt: false }); return; }
if (!window.speechSynthesis) return;
const u = new SpeechSynthesisUtterance(text);
u.lang = 'ar-EG'; u.rate = 0.98; u.pitch = 1;
const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('ar'));
if (v) u.voice = v;
speechSynthesis.speak(u);
}
function fetchWithTimeout(url, opts, ms) {
const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
const timer = controller ? setTimeout(() => { try { controller.abort(); } catch (e) {} }, ms) : null;
return fetch(url, Object.assign({}, opts, controller ? { signal: controller.signal } : {}))
.finally(() => { if (timer) clearTimeout(timer); });
}
async function exportViaServer(plan) {
const r = await fetchWithTimeout('/api/video', {
method: 'POST', headers: { 'content-type': 'application/json' },
body: JSON.stringify({ plan }),
}, 120000);
if (!r.ok) throw new Error('server render failed');
const blob = await r.blob();
if (!blob.size) throw new Error('empty');
return { url: URL.createObjectURL(blob), ext: 'mp4', audioInFile: false,
note: 'MP4 متوافق مع الموبايل (من غير صوت داخل الملف)' };
}
async function fetchVoiceBuffers(scenes, audioCtx, onProgress) {
const buffers = new Array(scenes.length).fill(null);
let next = 0, done = 0;
async function worker() {
while (next < scenes.length) {
const i = next++;
const text = scenes[i].narration || scenes[i].subtitle || '';
if (text) {
try {
const r = await fetchWithTimeout('/api/tts', {
method: 'POST', headers: { 'content-type': 'application/json' },
body: JSON.stringify({ text }),
}, EXPORT_LIMITS.ttsTimeoutMs);
if (!r.ok) throw new Error('tts-' + r.status);
const buf = await r.arrayBuffer();
if (!buf || buf.byteLength < 100) throw new Error('tts-empty');
buffers[i] = await audioCtx.decodeAudioData(buf.slice(0));
} catch (e) { buffers[i] = null; }
}
done++;
if (onProgress) onProgress(done, scenes.length);
}
}
const workers = [];
for (let w = 0; w < Math.min(EXPORT_LIMITS.ttsConcurrency, scenes.length); w++) workers.push(worker());
await Promise.all(workers);
return buffers;
}
async function exportViaRecorder(plan, voiceOn, onProgress) {
const dims = plan.aspect === 'story' ? [540, 960] : plan.aspect === 'square' ? [720, 720] : [854, 480];
const W = dims[0], H = dims[1], canvas = document.createElement('canvas');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const mime = ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4',
'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
if (!mime) throw new Error('المتصفح لا يدعم تصدير الفيديو');
let audioCtx = null, buffers = null, muxedCount = 0;
if (voiceOn) {
const AC = window.AudioContext || window.webkitAudioContext;
if (AC) {
try {
audioCtx = new AC();
if (audioCtx.resume) await audioCtx.resume();
buffers = await fetchVoiceBuffers(plan.scenes, audioCtx, (d, n) => {
if (onProgress) onProgress({ stage: 'voice', done: d, total: n,
pct: Math.round(d / Math.max(1, n) * 25) });
});
muxedCount = buffers.filter(Boolean).length;
} catch (e) { buffers = null; muxedCount = 0; }
}
}
const actual = {};
if (buffers) buffers.forEach((b, i) => { if (b) actual[i] = b.duration; });
const assembly = assemblyPlan(plan, actual);
const exportScenes = assembly.exportParts.reduce((a, p) => a.concat(p.scenes), []);
const total = assembly.exportSec;
const videoStream = canvas.captureStream(30);
let stream = videoStream, audioDest = null;
if (muxedCount && audioCtx && audioCtx.createMediaStreamDestination) {
audioDest = audioCtx.createMediaStreamDestination();
stream = new MediaStream(videoStream.getVideoTracks().concat(audioDest.stream.getAudioTracks()));
}
const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000,
audioBitsPerSecond: 128_000 });
const chunks = []; rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
const done = new Promise(r => { rec.onstop = r; });
const watchdog = setTimeout(() => { try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {} },
(total + 30) * 1000);
rec.start(1000);
const recStartCtx = audioCtx ? audioCtx.currentTime + 0.15 : 0;
if (audioDest && buffers) {
let offset = 0;
exportScenes.forEach(scene => {
const b = buffers[scene.index];
if (b) {
const src = audioCtx.createBufferSource();
src.buffer = b;
src.connect(audioDest);
try { src.connect(audioCtx.destination); } catch (e) {}
src.start(recStartCtx + offset);
}
offset += scene.seconds;
});
}
let elapsed = 0;
for (let idx = 0; idx < exportScenes.length; idx++) {
const scene = exportScenes[idx];
const prev = idx > 0 ? exportScenes[idx - 1] : null;
const prevStart = prev ? elapsed - prev.seconds : 0;
if (voiceOn && !(buffers && buffers[scene.index])) speak(scene.narration || scene.subtitle);
const start = performance.now();
await new Promise(resolve => {
(function frame(now) {
const local = Math.min(scene.seconds, Math.max(0, (now - start) / 1000));
const overall = total > 0 ? (elapsed + local) / total : 1;
const sp = scene.seconds > 0 ? local / scene.seconds : 1;
const transDur = prev ? Math.min(0.5, scene.seconds * 0.45) : 0;
if (prev && local < transDur) {
_drawTransition(ctx, W, H, prev, scene,
prevStart + prev.seconds + local, elapsed + local,
overall, local / transDur, sp);
} else {
let fade = 1;
if (idx === 0) fade = Math.min(fade, local / 0.4);
if (idx === exportScenes.length - 1)
fade = Math.min(fade, Math.max(0, (scene.seconds - local) / 0.4));
drawScene(ctx, W, H, scene, elapsed + local, overall, fade, sp);
}
if (onProgress) onProgress({ stage: 'record', scene: idx + 1,
totalScenes: exportScenes.length, pct: 25 + Math.round(overall * 75) });
if (local < scene.seconds) requestAnimationFrame(frame); else resolve();
})(start);
});
elapsed += scene.seconds;
}
clearTimeout(watchdog);
try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
await done;
if (audioCtx && audioCtx.close) { try { await audioCtx.close(); } catch (e) {} }
const ext = mime.includes('mp4') ? 'mp4' : 'webm';
const audioInFile = muxedCount > 0;
const notes = [ext === 'mp4' ? 'MP4 من المتصفح' : 'WebM (متصفحك لا يدعم MP4 مباشرة)'];
if (voiceOn && audioInFile && muxedCount >= exportScenes.length)
notes.push('الصوت متركّب داخل الملف نفسه');
else if (voiceOn && audioInFile)
notes.push('الصوت داخل الملف لمعظم المشاهد (' + muxedCount + ' من ' + exportScenes.length + ')');
else if (voiceOn)
notes.push('الصوت اتسمع أثناء المعاينة بس ومش داخل الملف، لأن صوت الجهاز اللحظي المتصفح ما يقدرش يلتقطه');
if (assembly.truncated)
notes.push('ده أول ' + assembly.exportSec + ' ثانية من ' + assembly.totalSec +
' ثانية (' + assembly.partCount + ' أجزاء)؛ التصدير على الجهاز حدّه ' +
EXPORT_LIMITS.maxBrowserSec + ' ثانية في المرة وبياخد وقت قريب من مدة الفيديو، فالباقي يحتاج مدة أقصر أو تصدير منفصل');
return { url: URL.createObjectURL(new Blob(chunks, { type: mime })), ext,
audioInFile, assembly, note: notes.join(' — ') };
}
async function makeVideo(plan, bubble) {
const note = document.createElement('div');
const status = document.createElement('div');
status.style.cssText = 'color:#93c5fd;margin-top:6px';
note.innerHTML = '<div class="circle"></div>';
note.appendChild(status);
bubble.appendChild(note);
const voiceOn = plan.voice || window.AIMIO_VOICE;
const setStatus = txt => { status.textContent = txt; };
setStatus('بصنع الفيديو محليًا: ' + plan.scenes.length + ' مشهد...');
let result = null;
if (!voiceOn && ['localhost', '127.0.0.1'].includes(location.hostname)) {
try { result = await exportViaServer(plan); }
catch (e) { result = null; }
}
if (!result) {
try {
result = await exportViaRecorder(plan, voiceOn, p => {
if (p.stage === 'voice') setStatus('بجهّز صوت المشاهد (' + p.done + '/' + p.total + ') — ' + p.pct + '%');
else setStatus('بصدّر المشهد ' + p.scene + ' من ' + p.totalScenes + ' — ' + p.pct + '%');
});
} catch (e) { note.textContent = 'تعذر تصدير الفيديو في المتصفح ده.'; return; }
}
const attrs = result.audioInFile
? 'controls autoplay playsinline'
: 'controls autoplay muted loop playsinline';
note.innerHTML = '<video src="' + result.url + '" ' + attrs +
' style="width:100%;border-radius:14px;margin-top:8px"></video>' +
'<a href="' + result.url + '" download="aimio-video.' + result.ext +
'" style="color:#7dd3fc">تنزيل الفيديو (' + result.note + ')</a>';
}
window.AimioVideoEngine = { makeVideo, drawScene, assemblyPlan, estimateNarrationSec, EXPORT_LIMITS };
})();
}
{
(function () {
'use strict';
var synth = window.speechSynthesis || null;
var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var recognition = null, listening = false, speaking = false;
var els = {};
var VOICE_PROFILES = {
natural: { id: 'natural', label: 'طبيعي', rate: 0.95, pitch: 0.82, description: 'رجالي طبيعي هادئ' },
calm: { id: 'calm', label: 'هادئ', rate: 0.87, pitch: 0.76, description: 'أبطأ وأعمق' },
enthusiastic: { id: 'enthusiastic', label: 'حماسي', rate: 1.03, pitch: 0.88, description: 'حماسي من غير حدة' },
formal: { id: 'formal', label: 'رسمي', rate: 0.92, pitch: 0.80, description: 'رسمي ومتزن وعميق' },
fast: { id: 'fast', label: 'سريع', rate: 1.12, pitch: 0.85, description: 'سرعة عالية بنبرة رجالية' }
};
function currentVoiceProfile() {
try {
var saved = localStorage.getItem('aimio-voice-profile') || '';
if (VOICE_PROFILES[saved]) return VOICE_PROFILES[saved];
} catch (e) {   }
return VOICE_PROFILES.natural;
}
function setVoiceProfile(id) {
if (!VOICE_PROFILES[id]) id = 'natural';
try { localStorage.setItem('aimio-voice-profile', id); } catch (e) {   }
return VOICE_PROFILES[id];
}
var DIALECTS = [
['ar-eg', 'مصري'], ['ar-sa', 'سعودي'], ['ar-ae', 'إماراتي'], ['ar-kw', 'كويتي'],
['ar-qa', 'قطري'], ['ar-bh', 'بحريني'], ['ar-om', 'عماني'], ['ar-ye', 'يمني'],
['ar-iq', 'عراقي'], ['ar-sy', 'سوري'], ['ar-lb', 'لبناني'], ['ar-jo', 'أردني'],
['ar-ps', 'فلسطيني'], ['ar-ma', 'مغربي'], ['ar-dz', 'جزائري'], ['ar-tn', 'تونسي'],
['ar-ly', 'ليبي'], ['ar-sd', 'سوداني'], ['ar', 'فصحى']
];
var FEMALE_VOICE_NAMES = ('salma hoda zeina fatma fatima mariam maryam laila layla leila amina ' +
'noura nora hala rana dina sara sarah yasmin amira farida heba hiba mona rasha samira ' +
'aisha khadija zainab nadia shadia wafa asma basma ghada hanan reem rima dima maya lina ' +
'abeer najla arwa raghad layan jana lama dana zaynab maysa donia dunya sireen amany eman iman ' +
'marwa shaymaa shaimaa doaa duaa israa esraa nermeen nermin wafaa alaa nour noor farah ' +
'سلمى هدى زينة فاطمة مريم ليلى أمينة نورة هالة رنا دينا سارة ياسمين أميرة فريدة هبة منى رشا سميرة عائشة خديجة زينب نادية شادية وفاء أسماء بسمة غادة حنان ريم ريما ديما مايا لينا عبير نجلاء أروى رغد ليان جنى لمى دانا').split(' ');
var MALE_VOICE_NAMES = ('naayf nayef shakir hamdan hamed maged majed majid tarik tarek tariq ahmed ahmad ' +
'mohamed mohammed muhammad omar omarvoice ali khalid hassan hussein ibrahim youssef yusuf karim ' +
'samir nabil adel hossam wael sherif amr mahmoud mustafa mostafa saeed ziad rami fadi bassam ' +
'jamil walid waleed hani mazen tamer ehab ashraf ayman osama hatem fahd faisal sultan turki ' +
'bandar rashid saif hamza bilal anas iyad laith samer hisham imad ghassan marwan nasser mansour ' +
'talal yasser zakaria zayd salim bassel fares karam adham raed raedvoice tarekvoice ' +
'نايف شاكر حمدان حامد ماجد طارق أحمد محمد عمر علي خالد حسن حسين إبراهيم يوسف كريم سمير نبيل عادل حسام وائل شريف عمرو محمود مصطفى سعيد زياد رامي فادي بسام جميل وليد هاني مازن تامر إيهاب أشرف أيمن أسامة حاتم فهد فيصل سلطان تركي بندر راشد سيف حمزة بلال أنس إياد ليث سامر هشام عماد غسان مروان ناصر منصور طلال ياسر زكريا زيد سالم').split(' ');
function classifyVoice(v) {
v = v || {};
var lang = String(v.lang || '').toLowerCase().replace(/_/g, '-');
var name = String(v.name || '');
var dialect = 'عربي', dialectOrder = DIALECTS.length;
for (var i = 0; i < DIALECTS.length; i++) {
if (lang === DIALECTS[i][0]) { dialect = DIALECTS[i][1]; dialectOrder = i; break; }
}
var isNatural = /natural|neural|premium|enhanced|wavenet|studio/i.test(name);
var tokens = name.toLowerCase().split(/[^a-z\u0600-\u06FF]+/).filter(Boolean);
var female = tokens.indexOf('female') !== -1 || tokens.indexOf('woman') !== -1 ||
tokens.some(function (t) { return FEMALE_VOICE_NAMES.indexOf(t) !== -1; });
var male = tokens.indexOf('male') !== -1 || tokens.indexOf('man') !== -1 ||
tokens.some(function (t) { return MALE_VOICE_NAMES.indexOf(t) !== -1; });
var gender = (female && !male) ? 'female' : ((male && !female) ? 'male' : null);
var genderLabel = gender ? ('يُرجح ' + (gender === 'female' ? 'أنثى' : 'ذكر')) : '';
var quality = isNatural ? 'طبيعي' : 'عادي';
var parts = [dialect, quality];
if (genderLabel) parts.push(genderLabel);
return {
name: name, lang: v.lang || '', normalizedLang: lang,
dialect: dialect, dialectOrder: dialectOrder,
quality: quality, isNatural: isNatural,
gender: gender, genderLabel: genderLabel,
label: parts.join(' • ')
};
}
function voiceTuning(voice, profile) {
profile = profile || VOICE_PROFILES.natural;
var gender = voice ? classifyVoice(voice).gender : null;
var pitch = profile.pitch, rate = profile.rate;
if (gender === 'female') { pitch = Math.max(0.55, pitch * 0.72); rate = rate * 0.94; }
else if (!gender) { pitch = Math.max(0.62, pitch * 0.82); rate = rate * 0.97; }
return {
rate: Math.round(rate * 1000) / 1000,
pitch: Math.round(pitch * 1000) / 1000,
gender: gender
};
}
function pickVoice(voices, savedChoice) {
var arabic = (voices || []).filter(function (v) {
return v && v.lang && String(v.lang).toLowerCase().replace('_', '-').indexOf('ar') === 0;
});
if (!arabic.length) return null;
if (savedChoice && String(savedChoice).indexOf('device:') === 0) {
var wanted = String(savedChoice).slice(7);
var picked = arabic.filter(function (v) { return (v.name + '|' + v.lang) === wanted; })[0];
if (picked && classifyVoice(picked).gender !== 'female') return picked;
}
function score(v) {
var lang = String(v.lang || '').toLowerCase().replace('_', '-');
var name = String(v.name || '').toLowerCase();
var gender = classifyVoice(v).gender;
var s = 0;
if (gender === 'male') s += 300;
else if (gender === 'female') s -= 300;
if (lang === 'ar-eg') s += 60;
else if (lang.indexOf('ar-') === 0) s += 40;
else s += 30;
if (/natural|neural|premium|enhanced|human|wavenet|studio/.test(name)) s += 35;
if (/compact|espeak|robot|synthetic|legacy/.test(name)) s -= 60;
if (v.default) s += 5;
if (v.localService) s += 3;
return s;
}
return arabic.slice().sort(function (a, b) { return score(b) - score(a); })[0];
}
var continuousMode = false;
try { continuousMode = localStorage.getItem('aimio-voice-continuous') === '1'; } catch (e) {   }
var continuousActive = false, awaitingReply = false, emptyStreak = 0;
var muted = false, lastTranscript = '';
function emitState() {
try {
window.dispatchEvent(new CustomEvent('aimio-voice-state', { detail: {
listening: listening, speaking: speaking, muted: muted,
continuous: continuousMode && continuousActive, transcript: lastTranscript
} }));
} catch (e) {   }
}
var silenceTimer = null, autoListenTimer = null;
var speechSeq = 0, activeSpeechId = 0;
var recognitionState = null;
function status(text) {
if (els.status) els.status.textContent = text || '';
emitState();
}
function clearSilenceTimer() {
if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
}
function clearAutoListenTimer() {
if (autoListenTimer) { clearTimeout(autoListenTimer); autoListenTimer = null; }
}
function abortCurrentRecognition() {
var state = recognitionState;
if (!recognition || !state || state.settled) return;
state.suppress = true; 
try {
if (recognition.abort) recognition.abort();
else recognition.stop();
} catch (e) {   }
setListeningUI(false);
setTimeout(function () { if (!state.settled && state.finish) state.finish(); }, 600);
}
function endContinuousSession(opts) {
opts = opts || {};
var wasActive = continuousActive;
continuousActive = false;
awaitingReply = false;
emptyStreak = 0;
clearSilenceTimer();
clearAutoListenTimer();
if (opts.abortListening && wasActive) abortCurrentRecognition();
}
function scheduleAutoListen(delay) {
clearAutoListenTimer();
if (!continuousMode || !continuousActive) return;
autoListenTimer = setTimeout(function () {
autoListenTimer = null;
if (continuousMode && continuousActive && !muted && !listening && !speaking) {
startListening({ auto: true });
}
}, delay || 350);
}
function setContinuous(on) {
continuousMode = !!on;
try { localStorage.setItem('aimio-voice-continuous', continuousMode ? '1' : '0'); } catch (e) {   }
if (!continuousMode) endContinuousSession({ abortListening: true });
return continuousMode;
}
function isContinuous() { return continuousMode; }
function bestArabicVoice() {
if (!synth) return null;
var choice = '';
try { choice = localStorage.getItem('aimio-voice-choice') || ''; } catch (e) {   }
return pickVoice(synth.getVoices() || [], choice);
}
function cleanForSpeech(text) {
var t = String(text || '');
var hadCode = /```/.test(t);
t = t.replace(/```[\s\S]*?```/g, ' ');
t = t.replace(/https?:\/\/\S+/g, ' ');
t = t.replace(/<[^>]+>/g, ' ');
t = t.replace(/\(المصدر:[^)]*\)/g, ' ');
t = t.replace(/AIMIO AI/gi, 'ايمو').replace(/AIMO AI/gi, 'ايمو').replace(/AIMIO/gi, 'ايمو').replace(/AIMO/gi, 'ايمو');
t = t.replace(/([0-9٠-٩]+(?:[.,][0-9٠-٩]+)?)\s*%/g, '$1 في المية');
t = t.replace(/×/g, ' في ').replace(/÷/g, ' على ').replace(/=/g, ' يساوي ');
t = t.replace(/[♥❤💪✨🎨🎬🎙️🧠✅⚠️✉️⚖️😄❤️]/g, ' ');
t = t.replace(/[#*_`>|~•·]/g, ' ');
t = t.replace(/^\s*\d+\)\s*/gm, '');
t = t.replace(/\s+/g, ' ').trim();
if (hadCode) t = (t ? t + '. ' : '') + 'الكود جاهز قدامك في المحادثة.';
return t.slice(0, 1200);
}
function splitSentences(text) {
var rawParts = text.match(/[^.!؟?…\n]+[.!؟?…]*/g) || [text];
var parts = [];
rawParts.forEach(function (p) {
p = p.trim();
if (!p) return;
if (p.length <= 190) { parts.push(p); return; }
var buf = '';
p.split(/(?<=،)|(?<=,)|(?<=؛)/).forEach(function (seg) {
seg = seg.trim();
if (!seg) return;
if (buf && (buf + ' ' + seg).length > 170) { parts.push(buf); buf = seg; }
else buf = buf ? buf + ' ' + seg : seg;
});
if (buf) parts.push(buf);
});
var out = [], buf = '';
parts.forEach(function (p) {
if (buf && (buf.length >= 12 || (buf + ' ' + p).trim().length > 180)) { out.push(buf.trim()); buf = p; }
else buf = (buf + ' ' + p).trim();
});
if (buf.trim()) out.push(buf.trim());
return out;
}
function setSpeakingUI(on) {
speaking = on; emitState();
if (els.stop) els.stop.hidden = !on;
if (els.barLong) {
els.barLong.classList.toggle('speaking', on);
if (els.barLabel && !listening) els.barLabel.textContent = on ? 'AIMO بيتكلم...' : 'محادثة صوتية';
}
if (on && voiceScreenActive()) status('AIMO بيتكلم...');
else if (on) status('');
else if (!listening) status('');
}
 
var audioCtx = null, currentSource = null, currentAudioEl = null;
var currentAudioUrl = null, ttsAborts = [];
var speechGen = 0, pendingSpeech = 0;
var speechChain = Promise.resolve();
function ensureAudioCtx() {
try {
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
if (!audioCtx) audioCtx = new AC();
if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume();
return audioCtx;
} catch (e) { return null; }
}
function stopServerAudio() {
ttsAborts.forEach(function (c) { try { c.abort(); } catch (e) {} });
ttsAborts = [];
if (currentSource) {
var src = currentSource; currentSource = null;
try { src.onended = null; src.stop(); } catch (e) {}
try { src.disconnect(); } catch (e) {}
}
if (currentAudioEl) {
try { currentAudioEl.pause(); currentAudioEl.removeAttribute('src'); } catch (e) {}
currentAudioEl = null;
}
if (currentAudioUrl) {
try { URL.revokeObjectURL(currentAudioUrl); } catch (e) {}
currentAudioUrl = null;
}
}
function chunkForServer(clean) {
var sentences = splitSentences(clean), chunks = [], buf = '';
function limit() { return chunks.length === 0 ? 70 : 220; }
function cutLong(text) {
while (text.length > limit()) {
var lim = limit(), head = text.slice(0, lim);
var cut = Math.max(head.lastIndexOf('،'), head.lastIndexOf(','),
head.lastIndexOf('؛'), head.lastIndexOf(' '));
if (cut < lim * 0.4) cut = head.lastIndexOf(' ');
if (cut <= 0) break; 
chunks.push(text.slice(0, cut + 1).trim());
text = text.slice(cut + 1).trim();
}
return text;
}
sentences.forEach(function (sen) {
if (buf && (buf + ' ' + sen).length > limit()) { chunks.push(buf); buf = sen; }
else buf = buf ? buf + ' ' + sen : sen;
buf = cutLong(buf);
});
if (buf) chunks.push(buf);
return chunks;
}
var serverAudioCache = {};
var serverAudioCacheKeys = [];
var STATIC_PHRASES = {
'اهلا حبيبي انا سامعك اتكلم وانا هرد عليك صوت': '/voice/greeting.mp3',
'انا ايمو انشاني وطورني احمد مصطفي': '/voice/identity.mp3'
};
function staticPhraseKey(text) {
return String(text || '')
.replace(/[\u064B-\u0652\u0670]/g, '')
.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/AIMO AI/gi, 'ايمو').replace(/AIMO/gi, 'ايمو')
.replace(/[،؛؟.…!]/g, ' ')
.replace(/[^\u0600-\u06FF0-9 ]/g, ' ')
.replace(/\s+/g, ' ').trim();
}
function staticPhraseUrl(text) {
return STATIC_PHRASES[staticPhraseKey(text)] || null;
}
function fetchStaticChunk(url) {
if (serverAudioCache[url]) return Promise.resolve(serverAudioCache[url]);
return fetch(url).then(function (res) {
if (!res.ok) throw new Error('static-http-' + res.status);
return res.arrayBuffer();
}).then(function (buf) {
if (!buf || buf.byteLength < 100) throw new Error('static-empty');
var got = { buf: buf, type: 'audio/mpeg' };
serverAudioCache[url] = got;
return got;
});
}
function cacheServerAudio(text, got) {
if (!text || text.length > 160 || !got || !got.buf) return;
if (!serverAudioCache[text]) {
serverAudioCacheKeys.push(text);
if (serverAudioCacheKeys.length > 24) delete serverAudioCache[serverAudioCacheKeys.shift()];
}
serverAudioCache[text] = got;
}
function unlockAudio() {
var ctx = ensureAudioCtx();
if (!ctx || !ctx.createBuffer || !ctx.createBufferSource) return false;
try {
var src = ctx.createBufferSource();
src.buffer = ctx.createBuffer(1, 1, 22050);
src.connect(ctx.destination);
src.start(0);
return true;
} catch (e) { return false; }
}
function preloadServerVoice(text) {
var clean = cleanForSpeech(text);
if (!clean || serverAudioCache[clean]) return Promise.resolve(!!serverAudioCache[clean]);
return fetchServerChunk(clean, speechGen).then(function () { return true; })
.catch(function () { return false; });
}
var GREETING_TEXT = 'أهلًا حبيبي، أنا سامعك. اتكلم وأنا هرد عليك صوت.';
function preloadGreeting() {
return Promise.all([
fetchStaticChunk('/voice/greeting.mp3'),
fetchStaticChunk('/voice/identity.mp3')
]).then(function () { return true; })
.catch(function () { return false; });
}
function speakGreeting(opts) {
return speak(GREETING_TEXT, opts || {});
}
function playAudioBuffer(buf, gen) {
return new Promise(function (resolve, reject) {
var ctx = ensureAudioCtx();
if (!ctx || !ctx.decodeAudioData) { reject(new Error('no-audio-context')); return; }
var settled = false;
function fail(e) { if (!settled) { settled = true; reject(e || new Error('audio-failed')); } }
function start(decoded) {
if (settled) return;
if (gen !== speechGen) { settled = true; resolve(false); return; }
if (ctx.state && ctx.state !== 'running') { fail(new Error('audio-context-suspended')); return; }
var src = ctx.createBufferSource();
src.buffer = decoded;
src.connect(ctx.destination);
currentSource = src;
var guard = setTimeout(function () {
if (currentSource === src) currentSource = null;
try { src.stop(); } catch (e) {}
fail(new Error('audio-ended-timeout'));
}, Math.max(4000, ((decoded && decoded.duration) || 10) * 1000 + 3000));
src.onended = function () {
clearTimeout(guard);
if (currentSource === src) currentSource = null;
if (!settled) { settled = true; resolve(true); }
};
try { src.start(0); } catch (e) { clearTimeout(guard); fail(e); }
}
function decode() {
try {
ctx.decodeAudioData(buf.slice(0), start,
function (e) { fail(e || new Error('decode-failed')); });
} catch (e) { fail(e); }
}
if (ctx.state === 'suspended' && ctx.resume) {
var resumed = false;
var resumeGuard = setTimeout(function () {
if (!resumed) { resumed = true; fail(new Error('audio-resume-timeout')); }
}, 1500);
Promise.resolve(ctx.resume()).then(function () {
if (resumed) return;
resumed = true; clearTimeout(resumeGuard); decode();
}, function () {
if (!resumed) { resumed = true; clearTimeout(resumeGuard); fail(new Error('audio-resume-failed')); }
});
} else decode();
});
}
function playAudioElement(buf, type, gen) {
return new Promise(function (resolve, reject) {
if (typeof Audio === 'undefined' || typeof Blob === 'undefined') {
reject(new Error('no-audio-element')); return;
}
var blob = new Blob([buf], { type: type || 'audio/wav' });
var url = URL.createObjectURL(blob);
var el = new Audio(url);
currentAudioEl = el; currentAudioUrl = url;
var settled = false;
var guard = setTimeout(function () {
if (settled) return;
settled = true;
try { el.pause(); } catch (e) {}
reject(new Error('audio-element-timeout'));
}, 30000);
function done(ok, err) {
if (settled) return;
settled = true; clearTimeout(guard);
if (currentAudioEl === el) { currentAudioEl = null; }
if (currentAudioUrl === url) { try { URL.revokeObjectURL(url); } catch (e) {} currentAudioUrl = null; }
if (err) reject(err); else resolve(ok);
}
el.onended = function () { done(true); };
el.onerror = function () { done(false, new Error('audio-element-failed')); };
var p = el.play();
if (p && p.catch) p.catch(function (e) {
if (gen === speechGen) done(false, e); else done(false);
});
});
}
var ttsCooldownUntil = 0; 
function fetchServerChunkOnce(text, gen, timeoutMs) {
if (typeof fetch === 'undefined') return Promise.reject(new Error('no-fetch'));
if (serverAudioCache[text]) return Promise.resolve(serverAudioCache[text]);
var staticUrl = staticPhraseUrl(text);
if (staticUrl) return fetchStaticChunk(staticUrl);
if (Date.now() < ttsCooldownUntil) {
var cooled = new Error('tts-http-429'); cooled.status = 429;
return Promise.reject(cooled);
}
var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
if (controller) ttsAborts.push(controller);
var timer = controller ? setTimeout(function () {
try { controller.abort(); } catch (e) {}
}, timeoutMs || 20000) : null;
return fetch('/api/tts', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ text: text }),
signal: controller ? controller.signal : undefined
}).then(function (res) {
if (!res.ok) {
if (res.status === 429) ttsCooldownUntil = Date.now() + 60000;
var httpErr = new Error('tts-http-' + res.status);
httpErr.status = res.status;
throw httpErr;
}
var type = (res.headers && res.headers.get) ? res.headers.get('content-type') : '';
return res.arrayBuffer().then(function (buf) { return { buf: buf, type: type }; });
}).then(function (got) {
if (timer) clearTimeout(timer);
ttsAborts = ttsAborts.filter(function (c) { return c !== controller; });
if (!got.buf || got.buf.byteLength < 100) throw new Error('tts-empty');
cacheServerAudio(text, got);
return got;
}).catch(function (e) {
if (timer) clearTimeout(timer);
ttsAborts = ttsAborts.filter(function (c) { return c !== controller; });
throw e;
});
}
function fetchServerChunk(text, gen, opts) {
opts = opts || {};
return fetchServerChunkOnce(text, gen, opts.timeoutMs).catch(function (e) {
if (gen !== speechGen) throw e;
if (e && (e.status === 429 || e.status === 503)) throw e;
if (opts.first && e && e.name === 'AbortError') throw e;
return fetchServerChunkOnce(text, gen, opts.timeoutMs);
});
}
function playFetchedChunk(got, gen) {
if (gen !== speechGen) return Promise.resolve(false);
return playAudioBuffer(got.buf, gen).catch(function () {
if (gen !== speechGen) return false;
return playAudioElement(got.buf, got.type, gen);
});
}
function playServerChunk(text, gen) {
return fetchServerChunk(text, gen).then(function (got) {
return playFetchedChunk(got, gen);
});
}
function speakDevice(clean, gen, done) {
if (!synth) { done(false); return; }
var voice = bestArabicVoice();
var profile = voiceTuning(voice, currentVoiceProfile());
var sentences = splitSentences(clean);
if (!sentences.length) { done(false); return; }
try { if (synth.resume) synth.resume(); } catch (e) {}
var finished = false;
var guard = setTimeout(function () {
if (finished) return;
finished = true;
try { synth.cancel(); } catch (e) {}
done(gen === speechGen);
}, Math.min(60000, 6000 + clean.length * 180));
sentences.forEach(function (sentence, i) {
var u = new SpeechSynthesisUtterance(sentence);
u.lang = voice && voice.lang ? voice.lang : 'ar-EG';
if (voice) u.voice = voice;
u.rate = profile.rate;
u.pitch = profile.pitch;
u.volume = 1;
u.onend = u.onerror = function () {
if (i === sentences.length - 1 && !finished) {
finished = true; clearTimeout(guard); done(gen === speechGen);
}
};
synth.speak(u);
});
}
function speak(text, opts) {
opts = opts || {};
var clean = cleanForSpeech(text);
if (!clean) return false;
if (typeof fetch === 'undefined' && !synth) {
status('متصفحك لا يدعم الرد الصوتي. جرّب متصفحًا حديثًا.');
return false;
}
unlockAudio(); 
if (opts.interrupt !== false) {
speechGen++; 
stopServerAudio();
if (synth) synth.cancel();
speechChain = Promise.resolve();
}
var gen = speechGen;
pendingSpeech++;
setSpeakingUI(true); 
var doneCalled = false;
function finish(ok) {
if (doneCalled) return;
doneCalled = true;
pendingSpeech = Math.max(0, pendingSpeech - 1);
if (gen === speechGen && pendingSpeech === 0) setSpeakingUI(false);
if (gen === speechGen && opts.onDone) opts.onDone();
}
function run() {
if (gen !== speechGen) { finish(false); return Promise.resolve(); }
var chunks = chunkForServer(clean);
var inFlight = 0, waiters = [];
function limited(task) {
return new Promise(function (resolve) {
function runTask() {
if (gen !== speechGen) { resolve(null); return; } 
inFlight++;
task().then(function (v) {
inFlight--;
if (waiters.length) waiters.shift()();
resolve(v);
}, function (e) {
inFlight--;
if (waiters.length) waiters.shift()();
resolve(Promise.reject(e));
});
}
if (inFlight < 2) runTask(); else waiters.push(runTask);
});
}
var fetched = chunks.map(function (chunk, idx) {
return limited(function () {
return fetchServerChunk(chunk, gen,
idx === 0 ? { first: true, timeoutMs: 12000 } : { timeoutMs: 20000 });
}).then(
function (got) { return { ok: true, got: got }; },
function () { return { ok: false }; });
});
var playedAny = false;
var chain = Promise.resolve(true);
fetched.forEach(function (pending) {
chain = chain.then(function (alive) {
if (!alive || gen !== speechGen) return false;
return pending.then(function (res) {
if (gen !== speechGen) return false;
if (!res.ok) return playedAny ? true : false; 
return playFetchedChunk(res.got, gen).then(function (played) {
if (played) playedAny = true;
return true;
});
});
});
});
return chain.then(function () {
if (gen !== speechGen) { finish(false); return; }
if (playedAny) { finish(true); return; }
speakDevice(clean, gen, finish);
});
}
speechChain = speechChain.then(run, run);
return true;
}
function stopSpeaking(opts) {
opts = opts || {};
speechGen++; 
pendingSpeech = 0;
speechChain = Promise.resolve();
stopServerAudio();
if (synth) synth.cancel();
setSpeakingUI(false);
if (!opts.keepContinuous) endContinuousSession({ abortListening: true });
}
function setListeningUI(on) {
listening = on; emitState();
if (els.mic) {
els.mic.classList.toggle('listening', on);
els.mic.setAttribute('aria-pressed', on ? 'true' : 'false');
els.mic.title = on ? 'بسمعك... اضغط للإيقاف' : 'اتكلم مع AIMO';
}
if (els.barLong) {
els.barLong.classList.toggle('listening', on);
els.barLong.setAttribute('aria-pressed', on ? 'true' : 'false');
els.barLong.title = on ? 'بسمعك... اضغط للإيقاف' : 'محادثة صوتية';
}
if (on) status('بسمعك... اتكلم بالعربي أو المصري.');
else if (!speaking) status('');
}
function chooseTranscript(result) {
if (!result || !result.length) return '';
var best = '', bestScore = -1;
for (var i = 0; i < result.length; i++) {
var alt = result[i] || {};
var text = String(alt.transcript || '').trim();
if (!text) continue;
var arabic = (text.match(/[\u0600-\u06FF]/g) || []).length;
var score = (alt.confidence || 0) * 100 + Math.min(45, arabic * 3) - i * 2;
if (score > bestScore) { bestScore = score; best = text; }
}
return best;
}
function startListening(opts) {
var auto = !!(opts && opts.auto); 
if (!Recognition) {
if (auto) endContinuousSession();
status('متصفحك لا يدعم السماع الصوتي. جرّب متصفحًا حديثًا، أو اكتب رسالتك.');
return;
}
if (listening) { clearSilenceTimer(); recognition && recognition.stop(); return; }
if (auto && !(continuousMode && continuousActive)) return;
if (muted) { status('الميكروفون مكتوم. شيل الكتم عشان أكلمك.'); return; }
if (continuousMode && !auto) {
continuousActive = true;
emptyStreak = 0;
}
var session = continuousMode && continuousActive;
awaitingReply = false;
stopSpeaking({ keepContinuous: true });
recognition = new Recognition();
var rec = recognition;
rec.lang = 'ar-EG';
rec.interimResults = true;
rec.continuous = session;
rec.maxAlternatives = 3;
var state = {
finalText: '', lastTranscript: '', settled: false,
suppress: false, error: '', errorTimer: null, finish: null
};
recognitionState = state;
function finish() {
if (state.settled) return;
state.settled = true;
if (state.errorTimer) { clearTimeout(state.errorTimer); state.errorTimer = null; }
clearSilenceTimer();
if (recognitionState === state) recognitionState = null;
setListeningUI(false);
if (state.suppress) {
if (state.statusAfter) status(state.statusAfter);
return;
}
var msg = (session
? (state.finalText || state.lastTranscript || '')
: (state.finalText || (els.input && els.input.value) || '')).trim();
if (!msg && state.statusAfter) status(state.statusAfter);
if (msg) {
emptyStreak = 0;
if (session && continuousActive) awaitingReply = true;
if (els.form) {
if (els.input) els.input.value = msg;
if (els.form.requestSubmit) els.form.requestSubmit();
else els.form.dispatchEvent(new Event('submit', { cancelable: true }));
} else if (session) {
endContinuousSession();
}
} else if (session && continuousActive) {
emptyStreak++;
if (emptyStreak < 2) {
status('ما سمعتش كلام، هحاول أسمعك مرة كمان...');
scheduleAutoListen(400);
} else {
endContinuousSession();
status('وقفت المحادثة المستمرة عشان ما سمعتش كلام مرتين. اضغط المايك لما تحب نكمل.');
}
}
}
state.finish = finish;
rec.onresult = function (e) {
if (state.settled) return;
var interim = '', gotFinal = false;
for (var i = e.resultIndex; i < e.results.length; i++) {
var transcript = chooseTranscript(e.results[i]);
if (e.results[i].isFinal) {
state.finalText += transcript;
if (transcript.trim()) gotFinal = true;
} else interim += transcript;
}
state.lastTranscript = (state.finalText + interim).trim(); lastTranscript = state.lastTranscript; emitState();
if (els.input) els.input.value = state.lastTranscript;
if (gotFinal && session) {
emptyStreak = 0;
clearSilenceTimer();
silenceTimer = setTimeout(function () {
silenceTimer = null;
if (state.settled || !continuousActive) return;
try { rec.stop(); } catch (err) { finish(); }
}, 1400);
}
};
rec.onerror = function (e) {
state.error = e.error || '';
if (session) {
if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
state.suppress = true;
state.statusAfter = 'المايك مقفول. اسمح للمتصفح باستخدام المايك وحاول تاني.';
endContinuousSession();
setListeningUI(false);
status(state.statusAfter);
} else if (e.error === 'no-speech' || e.error === 'aborted') {
if (!state.errorTimer) state.errorTimer = setTimeout(finish, 800);
} else {
state.statusAfter = 'حصلت مشكلة في السماع. حاول تاني أو اكتب رسالتك.';
endContinuousSession();
setListeningUI(false);
status(state.statusAfter);
}
return;
}
setListeningUI(false);
if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
status('المايك مقفول. اسمح للمتصفح باستخدام المايك وحاول تاني.');
} else if (e.error === 'no-speech') {
status('ما سمعتش حاجة. قرّب من المايك وحاول تاني.');
} else if (e.error !== 'aborted') {
status('حصلت مشكلة في السماع. حاول تاني أو اكتب رسالتك.');
}
};
rec.onend = finish;
try {
rec.start();
setListeningUI(true);
if (session) status('بسمعك... اتكلم، وهبعت كلامك بعد ما تسكت شوية.');
} catch (err) {
state.settled = true;
if (recognitionState === state) recognitionState = null;
setListeningUI(false);
if (session) endContinuousSession();
status('تعذّر تشغيل المايك. حاول تاني.');
}
}
function setMuted(on) {
muted = !!on;
if (muted) { clearSilenceTimer(); clearAutoListenTimer(); abortCurrentRecognition(); stopSpeaking({ keepContinuous: true }); status('الميكروفون مكتوم.'); }
else {
status('الميكروفون شغال، بسمعك.');
if (continuousMode && continuousActive && !speaking) scheduleAutoListen(250);
}
emitState();
return muted;
}
function endSession() {
muted = false;
endContinuousSession({ abortListening: true });
stopSpeaking();
lastTranscript = '';
emitState();
}
function voiceScreenActive() {
try {
var screen = document.getElementById('voiceScreen');
return !!(screen && !screen.hidden);
} catch (e) { return false; }
}
function speakEnabled() {
return voiceScreenActive();
}
function speakReply(text) {
if (speakEnabled()) {
var started = speak(text, {
onDone: function () {
if (continuousMode && continuousActive) {
awaitingReply = false;
scheduleAutoListen(350);
}
}
});
if (started) return;
}
if (continuousMode && continuousActive && awaitingReply) {
awaitingReply = false;
scheduleAutoListen(600);
}
}
function init() {
els.mic = document.getElementById('mic');
els.input = document.getElementById('in');
els.form = document.getElementById('f');
els.toggle = document.getElementById('speakToggle');
els.stop = document.getElementById('stopVoice');
els.status = document.getElementById('voiceStatus');
els.barLong = document.getElementById('voiceSend');
els.barSmall = null;
els.barLabel = null;
if (els.toggle) {
els.toggle.checked = true;
try { localStorage.removeItem('aimio-speak-replies'); } catch (e) {}
els.toggle.onchange = function () {
try { localStorage.setItem('aimio-speak-replies', els.toggle.checked ? '1' : '0'); } catch (e) {}
if (!els.toggle.checked) stopSpeaking();
};
}
if (els.mic) els.mic.onclick = function () { startListening(); };
if (els.stop) els.stop.onclick = function () { stopSpeaking(); };
if (synth && synth.onvoiceschanged !== undefined) {
synth.onvoiceschanged = function () { bestArabicVoice(); };
synth.getVoices();
}
if (!Recognition && els.mic) {
els.mic.title = 'السماع الصوتي غير مدعوم في المتصفح ده';
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
window.AimioVoice = {
speak: speak,
speakReply: speakReply,
voiceScreenActive: voiceScreenActive,
stop: stopSpeaking,
startListening: startListening,
bestArabicVoice: bestArabicVoice,
cleanForSpeech: cleanForSpeech,
chooseTranscript: chooseTranscript,
splitSentences: splitSentences,
chunkForServer: chunkForServer,
unlockAudio: unlockAudio,
preloadServerVoice: preloadServerVoice,
preloadGreeting: preloadGreeting,
speakGreeting: speakGreeting,
staticPhraseUrl: staticPhraseUrl,
classifyVoice: classifyVoice,
pickVoice: pickVoice,
voiceTuning: voiceTuning,
VOICE_PROFILES: VOICE_PROFILES,
getVoiceProfile: currentVoiceProfile,
setVoiceProfile: setVoiceProfile,
setContinuous: setContinuous,
isContinuous: isContinuous,
isContinuousActive: function () { return continuousActive; },
setMuted: setMuted,
isMuted: function () { return muted; },
endSession: endSession,
isListening: function () { return listening; },
isSpeaking: function () { return speaking; },
recognitionSupported: !!Recognition,
synthesisSupported: !!synth
};
})();
(function () {
'use strict';
var KEY = 'aimio-voice-choice';
function choice() {
try {
var saved = localStorage.getItem(KEY);
return (!saved || saved === 'ahmed') ? 'server' : saved;
} catch (e) { return 'server'; }
}
function save(value) {
try { localStorage.setItem(KEY, value); } catch (e) {   }
}
function arabicVoices() {
if (!window.speechSynthesis) return [];
return (speechSynthesis.getVoices() || []).filter(function (v) {
return v.lang && v.lang.toLowerCase().replace('_', '-').indexOf('ar') === 0;
});
}
function classify(v) {
if (window.AimioVoice && window.AimioVoice.classifyVoice) {
return window.AimioVoice.classifyVoice(v);
}
return { dialect: 'عربي', dialectOrder: 99, quality: 'عادي', isNatural: false, genderLabel: '', label: 'عربي • عادي' };
}
function savedProfile() {
var profiles = (window.AimioVoice && window.AimioVoice.VOICE_PROFILES) || {};
try {
var id = localStorage.getItem('aimio-voice-profile') || 'natural';
if (profiles[id]) return profiles[id];
} catch (e) {   }
return profiles.natural || { rate: 0.95, pitch: 0.82 };
}
var testSeq = 0, lastTestBtn = null;
function restoreTestBtn() {
if (lastTestBtn) {
lastTestBtn.disabled = false;
lastTestBtn.textContent = '▶ تجربة';
lastTestBtn = null;
}
}
function testVoice(v, btn) {
if (!window.speechSynthesis) return;
if (window.AimioVoice && window.AimioVoice.stop) window.AimioVoice.stop();
else speechSynthesis.cancel();
restoreTestBtn();
var seq = ++testSeq;
lastTestBtn = btn;
btn.disabled = true;
btn.textContent = '▶ بيجرّب...';
var profile = (window.AimioVoice && window.AimioVoice.voiceTuning)
? window.AimioVoice.voiceTuning(v, savedProfile()) : savedProfile();
var u = new SpeechSynthesisUtterance('أهلًا بيك في AIMO، أنا جاهز أساعدك.');
u.voice = v;
u.lang = v.lang || 'ar-EG';
u.rate = profile.rate;
u.pitch = profile.pitch;
u.volume = 1;
u.onend = u.onerror = function () {
if (seq === testSeq) restoreTestBtn();
};
speechSynthesis.speak(u);
}
function fillDeviceVoices() {
var box = document.getElementById('deviceVoices');
if (!box) return;
var current = choice();
var voices = arabicVoices();
box.innerHTML = '';
if (!voices.length) {
var p = document.createElement('p');
p.className = 'voices-empty';
p.textContent = 'لا توجد أصوات عربية على جهازك دلوقتي، فالردود الصوتية هتكون بأقرب صوت متاح.';
box.appendChild(p);
return;
}
var groups = {}, groupNames = [];
voices.forEach(function (v) {
var c = classify(v);
if (!groups[c.dialect]) {
groups[c.dialect] = { order: c.dialectOrder, items: [] };
groupNames.push(c.dialect);
}
groups[c.dialect].items.push({ voice: v, info: c });
});
groupNames.sort(function (a, b) { return groups[a].order - groups[b].order; });
groupNames.forEach(function (dialect) {
var items = groups[dialect].items.slice().sort(function (a, b) {
if (a.info.isNatural !== b.info.isNatural) return a.info.isNatural ? -1 : 1;
return String(a.voice.name).localeCompare(String(b.voice.name), 'ar');
});
var title = document.createElement('div');
title.className = 'voice-group-title';
title.textContent = dialect + ' (' + items.length + ')';
title.style.cssText = 'font-weight:700;margin:12px 0 6px;opacity:.9';
box.appendChild(title);
items.forEach(function (item) {
var v = item.voice, c = item.info;
var value = 'device:' + v.name + '|' + v.lang;
var row = document.createElement('div');
row.className = 'voice-row';
row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:4px 0';
var label = document.createElement('label');
label.style.cssText = 'display:flex;align-items:center;gap:6px;flex:1;cursor:pointer;min-width:0';
var radio = document.createElement('input');
radio.type = 'radio'; radio.name = 'aimioVoice'; radio.value = value;
radio.checked = current === value;
radio.onchange = function () { if (radio.checked) save(value); };
var span = document.createElement('span');
span.textContent = v.name + ' (' + v.lang + ')';
var meta = document.createElement('span');
meta.className = 'voice-meta';
meta.textContent = c.quality + (c.genderLabel ? ' • ' + c.genderLabel : '');
meta.style.cssText = 'opacity:.7;font-size:.85em;white-space:nowrap';
label.appendChild(radio); label.appendChild(span); label.appendChild(meta);
var test = document.createElement('button');
test.type = 'button';
test.className = 'voice-test';
test.textContent = '▶ تجربة';
test.title = 'اسمع الصوت ده من غير ما تغيّر اختيارك';
test.style.cssText = 'flex:none;border:1px solid currentColor;background:transparent;color:inherit;' +
'border-radius:999px;padding:2px 10px;cursor:pointer;font-size:.85em';
test.onclick = function (ev) {
if (ev) { ev.preventDefault(); ev.stopPropagation(); }
testVoice(v, test);
};
row.appendChild(label); row.appendChild(test);
box.appendChild(row);
});
});
}
function buildExtras(panel) {
if (document.getElementById('aimioVoiceExtras')) return;
var wrap = document.createElement('div');
wrap.id = 'aimioVoiceExtras';
wrap.className = 'voices-extras';
var profiles = (window.AimioVoice && window.AimioVoice.VOICE_PROFILES) || {};
var profileIds = Object.keys(profiles);
if (profileIds.length) {
var title = document.createElement('div');
title.className = 'voice-group-title';
title.textContent = 'أسلوب الصوت';
title.style.cssText = 'font-weight:700;margin:12px 0 2px;opacity:.9';
wrap.appendChild(title);
var hint = document.createElement('div');
hint.textContent = 'بيتطبق على أي صوت تختاره.';
hint.style.cssText = 'opacity:.7;font-size:.85em;margin-bottom:6px';
wrap.appendChild(hint);
var currentProfile = savedProfile().id || 'natural';
profileIds.forEach(function (id) {
var profile = profiles[id];
var label = document.createElement('label');
label.className = 'voice-profile-row';
label.style.cssText = 'display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer';
var radio = document.createElement('input');
radio.type = 'radio'; radio.name = 'aimioVoiceProfile'; radio.value = id;
radio.checked = currentProfile === id;
radio.onchange = function () {
if (!radio.checked) return;
if (window.AimioVoice && window.AimioVoice.setVoiceProfile) {
window.AimioVoice.setVoiceProfile(id);
} else {
try { localStorage.setItem('aimio-voice-profile', id); } catch (e) {   }
}
};
var span = document.createElement('span');
span.textContent = profile.label + (profile.description ? ' — ' + profile.description : '');
label.appendChild(radio); label.appendChild(span);
wrap.appendChild(label);
});
}
var contLabel = document.createElement('label');
contLabel.className = 'voice-continuous-row';
contLabel.style.cssText = 'display:flex;align-items:center;gap:6px;margin:12px 0 2px;cursor:pointer;font-weight:700';
var cont = document.createElement('input');
cont.type = 'checkbox';
cont.id = 'aimioVoiceContinuous';
cont.checked = (window.AimioVoice && window.AimioVoice.isContinuous)
? window.AimioVoice.isContinuous()
: (function () {
try { return localStorage.getItem('aimio-voice-continuous') === '1'; } catch (e) { return false; }
})();
cont.onchange = function () {
if (window.AimioVoice && window.AimioVoice.setContinuous) {
window.AimioVoice.setContinuous(cont.checked);
} else {
try { localStorage.setItem('aimio-voice-continuous', cont.checked ? '1' : '0'); } catch (e) {   }
}
};
var contSpan = document.createElement('span');
contSpan.textContent = 'محادثة صوتية مستمرة';
contLabel.appendChild(cont); contLabel.appendChild(contSpan);
wrap.appendChild(contLabel);
var contHint = document.createElement('div');
contHint.textContent = 'ابدأ بالمايك أو الشريط، وبعد رد AIMO هيسمعك تاني لوحده. ' +
'للإيقاف اضغط الشريط الصغير أو إيقاف الصوت أو شيل العلامة.';
contHint.style.cssText = 'opacity:.7;font-size:.85em;margin-bottom:6px';
wrap.appendChild(contHint);
var box = document.getElementById('deviceVoices');
if (box && box.parentNode && panel.contains(box)) box.parentNode.insertBefore(wrap, box);
else panel.appendChild(wrap);
}
function init() {
var btn = document.getElementById('voicesBtn');
var panel = document.getElementById('voicesPanel');
if (!btn || !panel) return;
buildExtras(panel);
btn.onclick = function () {
panel.hidden = !panel.hidden;
btn.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
if (!panel.hidden) fillDeviceVoices();
};
fillDeviceVoices();
if (window.speechSynthesis && speechSynthesis.onvoiceschanged !== undefined) {
var prev = speechSynthesis.onvoiceschanged;
speechSynthesis.onvoiceschanged = function () { if (prev) prev(); fillDeviceVoices(); };
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
window.AimioVoices = { choice: choice, classifyVoice: classify, testVoice: testVoice };
})();
}