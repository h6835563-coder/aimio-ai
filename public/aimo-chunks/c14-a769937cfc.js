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
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMegaEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var F = {
history:['📜','نرتب القصة زمنيًا ونفرق بين الموثق والمشهور من غير اختراع تواريخ.',[['البدايات','البدايات','من أين بدأت الحكاية وما أقدم ما نعرفه بثقة'],['الخط الزمني','الخط الزمني','ترتيب المراحل والأحداث في تسلسل واضح'],['التحولات','التحولات الكبيرة','نقاط التغير التي نقلت الموضوع من مرحلة لمرحلة'],['الأماكن','الأماكن المؤثرة','الأماكن التي ارتبطت بالتطور عبر الزمن'],['المصادر','المصادر والتحقق','كيف نتحقق من المعلومة التاريخية ومصدرها'],['المقارنات','مقارنة العصور','مقارنة الماضي بالحاضر بإنصاف'],['الخرافات','خرافات شائعة','قصص منتشرة تحتاج تدقيقًا قبل تصديقها'],['الدروس','دروس مستفادة','ما نتعلمه اليوم من هذه الرحلة']]],
basics:['🧭','نبدأ من الصفر بخطوات صغيرة واضحة وأمثلة من الحياة.',[['التعريف','التعريف البسيط','ما الموضوع أصلًا بلغة سهلة'],['الأجزاء','الأجزاء الأساسية','المكونات التي يتكون منها الموضوع'],['المصطلحات','أهم المصطلحات','الكلمات المفتاحية ومعناها'],['الخطوات','خطوات البداية','أول خطوات عملية مرتبة'],['الأمثلة','أمثلة يومية','أمثلة قريبة من حياتك'],['الأخطاء','أخطاء المبتدئين','أشهر ما يقع فيه المبتدئ وكيف يتجنبه'],['التدرج','التدرج الصحيح','كيف تتقدم مستوى بعد مستوى'],['الملخص','الملخص السريع','أهم ما يجب تذكره في نقاط']]],
terms:['📖','نشرح المصطلحات واحدًا واحدًا بمعنى واضح ومثال.',[['المصطلح','معنى المصطلح','تعريف دقيق بلغة بسيطة'],['المرادفات','مرادفات قريبة','كلمات قريبة والفرق بينها'],['الاستخدام','الاستخدام الصحيح','متى نستخدم المصطلح ومتى لا'],['الأمثلة','أمثلة تطبيقية','جمل ومواقف توضح المعنى'],['الخلط','الخلط الشائع','مصطلحات تتلخبط مع بعضها'],['الأصل','أصل الكلمة','من أين جاء المصطلح إن عُرف'],['الاختصارات','الاختصارات','اختصارات مرتبطة ومعناها'],['القاموس','قاموسك الصغير','تجميع أهم المصطلحات للمراجعة']]],
apps:['🛠️','نربط المعرفة بالتطبيق العملي في مواقف حقيقية.',[['الاستخدامات','أهم الاستخدامات','أين يفيدك الموضوع عمليًا'],['المواقف','مواقف يومية','تطبيقات قريبة من حياتك'],['الخطوات','خطوات التطبيق','تنفيذ مرتب خطوة خطوة'],['الأدوات','أدوات مساعدة','ما تحتاجه قبل أن تبدأ'],['القياس','قياس النتيجة','كيف تعرف أنك نجحت'],['التحسين','التحسين المستمر','تطوير النتيجة مرة بعد مرة'],['الحدود','حدود التطبيق','ما لا يستطيع الموضوع فعله بصراحة'],['الأمثلة','أمثلة ناجحة','نماذج تطبيق سليمة']]],
mistakes:['⚠️','نرصد الأخطاء الشائعة وسببها وعلاجها بهدوء.',[['الخطأ الأشهر','الخطأ الأشهر','أكثر خطأ يتكرر عند الناس'],['الأسباب','أسباب الخطأ','لماذا يحدث هذا الخطأ أصلًا'],['العلامات','علامات مبكرة','كيف تلاحظ الخطأ قبل أن يكبر'],['العلاج','العلاج العملي','خطوات تصحيح مجربة بالمنطق'],['الوقاية','الوقاية','عادات تمنع تكرار الخطأ'],['الخرافات','خرافات مضللة','معلومات منتشرة غير دقيقة'],['الأمثلة','أمثلة واقعية','مواقف توضح الخطأ وتصحيحه'],['القائمة','قائمة مراجعة','فحص سريع قبل التنفيذ']]],
plan:['🗓️','خطة تعلم متدرجة بأهداف صغيرة قابلة للقياس.',[['الهدف','تحديد الهدف','ماذا تريد أن تصل إليه بالضبط'],['المستوى','معرفة مستواك','نقطة البداية الحقيقية'],['الجدول','جدول أسبوعي','توزيع وقت واقعي'],['المصادر','مصادر التعلم','اختيار مصادر موثوقة مناسبة'],['التدريب','التدريب اليومي','تمارين قصيرة منتظمة'],['المراجعة','المراجعة','تثبيت ما تعلمته'],['القياس','قياس التقدم','اختبارات صغيرة لقياس مستواك'],['الاستمرار','الاستمرارية','كيف لا تنقطع بعد الحماس الأول']]],
questions:['❓','أسئلة متكررة وإجاباتها المختصرة الواضحة.',[['السؤال الأشهر','السؤال الأشهر','أكثر ما يسأله الناس'],['للمبتدئ','أسئلة المبتدئين','بدايات بلا تعقيد'],['للمتقدم','أسئلة متقدمة','تفاصيل أعمق'],['المقارنات','أسئلة المقارنة','الفرق بين الخيارات'],['الأخطاء','أسئلة الأخطاء','ماذا لو حدث كذا'],['التكلفة','أسئلة التكلفة توعية','عوامل التكلفة من غير أسعار حية'],['الوقت','أسئلة الوقت','كم يحتاج الأمر تقريبًا'],['الخلاصة','الخلاصة','أهم إجابة في سطرين']]],
compare:['⚖️','نقارن بمعايير واضحة من غير انحياز أو إعلان.',[['المعايير','معايير المقارنة','على أي أساس نقارن'],['المميزات','المميزات','نقاط القوة لكل خيار'],['العيوب','العيوب','نقاط الضعف بصراحة'],['المناسب','المناسب لمن','أي خيار يناسب أي شخص'],['التكلفة','عامل التكلفة','التكلفة النسبية من غير سعر حي'],['الجودة','عامل الجودة','كيف نحكم على الجودة'],['القرار','اتخاذ القرار','خطوات اختيار واثق'],['الخلاصة','خلاصة المقارنة','النتيجة في نقاط']]],
safety:['🦺','سلامة أولًا: وقاية وعادات آمنة وتنبيهات واضحة.',[['المخاطر','المخاطر المحتملة','ما الذي يجب الحذر منه'],['الوقاية','الوقاية','خطوات تقلل الخطر'],['المعدات','معدات السلامة','ما يلزم لحمايتك'],['العادات','عادات آمنة','سلوك يومي آمن'],['الطوارئ','عند الطوارئ','تصرف أولي سليم وطلب مساعدة مختصة'],['الأطفال','سلامة الأطفال','احتياطات خاصة بالصغار'],['الخرافات','خرافات خطرة','معلومات سلامة غير صحيحة'],['القائمة','قائمة فحص','مراجعة سلامة سريعة']]],
future:['🔮','ننظر للمستقبل باحتمالات معلنة لا وعود مؤكدة.',[['الاتجاهات','الاتجاهات الحالية','إلى أين يتحرك الموضوع الآن'],['التقنيات','تقنيات قادمة','جديد قد يغير الصورة'],['الفرص','الفرص','أين توجد فرص حقيقية'],['التحديات','التحديات','عقبات متوقعة'],['المهارات','مهارات المستقبل','ما يستحق أن تتعلمه'],['السيناريوهات','سيناريوهات محتملة','احتمالات لا تنبؤات مؤكدة'],['الاستعداد','الاستعداد','خطوات تجهيز من اليوم'],['الخلاصة','الخلاصة','أهم ما تراقبه']]],
rules:['📏','القواعد الأساسية بلغة بسيطة وأمثلة.',[['الهدف','هدف اللعبة أو النشاط','ما المطلوب تحقيقه'],['البداية','طريقة البدء','كيف تبدأ بشكل صحيح'],['النقاط','حساب النقاط','كيف تُحتسب النتيجة'],['الأخطاء','الأخطاء والمخالفات','ما يوقف اللعب أو يخصم نقاطًا'],['الأدوار','الأدوار','دور كل مشارك'],['الوقت','الوقت والجولات','تقسيم زمن النشاط'],['الفوز','شرط الفوز','متى تنتهي المنافسة'],['الروح','الروح الرياضية','احترام المنافس والحكم']]],
training:['🏋️','تدريب متدرج آمن يناسب مستواك من غير مبالغة.',[['الإحماء','الإحماء','تجهيز الجسم أو الذهن قبل البدء'],['الأساسيات','تدريب الأساسيات','إتقان الحركات أو المهارات الأولى'],['التدرج','التدرج في الحمل','زيادة الجهد ببطء'],['الراحة','الراحة والاستشفاء','النوم والراحة جزء من التدريب'],['التغذية','التغذية توعية','أكل وشرب يدعمان الجهد عمومًا'],['الإصابات','تجنب الإصابات توعية','علامات تستدعي التوقف ومراجعة مختص'],['القياس','قياس التقدم','أرقام تتابع بها تطورك'],['الخطة','خطة أسبوعية','جدول تدريب واقعي']]],
equipment:['🎒','اختيار المعدات المناسبة والعناية بها من غير أسعار حية.',[['الأساسي','المعدات الأساسية','ما لا غنى عنه للبداية'],['الاختياري','معدات اختيارية','إضافات مفيدة لاحقًا'],['المقاس','المقاس المناسب','اختيار مقاس مريح وآمن'],['الخامة','الخامات','فرق الخامات وعمرها'],['العناية','العناية والتخزين','حفظ المعدات أطول فترة'],['السلامة','فحص السلامة','تأكد قبل كل استخدام'],['البدائل','بدائل اقتصادية','خيارات أبسط تؤدي الغرض'],['القائمة','قائمة تجهيز','مراجعة قبل الخروج']]],
habitat:['🌍','أين يعيش أو ينمو وكيف يتأقلم مع بيئته.',[['الموطن','الموطن الطبيعي','أماكن الانتشار والبيئة المناسبة'],['المناخ','المناخ المناسب','حرارة ورطوبة ومواسم'],['المأوى','المأوى','أين يختبئ أو يستقر'],['التأقلم','التأقلم','كيف يتعامل مع بيئته'],['الانتشار','الانتشار','أين يوجد أكثر وأين يندر'],['التهديدات','تهديدات البيئة','ما يهدد موطنه'],['الحماية','حماية الموطن','دور الإنسان في الحفاظ عليه'],['الملاحظة','الملاحظة الآمنة','مشاهدة من غير إزعاج']]],
food:['🍽️','ماذا يأكل أو يحتاج غذائيًا بتوازن ومن غير إفراط.',[['الغذاء الأساسي','الغذاء الأساسي','أهم ما يعتمد عليه'],['التنوع','التنوع الغذائي','لماذا التنوع مهم'],['الكمية','الكمية المناسبة','تقدير عام يختلف حسب الحالة'],['الماء','الماء والترطيب','أهمية الماء اليومية'],['الممنوعات','ممنوعات خطرة','ما يجب تجنبه تمامًا'],['المواسم','تغير المواسم','اختلاف الغذاء عبر السنة'],['العلامات','علامات سوء التغذية توعية','مؤشرات تستدعي مختصًا'],['النصائح','نصائح عملية','عادات غذائية سليمة']]],
behavior:['👀','سلوك وعادات وتواصل بلغة ملاحظة هادئة.',[['العادات','العادات اليومية','روتين النشاط والراحة'],['التواصل','التواصل','كيف يعبر ويتفاعل'],['الاجتماعي','السلوك الاجتماعي','علاقته بمن حوله'],['اللعب','اللعب والاستكشاف','دور اللعب في التعلم'],['الخوف','الخوف والتوتر','علامات القلق والتعامل الهادئ'],['التعلم','قابلية التعلم','كيف يتعلم بالتكرار والمكافأة'],['الحدود','احترام الحدود','مساحة آمنة للجميع'],['الملاحظة','ملاحظة ذكية','تسجيل السلوك لفهمه']]],
breeding:['🐣','تكاثر ورعاية صغار بمسؤولية وتوعية.',[['الموسم','موسم التكاثر','متى يحدث غالبًا'],['الحمل','الحمل أو الحضانة','مدة ومراحل عامة'],['الصغار','رعاية الصغار','احتياجات البداية'],['الفطام','الفطام والاستقلال','متى يعتمد على نفسه'],['المسؤولية','المسؤولية','التزام طويل قبل أي خطوة'],['المخاطر','مخاطر صحية توعية','علامات تستدعي بيطريًا أو مختصًا'],['الأخلاق','أخلاقيات التربية','لا إنتاج بلا قدرة على الرعاية'],['البدائل','بدائل مسؤولة','التبني والرعاية بدل التكاثر العشوائي']]],
protection:['🛡️','حماية وحفاظ على التوازن البيئي بوعي.',[['الأهمية','الأهمية البيئية','دوره في التوازن الطبيعي'],['التهديدات','التهديدات','صيد وتلوث وفقد موطن'],['القوانين','قوانين الحماية توعية','حماية قانونية عامة تختلف بالمكان'],['المحميات','المحميات','دور المناطق المحمية'],['دورك','دورك الشخصي','تصرفات بسيطة مؤثرة'],['التوعية','نشر التوعية','تعليم غيرك من غير مبالغة'],['الإبلاغ','الإبلاغ عن الأذى','جهات مختصة عند الخطر'],['الأمل','قصص نجاح','جهود حماية أثمرت']]],
care:['🤲','رعاية يومية مسؤولة وصحة عامة بتوعية.',[['الروتين','روتين الرعاية','احتياجات يومية وأسبوعية'],['النظافة','النظافة','بيئة نظيفة وآمنة'],['الصحة','متابعة الصحة توعية','علامات تستدعي مختصًا'],['اللعب','اللعب والتحفيز','نشاط ذهني وجسدي'],['الأمان','بيئة آمنة','إبعاد المخاطر المنزلية'],['التكلفة','تكلفة الرعاية توعية','التزام مالي من غير أسعار حية'],['الوقت','الوقت المطلوب','مسؤولية زمنية حقيقية'],['الحب','رعاية بحب','صبر وملاحظة واحترام']]],
types:['🧩','الأنواع والتصنيفات والفرق بينها.',[['التصنيف','التصنيف العام','كيف تُقسم الأنواع'],['الأشهر','الأنواع الأشهر','ما يعرفه أغلب الناس'],['النادر','الأنواع النادرة','أقل انتشارًا'],['الفروق','الفروق الأساسية','شكل وحجم وسلوك'],['الاختيار','اختيار المناسب','أي نوع يناسب هدفك'],['الأسماء','الأسماء الشائعة','أسماء محلية وعلمية'],['الخلط','خلط الأنواع','أنواع تتشابه كثيرًا'],['القائمة','قائمة سريعة','ملخص الأنواع في نقاط']]],
geography:['🗺️','موقع وطبيعة ومدن وأنهار وجبال بوصف عام.',[['الموقع','الموقع','أين يقع وما حوله'],['الطبيعة','الطبيعة','جبال وسهول وسواحل'],['المدن','أهم المدن','مدن بارزة ودورها'],['الماء','أنهار وبحار','مصادر الماء حوله'],['المناخ','المناخ','طقس عام عبر المواسم'],['السكان','السكان','توزيع الناس والكثافة'],['الخرائط','قراءة الخريطة','اتجاهات ومسافات تقريبية'],['الزيارة','أماكن تستحق المعرفة','معالم جغرافية مشهورة']]],
culture:['🎭','عادات وفنون ولغة وذوق عام باحترام التنوع.',[['العادات','العادات','مناسبات وطقوس اجتماعية'],['الفنون','الفنون','موسيقى ورسم وحرف'],['اللغة','اللغة واللهجة','كلمات وتعبيرات محلية'],['الأكل','ثقافة الأكل','أطباق وعادات مائدة'],['الملابس','الملابس التقليدية','زي يعبر عن الهوية'],['الأعياد','الأعياد والمناسبات','احتفالات عامة'],['الآداب','آداب التعامل','احترام العادات المحلية'],['التنوع','التنوع الثقافي','اختلاف المناطق داخل المكان']]],
travel:['✈️','تخطيط رحلة هادئة من غير أسعار أو حجوزات حية.',[['التخطيط','تخطيط الرحلة','أيام ومسار واقعي'],['الأماكن','أماكن الزيارة','معالم تستحق الوقت'],['التنقل','التنقل الداخلي','وسائل حركة عامة'],['الإقامة','اختيار الإقامة توعية','معايير اختيار من غير حجز'],['الأكل','تجربة الأكل','أطباق محلية آمنة'],['الأمان','أمان السفر','احتياطات عامة'],['الحقيبة','تجهيز الحقيبة','قائمة خفيفة ذكية'],['الآداب','آداب الزيارة','احترام المكان وأهله']]],
cuisine:['🍲','مطبخ ونكهات وأطباق مشهورة وآداب مائدة.',[['الأطباق','أطباق مشهورة','أشهر ما يقدم'],['النكهات','النكهات الأساسية','توابل ومكونات مميزة'],['المكونات','مكونات محلية','خامات البيئة'],['المناسبات','أكل المناسبات','أطباق الاحتفالات'],['المشروبات','مشروبات تقليدية','ما يقدم مع الأكل'],['الحلويات','حلويات','نهاية حلوة للمائدة'],['الآداب','آداب المائدة','عادات تقديم وضيافة'],['التجربة','تجربة آمنة','تذوق بحذر وحساسية']]],
landmarks:['🏛️','معالم مشهورة وقيمتها التاريخية والثقافية.',[['الأشهر','المعلم الأشهر','رمز المكان الأول'],['التاريخي','معالم تاريخية','شواهد الماضي'],['الطبيعي','معالم طبيعية','جمال من صنع الطبيعة'],['الثقافي','معالم ثقافية','متاحف ومسارح ومكتبات'],['الزيارة','آداب الزيارة','احترام المكان والتصوير'],['الوقت','أفضل وقت معرفي','مواسم ألطف عمومًا'],['القصص','قصص المعالم','حكايات مرتبطة بها'],['الحفاظ','الحفاظ عليها','لا تترك أثرًا سيئًا']]],
skills:['🎯','مهارات أساسية وتطويرها بالممارسة.',[['المهارة الأولى','المهارة الأهم','حجر الأساس'],['التواصل','مهارة التواصل','كلام واستماع واضح'],['التنظيم','التنظيم','ترتيب وقت ومهام'],['حل المشكلات','حل المشكلات','تفكير هادئ خطوة خطوة'],['الأدوات الرقمية','أدوات رقمية','تقنية تساعد في العمل'],['التعلم','تعلم مستمر','تحديث المهارة دائمًا'],['القياس','قياس المهارة','كيف تعرف تقدمك'],['التدريب','تدريب عملي','ممارسة قصيرة منتظمة']]],
workday:['💼','يوم عمل واقعي ومهام ومسؤوليات.',[['البداية','بداية اليوم','تجهيز وترتيب أولويات'],['المهام','المهام الأساسية','قلب العمل اليومي'],['التعامل','التعامل مع الناس','عملاء وزملاء'],['الضغط','ضغط العمل','إدارة وقت الذروة'],['الأدوات','أدوات اليوم','ما يستخدمه باستمرار'],['الأمان','أمان العمل','سلامة مهنية عامة'],['النهاية','نهاية اليوم','تسليم وتوثيق'],['التطور','تطور المسار','خطوات مهنية قادمة']]],
ethics:['🤝','أخلاقيات ومسؤولية وثقة في التعامل.',[['الأمانة','الأمانة','صدق في القول والعمل'],['السرية','حفظ الأسرار','خصوصية من تتعامل معهم'],['الجودة','إتقان العمل','جودة قبل سرعة'],['العدل','العدل','معاملة منصفة'],['المسؤولية','تحمل المسؤولية','اعتراف بالخطأ وتصحيحه'],['الاحترام','الاحترام','كرامة كل شخص'],['البيئة','مسؤولية بيئية','تقليل الضرر والهدر'],['الثقة','بناء الثقة','سمعة تبنى ببطء']]],
health:['🩺','توعية صحية عامة فقط، والتشخيص والعلاج عند الطبيب.',[['الوقاية','الوقاية','عادات تقلل الخطر عمومًا'],['الأعراض','أعراض تستدعي انتباهًا توعية','علامات لا تُهمل'],['الفحوصات','فحوصات دورية توعية','متابعة مع مختص'],['العادات','عادات صحية','نوم وحركة وأكل متوازن'],['الخرافات','خرافات صحية','معلومات منتشرة بلا دليل'],['الطوارئ','علامات طارئة','طلب إسعاف فورًا عند الخطر'],['الأدوية','الأدوية توعية','لا جرعات ولا وصفات من هنا'],['المتابعة','المتابعة','تسجيل ومراجعة دورية']]],
money:['💰','توعية مالية عامة، بلا ضمان ربح ولا نصيحة استثمار شخصية.',[['الميزانية','الميزانية','دخل ومصروف بوعي'],['الادخار','الادخار','احتياطي طوارئ أولًا'],['المخاطر','المخاطر','كل مكسب محتمل له خطر'],['الديون','الديون توعية','حذر من الاقتراض الاستهلاكي'],['النصب','علامات النصب','وعود ربح سريع مضمون'],['الرسوم','الرسوم الخفية','اقرأ الشروط جيدًا'],['التنويع','التنويع توعية','لا تضع كل شيء في مكان واحد'],['القرار','قرار هادئ','لا قرار مالي تحت ضغط']]],
maintenance:['🔧','صيانة وقائية بسيطة ومتى تستدعي فنيًا مختصًا.',[['الفحص','فحص دوري','ملاحظة مبكرة للأعطال'],['التنظيف','تنظيف آمن','نظافة تطيل العمر'],['الأصوات','أصوات غريبة','علامات تحذير'],['القطع','قطع تستهلك','ما يتبدل مع الوقت'],['الأمان','أمان الصيانة','فصل طاقة وحذر'],['الفني','متى تستدعي فنيًا','حدود العمل بنفسك'],['التكلفة','تكلفة تقريبية توعية','عوامل من غير سعر حي'],['السجل','سجل صيانة','تدوين التواريخ والأعمال']]],
cleaning:['🧽','تنظيف آمن فعال من غير خلط مواد خطرة.',[['الأدوات','أدوات التنظيف','أساسيات بسيطة'],['الطريقة','طريقة صحيحة','خطوات مرتبة'],['المواد','مواد آمنة','حذر من الخلط الكيميائي'],['البقع','إزالة البقع','تعامل حسب نوع البقعة'],['التهوية','التهوية','هواء نقي أثناء التنظيف'],['الجدول','جدول تنظيف','قليل منتظم أفضل'],['الأخطاء','أخطاء تنظيف','ما يتلف الأسطح'],['التخزين','تخزين المواد','بعيدًا عن الأطفال']]],
choice:['🛒','اختيار واعٍ بمعايير، من غير أسعار أو شراء حي.',[['الاحتياج','تحديد الاحتياج','ماذا تحتاج فعلًا'],['المقاس','المقاس والمساحة','قياس قبل الاختيار'],['الجودة','علامات الجودة','خامة وتشطيب وضمان'],['الطاقة','استهلاك الطاقة','كفاءة توفر لاحقًا'],['الصيانة','سهولة الصيانة','قطع وخدمة متاحة'],['الأمان','معايير الأمان','سلامة الاستخدام'],['المقارنة','مقارنة هادئة','جدول مميزات وعيوب'],['القرار','قرار نهائي','لا شراء متسرع']]],
repair:['🛠️','إصلاحات بسيطة آمنة وحدود واضحة للمختص.',[['التشخيص','تشخيص العطل','أعراض وسبب محتمل'],['الأدوات','أدوات لازمة','تجهيز قبل الفك'],['الأمان','أمان أولًا','فصل كهرباء وماء عند اللزوم'],['الخطوات','خطوات بسيطة','إصلاحات في متناول المبتدئ'],['القطع','قطع الغيار','مطابقة المقاس والنوع'],['التجربة','تجربة بعد الإصلاح','اختبار حذر'],['الفني','متى تتوقف','علامات تحتاج مختصًا'],['الوقاية','منع التكرار','سبب جذري وعلاج']]],
exercises:['✏️','تمارين متدرجة وحل بخطوات واضحة.',[['المثال','مثال محلول','نموذج خطوة خطوة'],['السهل','تمارين سهلة','بداية واثقة'],['المتوسط','تمارين متوسطة','تحدٍ مناسب'],['الصعب','تمارين صعبة','تفكير أعمق'],['الأخطاء','أخطاء الحل','أين يضيع الحل'],['الوقت','إدارة وقت الحل','سرعة مع دقة'],['المراجعة','مراجعة الإجابة','تحقق قبل التسليم'],['التحدي','تحدي الأسبوع','تمرين يجمع الأفكار']]],
review:['🔁','مراجعة ذكية تثبت المعلومة قبل الاختبار.',[['الخطة','خطة مراجعة','أيام وموضوعات'],['التلخيص','تلخيص سريع','نقاط مفتاحية'],['الأسئلة','أسئلة متوقعة','تدريب على النمط'],['الأخطاء','أخطاء سابقة','لا تكرر نفس الخطأ'],['الذاكرة','تقنيات تذكر','ربط وصور ذهنية'],['النوم','نوم قبل الاختبار','راحة تصنع فرقًا'],['الأدوات','أدوات المراجعة','بطاقات وخرائط ذهنية'],['الثقة','ثقة هادئة','استعداد بلا توتر']]],
grammar:['🔤','قواعد لغة بأمثلة قصيرة وتدريب.',[['الجملة','بناء الجملة','ترتيب الكلمات'],['الأزمنة','الأزمنة','ماضٍ وحاضر ومستقبل'],['الضمائر','الضمائر','أنا وأنت وهو'],['الأسئلة','صياغة الأسئلة','سؤال صحيح واضح'],['النفي','النفي','قول لا بشكل صحيح'],['حروف الجر','حروف الجر','في وعلى وإلى'],['الأخطاء','أخطاء قواعد','خلط شائع وتصحيحه'],['التدريب','تدريب يومي','جمل قصيرة منتظمة']]],
conversation:['💬','محادثة عملية بعبارات جاهزة ومواقف.',[['التحية','التحية','بداية مهذبة'],['التعريف','التعريف بالنفس','اسم ومهنة وبلد'],['السؤال','السؤال عن الطريق','اتجاهات وأماكن'],['التسوق','عبارات تسوق توعية','سؤال عن منتج من غير شراء'],['المطعم','في المطعم','طلب وشكر'],['الطوارئ','عبارات طوارئ','طلب مساعدة'],['الوداع','الوداع','إنهاء لطيف'],['النطق','نطق واضح','بطء ووضوح أولًا']]],
vocab:['🧠','مفردات مصنفة بالموضوع مع أمثلة.',[['الأسرة','مفردات الأسرة','أفراد العائلة'],['البيت','مفردات البيت','غرف وأثاث'],['الطعام','مفردات الطعام','أكل وشرب'],['العمل','مفردات العمل','مهن وأدوات'],['السفر','مفردات السفر','مطار وفندق'],['المشاعر','مفردات المشاعر','فرح وحزن وتعب'],['الألوان','الألوان والأعداد','أساسيات يومية'],['الحفظ','حفظ المفردات','تكرار متباعد']]],
cooking:['👨‍🍳','طهي آمن ونكهة متوازنة وخطوات واضحة.',[['المكونات','المكونات','اختيار طازج مناسب'],['التحضير','التحضير','تقطيع وترتيب قبل النار'],['النار','درجة النار','هادئة أو عالية حسب الوصفة'],['التتبيل','التتبيل','ملح وتوابل بتوازن'],['السلامة','سلامة المطبخ','سكاكين ونار ونظافة'],['النضج','علامات النضج','لون وقوام ورائحة'],['التقديم','التقديم','شكل يفتح النفس'],['الحفظ','حفظ الباقي','تبريد سريع وآمن']]],
storage:['🧊','حفظ وتخزين آمن يقلل الهدر والفساد.',[['الحرارة','درجة الحرارة','ثلاجة وفريزر بوعي'],['المدة','مدة الحفظ توعية','إرشادات عامة لا ضمان'],['التغليف','التغليف','علب محكمة ونظيفة'],['الترتيب','ترتيب التخزين','الأقدم أولًا'],['العلامات','علامات الفساد','رائحة ولون وقوام'],['التجميد','التجميد والفك','فك آمن في الثلاجة'],['الهدر','تقليل الهدر','شراء على قدر الحاجة'],['السلامة','سلامة غذاء','نظافة يدين وأسطح']]],
alternatives:['🔄','بدائل عملية عند غياب مكون أو أداة.',[['البديل الأشهر','البديل الأشهر','أقرب بديل متاح'],['النكهة','فرق النكهة','ماذا يتغير في الطعم'],['القوام','فرق القوام','تماسك وسوائل'],['الحساسية','بدائل حساسية توعية','حذر ومراجعة مختص'],['الاقتصادي','بديل اقتصادي','أبسط وأرخص نسبيًا'],['الصحي','بديل أخف توعية','تقليل دهون أو سكر'],['التجربة','تجربة صغيرة','كمية قليلة أولًا'],['القائمة','قائمة بدائل','مرجع سريع']]],
art:['🎨','فن وتقنية وتذوق بخطوات ممتعة.',[['الأدوات','أدوات الفن','خامات البداية'],['التقنية','التقنية الأساسية','حركة يد صحيحة'],['الألوان','الألوان','تناسق وتباين'],['التكوين','التكوين','توازن عناصر العمل'],['التدريب','تدريب يومي','رسم أو عزف قصير'],['الأسلوب','الأسلوب الشخصي','بصمتك الخاصة'],['النقد','نقد بناء','ملاحظة بلا إحباط'],['العرض','عرض العمل','تقديم يليق به']]],
sport:['🏅','رياضة ومنافسة وروح جميلة بسلامة.',[['اللياقة','اللياقة المطلوبة','قوة وتحمل ومرونة'],['المهارات','مهارات أساسية','حركات تصنع الفرق'],['الخطط','خطط لعب','تفكير قبل حركة'],['البطولات','بطولات توعية','منافسات من غير نتائج حية'],['الأبطال','صفات الأبطال','انضباط وصبر'],['الإصابات','إصابات شائعة توعية','وقاية ومراجعة مختص'],['التغذية','تغذية رياضية توعية','طاقة وماء عمومًا'],['المشجع','ثقافة المشجع','تشجيع محترم']]],
general:['✨','شرح مبسط منظم بلا مبالغة.',[['الفكرة','الفكرة الأساسية','قلب الموضوع'],['الأجزاء','الأجزاء','مكونات رئيسية'],['الأمثلة','أمثلة','توضيح قريب'],['الخطوات','خطوات عملية','تنفيذ مرتب'],['الأخطاء','أخطاء شائعة','تجنبها مبكرًا'],['المقارنة','مقارنة سريعة','فرق عن البدائل'],['النصائح','نصائح ذهبية','خلاصة خبرة'],['الملخص','الملخص','أهم النقاط']]]
};
function digits(s){return String(s||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);});}
function norm(s){return digits(s).replace(/[ً-ٰٟـ]/g,'').replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g,' ').replace(/\s+/g,' ').trim().toLowerCase();}
function arNum(str){return String(str).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}).replace(/\./g,'٫');}
function int(x){var v=String(Math.round(x));var neg=v[0]==='-';if(neg)v=v.slice(1);v=v.replace(/\B(?=(\d{3})+(?!\d))/g,'٬');return (neg?'-':'')+arNum(v);}
function num(x){var r=Math.round(x*100)/100;var parts=String(r).split('.');return int(parseFloat(parts[0]))+(parts[1]?'٫'+arNum(parts[1]):'');}
function guardLine(g){
if(g===1)return '⚠️ توعية عامة فقط: لا تشخيص ولا جرعات ولا علاج هنا، والطبيب هو المرجع لحالتك.';
if(g===2)return '⚠️ توعية مالية عامة: لا ضمان ربح ولا نصيحة استثمار شخصية، واحذر وعود الربح السريع.';
if(g===3)return '⚠️ توعية قانونية عامة تختلف حسب البلد، والمحامي المختص هو المرجع لقضيتك.';
return 'مفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function create(tuple){
var slug=tuple[0], name=tuple[1], facet=tuple[2], guard=tuple[3]||0;
var f=F[facet]||F.general, EM=f[0], intro=f[1], concepts=f[2];
var DATA={slug:slug,name:name,trigger:name,emoji:EM,intro:intro,facet:facet,guard:guard,
concepts:concepts,calcExample:'لو جبت 14 من 20 في '+name+'، يبقى المعدل 14 ÷ 20 = 70٪.'};
var QUIZ=concepts.map(function(c){return ['في مجال «'+name+'»، أي مفهوم يركز على: '+c[2]+'؟',c[0]];})
.concat([['لو جبت 14 من 20، النسبة كام في المية؟','70'],
[guard===1?'لو الأعراض شديدة أو خطرة، أول خطوة صح إيه؟':guard===2?'لو حد وعدك بربح سريع مضمون، ده علامة إيه؟':'قبل ما تبدأ أي خطوة، أهم حاجة تراجعها إيه؟',
guard===1?'الطبيب':guard===2?'النصب':'السلامة']]);
function menu(){
return EM+' أدوات '+name+' (محلية تعليمية):\n'+intro+'\n'+
'اسألني عن أي مفهوم، زي: «يعني إيه '+concepts[0][0]+' في '+name+'؟»\nالمفاهيم:\n'+
concepts.map(function(c){return '• '+c[1];}).join('\n')+'\n'+
'حسابات: «نسبة 14 من 20 كام في '+name+'» و«احسب مجموع 6 في 7 في '+name+'» و«متوسط 10 و20 و30 في '+name+'»\n'+
'مثال: '+DATA.calcExample+'\n• «اختبار '+name+'» لعشر أسئلة\n'+guardLine(guard);
}
function detect(raw,session){
var t=norm(raw); if(!t)return null;
var qkey=slug+'Quiz', TRIG=norm(name);
if(session&&session[qkey]){
var quiz=session[qkey],cur=QUIZ[quiz.index];
var ok=cur&&String(cur[1]).split('/').some(function(a){return norm(a)&&t.indexOf(norm(a))!==-1;});
if(!ok&&/(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)){session[qkey]=null;
return EM+' وقفنا الاختبار. نتيجتك لحد دلوقتي '+int(quiz.score)+' من '+int(quiz.index)+'. قول «اختبار '+name+'» لو عايز تبدأ من جديد.';}
var fb=ok?'✅ صح!':'❌ مش بالظبط، الإجابة: '+cur[1]+'.';
if(ok)quiz.score++; quiz.index++;
if(quiz.index>=QUIZ.length){var fs=quiz.score;session[qkey]=null;
return fb+'\n🏁 خلص الاختبار! نتيجتك '+int(fs)+' من '+int(QUIZ.length)+'.'+(fs>=8?' مستوى نجم 🏆':fs>=5?' كويس، كمل 💪':' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا '+EM);}
return fb+'\nالسؤال '+int(quiz.index+1)+' من '+int(QUIZ.length)+': '+QUIZ[quiz.index][0];
}
if(t.indexOf('ادوات '+TRIG)!==-1||t.indexOf('مساعد '+TRIG)!==-1||t.indexOf('اشرح '+TRIG)!==-1||t.indexOf('اشرحلي '+TRIG)!==-1||t.indexOf('علمني '+TRIG)!==-1||t.indexOf('عرفني علي '+TRIG)!==-1||t.indexOf('كلمني عن '+TRIG)!==-1||t.indexOf('يعني ايه '+TRIG)!==-1||t.indexOf('ما هو '+TRIG)!==-1||t.indexOf('ما هي '+TRIG)!==-1||t.indexOf('ايه هي '+TRIG)!==-1||t.indexOf('ايه هو '+TRIG)!==-1||t.indexOf('شنو هي '+TRIG)!==-1||t.indexOf('شنو هو '+TRIG)!==-1||t.indexOf('شو هي '+TRIG)!==-1||t.indexOf('شو هو '+TRIG)!==-1||t.indexOf('ايش هي '+TRIG)!==-1||t.indexOf('ايش هو '+TRIG)!==-1||t.indexOf('شناهي '+TRIG)!==-1||t.indexOf('وريني '+TRIG)!==-1||t.indexOf('خبرني عن '+TRIG)!==-1||t.indexOf('احكيلي عن '+TRIG)!==-1||t.indexOf('احجيلي عن '+TRIG)!==-1||t.indexOf('قولي علي '+TRIG)!==-1||t.indexOf('اشرح لي '+TRIG)!==-1||t.indexOf('اشرح ليا '+TRIG)!==-1)return menu();
if(t.indexOf('اختبار '+TRIG)!==-1||t.indexOf('اختبرني في '+TRIG)!==-1||t.indexOf('اختبرني '+TRIG)!==-1||t.indexOf('امتحني في '+TRIG)!==-1||t.indexOf('امتحني '+TRIG)!==-1||t.indexOf('اسالني في '+TRIG)!==-1||t.indexOf('اسالني '+TRIG)!==-1){
if(session)session[qkey]={index:0,score:0};
return EM+' يلا بينا! اختبار '+name+' من '+int(QUIZ.length)+' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من '+int(QUIZ.length)+': '+QUIZ[0][0];}
if(t.indexOf(TRIG)===-1)return null;
if(/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t))return null;
if(/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t))return null;
if(/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t))return null;
if(/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t))return null;
if(guard===1&&/(شخصني|تشخيص حالتي|جرعه|جرعة|اكتبلي دوا|وصفه علاج|علاجي ايه)/.test(t))
return '⚠️ سلامتك أهم حاجة: أنا أقدم توعية عامة في «'+name+'» بس، ومقدرش أشخص حالتك أو أحدد جرعة أو علاج. راجع طبيبًا مختصًا، ولو الأعراض شديدة أو مفاجئة اطلب إسعافًا فورًا.';
if(guard===2&&/(اضمن|ضمان ربح|استثمر فين|اكسب بسرعه|ربح مضمون)/.test(t))
return '⚠️ مفيش ربح مضمون يا صديقي، وأي وعد بكسب سريع مضمون علامة نصب. أنا أقدم توعية عامة في «'+name+'» بس، وقرارك المالي يحتاج دراسة ومختصًا موثوقًا.';
if(/(يعني ايه|اشرح|ما هو|ما هي|مفهوم)/.test(t)){
var tc0=t.split('في '+TRIG).join(' ');
for(var j0=0;j0<concepts.length;j0++){
if(tc0.indexOf(norm(concepts[j0][0]))!==-1)
return EM+' '+concepts[j0][1]+' في '+name+'\n'+concepts[j0][2]+'. '+intro+'\n'+guardLine(guard);}
}
var pm=t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if(pm&&/(نسبه|كام في الميه|٪|%)/.test(t)){var pa=parseFloat(pm[1]),pb=parseFloat(pm[2]);
if(pb===0)return EM+' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM+' النسبة = '+num(pa)+' ÷ '+num(pb)+' = '+num(pa/pb*100)+'٪ (حساب من أرقامك انت).';}
if(/متوسط/.test(t.split('بمستوي متوسط').join(' '))){var nums=(t.match(/\d+(?:\.\d+)?/g)||[]).map(parseFloat);
if(nums.length>=2){var sum=nums.reduce(function(s,x){return s+x;},0);
return EM+' المتوسط = ('+nums.map(num).join(' + ')+') ÷ '+int(nums.length)+' = '+num(sum/nums.length)+' (حساب من أرقامك انت).';}
if(/(^|\s)(احسب|كام|حساب)(\s|$)/.test(t))return EM+' قولي الأرقام، زي: «متوسط 10 و20 و30 في '+name+'».';}
var mm=t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if(mm&&/(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t))
return EM+' المجموع = '+num(parseFloat(mm[1]))+' × '+num(parseFloat(mm[2]))+' = '+num(parseFloat(mm[1])*parseFloat(mm[2]))+' (حساب من أرقامك انت، مش سعر حي).';
var dm=t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if(dm&&/الفرق/.test(t))return EM+' الفرق بين '+num(parseFloat(dm[1]))+' و'+num(parseFloat(dm[2]))+' = '+num(Math.abs(parseFloat(dm[1])-parseFloat(dm[2])))+'.';
var tc=t.split('في '+TRIG).join(' ');
for(var j=0;j<concepts.length;j++){
if(tc.indexOf(norm(concepts[j][0]))!==-1&&/(يعني ايه|اشرح|ما هو|ما هي|ايه|مفهوم|كلمني)/.test(t))
return EM+' '+concepts[j][1]+' في '+name+'\n'+concepts[j][2]+'. '+intro+'\n'+guardLine(guard);}
if(/(يعني ايه|اشرح|كلمني|علمني|عرفني|ادوات|مساعد|شنو|شو هي|شو هو|ايش|شناهي|وريني|خبرني|احكيلي|احجيلي|بغيت|بدي اعرف|داير اعرف|اشتي اعرف|ابغي اعرف|ابي اعرف|اريد اعرف|عايز اعرف)/.test(t))return menu();
return null;
}
return {detect:detect,menu:menu,CONCEPTS:concepts,QUIZ:QUIZ,DATA:DATA};
}
return {create:create,norm:norm,FACETS:Object.keys(F)};
});
}
{
(function(root){var d=[["mega0001","قواعد الكريكيت","rules",0],["mega0002","قواعد الرغبي","rules",0],["mega0003","قواعد هوكي الجليد","rules",0],["mega0004","قواعد هوكي الميدان","rules",0],["mega0005","قواعد الجمباز","rules",0],["mega0006","قواعد المصارعة","rules",0],["mega0007","قواعد الجودو","rules",0],["mega0008","قواعد التايكوندو","rules",0],["mega0009","قواعد الغوص","rules",0],["mega0010","قواعد التجديف","rules",0],["mega0011","قواعد ألعاب القوى","rules",0],["mega0012","قواعد الترايثلون","rules",0],["mega0013","قواعد البيسبول","rules",0],["mega0014","قواعد كرة القدم الأمريكية","rules",0],["mega0015","قواعد اللاكروس","rules",0],["mega0016","قواعد الدومينو","rules",0],["mega0017","قواعد طاولة الزهر","rules",0],["mega0018","قواعد الكوتشينة","rules",0],["mega0019","قواعد الكلمات المتقاطعة","rules",0],["mega0020","قواعد مكعب روبيك","rules",0],["mega0021","صيانة تنظيف المنزل","maintenance",0],["mega0022","صيانة تنظيم وترتيب البيت","maintenance",0],["mega0023","صيانة الديكور الداخلي","maintenance",0],["mega0024","صيانة السباكة","maintenance",0],["mega0025","صيانة الكهرباء المنزلية","maintenance",0],["mega0026","صيانة النجارة","maintenance",0],["mega0027","صيانة الحدادة واللحام","maintenance",0],["mega0028","صيانة التكييف والتبريد","maintenance",0],["mega0029","صيانة الأجهزة المنزلية","maintenance",0],["mega0030","صيانة غسيل وكي الملابس","maintenance",0],["mega0031","صيانة التخزين والتعبئة","maintenance",0],["mega0032","صيانة نقل العفش","maintenance",0],["mega0033","صيانة أمن المنزل","maintenance",0],["mega0034","صيانة إضاءة المنزل","maintenance",0],["mega0035","صيانة الستائر والمفروشات","maintenance",0],["mega0036","صيانة السجاد","maintenance",0],["mega0037","صيانة تصميم المطابخ","maintenance",0],["mega0038","صيانة تجديد الحمامات","maintenance",0],["mega0039","صيانة البلكونة والنباتات الداخلية","maintenance",0],["mega0040","صيانة العزل الحراري والصوتي","maintenance",0],["mega0041","صيانة الحلويات","maintenance",0],["mega0042","حفظ المخبوزات والعجائن","storage",0],["mega0043","حفظ التوابل والبهارات","storage",0],["mega0044","حفظ حفظ الأغذية","storage",0],["mega0045","حفظ المطبخ الصحي","storage",0],["mega0046","حفظ وصفات الأطفال","storage",0],["mega0047","حفظ الشواء والمشويات","storage",0],["mega0048","حفظ الأسماك والمأكولات البحرية","storage",0],["mega0049","حفظ اللحوم","storage",0],["mega0050","حفظ الخضار والفاكهة","storage",0],["mega0051","حفظ الأجبان والألبان","storage",0],["mega0052","حفظ البيض","storage",0],["mega0053","حفظ الأرز والمكرونة","storage",0],["mega0054","حفظ الشوربات","storage",0],["mega0055","حفظ السلطات","storage",0],["mega0056","حفظ الصوصات","storage",0],["mega0057","حفظ البيتزا","storage",0],["mega0058","حفظ البرجر والساندويتشات","storage",0],["mega0059","حفظ الآيس كريم","storage",0],["mega0060","حفظ الشوكولاتة","storage",0],["mega0061","وقاية الأسنان","health",1],["mega0062","وقاية العيون","health",1],["mega0063","وقاية النوم","health",1],["mega0064","وقاية التغذية","health",1],["mega0065","وقاية الفيتامينات والمعادن","health",1],["mega0066","وقاية ضغط الدم","health",1],["mega0067","وقاية السكري","health",1],["mega0068","وقاية الصحة النفسية","health",1],["mega0069","وقاية الحمل والرضاعة","health",1],["mega0070","وقاية كبار السن","health",1],["mega0071","وقاية اللقاحات","health",1],["mega0072","وقاية الحساسية","health",1],["mega0073","وقاية آلام الظهر","health",1],["mega0074","وقاية الصداع","health",1],["mega0075","وقاية الهضم والمعدة","health",1],["mega0076","وقاية صحة القلب","health",1],["mega0077","وقاية التنفس والربو","health",1],["mega0078","وقاية العظام والمفاصل","health",1],["mega0079","وقاية الإقلاع عن التدخين","health",1],["mega0080","وقاية شرب الماء والترطيب","health",1],["mega0081","أساسيات الفيزياء","basics",0],["mega0082","أساسيات الكيمياء","basics",0],["mega0083","أساسيات الترجمة","basics",0],["mega0084","أساسيات الصحافة والإعلام","basics",0],["mega0085","أساسيات التسويق","basics",0],["mega0086","أساسيات المبيعات","basics",2],["mega0087","أساسيات المحاسبة","basics",2],["mega0088","أساسيات إدارة المشاريع","basics",0],["mega0089","أساسيات الموارد البشرية","basics",0],["mega0090","أساسيات خدمة العملاء","basics",0],["mega0091","أساسيات اللوجستيات والشحن","basics",0],["mega0092","أساسيات التأمين","basics",2],["mega0093","أساسيات البنوك","basics",2],["mega0094","أساسيات الاستثمار","basics",2],["mega0095","أساسيات التجارة الإلكترونية","basics",2],["mega0096","أساسيات الإعلانات","basics",0],["mega0097","أساسيات الهوية البصرية والبراندنج","basics",0],["mega0098","أساسيات التسعير","basics",2],["mega0099","أساسيات المخزون والمستودعات","basics",2],["mega0100","أساسيات العمل الحر فريلانس","basics",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0101","موطن الذكاء الاصطناعي","habitat",0],["mega0102","موطن الروبوتات","habitat",0],["mega0103","موطن الشبكات والإنترنت","habitat",0],["mega0104","موطن الأمن السيبراني","habitat",0],["mega0105","موطن تحليل البيانات","habitat",0],["mega0106","موطن مونتاج الفيديو","habitat",0],["mega0107","موطن هندسة الصوت","habitat",0],["mega0108","موطن الطباعة ثلاثية الأبعاد","habitat",0],["mega0109","موطن الطاقة الشمسية","habitat",0],["mega0110","موطن الموتوسيكلات","habitat",0],["mega0111","موطن الطيران والطائرات","habitat",0],["mega0112","موطن الأقمار الصناعية","habitat",0],["mega0113","موطن تطبيقات الموبايل","habitat",0],["mega0114","موطن ألعاب الفيديو","habitat",0],["mega0115","موطن الواقع الافتراضي","habitat",0],["mega0116","موطن البلوك تشين","habitat",0],["mega0117","موطن الحوسبة السحابية","habitat",0],["mega0118","موطن إنترنت الأشياء","habitat",0],["mega0119","موطن البطاريات والشحن","habitat",0],["mega0120","موطن القطط","habitat",0],["mega0121","تاريخ الكلاب","history",0],["mega0122","تاريخ الأشجار والغابات","history",0],["mega0123","تاريخ الورد والزهور","history",0],["mega0124","تاريخ البحار والمحيطات","history",0],["mega0125","تاريخ الجبال","history",0],["mega0126","تاريخ الصحراء","history",0],["mega0127","تاريخ الأنهار والبحيرات","history",0],["mega0128","تاريخ البراكين والزلازل","history",0],["mega0129","تاريخ إعادة التدوير","history",0],["mega0130","تاريخ حماية الحياة البرية","history",0],["mega0131","تاريخ الحشرات","history",0],["mega0132","تاريخ الثعابين والزواحف","history",0],["mega0133","تاريخ الطيور البرية","history",0],["mega0134","تاريخ الحيتان والدلافين","history",0],["mega0135","تاريخ الجمال","history",0],["mega0136","تاريخ الأغنام والماعز","history",0],["mega0137","تاريخ الأبقار والجاموس","history",0],["mega0138","تاريخ الأرانب","history",0],["mega0139","تاريخ الحمام","history",0],["mega0140","تاريخ الغناء والطرب","history",0],["mega0141","تاريخ العود","history",0],["mega0142","تاريخ البيانو","history",0],["mega0143","تاريخ الكمان","history",0],["mega0144","تاريخ الجيتار","history",0],["mega0145","تاريخ الطبول والإيقاع","history",0],["mega0146","تاريخ الرقص","history",0],["mega0147","تاريخ التطريز","history",0],["mega0148","تاريخ الكروشيه والتريكو","history",0],["mega0149","تاريخ الفخار والخزف","history",0],["mega0150","تاريخ الزجاج الملون","history",0],["mega0151","قواعد المجوهرات والإكسسوارات","rules",0],["mega0152","قواعد الأزياء والموضة","rules",0],["mega0153","قواعد المكياج","rules",0],["mega0154","قواعد النحت","rules",0],["mega0155","قواعد الألوان المائية","rules",0],["mega0156","قواعد الزخرفة الإسلامية","rules",0],["mega0157","قواعد العمارة","rules",0],["mega0158","قواعد المتاحف","rules",0],["mega0159","قواعد الفولكلور والتراث","rules",0],["mega0160","قواعد الأمثال الشعبية","rules",0],["mega0161","قواعد الحكم والأقوال","rules",0],["mega0162","قواعد الدول والعواصم","rules",0],["mega0163","قواعد عملات العالم","rules",2],["mega0164","قواعد أعلام الدول","rules",0],["mega0165","قواعد الاختراعات والمخترعون","rules",0],["mega0166","قواعد العلماء والمفكرون","rules",0],["mega0167","قواعد المعلومات العامة","rules",0],["mega0168","قواعد الفنادق والضيافة","rules",0],["mega0169","قواعد الخرائط والملاحة","rules",0],["mega0170","قواعد الحدائق والمتنزهات","rules",0],["mega0171","قواعد الشواطئ","rules",0],["mega0172","قواعد الرحلات البرية","rules",0],["mega0173","قواعد الزواج والخطوبة","rules",0],["mega0174","قواعد الهدايا","rules",0],["mega0175","قواعد الآداب والإتيكيت","rules",0],["mega0176","قواعد التواصل والعلاقات","rules",0],["mega0177","قواعد الصداقة","rules",0],["mega0178","قواعد الجيران والمجتمع","rules",0],["mega0179","قواعد التطوع والعمل الخيري","rules",0],["mega0180","قواعد لغة الجسد","rules",0],["mega0181","قواعد حروف وأصوات الأطفال","rules",0],["mega0182","قواعد أرقام وحساب الأطفال","rules",0],["mega0183","قواعد قصص الأطفال","rules",0],["mega0184","قواعد الألعاب التعليمية","rules",0],["mega0185","قواعد علوم الأطفال","rules",0],["mega0186","قواعد التقويم والمواعيد","rules",0],["mega0187","قواعد القياسات وتحويلات الوحدات","rules",0],["mega0188","قواعد الألوان وخلطها","rules",0],["mega0189","قواعد الرموز والإيموجي","rules",0],["mega0190","قواعد اختصارات لوحة المفاتيح","rules",0],["mega0191","قواعد الذاكرة والتذكر","rules",0],["mega0192","قواعد إدارة الوقت","rules",0],["mega0193","قواعد العادات اليومية","rules",0],["mega0194","قواعد القراءة السريعة","rules",0],["mega0195","قواعد الخطابة والإلقاء","rules",0],["mega0196","قواعد التفاوض","rules",0],["mega0197","قواعد حل المشكلات","rules",0],["mega0198","قواعد التفكير النقدي","rules",0],["mega0199","قواعد اليويو","rules",0],["mega0200","قواعد الكاراتيه","rules",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0201","قواعد الكونغ فو","rules",0],["mega0202","قواعد الأيكيدو","rules",0],["mega0203","قواعد المبارزة","rules",0],["mega0204","قواعد الرماية الرياضية","rules",0],["mega0205","قواعد القفز بالمظلات","rules",0],["mega0206","قواعد ركوب الأمواج","rules",0],["mega0207","قواعد التزلج على الماء","rules",0],["mega0208","قواعد الكرة الطائرة الشاطئية","rules",0],["mega0209","قواعد سباق السيارات","rules",0],["mega0210","قواعد رالي السيارات","rules",0],["mega0211","قواعد الكارتينج","rules",0],["mega0212","قواعد الملاكمة التايلاندية","rules",0],["mega0213","قواعد التزلج اللوحي الثلجي","rules",0],["mega0214","قواعد تزلج المنحدرات","rules",0],["mega0215","قواعد التزلج الفني","rules",0],["mega0216","قواعد الكيرلنج","rules",0],["mega0217","قواعد ألعاب الموبا","rules",0],["mega0218","قواعد البياثلون","rules",0],["mega0219","قواعد كرة الماء","rules",0],["mega0220","قواعد الكايت سيرف","rules",0],["mega0221","قواعد الألواح الشراعية","rules",0],["mega0222","قواعد الكاياك","rules",0],["mega0223","قواعد الرافتينج النهري","rules",0],["mega0224","قواعد الطيران الشراعي","rules",0],["mega0225","قواعد القفز بالحبل المطاطي","rules",0],["mega0226","قواعد الباركور","rules",0],["mega0227","قواعد السكيت بورد","rules",0],["mega0228","قواعد الدراجات الجبلية","rules",0],["mega0229","قواعد الملاحة الرياضية","rules",0],["mega0230","قواعد الخماسي الحديث","rules",0],["mega0231","قواعد الكابادي","rules",0],["mega0232","قواعد كرة الصالات","rules",0],["mega0233","قواعد لعبة الغو","rules",0],["mega0234","قواعد الماهجونغ","rules",0],["mega0235","قواعد السكرابل","rules",0],["mega0236","قواعد الضامة","rules",0],["mega0237","قواعد المنقلة","rules",0],["mega0238","مهارات الكاروم","skills",0],["mega0239","مهارات البيكلبول","skills",0],["mega0240","مهارات النتبول","skills",0],["mega0241","مهارات كرة المراوغة","skills",0],["mega0242","مهارات الألتميت فريسبي","skills",0],["mega0243","مهارات لعبة البريدج","skills",0],["mega0244","مهارات التيك بول","skills",0],["mega0245","مهارات مصارعة السومو","skills",0],["mega0246","مهارات الكابويرا","skills",0],["mega0247","مهارات الكيك بوكسينج","skills",0],["mega0248","مهارات الجيو جيتسو البرازيلي","skills",0],["mega0249","مهارات سباق الدرون","skills",0],["mega0250","مهارات المهندس المدني","skills",0],["mega0251","مهارات المحامي","skills",3],["mega0252","مهارات القاضي","skills",3],["mega0253","مهارات الصيدلي","skills",0],["mega0254","مهارات الممرض","skills",0],["mega0255","مهارات الطبيب البيطري","skills",0],["mega0256","مهارات المعلم","skills",0],["mega0257","مهارات الأستاذ الجامعي","skills",0],["mega0258","مهارات المخرج","skills",0],["mega0259","مهارات الممثل","skills",0],["mega0260","مهارات كاتب السيناريو","skills",0],["mega0261","مهارات ميكانيكي السيارات","skills",0],["mega0262","مهارات الخياط","skills",0],["mega0263","مهارات الحلاق","skills",0],["mega0264","مهارات الشيف","skills",0],["mega0265","مهارات النادل","skills",0],["mega0266","مهارات سائق التاكسي","skills",0],["mega0267","مهارات الطيار","skills",0],["mega0268","مهارات مضيف الطيران","skills",0],["mega0269","مهارات البحار","skills",0],["mega0270","مهارات المزارع","skills",0],["mega0271","مهارات صياد السمك","skills",0],["mega0272","مهارات أمين المكتبة","skills",0],["mega0273","مهارات الأرشيفي","skills",0],["mega0274","مهارات المرشد السياحي","skills",0],["mega0275","مهارات المدرب الرياضي","skills",0],["mega0276","مهارات الحكم الرياضي","skills",0],["mega0277","مهارات الشرطي","skills",3],["mega0278","مهارات رجل الإطفاء","skills",0],["mega0279","مهارات المسعف","skills",0],["mega0280","مهارات مهندس البرمجيات","skills",0],["mega0281","مهارات مصمم الجرافيك","skills",0],["mega0282","مهارات مدير المنتج","skills",0],["mega0283","مهارات رائد الأعمال","skills",0],["mega0284","مهارات الصائغ","skills",0],["mega0285","مهارات الإسكافي","skills",0],["mega0286","موطن المنجد","habitat",0],["mega0287","موطن دهان المباني","habitat",0],["mega0288","موطن عامل البناء","habitat",0],["mega0289","موطن مهندس الطرق","habitat",0],["mega0290","موطن مهندس الكهرباء","habitat",0],["mega0291","موطن مهندس الميكانيكا","habitat",0],["mega0292","موطن الجيولوجي","habitat",0],["mega0293","موطن عالم الآثار","habitat",0],["mega0294","موطن المؤرخ","habitat",0],["mega0295","موطن الفيلسوف","habitat",0],["mega0296","موطن حرفي الزجاج","habitat",0],["mega0297","موطن فني الكهرباء الصناعية","habitat",0],["mega0298","موطن المساح","habitat",0],["mega0299","موطن الجزار","habitat",0],["mega0300","موطن الأسود","habitat",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0301","موطن النمور","habitat",0],["mega0302","موطن الفهود","habitat",0],["mega0303","موطن الأفيال","habitat",0],["mega0304","موطن الزرافات","habitat",0],["mega0305","موطن الحمير الوحشية","habitat",0],["mega0306","موطن أفراس النهر","habitat",0],["mega0307","موطن وحيد القرن","habitat",0],["mega0308","موطن الغوريلا","habitat",0],["mega0309","موطن الشمبانزي","habitat",0],["mega0310","موطن الكنغر","habitat",0],["mega0311","موطن الكوالا","habitat",0],["mega0312","موطن الباندا العملاقة","habitat",0],["mega0313","موطن الدببة القطبية","habitat",0],["mega0314","موطن الذئاب","habitat",0],["mega0315","موطن الثعالب","habitat",0],["mega0316","موطن السناجب","habitat",0],["mega0317","موطن القنافذ","habitat",0],["mega0318","موطن الخفافيش","habitat",0],["mega0319","موطن البوم","habitat",0],["mega0320","موطن النسور والعقبان","habitat",0],["mega0321","موطن الصقور","habitat",0],["mega0322","موطن البطاريق","habitat",0],["mega0323","موطن النعام","habitat",0],["mega0324","موطن الطواويس","habitat",0],["mega0325","موطن الببغاوات","habitat",0],["mega0326","موطن البط","habitat",0],["mega0327","موطن الإوز","habitat",0],["mega0328","موطن الديك الرومي","habitat",0],["mega0329","موطن الحمير","habitat",0],["mega0330","موطن البغال","habitat",0],["mega0331","موطن الغزلان","habitat",0],["mega0332","موطن الوعول والماعز الجبلي","habitat",0],["mega0333","موطن اللاما","habitat",0],["mega0334","موطن الألبكة","habitat",0],["mega0335","موطن الرنة","habitat",0],["mega0336","موطن الموس","habitat",0],["mega0337","موطن القنادس","habitat",0],["mega0338","موطن ثعالب الماء","habitat",0],["mega0339","موطن السلاحف البحرية","habitat",0],["mega0340","موطن التماسيح","habitat",0],["mega0341","موطن الضفادع","habitat",0],["mega0342","موطن الأخطبوط","habitat",0],["mega0343","موطن الحبار","habitat",0],["mega0344","موطن قناديل البحر","habitat",0],["mega0345","موطن نجوم البحر","habitat",0],["mega0346","موطن أحصنة البحر","habitat",0],["mega0347","موطن القروش","habitat",0],["mega0348","موطن الدلافين","habitat",0],["mega0349","موطن القرود","habitat",0],["mega0350","موطن القمح","habitat",0],["mega0351","حفظ الذرة","storage",0],["mega0352","حفظ القطن","storage",0],["mega0353","حفظ قصب السكر","storage",0],["mega0354","حفظ بنجر السكر","storage",0],["mega0355","حفظ البطاطس","storage",0],["mega0356","حفظ الطماطم","storage",0],["mega0357","حفظ الخيار","storage",0],["mega0358","حفظ الباذنجان","storage",0],["mega0359","حفظ الفلفل","storage",0],["mega0360","حفظ البصل","storage",0],["mega0361","حفظ الثوم","storage",0],["mega0362","حفظ الجزر","storage",0],["mega0363","حفظ الخس","storage",0],["mega0364","حفظ السبانخ","storage",0],["mega0365","حفظ البروكلي","storage",0],["mega0366","حفظ القرنبيط","storage",0],["mega0367","حفظ الكوسة","storage",0],["mega0368","حفظ البامية","storage",0],["mega0369","حفظ الملوخية","storage",0],["mega0370","حفظ العدس","storage",0],["mega0371","حفظ الحمص","storage",0],["mega0372","حفظ الفول","storage",0],["mega0373","حفظ الفاصوليا","storage",0],["mega0374","حفظ البازلاء","storage",0],["mega0375","حفظ التفاح","storage",0],["mega0376","حفظ الموز","storage",0],["mega0377","حفظ البرتقال","storage",0],["mega0378","حفظ الليمون","storage",0],["mega0379","حفظ العنب","storage",0],["mega0380","حفظ المانجو","storage",0],["mega0381","حفظ الفراولة","storage",0],["mega0382","حفظ البطيخ","storage",0],["mega0383","حفظ الشمام","storage",0],["mega0384","حفظ الخوخ","storage",0],["mega0385","حفظ المشمش","storage",0],["mega0386","حفظ التين","storage",0],["mega0387","تاريخ الرمان","history",0],["mega0388","تاريخ الزيتون","history",0],["mega0389","تاريخ نخيل التمر","history",0],["mega0390","تاريخ جوز الهند","history",0],["mega0391","تاريخ الأناناس","history",0],["mega0392","تاريخ الكيوي","history",0],["mega0393","تاريخ الأفوكادو","history",0],["mega0394","تاريخ المطبخ المصري","history",0],["mega0395","تاريخ المطبخ الشامي","history",0],["mega0396","تاريخ المطبخ المغربي","history",0],["mega0397","تاريخ المطبخ الإيطالي","history",0],["mega0398","تاريخ المطبخ الياباني","history",0],["mega0399","تاريخ المطبخ الهندي","history",0],["mega0400","تاريخ السعودية","history",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0401","تاريخ الإمارات","history",0],["mega0402","تاريخ قطر","history",0],["mega0403","تاريخ الكويت","history",0],["mega0404","تاريخ عُمان","history",0],["mega0405","تاريخ الأردن","history",0],["mega0406","تاريخ لبنان","history",0],["mega0407","تاريخ سوريا","history",0],["mega0408","تاريخ العراق","history",0],["mega0409","تاريخ اليمن","history",0],["mega0410","تاريخ فلسطين","history",0],["mega0411","تاريخ المغرب","history",0],["mega0412","تاريخ الجزائر","history",0],["mega0413","تاريخ تونس","history",0],["mega0414","تاريخ ليبيا","history",0],["mega0415","تاريخ السودان","history",0],["mega0416","تاريخ تركيا","history",0],["mega0417","تاريخ إيران","history",0],["mega0418","تاريخ باكستان","history",0],["mega0419","تاريخ الهند","history",0],["mega0420","تاريخ الصين","history",0],["mega0421","تاريخ اليابان","history",0],["mega0422","تاريخ كوريا الجنوبية","history",0],["mega0423","تاريخ إندونيسيا","history",0],["mega0424","تاريخ ماليزيا","history",0],["mega0425","تاريخ تايلاند","history",0],["mega0426","تاريخ فيتنام","history",0],["mega0427","تاريخ الفلبين","history",0],["mega0428","تاريخ أستراليا","history",0],["mega0429","تاريخ نيوزيلندا","history",0],["mega0430","تاريخ الولايات المتحدة","history",0],["mega0431","تاريخ كندا","history",0],["mega0432","تاريخ المكسيك","history",0],["mega0433","تاريخ البرازيل","history",0],["mega0434","تاريخ الأرجنتين","history",0],["mega0435","تاريخ تشيلي","history",0],["mega0436","قواعد بيرو","grammar",0],["mega0437","قواعد بريطانيا","grammar",0],["mega0438","قواعد فرنسا","grammar",0],["mega0439","قواعد ألمانيا","grammar",0],["mega0440","قواعد إيطاليا","grammar",0],["mega0441","قواعد إسبانيا","grammar",0],["mega0442","قواعد البرتغال","grammar",0],["mega0443","قواعد هولندا","grammar",0],["mega0444","قواعد السويد","grammar",0],["mega0445","قواعد النرويج","grammar",0],["mega0446","قواعد اليونان","grammar",0],["mega0447","قواعد روسيا","grammar",0],["mega0448","قواعد جنوب أفريقيا","grammar",0],["mega0449","قواعد اللغة الإنجليزية","grammar",0],["mega0450","قواعد اللغة الفرنسية","grammar",0],["mega0451","قواعد اللغة الألمانية","grammar",0],["mega0452","قواعد اللغة الإسبانية","grammar",0],["mega0453","قواعد اللغة الإيطالية","grammar",0],["mega0454","قواعد اللغة البرتغالية","grammar",0],["mega0455","قواعد اللغة الروسية","grammar",0],["mega0456","قواعد اللغة الصينية الماندرين","grammar",0],["mega0457","قواعد اللغة اليابانية","grammar",0],["mega0458","قواعد اللغة الكورية","grammar",0],["mega0459","قواعد اللغة الهندية","grammar",0],["mega0460","قواعد اللغة الأوردية","grammar",0],["mega0461","قواعد اللغة الفارسية","grammar",0],["mega0462","قواعد اللغة التركية","grammar",0],["mega0463","قواعد العبرية","grammar",0],["mega0464","قواعد اللغة اليونانية","grammar",0],["mega0465","قواعد اللغة اللاتينية","grammar",0],["mega0466","قواعد اللغة السواحيلية","grammar",0],["mega0467","قواعد اللغة الأمازيغية","grammar",0],["mega0468","قواعد اللغة الكردية","grammar",0],["mega0469","قواعد اللهجة المصرية","grammar",0],["mega0470","قواعد اللهجة الشامية","grammar",0],["mega0471","قواعد اللهجة الخليجية","grammar",0],["mega0472","قواعد اللهجة المغربية","grammar",0],["mega0473","قواعد العربية الفصحى","grammar",0],["mega0474","قواعد النحو العربي","grammar",0],["mega0475","قواعد الصرف العربي","grammar",0],["mega0476","قواعد البلاغة العربية","grammar",0],["mega0477","قواعد عروض الشعر","grammar",0],["mega0478","قواعد الإملاء العربي","grammar",0],["mega0479","قواعد علامات الترقيم","grammar",0],["mega0480","قواعد الأبجدية العربية","grammar",0],["mega0481","قواعد الحروف الصينية هانزي","grammar",0],["mega0482","قواعد الكانجي الياباني","grammar",0],["mega0483","قواعد الهيراغانا","grammar",0],["mega0484","قواعد الكاتاكانا","grammar",0],["mega0485","قواعد الهانغول الكوري","grammar",0],["mega0486","قواعد الأبجدية السيريلية","grammar",0],["mega0487","قواعد لغة الإشارة","grammar",0],["mega0488","قواعد طريقة برايل","grammar",0],["mega0489","قواعد شفرة مورس","grammar",0],["mega0490","قواعد علم الصوتيات","grammar",0],["mega0491","قواعد علم الدلالات","grammar",0],["mega0492","قواعد علم المعاجم","grammar",0],["mega0493","قواعد أصول الكلمات والاشتقاق","grammar",0],["mega0494","قواعد ثنائية اللغة واكتسابها","grammar",0],["mega0495","قواعد محادثة السفر","grammar",0],["mega0496","قواعد المصطلحات الطبية بالإنجليزية","grammar",0],["mega0497","قواعد المصطلحات القانونية","grammar",3],["mega0498","قواعد الكتابة الإبداعية","grammar",0],["mega0499","قواعد رياضيات الجبر","grammar",0],["mega0500","أساسيات الهندسة الرياضية","basics",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0501","أساسيات حساب المثلثات","basics",0],["mega0502","أساسيات الإحصاء","basics",0],["mega0503","أساسيات الاحتمالات","basics",0],["mega0504","أساسيات المنطق الرياضي","basics",0],["mega0505","أساسيات نظرية الأعداد","basics",0],["mega0506","أساسيات التفاضل والتكامل","basics",0],["mega0507","أساسيات الفيزياء الحرارية","basics",0],["mega0508","أساسيات البصريات","basics",0],["mega0509","أساسيات الصوتيات الفيزيائية","basics",0],["mega0510","أساسيات الكهرومغناطيسية","basics",0],["mega0511","أساسيات النسبية","basics",0],["mega0512","أساسيات فيزياء الكم","basics",0],["mega0513","أساسيات الذرة","basics",0],["mega0514","أساسيات الجزيئات","basics",0],["mega0515","أساسيات الكيمياء العضوية","basics",0],["mega0516","أساسيات الكيمياء التحليلية","basics",0],["mega0517","أساسيات الجدول الدوري","basics",0],["mega0518","أساسيات الأحماض والقواعد","basics",0],["mega0519","أساسيات الكيمياء الحيوية","basics",0],["mega0520","أساسيات الخلية","basics",0],["mega0521","أساسيات الوراثة","basics",0],["mega0522","أساسيات التطور توعية علمية","basics",0],["mega0523","أساسيات التشريح","basics",0],["mega0524","أساسيات الفسيولوجيا","basics",0],["mega0525","أساسيات الميكروبيولوجي","basics",0],["mega0526","أساسيات الفيروسات","basics",0],["mega0527","أساسيات المناعة","basics",1],["mega0528","أساسيات علم النبات","basics",0],["mega0529","أساسيات الجيولوجيا","basics",0],["mega0530","أساسيات المعادن","basics",0],["mega0531","أساسيات الصخور","basics",0],["mega0532","أساسيات علم التربة","basics",0],["mega0533","أساسيات المناخ","basics",0],["mega0534","أساسيات الكواكب","basics",0],["mega0535","أساسيات النجوم","basics",0],["mega0536","أساسيات المجرات","basics",0],["mega0537","أساسيات الثقوب السوداء","basics",0],["mega0538","أساسيات القمر","basics",0],["mega0539","أساسيات الشمس","basics",0],["mega0540","أساسيات الكسوف والخسوف","basics",0],["mega0541","أساسيات الجاذبية","basics",0],["mega0542","أساسيات الطاقة","basics",0],["mega0543","أساسيات الحركة والقوى","basics",0],["mega0544","أساسيات علم الكهرباء","basics",0],["mega0545","أساسيات المغناطيس","basics",0],["mega0546","أساسيات الضوء","basics",0],["mega0547","أساسيات علم الصوت","basics",0],["mega0548","أساسيات الحرارة","basics",0],["mega0549","أساسيات الهواتف الذكية","basics",0],["mega0550","أساسيات الحواسيب المحمولة","basics",0],["mega0551","أساسيات الأجهزة اللوحية","basics",0],["mega0552","أساسيات الساعات الذكية","basics",0],["mega0553","أساسيات السماعات","basics",0],["mega0554","أساسيات الكاميرات الرقمية","basics",0],["mega0555","أساسيات الطابعات","basics",0],["mega0556","أساسيات الماسحات الضوئية","basics",0],["mega0557","أساسيات الشاشات","basics",0],["mega0558","أساسيات فأرة الحاسوب","basics",0],["mega0559","أساسيات وحدات التخزين المحمولة","basics",0],["mega0560","أساسيات الأقراص الصلبة وSSD","basics",0],["mega0561","أساسيات ذاكرة رام","basics",0],["mega0562","أساسيات المعالجات","basics",0],["mega0563","أساسيات كروت الشاشة","basics",0],["mega0564","أساسيات اللوحات الأم","basics",0],["mega0565","أساسيات أنظمة التشغيل","basics",0],["mega0566","أساسيات ويندوز","basics",0],["mega0567","أساسيات لينكس","basics",0],["mega0568","أساسيات أندرويد","basics",0],["mega0569","أساسيات نظام آيفون iOS","basics",0],["mega0570","أساسيات المتصفحات","basics",0],["mega0571","أساسيات البريد الإلكتروني","basics",0],["mega0572","أساسيات محركات البحث","basics",0],["mega0573","أساسيات الخرائط الرقمية","basics",0],["mega0574","أساسيات الدفع الإلكتروني","basics",0],["mega0575","أساسيات المحافظ الرقمية","basics",0],["mega0576","أساسيات كلمات المرور","basics",0],["mega0577","أساسيات النسخ الاحتياطي","basics",0],["mega0578","أساسيات اجتماعات الفيديو","basics",0],["mega0579","أساسيات البث المباشر","basics",0],["mega0580","أساسيات البودكاست التقني","basics",0],["mega0581","أساسيات تحرير الصور","basics",0],["mega0582","أساسيات النمذجة ثلاثية الأبعاد","basics",0],["mega0583","أساسيات الواقع المعزز","basics",0],["mega0584","أساسيات الطباعة الملونة","basics",0],["mega0585","أساسيات المدن الذكية","basics",0],["mega0586","أساسيات السيارات ذاتية القيادة","basics",0],["mega0587","أساسيات الروبوتات المنزلية","basics",0],["mega0588","أساسيات الذكاء الاصطناعي التوليدي","basics",0],["mega0589","أساسيات التعلم الآلي","basics",0],["mega0590","أساسيات معالجة اللغة الطبيعية","basics",0],["mega0591","أساسيات الرؤية الحاسوبية","basics",0],["mega0592","أساسيات البيانات الضخمة","basics",0],["mega0593","أساسيات الحوسبة الكمومية","basics",0],["mega0594","أساسيات التلفزيونات الذكية","basics",0],["mega0595","أساسيات مكبرات الصوت الذكية","basics",0],["mega0596","أساسيات الشواحن والكابلات","basics",0],["mega0597","أساسيات البرامج المكتبية","basics",0],["mega0598","أساسيات تحويل الملفات","basics",0],["mega0599","أساسيات الثلاجة","basics",0],["mega0600","صيانة غسالة الملابس","maintenance",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0601","صيانة مجفف الملابس","maintenance",0],["mega0602","صيانة الفرن المنزلي","maintenance",0],["mega0603","صيانة الميكروويف","maintenance",0],["mega0604","صيانة خلاط المطبخ","maintenance",0],["mega0605","صيانة عصارة الفواكه","maintenance",0],["mega0606","صيانة المكنسة الكهربائية","maintenance",0],["mega0607","صيانة مكواة الملابس","maintenance",0],["mega0608","صيانة سخان المياه","maintenance",0],["mega0609","صيانة المروحة المنزلية","maintenance",0],["mega0610","صيانة المدفأة المنزلية","maintenance",0],["mega0611","صيانة المصباح المنزلي","maintenance",0],["mega0612","صيانة الأثاث الخشبي","maintenance",0],["mega0613","صيانة الكنب المنزلي","maintenance",0],["mega0614","صيانة الأسرة والمراتب","maintenance",0],["mega0615","صيانة خزائن الملابس","maintenance",0],["mega0616","صيانة الأبواب المنزلية","maintenance",0],["mega0617","صيانة النوافذ المنزلية","maintenance",0],["mega0618","صيانة أقفال الأبواب","maintenance",0],["mega0619","صيانة مفاتيح الأبواب","maintenance",0],["mega0620","صيانة المسامير والبراغي","maintenance",0],["mega0621","صيانة مفك البراغي","maintenance",0],["mega0622","صيانة المثقاب الكهربائي","maintenance",0],["mega0623","صيانة المنشار اليدوي","maintenance",0],["mega0624","صيانة المطرقة","maintenance",0],["mega0625","صيانة مفتاح الربط","maintenance",0],["mega0626","صيانة شريط القياس","maintenance",0],["mega0627","صيانة الميزان المنزلي","maintenance",0],["mega0628","صيانة ساعة الحائط","maintenance",0],["mega0629","صيانة المرآة المنزلية","maintenance",0],["mega0630","صيانة الزجاج المنزلي","maintenance",0],["mega0631","صيانة ورق الحائط","maintenance",0],["mega0632","صيانة الأرضيات المنزلية","maintenance",0],["mega0633","صيانة السيراميك المنزلي","maintenance",0],["mega0634","صيانة الرخام المنزلي","maintenance",0],["mega0635","صيانة أدوات المطبخ","maintenance",0],["mega0636","صيانة سكاكين المطبخ","maintenance",0],["mega0637","صيانة أواني الطبخ","maintenance",0],["mega0638","صيانة أطباق التقديم","maintenance",0],["mega0639","صيانة الأكواب المنزلية","maintenance",0],["mega0640","صيانة الحديقة المنزلية","maintenance",0],["mega0641","صيانة أدوات الحديقة","maintenance",0],["mega0642","صيانة الري المنزلي","maintenance",0],["mega0643","صيانة حمام السباحة المنزلي","maintenance",0],["mega0644","صيانة المصعد المنزلي","maintenance",0],["mega0645","صيانة السلالم المنزلية","maintenance",0],["mega0646","صيانة أسطح المنازل","maintenance",0],["mega0647","صيانة الغلاية الكهربائية","maintenance",0],["mega0648","صيانة محمصة الخبز","maintenance",0],["mega0649","صيانة القانون (آلة موسيقية)","maintenance",3],["mega0650","تاريخ الناي","history",0],["mega0651","تاريخ التشيلو","history",0],["mega0652","تاريخ الكونترباص","history",0],["mega0653","تاريخ الهارب","history",0],["mega0654","تاريخ الفلوت","history",0],["mega0655","تاريخ الكلارينيت","history",0],["mega0656","تاريخ الساكسفون","history",0],["mega0657","تاريخ الترومبيت","history",0],["mega0658","تاريخ الأكورديون","history",0],["mega0659","تاريخ الأورغ","history",0],["mega0660","تاريخ المزمار","history",0],["mega0661","تاريخ الرق","history",0],["mega0662","تاريخ الدف","history",0],["mega0663","تاريخ الطبلة","history",0],["mega0664","تاريخ المزهر","history",0],["mega0665","تاريخ الرسم الزيتي","history",0],["mega0666","تاريخ الرسم بالفحم","history",0],["mega0667","تاريخ الرسم بالباستيل","history",0],["mega0668","تاريخ الرسم الرقمي","history",0],["mega0669","تاريخ رسم الأنمي","history",0],["mega0670","تاريخ المانغا","history",0],["mega0671","تاريخ الكاريكاتير","history",0],["mega0672","تاريخ الخط الكوفي","history",0],["mega0673","تاريخ الخط الديواني","history",0],["mega0674","تاريخ الفسيفساء","history",0],["mega0675","تاريخ الزخرفة الخشبية","history",0],["mega0676","تاريخ نحت الخشب","history",0],["mega0677","تاريخ الأوريغامي","history",0],["mega0678","تاريخ قص الورق","history",0],["mega0679","تاريخ صناعة الشموع","history",0],["mega0680","تاريخ صناعة الصابون","history",0],["mega0681","تاريخ الغزل والنسيج","history",0],["mega0682","تاريخ صباغة الأقمشة","history",0],["mega0683","وقاية الطباعة على القماش","health",1],["mega0684","وقاية المسرح","health",1],["mega0685","وقاية التمثيل","health",1],["mega0686","وقاية الإخراج المسرحي","health",1],["mega0687","وقاية التصوير السينمائي","health",1],["mega0688","وقاية كتابة القصص","health",1],["mega0689","وقاية كتابة الرواية","health",1],["mega0690","وقاية الشعر العامي","health",1],["mega0691","وقاية الربابة","health",1],["mega0692","وقاية البزق","health",1],["mega0693","وقاية الأرغول","health",1],["mega0694","وقاية الترومبون","health",1],["mega0695","وقاية الباسون","health",1],["mega0696","وقاية صناعة الجلود","health",1],["mega0697","وقاية فن الكولاج","health",1],["mega0698","وقاية فن العرائس","health",1],["mega0699","وقاية الجلد","health",1],["mega0700","وقاية الأظافر","health",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0701","وقاية الأذن","health",1],["mega0702","وقاية الأنف","health",1],["mega0703","وقاية الحلق","health",1],["mega0704","وقاية الرئة","health",1],["mega0705","وقاية الكبد","health",1],["mega0706","وقاية الكلى","health",1],["mega0707","وقاية الأمعاء","health",1],["mega0708","وقاية العضلات","health",1],["mega0709","وقاية الأعصاب","health",1],["mega0710","وقاية الدماغ","health",1],["mega0711","وقاية التوتر","health",1],["mega0712","وقاية القلق","health",1],["mega0713","وقاية الاكتئاب","health",1],["mega0714","وقاية الإدمان","health",1],["mega0715","وقاية السمنة","health",1],["mega0716","وقاية النحافة","health",1],["mega0717","وقاية اللياقة القلبية","health",1],["mega0718","وقاية تمارين الإطالة","health",1],["mega0719","وقاية وضعية الجسم","health",1],["mega0720","وقاية آلام الرقبة","health",1],["mega0721","وقاية آلام الكتف","health",1],["mega0722","وقاية آلام الركبة","health",1],["mega0723","وقاية الإصابات الرياضية","health",1],["mega0724","وقاية الحروق","health",1],["mega0725","وقاية الجروح","health",1],["mega0726","وقاية الكسور","health",1],["mega0727","وقاية اللدغات","health",1],["mega0728","وقاية التسمم الغذائي","health",1],["mega0729","وقاية الحمى","health",1],["mega0730","وقاية السعال","health",1],["mega0731","وقاية الزكام","health",1],["mega0732","وقاية الإنفلونزا","health",1],["mega0733","وقاية كورونا","health",1],["mega0734","وقاية ضغط العين","health",1],["mega0735","وقاية السمع","health",1],["mega0736","وقاية اللثة","health",1],["mega0737","وقاية الفم","health",1],["mega0738","وقاية الغدة الدرقية","health",1],["mega0739","وقاية الهرمونات","health",1],["mega0740","وقاية الدورة الشهرية","health",1],["mega0741","وقاية نمو الأطفال","health",1],["mega0742","وقاية المناعة","health",1],["mega0743","وقاية الجهاز البولي والمثانة","health",1],["mega0744","وقاية صحة القدم","health",1],["mega0745","وقاية التوازن والدوخة","health",1],["mega0746","وقاية الأنيميا","health",1],["mega0747","وقاية الكوليسترول","health",1],["mega0748","وقاية التنفس والاسترخاء","health",1],["mega0749","وقاية القانون المدني","health",1],["mega0750","أساسيات القانون الجنائي","basics",3],["mega0751","أساسيات قانون العمل","basics",3],["mega0752","أساسيات العقود","basics",3],["mega0753","أساسيات قانون الشركات","basics",3],["mega0754","أساسيات الضرائب","basics",2],["mega0755","أساسيات الجمارك","basics",3],["mega0756","أساسيات الملكية الفكرية","basics",0],["mega0757","أساسيات براءات الاختراع","basics",3],["mega0758","أساسيات حقوق النشر","basics",3],["mega0759","أساسيات التحكيم","basics",3],["mega0760","أساسيات الوساطة","basics",3],["mega0761","أساسيات المحاكم","basics",3],["mega0762","أساسيات الإدارة المالية","basics",0],["mega0763","أساسيات الميزانية الشخصية","basics",2],["mega0764","أساسيات الادخار","basics",2],["mega0765","أساسيات القروض","basics",2],["mega0766","أساسيات بطاقات الائتمان","basics",2],["mega0767","أساسيات الرهن العقاري","basics",2],["mega0768","أساسيات السندات","basics",2],["mega0769","أساسيات صناديق الاستثمار","basics",2],["mega0770","أساسيات ريادة الأعمال","basics",0],["mega0771","أساسيات خطة العمل","basics",0],["mega0772","أساسيات دراسة الجدوى","basics",0],["mega0773","أساسيات إدارة المخاطر","basics",0],["mega0774","أساسيات إدارة الجودة","basics",0],["mega0775","أساسيات الإنتاجية","basics",0],["mega0776","أساسيات المشتريات","basics",2],["mega0777","أساسيات العلاقات العامة","basics",0],["mega0778","أساسيات خدمة ما بعد البيع","basics",0],["mega0779","أساسيات تحليل السوق","basics",0],["mega0780","أساسيات تحليل المنافسين","basics",0],["mega0781","أساسيات المحتوى التسويقي","basics",0],["mega0782","أساسيات البريد التسويقي","basics",0],["mega0783","أساسيات إدارة الفرق","basics",0],["mega0784","أساسيات القيادة","basics",0],["mega0785","أساسيات اجتماعات العمل","basics",0],["mega0786","أساسيات السيرة الذاتية","basics",0],["mega0787","أساسيات العمل عن بعد","basics",0],["mega0788","أساسيات إدارة المكاتب","basics",0],["mega0789","أساسيات حماية المستهلك","basics",0],["mega0790","أساسيات الامتياز التجاري","basics",2],["mega0791","أساسيات إدارة الأزمات","basics",0],["mega0792","أساسيات إدارة التغيير","basics",0],["mega0793","أساسيات إدارة الأداء","basics",0],["mega0794","أساسيات التدريب والتطوير","basics",0],["mega0795","أساسيات السلامة المهنية","basics",0],["mega0796","أساسيات أخلاقيات العمل","basics",0],["mega0797","أساسيات حوكمة الشركات","basics",0],["mega0798","أساسيات التخطيط الاستراتيجي","basics",0],["mega0799","أساسيات رياضيات ابتدائي","basics",0],["mega0800","أساسيات رياضيات إعدادي","basics",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0801","أساسيات رياضيات ثانوي","basics",0],["mega0802","أساسيات علوم ابتدائي","basics",0],["mega0803","أساسيات علوم إعدادي","basics",0],["mega0804","أساسيات لغة عربية ابتدائي","basics",0],["mega0805","أساسيات لغة عربية إعدادي","basics",0],["mega0806","أساسيات لغة عربية ثانوي","basics",0],["mega0807","أساسيات إنجليزية مدرسية","basics",0],["mega0808","أساسيات قواعد إنجليزية","basics",0],["mega0809","أساسيات فرنسية مدرسية","basics",0],["mega0810","أساسيات دراسات اجتماعية","basics",0],["mega0811","أساسيات تربية دينية تعليمية","basics",0],["mega0812","أساسيات فلسفة","basics",0],["mega0813","أساسيات علم نفس","basics",0],["mega0814","أساسيات علم اجتماع","basics",0],["mega0815","أساسيات تاريخ مصر","basics",0],["mega0816","أساسيات تاريخ إسلامي تعليمي","basics",0],["mega0817","أساسيات حضارة فرعونية","basics",0],["mega0818","أساسيات آثار مصرية","basics",0],["mega0819","أساسيات مذاكرة فعالة","basics",0],["mega0820","أساسيات مراجعة امتحانات","basics",0],["mega0821","أساسيات حل مسائل وتمارين","basics",0],["mega0822","أساسيات كتابة مقال مدرسي","basics",0],["mega0823","أساسيات بحث مدرسي","basics",0],["mega0824","أساسيات عرض تقديمي مدرسي","basics",0],["mega0825","أساسيات تعلم ذاتي","basics",0],["mega0826","أساسيات تعليم إلكتروني","basics",0],["mega0827","أساسيات تنظيم دروس خصوصية","basics",0],["mega0828","أساسيات إدارة الواجبات","basics",0],["mega0829","أساسيات تركيز وانتباه","basics",0],["mega0830","أساسيات خرائط ذهنية","basics",0],["mega0831","أساسيات تلخيص الدروس","basics",0],["mega0832","أساسيات بطاقات تعليمية","basics",0],["mega0833","أساسيات اختبارات ذاتية","basics",0],["mega0834","أساسيات كتابة يوميات","basics",0],["mega0835","أساسيات تدوين ملاحظات","basics",0],["mega0836","أساسيات برمجة أطفال","basics",0],["mega0837","أساسيات مسابقات علمية","basics",0],["mega0838","أساسيات منح دراسية","basics",0],["mega0839","أساسيات جامعات وتوجيه","basics",0],["mega0840","أساسيات تخصصات جامعية","basics",0],["mega0841","أساسيات دراسة الطب","basics",0],["mega0842","أساسيات دراسة الهندسة","basics",0],["mega0843","أساسيات دراسة القانون","basics",3],["mega0844","أساسيات دراسة التجارة","basics",2],["mega0845","أساسيات دراسة الآداب","basics",0],["mega0846","أساسيات التفاضل والتكامل المدرسي","basics",0],["mega0847","أساسيات إحصاء مدرسي","basics",0],["mega0848","أساسيات الهندسة المدرسية","basics",0],["mega0849","أساسيات الدراجات الكهربائية","basics",0],["mega0850","سلامة السكوتر الكهربائي","safety",0],["mega0851","سلامة مترو الأنفاق","safety",0],["mega0852","سلامة الأتوبيسات","safety",0],["mega0853","سلامة الترام","safety",0],["mega0854","سلامة السفن","safety",0],["mega0855","سلامة الغواصات","safety",0],["mega0856","سلامة الطائرات الشراعية","safety",0],["mega0857","سلامة المنطاد","safety",0],["mega0858","سلامة الصواريخ","safety",0],["mega0859","سلامة المركبات الفضائية","safety",0],["mega0860","سلامة الشاحنات","safety",0],["mega0861","سلامة الجرارات الزراعية","safety",0],["mega0862","سلامة الرافعات","safety",0],["mega0863","سلامة الحفارات","safety",0],["mega0864","سلامة السيارات الهجينة","safety",0],["mega0865","سلامة إطارات السيارات","safety",0],["mega0866","سلامة محركات السيارات","safety",0],["mega0867","سلامة الوقود","safety",0],["mega0868","سلامة محطات الوقود","safety",0],["mega0869","سلامة الطرق السريعة","safety",0],["mega0870","سلامة الجسور","safety",0],["mega0871","سلامة الأنفاق","safety",0],["mega0872","سلامة الموانئ","safety",0],["mega0873","سلامة المطارات","safety",0],["mega0874","سلامة المدن","safety",0],["mega0875","سلامة القرى","safety",0],["mega0876","سلامة الأسواق","safety",0],["mega0877","سلامة المولات","safety",0],["mega0878","سلامة المكتبات","safety",0],["mega0879","سلامة أماكن المدارس","safety",0],["mega0880","سلامة أماكن المستشفيات","safety",0],["mega0881","سلامة عمارة المساجد","safety",0],["mega0882","سلامة عمارة الكنائس","safety",0],["mega0883","سلامة القلاع","safety",0],["mega0884","سلامة الأهرامات","safety",0],["mega0885","سلامة المعابد الأثرية","safety",0],["mega0886","سلامة حدائق الحيوان","safety",0],["mega0887","سلامة الشلالات","safety",0],["mega0888","سلامة الكهوف","safety",0],["mega0889","سلامة الجزر","safety",0],["mega0890","سلامة القطب الشمالي","safety",0],["mega0891","سلامة القطب الجنوبي","safety",0],["mega0892","سلامة جمع الطوابع","safety",0],["mega0893","سلامة جمع العملات","safety",2],["mega0894","سلامة طي الورق كهواية","safety",0],["mega0895","سلامة ألغاز البازل","safety",0],["mega0896","سلامة الألعاب اللوحية","safety",0],["mega0897","سلامة النماذج المصغرة","safety",0],["mega0898","سلامة جمع البطاقات البريدية","safety",0],["mega0899","تدريب الكريكيت","training",0],["mega0900","تدريب الرغبي","training",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega0901","تدريب هوكي الجليد","training",0],["mega0902","تدريب هوكي الميدان","training",0],["mega0903","تدريب الجمباز","training",0],["mega0904","تدريب المصارعة","training",0],["mega0905","تدريب الجودو","training",0],["mega0906","تدريب التايكوندو","training",0],["mega0907","تدريب الغوص","training",0],["mega0908","تدريب التجديف","training",0],["mega0909","تدريب ألعاب القوى","training",0],["mega0910","تدريب الترايثلون","training",0],["mega0911","تدريب البيسبول","training",0],["mega0912","تدريب كرة القدم الأمريكية","training",0],["mega0913","تدريب اللاكروس","training",0],["mega0914","تدريب الدومينو","training",0],["mega0915","تدريب طاولة الزهر","training",0],["mega0916","تدريب الكوتشينة","training",0],["mega0917","تدريب الكلمات المتقاطعة","training",0],["mega0918","تدريب مكعب روبيك","training",0],["mega0919","سلامة تنظيف المنزل","safety",0],["mega0920","سلامة تنظيم وترتيب البيت","safety",0],["mega0921","سلامة الديكور الداخلي","safety",0],["mega0922","سلامة السباكة","safety",0],["mega0923","سلامة الكهرباء المنزلية","safety",0],["mega0924","سلامة النجارة","safety",0],["mega0925","سلامة الحدادة واللحام","safety",0],["mega0926","سلامة التكييف والتبريد","safety",0],["mega0927","سلامة الأجهزة المنزلية","safety",0],["mega0928","سلامة غسيل وكي الملابس","safety",0],["mega0929","سلامة التخزين والتعبئة","safety",0],["mega0930","سلامة نقل العفش","safety",0],["mega0931","سلامة أمن المنزل","safety",0],["mega0932","سلامة إضاءة المنزل","safety",0],["mega0933","سلامة الستائر والمفروشات","safety",0],["mega0934","سلامة السجاد","safety",0],["mega0935","سلامة تصميم المطابخ","safety",0],["mega0936","سلامة تجديد الحمامات","safety",0],["mega0937","سلامة البلكونة والنباتات الداخلية","safety",0],["mega0938","سلامة العزل الحراري والصوتي","safety",0],["mega0939","سلامة الحلويات","safety",0],["mega0940","طهي المخبوزات والعجائن","cooking",0],["mega0941","طهي التوابل والبهارات","cooking",0],["mega0942","طهي حفظ الأغذية","cooking",0],["mega0943","طهي المطبخ الصحي","cooking",0],["mega0944","طهي وصفات الأطفال","cooking",0],["mega0945","طهي الشواء والمشويات","cooking",0],["mega0946","طهي الأسماك والمأكولات البحرية","cooking",0],["mega0947","طهي اللحوم","cooking",0],["mega0948","طهي الخضار والفاكهة","cooking",0],["mega0949","طهي الأجبان والألبان","cooking",0],["mega0950","طهي البيض","cooking",0],["mega0951","طهي الأرز والمكرونة","cooking",0],["mega0952","طهي الشوربات","cooking",0],["mega0953","طهي السلطات","cooking",0],["mega0954","طهي الصوصات","cooking",0],["mega0955","طهي البيتزا","cooking",0],["mega0956","طهي البرجر والساندويتشات","cooking",0],["mega0957","طهي الآيس كريم","cooking",0],["mega0958","طهي الشوكولاتة","cooking",0],["mega0959","أعراض الأسنان توعية","health",1],["mega0960","أعراض العيون توعية","health",1],["mega0961","أعراض النوم توعية","health",1],["mega0962","أعراض التغذية توعية","health",1],["mega0963","أعراض الفيتامينات والمعادن توعية","health",1],["mega0964","أعراض ضغط الدم توعية","health",1],["mega0965","أعراض السكري توعية","health",1],["mega0966","أعراض الصحة النفسية توعية","health",1],["mega0967","أعراض الحمل والرضاعة توعية","health",1],["mega0968","أعراض كبار السن توعية","health",1],["mega0969","أعراض اللقاحات توعية","health",1],["mega0970","أعراض الحساسية توعية","health",1],["mega0971","أعراض آلام الظهر توعية","health",1],["mega0972","أعراض الصداع توعية","health",1],["mega0973","أعراض الهضم والمعدة توعية","health",1],["mega0974","أعراض صحة القلب توعية","health",1],["mega0975","أعراض التنفس والربو توعية","health",1],["mega0976","أعراض العظام والمفاصل توعية","health",1],["mega0977","أعراض الإقلاع عن التدخين توعية","health",1],["mega0978","أعراض شرب الماء والترطيب توعية","health",1],["mega0979","مصطلحات الفيزياء","terms",0],["mega0980","مصطلحات الكيمياء","terms",0],["mega0981","مصطلحات الترجمة","terms",0],["mega0982","مصطلحات الصحافة والإعلام","terms",0],["mega0983","مصطلحات التسويق","terms",0],["mega0984","مصطلحات المبيعات","terms",2],["mega0985","مصطلحات المحاسبة","terms",2],["mega0986","مصطلحات إدارة المشاريع","terms",0],["mega0987","مصطلحات الموارد البشرية","terms",0],["mega0988","مصطلحات خدمة العملاء","terms",0],["mega0989","مصطلحات اللوجستيات والشحن","terms",0],["mega0990","مصطلحات التأمين","terms",2],["mega0991","مصطلحات البنوك","terms",2],["mega0992","مصطلحات الاستثمار","terms",2],["mega0993","مصطلحات التجارة الإلكترونية","terms",2],["mega0994","مصطلحات الإعلانات","terms",0],["mega0995","مصطلحات الهوية البصرية والبراندنج","terms",0],["mega0996","مصطلحات التسعير","terms",2],["mega0997","مصطلحات المخزون والمستودعات","terms",2],["mega0998","مصطلحات العمل الحر فريلانس","terms",0],["mega0999","غذاء الذكاء الاصطناعي","food",0],["mega1000","غذاء الروبوتات","food",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1001","غذاء الشبكات والإنترنت","food",0],["mega1002","غذاء الأمن السيبراني","food",0],["mega1003","غذاء تحليل البيانات","food",0],["mega1004","غذاء مونتاج الفيديو","food",0],["mega1005","غذاء هندسة الصوت","food",0],["mega1006","غذاء الطباعة ثلاثية الأبعاد","food",0],["mega1007","غذاء الطاقة الشمسية","food",0],["mega1008","غذاء الموتوسيكلات","food",0],["mega1009","غذاء الطيران والطائرات","food",0],["mega1010","غذاء الأقمار الصناعية","food",0],["mega1011","غذاء تطبيقات الموبايل","food",0],["mega1012","غذاء ألعاب الفيديو","food",0],["mega1013","غذاء الواقع الافتراضي","food",0],["mega1014","غذاء البلوك تشين","food",0],["mega1015","غذاء الحوسبة السحابية","food",0],["mega1016","غذاء إنترنت الأشياء","food",0],["mega1017","غذاء البطاريات والشحن","food",0],["mega1018","غذاء القطط","food",0],["mega1019","أساسيات الكلاب","basics",0],["mega1020","أساسيات الأشجار والغابات","basics",0],["mega1021","أساسيات الورد والزهور","basics",0],["mega1022","أساسيات البحار والمحيطات","basics",0],["mega1023","أساسيات الجبال","basics",0],["mega1024","أساسيات الصحراء","basics",0],["mega1025","أساسيات الأنهار والبحيرات","basics",0],["mega1026","أساسيات البراكين والزلازل","basics",0],["mega1027","أساسيات إعادة التدوير","basics",0],["mega1028","أساسيات حماية الحياة البرية","basics",0],["mega1029","أساسيات الحشرات","basics",0],["mega1030","أساسيات الثعابين والزواحف","basics",0],["mega1031","أساسيات الطيور البرية","basics",0],["mega1032","أساسيات الحيتان والدلافين","basics",0],["mega1033","أساسيات الجمال","basics",0],["mega1034","أساسيات الأغنام والماعز","basics",0],["mega1035","أساسيات الأبقار والجاموس","basics",0],["mega1036","أساسيات الأرانب","basics",0],["mega1037","أساسيات الحمام","basics",0],["mega1038","أساسيات الغناء والطرب","basics",0],["mega1039","أساسيات العود","basics",0],["mega1040","أساسيات البيانو","basics",0],["mega1041","أساسيات الكمان","basics",0],["mega1042","أساسيات الجيتار","basics",0],["mega1043","أساسيات الطبول والإيقاع","basics",0],["mega1044","أساسيات الرقص","basics",0],["mega1045","أساسيات التطريز","basics",0],["mega1046","أساسيات الكروشيه والتريكو","basics",0],["mega1047","أساسيات الفخار والخزف","basics",0],["mega1048","أساسيات الزجاج الملون","basics",0],["mega1049","تدريب المجوهرات والإكسسوارات","training",0],["mega1050","تدريب الأزياء والموضة","training",0],["mega1051","تدريب المكياج","training",0],["mega1052","تدريب النحت","training",0],["mega1053","تدريب الألوان المائية","training",0],["mega1054","تدريب الزخرفة الإسلامية","training",0],["mega1055","تدريب العمارة","training",0],["mega1056","تدريب المتاحف","training",0],["mega1057","تدريب الفولكلور والتراث","training",0],["mega1058","تدريب الأمثال الشعبية","training",0],["mega1059","تدريب الحكم والأقوال","training",0],["mega1060","تدريب الدول والعواصم","training",0],["mega1061","تدريب عملات العالم","training",2],["mega1062","تدريب أعلام الدول","training",0],["mega1063","تدريب الاختراعات والمخترعون","training",0],["mega1064","تدريب العلماء والمفكرون","training",0],["mega1065","تدريب المعلومات العامة","training",0],["mega1066","تدريب الفنادق والضيافة","training",0],["mega1067","تدريب الخرائط والملاحة","training",0],["mega1068","تدريب الحدائق والمتنزهات","training",0],["mega1069","تدريب الشواطئ","training",0],["mega1070","تدريب الرحلات البرية","training",0],["mega1071","تدريب الزواج والخطوبة","training",0],["mega1072","تدريب الهدايا","training",0],["mega1073","تدريب الآداب والإتيكيت","training",0],["mega1074","تدريب التواصل والعلاقات","training",0],["mega1075","تدريب الصداقة","training",0],["mega1076","تدريب الجيران والمجتمع","training",0],["mega1077","تدريب التطوع والعمل الخيري","training",0],["mega1078","تدريب لغة الجسد","training",0],["mega1079","تدريب حروف وأصوات الأطفال","training",0],["mega1080","تدريب أرقام وحساب الأطفال","training",0],["mega1081","تدريب قصص الأطفال","training",0],["mega1082","تدريب الألعاب التعليمية","training",0],["mega1083","تدريب علوم الأطفال","training",0],["mega1084","تدريب التقويم والمواعيد","training",0],["mega1085","تدريب القياسات وتحويلات الوحدات","training",0],["mega1086","تدريب الألوان وخلطها","training",0],["mega1087","تدريب الرموز والإيموجي","training",0],["mega1088","تدريب اختصارات لوحة المفاتيح","training",0],["mega1089","تدريب الذاكرة والتذكر","training",0],["mega1090","تدريب إدارة الوقت","training",0],["mega1091","تدريب العادات اليومية","training",0],["mega1092","تدريب القراءة السريعة","training",0],["mega1093","تدريب الخطابة والإلقاء","training",0],["mega1094","تدريب التفاوض","training",0],["mega1095","تدريب حل المشكلات","training",0],["mega1096","تدريب التفكير النقدي","training",0],["mega1097","تدريب اليويو","training",0],["mega1098","تدريب الكاراتيه","training",0],["mega1099","تدريب الكونغ فو","training",0],["mega1100","تدريب الأيكيدو","training",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1101","تدريب المبارزة","training",0],["mega1102","تدريب الرماية الرياضية","training",0],["mega1103","تدريب القفز بالمظلات","training",0],["mega1104","تدريب ركوب الأمواج","training",0],["mega1105","تدريب التزلج على الماء","training",0],["mega1106","تدريب الكرة الطائرة الشاطئية","training",0],["mega1107","تدريب سباق السيارات","training",0],["mega1108","تدريب رالي السيارات","training",0],["mega1109","تدريب الكارتينج","training",0],["mega1110","تدريب الملاكمة التايلاندية","training",0],["mega1111","تدريب التزلج اللوحي الثلجي","training",0],["mega1112","تدريب تزلج المنحدرات","training",0],["mega1113","تدريب التزلج الفني","training",0],["mega1114","تدريب الكيرلنج","training",0],["mega1115","تدريب ألعاب الموبا","training",0],["mega1116","تدريب البياثلون","training",0],["mega1117","تدريب كرة الماء","training",0],["mega1118","تدريب الكايت سيرف","training",0],["mega1119","تدريب الألواح الشراعية","training",0],["mega1120","تدريب الكاياك","training",0],["mega1121","تدريب الرافتينج النهري","training",0],["mega1122","تدريب الطيران الشراعي","training",0],["mega1123","تدريب القفز بالحبل المطاطي","training",0],["mega1124","تدريب الباركور","training",0],["mega1125","تدريب السكيت بورد","training",0],["mega1126","تدريب الدراجات الجبلية","training",0],["mega1127","تدريب الملاحة الرياضية","training",0],["mega1128","تدريب الخماسي الحديث","training",0],["mega1129","تدريب الكابادي","training",0],["mega1130","تدريب كرة الصالات","training",0],["mega1131","تدريب لعبة الغو","training",0],["mega1132","تدريب الماهجونغ","training",0],["mega1133","تدريب السكرابل","training",0],["mega1134","تدريب الضامة","training",0],["mega1135","تدريب المنقلة","training",0],["mega1136","أدوات الكاروم","equipment",0],["mega1137","أدوات البيكلبول","equipment",0],["mega1138","أدوات النتبول","equipment",0],["mega1139","أدوات كرة المراوغة","equipment",0],["mega1140","أدوات الألتميت فريسبي","equipment",0],["mega1141","أدوات لعبة البريدج","equipment",0],["mega1142","أدوات التيك بول","equipment",0],["mega1143","أدوات مصارعة السومو","equipment",0],["mega1144","أدوات الكابويرا","equipment",0],["mega1145","أدوات الكيك بوكسينج","equipment",0],["mega1146","أدوات الجيو جيتسو البرازيلي","equipment",0],["mega1147","أدوات سباق الدرون","equipment",0],["mega1148","أدوات المهندس المدني","equipment",0],["mega1149","أدوات المحامي","equipment",3],["mega1150","أدوات القاضي","equipment",3],["mega1151","أدوات الصيدلي","equipment",0],["mega1152","أدوات الممرض","equipment",0],["mega1153","أدوات الطبيب البيطري","equipment",0],["mega1154","أدوات المعلم","equipment",0],["mega1155","أدوات الأستاذ الجامعي","equipment",0],["mega1156","أدوات المخرج","equipment",0],["mega1157","أدوات الممثل","equipment",0],["mega1158","أدوات كاتب السيناريو","equipment",0],["mega1159","أدوات ميكانيكي السيارات","equipment",0],["mega1160","أدوات الخياط","equipment",0],["mega1161","أدوات الحلاق","equipment",0],["mega1162","أدوات الشيف","equipment",0],["mega1163","أدوات النادل","equipment",0],["mega1164","أدوات سائق التاكسي","equipment",0],["mega1165","أدوات الطيار","equipment",0],["mega1166","أدوات مضيف الطيران","equipment",0],["mega1167","أدوات البحار","equipment",0],["mega1168","أدوات المزارع","equipment",0],["mega1169","أدوات صياد السمك","equipment",0],["mega1170","أدوات أمين المكتبة","equipment",0],["mega1171","أدوات الأرشيفي","equipment",0],["mega1172","أدوات المرشد السياحي","equipment",0],["mega1173","أدوات المدرب الرياضي","equipment",0],["mega1174","أدوات الحكم الرياضي","equipment",0],["mega1175","أدوات الشرطي","equipment",3],["mega1176","أدوات رجل الإطفاء","equipment",0],["mega1177","أدوات المسعف","equipment",0],["mega1178","أدوات مهندس البرمجيات","equipment",0],["mega1179","أدوات مصمم الجرافيك","equipment",0],["mega1180","أدوات مدير المنتج","equipment",0],["mega1181","أدوات رائد الأعمال","equipment",0],["mega1182","أدوات الصائغ","equipment",0],["mega1183","أدوات الإسكافي","equipment",0],["mega1184","غذاء المنجد","food",0],["mega1185","غذاء دهان المباني","food",0],["mega1186","غذاء عامل البناء","food",0],["mega1187","غذاء مهندس الطرق","food",0],["mega1188","غذاء مهندس الكهرباء","food",0],["mega1189","غذاء مهندس الميكانيكا","food",0],["mega1190","غذاء الجيولوجي","food",0],["mega1191","غذاء عالم الآثار","food",0],["mega1192","غذاء المؤرخ","food",0],["mega1193","غذاء الفيلسوف","food",0],["mega1194","غذاء حرفي الزجاج","food",0],["mega1195","غذاء فني الكهرباء الصناعية","food",0],["mega1196","غذاء المساح","food",0],["mega1197","غذاء الجزار","food",0],["mega1198","غذاء الأسود","food",0],["mega1199","غذاء النمور","food",0],["mega1200","غذاء الفهود","food",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1201","غذاء الأفيال","food",0],["mega1202","غذاء الزرافات","food",0],["mega1203","غذاء الحمير الوحشية","food",0],["mega1204","غذاء أفراس النهر","food",0],["mega1205","غذاء وحيد القرن","food",0],["mega1206","غذاء الغوريلا","food",0],["mega1207","غذاء الشمبانزي","food",0],["mega1208","غذاء الكنغر","food",0],["mega1209","غذاء الكوالا","food",0],["mega1210","غذاء الباندا العملاقة","food",0],["mega1211","غذاء الدببة القطبية","food",0],["mega1212","غذاء الذئاب","food",0],["mega1213","غذاء الثعالب","food",0],["mega1214","غذاء السناجب","food",0],["mega1215","غذاء القنافذ","food",0],["mega1216","غذاء الخفافيش","food",0],["mega1217","غذاء البوم","food",0],["mega1218","غذاء النسور والعقبان","food",0],["mega1219","غذاء الصقور","food",0],["mega1220","غذاء البطاريق","food",0],["mega1221","غذاء النعام","food",0],["mega1222","غذاء الطواويس","food",0],["mega1223","غذاء الببغاوات","food",0],["mega1224","غذاء البط","food",0],["mega1225","غذاء الإوز","food",0],["mega1226","غذاء الديك الرومي","food",0],["mega1227","غذاء الحمير","food",0],["mega1228","غذاء البغال","food",0],["mega1229","غذاء الغزلان","food",0],["mega1230","غذاء الوعول والماعز الجبلي","food",0],["mega1231","غذاء اللاما","food",0],["mega1232","غذاء الألبكة","food",0],["mega1233","غذاء الرنة","food",0],["mega1234","غذاء الموس","food",0],["mega1235","غذاء القنادس","food",0],["mega1236","غذاء ثعالب الماء","food",0],["mega1237","غذاء السلاحف البحرية","food",0],["mega1238","غذاء التماسيح","food",0],["mega1239","غذاء الضفادع","food",0],["mega1240","غذاء الأخطبوط","food",0],["mega1241","غذاء الحبار","food",0],["mega1242","غذاء قناديل البحر","food",0],["mega1243","غذاء نجوم البحر","food",0],["mega1244","غذاء أحصنة البحر","food",0],["mega1245","غذاء القروش","food",0],["mega1246","غذاء الدلافين","food",0],["mega1247","غذاء القرود","food",0],["mega1248","غذاء القمح","food",0],["mega1249","طهي الذرة","cooking",0],["mega1250","طهي القطن","cooking",0],["mega1251","طهي قصب السكر","cooking",0],["mega1252","طهي بنجر السكر","cooking",0],["mega1253","طهي البطاطس","cooking",0],["mega1254","طهي الطماطم","cooking",0],["mega1255","طهي الخيار","cooking",0],["mega1256","طهي الباذنجان","cooking",0],["mega1257","طهي الفلفل","cooking",0],["mega1258","طهي البصل","cooking",0],["mega1259","طهي الثوم","cooking",0],["mega1260","طهي الجزر","cooking",0],["mega1261","طهي الخس","cooking",0],["mega1262","طهي السبانخ","cooking",0],["mega1263","طهي البروكلي","cooking",0],["mega1264","طهي القرنبيط","cooking",0],["mega1265","طهي الكوسة","cooking",0],["mega1266","طهي البامية","cooking",0],["mega1267","طهي الملوخية","cooking",0],["mega1268","طهي العدس","cooking",0],["mega1269","طهي الحمص","cooking",0],["mega1270","طهي الفول","cooking",0],["mega1271","طهي الفاصوليا","cooking",0],["mega1272","طهي البازلاء","cooking",0],["mega1273","طهي التفاح","cooking",0],["mega1274","طهي الموز","cooking",0],["mega1275","طهي البرتقال","cooking",0],["mega1276","طهي الليمون","cooking",0],["mega1277","طهي العنب","cooking",0],["mega1278","طهي المانجو","cooking",0],["mega1279","طهي الفراولة","cooking",0],["mega1280","طهي البطيخ","cooking",0],["mega1281","طهي الشمام","cooking",0],["mega1282","طهي الخوخ","cooking",0],["mega1283","طهي المشمش","cooking",0],["mega1284","طهي التين","cooking",0],["mega1285","جغرافيا الرمان","geography",0],["mega1286","جغرافيا الزيتون","geography",0],["mega1287","جغرافيا نخيل التمر","geography",0],["mega1288","جغرافيا جوز الهند","geography",0],["mega1289","جغرافيا الأناناس","geography",0],["mega1290","جغرافيا الكيوي","geography",0],["mega1291","جغرافيا الأفوكادو","geography",0],["mega1292","جغرافيا المطبخ المصري","geography",0],["mega1293","جغرافيا المطبخ الشامي","geography",0],["mega1294","جغرافيا المطبخ المغربي","geography",0],["mega1295","جغرافيا المطبخ الإيطالي","geography",0],["mega1296","جغرافيا المطبخ الياباني","geography",0],["mega1297","جغرافيا المطبخ الهندي","geography",0],["mega1298","جغرافيا مصر","geography",0],["mega1299","جغرافيا السعودية","geography",0],["mega1300","جغرافيا الإمارات","geography",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1301","جغرافيا قطر","geography",0],["mega1302","جغرافيا الكويت","geography",0],["mega1303","جغرافيا عُمان","geography",0],["mega1304","جغرافيا الأردن","geography",0],["mega1305","جغرافيا لبنان","geography",0],["mega1306","جغرافيا سوريا","geography",0],["mega1307","جغرافيا العراق","geography",0],["mega1308","جغرافيا اليمن","geography",0],["mega1309","جغرافيا فلسطين","geography",0],["mega1310","جغرافيا المغرب","geography",0],["mega1311","جغرافيا الجزائر","geography",0],["mega1312","جغرافيا تونس","geography",0],["mega1313","جغرافيا ليبيا","geography",0],["mega1314","جغرافيا السودان","geography",0],["mega1315","جغرافيا تركيا","geography",0],["mega1316","جغرافيا إيران","geography",0],["mega1317","جغرافيا باكستان","geography",0],["mega1318","جغرافيا الهند","geography",0],["mega1319","جغرافيا الصين","geography",0],["mega1320","جغرافيا اليابان","geography",0],["mega1321","جغرافيا كوريا الجنوبية","geography",0],["mega1322","جغرافيا إندونيسيا","geography",0],["mega1323","جغرافيا ماليزيا","geography",0],["mega1324","جغرافيا تايلاند","geography",0],["mega1325","جغرافيا فيتنام","geography",0],["mega1326","جغرافيا الفلبين","geography",0],["mega1327","جغرافيا أستراليا","geography",0],["mega1328","جغرافيا نيوزيلندا","geography",0],["mega1329","جغرافيا الولايات المتحدة","geography",0],["mega1330","جغرافيا كندا","geography",0],["mega1331","جغرافيا المكسيك","geography",0],["mega1332","جغرافيا البرازيل","geography",0],["mega1333","جغرافيا الأرجنتين","geography",0],["mega1334","جغرافيا تشيلي","geography",0],["mega1335","محادثة بيرو","conversation",0],["mega1336","محادثة بريطانيا","conversation",0],["mega1337","محادثة فرنسا","conversation",0],["mega1338","محادثة ألمانيا","conversation",0],["mega1339","محادثة إيطاليا","conversation",0],["mega1340","محادثة إسبانيا","conversation",0],["mega1341","محادثة البرتغال","conversation",0],["mega1342","محادثة هولندا","conversation",0],["mega1343","محادثة السويد","conversation",0],["mega1344","محادثة النرويج","conversation",0],["mega1345","محادثة اليونان","conversation",0],["mega1346","محادثة روسيا","conversation",0],["mega1347","محادثة جنوب أفريقيا","conversation",0],["mega1348","محادثة اللغة الإنجليزية","conversation",0],["mega1349","محادثة اللغة الفرنسية","conversation",0],["mega1350","محادثة اللغة الألمانية","conversation",0],["mega1351","محادثة اللغة الإسبانية","conversation",0],["mega1352","محادثة اللغة الإيطالية","conversation",0],["mega1353","محادثة اللغة البرتغالية","conversation",0],["mega1354","محادثة اللغة الروسية","conversation",0],["mega1355","محادثة اللغة الصينية الماندرين","conversation",0],["mega1356","محادثة اللغة اليابانية","conversation",0],["mega1357","محادثة اللغة الكورية","conversation",0],["mega1358","محادثة اللغة الهندية","conversation",0],["mega1359","محادثة اللغة الأوردية","conversation",0],["mega1360","محادثة اللغة الفارسية","conversation",0],["mega1361","محادثة اللغة التركية","conversation",0],["mega1362","محادثة العبرية","conversation",0],["mega1363","محادثة اللغة اليونانية","conversation",0],["mega1364","محادثة اللغة اللاتينية","conversation",0],["mega1365","محادثة اللغة السواحيلية","conversation",0],["mega1366","محادثة اللغة الأمازيغية","conversation",0],["mega1367","محادثة اللغة الكردية","conversation",0],["mega1368","محادثة اللهجة المصرية","conversation",0],["mega1369","محادثة اللهجة الشامية","conversation",0],["mega1370","محادثة اللهجة الخليجية","conversation",0],["mega1371","محادثة اللهجة المغربية","conversation",0],["mega1372","محادثة العربية الفصحى","conversation",0],["mega1373","محادثة النحو العربي","conversation",0],["mega1374","محادثة الصرف العربي","conversation",0],["mega1375","محادثة البلاغة العربية","conversation",0],["mega1376","محادثة عروض الشعر","conversation",0],["mega1377","محادثة الإملاء العربي","conversation",0],["mega1378","محادثة علامات الترقيم","conversation",0],["mega1379","محادثة الأبجدية العربية","conversation",0],["mega1380","محادثة الحروف الصينية هانزي","conversation",0],["mega1381","محادثة الكانجي الياباني","conversation",0],["mega1382","محادثة الهيراغانا","conversation",0],["mega1383","محادثة الكاتاكانا","conversation",0],["mega1384","محادثة الهانغول الكوري","conversation",0],["mega1385","محادثة الأبجدية السيريلية","conversation",0],["mega1386","محادثة لغة الإشارة","conversation",0],["mega1387","محادثة طريقة برايل","conversation",0],["mega1388","محادثة شفرة مورس","conversation",0],["mega1389","محادثة علم الصوتيات","conversation",0],["mega1390","محادثة علم الدلالات","conversation",0],["mega1391","محادثة علم المعاجم","conversation",0],["mega1392","محادثة أصول الكلمات والاشتقاق","conversation",0],["mega1393","محادثة ثنائية اللغة واكتسابها","conversation",0],["mega1394","محادثة محادثة السفر","conversation",0],["mega1395","محادثة المصطلحات الطبية بالإنجليزية","conversation",0],["mega1396","محادثة المصطلحات القانونية","conversation",3],["mega1397","محادثة الكتابة الإبداعية","conversation",0],["mega1398","محادثة رياضيات الجبر","conversation",0],["mega1399","مصطلحات الهندسة الرياضية","terms",0],["mega1400","مصطلحات حساب المثلثات","terms",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1401","مصطلحات الإحصاء","terms",0],["mega1402","مصطلحات الاحتمالات","terms",0],["mega1403","مصطلحات المنطق الرياضي","terms",0],["mega1404","مصطلحات نظرية الأعداد","terms",0],["mega1405","مصطلحات التفاضل والتكامل","terms",0],["mega1406","مصطلحات الفيزياء الحرارية","terms",0],["mega1407","مصطلحات البصريات","terms",0],["mega1408","مصطلحات الصوتيات الفيزيائية","terms",0],["mega1409","مصطلحات الكهرومغناطيسية","terms",0],["mega1410","مصطلحات النسبية","terms",0],["mega1411","مصطلحات فيزياء الكم","terms",0],["mega1412","مصطلحات الذرة","terms",0],["mega1413","مصطلحات الجزيئات","terms",0],["mega1414","مصطلحات الكيمياء العضوية","terms",0],["mega1415","مصطلحات الكيمياء التحليلية","terms",0],["mega1416","مصطلحات الجدول الدوري","terms",0],["mega1417","مصطلحات الأحماض والقواعد","terms",0],["mega1418","مصطلحات الكيمياء الحيوية","terms",0],["mega1419","مصطلحات الخلية","terms",0],["mega1420","مصطلحات الوراثة","terms",0],["mega1421","مصطلحات التطور توعية علمية","terms",0],["mega1422","مصطلحات التشريح","terms",0],["mega1423","مصطلحات الفسيولوجيا","terms",0],["mega1424","مصطلحات الميكروبيولوجي","terms",0],["mega1425","مصطلحات الفيروسات","terms",0],["mega1426","مصطلحات المناعة","terms",1],["mega1427","مصطلحات علم النبات","terms",0],["mega1428","مصطلحات الجيولوجيا","terms",0],["mega1429","مصطلحات المعادن","terms",0],["mega1430","مصطلحات الصخور","terms",0],["mega1431","مصطلحات علم التربة","terms",0],["mega1432","مصطلحات المناخ","terms",0],["mega1433","مصطلحات الكواكب","terms",0],["mega1434","مصطلحات النجوم","terms",0],["mega1435","مصطلحات المجرات","terms",0],["mega1436","مصطلحات الثقوب السوداء","terms",0],["mega1437","مصطلحات القمر","terms",0],["mega1438","مصطلحات الشمس","terms",0],["mega1439","مصطلحات الكسوف والخسوف","terms",0],["mega1440","مصطلحات الجاذبية","terms",0],["mega1441","مصطلحات الطاقة","terms",0],["mega1442","مصطلحات الحركة والقوى","terms",0],["mega1443","مصطلحات علم الكهرباء","terms",0],["mega1444","مصطلحات المغناطيس","terms",0],["mega1445","مصطلحات الضوء","terms",0],["mega1446","مصطلحات علم الصوت","terms",0],["mega1447","مصطلحات الحرارة","terms",0],["mega1448","مصطلحات الهواتف الذكية","terms",0],["mega1449","مصطلحات الحواسيب المحمولة","terms",0],["mega1450","مصطلحات الأجهزة اللوحية","terms",0],["mega1451","مصطلحات الساعات الذكية","terms",0],["mega1452","مصطلحات السماعات","terms",0],["mega1453","مصطلحات الكاميرات الرقمية","terms",0],["mega1454","مصطلحات الطابعات","terms",0],["mega1455","مصطلحات الماسحات الضوئية","terms",0],["mega1456","مصطلحات الشاشات","terms",0],["mega1457","مصطلحات فأرة الحاسوب","terms",0],["mega1458","مصطلحات وحدات التخزين المحمولة","terms",0],["mega1459","مصطلحات الأقراص الصلبة وSSD","terms",0],["mega1460","مصطلحات ذاكرة رام","terms",0],["mega1461","مصطلحات المعالجات","terms",0],["mega1462","مصطلحات كروت الشاشة","terms",0],["mega1463","مصطلحات اللوحات الأم","terms",0],["mega1464","مصطلحات أنظمة التشغيل","terms",0],["mega1465","مصطلحات ويندوز","terms",0],["mega1466","مصطلحات لينكس","terms",0],["mega1467","مصطلحات أندرويد","terms",0],["mega1468","مصطلحات نظام آيفون iOS","terms",0],["mega1469","مصطلحات المتصفحات","terms",0],["mega1470","مصطلحات البريد الإلكتروني","terms",0],["mega1471","مصطلحات محركات البحث","terms",0],["mega1472","مصطلحات الخرائط الرقمية","terms",0],["mega1473","مصطلحات الدفع الإلكتروني","terms",0],["mega1474","مصطلحات المحافظ الرقمية","terms",0],["mega1475","مصطلحات كلمات المرور","terms",0],["mega1476","مصطلحات النسخ الاحتياطي","terms",0],["mega1477","مصطلحات اجتماعات الفيديو","terms",0],["mega1478","مصطلحات البث المباشر","terms",0],["mega1479","مصطلحات البودكاست التقني","terms",0],["mega1480","مصطلحات تحرير الصور","terms",0],["mega1481","مصطلحات النمذجة ثلاثية الأبعاد","terms",0],["mega1482","مصطلحات الواقع المعزز","terms",0],["mega1483","مصطلحات الطباعة الملونة","terms",0],["mega1484","مصطلحات المدن الذكية","terms",0],["mega1485","مصطلحات السيارات ذاتية القيادة","terms",0],["mega1486","مصطلحات الروبوتات المنزلية","terms",0],["mega1487","مصطلحات الذكاء الاصطناعي التوليدي","terms",0],["mega1488","مصطلحات التعلم الآلي","terms",0],["mega1489","مصطلحات معالجة اللغة الطبيعية","terms",0],["mega1490","مصطلحات الرؤية الحاسوبية","terms",0],["mega1491","مصطلحات البيانات الضخمة","terms",0],["mega1492","مصطلحات الحوسبة الكمومية","terms",0],["mega1493","مصطلحات التلفزيونات الذكية","terms",0],["mega1494","مصطلحات مكبرات الصوت الذكية","terms",0],["mega1495","مصطلحات الشواحن والكابلات","terms",0],["mega1496","مصطلحات البرامج المكتبية","terms",0],["mega1497","مصطلحات تحويل الملفات","terms",0],["mega1498","مصطلحات الثلاجة","terms",0],["mega1499","سلامة غسالة الملابس","safety",0],["mega1500","سلامة مجفف الملابس","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1501","سلامة الفرن المنزلي","safety",0],["mega1502","سلامة الميكروويف","safety",0],["mega1503","سلامة خلاط المطبخ","safety",0],["mega1504","سلامة عصارة الفواكه","safety",0],["mega1505","سلامة المكنسة الكهربائية","safety",0],["mega1506","سلامة مكواة الملابس","safety",0],["mega1507","سلامة سخان المياه","safety",0],["mega1508","سلامة المروحة المنزلية","safety",0],["mega1509","سلامة المدفأة المنزلية","safety",0],["mega1510","سلامة المصباح المنزلي","safety",0],["mega1511","سلامة الأثاث الخشبي","safety",0],["mega1512","سلامة الكنب المنزلي","safety",0],["mega1513","سلامة الأسرة والمراتب","safety",0],["mega1514","سلامة خزائن الملابس","safety",0],["mega1515","سلامة الأبواب المنزلية","safety",0],["mega1516","سلامة النوافذ المنزلية","safety",0],["mega1517","سلامة أقفال الأبواب","safety",0],["mega1518","سلامة مفاتيح الأبواب","safety",0],["mega1519","سلامة المسامير والبراغي","safety",0],["mega1520","سلامة مفك البراغي","safety",0],["mega1521","سلامة المثقاب الكهربائي","safety",0],["mega1522","سلامة المنشار اليدوي","safety",0],["mega1523","سلامة المطرقة","safety",0],["mega1524","سلامة مفتاح الربط","safety",0],["mega1525","سلامة شريط القياس","safety",0],["mega1526","سلامة الميزان المنزلي","safety",0],["mega1527","سلامة ساعة الحائط","safety",0],["mega1528","سلامة المرآة المنزلية","safety",0],["mega1529","سلامة الزجاج المنزلي","safety",0],["mega1530","سلامة ورق الحائط","safety",0],["mega1531","سلامة الأرضيات المنزلية","safety",0],["mega1532","سلامة السيراميك المنزلي","safety",0],["mega1533","سلامة الرخام المنزلي","safety",0],["mega1534","سلامة أدوات المطبخ","safety",0],["mega1535","سلامة سكاكين المطبخ","safety",0],["mega1536","سلامة أواني الطبخ","safety",0],["mega1537","سلامة أطباق التقديم","safety",0],["mega1538","سلامة الأكواب المنزلية","safety",0],["mega1539","سلامة الحديقة المنزلية","safety",0],["mega1540","سلامة أدوات الحديقة","safety",0],["mega1541","سلامة الري المنزلي","safety",0],["mega1542","سلامة حمام السباحة المنزلي","safety",0],["mega1543","سلامة المصعد المنزلي","safety",0],["mega1544","سلامة السلالم المنزلية","safety",0],["mega1545","سلامة أسطح المنازل","safety",0],["mega1546","سلامة الغلاية الكهربائية","safety",0],["mega1547","سلامة محمصة الخبز","safety",0],["mega1548","سلامة القانون (آلة موسيقية)","safety",3],["mega1549","أساسيات الناي","basics",0],["mega1550","أساسيات التشيلو","basics",0],["mega1551","أساسيات الكونترباص","basics",0],["mega1552","أساسيات الهارب","basics",0],["mega1553","أساسيات الفلوت","basics",0],["mega1554","أساسيات الكلارينيت","basics",0],["mega1555","أساسيات الساكسفون","basics",0],["mega1556","أساسيات الترومبيت","basics",0],["mega1557","أساسيات الأكورديون","basics",0],["mega1558","أساسيات الأورغ","basics",0],["mega1559","أساسيات المزمار","basics",0],["mega1560","أساسيات الرق","basics",0],["mega1561","أساسيات الدف","basics",0],["mega1562","أساسيات الطبلة","basics",0],["mega1563","أساسيات المزهر","basics",0],["mega1564","أساسيات الرسم الزيتي","basics",0],["mega1565","أساسيات الرسم بالفحم","basics",0],["mega1566","أساسيات الرسم بالباستيل","basics",0],["mega1567","أساسيات الرسم الرقمي","basics",0],["mega1568","أساسيات رسم الأنمي","basics",0],["mega1569","أساسيات المانغا","basics",0],["mega1570","أساسيات الكاريكاتير","basics",0],["mega1571","أساسيات الخط الكوفي","basics",0],["mega1572","أساسيات الخط الديواني","basics",0],["mega1573","أساسيات الفسيفساء","basics",0],["mega1574","أساسيات الزخرفة الخشبية","basics",0],["mega1575","أساسيات نحت الخشب","basics",0],["mega1576","أساسيات الأوريغامي","basics",0],["mega1577","أساسيات قص الورق","basics",0],["mega1578","أساسيات صناعة الشموع","basics",0],["mega1579","أساسيات صناعة الصابون","basics",0],["mega1580","أساسيات الغزل والنسيج","basics",0],["mega1581","أساسيات صباغة الأقمشة","basics",0],["mega1582","أعراض الطباعة على القماش توعية","health",1],["mega1583","أعراض المسرح توعية","health",1],["mega1584","أعراض التمثيل توعية","health",1],["mega1585","أعراض الإخراج المسرحي توعية","health",1],["mega1586","أعراض التصوير السينمائي توعية","health",1],["mega1587","أعراض كتابة القصص توعية","health",1],["mega1588","أعراض كتابة الرواية توعية","health",1],["mega1589","أعراض الشعر العامي توعية","health",1],["mega1590","أعراض الربابة توعية","health",1],["mega1591","أعراض البزق توعية","health",1],["mega1592","أعراض الأرغول توعية","health",1],["mega1593","أعراض الترومبون توعية","health",1],["mega1594","أعراض الباسون توعية","health",1],["mega1595","أعراض صناعة الجلود توعية","health",1],["mega1596","أعراض فن الكولاج توعية","health",1],["mega1597","أعراض فن العرائس توعية","health",1],["mega1598","أعراض الجلد توعية","health",1],["mega1599","أعراض الأظافر توعية","health",1],["mega1600","أعراض الأذن توعية","health",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1601","أعراض الأنف توعية","health",1],["mega1602","أعراض الحلق توعية","health",1],["mega1603","أعراض الرئة توعية","health",1],["mega1604","أعراض الكبد توعية","health",1],["mega1605","أعراض الكلى توعية","health",1],["mega1606","أعراض الأمعاء توعية","health",1],["mega1607","أعراض العضلات توعية","health",1],["mega1608","أعراض الأعصاب توعية","health",1],["mega1609","أعراض الدماغ توعية","health",1],["mega1610","أعراض التوتر توعية","health",1],["mega1611","أعراض القلق توعية","health",1],["mega1612","أعراض الاكتئاب توعية","health",1],["mega1613","أعراض الإدمان توعية","health",1],["mega1614","أعراض السمنة توعية","health",1],["mega1615","أعراض النحافة توعية","health",1],["mega1616","أعراض اللياقة القلبية توعية","health",1],["mega1617","أعراض تمارين الإطالة توعية","health",1],["mega1618","أعراض وضعية الجسم توعية","health",1],["mega1619","أعراض آلام الرقبة توعية","health",1],["mega1620","أعراض آلام الكتف توعية","health",1],["mega1621","أعراض آلام الركبة توعية","health",1],["mega1622","أعراض الإصابات الرياضية توعية","health",1],["mega1623","أعراض الحروق توعية","health",1],["mega1624","أعراض الجروح توعية","health",1],["mega1625","أعراض الكسور توعية","health",1],["mega1626","أعراض اللدغات توعية","health",1],["mega1627","أعراض التسمم الغذائي توعية","health",1],["mega1628","أعراض الحمى توعية","health",1],["mega1629","أعراض السعال توعية","health",1],["mega1630","أعراض الزكام توعية","health",1],["mega1631","أعراض الإنفلونزا توعية","health",1],["mega1632","أعراض كورونا توعية","health",1],["mega1633","أعراض ضغط العين توعية","health",1],["mega1634","أعراض السمع توعية","health",1],["mega1635","أعراض اللثة توعية","health",1],["mega1636","أعراض الفم توعية","health",1],["mega1637","أعراض الغدة الدرقية توعية","health",1],["mega1638","أعراض الهرمونات توعية","health",1],["mega1639","أعراض الدورة الشهرية توعية","health",1],["mega1640","أعراض نمو الأطفال توعية","health",1],["mega1641","أعراض المناعة توعية","health",1],["mega1642","أعراض الجهاز البولي والمثانة توعية","health",1],["mega1643","أعراض صحة القدم توعية","health",1],["mega1644","أعراض التوازن والدوخة توعية","health",1],["mega1645","أعراض الأنيميا توعية","health",1],["mega1646","أعراض الكوليسترول توعية","health",1],["mega1647","أعراض التنفس والاسترخاء توعية","health",1],["mega1648","أعراض القانون المدني توعية","health",1],["mega1649","مصطلحات القانون الجنائي","terms",3],["mega1650","مصطلحات قانون العمل","terms",3],["mega1651","مصطلحات العقود","terms",3],["mega1652","مصطلحات قانون الشركات","terms",3],["mega1653","مصطلحات الضرائب","terms",2],["mega1654","مصطلحات الجمارك","terms",3],["mega1655","مصطلحات الملكية الفكرية","terms",0],["mega1656","مصطلحات براءات الاختراع","terms",3],["mega1657","مصطلحات حقوق النشر","terms",3],["mega1658","مصطلحات التحكيم","terms",3],["mega1659","مصطلحات الوساطة","terms",3],["mega1660","مصطلحات المحاكم","terms",3],["mega1661","مصطلحات الإدارة المالية","terms",0],["mega1662","مصطلحات الميزانية الشخصية","terms",2],["mega1663","مصطلحات الادخار","terms",2],["mega1664","مصطلحات القروض","terms",2],["mega1665","مصطلحات بطاقات الائتمان","terms",2],["mega1666","مصطلحات الرهن العقاري","terms",2],["mega1667","مصطلحات السندات","terms",2],["mega1668","مصطلحات صناديق الاستثمار","terms",2],["mega1669","مصطلحات ريادة الأعمال","terms",0],["mega1670","مصطلحات خطة العمل","terms",0],["mega1671","مصطلحات دراسة الجدوى","terms",0],["mega1672","مصطلحات إدارة المخاطر","terms",0],["mega1673","مصطلحات إدارة الجودة","terms",0],["mega1674","مصطلحات الإنتاجية","terms",0],["mega1675","مصطلحات المشتريات","terms",2],["mega1676","مصطلحات العلاقات العامة","terms",0],["mega1677","مصطلحات خدمة ما بعد البيع","terms",0],["mega1678","مصطلحات تحليل السوق","terms",0],["mega1679","مصطلحات تحليل المنافسين","terms",0],["mega1680","مصطلحات المحتوى التسويقي","terms",0],["mega1681","مصطلحات البريد التسويقي","terms",0],["mega1682","مصطلحات إدارة الفرق","terms",0],["mega1683","مصطلحات القيادة","terms",0],["mega1684","مصطلحات اجتماعات العمل","terms",0],["mega1685","مصطلحات السيرة الذاتية","terms",0],["mega1686","مصطلحات العمل عن بعد","terms",0],["mega1687","مصطلحات إدارة المكاتب","terms",0],["mega1688","مصطلحات حماية المستهلك","terms",0],["mega1689","مصطلحات الامتياز التجاري","terms",2],["mega1690","مصطلحات إدارة الأزمات","terms",0],["mega1691","مصطلحات إدارة التغيير","terms",0],["mega1692","مصطلحات إدارة الأداء","terms",0],["mega1693","مصطلحات التدريب والتطوير","terms",0],["mega1694","مصطلحات السلامة المهنية","terms",0],["mega1695","مصطلحات أخلاقيات العمل","terms",0],["mega1696","مصطلحات حوكمة الشركات","terms",0],["mega1697","مصطلحات التخطيط الاستراتيجي","terms",0],["mega1698","مصطلحات رياضيات ابتدائي","terms",0],["mega1699","تمارين رياضيات إعدادي","exercises",0],["mega1700","تمارين رياضيات ثانوي","exercises",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1701","تمارين علوم ابتدائي","exercises",0],["mega1702","تمارين علوم إعدادي","exercises",0],["mega1703","تمارين لغة عربية ابتدائي","exercises",0],["mega1704","تمارين لغة عربية إعدادي","exercises",0],["mega1705","تمارين لغة عربية ثانوي","exercises",0],["mega1706","تمارين إنجليزية مدرسية","exercises",0],["mega1707","تمارين قواعد إنجليزية","exercises",0],["mega1708","تمارين فرنسية مدرسية","exercises",0],["mega1709","تمارين دراسات اجتماعية","exercises",0],["mega1710","تمارين تربية دينية تعليمية","exercises",0],["mega1711","تمارين فلسفة","exercises",0],["mega1712","تمارين علم نفس","exercises",0],["mega1713","تمارين علم اجتماع","exercises",0],["mega1714","تمارين تاريخ مصر","exercises",0],["mega1715","تمارين تاريخ إسلامي تعليمي","exercises",0],["mega1716","تمارين حضارة فرعونية","exercises",0],["mega1717","تمارين آثار مصرية","exercises",0],["mega1718","تمارين مذاكرة فعالة","exercises",0],["mega1719","تمارين مراجعة امتحانات","exercises",0],["mega1720","تمارين حل مسائل وتمارين","exercises",0],["mega1721","تمارين كتابة مقال مدرسي","exercises",0],["mega1722","تمارين بحث مدرسي","exercises",0],["mega1723","تمارين عرض تقديمي مدرسي","exercises",0],["mega1724","تمارين تعلم ذاتي","exercises",0],["mega1725","تمارين تعليم إلكتروني","exercises",0],["mega1726","تمارين تنظيم دروس خصوصية","exercises",0],["mega1727","تمارين إدارة الواجبات","exercises",0],["mega1728","تمارين تركيز وانتباه","exercises",0],["mega1729","تمارين خرائط ذهنية","exercises",0],["mega1730","تمارين تلخيص الدروس","exercises",0],["mega1731","تمارين بطاقات تعليمية","exercises",0],["mega1732","تمارين اختبارات ذاتية","exercises",0],["mega1733","تمارين كتابة يوميات","exercises",0],["mega1734","تمارين تدوين ملاحظات","exercises",0],["mega1735","تمارين برمجة أطفال","exercises",0],["mega1736","تمارين مسابقات علمية","exercises",0],["mega1737","تمارين منح دراسية","exercises",0],["mega1738","تمارين جامعات وتوجيه","exercises",0],["mega1739","تمارين تخصصات جامعية","exercises",0],["mega1740","تمارين دراسة الطب","exercises",0],["mega1741","تمارين دراسة الهندسة","exercises",0],["mega1742","تمارين دراسة القانون","exercises",3],["mega1743","تمارين دراسة التجارة","exercises",2],["mega1744","تمارين دراسة الآداب","exercises",0],["mega1745","تمارين التفاضل والتكامل المدرسي","exercises",0],["mega1746","تمارين إحصاء مدرسي","exercises",0],["mega1747","تمارين الهندسة المدرسية","exercises",0],["mega1748","تمارين الدراجات الكهربائية","exercises",0],["mega1749","صيانة السكوتر الكهربائي","maintenance",0],["mega1750","صيانة مترو الأنفاق","maintenance",0],["mega1751","صيانة الأتوبيسات","maintenance",0],["mega1752","صيانة الترام","maintenance",0],["mega1753","صيانة السفن","maintenance",0],["mega1754","صيانة الغواصات","maintenance",0],["mega1755","صيانة الطائرات الشراعية","maintenance",0],["mega1756","صيانة المنطاد","maintenance",0],["mega1757","صيانة الصواريخ","maintenance",0],["mega1758","صيانة المركبات الفضائية","maintenance",0],["mega1759","صيانة الشاحنات","maintenance",0],["mega1760","صيانة الجرارات الزراعية","maintenance",0],["mega1761","صيانة الرافعات","maintenance",0],["mega1762","صيانة الحفارات","maintenance",0],["mega1763","صيانة السيارات الهجينة","maintenance",0],["mega1764","صيانة إطارات السيارات","maintenance",0],["mega1765","صيانة محركات السيارات","maintenance",0],["mega1766","صيانة الوقود","maintenance",0],["mega1767","صيانة محطات الوقود","maintenance",0],["mega1768","صيانة الطرق السريعة","maintenance",0],["mega1769","صيانة الجسور","maintenance",0],["mega1770","صيانة الأنفاق","maintenance",0],["mega1771","صيانة الموانئ","maintenance",0],["mega1772","صيانة المطارات","maintenance",0],["mega1773","صيانة المدن","maintenance",0],["mega1774","صيانة القرى","maintenance",0],["mega1775","صيانة الأسواق","maintenance",0],["mega1776","صيانة المولات","maintenance",0],["mega1777","صيانة المكتبات","maintenance",0],["mega1778","صيانة أماكن المدارس","maintenance",0],["mega1779","صيانة أماكن المستشفيات","maintenance",0],["mega1780","صيانة عمارة المساجد","maintenance",0],["mega1781","صيانة عمارة الكنائس","maintenance",0],["mega1782","صيانة القلاع","maintenance",0],["mega1783","صيانة الأهرامات","maintenance",0],["mega1784","صيانة المعابد الأثرية","maintenance",0],["mega1785","صيانة حدائق الحيوان","maintenance",0],["mega1786","صيانة الشلالات","maintenance",0],["mega1787","صيانة الكهوف","maintenance",0],["mega1788","صيانة الجزر","maintenance",0],["mega1789","صيانة القطب الشمالي","maintenance",0],["mega1790","صيانة القطب الجنوبي","maintenance",0],["mega1791","صيانة جمع الطوابع","maintenance",0],["mega1792","صيانة جمع العملات","maintenance",2],["mega1793","صيانة طي الورق كهواية","maintenance",0],["mega1794","صيانة ألغاز البازل","maintenance",0],["mega1795","صيانة الألعاب اللوحية","maintenance",0],["mega1796","صيانة النماذج المصغرة","maintenance",0],["mega1797","صيانة جمع البطاقات البريدية","maintenance",0],["mega1798","سلامة الكريكيت","safety",0],["mega1799","سلامة الرغبي","safety",0],["mega1800","سلامة هوكي الجليد","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1801","سلامة هوكي الميدان","safety",0],["mega1802","سلامة الجمباز","safety",0],["mega1803","سلامة المصارعة","safety",0],["mega1804","سلامة الجودو","safety",0],["mega1805","سلامة التايكوندو","safety",0],["mega1806","سلامة الغوص","safety",0],["mega1807","سلامة التجديف","safety",0],["mega1808","سلامة ألعاب القوى","safety",0],["mega1809","سلامة الترايثلون","safety",0],["mega1810","سلامة البيسبول","safety",0],["mega1811","سلامة كرة القدم الأمريكية","safety",0],["mega1812","سلامة اللاكروس","safety",0],["mega1813","سلامة الدومينو","safety",0],["mega1814","سلامة طاولة الزهر","safety",0],["mega1815","سلامة الكوتشينة","safety",0],["mega1816","سلامة الكلمات المتقاطعة","safety",0],["mega1817","سلامة مكعب روبيك","safety",0],["mega1818","تنظيف تنظيف المنزل","cleaning",0],["mega1819","تنظيف تنظيم وترتيب البيت","cleaning",0],["mega1820","تنظيف الديكور الداخلي","cleaning",0],["mega1821","تنظيف السباكة","cleaning",0],["mega1822","تنظيف الكهرباء المنزلية","cleaning",0],["mega1823","تنظيف النجارة","cleaning",0],["mega1824","تنظيف الحدادة واللحام","cleaning",0],["mega1825","تنظيف التكييف والتبريد","cleaning",0],["mega1826","تنظيف الأجهزة المنزلية","cleaning",0],["mega1827","تنظيف غسيل وكي الملابس","cleaning",0],["mega1828","تنظيف التخزين والتعبئة","cleaning",0],["mega1829","تنظيف نقل العفش","cleaning",0],["mega1830","تنظيف أمن المنزل","cleaning",0],["mega1831","تنظيف إضاءة المنزل","cleaning",0],["mega1832","تنظيف الستائر والمفروشات","cleaning",0],["mega1833","تنظيف السجاد","cleaning",0],["mega1834","تنظيف تصميم المطابخ","cleaning",0],["mega1835","تنظيف تجديد الحمامات","cleaning",0],["mega1836","تنظيف البلكونة والنباتات الداخلية","cleaning",0],["mega1837","تنظيف العزل الحراري والصوتي","cleaning",0],["mega1838","تنظيف الحلويات","cleaning",0],["mega1839","بدائل المخبوزات والعجائن","alternatives",0],["mega1840","بدائل التوابل والبهارات","alternatives",0],["mega1841","بدائل حفظ الأغذية","alternatives",0],["mega1842","بدائل المطبخ الصحي","alternatives",0],["mega1843","بدائل وصفات الأطفال","alternatives",0],["mega1844","بدائل الشواء والمشويات","alternatives",0],["mega1845","بدائل الأسماك والمأكولات البحرية","alternatives",0],["mega1846","بدائل اللحوم","alternatives",0],["mega1847","بدائل الخضار والفاكهة","alternatives",0],["mega1848","بدائل الأجبان والألبان","alternatives",0],["mega1849","بدائل البيض","alternatives",0],["mega1850","بدائل الأرز والمكرونة","alternatives",0],["mega1851","بدائل الشوربات","alternatives",0],["mega1852","بدائل السلطات","alternatives",0],["mega1853","بدائل الصوصات","alternatives",0],["mega1854","بدائل البيتزا","alternatives",0],["mega1855","بدائل البرجر والساندويتشات","alternatives",0],["mega1856","بدائل الآيس كريم","alternatives",0],["mega1857","بدائل الشوكولاتة","alternatives",0],["mega1858","فحوصات الأسنان توعية","health",1],["mega1859","فحوصات العيون توعية","health",1],["mega1860","فحوصات النوم توعية","health",1],["mega1861","فحوصات التغذية توعية","health",1],["mega1862","فحوصات الفيتامينات والمعادن توعية","health",1],["mega1863","فحوصات ضغط الدم توعية","health",1],["mega1864","فحوصات السكري توعية","health",1],["mega1865","فحوصات الصحة النفسية توعية","health",1],["mega1866","فحوصات الحمل والرضاعة توعية","health",1],["mega1867","فحوصات كبار السن توعية","health",1],["mega1868","فحوصات اللقاحات توعية","health",1],["mega1869","فحوصات الحساسية توعية","health",1],["mega1870","فحوصات آلام الظهر توعية","health",1],["mega1871","فحوصات الصداع توعية","health",1],["mega1872","فحوصات الهضم والمعدة توعية","health",1],["mega1873","فحوصات صحة القلب توعية","health",1],["mega1874","فحوصات التنفس والربو توعية","health",1],["mega1875","فحوصات العظام والمفاصل توعية","health",1],["mega1876","فحوصات الإقلاع عن التدخين توعية","health",1],["mega1877","فحوصات شرب الماء والترطيب توعية","health",1],["mega1878","تطبيقات الفيزياء","apps",0],["mega1879","تطبيقات الكيمياء","apps",0],["mega1880","تطبيقات الترجمة","apps",0],["mega1881","تطبيقات الصحافة والإعلام","apps",0],["mega1882","تطبيقات التسويق","apps",0],["mega1883","تطبيقات المبيعات","apps",2],["mega1884","تطبيقات المحاسبة","apps",2],["mega1885","تطبيقات إدارة المشاريع","apps",0],["mega1886","تطبيقات الموارد البشرية","apps",0],["mega1887","تطبيقات خدمة العملاء","apps",0],["mega1888","تطبيقات اللوجستيات والشحن","apps",0],["mega1889","تطبيقات التأمين","apps",2],["mega1890","تطبيقات البنوك","apps",2],["mega1891","تطبيقات الاستثمار","apps",2],["mega1892","تطبيقات التجارة الإلكترونية","apps",2],["mega1893","تطبيقات الإعلانات","apps",0],["mega1894","تطبيقات الهوية البصرية والبراندنج","apps",0],["mega1895","تطبيقات التسعير","apps",2],["mega1896","تطبيقات المخزون والمستودعات","apps",2],["mega1897","تطبيقات العمل الحر فريلانس","apps",0],["mega1898","سلوك الذكاء الاصطناعي","behavior",0],["mega1899","سلوك الروبوتات","behavior",0],["mega1900","سلوك الشبكات والإنترنت","behavior",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega1901","سلوك الأمن السيبراني","behavior",0],["mega1902","سلوك تحليل البيانات","behavior",0],["mega1903","سلوك مونتاج الفيديو","behavior",0],["mega1904","سلوك هندسة الصوت","behavior",0],["mega1905","سلوك الطباعة ثلاثية الأبعاد","behavior",0],["mega1906","سلوك الطاقة الشمسية","behavior",0],["mega1907","سلوك الموتوسيكلات","behavior",0],["mega1908","سلوك الطيران والطائرات","behavior",0],["mega1909","سلوك الأقمار الصناعية","behavior",0],["mega1910","سلوك تطبيقات الموبايل","behavior",0],["mega1911","سلوك ألعاب الفيديو","behavior",0],["mega1912","سلوك الواقع الافتراضي","behavior",0],["mega1913","سلوك البلوك تشين","behavior",0],["mega1914","سلوك الحوسبة السحابية","behavior",0],["mega1915","سلوك إنترنت الأشياء","behavior",0],["mega1916","سلوك البطاريات والشحن","behavior",0],["mega1917","سلوك القطط","behavior",0],["mega1918","مصطلحات الكلاب","terms",0],["mega1919","مصطلحات الأشجار والغابات","terms",0],["mega1920","مصطلحات الورد والزهور","terms",0],["mega1921","مصطلحات البحار والمحيطات","terms",0],["mega1922","مصطلحات الجبال","terms",0],["mega1923","مصطلحات الصحراء","terms",0],["mega1924","مصطلحات الأنهار والبحيرات","terms",0],["mega1925","مصطلحات البراكين والزلازل","terms",0],["mega1926","مصطلحات إعادة التدوير","terms",0],["mega1927","مصطلحات حماية الحياة البرية","terms",0],["mega1928","مصطلحات الحشرات","terms",0],["mega1929","مصطلحات الثعابين والزواحف","terms",0],["mega1930","مصطلحات الطيور البرية","terms",0],["mega1931","مصطلحات الحيتان والدلافين","terms",0],["mega1932","مصطلحات الجمال","terms",0],["mega1933","مصطلحات الأغنام والماعز","terms",0],["mega1934","مصطلحات الأبقار والجاموس","terms",0],["mega1935","مصطلحات الأرانب","terms",0],["mega1936","مصطلحات الحمام","terms",0],["mega1937","مصطلحات الغناء والطرب","terms",0],["mega1938","مصطلحات العود","terms",0],["mega1939","مصطلحات البيانو","terms",0],["mega1940","مصطلحات الكمان","terms",0],["mega1941","مصطلحات الجيتار","terms",0],["mega1942","مصطلحات الطبول والإيقاع","terms",0],["mega1943","مصطلحات الرقص","terms",0],["mega1944","مصطلحات التطريز","terms",0],["mega1945","مصطلحات الكروشيه والتريكو","terms",0],["mega1946","مصطلحات الفخار والخزف","terms",0],["mega1947","مصطلحات الزجاج الملون","terms",0],["mega1948","سلامة المجوهرات والإكسسوارات","safety",0],["mega1949","سلامة الأزياء والموضة","safety",0],["mega1950","سلامة المكياج","safety",0],["mega1951","سلامة النحت","safety",0],["mega1952","سلامة الألوان المائية","safety",0],["mega1953","سلامة الزخرفة الإسلامية","safety",0],["mega1954","سلامة العمارة","safety",0],["mega1955","سلامة المتاحف","safety",0],["mega1956","سلامة الفولكلور والتراث","safety",0],["mega1957","سلامة الأمثال الشعبية","safety",0],["mega1958","سلامة الحكم والأقوال","safety",0],["mega1959","سلامة الدول والعواصم","safety",0],["mega1960","سلامة عملات العالم","safety",2],["mega1961","سلامة أعلام الدول","safety",0],["mega1962","سلامة الاختراعات والمخترعون","safety",0],["mega1963","سلامة العلماء والمفكرون","safety",0],["mega1964","سلامة المعلومات العامة","safety",0],["mega1965","سلامة الفنادق والضيافة","safety",0],["mega1966","سلامة الخرائط والملاحة","safety",0],["mega1967","سلامة الحدائق والمتنزهات","safety",0],["mega1968","سلامة الشواطئ","safety",0],["mega1969","سلامة الرحلات البرية","safety",0],["mega1970","سلامة الزواج والخطوبة","safety",0],["mega1971","سلامة الهدايا","safety",0],["mega1972","سلامة الآداب والإتيكيت","safety",0],["mega1973","سلامة التواصل والعلاقات","safety",0],["mega1974","سلامة الصداقة","safety",0],["mega1975","سلامة الجيران والمجتمع","safety",0],["mega1976","سلامة التطوع والعمل الخيري","safety",0],["mega1977","سلامة لغة الجسد","safety",0],["mega1978","سلامة حروف وأصوات الأطفال","safety",0],["mega1979","سلامة أرقام وحساب الأطفال","safety",0],["mega1980","سلامة قصص الأطفال","safety",0],["mega1981","سلامة الألعاب التعليمية","safety",0],["mega1982","سلامة علوم الأطفال","safety",0],["mega1983","سلامة التقويم والمواعيد","safety",0],["mega1984","سلامة القياسات وتحويلات الوحدات","safety",0],["mega1985","سلامة الألوان وخلطها","safety",0],["mega1986","سلامة الرموز والإيموجي","safety",0],["mega1987","سلامة اختصارات لوحة المفاتيح","safety",0],["mega1988","سلامة الذاكرة والتذكر","safety",0],["mega1989","سلامة إدارة الوقت","safety",0],["mega1990","سلامة العادات اليومية","safety",0],["mega1991","سلامة القراءة السريعة","safety",0],["mega1992","سلامة الخطابة والإلقاء","safety",0],["mega1993","سلامة التفاوض","safety",0],["mega1994","سلامة حل المشكلات","safety",0],["mega1995","سلامة التفكير النقدي","safety",0],["mega1996","سلامة اليويو","safety",0],["mega1997","سلامة الكاراتيه","safety",0],["mega1998","سلامة الكونغ فو","safety",0],["mega1999","سلامة الأيكيدو","safety",0],["mega2000","سلامة المبارزة","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2001","سلامة الرماية الرياضية","safety",0],["mega2002","سلامة القفز بالمظلات","safety",0],["mega2003","سلامة ركوب الأمواج","safety",0],["mega2004","سلامة التزلج على الماء","safety",0],["mega2005","سلامة الكرة الطائرة الشاطئية","safety",0],["mega2006","سلامة سباق السيارات","safety",0],["mega2007","سلامة رالي السيارات","safety",0],["mega2008","سلامة الكارتينج","safety",0],["mega2009","سلامة الملاكمة التايلاندية","safety",0],["mega2010","سلامة التزلج اللوحي الثلجي","safety",0],["mega2011","سلامة تزلج المنحدرات","safety",0],["mega2012","سلامة التزلج الفني","safety",0],["mega2013","سلامة الكيرلنج","safety",0],["mega2014","سلامة ألعاب الموبا","safety",0],["mega2015","سلامة البياثلون","safety",0],["mega2016","سلامة كرة الماء","safety",0],["mega2017","سلامة الكايت سيرف","safety",0],["mega2018","سلامة الألواح الشراعية","safety",0],["mega2019","سلامة الكاياك","safety",0],["mega2020","سلامة الرافتينج النهري","safety",0],["mega2021","سلامة الطيران الشراعي","safety",0],["mega2022","سلامة القفز بالحبل المطاطي","safety",0],["mega2023","سلامة الباركور","safety",0],["mega2024","سلامة السكيت بورد","safety",0],["mega2025","سلامة الدراجات الجبلية","safety",0],["mega2026","سلامة الملاحة الرياضية","safety",0],["mega2027","سلامة الخماسي الحديث","safety",0],["mega2028","سلامة الكابادي","safety",0],["mega2029","سلامة كرة الصالات","safety",0],["mega2030","سلامة لعبة الغو","safety",0],["mega2031","سلامة الماهجونغ","safety",0],["mega2032","سلامة السكرابل","safety",0],["mega2033","سلامة الضامة","safety",0],["mega2034","سلامة المنقلة","safety",0],["mega2035","سلامة الكاروم","safety",0],["mega2036","سلامة البيكلبول","safety",0],["mega2037","سلامة النتبول","safety",0],["mega2038","سلامة كرة المراوغة","safety",0],["mega2039","سلامة الألتميت فريسبي","safety",0],["mega2040","سلامة لعبة البريدج","safety",0],["mega2041","سلامة التيك بول","safety",0],["mega2042","سلامة مصارعة السومو","safety",0],["mega2043","سلامة الكابويرا","safety",0],["mega2044","سلامة الكيك بوكسينج","safety",0],["mega2045","سلامة الجيو جيتسو البرازيلي","safety",0],["mega2046","سلامة سباق الدرون","safety",0],["mega2047","سلامة المهندس المدني","safety",0],["mega2048","سلامة المحامي","safety",3],["mega2049","سلامة القاضي","safety",3],["mega2050","سلامة الصيدلي","safety",0],["mega2051","سلامة الممرض","safety",0],["mega2052","سلامة الطبيب البيطري","safety",0],["mega2053","سلامة المعلم","safety",0],["mega2054","سلامة الأستاذ الجامعي","safety",0],["mega2055","سلامة المخرج","safety",0],["mega2056","سلامة الممثل","safety",0],["mega2057","سلامة كاتب السيناريو","safety",0],["mega2058","سلامة ميكانيكي السيارات","safety",0],["mega2059","سلامة الخياط","safety",0],["mega2060","سلامة الحلاق","safety",0],["mega2061","سلامة الشيف","safety",0],["mega2062","سلامة النادل","safety",0],["mega2063","سلامة سائق التاكسي","safety",0],["mega2064","سلامة الطيار","safety",0],["mega2065","سلامة مضيف الطيران","safety",0],["mega2066","سلامة البحار","safety",0],["mega2067","سلامة المزارع","safety",0],["mega2068","سلامة صياد السمك","safety",0],["mega2069","سلامة أمين المكتبة","safety",0],["mega2070","سلامة الأرشيفي","safety",0],["mega2071","سلامة المرشد السياحي","safety",0],["mega2072","سلامة المدرب الرياضي","safety",0],["mega2073","سلامة الحكم الرياضي","safety",0],["mega2074","سلامة الشرطي","safety",3],["mega2075","سلامة رجل الإطفاء","safety",0],["mega2076","سلامة المسعف","safety",0],["mega2077","سلامة مهندس البرمجيات","safety",0],["mega2078","سلامة مصمم الجرافيك","safety",0],["mega2079","سلامة مدير المنتج","safety",0],["mega2080","سلامة رائد الأعمال","safety",0],["mega2081","سلامة الصائغ","safety",0],["mega2082","سلامة الإسكافي","safety",0],["mega2083","سلوك المنجد","behavior",0],["mega2084","سلوك دهان المباني","behavior",0],["mega2085","سلوك عامل البناء","behavior",0],["mega2086","سلوك مهندس الطرق","behavior",0],["mega2087","سلوك مهندس الكهرباء","behavior",0],["mega2088","سلوك مهندس الميكانيكا","behavior",0],["mega2089","سلوك الجيولوجي","behavior",0],["mega2090","سلوك عالم الآثار","behavior",0],["mega2091","سلوك المؤرخ","behavior",0],["mega2092","سلوك الفيلسوف","behavior",0],["mega2093","سلوك حرفي الزجاج","behavior",0],["mega2094","سلوك فني الكهرباء الصناعية","behavior",0],["mega2095","سلوك المساح","behavior",0],["mega2096","سلوك الجزار","behavior",0],["mega2097","سلوك الأسود","behavior",0],["mega2098","سلوك النمور","behavior",0],["mega2099","سلوك الفهود","behavior",0],["mega2100","سلوك الأفيال","behavior",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2101","سلوك الزرافات","behavior",0],["mega2102","سلوك الحمير الوحشية","behavior",0],["mega2103","سلوك أفراس النهر","behavior",0],["mega2104","سلوك وحيد القرن","behavior",0],["mega2105","سلوك الغوريلا","behavior",0],["mega2106","سلوك الشمبانزي","behavior",0],["mega2107","سلوك الكنغر","behavior",0],["mega2108","سلوك الكوالا","behavior",0],["mega2109","سلوك الباندا العملاقة","behavior",0],["mega2110","سلوك الدببة القطبية","behavior",0],["mega2111","سلوك الذئاب","behavior",0],["mega2112","سلوك الثعالب","behavior",0],["mega2113","سلوك السناجب","behavior",0],["mega2114","سلوك القنافذ","behavior",0],["mega2115","سلوك الخفافيش","behavior",0],["mega2116","سلوك البوم","behavior",0],["mega2117","سلوك النسور والعقبان","behavior",0],["mega2118","سلوك الصقور","behavior",0],["mega2119","سلوك البطاريق","behavior",0],["mega2120","سلوك النعام","behavior",0],["mega2121","سلوك الطواويس","behavior",0],["mega2122","سلوك الببغاوات","behavior",0],["mega2123","سلوك البط","behavior",0],["mega2124","سلوك الإوز","behavior",0],["mega2125","سلوك الديك الرومي","behavior",0],["mega2126","سلوك الحمير","behavior",0],["mega2127","سلوك البغال","behavior",0],["mega2128","سلوك الغزلان","behavior",0],["mega2129","سلوك الوعول والماعز الجبلي","behavior",0],["mega2130","سلوك اللاما","behavior",0],["mega2131","سلوك الألبكة","behavior",0],["mega2132","سلوك الرنة","behavior",0],["mega2133","سلوك الموس","behavior",0],["mega2134","سلوك القنادس","behavior",0],["mega2135","سلوك ثعالب الماء","behavior",0],["mega2136","سلوك السلاحف البحرية","behavior",0],["mega2137","سلوك التماسيح","behavior",0],["mega2138","سلوك الضفادع","behavior",0],["mega2139","سلوك الأخطبوط","behavior",0],["mega2140","سلوك الحبار","behavior",0],["mega2141","سلوك قناديل البحر","behavior",0],["mega2142","سلوك نجوم البحر","behavior",0],["mega2143","سلوك أحصنة البحر","behavior",0],["mega2144","سلوك القروش","behavior",0],["mega2145","سلوك الدلافين","behavior",0],["mega2146","سلوك القرود","behavior",0],["mega2147","سلوك القمح","behavior",0],["mega2148","بدائل الذرة","alternatives",0],["mega2149","بدائل القطن","alternatives",0],["mega2150","بدائل قصب السكر","alternatives",0],["mega2151","بدائل بنجر السكر","alternatives",0],["mega2152","بدائل البطاطس","alternatives",0],["mega2153","بدائل الطماطم","alternatives",0],["mega2154","بدائل الخيار","alternatives",0],["mega2155","بدائل الباذنجان","alternatives",0],["mega2156","بدائل الفلفل","alternatives",0],["mega2157","بدائل البصل","alternatives",0],["mega2158","بدائل الثوم","alternatives",0],["mega2159","بدائل الجزر","alternatives",0],["mega2160","بدائل الخس","alternatives",0],["mega2161","بدائل السبانخ","alternatives",0],["mega2162","بدائل البروكلي","alternatives",0],["mega2163","بدائل القرنبيط","alternatives",0],["mega2164","بدائل الكوسة","alternatives",0],["mega2165","بدائل البامية","alternatives",0],["mega2166","بدائل الملوخية","alternatives",0],["mega2167","بدائل العدس","alternatives",0],["mega2168","بدائل الحمص","alternatives",0],["mega2169","بدائل الفول","alternatives",0],["mega2170","بدائل الفاصوليا","alternatives",0],["mega2171","بدائل البازلاء","alternatives",0],["mega2172","بدائل التفاح","alternatives",0],["mega2173","بدائل الموز","alternatives",0],["mega2174","بدائل البرتقال","alternatives",0],["mega2175","بدائل الليمون","alternatives",0],["mega2176","بدائل العنب","alternatives",0],["mega2177","بدائل المانجو","alternatives",0],["mega2178","بدائل الفراولة","alternatives",0],["mega2179","بدائل البطيخ","alternatives",0],["mega2180","بدائل الشمام","alternatives",0],["mega2181","بدائل الخوخ","alternatives",0],["mega2182","بدائل المشمش","alternatives",0],["mega2183","بدائل التين","alternatives",0],["mega2184","ثقافة الرمان","culture",0],["mega2185","ثقافة الزيتون","culture",0],["mega2186","ثقافة نخيل التمر","culture",0],["mega2187","ثقافة جوز الهند","culture",0],["mega2188","ثقافة الأناناس","culture",0],["mega2189","ثقافة الكيوي","culture",0],["mega2190","ثقافة الأفوكادو","culture",0],["mega2191","ثقافة المطبخ المصري","culture",0],["mega2192","ثقافة المطبخ الشامي","culture",0],["mega2193","ثقافة المطبخ المغربي","culture",0],["mega2194","ثقافة المطبخ الإيطالي","culture",0],["mega2195","ثقافة المطبخ الياباني","culture",0],["mega2196","ثقافة المطبخ الهندي","culture",0],["mega2197","ثقافة مصر","culture",0],["mega2198","ثقافة السعودية","culture",0],["mega2199","ثقافة الإمارات","culture",0],["mega2200","ثقافة قطر","culture",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2201","ثقافة الكويت","culture",0],["mega2202","ثقافة عُمان","culture",0],["mega2203","ثقافة الأردن","culture",0],["mega2204","ثقافة لبنان","culture",0],["mega2205","ثقافة سوريا","culture",0],["mega2206","ثقافة العراق","culture",0],["mega2207","ثقافة اليمن","culture",0],["mega2208","ثقافة فلسطين","culture",0],["mega2209","ثقافة المغرب","culture",0],["mega2210","ثقافة الجزائر","culture",0],["mega2211","ثقافة تونس","culture",0],["mega2212","ثقافة ليبيا","culture",0],["mega2213","ثقافة السودان","culture",0],["mega2214","ثقافة تركيا","culture",0],["mega2215","ثقافة إيران","culture",0],["mega2216","ثقافة باكستان","culture",0],["mega2217","ثقافة الهند","culture",0],["mega2218","ثقافة الصين","culture",0],["mega2219","ثقافة اليابان","culture",0],["mega2220","ثقافة كوريا الجنوبية","culture",0],["mega2221","ثقافة إندونيسيا","culture",0],["mega2222","ثقافة ماليزيا","culture",0],["mega2223","ثقافة تايلاند","culture",0],["mega2224","ثقافة فيتنام","culture",0],["mega2225","ثقافة الفلبين","culture",0],["mega2226","ثقافة أستراليا","culture",0],["mega2227","ثقافة نيوزيلندا","culture",0],["mega2228","ثقافة الولايات المتحدة","culture",0],["mega2229","ثقافة كندا","culture",0],["mega2230","ثقافة المكسيك","culture",0],["mega2231","ثقافة البرازيل","culture",0],["mega2232","ثقافة الأرجنتين","culture",0],["mega2233","ثقافة تشيلي","culture",0],["mega2234","مفردات بيرو","vocab",0],["mega2235","مفردات بريطانيا","vocab",0],["mega2236","مفردات فرنسا","vocab",0],["mega2237","مفردات ألمانيا","vocab",0],["mega2238","مفردات إيطاليا","vocab",0],["mega2239","مفردات إسبانيا","vocab",0],["mega2240","مفردات البرتغال","vocab",0],["mega2241","مفردات هولندا","vocab",0],["mega2242","مفردات السويد","vocab",0],["mega2243","مفردات النرويج","vocab",0],["mega2244","مفردات اليونان","vocab",0],["mega2245","مفردات روسيا","vocab",0],["mega2246","مفردات جنوب أفريقيا","vocab",0],["mega2247","مفردات اللغة الإنجليزية","vocab",0],["mega2248","مفردات اللغة الفرنسية","vocab",0],["mega2249","مفردات اللغة الألمانية","vocab",0],["mega2250","مفردات اللغة الإسبانية","vocab",0],["mega2251","مفردات اللغة الإيطالية","vocab",0],["mega2252","مفردات اللغة البرتغالية","vocab",0],["mega2253","مفردات اللغة الروسية","vocab",0],["mega2254","مفردات اللغة الصينية الماندرين","vocab",0],["mega2255","مفردات اللغة اليابانية","vocab",0],["mega2256","مفردات اللغة الكورية","vocab",0],["mega2257","مفردات اللغة الهندية","vocab",0],["mega2258","مفردات اللغة الأوردية","vocab",0],["mega2259","مفردات اللغة الفارسية","vocab",0],["mega2260","مفردات اللغة التركية","vocab",0],["mega2261","مفردات العبرية","vocab",0],["mega2262","مفردات اللغة اليونانية","vocab",0],["mega2263","مفردات اللغة اللاتينية","vocab",0],["mega2264","مفردات اللغة السواحيلية","vocab",0],["mega2265","مفردات اللغة الأمازيغية","vocab",0],["mega2266","مفردات اللغة الكردية","vocab",0],["mega2267","مفردات اللهجة المصرية","vocab",0],["mega2268","مفردات اللهجة الشامية","vocab",0],["mega2269","مفردات اللهجة الخليجية","vocab",0],["mega2270","مفردات اللهجة المغربية","vocab",0],["mega2271","مفردات العربية الفصحى","vocab",0],["mega2272","مفردات النحو العربي","vocab",0],["mega2273","مفردات الصرف العربي","vocab",0],["mega2274","مفردات البلاغة العربية","vocab",0],["mega2275","مفردات عروض الشعر","vocab",0],["mega2276","مفردات الإملاء العربي","vocab",0],["mega2277","مفردات علامات الترقيم","vocab",0],["mega2278","مفردات الأبجدية العربية","vocab",0],["mega2279","مفردات الحروف الصينية هانزي","vocab",0],["mega2280","مفردات الكانجي الياباني","vocab",0],["mega2281","مفردات الهيراغانا","vocab",0],["mega2282","مفردات الكاتاكانا","vocab",0],["mega2283","مفردات الهانغول الكوري","vocab",0],["mega2284","مفردات الأبجدية السيريلية","vocab",0],["mega2285","مفردات لغة الإشارة","vocab",0],["mega2286","مفردات طريقة برايل","vocab",0],["mega2287","مفردات شفرة مورس","vocab",0],["mega2288","مفردات علم الصوتيات","vocab",0],["mega2289","مفردات علم الدلالات","vocab",0],["mega2290","مفردات علم المعاجم","vocab",0],["mega2291","مفردات أصول الكلمات والاشتقاق","vocab",0],["mega2292","مفردات ثنائية اللغة واكتسابها","vocab",0],["mega2293","مفردات محادثة السفر","vocab",0],["mega2294","مفردات المصطلحات الطبية بالإنجليزية","vocab",0],["mega2295","مفردات المصطلحات القانونية","vocab",3],["mega2296","مفردات الكتابة الإبداعية","vocab",0],["mega2297","مفردات رياضيات الجبر","vocab",0],["mega2298","تطبيقات الهندسة الرياضية","apps",0],["mega2299","تطبيقات حساب المثلثات","apps",0],["mega2300","تطبيقات الإحصاء","apps",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2301","تطبيقات الاحتمالات","apps",0],["mega2302","تطبيقات المنطق الرياضي","apps",0],["mega2303","تطبيقات نظرية الأعداد","apps",0],["mega2304","تطبيقات التفاضل والتكامل","apps",0],["mega2305","تطبيقات الفيزياء الحرارية","apps",0],["mega2306","تطبيقات البصريات","apps",0],["mega2307","تطبيقات الصوتيات الفيزيائية","apps",0],["mega2308","تطبيقات الكهرومغناطيسية","apps",0],["mega2309","تطبيقات النسبية","apps",0],["mega2310","تطبيقات فيزياء الكم","apps",0],["mega2311","تطبيقات الذرة","apps",0],["mega2312","تطبيقات الجزيئات","apps",0],["mega2313","تطبيقات الكيمياء العضوية","apps",0],["mega2314","تطبيقات الكيمياء التحليلية","apps",0],["mega2315","تطبيقات الجدول الدوري","apps",0],["mega2316","تطبيقات الأحماض والقواعد","apps",0],["mega2317","تطبيقات الكيمياء الحيوية","apps",0],["mega2318","تطبيقات الخلية","apps",0],["mega2319","تطبيقات الوراثة","apps",0],["mega2320","تطبيقات التطور توعية علمية","apps",0],["mega2321","تطبيقات التشريح","apps",0],["mega2322","تطبيقات الفسيولوجيا","apps",0],["mega2323","تطبيقات الميكروبيولوجي","apps",0],["mega2324","تطبيقات الفيروسات","apps",0],["mega2325","تطبيقات المناعة","apps",1],["mega2326","تطبيقات علم النبات","apps",0],["mega2327","تطبيقات الجيولوجيا","apps",0],["mega2328","تطبيقات المعادن","apps",0],["mega2329","تطبيقات الصخور","apps",0],["mega2330","تطبيقات علم التربة","apps",0],["mega2331","تطبيقات المناخ","apps",0],["mega2332","تطبيقات الكواكب","apps",0],["mega2333","تطبيقات النجوم","apps",0],["mega2334","تطبيقات المجرات","apps",0],["mega2335","تطبيقات الثقوب السوداء","apps",0],["mega2336","تطبيقات القمر","apps",0],["mega2337","تطبيقات الشمس","apps",0],["mega2338","تطبيقات الكسوف والخسوف","apps",0],["mega2339","تطبيقات الجاذبية","apps",0],["mega2340","تطبيقات الطاقة","apps",0],["mega2341","تطبيقات الحركة والقوى","apps",0],["mega2342","تطبيقات علم الكهرباء","apps",0],["mega2343","تطبيقات المغناطيس","apps",0],["mega2344","تطبيقات الضوء","apps",0],["mega2345","تطبيقات علم الصوت","apps",0],["mega2346","تطبيقات الحرارة","apps",0],["mega2347","تطبيقات الهواتف الذكية","apps",0],["mega2348","تطبيقات الحواسيب المحمولة","apps",0],["mega2349","تطبيقات الأجهزة اللوحية","apps",0],["mega2350","تطبيقات الساعات الذكية","apps",0],["mega2351","تطبيقات السماعات","apps",0],["mega2352","تطبيقات الكاميرات الرقمية","apps",0],["mega2353","تطبيقات الطابعات","apps",0],["mega2354","تطبيقات الماسحات الضوئية","apps",0],["mega2355","تطبيقات الشاشات","apps",0],["mega2356","تطبيقات فأرة الحاسوب","apps",0],["mega2357","تطبيقات وحدات التخزين المحمولة","apps",0],["mega2358","تطبيقات الأقراص الصلبة وSSD","apps",0],["mega2359","تطبيقات ذاكرة رام","apps",0],["mega2360","تطبيقات المعالجات","apps",0],["mega2361","تطبيقات كروت الشاشة","apps",0],["mega2362","تطبيقات اللوحات الأم","apps",0],["mega2363","تطبيقات أنظمة التشغيل","apps",0],["mega2364","تطبيقات ويندوز","apps",0],["mega2365","تطبيقات لينكس","apps",0],["mega2366","تطبيقات أندرويد","apps",0],["mega2367","تطبيقات نظام آيفون iOS","apps",0],["mega2368","تطبيقات المتصفحات","apps",0],["mega2369","تطبيقات البريد الإلكتروني","apps",0],["mega2370","تطبيقات محركات البحث","apps",0],["mega2371","تطبيقات الخرائط الرقمية","apps",0],["mega2372","تطبيقات الدفع الإلكتروني","apps",0],["mega2373","تطبيقات المحافظ الرقمية","apps",0],["mega2374","تطبيقات كلمات المرور","apps",0],["mega2375","تطبيقات النسخ الاحتياطي","apps",0],["mega2376","تطبيقات اجتماعات الفيديو","apps",0],["mega2377","تطبيقات البث المباشر","apps",0],["mega2378","تطبيقات البودكاست التقني","apps",0],["mega2379","تطبيقات تحرير الصور","apps",0],["mega2380","تطبيقات النمذجة ثلاثية الأبعاد","apps",0],["mega2381","تطبيقات الواقع المعزز","apps",0],["mega2382","تطبيقات الطباعة الملونة","apps",0],["mega2383","تطبيقات المدن الذكية","apps",0],["mega2384","تطبيقات السيارات ذاتية القيادة","apps",0],["mega2385","تطبيقات الروبوتات المنزلية","apps",0],["mega2386","تطبيقات الذكاء الاصطناعي التوليدي","apps",0],["mega2387","تطبيقات التعلم الآلي","apps",0],["mega2388","تطبيقات معالجة اللغة الطبيعية","apps",0],["mega2389","تطبيقات الرؤية الحاسوبية","apps",0],["mega2390","تطبيقات البيانات الضخمة","apps",0],["mega2391","تطبيقات الحوسبة الكمومية","apps",0],["mega2392","تطبيقات التلفزيونات الذكية","apps",0],["mega2393","تطبيقات مكبرات الصوت الذكية","apps",0],["mega2394","تطبيقات الشواحن والكابلات","apps",0],["mega2395","تطبيقات البرامج المكتبية","apps",0],["mega2396","تطبيقات تحويل الملفات","apps",0],["mega2397","تطبيقات الثلاجة","apps",0],["mega2398","تنظيف غسالة الملابس","cleaning",0],["mega2399","تنظيف مجفف الملابس","cleaning",0],["mega2400","تنظيف الفرن المنزلي","cleaning",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2401","تنظيف الميكروويف","cleaning",0],["mega2402","تنظيف خلاط المطبخ","cleaning",0],["mega2403","تنظيف عصارة الفواكه","cleaning",0],["mega2404","تنظيف المكنسة الكهربائية","cleaning",0],["mega2405","تنظيف مكواة الملابس","cleaning",0],["mega2406","تنظيف سخان المياه","cleaning",0],["mega2407","تنظيف المروحة المنزلية","cleaning",0],["mega2408","تنظيف المدفأة المنزلية","cleaning",0],["mega2409","تنظيف المصباح المنزلي","cleaning",0],["mega2410","تنظيف الأثاث الخشبي","cleaning",0],["mega2411","تنظيف الكنب المنزلي","cleaning",0],["mega2412","تنظيف الأسرة والمراتب","cleaning",0],["mega2413","تنظيف خزائن الملابس","cleaning",0],["mega2414","تنظيف الأبواب المنزلية","cleaning",0],["mega2415","تنظيف النوافذ المنزلية","cleaning",0],["mega2416","تنظيف أقفال الأبواب","cleaning",0],["mega2417","تنظيف مفاتيح الأبواب","cleaning",0],["mega2418","تنظيف المسامير والبراغي","cleaning",0],["mega2419","تنظيف مفك البراغي","cleaning",0],["mega2420","تنظيف المثقاب الكهربائي","cleaning",0],["mega2421","تنظيف المنشار اليدوي","cleaning",0],["mega2422","تنظيف المطرقة","cleaning",0],["mega2423","تنظيف مفتاح الربط","cleaning",0],["mega2424","تنظيف شريط القياس","cleaning",0],["mega2425","تنظيف الميزان المنزلي","cleaning",0],["mega2426","تنظيف ساعة الحائط","cleaning",0],["mega2427","تنظيف المرآة المنزلية","cleaning",0],["mega2428","تنظيف الزجاج المنزلي","cleaning",0],["mega2429","تنظيف ورق الحائط","cleaning",0],["mega2430","تنظيف الأرضيات المنزلية","cleaning",0],["mega2431","تنظيف السيراميك المنزلي","cleaning",0],["mega2432","تنظيف الرخام المنزلي","cleaning",0],["mega2433","تنظيف أدوات المطبخ","cleaning",0],["mega2434","تنظيف سكاكين المطبخ","cleaning",0],["mega2435","تنظيف أواني الطبخ","cleaning",0],["mega2436","تنظيف أطباق التقديم","cleaning",0],["mega2437","تنظيف الأكواب المنزلية","cleaning",0],["mega2438","تنظيف الحديقة المنزلية","cleaning",0],["mega2439","تنظيف أدوات الحديقة","cleaning",0],["mega2440","تنظيف الري المنزلي","cleaning",0],["mega2441","تنظيف حمام السباحة المنزلي","cleaning",0],["mega2442","تنظيف المصعد المنزلي","cleaning",0],["mega2443","تنظيف السلالم المنزلية","cleaning",0],["mega2444","تنظيف أسطح المنازل","cleaning",0],["mega2445","تنظيف الغلاية الكهربائية","cleaning",0],["mega2446","تنظيف محمصة الخبز","cleaning",0],["mega2447","تنظيف القانون (آلة موسيقية)","cleaning",3],["mega2448","مصطلحات الناي","terms",0],["mega2449","مصطلحات التشيلو","terms",0],["mega2450","مصطلحات الكونترباص","terms",0],["mega2451","مصطلحات الهارب","terms",0],["mega2452","مصطلحات الفلوت","terms",0],["mega2453","مصطلحات الكلارينيت","terms",0],["mega2454","مصطلحات الساكسفون","terms",0],["mega2455","مصطلحات الترومبيت","terms",0],["mega2456","مصطلحات الأكورديون","terms",0],["mega2457","مصطلحات الأورغ","terms",0],["mega2458","مصطلحات المزمار","terms",0],["mega2459","مصطلحات الرق","terms",0],["mega2460","مصطلحات الدف","terms",0],["mega2461","مصطلحات الطبلة","terms",0],["mega2462","مصطلحات المزهر","terms",0],["mega2463","مصطلحات الرسم الزيتي","terms",0],["mega2464","مصطلحات الرسم بالفحم","terms",0],["mega2465","مصطلحات الرسم بالباستيل","terms",0],["mega2466","مصطلحات الرسم الرقمي","terms",0],["mega2467","مصطلحات رسم الأنمي","terms",0],["mega2468","مصطلحات المانغا","terms",0],["mega2469","مصطلحات الكاريكاتير","terms",0],["mega2470","مصطلحات الخط الكوفي","terms",0],["mega2471","مصطلحات الخط الديواني","terms",0],["mega2472","مصطلحات الفسيفساء","terms",0],["mega2473","مصطلحات الزخرفة الخشبية","terms",0],["mega2474","مصطلحات نحت الخشب","terms",0],["mega2475","مصطلحات الأوريغامي","terms",0],["mega2476","مصطلحات قص الورق","terms",0],["mega2477","مصطلحات صناعة الشموع","terms",0],["mega2478","مصطلحات صناعة الصابون","terms",0],["mega2479","مصطلحات الغزل والنسيج","terms",0],["mega2480","مصطلحات صباغة الأقمشة","terms",0],["mega2481","فحوصات الطباعة على القماش توعية","health",1],["mega2482","فحوصات المسرح توعية","health",1],["mega2483","فحوصات التمثيل توعية","health",1],["mega2484","فحوصات الإخراج المسرحي توعية","health",1],["mega2485","فحوصات التصوير السينمائي توعية","health",1],["mega2486","فحوصات كتابة القصص توعية","health",1],["mega2487","فحوصات كتابة الرواية توعية","health",1],["mega2488","فحوصات الشعر العامي توعية","health",1],["mega2489","فحوصات الربابة توعية","health",1],["mega2490","فحوصات البزق توعية","health",1],["mega2491","فحوصات الأرغول توعية","health",1],["mega2492","فحوصات الترومبون توعية","health",1],["mega2493","فحوصات الباسون توعية","health",1],["mega2494","فحوصات صناعة الجلود توعية","health",1],["mega2495","فحوصات فن الكولاج توعية","health",1],["mega2496","فحوصات فن العرائس توعية","health",1],["mega2497","فحوصات الجلد توعية","health",1],["mega2498","فحوصات الأظافر توعية","health",1],["mega2499","فحوصات الأذن توعية","health",1],["mega2500","فحوصات الأنف توعية","health",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2501","فحوصات الحلق توعية","health",1],["mega2502","فحوصات الرئة توعية","health",1],["mega2503","فحوصات الكبد توعية","health",1],["mega2504","فحوصات الكلى توعية","health",1],["mega2505","فحوصات الأمعاء توعية","health",1],["mega2506","فحوصات العضلات توعية","health",1],["mega2507","فحوصات الأعصاب توعية","health",1],["mega2508","فحوصات الدماغ توعية","health",1],["mega2509","فحوصات التوتر توعية","health",1],["mega2510","فحوصات القلق توعية","health",1],["mega2511","فحوصات الاكتئاب توعية","health",1],["mega2512","فحوصات الإدمان توعية","health",1],["mega2513","فحوصات السمنة توعية","health",1],["mega2514","فحوصات النحافة توعية","health",1],["mega2515","فحوصات اللياقة القلبية توعية","health",1],["mega2516","فحوصات تمارين الإطالة توعية","health",1],["mega2517","فحوصات وضعية الجسم توعية","health",1],["mega2518","فحوصات آلام الرقبة توعية","health",1],["mega2519","فحوصات آلام الكتف توعية","health",1],["mega2520","فحوصات آلام الركبة توعية","health",1],["mega2521","فحوصات الإصابات الرياضية توعية","health",1],["mega2522","فحوصات الحروق توعية","health",1],["mega2523","فحوصات الجروح توعية","health",1],["mega2524","فحوصات الكسور توعية","health",1],["mega2525","فحوصات اللدغات توعية","health",1],["mega2526","فحوصات التسمم الغذائي توعية","health",1],["mega2527","فحوصات الحمى توعية","health",1],["mega2528","فحوصات السعال توعية","health",1],["mega2529","فحوصات الزكام توعية","health",1],["mega2530","فحوصات الإنفلونزا توعية","health",1],["mega2531","فحوصات كورونا توعية","health",1],["mega2532","فحوصات ضغط العين توعية","health",1],["mega2533","فحوصات السمع توعية","health",1],["mega2534","فحوصات اللثة توعية","health",1],["mega2535","فحوصات الفم توعية","health",1],["mega2536","فحوصات الغدة الدرقية توعية","health",1],["mega2537","فحوصات الهرمونات توعية","health",1],["mega2538","فحوصات الدورة الشهرية توعية","health",1],["mega2539","فحوصات نمو الأطفال توعية","health",1],["mega2540","فحوصات المناعة توعية","health",1],["mega2541","فحوصات الجهاز البولي والمثانة توعية","health",1],["mega2542","فحوصات صحة القدم توعية","health",1],["mega2543","فحوصات التوازن والدوخة توعية","health",1],["mega2544","فحوصات الأنيميا توعية","health",1],["mega2545","فحوصات الكوليسترول توعية","health",1],["mega2546","فحوصات التنفس والاسترخاء توعية","health",1],["mega2547","فحوصات القانون المدني توعية","health",1],["mega2548","تطبيقات القانون الجنائي","apps",3],["mega2549","تطبيقات قانون العمل","apps",3],["mega2550","تطبيقات العقود","apps",3],["mega2551","تطبيقات قانون الشركات","apps",3],["mega2552","تطبيقات الضرائب","apps",2],["mega2553","تطبيقات الجمارك","apps",3],["mega2554","تطبيقات الملكية الفكرية","apps",0],["mega2555","تطبيقات براءات الاختراع","apps",3],["mega2556","تطبيقات حقوق النشر","apps",3],["mega2557","تطبيقات التحكيم","apps",3],["mega2558","تطبيقات الوساطة","apps",3],["mega2559","تطبيقات المحاكم","apps",3],["mega2560","تطبيقات الإدارة المالية","apps",0],["mega2561","تطبيقات الميزانية الشخصية","apps",2],["mega2562","تطبيقات الادخار","apps",2],["mega2563","تطبيقات القروض","apps",2],["mega2564","تطبيقات بطاقات الائتمان","apps",2],["mega2565","تطبيقات الرهن العقاري","apps",2],["mega2566","تطبيقات السندات","apps",2],["mega2567","تطبيقات صناديق الاستثمار","apps",2],["mega2568","تطبيقات ريادة الأعمال","apps",0],["mega2569","تطبيقات خطة العمل","apps",0],["mega2570","تطبيقات دراسة الجدوى","apps",0],["mega2571","تطبيقات إدارة المخاطر","apps",0],["mega2572","تطبيقات إدارة الجودة","apps",0],["mega2573","تطبيقات الإنتاجية","apps",0],["mega2574","تطبيقات المشتريات","apps",2],["mega2575","تطبيقات العلاقات العامة","apps",0],["mega2576","تطبيقات خدمة ما بعد البيع","apps",0],["mega2577","تطبيقات تحليل السوق","apps",0],["mega2578","تطبيقات تحليل المنافسين","apps",0],["mega2579","تطبيقات المحتوى التسويقي","apps",0],["mega2580","تطبيقات البريد التسويقي","apps",0],["mega2581","تطبيقات إدارة الفرق","apps",0],["mega2582","تطبيقات القيادة","apps",0],["mega2583","تطبيقات اجتماعات العمل","apps",0],["mega2584","تطبيقات السيرة الذاتية","apps",0],["mega2585","تطبيقات العمل عن بعد","apps",0],["mega2586","تطبيقات إدارة المكاتب","apps",0],["mega2587","تطبيقات حماية المستهلك","apps",0],["mega2588","تطبيقات الامتياز التجاري","apps",2],["mega2589","تطبيقات إدارة الأزمات","apps",0],["mega2590","تطبيقات إدارة التغيير","apps",0],["mega2591","تطبيقات إدارة الأداء","apps",0],["mega2592","تطبيقات التدريب والتطوير","apps",0],["mega2593","تطبيقات السلامة المهنية","apps",0],["mega2594","تطبيقات أخلاقيات العمل","apps",0],["mega2595","تطبيقات حوكمة الشركات","apps",0],["mega2596","تطبيقات التخطيط الاستراتيجي","apps",0],["mega2597","تطبيقات رياضيات ابتدائي","apps",0],["mega2598","مراجعة رياضيات إعدادي","review",0],["mega2599","مراجعة رياضيات ثانوي","review",0],["mega2600","مراجعة علوم ابتدائي","review",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2601","مراجعة علوم إعدادي","review",0],["mega2602","مراجعة لغة عربية ابتدائي","review",0],["mega2603","مراجعة لغة عربية إعدادي","review",0],["mega2604","مراجعة لغة عربية ثانوي","review",0],["mega2605","مراجعة إنجليزية مدرسية","review",0],["mega2606","مراجعة قواعد إنجليزية","review",0],["mega2607","مراجعة فرنسية مدرسية","review",0],["mega2608","مراجعة دراسات اجتماعية","review",0],["mega2609","مراجعة تربية دينية تعليمية","review",0],["mega2610","مراجعة فلسفة","review",0],["mega2611","مراجعة علم نفس","review",0],["mega2612","مراجعة علم اجتماع","review",0],["mega2613","مراجعة تاريخ مصر","review",0],["mega2614","مراجعة تاريخ إسلامي تعليمي","review",0],["mega2615","مراجعة حضارة فرعونية","review",0],["mega2616","مراجعة آثار مصرية","review",0],["mega2617","مراجعة مذاكرة فعالة","review",0],["mega2618","مراجعة مراجعة امتحانات","review",0],["mega2619","مراجعة حل مسائل وتمارين","review",0],["mega2620","مراجعة كتابة مقال مدرسي","review",0],["mega2621","مراجعة بحث مدرسي","review",0],["mega2622","مراجعة عرض تقديمي مدرسي","review",0],["mega2623","مراجعة تعلم ذاتي","review",0],["mega2624","مراجعة تعليم إلكتروني","review",0],["mega2625","مراجعة تنظيم دروس خصوصية","review",0],["mega2626","مراجعة إدارة الواجبات","review",0],["mega2627","مراجعة تركيز وانتباه","review",0],["mega2628","مراجعة خرائط ذهنية","review",0],["mega2629","مراجعة تلخيص الدروس","review",0],["mega2630","مراجعة بطاقات تعليمية","review",0],["mega2631","مراجعة اختبارات ذاتية","review",0],["mega2632","مراجعة كتابة يوميات","review",0],["mega2633","مراجعة تدوين ملاحظات","review",0],["mega2634","مراجعة برمجة أطفال","review",0],["mega2635","مراجعة مسابقات علمية","review",0],["mega2636","مراجعة منح دراسية","review",0],["mega2637","مراجعة جامعات وتوجيه","review",0],["mega2638","مراجعة تخصصات جامعية","review",0],["mega2639","مراجعة دراسة الطب","review",0],["mega2640","مراجعة دراسة الهندسة","review",0],["mega2641","مراجعة دراسة القانون","review",3],["mega2642","مراجعة دراسة التجارة","review",2],["mega2643","مراجعة دراسة الآداب","review",0],["mega2644","مراجعة التفاضل والتكامل المدرسي","review",0],["mega2645","مراجعة إحصاء مدرسي","review",0],["mega2646","مراجعة الهندسة المدرسية","review",0],["mega2647","مراجعة الدراجات الكهربائية","review",0],["mega2648","تاريخ السكوتر الكهربائي","history",0],["mega2649","تاريخ مترو الأنفاق","history",0],["mega2650","تاريخ الأتوبيسات","history",0],["mega2651","تاريخ الترام","history",0],["mega2652","تاريخ السفن","history",0],["mega2653","تاريخ الغواصات","history",0],["mega2654","تاريخ الطائرات الشراعية","history",0],["mega2655","تاريخ المنطاد","history",0],["mega2656","تاريخ الصواريخ","history",0],["mega2657","تاريخ المركبات الفضائية","history",0],["mega2658","تاريخ الشاحنات","history",0],["mega2659","تاريخ الجرارات الزراعية","history",0],["mega2660","تاريخ الرافعات","history",0],["mega2661","تاريخ الحفارات","history",0],["mega2662","تاريخ السيارات الهجينة","history",0],["mega2663","تاريخ إطارات السيارات","history",0],["mega2664","تاريخ محركات السيارات","history",0],["mega2665","تاريخ الوقود","history",0],["mega2666","تاريخ محطات الوقود","history",0],["mega2667","تاريخ الطرق السريعة","history",0],["mega2668","تاريخ الجسور","history",0],["mega2669","تاريخ الأنفاق","history",0],["mega2670","تاريخ الموانئ","history",0],["mega2671","تاريخ المطارات","history",0],["mega2672","تاريخ المدن","history",0],["mega2673","تاريخ القرى","history",0],["mega2674","تاريخ الأسواق","history",0],["mega2675","تاريخ المولات","history",0],["mega2676","تاريخ المكتبات","history",0],["mega2677","تاريخ أماكن المدارس","history",0],["mega2678","تاريخ أماكن المستشفيات","history",0],["mega2679","تاريخ عمارة المساجد","history",0],["mega2680","تاريخ عمارة الكنائس","history",0],["mega2681","تاريخ القلاع","history",0],["mega2682","تاريخ الأهرامات","history",0],["mega2683","تاريخ المعابد الأثرية","history",0],["mega2684","تاريخ حدائق الحيوان","history",0],["mega2685","تاريخ الشلالات","history",0],["mega2686","تاريخ الكهوف","history",0],["mega2687","تاريخ الجزر","history",0],["mega2688","تاريخ القطب الشمالي","history",0],["mega2689","تاريخ القطب الجنوبي","history",0],["mega2690","تاريخ جمع الطوابع","history",0],["mega2691","تاريخ جمع العملات","history",2],["mega2692","تاريخ طي الورق كهواية","history",0],["mega2693","تاريخ ألغاز البازل","history",0],["mega2694","تاريخ الألعاب اللوحية","history",0],["mega2695","تاريخ النماذج المصغرة","history",0],["mega2696","تاريخ جمع البطاقات البريدية","history",0],["mega2697","معدات الكريكيت","equipment",0],["mega2698","معدات الرغبي","equipment",0],["mega2699","معدات هوكي الجليد","equipment",0],["mega2700","معدات هوكي الميدان","equipment",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2701","معدات الجمباز","equipment",0],["mega2702","معدات المصارعة","equipment",0],["mega2703","معدات الجودو","equipment",0],["mega2704","معدات التايكوندو","equipment",0],["mega2705","معدات الغوص","equipment",0],["mega2706","معدات التجديف","equipment",0],["mega2707","معدات ألعاب القوى","equipment",0],["mega2708","معدات الترايثلون","equipment",0],["mega2709","معدات البيسبول","equipment",0],["mega2710","معدات كرة القدم الأمريكية","equipment",0],["mega2711","معدات اللاكروس","equipment",0],["mega2712","معدات الدومينو","equipment",0],["mega2713","معدات طاولة الزهر","equipment",0],["mega2714","معدات الكوتشينة","equipment",0],["mega2715","معدات الكلمات المتقاطعة","equipment",0],["mega2716","معدات مكعب روبيك","equipment",0],["mega2717","اختيار تنظيف المنزل","choice",0],["mega2718","اختيار تنظيم وترتيب البيت","choice",0],["mega2719","اختيار الديكور الداخلي","choice",0],["mega2720","اختيار السباكة","choice",0],["mega2721","اختيار الكهرباء المنزلية","choice",0],["mega2722","اختيار النجارة","choice",0],["mega2723","اختيار الحدادة واللحام","choice",0],["mega2724","اختيار التكييف والتبريد","choice",0],["mega2725","اختيار الأجهزة المنزلية","choice",0],["mega2726","اختيار غسيل وكي الملابس","choice",0],["mega2727","اختيار التخزين والتعبئة","choice",0],["mega2728","اختيار نقل العفش","choice",0],["mega2729","اختيار أمن المنزل","choice",0],["mega2730","اختيار إضاءة المنزل","choice",0],["mega2731","اختيار الستائر والمفروشات","choice",0],["mega2732","اختيار السجاد","choice",0],["mega2733","اختيار تصميم المطابخ","choice",0],["mega2734","اختيار تجديد الحمامات","choice",0],["mega2735","اختيار البلكونة والنباتات الداخلية","choice",0],["mega2736","اختيار العزل الحراري والصوتي","choice",0],["mega2737","اختيار الحلويات","choice",0],["mega2738","فوائد المخبوزات والعجائن توعية","health",0],["mega2739","فوائد التوابل والبهارات توعية","health",0],["mega2740","فوائد حفظ الأغذية توعية","health",0],["mega2741","فوائد المطبخ الصحي توعية","health",0],["mega2742","فوائد وصفات الأطفال توعية","health",0],["mega2743","فوائد الشواء والمشويات توعية","health",0],["mega2744","فوائد الأسماك والمأكولات البحرية توعية","health",0],["mega2745","فوائد اللحوم توعية","health",0],["mega2746","فوائد الخضار والفاكهة توعية","health",0],["mega2747","فوائد الأجبان والألبان توعية","health",0],["mega2748","فوائد البيض توعية","health",0],["mega2749","فوائد الأرز والمكرونة توعية","health",0],["mega2750","فوائد الشوربات توعية","health",0],["mega2751","فوائد السلطات توعية","health",0],["mega2752","فوائد الصوصات توعية","health",0],["mega2753","فوائد البيتزا توعية","health",0],["mega2754","فوائد البرجر والساندويتشات توعية","health",0],["mega2755","فوائد الآيس كريم توعية","health",0],["mega2756","فوائد الشوكولاتة توعية","health",0],["mega2757","عادات صحية في الأسنان","health",1],["mega2758","عادات صحية في العيون","health",1],["mega2759","عادات صحية في النوم","health",1],["mega2760","عادات صحية في التغذية","health",1],["mega2761","عادات صحية في الفيتامينات والمعادن","health",1],["mega2762","عادات صحية في ضغط الدم","health",1],["mega2763","عادات صحية في السكري","health",1],["mega2764","عادات صحية في الصحة النفسية","health",1],["mega2765","عادات صحية في الحمل والرضاعة","health",1],["mega2766","عادات صحية في كبار السن","health",1],["mega2767","عادات صحية في اللقاحات","health",1],["mega2768","عادات صحية في الحساسية","health",1],["mega2769","عادات صحية في آلام الظهر","health",1],["mega2770","عادات صحية في الصداع","health",1],["mega2771","عادات صحية في الهضم والمعدة","health",1],["mega2772","عادات صحية في صحة القلب","health",1],["mega2773","عادات صحية في التنفس والربو","health",1],["mega2774","عادات صحية في العظام والمفاصل","health",1],["mega2775","عادات صحية في الإقلاع عن التدخين","health",1],["mega2776","عادات صحية في شرب الماء والترطيب","health",1],["mega2777","أخطاء شائعة في الفيزياء","mistakes",0],["mega2778","أخطاء شائعة في الكيمياء","mistakes",0],["mega2779","أخطاء شائعة في الترجمة","mistakes",0],["mega2780","أخطاء شائعة في الصحافة والإعلام","mistakes",0],["mega2781","أخطاء شائعة في التسويق","mistakes",0],["mega2782","أخطاء شائعة في المبيعات","mistakes",2],["mega2783","أخطاء شائعة في المحاسبة","mistakes",2],["mega2784","أخطاء شائعة في إدارة المشاريع","mistakes",0],["mega2785","أخطاء شائعة في الموارد البشرية","mistakes",0],["mega2786","أخطاء شائعة في خدمة العملاء","mistakes",0],["mega2787","أخطاء شائعة في اللوجستيات والشحن","mistakes",0],["mega2788","أخطاء شائعة في التأمين","mistakes",2],["mega2789","أخطاء شائعة في البنوك","mistakes",2],["mega2790","أخطاء شائعة في الاستثمار","mistakes",2],["mega2791","أخطاء شائعة في التجارة الإلكترونية","mistakes",2],["mega2792","أخطاء شائعة في الإعلانات","mistakes",0],["mega2793","أخطاء شائعة في الهوية البصرية والبراندنج","mistakes",0],["mega2794","أخطاء شائعة في التسعير","mistakes",2],["mega2795","أخطاء شائعة في المخزون والمستودعات","mistakes",2],["mega2796","أخطاء شائعة في العمل الحر فريلانس","mistakes",0],["mega2797","تكاثر الذكاء الاصطناعي","breeding",0],["mega2798","تكاثر الروبوتات","breeding",0],["mega2799","تكاثر الشبكات والإنترنت","breeding",0],["mega2800","تكاثر الأمن السيبراني","breeding",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2801","تكاثر تحليل البيانات","breeding",0],["mega2802","تكاثر مونتاج الفيديو","breeding",0],["mega2803","تكاثر هندسة الصوت","breeding",0],["mega2804","تكاثر الطباعة ثلاثية الأبعاد","breeding",0],["mega2805","تكاثر الطاقة الشمسية","breeding",0],["mega2806","تكاثر الموتوسيكلات","breeding",0],["mega2807","تكاثر الطيران والطائرات","breeding",0],["mega2808","تكاثر الأقمار الصناعية","breeding",0],["mega2809","تكاثر تطبيقات الموبايل","breeding",0],["mega2810","تكاثر ألعاب الفيديو","breeding",0],["mega2811","تكاثر الواقع الافتراضي","breeding",0],["mega2812","تكاثر البلوك تشين","breeding",0],["mega2813","تكاثر الحوسبة السحابية","breeding",0],["mega2814","تكاثر إنترنت الأشياء","breeding",0],["mega2815","تكاثر البطاريات والشحن","breeding",0],["mega2816","تكاثر القطط","breeding",0],["mega2817","أدوات الكلاب","equipment",0],["mega2818","أدوات الأشجار والغابات","equipment",0],["mega2819","أدوات الورد والزهور","equipment",0],["mega2820","أدوات البحار والمحيطات","equipment",0],["mega2821","أدوات الجبال","equipment",0],["mega2822","أدوات الصحراء","equipment",0],["mega2823","أدوات الأنهار والبحيرات","equipment",0],["mega2824","أدوات البراكين والزلازل","equipment",0],["mega2825","أدوات إعادة التدوير","equipment",0],["mega2826","أدوات حماية الحياة البرية","equipment",0],["mega2827","أدوات الحشرات","equipment",0],["mega2828","أدوات الثعابين والزواحف","equipment",0],["mega2829","أدوات الطيور البرية","equipment",0],["mega2830","أدوات الحيتان والدلافين","equipment",0],["mega2831","أدوات الجمال","equipment",0],["mega2832","أدوات الأغنام والماعز","equipment",0],["mega2833","أدوات الأبقار والجاموس","equipment",0],["mega2834","أدوات الأرانب","equipment",0],["mega2835","أدوات الحمام","equipment",0],["mega2836","أدوات الغناء والطرب","equipment",0],["mega2837","أدوات العود","equipment",0],["mega2838","أدوات البيانو","equipment",0],["mega2839","أدوات الكمان","equipment",0],["mega2840","أدوات الجيتار","equipment",0],["mega2841","أدوات الطبول والإيقاع","equipment",0],["mega2842","أدوات الرقص","equipment",0],["mega2843","أدوات التطريز","equipment",0],["mega2844","أدوات الكروشيه والتريكو","equipment",0],["mega2845","أدوات الفخار والخزف","equipment",0],["mega2846","أدوات الزجاج الملون","equipment",0],["mega2847","معدات المجوهرات والإكسسوارات","equipment",0],["mega2848","معدات الأزياء والموضة","equipment",0],["mega2849","معدات المكياج","equipment",0],["mega2850","معدات النحت","equipment",0],["mega2851","معدات الألوان المائية","equipment",0],["mega2852","معدات الزخرفة الإسلامية","equipment",0],["mega2853","معدات العمارة","equipment",0],["mega2854","معدات المتاحف","equipment",0],["mega2855","معدات الفولكلور والتراث","equipment",0],["mega2856","معدات الأمثال الشعبية","equipment",0],["mega2857","معدات الحكم والأقوال","equipment",0],["mega2858","معدات الدول والعواصم","equipment",0],["mega2859","معدات عملات العالم","equipment",2],["mega2860","معدات أعلام الدول","equipment",0],["mega2861","معدات الاختراعات والمخترعون","equipment",0],["mega2862","معدات العلماء والمفكرون","equipment",0],["mega2863","معدات المعلومات العامة","equipment",0],["mega2864","معدات الفنادق والضيافة","equipment",0],["mega2865","معدات الخرائط والملاحة","equipment",0],["mega2866","معدات الحدائق والمتنزهات","equipment",0],["mega2867","معدات الشواطئ","equipment",0],["mega2868","معدات الرحلات البرية","equipment",0],["mega2869","معدات الزواج والخطوبة","equipment",0],["mega2870","معدات الهدايا","equipment",0],["mega2871","معدات الآداب والإتيكيت","equipment",0],["mega2872","معدات التواصل والعلاقات","equipment",0],["mega2873","معدات الصداقة","equipment",0],["mega2874","معدات الجيران والمجتمع","equipment",0],["mega2875","معدات التطوع والعمل الخيري","equipment",0],["mega2876","معدات لغة الجسد","equipment",0],["mega2877","معدات حروف وأصوات الأطفال","equipment",0],["mega2878","معدات أرقام وحساب الأطفال","equipment",0],["mega2879","معدات قصص الأطفال","equipment",0],["mega2880","معدات الألعاب التعليمية","equipment",0],["mega2881","معدات علوم الأطفال","equipment",0],["mega2882","معدات التقويم والمواعيد","equipment",0],["mega2883","معدات القياسات وتحويلات الوحدات","equipment",0],["mega2884","معدات الألوان وخلطها","equipment",0],["mega2885","معدات الرموز والإيموجي","equipment",0],["mega2886","معدات اختصارات لوحة المفاتيح","equipment",0],["mega2887","معدات الذاكرة والتذكر","equipment",0],["mega2888","معدات إدارة الوقت","equipment",0],["mega2889","معدات العادات اليومية","equipment",0],["mega2890","معدات القراءة السريعة","equipment",0],["mega2891","معدات الخطابة والإلقاء","equipment",0],["mega2892","معدات التفاوض","equipment",0],["mega2893","معدات حل المشكلات","equipment",0],["mega2894","معدات التفكير النقدي","equipment",0],["mega2895","معدات اليويو","equipment",0],["mega2896","معدات الكاراتيه","equipment",0],["mega2897","معدات الكونغ فو","equipment",0],["mega2898","معدات الأيكيدو","equipment",0],["mega2899","معدات المبارزة","equipment",0],["mega2900","معدات الرماية الرياضية","equipment",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega2901","معدات القفز بالمظلات","equipment",0],["mega2902","معدات ركوب الأمواج","equipment",0],["mega2903","معدات التزلج على الماء","equipment",0],["mega2904","معدات الكرة الطائرة الشاطئية","equipment",0],["mega2905","معدات سباق السيارات","equipment",0],["mega2906","معدات رالي السيارات","equipment",0],["mega2907","معدات الكارتينج","equipment",0],["mega2908","معدات الملاكمة التايلاندية","equipment",0],["mega2909","معدات التزلج اللوحي الثلجي","equipment",0],["mega2910","معدات تزلج المنحدرات","equipment",0],["mega2911","معدات التزلج الفني","equipment",0],["mega2912","معدات الكيرلنج","equipment",0],["mega2913","معدات ألعاب الموبا","equipment",0],["mega2914","معدات البياثلون","equipment",0],["mega2915","معدات كرة الماء","equipment",0],["mega2916","معدات الكايت سيرف","equipment",0],["mega2917","معدات الألواح الشراعية","equipment",0],["mega2918","معدات الكاياك","equipment",0],["mega2919","معدات الرافتينج النهري","equipment",0],["mega2920","معدات الطيران الشراعي","equipment",0],["mega2921","معدات القفز بالحبل المطاطي","equipment",0],["mega2922","معدات الباركور","equipment",0],["mega2923","معدات السكيت بورد","equipment",0],["mega2924","معدات الدراجات الجبلية","equipment",0],["mega2925","معدات الملاحة الرياضية","equipment",0],["mega2926","معدات الخماسي الحديث","equipment",0],["mega2927","معدات الكابادي","equipment",0],["mega2928","معدات كرة الصالات","equipment",0],["mega2929","معدات لعبة الغو","equipment",0],["mega2930","معدات الماهجونغ","equipment",0],["mega2931","معدات السكرابل","equipment",0],["mega2932","معدات الضامة","equipment",0],["mega2933","معدات المنقلة","equipment",0],["mega2934","تعليم الكاروم","plan",0],["mega2935","تعليم البيكلبول","plan",0],["mega2936","تعليم النتبول","plan",0],["mega2937","تعليم كرة المراوغة","plan",0],["mega2938","تعليم الألتميت فريسبي","plan",0],["mega2939","تعليم لعبة البريدج","plan",0],["mega2940","تعليم التيك بول","plan",0],["mega2941","تعليم مصارعة السومو","plan",0],["mega2942","تعليم الكابويرا","plan",0],["mega2943","تعليم الكيك بوكسينج","plan",0],["mega2944","تعليم الجيو جيتسو البرازيلي","plan",0],["mega2945","تعليم سباق الدرون","plan",0],["mega2946","تعليم المهندس المدني","plan",0],["mega2947","تعليم المحامي","plan",3],["mega2948","تعليم القاضي","plan",3],["mega2949","تعليم الصيدلي","plan",0],["mega2950","تعليم الممرض","plan",0],["mega2951","تعليم الطبيب البيطري","plan",0],["mega2952","تعليم المعلم","plan",0],["mega2953","تعليم الأستاذ الجامعي","plan",0],["mega2954","تعليم المخرج","plan",0],["mega2955","تعليم الممثل","plan",0],["mega2956","تعليم كاتب السيناريو","plan",0],["mega2957","تعليم ميكانيكي السيارات","plan",0],["mega2958","تعليم الخياط","plan",0],["mega2959","تعليم الحلاق","plan",0],["mega2960","تعليم الشيف","plan",0],["mega2961","تعليم النادل","plan",0],["mega2962","تعليم سائق التاكسي","plan",0],["mega2963","تعليم الطيار","plan",0],["mega2964","تعليم مضيف الطيران","plan",0],["mega2965","تعليم البحار","plan",0],["mega2966","تعليم المزارع","plan",0],["mega2967","تعليم صياد السمك","plan",0],["mega2968","تعليم أمين المكتبة","plan",0],["mega2969","تعليم الأرشيفي","plan",0],["mega2970","تعليم المرشد السياحي","plan",0],["mega2971","تعليم المدرب الرياضي","plan",0],["mega2972","تعليم الحكم الرياضي","plan",0],["mega2973","تعليم الشرطي","plan",3],["mega2974","تعليم رجل الإطفاء","plan",0],["mega2975","تعليم المسعف","plan",0],["mega2976","تعليم مهندس البرمجيات","plan",0],["mega2977","تعليم مصمم الجرافيك","plan",0],["mega2978","تعليم مدير المنتج","plan",0],["mega2979","تعليم رائد الأعمال","plan",0],["mega2980","تعليم الصائغ","plan",0],["mega2981","تعليم الإسكافي","plan",0],["mega2982","تكاثر المنجد","breeding",0],["mega2983","تكاثر دهان المباني","breeding",0],["mega2984","تكاثر عامل البناء","breeding",0],["mega2985","تكاثر مهندس الطرق","breeding",0],["mega2986","تكاثر مهندس الكهرباء","breeding",0],["mega2987","تكاثر مهندس الميكانيكا","breeding",0],["mega2988","تكاثر الجيولوجي","breeding",0],["mega2989","تكاثر عالم الآثار","breeding",0],["mega2990","تكاثر المؤرخ","breeding",0],["mega2991","تكاثر الفيلسوف","breeding",0],["mega2992","تكاثر حرفي الزجاج","breeding",0],["mega2993","تكاثر فني الكهرباء الصناعية","breeding",0],["mega2994","تكاثر المساح","breeding",0],["mega2995","تكاثر الجزار","breeding",0],["mega2996","تكاثر الأسود","breeding",0],["mega2997","تكاثر النمور","breeding",0],["mega2998","تكاثر الفهود","breeding",0],["mega2999","تكاثر الأفيال","breeding",0],["mega3000","تكاثر الزرافات","breeding",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3001","تكاثر الحمير الوحشية","breeding",0],["mega3002","تكاثر أفراس النهر","breeding",0],["mega3003","تكاثر وحيد القرن","breeding",0],["mega3004","تكاثر الغوريلا","breeding",0],["mega3005","تكاثر الشمبانزي","breeding",0],["mega3006","تكاثر الكنغر","breeding",0],["mega3007","تكاثر الكوالا","breeding",0],["mega3008","تكاثر الباندا العملاقة","breeding",0],["mega3009","تكاثر الدببة القطبية","breeding",0],["mega3010","تكاثر الذئاب","breeding",0],["mega3011","تكاثر الثعالب","breeding",0],["mega3012","تكاثر السناجب","breeding",0],["mega3013","تكاثر القنافذ","breeding",0],["mega3014","تكاثر الخفافيش","breeding",0],["mega3015","تكاثر البوم","breeding",0],["mega3016","تكاثر النسور والعقبان","breeding",0],["mega3017","تكاثر الصقور","breeding",0],["mega3018","تكاثر البطاريق","breeding",0],["mega3019","تكاثر النعام","breeding",0],["mega3020","تكاثر الطواويس","breeding",0],["mega3021","تكاثر الببغاوات","breeding",0],["mega3022","تكاثر البط","breeding",0],["mega3023","تكاثر الإوز","breeding",0],["mega3024","تكاثر الديك الرومي","breeding",0],["mega3025","تكاثر الحمير","breeding",0],["mega3026","تكاثر البغال","breeding",0],["mega3027","تكاثر الغزلان","breeding",0],["mega3028","تكاثر الوعول والماعز الجبلي","breeding",0],["mega3029","تكاثر اللاما","breeding",0],["mega3030","تكاثر الألبكة","breeding",0],["mega3031","تكاثر الرنة","breeding",0],["mega3032","تكاثر الموس","breeding",0],["mega3033","تكاثر القنادس","breeding",0],["mega3034","تكاثر ثعالب الماء","breeding",0],["mega3035","تكاثر السلاحف البحرية","breeding",0],["mega3036","تكاثر التماسيح","breeding",0],["mega3037","تكاثر الضفادع","breeding",0],["mega3038","تكاثر الأخطبوط","breeding",0],["mega3039","تكاثر الحبار","breeding",0],["mega3040","تكاثر قناديل البحر","breeding",0],["mega3041","تكاثر نجوم البحر","breeding",0],["mega3042","تكاثر أحصنة البحر","breeding",0],["mega3043","تكاثر القروش","breeding",0],["mega3044","تكاثر الدلافين","breeding",0],["mega3045","تكاثر القرود","breeding",0],["mega3046","تكاثر القمح","breeding",0],["mega3047","فوائد الذرة توعية","health",0],["mega3048","فوائد القطن توعية","health",0],["mega3049","فوائد قصب السكر توعية","health",0],["mega3050","فوائد بنجر السكر توعية","health",0],["mega3051","فوائد البطاطس توعية","health",0],["mega3052","فوائد الطماطم توعية","health",0],["mega3053","فوائد الخيار توعية","health",0],["mega3054","فوائد الباذنجان توعية","health",0],["mega3055","فوائد الفلفل توعية","health",0],["mega3056","فوائد البصل توعية","health",0],["mega3057","فوائد الثوم توعية","health",0],["mega3058","فوائد الجزر توعية","health",0],["mega3059","فوائد الخس توعية","health",0],["mega3060","فوائد السبانخ توعية","health",0],["mega3061","فوائد البروكلي توعية","health",0],["mega3062","فوائد القرنبيط توعية","health",0],["mega3063","فوائد الكوسة توعية","health",0],["mega3064","فوائد البامية توعية","health",0],["mega3065","فوائد الملوخية توعية","health",0],["mega3066","فوائد العدس توعية","health",0],["mega3067","فوائد الحمص توعية","health",0],["mega3068","فوائد الفول توعية","health",0],["mega3069","فوائد الفاصوليا توعية","health",0],["mega3070","فوائد البازلاء توعية","health",0],["mega3071","فوائد التفاح توعية","health",0],["mega3072","فوائد الموز توعية","health",0],["mega3073","فوائد البرتقال توعية","health",0],["mega3074","فوائد الليمون توعية","health",0],["mega3075","فوائد العنب توعية","health",0],["mega3076","فوائد المانجو توعية","health",0],["mega3077","فوائد الفراولة توعية","health",0],["mega3078","فوائد البطيخ توعية","health",0],["mega3079","فوائد الشمام توعية","health",0],["mega3080","فوائد الخوخ توعية","health",0],["mega3081","فوائد المشمش توعية","health",0],["mega3082","فوائد التين توعية","health",0],["mega3083","سفر الرمان","travel",0],["mega3084","سفر الزيتون","travel",0],["mega3085","سفر نخيل التمر","travel",0],["mega3086","سفر جوز الهند","travel",0],["mega3087","سفر الأناناس","travel",0],["mega3088","سفر الكيوي","travel",0],["mega3089","سفر الأفوكادو","travel",0],["mega3090","سفر المطبخ المصري","travel",0],["mega3091","سفر المطبخ الشامي","travel",0],["mega3092","سفر المطبخ المغربي","travel",0],["mega3093","سفر المطبخ الإيطالي","travel",0],["mega3094","سفر المطبخ الياباني","travel",0],["mega3095","سفر المطبخ الهندي","travel",0],["mega3096","سفر مصر","travel",0],["mega3097","سفر السعودية","travel",0],["mega3098","سفر الإمارات","travel",0],["mega3099","سفر قطر","travel",0],["mega3100","سفر الكويت","travel",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3101","سفر عُمان","travel",0],["mega3102","سفر الأردن","travel",0],["mega3103","سفر لبنان","travel",0],["mega3104","سفر سوريا","travel",0],["mega3105","سفر العراق","travel",0],["mega3106","سفر اليمن","travel",0],["mega3107","سفر فلسطين","travel",0],["mega3108","سفر المغرب","travel",0],["mega3109","سفر الجزائر","travel",0],["mega3110","سفر تونس","travel",0],["mega3111","سفر ليبيا","travel",0],["mega3112","سفر السودان","travel",0],["mega3113","سفر تركيا","travel",0],["mega3114","سفر إيران","travel",0],["mega3115","سفر باكستان","travel",0],["mega3116","سفر الهند","travel",0],["mega3117","سفر الصين","travel",0],["mega3118","سفر اليابان","travel",0],["mega3119","سفر كوريا الجنوبية","travel",0],["mega3120","سفر إندونيسيا","travel",0],["mega3121","سفر ماليزيا","travel",0],["mega3122","سفر تايلاند","travel",0],["mega3123","سفر فيتنام","travel",0],["mega3124","سفر الفلبين","travel",0],["mega3125","سفر أستراليا","travel",0],["mega3126","سفر نيوزيلندا","travel",0],["mega3127","سفر الولايات المتحدة","travel",0],["mega3128","سفر كندا","travel",0],["mega3129","سفر المكسيك","travel",0],["mega3130","سفر البرازيل","travel",0],["mega3131","سفر الأرجنتين","travel",0],["mega3132","سفر تشيلي","travel",0],["mega3133","نطق بيرو","conversation",0],["mega3134","نطق بريطانيا","conversation",0],["mega3135","نطق فرنسا","conversation",0],["mega3136","نطق ألمانيا","conversation",0],["mega3137","نطق إيطاليا","conversation",0],["mega3138","نطق إسبانيا","conversation",0],["mega3139","نطق البرتغال","conversation",0],["mega3140","نطق هولندا","conversation",0],["mega3141","نطق السويد","conversation",0],["mega3142","نطق النرويج","conversation",0],["mega3143","نطق اليونان","conversation",0],["mega3144","نطق روسيا","conversation",0],["mega3145","نطق جنوب أفريقيا","conversation",0],["mega3146","نطق اللغة الإنجليزية","conversation",0],["mega3147","نطق اللغة الفرنسية","conversation",0],["mega3148","نطق اللغة الألمانية","conversation",0],["mega3149","نطق اللغة الإسبانية","conversation",0],["mega3150","نطق اللغة الإيطالية","conversation",0],["mega3151","نطق اللغة البرتغالية","conversation",0],["mega3152","نطق اللغة الروسية","conversation",0],["mega3153","نطق اللغة الصينية الماندرين","conversation",0],["mega3154","نطق اللغة اليابانية","conversation",0],["mega3155","نطق اللغة الكورية","conversation",0],["mega3156","نطق اللغة الهندية","conversation",0],["mega3157","نطق اللغة الأوردية","conversation",0],["mega3158","نطق اللغة الفارسية","conversation",0],["mega3159","نطق اللغة التركية","conversation",0],["mega3160","نطق العبرية","conversation",0],["mega3161","نطق اللغة اليونانية","conversation",0],["mega3162","نطق اللغة اللاتينية","conversation",0],["mega3163","نطق اللغة السواحيلية","conversation",0],["mega3164","نطق اللغة الأمازيغية","conversation",0],["mega3165","نطق اللغة الكردية","conversation",0],["mega3166","نطق اللهجة المصرية","conversation",0],["mega3167","نطق اللهجة الشامية","conversation",0],["mega3168","نطق اللهجة الخليجية","conversation",0],["mega3169","نطق اللهجة المغربية","conversation",0],["mega3170","نطق العربية الفصحى","conversation",0],["mega3171","نطق النحو العربي","conversation",0],["mega3172","نطق الصرف العربي","conversation",0],["mega3173","نطق البلاغة العربية","conversation",0],["mega3174","نطق عروض الشعر","conversation",0],["mega3175","نطق الإملاء العربي","conversation",0],["mega3176","نطق علامات الترقيم","conversation",0],["mega3177","نطق الأبجدية العربية","conversation",0],["mega3178","نطق الحروف الصينية هانزي","conversation",0],["mega3179","نطق الكانجي الياباني","conversation",0],["mega3180","نطق الهيراغانا","conversation",0],["mega3181","نطق الكاتاكانا","conversation",0],["mega3182","نطق الهانغول الكوري","conversation",0],["mega3183","نطق الأبجدية السيريلية","conversation",0],["mega3184","نطق لغة الإشارة","conversation",0],["mega3185","نطق طريقة برايل","conversation",0],["mega3186","نطق شفرة مورس","conversation",0],["mega3187","نطق علم الصوتيات","conversation",0],["mega3188","نطق علم الدلالات","conversation",0],["mega3189","نطق علم المعاجم","conversation",0],["mega3190","نطق أصول الكلمات والاشتقاق","conversation",0],["mega3191","نطق ثنائية اللغة واكتسابها","conversation",0],["mega3192","نطق محادثة السفر","conversation",0],["mega3193","نطق المصطلحات الطبية بالإنجليزية","conversation",0],["mega3194","نطق المصطلحات القانونية","conversation",3],["mega3195","نطق الكتابة الإبداعية","conversation",0],["mega3196","نطق رياضيات الجبر","conversation",0],["mega3197","أخطاء شائعة في الهندسة الرياضية","mistakes",0],["mega3198","أخطاء شائعة في حساب المثلثات","mistakes",0],["mega3199","أخطاء شائعة في الإحصاء","mistakes",0],["mega3200","أخطاء شائعة في الاحتمالات","mistakes",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3201","أخطاء شائعة في المنطق الرياضي","mistakes",0],["mega3202","أخطاء شائعة في نظرية الأعداد","mistakes",0],["mega3203","أخطاء شائعة في التفاضل والتكامل","mistakes",0],["mega3204","أخطاء شائعة في الفيزياء الحرارية","mistakes",0],["mega3205","أخطاء شائعة في البصريات","mistakes",0],["mega3206","أخطاء شائعة في الصوتيات الفيزيائية","mistakes",0],["mega3207","أخطاء شائعة في الكهرومغناطيسية","mistakes",0],["mega3208","أخطاء شائعة في النسبية","mistakes",0],["mega3209","أخطاء شائعة في فيزياء الكم","mistakes",0],["mega3210","أخطاء شائعة في الذرة","mistakes",0],["mega3211","أخطاء شائعة في الجزيئات","mistakes",0],["mega3212","أخطاء شائعة في الكيمياء العضوية","mistakes",0],["mega3213","أخطاء شائعة في الكيمياء التحليلية","mistakes",0],["mega3214","أخطاء شائعة في الجدول الدوري","mistakes",0],["mega3215","أخطاء شائعة في الأحماض والقواعد","mistakes",0],["mega3216","أخطاء شائعة في الكيمياء الحيوية","mistakes",0],["mega3217","أخطاء شائعة في الخلية","mistakes",0],["mega3218","أخطاء شائعة في الوراثة","mistakes",0],["mega3219","أخطاء شائعة في التطور توعية علمية","mistakes",0],["mega3220","أخطاء شائعة في التشريح","mistakes",0],["mega3221","أخطاء شائعة في الفسيولوجيا","mistakes",0],["mega3222","أخطاء شائعة في الميكروبيولوجي","mistakes",0],["mega3223","أخطاء شائعة في الفيروسات","mistakes",0],["mega3224","أخطاء شائعة في المناعة","mistakes",1],["mega3225","أخطاء شائعة في علم النبات","mistakes",0],["mega3226","أخطاء شائعة في الجيولوجيا","mistakes",0],["mega3227","أخطاء شائعة في المعادن","mistakes",0],["mega3228","أخطاء شائعة في الصخور","mistakes",0],["mega3229","أخطاء شائعة في علم التربة","mistakes",0],["mega3230","أخطاء شائعة في المناخ","mistakes",0],["mega3231","أخطاء شائعة في الكواكب","mistakes",0],["mega3232","أخطاء شائعة في النجوم","mistakes",0],["mega3233","أخطاء شائعة في المجرات","mistakes",0],["mega3234","أخطاء شائعة في الثقوب السوداء","mistakes",0],["mega3235","أخطاء شائعة في القمر","mistakes",0],["mega3236","أخطاء شائعة في الشمس","mistakes",0],["mega3237","أخطاء شائعة في الكسوف والخسوف","mistakes",0],["mega3238","أخطاء شائعة في الجاذبية","mistakes",0],["mega3239","أخطاء شائعة في الطاقة","mistakes",0],["mega3240","أخطاء شائعة في الحركة والقوى","mistakes",0],["mega3241","أخطاء شائعة في علم الكهرباء","mistakes",0],["mega3242","أخطاء شائعة في المغناطيس","mistakes",0],["mega3243","أخطاء شائعة في الضوء","mistakes",0],["mega3244","أخطاء شائعة في علم الصوت","mistakes",0],["mega3245","أخطاء شائعة في الحرارة","mistakes",0],["mega3246","أخطاء شائعة في الهواتف الذكية","mistakes",0],["mega3247","أخطاء شائعة في الحواسيب المحمولة","mistakes",0],["mega3248","أخطاء شائعة في الأجهزة اللوحية","mistakes",0],["mega3249","أخطاء شائعة في الساعات الذكية","mistakes",0],["mega3250","أخطاء شائعة في السماعات","mistakes",0],["mega3251","أخطاء شائعة في الكاميرات الرقمية","mistakes",0],["mega3252","أخطاء شائعة في الطابعات","mistakes",0],["mega3253","أخطاء شائعة في الماسحات الضوئية","mistakes",0],["mega3254","أخطاء شائعة في الشاشات","mistakes",0],["mega3255","أخطاء شائعة في فأرة الحاسوب","mistakes",0],["mega3256","أخطاء شائعة في وحدات التخزين المحمولة","mistakes",0],["mega3257","أخطاء شائعة في الأقراص الصلبة وSSD","mistakes",0],["mega3258","أخطاء شائعة في ذاكرة رام","mistakes",0],["mega3259","أخطاء شائعة في المعالجات","mistakes",0],["mega3260","أخطاء شائعة في كروت الشاشة","mistakes",0],["mega3261","أخطاء شائعة في اللوحات الأم","mistakes",0],["mega3262","أخطاء شائعة في أنظمة التشغيل","mistakes",0],["mega3263","أخطاء شائعة في ويندوز","mistakes",0],["mega3264","أخطاء شائعة في لينكس","mistakes",0],["mega3265","أخطاء شائعة في أندرويد","mistakes",0],["mega3266","أخطاء شائعة في نظام آيفون iOS","mistakes",0],["mega3267","أخطاء شائعة في المتصفحات","mistakes",0],["mega3268","أخطاء شائعة في البريد الإلكتروني","mistakes",0],["mega3269","أخطاء شائعة في محركات البحث","mistakes",0],["mega3270","أخطاء شائعة في الخرائط الرقمية","mistakes",0],["mega3271","أخطاء شائعة في الدفع الإلكتروني","mistakes",0],["mega3272","أخطاء شائعة في المحافظ الرقمية","mistakes",0],["mega3273","أخطاء شائعة في كلمات المرور","mistakes",0],["mega3274","أخطاء شائعة في النسخ الاحتياطي","mistakes",0],["mega3275","أخطاء شائعة في اجتماعات الفيديو","mistakes",0],["mega3276","أخطاء شائعة في البث المباشر","mistakes",0],["mega3277","أخطاء شائعة في البودكاست التقني","mistakes",0],["mega3278","أخطاء شائعة في تحرير الصور","mistakes",0],["mega3279","أخطاء شائعة في النمذجة ثلاثية الأبعاد","mistakes",0],["mega3280","أخطاء شائعة في الواقع المعزز","mistakes",0],["mega3281","أخطاء شائعة في الطباعة الملونة","mistakes",0],["mega3282","أخطاء شائعة في المدن الذكية","mistakes",0],["mega3283","أخطاء شائعة في السيارات ذاتية القيادة","mistakes",0],["mega3284","أخطاء شائعة في الروبوتات المنزلية","mistakes",0],["mega3285","أخطاء شائعة في الذكاء الاصطناعي التوليدي","mistakes",0],["mega3286","أخطاء شائعة في التعلم الآلي","mistakes",0],["mega3287","أخطاء شائعة في معالجة اللغة الطبيعية","mistakes",0],["mega3288","أخطاء شائعة في الرؤية الحاسوبية","mistakes",0],["mega3289","أخطاء شائعة في البيانات الضخمة","mistakes",0],["mega3290","أخطاء شائعة في الحوسبة الكمومية","mistakes",0],["mega3291","أخطاء شائعة في التلفزيونات الذكية","mistakes",0],["mega3292","أخطاء شائعة في مكبرات الصوت الذكية","mistakes",0],["mega3293","أخطاء شائعة في الشواحن والكابلات","mistakes",0],["mega3294","أخطاء شائعة في البرامج المكتبية","mistakes",0],["mega3295","أخطاء شائعة في تحويل الملفات","mistakes",0],["mega3296","أخطاء شائعة في الثلاجة","mistakes",0],["mega3297","اختيار غسالة الملابس","choice",0],["mega3298","اختيار مجفف الملابس","choice",0],["mega3299","اختيار الفرن المنزلي","choice",0],["mega3300","اختيار الميكروويف","choice",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3301","اختيار خلاط المطبخ","choice",0],["mega3302","اختيار عصارة الفواكه","choice",0],["mega3303","اختيار المكنسة الكهربائية","choice",0],["mega3304","اختيار مكواة الملابس","choice",0],["mega3305","اختيار سخان المياه","choice",0],["mega3306","اختيار المروحة المنزلية","choice",0],["mega3307","اختيار المدفأة المنزلية","choice",0],["mega3308","اختيار المصباح المنزلي","choice",0],["mega3309","اختيار الأثاث الخشبي","choice",0],["mega3310","اختيار الكنب المنزلي","choice",0],["mega3311","اختيار الأسرة والمراتب","choice",0],["mega3312","اختيار خزائن الملابس","choice",0],["mega3313","اختيار الأبواب المنزلية","choice",0],["mega3314","اختيار النوافذ المنزلية","choice",0],["mega3315","اختيار أقفال الأبواب","choice",0],["mega3316","اختيار مفاتيح الأبواب","choice",0],["mega3317","اختيار المسامير والبراغي","choice",0],["mega3318","اختيار مفك البراغي","choice",0],["mega3319","اختيار المثقاب الكهربائي","choice",0],["mega3320","اختيار المنشار اليدوي","choice",0],["mega3321","اختيار المطرقة","choice",0],["mega3322","اختيار مفتاح الربط","choice",0],["mega3323","اختيار شريط القياس","choice",0],["mega3324","اختيار الميزان المنزلي","choice",0],["mega3325","اختيار ساعة الحائط","choice",0],["mega3326","اختيار المرآة المنزلية","choice",0],["mega3327","اختيار الزجاج المنزلي","choice",0],["mega3328","اختيار ورق الحائط","choice",0],["mega3329","اختيار الأرضيات المنزلية","choice",0],["mega3330","اختيار السيراميك المنزلي","choice",0],["mega3331","اختيار الرخام المنزلي","choice",0],["mega3332","اختيار أدوات المطبخ","choice",0],["mega3333","اختيار سكاكين المطبخ","choice",0],["mega3334","اختيار أواني الطبخ","choice",0],["mega3335","اختيار أطباق التقديم","choice",0],["mega3336","اختيار الأكواب المنزلية","choice",0],["mega3337","اختيار الحديقة المنزلية","choice",0],["mega3338","اختيار أدوات الحديقة","choice",0],["mega3339","اختيار الري المنزلي","choice",0],["mega3340","اختيار حمام السباحة المنزلي","choice",0],["mega3341","اختيار المصعد المنزلي","choice",0],["mega3342","اختيار السلالم المنزلية","choice",0],["mega3343","اختيار أسطح المنازل","choice",0],["mega3344","اختيار الغلاية الكهربائية","choice",0],["mega3345","اختيار محمصة الخبز","choice",0],["mega3346","اختيار القانون (آلة موسيقية)","choice",3],["mega3347","أدوات الناي","equipment",0],["mega3348","أدوات التشيلو","equipment",0],["mega3349","أدوات الكونترباص","equipment",0],["mega3350","أدوات الهارب","equipment",0],["mega3351","أدوات الفلوت","equipment",0],["mega3352","أدوات الكلارينيت","equipment",0],["mega3353","أدوات الساكسفون","equipment",0],["mega3354","أدوات الترومبيت","equipment",0],["mega3355","أدوات الأكورديون","equipment",0],["mega3356","أدوات الأورغ","equipment",0],["mega3357","أدوات المزمار","equipment",0],["mega3358","أدوات الرق","equipment",0],["mega3359","أدوات الدف","equipment",0],["mega3360","أدوات الطبلة","equipment",0],["mega3361","أدوات المزهر","equipment",0],["mega3362","أدوات الرسم الزيتي","equipment",0],["mega3363","أدوات الرسم بالفحم","equipment",0],["mega3364","أدوات الرسم بالباستيل","equipment",0],["mega3365","أدوات الرسم الرقمي","equipment",0],["mega3366","أدوات رسم الأنمي","equipment",0],["mega3367","أدوات المانغا","equipment",0],["mega3368","أدوات الكاريكاتير","equipment",0],["mega3369","أدوات الخط الكوفي","equipment",0],["mega3370","أدوات الخط الديواني","equipment",0],["mega3371","أدوات الفسيفساء","equipment",0],["mega3372","أدوات الزخرفة الخشبية","equipment",0],["mega3373","أدوات نحت الخشب","equipment",0],["mega3374","أدوات الأوريغامي","equipment",0],["mega3375","أدوات قص الورق","equipment",0],["mega3376","أدوات صناعة الشموع","equipment",0],["mega3377","أدوات صناعة الصابون","equipment",0],["mega3378","أدوات الغزل والنسيج","equipment",0],["mega3379","أدوات صباغة الأقمشة","equipment",0],["mega3380","عادات صحية في الطباعة على القماش","health",1],["mega3381","عادات صحية في المسرح","health",1],["mega3382","عادات صحية في التمثيل","health",1],["mega3383","عادات صحية في الإخراج المسرحي","health",1],["mega3384","عادات صحية في التصوير السينمائي","health",1],["mega3385","عادات صحية في كتابة القصص","health",1],["mega3386","عادات صحية في كتابة الرواية","health",1],["mega3387","عادات صحية في الشعر العامي","health",1],["mega3388","عادات صحية في الربابة","health",1],["mega3389","عادات صحية في البزق","health",1],["mega3390","عادات صحية في الأرغول","health",1],["mega3391","عادات صحية في الترومبون","health",1],["mega3392","عادات صحية في الباسون","health",1],["mega3393","عادات صحية في صناعة الجلود","health",1],["mega3394","عادات صحية في فن الكولاج","health",1],["mega3395","عادات صحية في فن العرائس","health",1],["mega3396","عادات صحية في الجلد","health",1],["mega3397","عادات صحية في الأظافر","health",1],["mega3398","عادات صحية في الأذن","health",1],["mega3399","عادات صحية في الأنف","health",1],["mega3400","عادات صحية في الحلق","health",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3401","عادات صحية في الرئة","health",1],["mega3402","عادات صحية في الكبد","health",1],["mega3403","عادات صحية في الكلى","health",1],["mega3404","عادات صحية في الأمعاء","health",1],["mega3405","عادات صحية في العضلات","health",1],["mega3406","عادات صحية في الأعصاب","health",1],["mega3407","عادات صحية في الدماغ","health",1],["mega3408","عادات صحية في التوتر","health",1],["mega3409","عادات صحية في القلق","health",1],["mega3410","عادات صحية في الاكتئاب","health",1],["mega3411","عادات صحية في الإدمان","health",1],["mega3412","عادات صحية في السمنة","health",1],["mega3413","عادات صحية في النحافة","health",1],["mega3414","عادات صحية في اللياقة القلبية","health",1],["mega3415","عادات صحية في تمارين الإطالة","health",1],["mega3416","عادات صحية في وضعية الجسم","health",1],["mega3417","عادات صحية في آلام الرقبة","health",1],["mega3418","عادات صحية في آلام الكتف","health",1],["mega3419","عادات صحية في آلام الركبة","health",1],["mega3420","عادات صحية في الإصابات الرياضية","health",1],["mega3421","عادات صحية في الحروق","health",1],["mega3422","عادات صحية في الجروح","health",1],["mega3423","عادات صحية في الكسور","health",1],["mega3424","عادات صحية في اللدغات","health",1],["mega3425","عادات صحية في التسمم الغذائي","health",1],["mega3426","عادات صحية في الحمى","health",1],["mega3427","عادات صحية في السعال","health",1],["mega3428","عادات صحية في الزكام","health",1],["mega3429","عادات صحية في الإنفلونزا","health",1],["mega3430","عادات صحية في كورونا","health",1],["mega3431","عادات صحية في ضغط العين","health",1],["mega3432","عادات صحية في السمع","health",1],["mega3433","عادات صحية في اللثة","health",1],["mega3434","عادات صحية في الفم","health",1],["mega3435","عادات صحية في الغدة الدرقية","health",1],["mega3436","عادات صحية في الهرمونات","health",1],["mega3437","عادات صحية في الدورة الشهرية","health",1],["mega3438","عادات صحية في نمو الأطفال","health",1],["mega3439","عادات صحية في المناعة","health",1],["mega3440","عادات صحية في الجهاز البولي والمثانة","health",1],["mega3441","عادات صحية في صحة القدم","health",1],["mega3442","عادات صحية في التوازن والدوخة","health",1],["mega3443","عادات صحية في الأنيميا","health",1],["mega3444","عادات صحية في الكوليسترول","health",1],["mega3445","عادات صحية في التنفس والاسترخاء","health",1],["mega3446","عادات صحية في القانون المدني","health",1],["mega3447","أخطاء شائعة في القانون الجنائي","mistakes",3],["mega3448","أخطاء شائعة في قانون العمل","mistakes",3],["mega3449","أخطاء شائعة في العقود","mistakes",3],["mega3450","أخطاء شائعة في قانون الشركات","mistakes",3],["mega3451","أخطاء شائعة في الضرائب","mistakes",2],["mega3452","أخطاء شائعة في الجمارك","mistakes",3],["mega3453","أخطاء شائعة في الملكية الفكرية","mistakes",0],["mega3454","أخطاء شائعة في براءات الاختراع","mistakes",3],["mega3455","أخطاء شائعة في حقوق النشر","mistakes",3],["mega3456","أخطاء شائعة في التحكيم","mistakes",3],["mega3457","أخطاء شائعة في الوساطة","mistakes",3],["mega3458","أخطاء شائعة في المحاكم","mistakes",3],["mega3459","أخطاء شائعة في الإدارة المالية","mistakes",0],["mega3460","أخطاء شائعة في الميزانية الشخصية","mistakes",2],["mega3461","أخطاء شائعة في الادخار","mistakes",2],["mega3462","أخطاء شائعة في القروض","mistakes",2],["mega3463","أخطاء شائعة في بطاقات الائتمان","mistakes",2],["mega3464","أخطاء شائعة في الرهن العقاري","mistakes",2],["mega3465","أخطاء شائعة في السندات","mistakes",2],["mega3466","أخطاء شائعة في صناديق الاستثمار","mistakes",2],["mega3467","أخطاء شائعة في ريادة الأعمال","mistakes",0],["mega3468","أخطاء شائعة في خطة العمل","mistakes",0],["mega3469","أخطاء شائعة في دراسة الجدوى","mistakes",0],["mega3470","أخطاء شائعة في إدارة المخاطر","mistakes",0],["mega3471","أخطاء شائعة في إدارة الجودة","mistakes",0],["mega3472","أخطاء شائعة في الإنتاجية","mistakes",0],["mega3473","أخطاء شائعة في المشتريات","mistakes",2],["mega3474","أخطاء شائعة في العلاقات العامة","mistakes",0],["mega3475","أخطاء شائعة في خدمة ما بعد البيع","mistakes",0],["mega3476","أخطاء شائعة في تحليل السوق","mistakes",0],["mega3477","أخطاء شائعة في تحليل المنافسين","mistakes",0],["mega3478","أخطاء شائعة في المحتوى التسويقي","mistakes",0],["mega3479","أخطاء شائعة في البريد التسويقي","mistakes",0],["mega3480","أخطاء شائعة في إدارة الفرق","mistakes",0],["mega3481","أخطاء شائعة في القيادة","mistakes",0],["mega3482","أخطاء شائعة في اجتماعات العمل","mistakes",0],["mega3483","أخطاء شائعة في السيرة الذاتية","mistakes",0],["mega3484","أخطاء شائعة في العمل عن بعد","mistakes",0],["mega3485","أخطاء شائعة في إدارة المكاتب","mistakes",0],["mega3486","أخطاء شائعة في حماية المستهلك","mistakes",0],["mega3487","أخطاء شائعة في الامتياز التجاري","mistakes",2],["mega3488","أخطاء شائعة في إدارة الأزمات","mistakes",0],["mega3489","أخطاء شائعة في إدارة التغيير","mistakes",0],["mega3490","أخطاء شائعة في إدارة الأداء","mistakes",0],["mega3491","أخطاء شائعة في التدريب والتطوير","mistakes",0],["mega3492","أخطاء شائعة في السلامة المهنية","mistakes",0],["mega3493","أخطاء شائعة في أخلاقيات العمل","mistakes",0],["mega3494","أخطاء شائعة في حوكمة الشركات","mistakes",0],["mega3495","أخطاء شائعة في التخطيط الاستراتيجي","mistakes",0],["mega3496","أخطاء شائعة في رياضيات ابتدائي","mistakes",0],["mega3497","أخطاء شائعة في رياضيات إعدادي","mistakes",0],["mega3498","أخطاء شائعة في رياضيات ثانوي","mistakes",0],["mega3499","أخطاء شائعة في علوم ابتدائي","mistakes",0],["mega3500","أخطاء شائعة في علوم إعدادي","mistakes",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3501","أخطاء شائعة في لغة عربية ابتدائي","mistakes",0],["mega3502","أخطاء شائعة في لغة عربية إعدادي","mistakes",0],["mega3503","أخطاء شائعة في لغة عربية ثانوي","mistakes",0],["mega3504","أخطاء شائعة في إنجليزية مدرسية","mistakes",0],["mega3505","أخطاء شائعة في قواعد إنجليزية","mistakes",0],["mega3506","أخطاء شائعة في فرنسية مدرسية","mistakes",0],["mega3507","أخطاء شائعة في دراسات اجتماعية","mistakes",0],["mega3508","أخطاء شائعة في تربية دينية تعليمية","mistakes",0],["mega3509","أخطاء شائعة في فلسفة","mistakes",0],["mega3510","أخطاء شائعة في علم نفس","mistakes",0],["mega3511","أخطاء شائعة في علم اجتماع","mistakes",0],["mega3512","أخطاء شائعة في تاريخ مصر","mistakes",0],["mega3513","أخطاء شائعة في تاريخ إسلامي تعليمي","mistakes",0],["mega3514","أخطاء شائعة في حضارة فرعونية","mistakes",0],["mega3515","أخطاء شائعة في آثار مصرية","mistakes",0],["mega3516","أخطاء شائعة في مذاكرة فعالة","mistakes",0],["mega3517","أخطاء شائعة في مراجعة امتحانات","mistakes",0],["mega3518","أخطاء شائعة في حل مسائل وتمارين","mistakes",0],["mega3519","أخطاء شائعة في كتابة مقال مدرسي","mistakes",0],["mega3520","أخطاء شائعة في بحث مدرسي","mistakes",0],["mega3521","أخطاء شائعة في عرض تقديمي مدرسي","mistakes",0],["mega3522","أخطاء شائعة في تعلم ذاتي","mistakes",0],["mega3523","أخطاء شائعة في تعليم إلكتروني","mistakes",0],["mega3524","أخطاء شائعة في تنظيم دروس خصوصية","mistakes",0],["mega3525","أخطاء شائعة في إدارة الواجبات","mistakes",0],["mega3526","أخطاء شائعة في تركيز وانتباه","mistakes",0],["mega3527","أخطاء شائعة في خرائط ذهنية","mistakes",0],["mega3528","أخطاء شائعة في تلخيص الدروس","mistakes",0],["mega3529","أخطاء شائعة في بطاقات تعليمية","mistakes",0],["mega3530","أخطاء شائعة في اختبارات ذاتية","mistakes",0],["mega3531","أخطاء شائعة في كتابة يوميات","mistakes",0],["mega3532","أخطاء شائعة في تدوين ملاحظات","mistakes",0],["mega3533","أخطاء شائعة في برمجة أطفال","mistakes",0],["mega3534","أخطاء شائعة في مسابقات علمية","mistakes",0],["mega3535","أخطاء شائعة في منح دراسية","mistakes",0],["mega3536","أخطاء شائعة في جامعات وتوجيه","mistakes",0],["mega3537","أخطاء شائعة في تخصصات جامعية","mistakes",0],["mega3538","أخطاء شائعة في دراسة الطب","mistakes",0],["mega3539","أخطاء شائعة في دراسة الهندسة","mistakes",0],["mega3540","أخطاء شائعة في دراسة القانون","mistakes",3],["mega3541","أخطاء شائعة في دراسة التجارة","mistakes",2],["mega3542","أخطاء شائعة في دراسة الآداب","mistakes",0],["mega3543","أخطاء شائعة في التفاضل والتكامل المدرسي","mistakes",0],["mega3544","أخطاء شائعة في إحصاء مدرسي","mistakes",0],["mega3545","أخطاء شائعة في الهندسة المدرسية","mistakes",0],["mega3546","أخطاء شائعة في الدراجات الكهربائية","mistakes",0],["mega3547","أنواع السكوتر الكهربائي","types",0],["mega3548","أنواع مترو الأنفاق","types",0],["mega3549","أنواع الأتوبيسات","types",0],["mega3550","أنواع الترام","types",0],["mega3551","أنواع السفن","types",0],["mega3552","أنواع الغواصات","types",0],["mega3553","أنواع الطائرات الشراعية","types",0],["mega3554","أنواع المنطاد","types",0],["mega3555","أنواع الصواريخ","types",0],["mega3556","أنواع المركبات الفضائية","types",0],["mega3557","أنواع الشاحنات","types",0],["mega3558","أنواع الجرارات الزراعية","types",0],["mega3559","أنواع الرافعات","types",0],["mega3560","أنواع الحفارات","types",0],["mega3561","أنواع السيارات الهجينة","types",0],["mega3562","أنواع إطارات السيارات","types",0],["mega3563","أنواع محركات السيارات","types",0],["mega3564","أنواع محطات الوقود","types",0],["mega3565","أنواع الطرق السريعة","types",0],["mega3566","أنواع الجسور","types",0],["mega3567","أنواع الأنفاق","types",0],["mega3568","أنواع الموانئ","types",0],["mega3569","أنواع المطارات","types",0],["mega3570","أنواع المدن","types",0],["mega3571","أنواع القرى","types",0],["mega3572","أنواع الأسواق","types",0],["mega3573","أنواع المولات","types",0],["mega3574","أنواع المكتبات","types",0],["mega3575","أنواع أماكن المدارس","types",0],["mega3576","أنواع أماكن المستشفيات","types",0],["mega3577","أنواع عمارة المساجد","types",0],["mega3578","أنواع عمارة الكنائس","types",0],["mega3579","أنواع القلاع","types",0],["mega3580","أنواع الأهرامات","types",0],["mega3581","أنواع المعابد الأثرية","types",0],["mega3582","أنواع حدائق الحيوان","types",0],["mega3583","أنواع الشلالات","types",0],["mega3584","أنواع الكهوف","types",0],["mega3585","أنواع الجزر","types",0],["mega3586","أنواع القطب الشمالي","types",0],["mega3587","أنواع القطب الجنوبي","types",0],["mega3588","أنواع جمع الطوابع","types",0],["mega3589","أنواع جمع العملات","types",2],["mega3590","أنواع طي الورق كهواية","types",0],["mega3591","أنواع ألغاز البازل","types",0],["mega3592","أنواع الألعاب اللوحية","types",0],["mega3593","أنواع النماذج المصغرة","types",0],["mega3594","أنواع جمع البطاقات البريدية","types",0],["mega3595","تاريخ الكريكيت","history",0],["mega3596","تاريخ الرغبي","history",0],["mega3597","تاريخ هوكي الجليد","history",0],["mega3598","تاريخ هوكي الميدان","history",0],["mega3599","تاريخ الجمباز","history",0],["mega3600","تاريخ المصارعة","history",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3601","تاريخ الجودو","history",0],["mega3602","تاريخ التايكوندو","history",0],["mega3603","تاريخ الغوص","history",0],["mega3604","تاريخ التجديف","history",0],["mega3605","تاريخ ألعاب القوى","history",0],["mega3606","تاريخ الترايثلون","history",0],["mega3607","تاريخ البيسبول","history",0],["mega3608","تاريخ كرة القدم الأمريكية","history",0],["mega3609","تاريخ اللاكروس","history",0],["mega3610","تاريخ الدومينو","history",0],["mega3611","تاريخ طاولة الزهر","history",0],["mega3612","تاريخ الكوتشينة","history",0],["mega3613","تاريخ الكلمات المتقاطعة","history",0],["mega3614","تاريخ مكعب روبيك","history",0],["mega3615","إصلاح تنظيف المنزل توعية","repair",0],["mega3616","إصلاح تنظيم وترتيب البيت توعية","repair",0],["mega3617","إصلاح الديكور الداخلي توعية","repair",0],["mega3618","إصلاح السباكة توعية","repair",0],["mega3619","إصلاح الكهرباء المنزلية توعية","repair",0],["mega3620","إصلاح النجارة توعية","repair",0],["mega3621","إصلاح الحدادة واللحام توعية","repair",0],["mega3622","إصلاح التكييف والتبريد توعية","repair",0],["mega3623","إصلاح الأجهزة المنزلية توعية","repair",0],["mega3624","إصلاح غسيل وكي الملابس توعية","repair",0],["mega3625","إصلاح التخزين والتعبئة توعية","repair",0],["mega3626","إصلاح نقل العفش توعية","repair",0],["mega3627","إصلاح أمن المنزل توعية","repair",0],["mega3628","إصلاح إضاءة المنزل توعية","repair",0],["mega3629","إصلاح الستائر والمفروشات توعية","repair",0],["mega3630","إصلاح السجاد توعية","repair",0],["mega3631","إصلاح تصميم المطابخ توعية","repair",0],["mega3632","إصلاح تجديد الحمامات توعية","repair",0],["mega3633","إصلاح البلكونة والنباتات الداخلية توعية","repair",0],["mega3634","إصلاح العزل الحراري والصوتي توعية","repair",0],["mega3635","إصلاح الحلويات توعية","repair",0],["mega3636","شراء المخبوزات والعجائن توعية","choice",0],["mega3637","شراء التوابل والبهارات توعية","choice",0],["mega3638","شراء حفظ الأغذية توعية","choice",0],["mega3639","شراء المطبخ الصحي توعية","choice",0],["mega3640","شراء وصفات الأطفال توعية","choice",0],["mega3641","شراء الشواء والمشويات توعية","choice",0],["mega3642","شراء الأسماك والمأكولات البحرية توعية","choice",0],["mega3643","شراء اللحوم توعية","choice",0],["mega3644","شراء الخضار والفاكهة توعية","choice",0],["mega3645","شراء الأجبان والألبان توعية","choice",0],["mega3646","شراء البيض توعية","choice",0],["mega3647","شراء الأرز والمكرونة توعية","choice",0],["mega3648","شراء الشوربات توعية","choice",0],["mega3649","شراء السلطات توعية","choice",0],["mega3650","شراء الصوصات توعية","choice",0],["mega3651","شراء البيتزا توعية","choice",0],["mega3652","شراء البرجر والساندويتشات توعية","choice",0],["mega3653","شراء الآيس كريم توعية","choice",0],["mega3654","شراء الشوكولاتة توعية","choice",0],["mega3655","خرافات الأسنان","mistakes",1],["mega3656","خرافات العيون","mistakes",1],["mega3657","خرافات النوم","mistakes",1],["mega3658","خرافات التغذية","mistakes",1],["mega3659","خرافات الفيتامينات والمعادن","mistakes",1],["mega3660","خرافات ضغط الدم","mistakes",1],["mega3661","خرافات السكري","mistakes",1],["mega3662","خرافات الصحة النفسية","mistakes",1],["mega3663","خرافات الحمل والرضاعة","mistakes",1],["mega3664","خرافات كبار السن","mistakes",1],["mega3665","خرافات اللقاحات","mistakes",1],["mega3666","خرافات الحساسية","mistakes",1],["mega3667","خرافات آلام الظهر","mistakes",1],["mega3668","خرافات الصداع","mistakes",1],["mega3669","خرافات الهضم والمعدة","mistakes",1],["mega3670","خرافات صحة القلب","mistakes",1],["mega3671","خرافات التنفس والربو","mistakes",1],["mega3672","خرافات العظام والمفاصل","mistakes",1],["mega3673","خرافات الإقلاع عن التدخين","mistakes",1],["mega3674","خرافات شرب الماء والترطيب","mistakes",1],["mega3675","خطة تعلم الفيزياء","plan",0],["mega3676","خطة تعلم الكيمياء","plan",0],["mega3677","خطة تعلم الترجمة","plan",0],["mega3678","خطة تعلم الصحافة والإعلام","plan",0],["mega3679","خطة تعلم التسويق","plan",0],["mega3680","خطة تعلم المبيعات","plan",2],["mega3681","خطة تعلم المحاسبة","plan",2],["mega3682","خطة تعلم إدارة المشاريع","plan",0],["mega3683","خطة تعلم الموارد البشرية","plan",0],["mega3684","خطة تعلم خدمة العملاء","plan",0],["mega3685","خطة تعلم اللوجستيات والشحن","plan",0],["mega3686","خطة تعلم التأمين","plan",2],["mega3687","خطة تعلم البنوك","plan",2],["mega3688","خطة تعلم الاستثمار","plan",2],["mega3689","خطة تعلم التجارة الإلكترونية","plan",2],["mega3690","خطة تعلم الإعلانات","plan",0],["mega3691","خطة تعلم الهوية البصرية والبراندنج","plan",0],["mega3692","خطة تعلم التسعير","plan",2],["mega3693","خطة تعلم المخزون والمستودعات","plan",2],["mega3694","خطة تعلم العمل الحر فريلانس","plan",0],["mega3695","حماية الذكاء الاصطناعي","protection",0],["mega3696","حماية الروبوتات","protection",0],["mega3697","حماية الشبكات والإنترنت","protection",0],["mega3698","حماية الأمن السيبراني","protection",0],["mega3699","حماية تحليل البيانات","protection",0],["mega3700","حماية مونتاج الفيديو","protection",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3701","حماية هندسة الصوت","protection",0],["mega3702","حماية الطباعة ثلاثية الأبعاد","protection",0],["mega3703","حماية الطاقة الشمسية","protection",0],["mega3704","حماية الموتوسيكلات","protection",0],["mega3705","حماية الطيران والطائرات","protection",0],["mega3706","حماية الأقمار الصناعية","protection",0],["mega3707","حماية تطبيقات الموبايل","protection",0],["mega3708","حماية ألعاب الفيديو","protection",0],["mega3709","حماية الواقع الافتراضي","protection",0],["mega3710","حماية البلوك تشين","protection",0],["mega3711","حماية الحوسبة السحابية","protection",0],["mega3712","حماية إنترنت الأشياء","protection",0],["mega3713","حماية البطاريات والشحن","protection",0],["mega3714","حماية القطط","protection",0],["mega3715","تدريب الكلاب","training",0],["mega3716","تدريب الأشجار والغابات","training",0],["mega3717","تدريب الورد والزهور","training",0],["mega3718","تدريب البحار والمحيطات","training",0],["mega3719","تدريب الجبال","training",0],["mega3720","تدريب الصحراء","training",0],["mega3721","تدريب الأنهار والبحيرات","training",0],["mega3722","تدريب البراكين والزلازل","training",0],["mega3723","تدريب إعادة التدوير","training",0],["mega3724","تدريب حماية الحياة البرية","training",0],["mega3725","تدريب الحشرات","training",0],["mega3726","تدريب الثعابين والزواحف","training",0],["mega3727","تدريب الطيور البرية","training",0],["mega3728","تدريب الحيتان والدلافين","training",0],["mega3729","تدريب الجمال","training",0],["mega3730","تدريب الأغنام والماعز","training",0],["mega3731","تدريب الأبقار والجاموس","training",0],["mega3732","تدريب الأرانب","training",0],["mega3733","تدريب الحمام","training",0],["mega3734","تدريب الغناء والطرب","training",0],["mega3735","تدريب العود","training",0],["mega3736","تدريب البيانو","training",0],["mega3737","تدريب الكمان","training",0],["mega3738","تدريب الجيتار","training",0],["mega3739","تدريب الطبول والإيقاع","training",0],["mega3740","تدريب الرقص","training",0],["mega3741","تدريب التطريز","training",0],["mega3742","تدريب الكروشيه والتريكو","training",0],["mega3743","تدريب الفخار والخزف","training",0],["mega3744","تدريب الزجاج الملون","training",0],["mega3745","تاريخ المجوهرات والإكسسوارات","history",0],["mega3746","تاريخ الأزياء والموضة","history",0],["mega3747","تاريخ المكياج","history",0],["mega3748","تاريخ النحت","history",0],["mega3749","تاريخ الألوان المائية","history",0],["mega3750","تاريخ الزخرفة الإسلامية","history",0],["mega3751","تاريخ العمارة","history",0],["mega3752","تاريخ المتاحف","history",0],["mega3753","تاريخ الفولكلور والتراث","history",0],["mega3754","تاريخ الأمثال الشعبية","history",0],["mega3755","تاريخ الحكم والأقوال","history",0],["mega3756","تاريخ الدول والعواصم","history",0],["mega3757","تاريخ عملات العالم","history",2],["mega3758","تاريخ أعلام الدول","history",0],["mega3759","تاريخ الاختراعات والمخترعون","history",0],["mega3760","تاريخ العلماء والمفكرون","history",0],["mega3761","تاريخ المعلومات العامة","history",0],["mega3762","تاريخ الفنادق والضيافة","history",0],["mega3763","تاريخ الخرائط والملاحة","history",0],["mega3764","تاريخ الحدائق والمتنزهات","history",0],["mega3765","تاريخ الشواطئ","history",0],["mega3766","تاريخ الرحلات البرية","history",0],["mega3767","تاريخ الزواج والخطوبة","history",0],["mega3768","تاريخ الهدايا","history",0],["mega3769","تاريخ الآداب والإتيكيت","history",0],["mega3770","تاريخ التواصل والعلاقات","history",0],["mega3771","تاريخ الصداقة","history",0],["mega3772","تاريخ الجيران والمجتمع","history",0],["mega3773","تاريخ التطوع والعمل الخيري","history",0],["mega3774","تاريخ لغة الجسد","history",0],["mega3775","تاريخ حروف وأصوات الأطفال","history",0],["mega3776","تاريخ أرقام وحساب الأطفال","history",0],["mega3777","تاريخ قصص الأطفال","history",0],["mega3778","تاريخ الألعاب التعليمية","history",0],["mega3779","تاريخ علوم الأطفال","history",0],["mega3780","تاريخ التقويم والمواعيد","history",0],["mega3781","تاريخ القياسات وتحويلات الوحدات","history",0],["mega3782","تاريخ الألوان وخلطها","history",0],["mega3783","تاريخ الرموز والإيموجي","history",0],["mega3784","تاريخ اختصارات لوحة المفاتيح","history",0],["mega3785","تاريخ الذاكرة والتذكر","history",0],["mega3786","تاريخ إدارة الوقت","history",0],["mega3787","تاريخ العادات اليومية","history",0],["mega3788","تاريخ القراءة السريعة","history",0],["mega3789","تاريخ الخطابة والإلقاء","history",0],["mega3790","تاريخ التفاوض","history",0],["mega3791","تاريخ حل المشكلات","history",0],["mega3792","تاريخ التفكير النقدي","history",0],["mega3793","تاريخ اليويو","history",0],["mega3794","تاريخ الكاراتيه","history",0],["mega3795","تاريخ الكونغ فو","history",0],["mega3796","تاريخ الأيكيدو","history",0],["mega3797","تاريخ المبارزة","history",0],["mega3798","تاريخ الرماية الرياضية","history",0],["mega3799","تاريخ القفز بالمظلات","history",0],["mega3800","تاريخ ركوب الأمواج","history",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3801","تاريخ التزلج على الماء","history",0],["mega3802","تاريخ الكرة الطائرة الشاطئية","history",0],["mega3803","تاريخ سباق السيارات","history",0],["mega3804","تاريخ رالي السيارات","history",0],["mega3805","تاريخ الكارتينج","history",0],["mega3806","تاريخ الملاكمة التايلاندية","history",0],["mega3807","تاريخ التزلج اللوحي الثلجي","history",0],["mega3808","تاريخ تزلج المنحدرات","history",0],["mega3809","تاريخ التزلج الفني","history",0],["mega3810","تاريخ الكيرلنج","history",0],["mega3811","تاريخ ألعاب الموبا","history",0],["mega3812","تاريخ البياثلون","history",0],["mega3813","تاريخ كرة الماء","history",0],["mega3814","تاريخ الكايت سيرف","history",0],["mega3815","تاريخ الألواح الشراعية","history",0],["mega3816","تاريخ الكاياك","history",0],["mega3817","تاريخ الرافتينج النهري","history",0],["mega3818","تاريخ الطيران الشراعي","history",0],["mega3819","تاريخ القفز بالحبل المطاطي","history",0],["mega3820","تاريخ الباركور","history",0],["mega3821","تاريخ السكيت بورد","history",0],["mega3822","تاريخ الدراجات الجبلية","history",0],["mega3823","تاريخ الملاحة الرياضية","history",0],["mega3824","تاريخ الخماسي الحديث","history",0],["mega3825","تاريخ الكابادي","history",0],["mega3826","تاريخ كرة الصالات","history",0],["mega3827","تاريخ لعبة الغو","history",0],["mega3828","تاريخ الماهجونغ","history",0],["mega3829","تاريخ السكرابل","history",0],["mega3830","تاريخ الضامة","history",0],["mega3831","تاريخ المنقلة","history",0],["mega3832","مستقبل الكاروم","future",0],["mega3833","مستقبل البيكلبول","future",0],["mega3834","مستقبل النتبول","future",0],["mega3835","مستقبل كرة المراوغة","future",0],["mega3836","مستقبل الألتميت فريسبي","future",0],["mega3837","مستقبل لعبة البريدج","future",0],["mega3838","مستقبل التيك بول","future",0],["mega3839","مستقبل مصارعة السومو","future",0],["mega3840","مستقبل الكابويرا","future",0],["mega3841","مستقبل الكيك بوكسينج","future",0],["mega3842","مستقبل الجيو جيتسو البرازيلي","future",0],["mega3843","مستقبل سباق الدرون","future",0],["mega3844","مستقبل المهندس المدني","future",0],["mega3845","مستقبل المحامي","future",3],["mega3846","مستقبل القاضي","future",3],["mega3847","مستقبل الصيدلي","future",0],["mega3848","مستقبل الممرض","future",0],["mega3849","مستقبل الطبيب البيطري","future",0],["mega3850","مستقبل المعلم","future",0],["mega3851","مستقبل الأستاذ الجامعي","future",0],["mega3852","مستقبل المخرج","future",0],["mega3853","مستقبل الممثل","future",0],["mega3854","مستقبل كاتب السيناريو","future",0],["mega3855","مستقبل ميكانيكي السيارات","future",0],["mega3856","مستقبل الخياط","future",0],["mega3857","مستقبل الحلاق","future",0],["mega3858","مستقبل الشيف","future",0],["mega3859","مستقبل النادل","future",0],["mega3860","مستقبل سائق التاكسي","future",0],["mega3861","مستقبل الطيار","future",0],["mega3862","مستقبل مضيف الطيران","future",0],["mega3863","مستقبل البحار","future",0],["mega3864","مستقبل المزارع","future",0],["mega3865","مستقبل صياد السمك","future",0],["mega3866","مستقبل أمين المكتبة","future",0],["mega3867","مستقبل الأرشيفي","future",0],["mega3868","مستقبل المرشد السياحي","future",0],["mega3869","مستقبل المدرب الرياضي","future",0],["mega3870","مستقبل الحكم الرياضي","future",0],["mega3871","مستقبل الشرطي","future",3],["mega3872","مستقبل رجل الإطفاء","future",0],["mega3873","مستقبل المسعف","future",0],["mega3874","مستقبل مهندس البرمجيات","future",0],["mega3875","مستقبل مصمم الجرافيك","future",0],["mega3876","مستقبل مدير المنتج","future",0],["mega3877","مستقبل رائد الأعمال","future",0],["mega3878","مستقبل الصائغ","future",0],["mega3879","مستقبل الإسكافي","future",0],["mega3880","حماية المنجد","protection",0],["mega3881","حماية دهان المباني","protection",0],["mega3882","حماية عامل البناء","protection",0],["mega3883","حماية مهندس الطرق","protection",0],["mega3884","حماية مهندس الكهرباء","protection",0],["mega3885","حماية مهندس الميكانيكا","protection",0],["mega3886","حماية الجيولوجي","protection",0],["mega3887","حماية عالم الآثار","protection",0],["mega3888","حماية المؤرخ","protection",0],["mega3889","حماية الفيلسوف","protection",0],["mega3890","حماية حرفي الزجاج","protection",0],["mega3891","حماية فني الكهرباء الصناعية","protection",0],["mega3892","حماية المساح","protection",0],["mega3893","حماية الجزار","protection",0],["mega3894","حماية الأسود","protection",0],["mega3895","حماية النمور","protection",0],["mega3896","حماية الفهود","protection",0],["mega3897","حماية الأفيال","protection",0],["mega3898","حماية الزرافات","protection",0],["mega3899","حماية الحمير الوحشية","protection",0],["mega3900","حماية أفراس النهر","protection",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega3901","حماية وحيد القرن","protection",0],["mega3902","حماية الغوريلا","protection",0],["mega3903","حماية الشمبانزي","protection",0],["mega3904","حماية الكنغر","protection",0],["mega3905","حماية الكوالا","protection",0],["mega3906","حماية الباندا العملاقة","protection",0],["mega3907","حماية الدببة القطبية","protection",0],["mega3908","حماية الذئاب","protection",0],["mega3909","حماية الثعالب","protection",0],["mega3910","حماية السناجب","protection",0],["mega3911","حماية القنافذ","protection",0],["mega3912","حماية الخفافيش","protection",0],["mega3913","حماية البوم","protection",0],["mega3914","حماية النسور والعقبان","protection",0],["mega3915","حماية الصقور","protection",0],["mega3916","حماية البطاريق","protection",0],["mega3917","حماية النعام","protection",0],["mega3918","حماية الطواويس","protection",0],["mega3919","حماية الببغاوات","protection",0],["mega3920","حماية البط","protection",0],["mega3921","حماية الإوز","protection",0],["mega3922","حماية الديك الرومي","protection",0],["mega3923","حماية الحمير","protection",0],["mega3924","حماية البغال","protection",0],["mega3925","حماية الغزلان","protection",0],["mega3926","حماية الوعول والماعز الجبلي","protection",0],["mega3927","حماية اللاما","protection",0],["mega3928","حماية الألبكة","protection",0],["mega3929","حماية الرنة","protection",0],["mega3930","حماية الموس","protection",0],["mega3931","حماية القنادس","protection",0],["mega3932","حماية ثعالب الماء","protection",0],["mega3933","حماية السلاحف البحرية","protection",0],["mega3934","حماية التماسيح","protection",0],["mega3935","حماية الضفادع","protection",0],["mega3936","حماية الأخطبوط","protection",0],["mega3937","حماية الحبار","protection",0],["mega3938","حماية قناديل البحر","protection",0],["mega3939","حماية نجوم البحر","protection",0],["mega3940","حماية أحصنة البحر","protection",0],["mega3941","حماية القروش","protection",0],["mega3942","حماية الدلافين","protection",0],["mega3943","حماية القرود","protection",0],["mega3944","حماية القمح","protection",0],["mega3945","شراء الذرة توعية","choice",0],["mega3946","شراء القطن توعية","choice",0],["mega3947","شراء قصب السكر توعية","choice",0],["mega3948","شراء بنجر السكر توعية","choice",0],["mega3949","شراء البطاطس توعية","choice",0],["mega3950","شراء الطماطم توعية","choice",0],["mega3951","شراء الخيار توعية","choice",0],["mega3952","شراء الباذنجان توعية","choice",0],["mega3953","شراء الفلفل توعية","choice",0],["mega3954","شراء البصل توعية","choice",0],["mega3955","شراء الثوم توعية","choice",0],["mega3956","شراء الجزر توعية","choice",0],["mega3957","شراء الخس توعية","choice",0],["mega3958","شراء السبانخ توعية","choice",0],["mega3959","شراء البروكلي توعية","choice",0],["mega3960","شراء القرنبيط توعية","choice",0],["mega3961","شراء الكوسة توعية","choice",0],["mega3962","شراء البامية توعية","choice",0],["mega3963","شراء الملوخية توعية","choice",0],["mega3964","شراء العدس توعية","choice",0],["mega3965","شراء الحمص توعية","choice",0],["mega3966","شراء الفول توعية","choice",0],["mega3967","شراء الفاصوليا توعية","choice",0],["mega3968","شراء البازلاء توعية","choice",0],["mega3969","شراء التفاح توعية","choice",0],["mega3970","شراء الموز توعية","choice",0],["mega3971","شراء البرتقال توعية","choice",0],["mega3972","شراء الليمون توعية","choice",0],["mega3973","شراء العنب توعية","choice",0],["mega3974","شراء المانجو توعية","choice",0],["mega3975","شراء الفراولة توعية","choice",0],["mega3976","شراء البطيخ توعية","choice",0],["mega3977","شراء الشمام توعية","choice",0],["mega3978","شراء الخوخ توعية","choice",0],["mega3979","شراء المشمش توعية","choice",0],["mega3980","شراء التين توعية","choice",0],["mega3981","مطبخ الرمان","cuisine",0],["mega3982","مطبخ الزيتون","cuisine",0],["mega3983","مطبخ نخيل التمر","cuisine",0],["mega3984","مطبخ جوز الهند","cuisine",0],["mega3985","مطبخ الأناناس","cuisine",0],["mega3986","مطبخ الكيوي","cuisine",0],["mega3987","مطبخ الأفوكادو","cuisine",0],["mega3988","مطبخ المطبخ المصري","cuisine",0],["mega3989","مطبخ المطبخ الشامي","cuisine",0],["mega3990","مطبخ المطبخ المغربي","cuisine",0],["mega3991","مطبخ المطبخ الإيطالي","cuisine",0],["mega3992","مطبخ المطبخ الياباني","cuisine",0],["mega3993","مطبخ المطبخ الهندي","cuisine",0],["mega3994","مطبخ مصر","cuisine",0],["mega3995","مطبخ السعودية","cuisine",0],["mega3996","مطبخ الإمارات","cuisine",0],["mega3997","مطبخ قطر","cuisine",0],["mega3998","مطبخ الكويت","cuisine",0],["mega3999","مطبخ عُمان","cuisine",0],["mega4000","مطبخ الأردن","cuisine",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4001","مطبخ لبنان","cuisine",0],["mega4002","مطبخ سوريا","cuisine",0],["mega4003","مطبخ العراق","cuisine",0],["mega4004","مطبخ اليمن","cuisine",0],["mega4005","مطبخ فلسطين","cuisine",0],["mega4006","مطبخ المغرب","cuisine",0],["mega4007","مطبخ الجزائر","cuisine",0],["mega4008","مطبخ تونس","cuisine",0],["mega4009","مطبخ ليبيا","cuisine",0],["mega4010","مطبخ السودان","cuisine",0],["mega4011","مطبخ تركيا","cuisine",0],["mega4012","مطبخ إيران","cuisine",0],["mega4013","مطبخ باكستان","cuisine",0],["mega4014","مطبخ الهند","cuisine",0],["mega4015","مطبخ الصين","cuisine",0],["mega4016","مطبخ اليابان","cuisine",0],["mega4017","مطبخ كوريا الجنوبية","cuisine",0],["mega4018","مطبخ إندونيسيا","cuisine",0],["mega4019","مطبخ ماليزيا","cuisine",0],["mega4020","مطبخ تايلاند","cuisine",0],["mega4021","مطبخ فيتنام","cuisine",0],["mega4022","مطبخ الفلبين","cuisine",0],["mega4023","مطبخ أستراليا","cuisine",0],["mega4024","مطبخ نيوزيلندا","cuisine",0],["mega4025","مطبخ الولايات المتحدة","cuisine",0],["mega4026","مطبخ كندا","cuisine",0],["mega4027","مطبخ المكسيك","cuisine",0],["mega4028","مطبخ البرازيل","cuisine",0],["mega4029","مطبخ الأرجنتين","cuisine",0],["mega4030","مطبخ تشيلي","cuisine",0],["mega4031","كتابة بيرو","grammar",0],["mega4032","كتابة بريطانيا","grammar",0],["mega4033","كتابة فرنسا","grammar",0],["mega4034","كتابة ألمانيا","grammar",0],["mega4035","كتابة إيطاليا","grammar",0],["mega4036","كتابة إسبانيا","grammar",0],["mega4037","كتابة البرتغال","grammar",0],["mega4038","كتابة هولندا","grammar",0],["mega4039","كتابة السويد","grammar",0],["mega4040","كتابة النرويج","grammar",0],["mega4041","كتابة اليونان","grammar",0],["mega4042","كتابة روسيا","grammar",0],["mega4043","كتابة جنوب أفريقيا","grammar",0],["mega4044","كتابة اللغة الإنجليزية","grammar",0],["mega4045","كتابة اللغة الفرنسية","grammar",0],["mega4046","كتابة اللغة الألمانية","grammar",0],["mega4047","كتابة اللغة الإسبانية","grammar",0],["mega4048","كتابة اللغة الإيطالية","grammar",0],["mega4049","كتابة اللغة البرتغالية","grammar",0],["mega4050","كتابة اللغة الروسية","grammar",0],["mega4051","كتابة اللغة الصينية الماندرين","grammar",0],["mega4052","كتابة اللغة اليابانية","grammar",0],["mega4053","كتابة اللغة الكورية","grammar",0],["mega4054","كتابة اللغة الهندية","grammar",0],["mega4055","كتابة اللغة الأوردية","grammar",0],["mega4056","كتابة اللغة الفارسية","grammar",0],["mega4057","كتابة اللغة التركية","grammar",0],["mega4058","كتابة العبرية","grammar",0],["mega4059","كتابة اللغة اليونانية","grammar",0],["mega4060","كتابة اللغة اللاتينية","grammar",0],["mega4061","كتابة اللغة السواحيلية","grammar",0],["mega4062","كتابة اللغة الأمازيغية","grammar",0],["mega4063","كتابة اللغة الكردية","grammar",0],["mega4064","كتابة اللهجة المصرية","grammar",0],["mega4065","كتابة اللهجة الشامية","grammar",0],["mega4066","كتابة اللهجة الخليجية","grammar",0],["mega4067","كتابة اللهجة المغربية","grammar",0],["mega4068","كتابة العربية الفصحى","grammar",0],["mega4069","كتابة النحو العربي","grammar",0],["mega4070","كتابة الصرف العربي","grammar",0],["mega4071","كتابة البلاغة العربية","grammar",0],["mega4072","كتابة عروض الشعر","grammar",0],["mega4073","كتابة الإملاء العربي","grammar",0],["mega4074","كتابة علامات الترقيم","grammar",0],["mega4075","كتابة الأبجدية العربية","grammar",0],["mega4076","كتابة الحروف الصينية هانزي","grammar",0],["mega4077","كتابة الكانجي الياباني","grammar",0],["mega4078","كتابة الهيراغانا","grammar",0],["mega4079","كتابة الكاتاكانا","grammar",0],["mega4080","كتابة الهانغول الكوري","grammar",0],["mega4081","كتابة الأبجدية السيريلية","grammar",0],["mega4082","كتابة لغة الإشارة","grammar",0],["mega4083","كتابة طريقة برايل","grammar",0],["mega4084","كتابة شفرة مورس","grammar",0],["mega4085","كتابة علم الصوتيات","grammar",0],["mega4086","كتابة علم الدلالات","grammar",0],["mega4087","كتابة علم المعاجم","grammar",0],["mega4088","كتابة أصول الكلمات والاشتقاق","grammar",0],["mega4089","كتابة ثنائية اللغة واكتسابها","grammar",0],["mega4090","كتابة محادثة السفر","grammar",0],["mega4091","كتابة المصطلحات الطبية بالإنجليزية","grammar",0],["mega4092","كتابة المصطلحات القانونية","grammar",3],["mega4093","كتابة الكتابة الإبداعية","grammar",0],["mega4094","كتابة رياضيات الجبر","grammar",0],["mega4095","خطة تعلم الهندسة الرياضية","plan",0],["mega4096","خطة تعلم حساب المثلثات","plan",0],["mega4097","خطة تعلم الإحصاء","plan",0],["mega4098","خطة تعلم الاحتمالات","plan",0],["mega4099","خطة تعلم المنطق الرياضي","plan",0],["mega4100","خطة تعلم نظرية الأعداد","plan",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4101","خطة تعلم التفاضل والتكامل","plan",0],["mega4102","خطة تعلم الفيزياء الحرارية","plan",0],["mega4103","خطة تعلم البصريات","plan",0],["mega4104","خطة تعلم الصوتيات الفيزيائية","plan",0],["mega4105","خطة تعلم الكهرومغناطيسية","plan",0],["mega4106","خطة تعلم النسبية","plan",0],["mega4107","خطة تعلم فيزياء الكم","plan",0],["mega4108","خطة تعلم الذرة","plan",0],["mega4109","خطة تعلم الجزيئات","plan",0],["mega4110","خطة تعلم الكيمياء العضوية","plan",0],["mega4111","خطة تعلم الكيمياء التحليلية","plan",0],["mega4112","خطة تعلم الجدول الدوري","plan",0],["mega4113","خطة تعلم الأحماض والقواعد","plan",0],["mega4114","خطة تعلم الكيمياء الحيوية","plan",0],["mega4115","خطة تعلم الخلية","plan",0],["mega4116","خطة تعلم الوراثة","plan",0],["mega4117","خطة تعلم التطور توعية علمية","plan",0],["mega4118","خطة تعلم التشريح","plan",0],["mega4119","خطة تعلم الفسيولوجيا","plan",0],["mega4120","خطة تعلم الميكروبيولوجي","plan",0],["mega4121","خطة تعلم الفيروسات","plan",0],["mega4122","خطة تعلم المناعة","plan",1],["mega4123","خطة تعلم علم النبات","plan",0],["mega4124","خطة تعلم الجيولوجيا","plan",0],["mega4125","خطة تعلم المعادن","plan",0],["mega4126","خطة تعلم الصخور","plan",0],["mega4127","خطة تعلم علم التربة","plan",0],["mega4128","خطة تعلم المناخ","plan",0],["mega4129","خطة تعلم الكواكب","plan",0],["mega4130","خطة تعلم النجوم","plan",0],["mega4131","خطة تعلم المجرات","plan",0],["mega4132","خطة تعلم الثقوب السوداء","plan",0],["mega4133","خطة تعلم القمر","plan",0],["mega4134","خطة تعلم الشمس","plan",0],["mega4135","خطة تعلم الكسوف والخسوف","plan",0],["mega4136","خطة تعلم الجاذبية","plan",0],["mega4137","خطة تعلم الطاقة","plan",0],["mega4138","خطة تعلم الحركة والقوى","plan",0],["mega4139","خطة تعلم علم الكهرباء","plan",0],["mega4140","خطة تعلم المغناطيس","plan",0],["mega4141","خطة تعلم الضوء","plan",0],["mega4142","خطة تعلم علم الصوت","plan",0],["mega4143","خطة تعلم الحرارة","plan",0],["mega4144","خطة تعلم الهواتف الذكية","plan",0],["mega4145","خطة تعلم الحواسيب المحمولة","plan",0],["mega4146","خطة تعلم الأجهزة اللوحية","plan",0],["mega4147","خطة تعلم الساعات الذكية","plan",0],["mega4148","خطة تعلم السماعات","plan",0],["mega4149","خطة تعلم الكاميرات الرقمية","plan",0],["mega4150","خطة تعلم الطابعات","plan",0],["mega4151","خطة تعلم الماسحات الضوئية","plan",0],["mega4152","خطة تعلم الشاشات","plan",0],["mega4153","خطة تعلم فأرة الحاسوب","plan",0],["mega4154","خطة تعلم وحدات التخزين المحمولة","plan",0],["mega4155","خطة تعلم الأقراص الصلبة وSSD","plan",0],["mega4156","خطة تعلم ذاكرة رام","plan",0],["mega4157","خطة تعلم المعالجات","plan",0],["mega4158","خطة تعلم كروت الشاشة","plan",0],["mega4159","خطة تعلم اللوحات الأم","plan",0],["mega4160","خطة تعلم أنظمة التشغيل","plan",0],["mega4161","خطة تعلم ويندوز","plan",0],["mega4162","خطة تعلم لينكس","plan",0],["mega4163","خطة تعلم أندرويد","plan",0],["mega4164","خطة تعلم نظام آيفون iOS","plan",0],["mega4165","خطة تعلم المتصفحات","plan",0],["mega4166","خطة تعلم البريد الإلكتروني","plan",0],["mega4167","خطة تعلم محركات البحث","plan",0],["mega4168","خطة تعلم الخرائط الرقمية","plan",0],["mega4169","خطة تعلم الدفع الإلكتروني","plan",0],["mega4170","خطة تعلم المحافظ الرقمية","plan",0],["mega4171","خطة تعلم كلمات المرور","plan",0],["mega4172","خطة تعلم النسخ الاحتياطي","plan",0],["mega4173","خطة تعلم اجتماعات الفيديو","plan",0],["mega4174","خطة تعلم البث المباشر","plan",0],["mega4175","خطة تعلم البودكاست التقني","plan",0],["mega4176","خطة تعلم تحرير الصور","plan",0],["mega4177","خطة تعلم النمذجة ثلاثية الأبعاد","plan",0],["mega4178","خطة تعلم الواقع المعزز","plan",0],["mega4179","خطة تعلم الطباعة الملونة","plan",0],["mega4180","خطة تعلم المدن الذكية","plan",0],["mega4181","خطة تعلم السيارات ذاتية القيادة","plan",0],["mega4182","خطة تعلم الروبوتات المنزلية","plan",0],["mega4183","خطة تعلم الذكاء الاصطناعي التوليدي","plan",0],["mega4184","خطة تعلم التعلم الآلي","plan",0],["mega4185","خطة تعلم معالجة اللغة الطبيعية","plan",0],["mega4186","خطة تعلم الرؤية الحاسوبية","plan",0],["mega4187","خطة تعلم البيانات الضخمة","plan",0],["mega4188","خطة تعلم الحوسبة الكمومية","plan",0],["mega4189","خطة تعلم التلفزيونات الذكية","plan",0],["mega4190","خطة تعلم مكبرات الصوت الذكية","plan",0],["mega4191","خطة تعلم الشواحن والكابلات","plan",0],["mega4192","خطة تعلم البرامج المكتبية","plan",0],["mega4193","خطة تعلم تحويل الملفات","plan",0],["mega4194","خطة تعلم الثلاجة","plan",0],["mega4195","إصلاح غسالة الملابس توعية","repair",0],["mega4196","إصلاح مجفف الملابس توعية","repair",0],["mega4197","إصلاح الفرن المنزلي توعية","repair",0],["mega4198","إصلاح الميكروويف توعية","repair",0],["mega4199","إصلاح خلاط المطبخ توعية","repair",0],["mega4200","إصلاح عصارة الفواكه توعية","repair",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4201","إصلاح المكنسة الكهربائية توعية","repair",0],["mega4202","إصلاح مكواة الملابس توعية","repair",0],["mega4203","إصلاح سخان المياه توعية","repair",0],["mega4204","إصلاح المروحة المنزلية توعية","repair",0],["mega4205","إصلاح المدفأة المنزلية توعية","repair",0],["mega4206","إصلاح المصباح المنزلي توعية","repair",0],["mega4207","إصلاح الأثاث الخشبي توعية","repair",0],["mega4208","إصلاح الكنب المنزلي توعية","repair",0],["mega4209","إصلاح الأسرة والمراتب توعية","repair",0],["mega4210","إصلاح خزائن الملابس توعية","repair",0],["mega4211","إصلاح الأبواب المنزلية توعية","repair",0],["mega4212","إصلاح النوافذ المنزلية توعية","repair",0],["mega4213","إصلاح أقفال الأبواب توعية","repair",0],["mega4214","إصلاح مفاتيح الأبواب توعية","repair",0],["mega4215","إصلاح المسامير والبراغي توعية","repair",0],["mega4216","إصلاح مفك البراغي توعية","repair",0],["mega4217","إصلاح المثقاب الكهربائي توعية","repair",0],["mega4218","إصلاح المنشار اليدوي توعية","repair",0],["mega4219","إصلاح المطرقة توعية","repair",0],["mega4220","إصلاح مفتاح الربط توعية","repair",0],["mega4221","إصلاح شريط القياس توعية","repair",0],["mega4222","إصلاح الميزان المنزلي توعية","repair",0],["mega4223","إصلاح ساعة الحائط توعية","repair",0],["mega4224","إصلاح المرآة المنزلية توعية","repair",0],["mega4225","إصلاح الزجاج المنزلي توعية","repair",0],["mega4226","إصلاح ورق الحائط توعية","repair",0],["mega4227","إصلاح الأرضيات المنزلية توعية","repair",0],["mega4228","إصلاح السيراميك المنزلي توعية","repair",0],["mega4229","إصلاح الرخام المنزلي توعية","repair",0],["mega4230","إصلاح أدوات المطبخ توعية","repair",0],["mega4231","إصلاح سكاكين المطبخ توعية","repair",0],["mega4232","إصلاح أواني الطبخ توعية","repair",0],["mega4233","إصلاح أطباق التقديم توعية","repair",0],["mega4234","إصلاح الأكواب المنزلية توعية","repair",0],["mega4235","إصلاح الحديقة المنزلية توعية","repair",0],["mega4236","إصلاح أدوات الحديقة توعية","repair",0],["mega4237","إصلاح الري المنزلي توعية","repair",0],["mega4238","إصلاح حمام السباحة المنزلي توعية","repair",0],["mega4239","إصلاح المصعد المنزلي توعية","repair",0],["mega4240","إصلاح السلالم المنزلية توعية","repair",0],["mega4241","إصلاح أسطح المنازل توعية","repair",0],["mega4242","إصلاح الغلاية الكهربائية توعية","repair",0],["mega4243","إصلاح محمصة الخبز توعية","repair",0],["mega4244","إصلاح القانون (آلة موسيقية) توعية","repair",3],["mega4245","تدريب الناي","training",0],["mega4246","تدريب التشيلو","training",0],["mega4247","تدريب الكونترباص","training",0],["mega4248","تدريب الهارب","training",0],["mega4249","تدريب الفلوت","training",0],["mega4250","تدريب الكلارينيت","training",0],["mega4251","تدريب الساكسفون","training",0],["mega4252","تدريب الترومبيت","training",0],["mega4253","تدريب الأكورديون","training",0],["mega4254","تدريب الأورغ","training",0],["mega4255","تدريب المزمار","training",0],["mega4256","تدريب الرق","training",0],["mega4257","تدريب الدف","training",0],["mega4258","تدريب الطبلة","training",0],["mega4259","تدريب المزهر","training",0],["mega4260","تدريب الرسم الزيتي","training",0],["mega4261","تدريب الرسم بالفحم","training",0],["mega4262","تدريب الرسم بالباستيل","training",0],["mega4263","تدريب الرسم الرقمي","training",0],["mega4264","تدريب رسم الأنمي","training",0],["mega4265","تدريب المانغا","training",0],["mega4266","تدريب الكاريكاتير","training",0],["mega4267","تدريب الخط الكوفي","training",0],["mega4268","تدريب الخط الديواني","training",0],["mega4269","تدريب الفسيفساء","training",0],["mega4270","تدريب الزخرفة الخشبية","training",0],["mega4271","تدريب نحت الخشب","training",0],["mega4272","تدريب الأوريغامي","training",0],["mega4273","تدريب قص الورق","training",0],["mega4274","تدريب صناعة الشموع","training",0],["mega4275","تدريب صناعة الصابون","training",0],["mega4276","تدريب الغزل والنسيج","training",0],["mega4277","تدريب صباغة الأقمشة","training",0],["mega4278","خرافات الطباعة على القماش","mistakes",1],["mega4279","خرافات المسرح","mistakes",1],["mega4280","خرافات التمثيل","mistakes",1],["mega4281","خرافات الإخراج المسرحي","mistakes",1],["mega4282","خرافات التصوير السينمائي","mistakes",1],["mega4283","خرافات كتابة القصص","mistakes",1],["mega4284","خرافات كتابة الرواية","mistakes",1],["mega4285","خرافات الشعر العامي","mistakes",1],["mega4286","خرافات الربابة","mistakes",1],["mega4287","خرافات البزق","mistakes",1],["mega4288","خرافات الأرغول","mistakes",1],["mega4289","خرافات الترومبون","mistakes",1],["mega4290","خرافات الباسون","mistakes",1],["mega4291","خرافات صناعة الجلود","mistakes",1],["mega4292","خرافات فن الكولاج","mistakes",1],["mega4293","خرافات فن العرائس","mistakes",1],["mega4294","خرافات الجلد","mistakes",1],["mega4295","خرافات الأظافر","mistakes",1],["mega4296","خرافات الأذن","mistakes",1],["mega4297","خرافات الأنف","mistakes",1],["mega4298","خرافات الحلق","mistakes",1],["mega4299","خرافات الرئة","mistakes",1],["mega4300","خرافات الكبد","mistakes",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4301","خرافات الكلى","mistakes",1],["mega4302","خرافات الأمعاء","mistakes",1],["mega4303","خرافات العضلات","mistakes",1],["mega4304","خرافات الأعصاب","mistakes",1],["mega4305","خرافات الدماغ","mistakes",1],["mega4306","خرافات التوتر","mistakes",1],["mega4307","خرافات القلق","mistakes",1],["mega4308","خرافات الاكتئاب","mistakes",1],["mega4309","خرافات الإدمان","mistakes",1],["mega4310","خرافات السمنة","mistakes",1],["mega4311","خرافات النحافة","mistakes",1],["mega4312","خرافات اللياقة القلبية","mistakes",1],["mega4313","خرافات تمارين الإطالة","mistakes",1],["mega4314","خرافات وضعية الجسم","mistakes",1],["mega4315","خرافات آلام الرقبة","mistakes",1],["mega4316","خرافات آلام الكتف","mistakes",1],["mega4317","خرافات آلام الركبة","mistakes",1],["mega4318","خرافات الإصابات الرياضية","mistakes",1],["mega4319","خرافات الحروق","mistakes",1],["mega4320","خرافات الجروح","mistakes",1],["mega4321","خرافات الكسور","mistakes",1],["mega4322","خرافات اللدغات","mistakes",1],["mega4323","خرافات التسمم الغذائي","mistakes",1],["mega4324","خرافات الحمى","mistakes",1],["mega4325","خرافات السعال","mistakes",1],["mega4326","خرافات الزكام","mistakes",1],["mega4327","خرافات الإنفلونزا","mistakes",1],["mega4328","خرافات كورونا","mistakes",1],["mega4329","خرافات ضغط العين","mistakes",1],["mega4330","خرافات السمع","mistakes",1],["mega4331","خرافات اللثة","mistakes",1],["mega4332","خرافات الفم","mistakes",1],["mega4333","خرافات الغدة الدرقية","mistakes",1],["mega4334","خرافات الهرمونات","mistakes",1],["mega4335","خرافات الدورة الشهرية","mistakes",1],["mega4336","خرافات نمو الأطفال","mistakes",1],["mega4337","خرافات المناعة","mistakes",1],["mega4338","خرافات الجهاز البولي والمثانة","mistakes",1],["mega4339","خرافات صحة القدم","mistakes",1],["mega4340","خرافات التوازن والدوخة","mistakes",1],["mega4341","خرافات الأنيميا","mistakes",1],["mega4342","خرافات الكوليسترول","mistakes",1],["mega4343","خرافات التنفس والاسترخاء","mistakes",1],["mega4344","خرافات القانون المدني","mistakes",1],["mega4345","خطة تعلم القانون الجنائي","plan",3],["mega4346","خطة تعلم قانون العمل","plan",3],["mega4347","خطة تعلم العقود","plan",3],["mega4348","خطة تعلم قانون الشركات","plan",3],["mega4349","خطة تعلم الضرائب","plan",2],["mega4350","خطة تعلم الجمارك","plan",3],["mega4351","خطة تعلم الملكية الفكرية","plan",0],["mega4352","خطة تعلم براءات الاختراع","plan",3],["mega4353","خطة تعلم حقوق النشر","plan",3],["mega4354","خطة تعلم التحكيم","plan",3],["mega4355","خطة تعلم الوساطة","plan",3],["mega4356","خطة تعلم المحاكم","plan",3],["mega4357","خطة تعلم الإدارة المالية","plan",0],["mega4358","خطة تعلم الميزانية الشخصية","plan",2],["mega4359","خطة تعلم الادخار","plan",2],["mega4360","خطة تعلم القروض","plan",2],["mega4361","خطة تعلم بطاقات الائتمان","plan",2],["mega4362","خطة تعلم الرهن العقاري","plan",2],["mega4363","خطة تعلم السندات","plan",2],["mega4364","خطة تعلم صناديق الاستثمار","plan",2],["mega4365","خطة تعلم ريادة الأعمال","plan",0],["mega4366","خطة تعلم خطة العمل","plan",0],["mega4367","خطة تعلم دراسة الجدوى","plan",0],["mega4368","خطة تعلم إدارة المخاطر","plan",0],["mega4369","خطة تعلم إدارة الجودة","plan",0],["mega4370","خطة تعلم الإنتاجية","plan",0],["mega4371","خطة تعلم المشتريات","plan",2],["mega4372","خطة تعلم العلاقات العامة","plan",0],["mega4373","خطة تعلم خدمة ما بعد البيع","plan",0],["mega4374","خطة تعلم تحليل السوق","plan",0],["mega4375","خطة تعلم تحليل المنافسين","plan",0],["mega4376","خطة تعلم المحتوى التسويقي","plan",0],["mega4377","خطة تعلم البريد التسويقي","plan",0],["mega4378","خطة تعلم إدارة الفرق","plan",0],["mega4379","خطة تعلم القيادة","plan",0],["mega4380","خطة تعلم اجتماعات العمل","plan",0],["mega4381","خطة تعلم السيرة الذاتية","plan",0],["mega4382","خطة تعلم العمل عن بعد","plan",0],["mega4383","خطة تعلم إدارة المكاتب","plan",0],["mega4384","خطة تعلم حماية المستهلك","plan",0],["mega4385","خطة تعلم الامتياز التجاري","plan",2],["mega4386","خطة تعلم إدارة الأزمات","plan",0],["mega4387","خطة تعلم إدارة التغيير","plan",0],["mega4388","خطة تعلم إدارة الأداء","plan",0],["mega4389","خطة تعلم التدريب والتطوير","plan",0],["mega4390","خطة تعلم السلامة المهنية","plan",0],["mega4391","خطة تعلم أخلاقيات العمل","plan",0],["mega4392","خطة تعلم حوكمة الشركات","plan",0],["mega4393","خطة تعلم التخطيط الاستراتيجي","plan",0],["mega4394","خطة تعلم رياضيات ابتدائي","plan",0],["mega4395","خطة مذاكرة رياضيات إعدادي","plan",0],["mega4396","خطة مذاكرة رياضيات ثانوي","plan",0],["mega4397","خطة مذاكرة علوم ابتدائي","plan",0],["mega4398","خطة مذاكرة علوم إعدادي","plan",0],["mega4399","خطة مذاكرة لغة عربية ابتدائي","plan",0],["mega4400","خطة مذاكرة لغة عربية إعدادي","plan",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4401","خطة مذاكرة لغة عربية ثانوي","plan",0],["mega4402","خطة مذاكرة إنجليزية مدرسية","plan",0],["mega4403","خطة مذاكرة قواعد إنجليزية","plan",0],["mega4404","خطة مذاكرة فرنسية مدرسية","plan",0],["mega4405","خطة مذاكرة دراسات اجتماعية","plan",0],["mega4406","خطة مذاكرة تربية دينية تعليمية","plan",0],["mega4407","خطة مذاكرة فلسفة","plan",0],["mega4408","خطة مذاكرة علم نفس","plan",0],["mega4409","خطة مذاكرة علم اجتماع","plan",0],["mega4410","خطة مذاكرة تاريخ مصر","plan",0],["mega4411","خطة مذاكرة تاريخ إسلامي تعليمي","plan",0],["mega4412","خطة مذاكرة حضارة فرعونية","plan",0],["mega4413","خطة مذاكرة آثار مصرية","plan",0],["mega4414","خطة مذاكرة مذاكرة فعالة","plan",0],["mega4415","خطة مذاكرة مراجعة امتحانات","plan",0],["mega4416","خطة مذاكرة حل مسائل وتمارين","plan",0],["mega4417","خطة مذاكرة كتابة مقال مدرسي","plan",0],["mega4418","خطة مذاكرة بحث مدرسي","plan",0],["mega4419","خطة مذاكرة عرض تقديمي مدرسي","plan",0],["mega4420","خطة مذاكرة تعلم ذاتي","plan",0],["mega4421","خطة مذاكرة تعليم إلكتروني","plan",0],["mega4422","خطة مذاكرة تنظيم دروس خصوصية","plan",0],["mega4423","خطة مذاكرة إدارة الواجبات","plan",0],["mega4424","خطة مذاكرة تركيز وانتباه","plan",0],["mega4425","خطة مذاكرة خرائط ذهنية","plan",0],["mega4426","خطة مذاكرة تلخيص الدروس","plan",0],["mega4427","خطة مذاكرة بطاقات تعليمية","plan",0],["mega4428","خطة مذاكرة اختبارات ذاتية","plan",0],["mega4429","خطة مذاكرة كتابة يوميات","plan",0],["mega4430","خطة مذاكرة تدوين ملاحظات","plan",0],["mega4431","خطة مذاكرة برمجة أطفال","plan",0],["mega4432","خطة مذاكرة مسابقات علمية","plan",0],["mega4433","خطة مذاكرة منح دراسية","plan",0],["mega4434","خطة مذاكرة جامعات وتوجيه","plan",0],["mega4435","خطة مذاكرة تخصصات جامعية","plan",0],["mega4436","خطة مذاكرة دراسة الطب","plan",0],["mega4437","خطة مذاكرة دراسة الهندسة","plan",0],["mega4438","خطة مذاكرة دراسة القانون","plan",3],["mega4439","خطة مذاكرة دراسة التجارة","plan",2],["mega4440","خطة مذاكرة دراسة الآداب","plan",0],["mega4441","خطة مذاكرة التفاضل والتكامل المدرسي","plan",0],["mega4442","خطة مذاكرة إحصاء مدرسي","plan",0],["mega4443","خطة مذاكرة الهندسة المدرسية","plan",0],["mega4444","خطة مذاكرة الدراجات الكهربائية","plan",0],["mega4445","اختيار السكوتر الكهربائي","choice",0],["mega4446","اختيار مترو الأنفاق","choice",0],["mega4447","اختيار الأتوبيسات","choice",0],["mega4448","اختيار الترام","choice",0],["mega4449","اختيار السفن","choice",0],["mega4450","اختيار الغواصات","choice",0],["mega4451","اختيار الطائرات الشراعية","choice",0],["mega4452","اختيار المنطاد","choice",0],["mega4453","اختيار الصواريخ","choice",0],["mega4454","اختيار المركبات الفضائية","choice",0],["mega4455","اختيار الشاحنات","choice",0],["mega4456","اختيار الجرارات الزراعية","choice",0],["mega4457","اختيار الرافعات","choice",0],["mega4458","اختيار الحفارات","choice",0],["mega4459","اختيار السيارات الهجينة","choice",0],["mega4460","اختيار إطارات السيارات","choice",0],["mega4461","اختيار محركات السيارات","choice",0],["mega4462","اختيار الوقود","choice",0],["mega4463","اختيار محطات الوقود","choice",0],["mega4464","اختيار الطرق السريعة","choice",0],["mega4465","اختيار الجسور","choice",0],["mega4466","اختيار الأنفاق","choice",0],["mega4467","اختيار الموانئ","choice",0],["mega4468","اختيار المطارات","choice",0],["mega4469","اختيار المدن","choice",0],["mega4470","اختيار القرى","choice",0],["mega4471","اختيار الأسواق","choice",0],["mega4472","اختيار المولات","choice",0],["mega4473","اختيار المكتبات","choice",0],["mega4474","اختيار أماكن المدارس","choice",0],["mega4475","اختيار أماكن المستشفيات","choice",0],["mega4476","اختيار عمارة المساجد","choice",0],["mega4477","اختيار عمارة الكنائس","choice",0],["mega4478","اختيار القلاع","choice",0],["mega4479","اختيار الأهرامات","choice",0],["mega4480","اختيار المعابد الأثرية","choice",0],["mega4481","اختيار حدائق الحيوان","choice",0],["mega4482","اختيار الشلالات","choice",0],["mega4483","اختيار الكهوف","choice",0],["mega4484","اختيار الجزر","choice",0],["mega4485","اختيار القطب الشمالي","choice",0],["mega4486","اختيار القطب الجنوبي","choice",0],["mega4487","اختيار جمع الطوابع","choice",0],["mega4488","اختيار جمع العملات","choice",2],["mega4489","اختيار طي الورق كهواية","choice",0],["mega4490","اختيار ألغاز البازل","choice",0],["mega4491","اختيار الألعاب اللوحية","choice",0],["mega4492","اختيار النماذج المصغرة","choice",0],["mega4493","اختيار جمع البطاقات البريدية","choice",0],["mega4494","مصطلحات الكريكيت","terms",0],["mega4495","مصطلحات الرغبي","terms",0],["mega4496","مصطلحات هوكي الجليد","terms",0],["mega4497","مصطلحات هوكي الميدان","terms",0],["mega4498","مصطلحات الجمباز","terms",0],["mega4499","مصطلحات المصارعة","terms",0],["mega4500","مصطلحات الجودو","terms",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4501","مصطلحات التايكوندو","terms",0],["mega4502","مصطلحات الغوص","terms",0],["mega4503","مصطلحات التجديف","terms",0],["mega4504","مصطلحات ألعاب القوى","terms",0],["mega4505","مصطلحات الترايثلون","terms",0],["mega4506","مصطلحات البيسبول","terms",0],["mega4507","مصطلحات كرة القدم الأمريكية","terms",0],["mega4508","مصطلحات اللاكروس","terms",0],["mega4509","مصطلحات الدومينو","terms",0],["mega4510","مصطلحات طاولة الزهر","terms",0],["mega4511","مصطلحات الكوتشينة","terms",0],["mega4512","مصطلحات الكلمات المتقاطعة","terms",0],["mega4513","مصطلحات مكعب روبيك","terms",0],["mega4514","توفير في تنظيف المنزل","money",0],["mega4515","توفير في تنظيم وترتيب البيت","money",0],["mega4516","توفير في الديكور الداخلي","money",0],["mega4517","توفير في السباكة","money",0],["mega4518","توفير في الكهرباء المنزلية","money",0],["mega4519","توفير في النجارة","money",0],["mega4520","توفير في الحدادة واللحام","money",0],["mega4521","توفير في التكييف والتبريد","money",0],["mega4522","توفير في الأجهزة المنزلية","money",0],["mega4523","توفير في غسيل وكي الملابس","money",0],["mega4524","توفير في التخزين والتعبئة","money",0],["mega4525","توفير في نقل العفش","money",0],["mega4526","توفير في أمن المنزل","money",0],["mega4527","توفير في إضاءة المنزل","money",0],["mega4528","توفير في الستائر والمفروشات","money",0],["mega4529","توفير في السجاد","money",0],["mega4530","توفير في تصميم المطابخ","money",0],["mega4531","توفير في تجديد الحمامات","money",0],["mega4532","توفير في البلكونة والنباتات الداخلية","money",0],["mega4533","توفير في العزل الحراري والصوتي","money",0],["mega4534","توفير في الحلويات","money",0],["mega4535","أخطاء شائعة في المخبوزات والعجائن","mistakes",0],["mega4536","أخطاء شائعة في التوابل والبهارات","mistakes",0],["mega4537","أخطاء شائعة في حفظ الأغذية","mistakes",0],["mega4538","أخطاء شائعة في المطبخ الصحي","mistakes",0],["mega4539","أخطاء شائعة في وصفات الأطفال","mistakes",0],["mega4540","أخطاء شائعة في الشواء والمشويات","mistakes",0],["mega4541","أخطاء شائعة في الأسماك والمأكولات البحرية","mistakes",0],["mega4542","أخطاء شائعة في اللحوم","mistakes",0],["mega4543","أخطاء شائعة في الخضار والفاكهة","mistakes",0],["mega4544","أخطاء شائعة في الأجبان والألبان","mistakes",0],["mega4545","أخطاء شائعة في البيض","mistakes",0],["mega4546","أخطاء شائعة في الأرز والمكرونة","mistakes",0],["mega4547","أخطاء شائعة في الشوربات","mistakes",0],["mega4548","أخطاء شائعة في السلطات","mistakes",0],["mega4549","أخطاء شائعة في الصوصات","mistakes",0],["mega4550","أخطاء شائعة في البيتزا","mistakes",0],["mega4551","أخطاء شائعة في البرجر والساندويتشات","mistakes",0],["mega4552","أخطاء شائعة في الآيس كريم","mistakes",0],["mega4553","أخطاء شائعة في الشوكولاتة","mistakes",0],["mega4554","أسئلة الأسنان توعية","questions",1],["mega4555","أسئلة العيون توعية","questions",1],["mega4556","أسئلة النوم توعية","questions",1],["mega4557","أسئلة التغذية توعية","questions",1],["mega4558","أسئلة الفيتامينات والمعادن توعية","questions",1],["mega4559","أسئلة ضغط الدم توعية","questions",1],["mega4560","أسئلة السكري توعية","questions",1],["mega4561","أسئلة الصحة النفسية توعية","questions",1],["mega4562","أسئلة الحمل والرضاعة توعية","questions",1],["mega4563","أسئلة كبار السن توعية","questions",1],["mega4564","أسئلة اللقاحات توعية","questions",1],["mega4565","أسئلة الحساسية توعية","questions",1],["mega4566","أسئلة آلام الظهر توعية","questions",1],["mega4567","أسئلة الصداع توعية","questions",1],["mega4568","أسئلة الهضم والمعدة توعية","questions",1],["mega4569","أسئلة صحة القلب توعية","questions",1],["mega4570","أسئلة التنفس والربو توعية","questions",1],["mega4571","أسئلة العظام والمفاصل توعية","questions",1],["mega4572","أسئلة الإقلاع عن التدخين توعية","questions",1],["mega4573","أسئلة شرب الماء والترطيب توعية","questions",1],["mega4574","تاريخ الفيزياء","history",0],["mega4575","تاريخ الكيمياء","history",0],["mega4576","تاريخ الترجمة","history",0],["mega4577","تاريخ الصحافة والإعلام","history",0],["mega4578","تاريخ التسويق","history",0],["mega4579","تاريخ المبيعات","history",2],["mega4580","تاريخ المحاسبة","history",2],["mega4581","تاريخ إدارة المشاريع","history",0],["mega4582","تاريخ الموارد البشرية","history",0],["mega4583","تاريخ خدمة العملاء","history",0],["mega4584","تاريخ اللوجستيات والشحن","history",0],["mega4585","تاريخ التأمين","history",2],["mega4586","تاريخ البنوك","history",2],["mega4587","تاريخ الاستثمار","history",2],["mega4588","تاريخ التجارة الإلكترونية","history",2],["mega4589","تاريخ الإعلانات","history",0],["mega4590","تاريخ الهوية البصرية والبراندنج","history",0],["mega4591","تاريخ التسعير","history",2],["mega4592","تاريخ المخزون والمستودعات","history",2],["mega4593","تاريخ العمل الحر فريلانس","history",0],["mega4594","تربية الذكاء الاصطناعي توعية","care",0],["mega4595","تربية الروبوتات توعية","care",0],["mega4596","تربية الشبكات والإنترنت توعية","care",0],["mega4597","تربية الأمن السيبراني توعية","care",0],["mega4598","تربية تحليل البيانات توعية","care",0],["mega4599","تربية مونتاج الفيديو توعية","care",0],["mega4600","تربية هندسة الصوت توعية","care",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4601","تربية الطباعة ثلاثية الأبعاد توعية","care",0],["mega4602","تربية الطاقة الشمسية توعية","care",0],["mega4603","تربية الموتوسيكلات توعية","care",0],["mega4604","تربية الطيران والطائرات توعية","care",0],["mega4605","تربية الأقمار الصناعية توعية","care",0],["mega4606","تربية تطبيقات الموبايل توعية","care",0],["mega4607","تربية ألعاب الفيديو توعية","care",0],["mega4608","تربية الواقع الافتراضي توعية","care",0],["mega4609","تربية البلوك تشين توعية","care",0],["mega4610","تربية الحوسبة السحابية توعية","care",0],["mega4611","تربية إنترنت الأشياء توعية","care",0],["mega4612","تربية البطاريات والشحن توعية","care",0],["mega4613","تربية القطط توعية","care",0],["mega4614","أخطاء شائعة في الكلاب","mistakes",0],["mega4615","أخطاء شائعة في الأشجار والغابات","mistakes",0],["mega4616","أخطاء شائعة في الورد والزهور","mistakes",0],["mega4617","أخطاء شائعة في البحار والمحيطات","mistakes",0],["mega4618","أخطاء شائعة في الجبال","mistakes",0],["mega4619","أخطاء شائعة في الصحراء","mistakes",0],["mega4620","أخطاء شائعة في الأنهار والبحيرات","mistakes",0],["mega4621","أخطاء شائعة في البراكين والزلازل","mistakes",0],["mega4622","أخطاء شائعة في إعادة التدوير","mistakes",0],["mega4623","أخطاء شائعة في حماية الحياة البرية","mistakes",0],["mega4624","أخطاء شائعة في الحشرات","mistakes",0],["mega4625","أخطاء شائعة في الثعابين والزواحف","mistakes",0],["mega4626","أخطاء شائعة في الطيور البرية","mistakes",0],["mega4627","أخطاء شائعة في الحيتان والدلافين","mistakes",0],["mega4628","أخطاء شائعة في الجمال","mistakes",0],["mega4629","أخطاء شائعة في الأغنام والماعز","mistakes",0],["mega4630","أخطاء شائعة في الأبقار والجاموس","mistakes",0],["mega4631","أخطاء شائعة في الأرانب","mistakes",0],["mega4632","أخطاء شائعة في الحمام","mistakes",0],["mega4633","أخطاء شائعة في الغناء والطرب","mistakes",0],["mega4634","أخطاء شائعة في العود","mistakes",0],["mega4635","أخطاء شائعة في البيانو","mistakes",0],["mega4636","أخطاء شائعة في الكمان","mistakes",0],["mega4637","أخطاء شائعة في الجيتار","mistakes",0],["mega4638","أخطاء شائعة في الطبول والإيقاع","mistakes",0],["mega4639","أخطاء شائعة في الرقص","mistakes",0],["mega4640","أخطاء شائعة في التطريز","mistakes",0],["mega4641","أخطاء شائعة في الكروشيه والتريكو","mistakes",0],["mega4642","أخطاء شائعة في الفخار والخزف","mistakes",0],["mega4643","أخطاء شائعة في الزجاج الملون","mistakes",0],["mega4644","مصطلحات المجوهرات والإكسسوارات","terms",0],["mega4645","مصطلحات الأزياء والموضة","terms",0],["mega4646","مصطلحات المكياج","terms",0],["mega4647","مصطلحات النحت","terms",0],["mega4648","مصطلحات الألوان المائية","terms",0],["mega4649","مصطلحات الزخرفة الإسلامية","terms",0],["mega4650","مصطلحات العمارة","terms",0],["mega4651","مصطلحات المتاحف","terms",0],["mega4652","مصطلحات الفولكلور والتراث","terms",0],["mega4653","مصطلحات الأمثال الشعبية","terms",0],["mega4654","مصطلحات الحكم والأقوال","terms",0],["mega4655","مصطلحات الدول والعواصم","terms",0],["mega4656","مصطلحات عملات العالم","terms",2],["mega4657","مصطلحات أعلام الدول","terms",0],["mega4658","مصطلحات الاختراعات والمخترعون","terms",0],["mega4659","مصطلحات العلماء والمفكرون","terms",0],["mega4660","مصطلحات المعلومات العامة","terms",0],["mega4661","مصطلحات الفنادق والضيافة","terms",0],["mega4662","مصطلحات الخرائط والملاحة","terms",0],["mega4663","مصطلحات الحدائق والمتنزهات","terms",0],["mega4664","مصطلحات الشواطئ","terms",0],["mega4665","مصطلحات الرحلات البرية","terms",0],["mega4666","مصطلحات الزواج والخطوبة","terms",0],["mega4667","مصطلحات الهدايا","terms",0],["mega4668","مصطلحات الآداب والإتيكيت","terms",0],["mega4669","مصطلحات التواصل والعلاقات","terms",0],["mega4670","مصطلحات الصداقة","terms",0],["mega4671","مصطلحات الجيران والمجتمع","terms",0],["mega4672","مصطلحات التطوع والعمل الخيري","terms",0],["mega4673","مصطلحات لغة الجسد","terms",0],["mega4674","مصطلحات حروف وأصوات الأطفال","terms",0],["mega4675","مصطلحات أرقام وحساب الأطفال","terms",0],["mega4676","مصطلحات قصص الأطفال","terms",0],["mega4677","مصطلحات الألعاب التعليمية","terms",0],["mega4678","مصطلحات علوم الأطفال","terms",0],["mega4679","مصطلحات التقويم والمواعيد","terms",0],["mega4680","مصطلحات القياسات وتحويلات الوحدات","terms",0],["mega4681","مصطلحات الألوان وخلطها","terms",0],["mega4682","مصطلحات الرموز والإيموجي","terms",0],["mega4683","مصطلحات اختصارات لوحة المفاتيح","terms",0],["mega4684","مصطلحات الذاكرة والتذكر","terms",0],["mega4685","مصطلحات إدارة الوقت","terms",0],["mega4686","مصطلحات العادات اليومية","terms",0],["mega4687","مصطلحات القراءة السريعة","terms",0],["mega4688","مصطلحات الخطابة والإلقاء","terms",0],["mega4689","مصطلحات التفاوض","terms",0],["mega4690","مصطلحات حل المشكلات","terms",0],["mega4691","مصطلحات التفكير النقدي","terms",0],["mega4692","مصطلحات اليويو","terms",0],["mega4693","مصطلحات الكاراتيه","terms",0],["mega4694","مصطلحات الكونغ فو","terms",0],["mega4695","مصطلحات الأيكيدو","terms",0],["mega4696","مصطلحات المبارزة","terms",0],["mega4697","مصطلحات الرماية الرياضية","terms",0],["mega4698","مصطلحات القفز بالمظلات","terms",0],["mega4699","مصطلحات ركوب الأمواج","terms",0],["mega4700","مصطلحات التزلج على الماء","terms",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4701","مصطلحات الكرة الطائرة الشاطئية","terms",0],["mega4702","مصطلحات سباق السيارات","terms",0],["mega4703","مصطلحات رالي السيارات","terms",0],["mega4704","مصطلحات الكارتينج","terms",0],["mega4705","مصطلحات الملاكمة التايلاندية","terms",0],["mega4706","مصطلحات التزلج اللوحي الثلجي","terms",0],["mega4707","مصطلحات تزلج المنحدرات","terms",0],["mega4708","مصطلحات التزلج الفني","terms",0],["mega4709","مصطلحات الكيرلنج","terms",0],["mega4710","مصطلحات ألعاب الموبا","terms",0],["mega4711","مصطلحات البياثلون","terms",0],["mega4712","مصطلحات كرة الماء","terms",0],["mega4713","مصطلحات الكايت سيرف","terms",0],["mega4714","مصطلحات الألواح الشراعية","terms",0],["mega4715","مصطلحات الكاياك","terms",0],["mega4716","مصطلحات الرافتينج النهري","terms",0],["mega4717","مصطلحات الطيران الشراعي","terms",0],["mega4718","مصطلحات القفز بالحبل المطاطي","terms",0],["mega4719","مصطلحات الباركور","terms",0],["mega4720","مصطلحات السكيت بورد","terms",0],["mega4721","مصطلحات الدراجات الجبلية","terms",0],["mega4722","مصطلحات الملاحة الرياضية","terms",0],["mega4723","مصطلحات الخماسي الحديث","terms",0],["mega4724","مصطلحات الكابادي","terms",0],["mega4725","مصطلحات كرة الصالات","terms",0],["mega4726","مصطلحات لعبة الغو","terms",0],["mega4727","مصطلحات الماهجونغ","terms",0],["mega4728","مصطلحات السكرابل","terms",0],["mega4729","مصطلحات الضامة","terms",0],["mega4730","مصطلحات المنقلة","terms",0],["mega4731","أخطاء شائعة في الكاروم","mistakes",0],["mega4732","أخطاء شائعة في البيكلبول","mistakes",0],["mega4733","أخطاء شائعة في النتبول","mistakes",0],["mega4734","أخطاء شائعة في كرة المراوغة","mistakes",0],["mega4735","أخطاء شائعة في الألتميت فريسبي","mistakes",0],["mega4736","أخطاء شائعة في لعبة البريدج","mistakes",0],["mega4737","أخطاء شائعة في التيك بول","mistakes",0],["mega4738","أخطاء شائعة في مصارعة السومو","mistakes",0],["mega4739","أخطاء شائعة في الكابويرا","mistakes",0],["mega4740","أخطاء شائعة في الكيك بوكسينج","mistakes",0],["mega4741","أخطاء شائعة في الجيو جيتسو البرازيلي","mistakes",0],["mega4742","أخطاء شائعة في سباق الدرون","mistakes",0],["mega4743","أخطاء شائعة في المهندس المدني","mistakes",0],["mega4744","أخطاء شائعة في المحامي","mistakes",3],["mega4745","أخطاء شائعة في القاضي","mistakes",3],["mega4746","أخطاء شائعة في الصيدلي","mistakes",0],["mega4747","أخطاء شائعة في الممرض","mistakes",0],["mega4748","أخطاء شائعة في الطبيب البيطري","mistakes",0],["mega4749","أخطاء شائعة في المعلم","mistakes",0],["mega4750","أخطاء شائعة في الأستاذ الجامعي","mistakes",0],["mega4751","أخطاء شائعة في المخرج","mistakes",0],["mega4752","أخطاء شائعة في الممثل","mistakes",0],["mega4753","أخطاء شائعة في كاتب السيناريو","mistakes",0],["mega4754","أخطاء شائعة في ميكانيكي السيارات","mistakes",0],["mega4755","أخطاء شائعة في الخياط","mistakes",0],["mega4756","أخطاء شائعة في الحلاق","mistakes",0],["mega4757","أخطاء شائعة في الشيف","mistakes",0],["mega4758","أخطاء شائعة في النادل","mistakes",0],["mega4759","أخطاء شائعة في سائق التاكسي","mistakes",0],["mega4760","أخطاء شائعة في الطيار","mistakes",0],["mega4761","أخطاء شائعة في مضيف الطيران","mistakes",0],["mega4762","أخطاء شائعة في البحار","mistakes",0],["mega4763","أخطاء شائعة في المزارع","mistakes",0],["mega4764","أخطاء شائعة في صياد السمك","mistakes",0],["mega4765","أخطاء شائعة في أمين المكتبة","mistakes",0],["mega4766","أخطاء شائعة في الأرشيفي","mistakes",0],["mega4767","أخطاء شائعة في المرشد السياحي","mistakes",0],["mega4768","أخطاء شائعة في المدرب الرياضي","mistakes",0],["mega4769","أخطاء شائعة في الحكم الرياضي","mistakes",0],["mega4770","أخطاء شائعة في الشرطي","mistakes",3],["mega4771","أخطاء شائعة في رجل الإطفاء","mistakes",0],["mega4772","أخطاء شائعة في المسعف","mistakes",0],["mega4773","أخطاء شائعة في مهندس البرمجيات","mistakes",0],["mega4774","أخطاء شائعة في مصمم الجرافيك","mistakes",0],["mega4775","أخطاء شائعة في مدير المنتج","mistakes",0],["mega4776","أخطاء شائعة في رائد الأعمال","mistakes",0],["mega4777","أخطاء شائعة في الصائغ","mistakes",0],["mega4778","أخطاء شائعة في الإسكافي","mistakes",0],["mega4779","تربية المنجد توعية","care",0],["mega4780","تربية دهان المباني توعية","care",0],["mega4781","تربية عامل البناء توعية","care",0],["mega4782","تربية مهندس الطرق توعية","care",0],["mega4783","تربية مهندس الكهرباء توعية","care",0],["mega4784","تربية مهندس الميكانيكا توعية","care",0],["mega4785","تربية الجيولوجي توعية","care",0],["mega4786","تربية عالم الآثار توعية","care",0],["mega4787","تربية المؤرخ توعية","care",0],["mega4788","تربية الفيلسوف توعية","care",0],["mega4789","تربية حرفي الزجاج توعية","care",0],["mega4790","تربية فني الكهرباء الصناعية توعية","care",0],["mega4791","تربية المساح توعية","care",0],["mega4792","تربية الجزار توعية","care",0],["mega4793","تربية الأسود توعية","care",0],["mega4794","تربية النمور توعية","care",0],["mega4795","تربية الفهود توعية","care",0],["mega4796","تربية الأفيال توعية","care",0],["mega4797","تربية الزرافات توعية","care",0],["mega4798","تربية الحمير الوحشية توعية","care",0],["mega4799","تربية أفراس النهر توعية","care",0],["mega4800","تربية وحيد القرن توعية","care",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4801","تربية الغوريلا توعية","care",0],["mega4802","تربية الشمبانزي توعية","care",0],["mega4803","تربية الكنغر توعية","care",0],["mega4804","تربية الكوالا توعية","care",0],["mega4805","تربية الباندا العملاقة توعية","care",0],["mega4806","تربية الدببة القطبية توعية","care",0],["mega4807","تربية الذئاب توعية","care",0],["mega4808","تربية الثعالب توعية","care",0],["mega4809","تربية السناجب توعية","care",0],["mega4810","تربية القنافذ توعية","care",0],["mega4811","تربية الخفافيش توعية","care",0],["mega4812","تربية البوم توعية","care",0],["mega4813","تربية النسور والعقبان توعية","care",0],["mega4814","تربية الصقور توعية","care",0],["mega4815","تربية البطاريق توعية","care",0],["mega4816","تربية النعام توعية","care",0],["mega4817","تربية الطواويس توعية","care",0],["mega4818","تربية الببغاوات توعية","care",0],["mega4819","تربية البط توعية","care",0],["mega4820","تربية الإوز توعية","care",0],["mega4821","تربية الديك الرومي توعية","care",0],["mega4822","تربية الحمير توعية","care",0],["mega4823","تربية البغال توعية","care",0],["mega4824","تربية الغزلان توعية","care",0],["mega4825","تربية الوعول والماعز الجبلي توعية","care",0],["mega4826","تربية اللاما توعية","care",0],["mega4827","تربية الألبكة توعية","care",0],["mega4828","تربية الرنة توعية","care",0],["mega4829","تربية الموس توعية","care",0],["mega4830","تربية القنادس توعية","care",0],["mega4831","تربية ثعالب الماء توعية","care",0],["mega4832","تربية السلاحف البحرية توعية","care",0],["mega4833","تربية التماسيح توعية","care",0],["mega4834","تربية الضفادع توعية","care",0],["mega4835","تربية الأخطبوط توعية","care",0],["mega4836","تربية الحبار توعية","care",0],["mega4837","تربية قناديل البحر توعية","care",0],["mega4838","تربية نجوم البحر توعية","care",0],["mega4839","تربية أحصنة البحر توعية","care",0],["mega4840","تربية القروش توعية","care",0],["mega4841","تربية الدلافين توعية","care",0],["mega4842","تربية القرود توعية","care",0],["mega4843","تربية القمح توعية","care",0],["mega4844","أخطاء شائعة في القطن","mistakes",0],["mega4845","أخطاء شائعة في قصب السكر","mistakes",0],["mega4846","أخطاء شائعة في بنجر السكر","mistakes",0],["mega4847","أخطاء شائعة في البطاطس","mistakes",0],["mega4848","أخطاء شائعة في الطماطم","mistakes",0],["mega4849","أخطاء شائعة في الخيار","mistakes",0],["mega4850","أخطاء شائعة في الباذنجان","mistakes",0],["mega4851","أخطاء شائعة في الفلفل","mistakes",0],["mega4852","أخطاء شائعة في البصل","mistakes",0],["mega4853","أخطاء شائعة في الثوم","mistakes",0],["mega4854","أخطاء شائعة في الجزر","mistakes",0],["mega4855","أخطاء شائعة في الخس","mistakes",0],["mega4856","أخطاء شائعة في السبانخ","mistakes",0],["mega4857","أخطاء شائعة في البروكلي","mistakes",0],["mega4858","أخطاء شائعة في القرنبيط","mistakes",0],["mega4859","أخطاء شائعة في الكوسة","mistakes",0],["mega4860","أخطاء شائعة في البامية","mistakes",0],["mega4861","أخطاء شائعة في الملوخية","mistakes",0],["mega4862","أخطاء شائعة في العدس","mistakes",0],["mega4863","أخطاء شائعة في الحمص","mistakes",0],["mega4864","أخطاء شائعة في الفول","mistakes",0],["mega4865","أخطاء شائعة في الفاصوليا","mistakes",0],["mega4866","أخطاء شائعة في البازلاء","mistakes",0],["mega4867","أخطاء شائعة في التفاح","mistakes",0],["mega4868","أخطاء شائعة في الموز","mistakes",0],["mega4869","أخطاء شائعة في البرتقال","mistakes",0],["mega4870","أخطاء شائعة في الليمون","mistakes",0],["mega4871","أخطاء شائعة في العنب","mistakes",0],["mega4872","أخطاء شائعة في المانجو","mistakes",0],["mega4873","أخطاء شائعة في الفراولة","mistakes",0],["mega4874","أخطاء شائعة في البطيخ","mistakes",0],["mega4875","أخطاء شائعة في الشمام","mistakes",0],["mega4876","أخطاء شائعة في الخوخ","mistakes",0],["mega4877","أخطاء شائعة في المشمش","mistakes",0],["mega4878","أخطاء شائعة في التين","mistakes",0],["mega4879","معالم الرمان","landmarks",0],["mega4880","معالم الزيتون","landmarks",0],["mega4881","معالم نخيل التمر","landmarks",0],["mega4882","معالم جوز الهند","landmarks",0],["mega4883","معالم الأناناس","landmarks",0],["mega4884","معالم الكيوي","landmarks",0],["mega4885","معالم الأفوكادو","landmarks",0],["mega4886","معالم المطبخ المصري","landmarks",0],["mega4887","معالم المطبخ الشامي","landmarks",0],["mega4888","معالم المطبخ المغربي","landmarks",0],["mega4889","معالم المطبخ الإيطالي","landmarks",0],["mega4890","معالم المطبخ الياباني","landmarks",0],["mega4891","معالم المطبخ الهندي","landmarks",0],["mega4892","معالم مصر","landmarks",0],["mega4893","معالم السعودية","landmarks",0],["mega4894","معالم الإمارات","landmarks",0],["mega4895","معالم قطر","landmarks",0],["mega4896","معالم الكويت","landmarks",0],["mega4897","معالم عُمان","landmarks",0],["mega4898","معالم الأردن","landmarks",0],["mega4899","معالم لبنان","landmarks",0],["mega4900","معالم سوريا","landmarks",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega4901","معالم العراق","landmarks",0],["mega4902","معالم اليمن","landmarks",0],["mega4903","معالم فلسطين","landmarks",0],["mega4904","معالم المغرب","landmarks",0],["mega4905","معالم الجزائر","landmarks",0],["mega4906","معالم تونس","landmarks",0],["mega4907","معالم ليبيا","landmarks",0],["mega4908","معالم السودان","landmarks",0],["mega4909","معالم تركيا","landmarks",0],["mega4910","معالم إيران","landmarks",0],["mega4911","معالم باكستان","landmarks",0],["mega4912","معالم الهند","landmarks",0],["mega4913","معالم الصين","landmarks",0],["mega4914","معالم اليابان","landmarks",0],["mega4915","معالم كوريا الجنوبية","landmarks",0],["mega4916","معالم إندونيسيا","landmarks",0],["mega4917","معالم ماليزيا","landmarks",0],["mega4918","معالم تايلاند","landmarks",0],["mega4919","معالم فيتنام","landmarks",0],["mega4920","معالم الفلبين","landmarks",0],["mega4921","معالم أستراليا","landmarks",0],["mega4922","معالم نيوزيلندا","landmarks",0],["mega4923","معالم الولايات المتحدة","landmarks",0],["mega4924","معالم كندا","landmarks",0],["mega4925","معالم المكسيك","landmarks",0],["mega4926","معالم البرازيل","landmarks",0],["mega4927","معالم الأرجنتين","landmarks",0],["mega4928","معالم تشيلي","landmarks",0],["mega4929","استماع بيرو","conversation",0],["mega4930","استماع بريطانيا","conversation",0],["mega4931","استماع فرنسا","conversation",0],["mega4932","استماع ألمانيا","conversation",0],["mega4933","استماع إيطاليا","conversation",0],["mega4934","استماع إسبانيا","conversation",0],["mega4935","استماع البرتغال","conversation",0],["mega4936","استماع هولندا","conversation",0],["mega4937","استماع السويد","conversation",0],["mega4938","استماع النرويج","conversation",0],["mega4939","استماع اليونان","conversation",0],["mega4940","استماع روسيا","conversation",0],["mega4941","استماع جنوب أفريقيا","conversation",0],["mega4942","استماع اللغة الإنجليزية","conversation",0],["mega4943","استماع اللغة الفرنسية","conversation",0],["mega4944","استماع اللغة الألمانية","conversation",0],["mega4945","استماع اللغة الإسبانية","conversation",0],["mega4946","استماع اللغة الإيطالية","conversation",0],["mega4947","استماع اللغة البرتغالية","conversation",0],["mega4948","استماع اللغة الروسية","conversation",0],["mega4949","استماع اللغة الصينية الماندرين","conversation",0],["mega4950","استماع اللغة اليابانية","conversation",0],["mega4951","استماع اللغة الكورية","conversation",0],["mega4952","استماع اللغة الهندية","conversation",0],["mega4953","استماع اللغة الأوردية","conversation",0],["mega4954","استماع اللغة الفارسية","conversation",0],["mega4955","استماع اللغة التركية","conversation",0],["mega4956","استماع العبرية","conversation",0],["mega4957","استماع اللغة اليونانية","conversation",0],["mega4958","استماع اللغة اللاتينية","conversation",0],["mega4959","استماع اللغة السواحيلية","conversation",0],["mega4960","استماع اللغة الأمازيغية","conversation",0],["mega4961","استماع اللغة الكردية","conversation",0],["mega4962","استماع اللهجة المصرية","conversation",0],["mega4963","استماع اللهجة الشامية","conversation",0],["mega4964","استماع اللهجة الخليجية","conversation",0],["mega4965","استماع اللهجة المغربية","conversation",0],["mega4966","استماع العربية الفصحى","conversation",0],["mega4967","استماع النحو العربي","conversation",0],["mega4968","استماع الصرف العربي","conversation",0],["mega4969","استماع البلاغة العربية","conversation",0],["mega4970","استماع عروض الشعر","conversation",0],["mega4971","استماع الإملاء العربي","conversation",0],["mega4972","استماع علامات الترقيم","conversation",0],["mega4973","استماع الأبجدية العربية","conversation",0],["mega4974","استماع الحروف الصينية هانزي","conversation",0],["mega4975","استماع الكانجي الياباني","conversation",0],["mega4976","استماع الهيراغانا","conversation",0],["mega4977","استماع الكاتاكانا","conversation",0],["mega4978","استماع الهانغول الكوري","conversation",0],["mega4979","استماع الأبجدية السيريلية","conversation",0],["mega4980","استماع لغة الإشارة","conversation",0],["mega4981","استماع طريقة برايل","conversation",0],["mega4982","استماع شفرة مورس","conversation",0],["mega4983","استماع علم الصوتيات","conversation",0],["mega4984","استماع علم الدلالات","conversation",0],["mega4985","استماع علم المعاجم","conversation",0],["mega4986","استماع أصول الكلمات والاشتقاق","conversation",0],["mega4987","استماع ثنائية اللغة واكتسابها","conversation",0],["mega4988","استماع محادثة السفر","conversation",0],["mega4989","استماع المصطلحات الطبية بالإنجليزية","conversation",0],["mega4990","استماع المصطلحات القانونية","conversation",3],["mega4991","استماع الكتابة الإبداعية","conversation",0],["mega4992","استماع رياضيات الجبر","conversation",0],["mega4993","تاريخ الهندسة الرياضية","history",0],["mega4994","تاريخ حساب المثلثات","history",0],["mega4995","تاريخ الإحصاء","history",0],["mega4996","تاريخ الاحتمالات","history",0],["mega4997","تاريخ المنطق الرياضي","history",0],["mega4998","تاريخ نظرية الأعداد","history",0],["mega4999","تاريخ التفاضل والتكامل","history",0],["mega5000","تاريخ الفيزياء الحرارية","history",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5001","تاريخ البصريات","history",0],["mega5002","تاريخ الصوتيات الفيزيائية","history",0],["mega5003","تاريخ الكهرومغناطيسية","history",0],["mega5004","تاريخ النسبية","history",0],["mega5005","تاريخ فيزياء الكم","history",0],["mega5006","تاريخ الذرة","history",0],["mega5007","تاريخ الجزيئات","history",0],["mega5008","تاريخ الكيمياء العضوية","history",0],["mega5009","تاريخ الكيمياء التحليلية","history",0],["mega5010","تاريخ الجدول الدوري","history",0],["mega5011","تاريخ الأحماض والقواعد","history",0],["mega5012","تاريخ الكيمياء الحيوية","history",0],["mega5013","تاريخ الخلية","history",0],["mega5014","تاريخ الوراثة","history",0],["mega5015","تاريخ التطور توعية علمية","history",0],["mega5016","تاريخ التشريح","history",0],["mega5017","تاريخ الفسيولوجيا","history",0],["mega5018","تاريخ الميكروبيولوجي","history",0],["mega5019","تاريخ الفيروسات","history",0],["mega5020","تاريخ المناعة","history",1],["mega5021","تاريخ علم النبات","history",0],["mega5022","تاريخ الجيولوجيا","history",0],["mega5023","تاريخ المعادن","history",0],["mega5024","تاريخ الصخور","history",0],["mega5025","تاريخ علم التربة","history",0],["mega5026","تاريخ المناخ","history",0],["mega5027","تاريخ الكواكب","history",0],["mega5028","تاريخ النجوم","history",0],["mega5029","تاريخ المجرات","history",0],["mega5030","تاريخ الثقوب السوداء","history",0],["mega5031","تاريخ القمر","history",0],["mega5032","تاريخ الشمس","history",0],["mega5033","تاريخ الكسوف والخسوف","history",0],["mega5034","تاريخ الجاذبية","history",0],["mega5035","تاريخ الطاقة","history",0],["mega5036","تاريخ الحركة والقوى","history",0],["mega5037","تاريخ علم الكهرباء","history",0],["mega5038","تاريخ المغناطيس","history",0],["mega5039","تاريخ الضوء","history",0],["mega5040","تاريخ علم الصوت","history",0],["mega5041","تاريخ الحرارة","history",0],["mega5042","تاريخ الهواتف الذكية","history",0],["mega5043","تاريخ الحواسيب المحمولة","history",0],["mega5044","تاريخ الأجهزة اللوحية","history",0],["mega5045","تاريخ الساعات الذكية","history",0],["mega5046","تاريخ السماعات","history",0],["mega5047","تاريخ الكاميرات الرقمية","history",0],["mega5048","تاريخ الطابعات","history",0],["mega5049","تاريخ الماسحات الضوئية","history",0],["mega5050","تاريخ الشاشات","history",0],["mega5051","تاريخ فأرة الحاسوب","history",0],["mega5052","تاريخ وحدات التخزين المحمولة","history",0],["mega5053","تاريخ الأقراص الصلبة وSSD","history",0],["mega5054","تاريخ ذاكرة رام","history",0],["mega5055","تاريخ المعالجات","history",0],["mega5056","تاريخ كروت الشاشة","history",0],["mega5057","تاريخ اللوحات الأم","history",0],["mega5058","تاريخ أنظمة التشغيل","history",0],["mega5059","تاريخ ويندوز","history",0],["mega5060","تاريخ لينكس","history",0],["mega5061","تاريخ أندرويد","history",0],["mega5062","تاريخ نظام آيفون iOS","history",0],["mega5063","تاريخ المتصفحات","history",0],["mega5064","تاريخ البريد الإلكتروني","history",0],["mega5065","تاريخ محركات البحث","history",0],["mega5066","تاريخ الخرائط الرقمية","history",0],["mega5067","تاريخ الدفع الإلكتروني","history",0],["mega5068","تاريخ المحافظ الرقمية","history",0],["mega5069","تاريخ كلمات المرور","history",0],["mega5070","تاريخ النسخ الاحتياطي","history",0],["mega5071","تاريخ اجتماعات الفيديو","history",0],["mega5072","تاريخ البث المباشر","history",0],["mega5073","تاريخ البودكاست التقني","history",0],["mega5074","تاريخ تحرير الصور","history",0],["mega5075","تاريخ النمذجة ثلاثية الأبعاد","history",0],["mega5076","تاريخ الواقع المعزز","history",0],["mega5077","تاريخ الطباعة الملونة","history",0],["mega5078","تاريخ المدن الذكية","history",0],["mega5079","تاريخ السيارات ذاتية القيادة","history",0],["mega5080","تاريخ الروبوتات المنزلية","history",0],["mega5081","تاريخ الذكاء الاصطناعي التوليدي","history",0],["mega5082","تاريخ التعلم الآلي","history",0],["mega5083","تاريخ معالجة اللغة الطبيعية","history",0],["mega5084","تاريخ الرؤية الحاسوبية","history",0],["mega5085","تاريخ البيانات الضخمة","history",0],["mega5086","تاريخ الحوسبة الكمومية","history",0],["mega5087","تاريخ التلفزيونات الذكية","history",0],["mega5088","تاريخ مكبرات الصوت الذكية","history",0],["mega5089","تاريخ الشواحن والكابلات","history",0],["mega5090","تاريخ البرامج المكتبية","history",0],["mega5091","تاريخ تحويل الملفات","history",0],["mega5092","تاريخ الثلاجة","history",0],["mega5093","توفير في غسالة الملابس","money",0],["mega5094","توفير في مجفف الملابس","money",0],["mega5095","توفير في الفرن المنزلي","money",0],["mega5096","توفير في الميكروويف","money",0],["mega5097","توفير في خلاط المطبخ","money",0],["mega5098","توفير في عصارة الفواكه","money",0],["mega5099","توفير في المكنسة الكهربائية","money",0],["mega5100","توفير في مكواة الملابس","money",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5101","توفير في سخان المياه","money",0],["mega5102","توفير في المروحة المنزلية","money",0],["mega5103","توفير في المدفأة المنزلية","money",0],["mega5104","توفير في المصباح المنزلي","money",0],["mega5105","توفير في الأثاث الخشبي","money",0],["mega5106","توفير في الكنب المنزلي","money",0],["mega5107","توفير في الأسرة والمراتب","money",0],["mega5108","توفير في خزائن الملابس","money",0],["mega5109","توفير في الأبواب المنزلية","money",0],["mega5110","توفير في النوافذ المنزلية","money",0],["mega5111","توفير في أقفال الأبواب","money",0],["mega5112","توفير في مفاتيح الأبواب","money",0],["mega5113","توفير في المسامير والبراغي","money",0],["mega5114","توفير في مفك البراغي","money",0],["mega5115","توفير في المثقاب الكهربائي","money",0],["mega5116","توفير في المنشار اليدوي","money",0],["mega5117","توفير في المطرقة","money",0],["mega5118","توفير في مفتاح الربط","money",0],["mega5119","توفير في شريط القياس","money",0],["mega5120","توفير في الميزان المنزلي","money",0],["mega5121","توفير في ساعة الحائط","money",0],["mega5122","توفير في المرآة المنزلية","money",0],["mega5123","توفير في الزجاج المنزلي","money",0],["mega5124","توفير في ورق الحائط","money",0],["mega5125","توفير في الأرضيات المنزلية","money",0],["mega5126","توفير في السيراميك المنزلي","money",0],["mega5127","توفير في الرخام المنزلي","money",0],["mega5128","توفير في أدوات المطبخ","money",0],["mega5129","توفير في سكاكين المطبخ","money",0],["mega5130","توفير في أواني الطبخ","money",0],["mega5131","توفير في أطباق التقديم","money",0],["mega5132","توفير في الأكواب المنزلية","money",0],["mega5133","توفير في الحديقة المنزلية","money",0],["mega5134","توفير في أدوات الحديقة","money",0],["mega5135","توفير في الري المنزلي","money",0],["mega5136","توفير في حمام السباحة المنزلي","money",0],["mega5137","توفير في المصعد المنزلي","money",0],["mega5138","توفير في السلالم المنزلية","money",0],["mega5139","توفير في أسطح المنازل","money",0],["mega5140","توفير في الغلاية الكهربائية","money",0],["mega5141","توفير في محمصة الخبز","money",0],["mega5142","توفير في القانون (آلة موسيقية)","money",3],["mega5143","أخطاء شائعة في الناي","mistakes",0],["mega5144","أخطاء شائعة في التشيلو","mistakes",0],["mega5145","أخطاء شائعة في الكونترباص","mistakes",0],["mega5146","أخطاء شائعة في الهارب","mistakes",0],["mega5147","أخطاء شائعة في الفلوت","mistakes",0],["mega5148","أخطاء شائعة في الكلارينيت","mistakes",0],["mega5149","أخطاء شائعة في الساكسفون","mistakes",0],["mega5150","أخطاء شائعة في الترومبيت","mistakes",0],["mega5151","أخطاء شائعة في الأكورديون","mistakes",0],["mega5152","أخطاء شائعة في الأورغ","mistakes",0],["mega5153","أخطاء شائعة في المزمار","mistakes",0],["mega5154","أخطاء شائعة في الرق","mistakes",0],["mega5155","أخطاء شائعة في الدف","mistakes",0],["mega5156","أخطاء شائعة في الطبلة","mistakes",0],["mega5157","أخطاء شائعة في المزهر","mistakes",0],["mega5158","أخطاء شائعة في الرسم الزيتي","mistakes",0],["mega5159","أخطاء شائعة في الرسم بالفحم","mistakes",0],["mega5160","أخطاء شائعة في الرسم بالباستيل","mistakes",0],["mega5161","أخطاء شائعة في الرسم الرقمي","mistakes",0],["mega5162","أخطاء شائعة في رسم الأنمي","mistakes",0],["mega5163","أخطاء شائعة في المانغا","mistakes",0],["mega5164","أخطاء شائعة في الكاريكاتير","mistakes",0],["mega5165","أخطاء شائعة في الخط الكوفي","mistakes",0],["mega5166","أخطاء شائعة في الخط الديواني","mistakes",0],["mega5167","أخطاء شائعة في الفسيفساء","mistakes",0],["mega5168","أخطاء شائعة في الزخرفة الخشبية","mistakes",0],["mega5169","أخطاء شائعة في نحت الخشب","mistakes",0],["mega5170","أخطاء شائعة في الأوريغامي","mistakes",0],["mega5171","أخطاء شائعة في قص الورق","mistakes",0],["mega5172","أخطاء شائعة في صناعة الشموع","mistakes",0],["mega5173","أخطاء شائعة في صناعة الصابون","mistakes",0],["mega5174","أخطاء شائعة في الغزل والنسيج","mistakes",0],["mega5175","أخطاء شائعة في صباغة الأقمشة","mistakes",0],["mega5176","أسئلة الطباعة على القماش توعية","questions",1],["mega5177","أسئلة المسرح توعية","questions",1],["mega5178","أسئلة التمثيل توعية","questions",1],["mega5179","أسئلة الإخراج المسرحي توعية","questions",1],["mega5180","أسئلة التصوير السينمائي توعية","questions",1],["mega5181","أسئلة كتابة القصص توعية","questions",1],["mega5182","أسئلة كتابة الرواية توعية","questions",1],["mega5183","أسئلة الشعر العامي توعية","questions",1],["mega5184","أسئلة الربابة توعية","questions",1],["mega5185","أسئلة البزق توعية","questions",1],["mega5186","أسئلة الأرغول توعية","questions",1],["mega5187","أسئلة الترومبون توعية","questions",1],["mega5188","أسئلة الباسون توعية","questions",1],["mega5189","أسئلة صناعة الجلود توعية","questions",1],["mega5190","أسئلة فن الكولاج توعية","questions",1],["mega5191","أسئلة فن العرائس توعية","questions",1],["mega5192","أسئلة الجلد توعية","questions",1],["mega5193","أسئلة الأظافر توعية","questions",1],["mega5194","أسئلة الأذن توعية","questions",1],["mega5195","أسئلة الأنف توعية","questions",1],["mega5196","أسئلة الحلق توعية","questions",1],["mega5197","أسئلة الرئة توعية","questions",1],["mega5198","أسئلة الكبد توعية","questions",1],["mega5199","أسئلة الكلى توعية","questions",1],["mega5200","أسئلة الأمعاء توعية","questions",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5201","أسئلة العضلات توعية","questions",1],["mega5202","أسئلة الأعصاب توعية","questions",1],["mega5203","أسئلة الدماغ توعية","questions",1],["mega5204","أسئلة التوتر توعية","questions",1],["mega5205","أسئلة القلق توعية","questions",1],["mega5206","أسئلة الاكتئاب توعية","questions",1],["mega5207","أسئلة الإدمان توعية","questions",1],["mega5208","أسئلة السمنة توعية","questions",1],["mega5209","أسئلة النحافة توعية","questions",1],["mega5210","أسئلة اللياقة القلبية توعية","questions",1],["mega5211","أسئلة تمارين الإطالة توعية","questions",1],["mega5212","أسئلة وضعية الجسم توعية","questions",1],["mega5213","أسئلة آلام الرقبة توعية","questions",1],["mega5214","أسئلة آلام الكتف توعية","questions",1],["mega5215","أسئلة آلام الركبة توعية","questions",1],["mega5216","أسئلة الإصابات الرياضية توعية","questions",1],["mega5217","أسئلة الحروق توعية","questions",1],["mega5218","أسئلة الجروح توعية","questions",1],["mega5219","أسئلة الكسور توعية","questions",1],["mega5220","أسئلة اللدغات توعية","questions",1],["mega5221","أسئلة التسمم الغذائي توعية","questions",1],["mega5222","أسئلة الحمى توعية","questions",1],["mega5223","أسئلة السعال توعية","questions",1],["mega5224","أسئلة الزكام توعية","questions",1],["mega5225","أسئلة الإنفلونزا توعية","questions",1],["mega5226","أسئلة كورونا توعية","questions",1],["mega5227","أسئلة ضغط العين توعية","questions",1],["mega5228","أسئلة السمع توعية","questions",1],["mega5229","أسئلة اللثة توعية","questions",1],["mega5230","أسئلة الفم توعية","questions",1],["mega5231","أسئلة الغدة الدرقية توعية","questions",1],["mega5232","أسئلة الهرمونات توعية","questions",1],["mega5233","أسئلة الدورة الشهرية توعية","questions",1],["mega5234","أسئلة نمو الأطفال توعية","questions",1],["mega5235","أسئلة المناعة توعية","questions",1],["mega5236","أسئلة الجهاز البولي والمثانة توعية","questions",1],["mega5237","أسئلة صحة القدم توعية","questions",1],["mega5238","أسئلة التوازن والدوخة توعية","questions",1],["mega5239","أسئلة الأنيميا توعية","questions",1],["mega5240","أسئلة الكوليسترول توعية","questions",1],["mega5241","أسئلة التنفس والاسترخاء توعية","questions",1],["mega5242","أسئلة القانون المدني توعية","questions",1],["mega5243","تاريخ القانون الجنائي","history",3],["mega5244","تاريخ قانون العمل","history",3],["mega5245","تاريخ العقود","history",3],["mega5246","تاريخ قانون الشركات","history",3],["mega5247","تاريخ الضرائب","history",2],["mega5248","تاريخ الجمارك","history",3],["mega5249","تاريخ الملكية الفكرية","history",0],["mega5250","تاريخ براءات الاختراع","history",3],["mega5251","تاريخ حقوق النشر","history",3],["mega5252","تاريخ التحكيم","history",3],["mega5253","تاريخ الوساطة","history",3],["mega5254","تاريخ المحاكم","history",3],["mega5255","تاريخ الإدارة المالية","history",0],["mega5256","تاريخ الميزانية الشخصية","history",2],["mega5257","تاريخ الادخار","history",2],["mega5258","تاريخ القروض","history",2],["mega5259","تاريخ بطاقات الائتمان","history",2],["mega5260","تاريخ الرهن العقاري","history",2],["mega5261","تاريخ السندات","history",2],["mega5262","تاريخ صناديق الاستثمار","history",2],["mega5263","تاريخ ريادة الأعمال","history",0],["mega5264","تاريخ خطة العمل","history",0],["mega5265","تاريخ دراسة الجدوى","history",0],["mega5266","تاريخ إدارة المخاطر","history",0],["mega5267","تاريخ إدارة الجودة","history",0],["mega5268","تاريخ الإنتاجية","history",0],["mega5269","تاريخ المشتريات","history",2],["mega5270","تاريخ العلاقات العامة","history",0],["mega5271","تاريخ خدمة ما بعد البيع","history",0],["mega5272","تاريخ تحليل السوق","history",0],["mega5273","تاريخ تحليل المنافسين","history",0],["mega5274","تاريخ المحتوى التسويقي","history",0],["mega5275","تاريخ البريد التسويقي","history",0],["mega5276","تاريخ إدارة الفرق","history",0],["mega5277","تاريخ القيادة","history",0],["mega5278","تاريخ اجتماعات العمل","history",0],["mega5279","تاريخ السيرة الذاتية","history",0],["mega5280","تاريخ العمل عن بعد","history",0],["mega5281","تاريخ إدارة المكاتب","history",0],["mega5282","تاريخ حماية المستهلك","history",0],["mega5283","تاريخ الامتياز التجاري","history",2],["mega5284","تاريخ إدارة الأزمات","history",0],["mega5285","تاريخ إدارة التغيير","history",0],["mega5286","تاريخ إدارة الأداء","history",0],["mega5287","تاريخ التدريب والتطوير","history",0],["mega5288","تاريخ السلامة المهنية","history",0],["mega5289","تاريخ أخلاقيات العمل","history",0],["mega5290","تاريخ حوكمة الشركات","history",0],["mega5291","تاريخ التخطيط الاستراتيجي","history",0],["mega5292","تاريخ رياضيات ابتدائي","history",0],["mega5293","مصطلحات رياضيات إعدادي","terms",0],["mega5294","مصطلحات رياضيات ثانوي","terms",0],["mega5295","مصطلحات علوم ابتدائي","terms",0],["mega5296","مصطلحات علوم إعدادي","terms",0],["mega5297","مصطلحات لغة عربية ابتدائي","terms",0],["mega5298","مصطلحات لغة عربية إعدادي","terms",0],["mega5299","مصطلحات لغة عربية ثانوي","terms",0],["mega5300","مصطلحات إنجليزية مدرسية","terms",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5301","مصطلحات قواعد إنجليزية","terms",0],["mega5302","مصطلحات فرنسية مدرسية","terms",0],["mega5303","مصطلحات دراسات اجتماعية","terms",0],["mega5304","مصطلحات تربية دينية تعليمية","terms",0],["mega5305","مصطلحات فلسفة","terms",0],["mega5306","مصطلحات علم نفس","terms",0],["mega5307","مصطلحات علم اجتماع","terms",0],["mega5308","مصطلحات تاريخ مصر","terms",0],["mega5309","مصطلحات تاريخ إسلامي تعليمي","terms",0],["mega5310","مصطلحات حضارة فرعونية","terms",0],["mega5311","مصطلحات آثار مصرية","terms",0],["mega5312","مصطلحات مذاكرة فعالة","terms",0],["mega5313","مصطلحات مراجعة امتحانات","terms",0],["mega5314","مصطلحات حل مسائل وتمارين","terms",0],["mega5315","مصطلحات كتابة مقال مدرسي","terms",0],["mega5316","مصطلحات بحث مدرسي","terms",0],["mega5317","مصطلحات عرض تقديمي مدرسي","terms",0],["mega5318","مصطلحات تعلم ذاتي","terms",0],["mega5319","مصطلحات تعليم إلكتروني","terms",0],["mega5320","مصطلحات تنظيم دروس خصوصية","terms",0],["mega5321","مصطلحات إدارة الواجبات","terms",0],["mega5322","مصطلحات تركيز وانتباه","terms",0],["mega5323","مصطلحات خرائط ذهنية","terms",0],["mega5324","مصطلحات تلخيص الدروس","terms",0],["mega5325","مصطلحات بطاقات تعليمية","terms",0],["mega5326","مصطلحات اختبارات ذاتية","terms",0],["mega5327","مصطلحات كتابة يوميات","terms",0],["mega5328","مصطلحات تدوين ملاحظات","terms",0],["mega5329","مصطلحات برمجة أطفال","terms",0],["mega5330","مصطلحات مسابقات علمية","terms",0],["mega5331","مصطلحات منح دراسية","terms",0],["mega5332","مصطلحات جامعات وتوجيه","terms",0],["mega5333","مصطلحات تخصصات جامعية","terms",0],["mega5334","مصطلحات دراسة الطب","terms",0],["mega5335","مصطلحات دراسة الهندسة","terms",0],["mega5336","مصطلحات دراسة القانون","terms",3],["mega5337","مصطلحات دراسة التجارة","terms",2],["mega5338","مصطلحات دراسة الآداب","terms",0],["mega5339","مصطلحات التفاضل والتكامل المدرسي","terms",0],["mega5340","مصطلحات إحصاء مدرسي","terms",0],["mega5341","مصطلحات الهندسة المدرسية","terms",0],["mega5342","مصطلحات الدراجات الكهربائية","terms",0],["mega5343","أخطاء شائعة في السكوتر الكهربائي","mistakes",0],["mega5344","أخطاء شائعة في مترو الأنفاق","mistakes",0],["mega5345","أخطاء شائعة في الأتوبيسات","mistakes",0],["mega5346","أخطاء شائعة في الترام","mistakes",0],["mega5347","أخطاء شائعة في السفن","mistakes",0],["mega5348","أخطاء شائعة في الغواصات","mistakes",0],["mega5349","أخطاء شائعة في الطائرات الشراعية","mistakes",0],["mega5350","أخطاء شائعة في المنطاد","mistakes",0],["mega5351","أخطاء شائعة في الصواريخ","mistakes",0],["mega5352","أخطاء شائعة في المركبات الفضائية","mistakes",0],["mega5353","أخطاء شائعة في الشاحنات","mistakes",0],["mega5354","أخطاء شائعة في الجرارات الزراعية","mistakes",0],["mega5355","أخطاء شائعة في الرافعات","mistakes",0],["mega5356","أخطاء شائعة في الحفارات","mistakes",0],["mega5357","أخطاء شائعة في السيارات الهجينة","mistakes",0],["mega5358","أخطاء شائعة في إطارات السيارات","mistakes",0],["mega5359","أخطاء شائعة في محركات السيارات","mistakes",0],["mega5360","أخطاء شائعة في الوقود","mistakes",0],["mega5361","أخطاء شائعة في محطات الوقود","mistakes",0],["mega5362","أخطاء شائعة في الطرق السريعة","mistakes",0],["mega5363","أخطاء شائعة في الجسور","mistakes",0],["mega5364","أخطاء شائعة في الأنفاق","mistakes",0],["mega5365","أخطاء شائعة في الموانئ","mistakes",0],["mega5366","أخطاء شائعة في المطارات","mistakes",0],["mega5367","أخطاء شائعة في المدن","mistakes",0],["mega5368","أخطاء شائعة في القرى","mistakes",0],["mega5369","أخطاء شائعة في الأسواق","mistakes",0],["mega5370","أخطاء شائعة في المولات","mistakes",0],["mega5371","أخطاء شائعة في المكتبات","mistakes",0],["mega5372","أخطاء شائعة في أماكن المدارس","mistakes",0],["mega5373","أخطاء شائعة في أماكن المستشفيات","mistakes",0],["mega5374","أخطاء شائعة في عمارة المساجد","mistakes",0],["mega5375","أخطاء شائعة في عمارة الكنائس","mistakes",0],["mega5376","أخطاء شائعة في القلاع","mistakes",0],["mega5377","أخطاء شائعة في الأهرامات","mistakes",0],["mega5378","أخطاء شائعة في المعابد الأثرية","mistakes",0],["mega5379","أخطاء شائعة في حدائق الحيوان","mistakes",0],["mega5380","أخطاء شائعة في الشلالات","mistakes",0],["mega5381","أخطاء شائعة في الكهوف","mistakes",0],["mega5382","أخطاء شائعة في القطب الشمالي","mistakes",0],["mega5383","أخطاء شائعة في القطب الجنوبي","mistakes",0],["mega5384","أخطاء شائعة في جمع الطوابع","mistakes",0],["mega5385","أخطاء شائعة في جمع العملات","mistakes",2],["mega5386","أخطاء شائعة في طي الورق كهواية","mistakes",0],["mega5387","أخطاء شائعة في ألغاز البازل","mistakes",0],["mega5388","أخطاء شائعة في الألعاب اللوحية","mistakes",0],["mega5389","أخطاء شائعة في النماذج المصغرة","mistakes",0],["mega5390","أخطاء شائعة في جمع البطاقات البريدية","mistakes",0],["mega5391","أخطاء شائعة في الكريكيت","mistakes",0],["mega5392","أخطاء شائعة في الرغبي","mistakes",0],["mega5393","أخطاء شائعة في هوكي الجليد","mistakes",0],["mega5394","أخطاء شائعة في هوكي الميدان","mistakes",0],["mega5395","أخطاء شائعة في الجمباز","mistakes",0],["mega5396","أخطاء شائعة في المصارعة","mistakes",0],["mega5397","أخطاء شائعة في الجودو","mistakes",0],["mega5398","أخطاء شائعة في التايكوندو","mistakes",0],["mega5399","أخطاء شائعة في الغوص","mistakes",0],["mega5400","أخطاء شائعة في التجديف","mistakes",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5401","أخطاء شائعة في ألعاب القوى","mistakes",0],["mega5402","أخطاء شائعة في الترايثلون","mistakes",0],["mega5403","أخطاء شائعة في البيسبول","mistakes",0],["mega5404","أخطاء شائعة في كرة القدم الأمريكية","mistakes",0],["mega5405","أخطاء شائعة في اللاكروس","mistakes",0],["mega5406","أخطاء شائعة في الدومينو","mistakes",0],["mega5407","أخطاء شائعة في طاولة الزهر","mistakes",0],["mega5408","أخطاء شائعة في الكوتشينة","mistakes",0],["mega5409","أخطاء شائعة في الكلمات المتقاطعة","mistakes",0],["mega5410","أخطاء شائعة في مكعب روبيك","mistakes",0],["mega5411","أخطاء شائعة في تنظيف المنزل","mistakes",0],["mega5412","أخطاء شائعة في تنظيم وترتيب البيت","mistakes",0],["mega5413","أخطاء شائعة في الديكور الداخلي","mistakes",0],["mega5414","أخطاء شائعة في السباكة","mistakes",0],["mega5415","أخطاء شائعة في الكهرباء المنزلية","mistakes",0],["mega5416","أخطاء شائعة في النجارة","mistakes",0],["mega5417","أخطاء شائعة في الحدادة واللحام","mistakes",0],["mega5418","أخطاء شائعة في التكييف والتبريد","mistakes",0],["mega5419","أخطاء شائعة في الأجهزة المنزلية","mistakes",0],["mega5420","أخطاء شائعة في غسيل وكي الملابس","mistakes",0],["mega5421","أخطاء شائعة في التخزين والتعبئة","mistakes",0],["mega5422","أخطاء شائعة في نقل العفش","mistakes",0],["mega5423","أخطاء شائعة في أمن المنزل","mistakes",0],["mega5424","أخطاء شائعة في إضاءة المنزل","mistakes",0],["mega5425","أخطاء شائعة في الستائر والمفروشات","mistakes",0],["mega5426","أخطاء شائعة في السجاد","mistakes",0],["mega5427","أخطاء شائعة في تصميم المطابخ","mistakes",0],["mega5428","أخطاء شائعة في تجديد الحمامات","mistakes",0],["mega5429","أخطاء شائعة في البلكونة والنباتات الداخلية","mistakes",0],["mega5430","أخطاء شائعة في العزل الحراري والصوتي","mistakes",0],["mega5431","أخطاء شائعة في الحلويات","mistakes",0],["mega5432","وصفات المخبوزات والعجائن","cooking",0],["mega5433","وصفات التوابل والبهارات","cooking",0],["mega5434","وصفات حفظ الأغذية","cooking",0],["mega5435","وصفات المطبخ الصحي","cooking",0],["mega5436","وصفات وصفات الأطفال","cooking",0],["mega5437","وصفات الشواء والمشويات","cooking",0],["mega5438","وصفات الأسماك والمأكولات البحرية","cooking",0],["mega5439","وصفات اللحوم","cooking",0],["mega5440","وصفات الخضار والفاكهة","cooking",0],["mega5441","وصفات الأجبان والألبان","cooking",0],["mega5442","وصفات البيض","cooking",0],["mega5443","وصفات الأرز والمكرونة","cooking",0],["mega5444","وصفات الشوربات","cooking",0],["mega5445","وصفات السلطات","cooking",0],["mega5446","وصفات الصوصات","cooking",0],["mega5447","وصفات البيتزا","cooking",0],["mega5448","وصفات البرجر والساندويتشات","cooking",0],["mega5449","وصفات الآيس كريم","cooking",0],["mega5450","وصفات الشوكولاتة","cooking",0],["mega5451","متابعة الأسنان توعية","health",1],["mega5452","متابعة العيون توعية","health",1],["mega5453","متابعة النوم توعية","health",1],["mega5454","متابعة التغذية توعية","health",1],["mega5455","متابعة الفيتامينات والمعادن توعية","health",1],["mega5456","متابعة ضغط الدم توعية","health",1],["mega5457","متابعة السكري توعية","health",1],["mega5458","متابعة الصحة النفسية توعية","health",1],["mega5459","متابعة الحمل والرضاعة توعية","health",1],["mega5460","متابعة كبار السن توعية","health",1],["mega5461","متابعة اللقاحات توعية","health",1],["mega5462","متابعة الحساسية توعية","health",1],["mega5463","متابعة آلام الظهر توعية","health",1],["mega5464","متابعة الصداع توعية","health",1],["mega5465","متابعة الهضم والمعدة توعية","health",1],["mega5466","متابعة صحة القلب توعية","health",1],["mega5467","متابعة التنفس والربو توعية","health",1],["mega5468","متابعة العظام والمفاصل توعية","health",1],["mega5469","متابعة الإقلاع عن التدخين توعية","health",1],["mega5470","متابعة شرب الماء والترطيب توعية","health",1],["mega5471","مقارنة في الفيزياء","compare",0],["mega5472","مقارنة في الكيمياء","compare",0],["mega5473","مقارنة في الترجمة","compare",0],["mega5474","مقارنة في الصحافة والإعلام","compare",0],["mega5475","مقارنة في التسويق","compare",0],["mega5476","مقارنة في المبيعات","compare",2],["mega5477","مقارنة في المحاسبة","compare",2],["mega5478","مقارنة في إدارة المشاريع","compare",0],["mega5479","مقارنة في الموارد البشرية","compare",0],["mega5480","مقارنة في خدمة العملاء","compare",0],["mega5481","مقارنة في اللوجستيات والشحن","compare",0],["mega5482","مقارنة في التأمين","compare",2],["mega5483","مقارنة في البنوك","compare",2],["mega5484","مقارنة في الاستثمار","compare",2],["mega5485","مقارنة في التجارة الإلكترونية","compare",2],["mega5486","مقارنة في الإعلانات","compare",0],["mega5487","مقارنة في الهوية البصرية والبراندنج","compare",0],["mega5488","مقارنة في التسعير","compare",2],["mega5489","مقارنة في المخزون والمستودعات","compare",2],["mega5490","مقارنة في العمل الحر فريلانس","compare",0],["mega5491","أنواع الذكاء الاصطناعي","types",0],["mega5492","أنواع الروبوتات","types",0],["mega5493","أنواع الشبكات والإنترنت","types",0],["mega5494","أنواع الأمن السيبراني","types",0],["mega5495","أنواع تحليل البيانات","types",0],["mega5496","أنواع مونتاج الفيديو","types",0],["mega5497","أنواع هندسة الصوت","types",0],["mega5498","أنواع الطباعة ثلاثية الأبعاد","types",0],["mega5499","أنواع الطاقة الشمسية","types",0],["mega5500","أنواع الموتوسيكلات","types",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5501","أنواع الطيران والطائرات","types",0],["mega5502","أنواع الأقمار الصناعية","types",0],["mega5503","أنواع تطبيقات الموبايل","types",0],["mega5504","أنواع ألعاب الفيديو","types",0],["mega5505","أنواع الواقع الافتراضي","types",0],["mega5506","أنواع البلوك تشين","types",0],["mega5507","أنواع الحوسبة السحابية","types",0],["mega5508","أنواع إنترنت الأشياء","types",0],["mega5509","أنواع البطاريات والشحن","types",0],["mega5510","أنواع القطط","types",0],["mega5511","خطة تعلم الكلاب","plan",0],["mega5512","خطة تعلم الأشجار والغابات","plan",0],["mega5513","خطة تعلم الورد والزهور","plan",0],["mega5514","خطة تعلم البحار والمحيطات","plan",0],["mega5515","خطة تعلم الجبال","plan",0],["mega5516","خطة تعلم الصحراء","plan",0],["mega5517","خطة تعلم الأنهار والبحيرات","plan",0],["mega5518","خطة تعلم البراكين والزلازل","plan",0],["mega5519","خطة تعلم إعادة التدوير","plan",0],["mega5520","خطة تعلم حماية الحياة البرية","plan",0],["mega5521","خطة تعلم الحشرات","plan",0],["mega5522","خطة تعلم الثعابين والزواحف","plan",0],["mega5523","خطة تعلم الطيور البرية","plan",0],["mega5524","خطة تعلم الحيتان والدلافين","plan",0],["mega5525","خطة تعلم الجمال","plan",0],["mega5526","خطة تعلم الأغنام والماعز","plan",0],["mega5527","خطة تعلم الأبقار والجاموس","plan",0],["mega5528","خطة تعلم الأرانب","plan",0],["mega5529","خطة تعلم الحمام","plan",0],["mega5530","خطة تعلم الغناء والطرب","plan",0],["mega5531","خطة تعلم العود","plan",0],["mega5532","خطة تعلم البيانو","plan",0],["mega5533","خطة تعلم الكمان","plan",0],["mega5534","خطة تعلم الجيتار","plan",0],["mega5535","خطة تعلم الطبول والإيقاع","plan",0],["mega5536","خطة تعلم الرقص","plan",0],["mega5537","خطة تعلم التطريز","plan",0],["mega5538","خطة تعلم الكروشيه والتريكو","plan",0],["mega5539","خطة تعلم الفخار والخزف","plan",0],["mega5540","خطة تعلم الزجاج الملون","plan",0],["mega5541","أخطاء شائعة في المجوهرات والإكسسوارات","mistakes",0],["mega5542","أخطاء شائعة في الأزياء والموضة","mistakes",0],["mega5543","أخطاء شائعة في المكياج","mistakes",0],["mega5544","أخطاء شائعة في النحت","mistakes",0],["mega5545","أخطاء شائعة في الألوان المائية","mistakes",0],["mega5546","أخطاء شائعة في الزخرفة الإسلامية","mistakes",0],["mega5547","أخطاء شائعة في العمارة","mistakes",0],["mega5548","أخطاء شائعة في المتاحف","mistakes",0],["mega5549","أخطاء شائعة في الفولكلور والتراث","mistakes",0],["mega5550","أخطاء شائعة في الأمثال الشعبية","mistakes",0],["mega5551","أخطاء شائعة في الحكم والأقوال","mistakes",0],["mega5552","أخطاء شائعة في الدول والعواصم","mistakes",0],["mega5553","أخطاء شائعة في عملات العالم","mistakes",2],["mega5554","أخطاء شائعة في أعلام الدول","mistakes",0],["mega5555","أخطاء شائعة في الاختراعات والمخترعون","mistakes",0],["mega5556","أخطاء شائعة في العلماء والمفكرون","mistakes",0],["mega5557","أخطاء شائعة في المعلومات العامة","mistakes",0],["mega5558","أخطاء شائعة في الفنادق والضيافة","mistakes",0],["mega5559","أخطاء شائعة في الخرائط والملاحة","mistakes",0],["mega5560","أخطاء شائعة في الحدائق والمتنزهات","mistakes",0],["mega5561","أخطاء شائعة في الشواطئ","mistakes",0],["mega5562","أخطاء شائعة في الرحلات البرية","mistakes",0],["mega5563","أخطاء شائعة في الزواج والخطوبة","mistakes",0],["mega5564","أخطاء شائعة في الهدايا","mistakes",0],["mega5565","أخطاء شائعة في الآداب والإتيكيت","mistakes",0],["mega5566","أخطاء شائعة في التواصل والعلاقات","mistakes",0],["mega5567","أخطاء شائعة في الصداقة","mistakes",0],["mega5568","أخطاء شائعة في الجيران والمجتمع","mistakes",0],["mega5569","أخطاء شائعة في التطوع والعمل الخيري","mistakes",0],["mega5570","أخطاء شائعة في لغة الجسد","mistakes",0],["mega5571","أخطاء شائعة في حروف وأصوات الأطفال","mistakes",0],["mega5572","أخطاء شائعة في أرقام وحساب الأطفال","mistakes",0],["mega5573","أخطاء شائعة في قصص الأطفال","mistakes",0],["mega5574","أخطاء شائعة في الألعاب التعليمية","mistakes",0],["mega5575","أخطاء شائعة في علوم الأطفال","mistakes",0],["mega5576","أخطاء شائعة في التقويم والمواعيد","mistakes",0],["mega5577","أخطاء شائعة في القياسات وتحويلات الوحدات","mistakes",0],["mega5578","أخطاء شائعة في الألوان وخلطها","mistakes",0],["mega5579","أخطاء شائعة في الرموز والإيموجي","mistakes",0],["mega5580","أخطاء شائعة في اختصارات لوحة المفاتيح","mistakes",0],["mega5581","أخطاء شائعة في الذاكرة والتذكر","mistakes",0],["mega5582","أخطاء شائعة في إدارة الوقت","mistakes",0],["mega5583","أخطاء شائعة في العادات اليومية","mistakes",0],["mega5584","أخطاء شائعة في القراءة السريعة","mistakes",0],["mega5585","أخطاء شائعة في الخطابة والإلقاء","mistakes",0],["mega5586","أخطاء شائعة في التفاوض","mistakes",0],["mega5587","أخطاء شائعة في حل المشكلات","mistakes",0],["mega5588","أخطاء شائعة في التفكير النقدي","mistakes",0],["mega5589","أخطاء شائعة في اليويو","mistakes",0],["mega5590","أخطاء شائعة في الكاراتيه","mistakes",0],["mega5591","أخطاء شائعة في الكونغ فو","mistakes",0],["mega5592","أخطاء شائعة في الأيكيدو","mistakes",0],["mega5593","أخطاء شائعة في المبارزة","mistakes",0],["mega5594","أخطاء شائعة في الرماية الرياضية","mistakes",0],["mega5595","أخطاء شائعة في القفز بالمظلات","mistakes",0],["mega5596","أخطاء شائعة في ركوب الأمواج","mistakes",0],["mega5597","أخطاء شائعة في التزلج على الماء","mistakes",0],["mega5598","أخطاء شائعة في الكرة الطائرة الشاطئية","mistakes",0],["mega5599","أخطاء شائعة في سباق السيارات","mistakes",0],["mega5600","أخطاء شائعة في رالي السيارات","mistakes",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5601","أخطاء شائعة في الكارتينج","mistakes",0],["mega5602","أخطاء شائعة في الملاكمة التايلاندية","mistakes",0],["mega5603","أخطاء شائعة في التزلج اللوحي الثلجي","mistakes",0],["mega5604","أخطاء شائعة في تزلج المنحدرات","mistakes",0],["mega5605","أخطاء شائعة في التزلج الفني","mistakes",0],["mega5606","أخطاء شائعة في الكيرلنج","mistakes",0],["mega5607","أخطاء شائعة في ألعاب الموبا","mistakes",0],["mega5608","أخطاء شائعة في البياثلون","mistakes",0],["mega5609","أخطاء شائعة في كرة الماء","mistakes",0],["mega5610","أخطاء شائعة في الكايت سيرف","mistakes",0],["mega5611","أخطاء شائعة في الألواح الشراعية","mistakes",0],["mega5612","أخطاء شائعة في الكاياك","mistakes",0],["mega5613","أخطاء شائعة في الرافتينج النهري","mistakes",0],["mega5614","أخطاء شائعة في الطيران الشراعي","mistakes",0],["mega5615","أخطاء شائعة في القفز بالحبل المطاطي","mistakes",0],["mega5616","أخطاء شائعة في الباركور","mistakes",0],["mega5617","أخطاء شائعة في السكيت بورد","mistakes",0],["mega5618","أخطاء شائعة في الدراجات الجبلية","mistakes",0],["mega5619","أخطاء شائعة في الملاحة الرياضية","mistakes",0],["mega5620","أخطاء شائعة في الخماسي الحديث","mistakes",0],["mega5621","أخطاء شائعة في الكابادي","mistakes",0],["mega5622","أخطاء شائعة في كرة الصالات","mistakes",0],["mega5623","أخطاء شائعة في لعبة الغو","mistakes",0],["mega5624","أخطاء شائعة في الماهجونغ","mistakes",0],["mega5625","أخطاء شائعة في السكرابل","mistakes",0],["mega5626","أخطاء شائعة في الضامة","mistakes",0],["mega5627","أخطاء شائعة في المنقلة","mistakes",0],["mega5628","يوم عمل الكاروم","workday",0],["mega5629","يوم عمل البيكلبول","workday",0],["mega5630","يوم عمل النتبول","workday",0],["mega5631","يوم عمل كرة المراوغة","workday",0],["mega5632","يوم عمل الألتميت فريسبي","workday",0],["mega5633","يوم عمل لعبة البريدج","workday",0],["mega5634","يوم عمل التيك بول","workday",0],["mega5635","يوم عمل مصارعة السومو","workday",0],["mega5636","يوم عمل الكابويرا","workday",0],["mega5637","يوم عمل الكيك بوكسينج","workday",0],["mega5638","يوم عمل الجيو جيتسو البرازيلي","workday",0],["mega5639","يوم عمل سباق الدرون","workday",0],["mega5640","يوم عمل المهندس المدني","workday",0],["mega5641","يوم عمل المحامي","workday",3],["mega5642","يوم عمل القاضي","workday",3],["mega5643","يوم عمل الصيدلي","workday",0],["mega5644","يوم عمل الممرض","workday",0],["mega5645","يوم عمل الطبيب البيطري","workday",0],["mega5646","يوم عمل المعلم","workday",0],["mega5647","يوم عمل الأستاذ الجامعي","workday",0],["mega5648","يوم عمل المخرج","workday",0],["mega5649","يوم عمل الممثل","workday",0],["mega5650","يوم عمل كاتب السيناريو","workday",0],["mega5651","يوم عمل ميكانيكي السيارات","workday",0],["mega5652","يوم عمل الخياط","workday",0],["mega5653","يوم عمل الحلاق","workday",0],["mega5654","يوم عمل الشيف","workday",0],["mega5655","يوم عمل النادل","workday",0],["mega5656","يوم عمل سائق التاكسي","workday",0],["mega5657","يوم عمل الطيار","workday",0],["mega5658","يوم عمل مضيف الطيران","workday",0],["mega5659","يوم عمل البحار","workday",0],["mega5660","يوم عمل المزارع","workday",0],["mega5661","يوم عمل صياد السمك","workday",0],["mega5662","يوم عمل أمين المكتبة","workday",0],["mega5663","يوم عمل الأرشيفي","workday",0],["mega5664","يوم عمل المرشد السياحي","workday",0],["mega5665","يوم عمل المدرب الرياضي","workday",0],["mega5666","يوم عمل الحكم الرياضي","workday",0],["mega5667","يوم عمل الشرطي","workday",3],["mega5668","يوم عمل رجل الإطفاء","workday",0],["mega5669","يوم عمل المسعف","workday",0],["mega5670","يوم عمل مهندس البرمجيات","workday",0],["mega5671","يوم عمل مصمم الجرافيك","workday",0],["mega5672","يوم عمل مدير المنتج","workday",0],["mega5673","يوم عمل رائد الأعمال","workday",0],["mega5674","يوم عمل الصائغ","workday",0],["mega5675","يوم عمل الإسكافي","workday",0],["mega5676","أنواع المنجد","types",0],["mega5677","أنواع دهان المباني","types",0],["mega5678","أنواع عامل البناء","types",0],["mega5679","أنواع مهندس الطرق","types",0],["mega5680","أنواع مهندس الكهرباء","types",0],["mega5681","أنواع مهندس الميكانيكا","types",0],["mega5682","أنواع الجيولوجي","types",0],["mega5683","أنواع عالم الآثار","types",0],["mega5684","أنواع المؤرخ","types",0],["mega5685","أنواع الفيلسوف","types",0],["mega5686","أنواع حرفي الزجاج","types",0],["mega5687","أنواع فني الكهرباء الصناعية","types",0],["mega5688","أنواع المساح","types",0],["mega5689","أنواع الجزار","types",0],["mega5690","أنواع الأسود","types",0],["mega5691","أنواع النمور","types",0],["mega5692","أنواع الفهود","types",0],["mega5693","أنواع الأفيال","types",0],["mega5694","أنواع الزرافات","types",0],["mega5695","أنواع الحمير الوحشية","types",0],["mega5696","أنواع أفراس النهر","types",0],["mega5697","أنواع وحيد القرن","types",0],["mega5698","أنواع الغوريلا","types",0],["mega5699","أنواع الشمبانزي","types",0],["mega5700","أنواع الكنغر","types",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5701","أنواع الكوالا","types",0],["mega5702","أنواع الباندا العملاقة","types",0],["mega5703","أنواع الدببة القطبية","types",0],["mega5704","أنواع الذئاب","types",0],["mega5705","أنواع الثعالب","types",0],["mega5706","أنواع السناجب","types",0],["mega5707","أنواع القنافذ","types",0],["mega5708","أنواع الخفافيش","types",0],["mega5709","أنواع البوم","types",0],["mega5710","أنواع النسور والعقبان","types",0],["mega5711","أنواع الصقور","types",0],["mega5712","أنواع البطاريق","types",0],["mega5713","أنواع النعام","types",0],["mega5714","أنواع الطواويس","types",0],["mega5715","أنواع الببغاوات","types",0],["mega5716","أنواع البط","types",0],["mega5717","أنواع الإوز","types",0],["mega5718","أنواع الديك الرومي","types",0],["mega5719","أنواع الحمير","types",0],["mega5720","أنواع البغال","types",0],["mega5721","أنواع الغزلان","types",0],["mega5722","أنواع الوعول والماعز الجبلي","types",0],["mega5723","أنواع اللاما","types",0],["mega5724","أنواع الألبكة","types",0],["mega5725","أنواع الرنة","types",0],["mega5726","أنواع الموس","types",0],["mega5727","أنواع القنادس","types",0],["mega5728","أنواع ثعالب الماء","types",0],["mega5729","أنواع السلاحف البحرية","types",0],["mega5730","أنواع التماسيح","types",0],["mega5731","أنواع الضفادع","types",0],["mega5732","أنواع الأخطبوط","types",0],["mega5733","أنواع الحبار","types",0],["mega5734","أنواع قناديل البحر","types",0],["mega5735","أنواع نجوم البحر","types",0],["mega5736","أنواع أحصنة البحر","types",0],["mega5737","أنواع القروش","types",0],["mega5738","أنواع الدلافين","types",0],["mega5739","أنواع القرود","types",0],["mega5740","أنواع القمح","types",0],["mega5741","وصفات الذرة","cooking",0],["mega5742","وصفات القطن","cooking",0],["mega5743","وصفات قصب السكر","cooking",0],["mega5744","وصفات بنجر السكر","cooking",0],["mega5745","وصفات البطاطس","cooking",0],["mega5746","وصفات الطماطم","cooking",0],["mega5747","وصفات الخيار","cooking",0],["mega5748","وصفات الباذنجان","cooking",0],["mega5749","وصفات الفلفل","cooking",0],["mega5750","وصفات البصل","cooking",0],["mega5751","وصفات الثوم","cooking",0],["mega5752","وصفات الجزر","cooking",0],["mega5753","وصفات الخس","cooking",0],["mega5754","وصفات السبانخ","cooking",0],["mega5755","وصفات البروكلي","cooking",0],["mega5756","وصفات القرنبيط","cooking",0],["mega5757","وصفات الكوسة","cooking",0],["mega5758","وصفات البامية","cooking",0],["mega5759","وصفات الملوخية","cooking",0],["mega5760","وصفات العدس","cooking",0],["mega5761","وصفات الحمص","cooking",0],["mega5762","وصفات الفول","cooking",0],["mega5763","وصفات الفاصوليا","cooking",0],["mega5764","وصفات البازلاء","cooking",0],["mega5765","وصفات التفاح","cooking",0],["mega5766","وصفات الموز","cooking",0],["mega5767","وصفات البرتقال","cooking",0],["mega5768","وصفات الليمون","cooking",0],["mega5769","وصفات العنب","cooking",0],["mega5770","وصفات المانجو","cooking",0],["mega5771","وصفات الفراولة","cooking",0],["mega5772","وصفات البطيخ","cooking",0],["mega5773","وصفات الشمام","cooking",0],["mega5774","وصفات الخوخ","cooking",0],["mega5775","وصفات المشمش","cooking",0],["mega5776","وصفات التين","cooking",0],["mega5777","تعليم الرمان","plan",0],["mega5778","تعليم الزيتون","plan",0],["mega5779","تعليم نخيل التمر","plan",0],["mega5780","تعليم جوز الهند","plan",0],["mega5781","تعليم الأناناس","plan",0],["mega5782","تعليم الكيوي","plan",0],["mega5783","تعليم الأفوكادو","plan",0],["mega5784","تعليم المطبخ المصري","plan",0],["mega5785","تعليم المطبخ الشامي","plan",0],["mega5786","تعليم المطبخ المغربي","plan",0],["mega5787","تعليم المطبخ الإيطالي","plan",0],["mega5788","تعليم المطبخ الياباني","plan",0],["mega5789","تعليم المطبخ الهندي","plan",0],["mega5790","تعليم مصر","plan",0],["mega5791","تعليم السعودية","plan",0],["mega5792","تعليم الإمارات","plan",0],["mega5793","تعليم قطر","plan",0],["mega5794","تعليم الكويت","plan",0],["mega5795","تعليم عُمان","plan",0],["mega5796","تعليم الأردن","plan",0],["mega5797","تعليم لبنان","plan",0],["mega5798","تعليم سوريا","plan",0],["mega5799","تعليم العراق","plan",0],["mega5800","تعليم اليمن","plan",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5801","تعليم فلسطين","plan",0],["mega5802","تعليم المغرب","plan",0],["mega5803","تعليم الجزائر","plan",0],["mega5804","تعليم تونس","plan",0],["mega5805","تعليم ليبيا","plan",0],["mega5806","تعليم السودان","plan",0],["mega5807","تعليم تركيا","plan",0],["mega5808","تعليم إيران","plan",0],["mega5809","تعليم باكستان","plan",0],["mega5810","تعليم الهند","plan",0],["mega5811","تعليم الصين","plan",0],["mega5812","تعليم اليابان","plan",0],["mega5813","تعليم كوريا الجنوبية","plan",0],["mega5814","تعليم إندونيسيا","plan",0],["mega5815","تعليم ماليزيا","plan",0],["mega5816","تعليم تايلاند","plan",0],["mega5817","تعليم فيتنام","plan",0],["mega5818","تعليم الفلبين","plan",0],["mega5819","تعليم أستراليا","plan",0],["mega5820","تعليم نيوزيلندا","plan",0],["mega5821","تعليم الولايات المتحدة","plan",0],["mega5822","تعليم كندا","plan",0],["mega5823","تعليم المكسيك","plan",0],["mega5824","تعليم البرازيل","plan",0],["mega5825","تعليم الأرجنتين","plan",0],["mega5826","تعليم تشيلي","plan",0],["mega5827","قراءة بيرو","vocab",0],["mega5828","قراءة بريطانيا","vocab",0],["mega5829","قراءة فرنسا","vocab",0],["mega5830","قراءة ألمانيا","vocab",0],["mega5831","قراءة إيطاليا","vocab",0],["mega5832","قراءة إسبانيا","vocab",0],["mega5833","قراءة البرتغال","vocab",0],["mega5834","قراءة هولندا","vocab",0],["mega5835","قراءة السويد","vocab",0],["mega5836","قراءة النرويج","vocab",0],["mega5837","قراءة اليونان","vocab",0],["mega5838","قراءة روسيا","vocab",0],["mega5839","قراءة جنوب أفريقيا","vocab",0],["mega5840","قراءة اللغة الإنجليزية","vocab",0],["mega5841","قراءة اللغة الفرنسية","vocab",0],["mega5842","قراءة اللغة الألمانية","vocab",0],["mega5843","قراءة اللغة الإسبانية","vocab",0],["mega5844","قراءة اللغة الإيطالية","vocab",0],["mega5845","قراءة اللغة البرتغالية","vocab",0],["mega5846","قراءة اللغة الروسية","vocab",0],["mega5847","قراءة اللغة الصينية الماندرين","vocab",0],["mega5848","قراءة اللغة اليابانية","vocab",0],["mega5849","قراءة اللغة الكورية","vocab",0],["mega5850","قراءة اللغة الهندية","vocab",0],["mega5851","قراءة اللغة الأوردية","vocab",0],["mega5852","قراءة اللغة الفارسية","vocab",0],["mega5853","قراءة اللغة التركية","vocab",0],["mega5854","قراءة العبرية","vocab",0],["mega5855","قراءة اللغة اليونانية","vocab",0],["mega5856","قراءة اللغة اللاتينية","vocab",0],["mega5857","قراءة اللغة السواحيلية","vocab",0],["mega5858","قراءة اللغة الأمازيغية","vocab",0],["mega5859","قراءة اللغة الكردية","vocab",0],["mega5860","قراءة اللهجة المصرية","vocab",0],["mega5861","قراءة اللهجة الشامية","vocab",0],["mega5862","قراءة اللهجة الخليجية","vocab",0],["mega5863","قراءة اللهجة المغربية","vocab",0],["mega5864","قراءة العربية الفصحى","vocab",0],["mega5865","قراءة النحو العربي","vocab",0],["mega5866","قراءة الصرف العربي","vocab",0],["mega5867","قراءة البلاغة العربية","vocab",0],["mega5868","قراءة عروض الشعر","vocab",0],["mega5869","قراءة الإملاء العربي","vocab",0],["mega5870","قراءة علامات الترقيم","vocab",0],["mega5871","قراءة الأبجدية العربية","vocab",0],["mega5872","قراءة الحروف الصينية هانزي","vocab",0],["mega5873","قراءة الكانجي الياباني","vocab",0],["mega5874","قراءة الهيراغانا","vocab",0],["mega5875","قراءة الكاتاكانا","vocab",0],["mega5876","قراءة الهانغول الكوري","vocab",0],["mega5877","قراءة الأبجدية السيريلية","vocab",0],["mega5878","قراءة لغة الإشارة","vocab",0],["mega5879","قراءة طريقة برايل","vocab",0],["mega5880","قراءة شفرة مورس","vocab",0],["mega5881","قراءة علم الصوتيات","vocab",0],["mega5882","قراءة علم الدلالات","vocab",0],["mega5883","قراءة علم المعاجم","vocab",0],["mega5884","قراءة أصول الكلمات والاشتقاق","vocab",0],["mega5885","قراءة ثنائية اللغة واكتسابها","vocab",0],["mega5886","قراءة محادثة السفر","vocab",0],["mega5887","قراءة المصطلحات الطبية بالإنجليزية","vocab",0],["mega5888","قراءة المصطلحات القانونية","vocab",3],["mega5889","قراءة الكتابة الإبداعية","vocab",0],["mega5890","قراءة رياضيات الجبر","vocab",0],["mega5891","مقارنة في الهندسة الرياضية","compare",0],["mega5892","مقارنة في حساب المثلثات","compare",0],["mega5893","مقارنة في الإحصاء","compare",0],["mega5894","مقارنة في الاحتمالات","compare",0],["mega5895","مقارنة في المنطق الرياضي","compare",0],["mega5896","مقارنة في نظرية الأعداد","compare",0],["mega5897","مقارنة في التفاضل والتكامل","compare",0],["mega5898","مقارنة في الفيزياء الحرارية","compare",0],["mega5899","مقارنة في البصريات","compare",0],["mega5900","مقارنة في الصوتيات الفيزيائية","compare",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega5901","مقارنة في الكهرومغناطيسية","compare",0],["mega5902","مقارنة في النسبية","compare",0],["mega5903","مقارنة في فيزياء الكم","compare",0],["mega5904","مقارنة في الذرة","compare",0],["mega5905","مقارنة في الجزيئات","compare",0],["mega5906","مقارنة في الكيمياء العضوية","compare",0],["mega5907","مقارنة في الكيمياء التحليلية","compare",0],["mega5908","مقارنة في الجدول الدوري","compare",0],["mega5909","مقارنة في الأحماض والقواعد","compare",0],["mega5910","مقارنة في الكيمياء الحيوية","compare",0],["mega5911","مقارنة في الخلية","compare",0],["mega5912","مقارنة في الوراثة","compare",0],["mega5913","مقارنة في التطور توعية علمية","compare",0],["mega5914","مقارنة في التشريح","compare",0],["mega5915","مقارنة في الفسيولوجيا","compare",0],["mega5916","مقارنة في الميكروبيولوجي","compare",0],["mega5917","مقارنة في الفيروسات","compare",0],["mega5918","مقارنة في المناعة","compare",1],["mega5919","مقارنة في علم النبات","compare",0],["mega5920","مقارنة في الجيولوجيا","compare",0],["mega5921","مقارنة في المعادن","compare",0],["mega5922","مقارنة في الصخور","compare",0],["mega5923","مقارنة في علم التربة","compare",0],["mega5924","مقارنة في المناخ","compare",0],["mega5925","مقارنة في الكواكب","compare",0],["mega5926","مقارنة في النجوم","compare",0],["mega5927","مقارنة في المجرات","compare",0],["mega5928","مقارنة في الثقوب السوداء","compare",0],["mega5929","مقارنة في القمر","compare",0],["mega5930","مقارنة في الشمس","compare",0],["mega5931","مقارنة في الكسوف والخسوف","compare",0],["mega5932","مقارنة في الجاذبية","compare",0],["mega5933","مقارنة في الطاقة","compare",0],["mega5934","مقارنة في الحركة والقوى","compare",0],["mega5935","مقارنة في علم الكهرباء","compare",0],["mega5936","مقارنة في المغناطيس","compare",0],["mega5937","مقارنة في الضوء","compare",0],["mega5938","مقارنة في علم الصوت","compare",0],["mega5939","مقارنة في الحرارة","compare",0],["mega5940","مقارنة في الهواتف الذكية","compare",0],["mega5941","مقارنة في الحواسيب المحمولة","compare",0],["mega5942","مقارنة في الأجهزة اللوحية","compare",0],["mega5943","مقارنة في الساعات الذكية","compare",0],["mega5944","مقارنة في السماعات","compare",0],["mega5945","مقارنة في الكاميرات الرقمية","compare",0],["mega5946","مقارنة في الطابعات","compare",0],["mega5947","مقارنة في الماسحات الضوئية","compare",0],["mega5948","مقارنة في الشاشات","compare",0],["mega5949","مقارنة في فأرة الحاسوب","compare",0],["mega5950","مقارنة في وحدات التخزين المحمولة","compare",0],["mega5951","مقارنة في الأقراص الصلبة وSSD","compare",0],["mega5952","مقارنة في ذاكرة رام","compare",0],["mega5953","مقارنة في المعالجات","compare",0],["mega5954","مقارنة في كروت الشاشة","compare",0],["mega5955","مقارنة في اللوحات الأم","compare",0],["mega5956","مقارنة في أنظمة التشغيل","compare",0],["mega5957","مقارنة في ويندوز","compare",0],["mega5958","مقارنة في لينكس","compare",0],["mega5959","مقارنة في أندرويد","compare",0],["mega5960","مقارنة في نظام آيفون iOS","compare",0],["mega5961","مقارنة في المتصفحات","compare",0],["mega5962","مقارنة في البريد الإلكتروني","compare",0],["mega5963","مقارنة في محركات البحث","compare",0],["mega5964","مقارنة في الخرائط الرقمية","compare",0],["mega5965","مقارنة في الدفع الإلكتروني","compare",0],["mega5966","مقارنة في المحافظ الرقمية","compare",0],["mega5967","مقارنة في كلمات المرور","compare",0],["mega5968","مقارنة في النسخ الاحتياطي","compare",0],["mega5969","مقارنة في اجتماعات الفيديو","compare",0],["mega5970","مقارنة في البث المباشر","compare",0],["mega5971","مقارنة في البودكاست التقني","compare",0],["mega5972","مقارنة في تحرير الصور","compare",0],["mega5973","مقارنة في النمذجة ثلاثية الأبعاد","compare",0],["mega5974","مقارنة في الواقع المعزز","compare",0],["mega5975","مقارنة في الطباعة الملونة","compare",0],["mega5976","مقارنة في المدن الذكية","compare",0],["mega5977","مقارنة في السيارات ذاتية القيادة","compare",0],["mega5978","مقارنة في الروبوتات المنزلية","compare",0],["mega5979","مقارنة في الذكاء الاصطناعي التوليدي","compare",0],["mega5980","مقارنة في التعلم الآلي","compare",0],["mega5981","مقارنة في معالجة اللغة الطبيعية","compare",0],["mega5982","مقارنة في الرؤية الحاسوبية","compare",0],["mega5983","مقارنة في البيانات الضخمة","compare",0],["mega5984","مقارنة في الحوسبة الكمومية","compare",0],["mega5985","مقارنة في التلفزيونات الذكية","compare",0],["mega5986","مقارنة في مكبرات الصوت الذكية","compare",0],["mega5987","مقارنة في الشواحن والكابلات","compare",0],["mega5988","مقارنة في البرامج المكتبية","compare",0],["mega5989","مقارنة في تحويل الملفات","compare",0],["mega5990","مقارنة في الثلاجة","compare",0],["mega5991","أخطاء شائعة في غسالة الملابس","mistakes",0],["mega5992","أخطاء شائعة في مجفف الملابس","mistakes",0],["mega5993","أخطاء شائعة في الفرن المنزلي","mistakes",0],["mega5994","أخطاء شائعة في الميكروويف","mistakes",0],["mega5995","أخطاء شائعة في خلاط المطبخ","mistakes",0],["mega5996","أخطاء شائعة في عصارة الفواكه","mistakes",0],["mega5997","أخطاء شائعة في المكنسة الكهربائية","mistakes",0],["mega5998","أخطاء شائعة في مكواة الملابس","mistakes",0],["mega5999","أخطاء شائعة في سخان المياه","mistakes",0],["mega6000","أخطاء شائعة في المروحة المنزلية","mistakes",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6001","أخطاء شائعة في المدفأة المنزلية","mistakes",0],["mega6002","أخطاء شائعة في المصباح المنزلي","mistakes",0],["mega6003","أخطاء شائعة في الأثاث الخشبي","mistakes",0],["mega6004","أخطاء شائعة في الكنب المنزلي","mistakes",0],["mega6005","أخطاء شائعة في الأسرة والمراتب","mistakes",0],["mega6006","أخطاء شائعة في خزائن الملابس","mistakes",0],["mega6007","أخطاء شائعة في الأبواب المنزلية","mistakes",0],["mega6008","أخطاء شائعة في النوافذ المنزلية","mistakes",0],["mega6009","أخطاء شائعة في أقفال الأبواب","mistakes",0],["mega6010","أخطاء شائعة في مفاتيح الأبواب","mistakes",0],["mega6011","أخطاء شائعة في المسامير والبراغي","mistakes",0],["mega6012","أخطاء شائعة في مفك البراغي","mistakes",0],["mega6013","أخطاء شائعة في المثقاب الكهربائي","mistakes",0],["mega6014","أخطاء شائعة في المنشار اليدوي","mistakes",0],["mega6015","أخطاء شائعة في المطرقة","mistakes",0],["mega6016","أخطاء شائعة في مفتاح الربط","mistakes",0],["mega6017","أخطاء شائعة في شريط القياس","mistakes",0],["mega6018","أخطاء شائعة في الميزان المنزلي","mistakes",0],["mega6019","أخطاء شائعة في ساعة الحائط","mistakes",0],["mega6020","أخطاء شائعة في المرآة المنزلية","mistakes",0],["mega6021","أخطاء شائعة في الزجاج المنزلي","mistakes",0],["mega6022","أخطاء شائعة في ورق الحائط","mistakes",0],["mega6023","أخطاء شائعة في الأرضيات المنزلية","mistakes",0],["mega6024","أخطاء شائعة في السيراميك المنزلي","mistakes",0],["mega6025","أخطاء شائعة في الرخام المنزلي","mistakes",0],["mega6026","أخطاء شائعة في أدوات المطبخ","mistakes",0],["mega6027","أخطاء شائعة في سكاكين المطبخ","mistakes",0],["mega6028","أخطاء شائعة في أواني الطبخ","mistakes",0],["mega6029","أخطاء شائعة في أطباق التقديم","mistakes",0],["mega6030","أخطاء شائعة في الأكواب المنزلية","mistakes",0],["mega6031","أخطاء شائعة في الحديقة المنزلية","mistakes",0],["mega6032","أخطاء شائعة في أدوات الحديقة","mistakes",0],["mega6033","أخطاء شائعة في الري المنزلي","mistakes",0],["mega6034","أخطاء شائعة في حمام السباحة المنزلي","mistakes",0],["mega6035","أخطاء شائعة في المصعد المنزلي","mistakes",0],["mega6036","أخطاء شائعة في السلالم المنزلية","mistakes",0],["mega6037","أخطاء شائعة في أسطح المنازل","mistakes",0],["mega6038","أخطاء شائعة في الغلاية الكهربائية","mistakes",0],["mega6039","أخطاء شائعة في محمصة الخبز","mistakes",0],["mega6040","أخطاء شائعة في القانون (آلة موسيقية)","mistakes",3],["mega6041","خطة تعلم الناي","plan",0],["mega6042","خطة تعلم التشيلو","plan",0],["mega6043","خطة تعلم الكونترباص","plan",0],["mega6044","خطة تعلم الهارب","plan",0],["mega6045","خطة تعلم الفلوت","plan",0],["mega6046","خطة تعلم الكلارينيت","plan",0],["mega6047","خطة تعلم الساكسفون","plan",0],["mega6048","خطة تعلم الترومبيت","plan",0],["mega6049","خطة تعلم الأكورديون","plan",0],["mega6050","خطة تعلم الأورغ","plan",0],["mega6051","خطة تعلم المزمار","plan",0],["mega6052","خطة تعلم الرق","plan",0],["mega6053","خطة تعلم الدف","plan",0],["mega6054","خطة تعلم الطبلة","plan",0],["mega6055","خطة تعلم المزهر","plan",0],["mega6056","خطة تعلم الرسم الزيتي","plan",0],["mega6057","خطة تعلم الرسم بالفحم","plan",0],["mega6058","خطة تعلم الرسم بالباستيل","plan",0],["mega6059","خطة تعلم الرسم الرقمي","plan",0],["mega6060","خطة تعلم رسم الأنمي","plan",0],["mega6061","خطة تعلم المانغا","plan",0],["mega6062","خطة تعلم الكاريكاتير","plan",0],["mega6063","خطة تعلم الخط الكوفي","plan",0],["mega6064","خطة تعلم الخط الديواني","plan",0],["mega6065","خطة تعلم الفسيفساء","plan",0],["mega6066","خطة تعلم الزخرفة الخشبية","plan",0],["mega6067","خطة تعلم نحت الخشب","plan",0],["mega6068","خطة تعلم الأوريغامي","plan",0],["mega6069","خطة تعلم قص الورق","plan",0],["mega6070","خطة تعلم صناعة الشموع","plan",0],["mega6071","خطة تعلم صناعة الصابون","plan",0],["mega6072","خطة تعلم الغزل والنسيج","plan",0],["mega6073","خطة تعلم صباغة الأقمشة","plan",0],["mega6074","متابعة الطباعة على القماش توعية","health",1],["mega6075","متابعة المسرح توعية","health",1],["mega6076","متابعة التمثيل توعية","health",1],["mega6077","متابعة الإخراج المسرحي توعية","health",1],["mega6078","متابعة التصوير السينمائي توعية","health",1],["mega6079","متابعة كتابة القصص توعية","health",1],["mega6080","متابعة كتابة الرواية توعية","health",1],["mega6081","متابعة الشعر العامي توعية","health",1],["mega6082","متابعة الربابة توعية","health",1],["mega6083","متابعة البزق توعية","health",1],["mega6084","متابعة الأرغول توعية","health",1],["mega6085","متابعة الترومبون توعية","health",1],["mega6086","متابعة الباسون توعية","health",1],["mega6087","متابعة صناعة الجلود توعية","health",1],["mega6088","متابعة فن الكولاج توعية","health",1],["mega6089","متابعة فن العرائس توعية","health",1],["mega6090","متابعة الجلد توعية","health",1],["mega6091","متابعة الأظافر توعية","health",1],["mega6092","متابعة الأذن توعية","health",1],["mega6093","متابعة الأنف توعية","health",1],["mega6094","متابعة الحلق توعية","health",1],["mega6095","متابعة الرئة توعية","health",1],["mega6096","متابعة الكبد توعية","health",1],["mega6097","متابعة الكلى توعية","health",1],["mega6098","متابعة الأمعاء توعية","health",1],["mega6099","متابعة العضلات توعية","health",1],["mega6100","متابعة الأعصاب توعية","health",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6101","متابعة الدماغ توعية","health",1],["mega6102","متابعة التوتر توعية","health",1],["mega6103","متابعة القلق توعية","health",1],["mega6104","متابعة الاكتئاب توعية","health",1],["mega6105","متابعة الإدمان توعية","health",1],["mega6106","متابعة السمنة توعية","health",1],["mega6107","متابعة النحافة توعية","health",1],["mega6108","متابعة اللياقة القلبية توعية","health",1],["mega6109","متابعة تمارين الإطالة توعية","health",1],["mega6110","متابعة وضعية الجسم توعية","health",1],["mega6111","متابعة آلام الرقبة توعية","health",1],["mega6112","متابعة آلام الكتف توعية","health",1],["mega6113","متابعة آلام الركبة توعية","health",1],["mega6114","متابعة الإصابات الرياضية توعية","health",1],["mega6115","متابعة الحروق توعية","health",1],["mega6116","متابعة الجروح توعية","health",1],["mega6117","متابعة الكسور توعية","health",1],["mega6118","متابعة اللدغات توعية","health",1],["mega6119","متابعة التسمم الغذائي توعية","health",1],["mega6120","متابعة الحمى توعية","health",1],["mega6121","متابعة السعال توعية","health",1],["mega6122","متابعة الزكام توعية","health",1],["mega6123","متابعة الإنفلونزا توعية","health",1],["mega6124","متابعة كورونا توعية","health",1],["mega6125","متابعة ضغط العين توعية","health",1],["mega6126","متابعة السمع توعية","health",1],["mega6127","متابعة اللثة توعية","health",1],["mega6128","متابعة الفم توعية","health",1],["mega6129","متابعة الغدة الدرقية توعية","health",1],["mega6130","متابعة الهرمونات توعية","health",1],["mega6131","متابعة الدورة الشهرية توعية","health",1],["mega6132","متابعة نمو الأطفال توعية","health",1],["mega6133","متابعة المناعة توعية","health",1],["mega6134","متابعة الجهاز البولي والمثانة توعية","health",1],["mega6135","متابعة صحة القدم توعية","health",1],["mega6136","متابعة التوازن والدوخة توعية","health",1],["mega6137","متابعة الأنيميا توعية","health",1],["mega6138","متابعة الكوليسترول توعية","health",1],["mega6139","متابعة التنفس والاسترخاء توعية","health",1],["mega6140","متابعة القانون المدني توعية","health",1],["mega6141","مقارنة في القانون الجنائي","compare",3],["mega6142","مقارنة في قانون العمل","compare",3],["mega6143","مقارنة في العقود","compare",3],["mega6144","مقارنة في قانون الشركات","compare",3],["mega6145","مقارنة في الضرائب","compare",2],["mega6146","مقارنة في الجمارك","compare",3],["mega6147","مقارنة في الملكية الفكرية","compare",0],["mega6148","مقارنة في براءات الاختراع","compare",3],["mega6149","مقارنة في حقوق النشر","compare",3],["mega6150","مقارنة في التحكيم","compare",3],["mega6151","مقارنة في الوساطة","compare",3],["mega6152","مقارنة في المحاكم","compare",3],["mega6153","مقارنة في الإدارة المالية","compare",0],["mega6154","مقارنة في الميزانية الشخصية","compare",2],["mega6155","مقارنة في الادخار","compare",2],["mega6156","مقارنة في القروض","compare",2],["mega6157","مقارنة في بطاقات الائتمان","compare",2],["mega6158","مقارنة في الرهن العقاري","compare",2],["mega6159","مقارنة في السندات","compare",2],["mega6160","مقارنة في صناديق الاستثمار","compare",2],["mega6161","مقارنة في ريادة الأعمال","compare",0],["mega6162","مقارنة في خطة العمل","compare",0],["mega6163","مقارنة في دراسة الجدوى","compare",0],["mega6164","مقارنة في إدارة المخاطر","compare",0],["mega6165","مقارنة في إدارة الجودة","compare",0],["mega6166","مقارنة في الإنتاجية","compare",0],["mega6167","مقارنة في المشتريات","compare",2],["mega6168","مقارنة في العلاقات العامة","compare",0],["mega6169","مقارنة في خدمة ما بعد البيع","compare",0],["mega6170","مقارنة في تحليل السوق","compare",0],["mega6171","مقارنة في تحليل المنافسين","compare",0],["mega6172","مقارنة في المحتوى التسويقي","compare",0],["mega6173","مقارنة في البريد التسويقي","compare",0],["mega6174","مقارنة في إدارة الفرق","compare",0],["mega6175","مقارنة في القيادة","compare",0],["mega6176","مقارنة في اجتماعات العمل","compare",0],["mega6177","مقارنة في السيرة الذاتية","compare",0],["mega6178","مقارنة في العمل عن بعد","compare",0],["mega6179","مقارنة في إدارة المكاتب","compare",0],["mega6180","مقارنة في حماية المستهلك","compare",0],["mega6181","مقارنة في الامتياز التجاري","compare",2],["mega6182","مقارنة في إدارة الأزمات","compare",0],["mega6183","مقارنة في إدارة التغيير","compare",0],["mega6184","مقارنة في إدارة الأداء","compare",0],["mega6185","مقارنة في التدريب والتطوير","compare",0],["mega6186","مقارنة في السلامة المهنية","compare",0],["mega6187","مقارنة في أخلاقيات العمل","compare",0],["mega6188","مقارنة في حوكمة الشركات","compare",0],["mega6189","مقارنة في التخطيط الاستراتيجي","compare",0],["mega6190","مقارنة في رياضيات ابتدائي","compare",0],["mega6191","أسئلة رياضيات إعدادي","questions",0],["mega6192","أسئلة رياضيات ثانوي","questions",0],["mega6193","أسئلة علوم ابتدائي","questions",0],["mega6194","أسئلة علوم إعدادي","questions",0],["mega6195","أسئلة لغة عربية ابتدائي","questions",0],["mega6196","أسئلة لغة عربية إعدادي","questions",0],["mega6197","أسئلة لغة عربية ثانوي","questions",0],["mega6198","أسئلة إنجليزية مدرسية","questions",0],["mega6199","أسئلة قواعد إنجليزية","questions",0],["mega6200","أسئلة فرنسية مدرسية","questions",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6201","أسئلة دراسات اجتماعية","questions",0],["mega6202","أسئلة تربية دينية تعليمية","questions",0],["mega6203","أسئلة فلسفة","questions",0],["mega6204","أسئلة علم نفس","questions",0],["mega6205","أسئلة علم اجتماع","questions",0],["mega6206","أسئلة تاريخ مصر","questions",0],["mega6207","أسئلة تاريخ إسلامي تعليمي","questions",0],["mega6208","أسئلة حضارة فرعونية","questions",0],["mega6209","أسئلة آثار مصرية","questions",0],["mega6210","أسئلة مذاكرة فعالة","questions",0],["mega6211","أسئلة مراجعة امتحانات","questions",0],["mega6212","أسئلة حل مسائل وتمارين","questions",0],["mega6213","أسئلة كتابة مقال مدرسي","questions",0],["mega6214","أسئلة بحث مدرسي","questions",0],["mega6215","أسئلة عرض تقديمي مدرسي","questions",0],["mega6216","أسئلة تعلم ذاتي","questions",0],["mega6217","أسئلة تعليم إلكتروني","questions",0],["mega6218","أسئلة تنظيم دروس خصوصية","questions",0],["mega6219","أسئلة إدارة الواجبات","questions",0],["mega6220","أسئلة تركيز وانتباه","questions",0],["mega6221","أسئلة خرائط ذهنية","questions",0],["mega6222","أسئلة تلخيص الدروس","questions",0],["mega6223","أسئلة بطاقات تعليمية","questions",0],["mega6224","أسئلة اختبارات ذاتية","questions",0],["mega6225","أسئلة كتابة يوميات","questions",0],["mega6226","أسئلة تدوين ملاحظات","questions",0],["mega6227","أسئلة برمجة أطفال","questions",0],["mega6228","أسئلة مسابقات علمية","questions",0],["mega6229","أسئلة منح دراسية","questions",0],["mega6230","أسئلة جامعات وتوجيه","questions",0],["mega6231","أسئلة تخصصات جامعية","questions",0],["mega6232","أسئلة دراسة الطب","questions",0],["mega6233","أسئلة دراسة الهندسة","questions",0],["mega6234","أسئلة دراسة القانون","questions",3],["mega6235","أسئلة دراسة التجارة","questions",2],["mega6236","أسئلة دراسة الآداب","questions",0],["mega6237","أسئلة التفاضل والتكامل المدرسي","questions",0],["mega6238","أسئلة إحصاء مدرسي","questions",0],["mega6239","أسئلة الهندسة المدرسية","questions",0],["mega6240","أسئلة الدراجات الكهربائية","questions",0],["mega6241","مصطلحات السكوتر الكهربائي","terms",0],["mega6242","مصطلحات مترو الأنفاق","terms",0],["mega6243","مصطلحات الأتوبيسات","terms",0],["mega6244","مصطلحات الترام","terms",0],["mega6245","مصطلحات السفن","terms",0],["mega6246","مصطلحات الغواصات","terms",0],["mega6247","مصطلحات الطائرات الشراعية","terms",0],["mega6248","مصطلحات المنطاد","terms",0],["mega6249","مصطلحات الصواريخ","terms",0],["mega6250","مصطلحات المركبات الفضائية","terms",0],["mega6251","مصطلحات الشاحنات","terms",0],["mega6252","مصطلحات الجرارات الزراعية","terms",0],["mega6253","مصطلحات الرافعات","terms",0],["mega6254","مصطلحات الحفارات","terms",0],["mega6255","مصطلحات السيارات الهجينة","terms",0],["mega6256","مصطلحات إطارات السيارات","terms",0],["mega6257","مصطلحات محركات السيارات","terms",0],["mega6258","مصطلحات الوقود","terms",0],["mega6259","مصطلحات محطات الوقود","terms",0],["mega6260","مصطلحات الطرق السريعة","terms",0],["mega6261","مصطلحات الجسور","terms",0],["mega6262","مصطلحات الأنفاق","terms",0],["mega6263","مصطلحات الموانئ","terms",0],["mega6264","مصطلحات المطارات","terms",0],["mega6265","مصطلحات المدن","terms",0],["mega6266","مصطلحات القرى","terms",0],["mega6267","مصطلحات الأسواق","terms",0],["mega6268","مصطلحات المولات","terms",0],["mega6269","مصطلحات المكتبات","terms",0],["mega6270","مصطلحات أماكن المدارس","terms",0],["mega6271","مصطلحات أماكن المستشفيات","terms",0],["mega6272","مصطلحات عمارة المساجد","terms",0],["mega6273","مصطلحات عمارة الكنائس","terms",0],["mega6274","مصطلحات القلاع","terms",0],["mega6275","مصطلحات الأهرامات","terms",0],["mega6276","مصطلحات المعابد الأثرية","terms",0],["mega6277","مصطلحات حدائق الحيوان","terms",0],["mega6278","مصطلحات الشلالات","terms",0],["mega6279","مصطلحات الكهوف","terms",0],["mega6280","مصطلحات الجزر","terms",0],["mega6281","مصطلحات القطب الشمالي","terms",0],["mega6282","مصطلحات القطب الجنوبي","terms",0],["mega6283","مصطلحات جمع الطوابع","terms",0],["mega6284","مصطلحات جمع العملات","terms",2],["mega6285","مصطلحات طي الورق كهواية","terms",0],["mega6286","مصطلحات ألغاز البازل","terms",0],["mega6287","مصطلحات الألعاب اللوحية","terms",0],["mega6288","مصطلحات النماذج المصغرة","terms",0],["mega6289","مصطلحات جمع البطاقات البريدية","terms",0],["mega6290","خطة تعلم الكريكيت","plan",0],["mega6291","خطة تعلم الرغبي","plan",0],["mega6292","خطة تعلم هوكي الجليد","plan",0],["mega6293","خطة تعلم هوكي الميدان","plan",0],["mega6294","خطة تعلم الجمباز","plan",0],["mega6295","خطة تعلم المصارعة","plan",0],["mega6296","خطة تعلم الجودو","plan",0],["mega6297","خطة تعلم التايكوندو","plan",0],["mega6298","خطة تعلم الغوص","plan",0],["mega6299","خطة تعلم التجديف","plan",0],["mega6300","خطة تعلم ألعاب القوى","plan",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6301","خطة تعلم الترايثلون","plan",0],["mega6302","خطة تعلم البيسبول","plan",0],["mega6303","خطة تعلم كرة القدم الأمريكية","plan",0],["mega6304","خطة تعلم اللاكروس","plan",0],["mega6305","خطة تعلم الدومينو","plan",0],["mega6306","خطة تعلم طاولة الزهر","plan",0],["mega6307","خطة تعلم الكوتشينة","plan",0],["mega6308","خطة تعلم الكلمات المتقاطعة","plan",0],["mega6309","خطة تعلم مكعب روبيك","plan",0],["mega6310","أدوات تنظيف المنزل","equipment",0],["mega6311","أدوات تنظيم وترتيب البيت","equipment",0],["mega6312","أدوات الديكور الداخلي","equipment",0],["mega6313","أدوات السباكة","equipment",0],["mega6314","أدوات الكهرباء المنزلية","equipment",0],["mega6315","أدوات النجارة","equipment",0],["mega6316","أدوات الحدادة واللحام","equipment",0],["mega6317","أدوات التكييف والتبريد","equipment",0],["mega6318","أدوات الأجهزة المنزلية","equipment",0],["mega6319","أدوات غسيل وكي الملابس","equipment",0],["mega6320","أدوات التخزين والتعبئة","equipment",0],["mega6321","أدوات نقل العفش","equipment",0],["mega6322","أدوات أمن المنزل","equipment",0],["mega6323","أدوات إضاءة المنزل","equipment",0],["mega6324","أدوات الستائر والمفروشات","equipment",0],["mega6325","أدوات السجاد","equipment",0],["mega6326","أدوات تصميم المطابخ","equipment",0],["mega6327","أدوات تجديد الحمامات","equipment",0],["mega6328","أدوات البلكونة والنباتات الداخلية","equipment",0],["mega6329","أدوات العزل الحراري والصوتي","equipment",0],["mega6330","أدوات الحلويات","equipment",0],["mega6331","سلامة المخبوزات والعجائن","safety",0],["mega6332","سلامة التوابل والبهارات","safety",0],["mega6333","سلامة حفظ الأغذية","safety",0],["mega6334","سلامة المطبخ الصحي","safety",0],["mega6335","سلامة وصفات الأطفال","safety",0],["mega6336","سلامة الشواء والمشويات","safety",0],["mega6337","سلامة الأسماك والمأكولات البحرية","safety",0],["mega6338","سلامة اللحوم","safety",0],["mega6339","سلامة الخضار والفاكهة","safety",0],["mega6340","سلامة الأجبان والألبان","safety",0],["mega6341","سلامة البيض","safety",0],["mega6342","سلامة الأرز والمكرونة","safety",0],["mega6343","سلامة الشوربات","safety",0],["mega6344","سلامة السلطات","safety",0],["mega6345","سلامة الصوصات","safety",0],["mega6346","سلامة البيتزا","safety",0],["mega6347","سلامة البرجر والساندويتشات","safety",0],["mega6348","سلامة الآيس كريم","safety",0],["mega6349","سلامة الشوكولاتة","safety",0],["mega6350","تغذية الأسنان توعية","food",1],["mega6351","تغذية العيون توعية","food",1],["mega6352","تغذية النوم توعية","food",1],["mega6353","تغذية التغذية توعية","food",1],["mega6354","تغذية الفيتامينات والمعادن توعية","food",1],["mega6355","تغذية ضغط الدم توعية","food",1],["mega6356","تغذية السكري توعية","food",1],["mega6357","تغذية الصحة النفسية توعية","food",1],["mega6358","تغذية الحمل والرضاعة توعية","food",1],["mega6359","تغذية كبار السن توعية","food",1],["mega6360","تغذية اللقاحات توعية","food",1],["mega6361","تغذية الحساسية توعية","food",1],["mega6362","تغذية آلام الظهر توعية","food",1],["mega6363","تغذية الصداع توعية","food",1],["mega6364","تغذية الهضم والمعدة توعية","food",1],["mega6365","تغذية صحة القلب توعية","food",1],["mega6366","تغذية التنفس والربو توعية","food",1],["mega6367","تغذية العظام والمفاصل توعية","food",1],["mega6368","تغذية الإقلاع عن التدخين توعية","food",1],["mega6369","تغذية شرب الماء والترطيب توعية","food",1],["mega6370","أمان الفيزياء توعية","safety",0],["mega6371","أمان الكيمياء توعية","safety",0],["mega6372","أمان الترجمة توعية","safety",0],["mega6373","أمان الصحافة والإعلام توعية","safety",0],["mega6374","أمان التسويق توعية","safety",0],["mega6375","أمان المبيعات توعية","safety",2],["mega6376","أمان المحاسبة توعية","safety",2],["mega6377","أمان إدارة المشاريع توعية","safety",0],["mega6378","أمان الموارد البشرية توعية","safety",0],["mega6379","أمان خدمة العملاء توعية","safety",0],["mega6380","أمان اللوجستيات والشحن توعية","safety",0],["mega6381","أمان التأمين توعية","safety",2],["mega6382","أمان البنوك توعية","safety",2],["mega6383","أمان الاستثمار توعية","safety",2],["mega6384","أمان التجارة الإلكترونية توعية","safety",2],["mega6385","أمان الإعلانات توعية","safety",0],["mega6386","أمان الهوية البصرية والبراندنج توعية","safety",0],["mega6387","أمان التسعير توعية","safety",2],["mega6388","أمان المخزون والمستودعات توعية","safety",2],["mega6389","أمان العمل الحر فريلانس توعية","safety",0],["mega6390","بيئة الذكاء الاصطناعي","habitat",0],["mega6391","بيئة الروبوتات","habitat",0],["mega6392","بيئة الشبكات والإنترنت","habitat",0],["mega6393","بيئة الأمن السيبراني","habitat",0],["mega6394","بيئة تحليل البيانات","habitat",0],["mega6395","بيئة مونتاج الفيديو","habitat",0],["mega6396","بيئة هندسة الصوت","habitat",0],["mega6397","بيئة الطباعة ثلاثية الأبعاد","habitat",0],["mega6398","بيئة الطاقة الشمسية","habitat",0],["mega6399","بيئة الموتوسيكلات","habitat",0],["mega6400","بيئة الطيران والطائرات","habitat",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6401","بيئة الأقمار الصناعية","habitat",0],["mega6402","بيئة تطبيقات الموبايل","habitat",0],["mega6403","بيئة ألعاب الفيديو","habitat",0],["mega6404","بيئة الواقع الافتراضي","habitat",0],["mega6405","بيئة البلوك تشين","habitat",0],["mega6406","بيئة الحوسبة السحابية","habitat",0],["mega6407","بيئة إنترنت الأشياء","habitat",0],["mega6408","بيئة البطاريات والشحن","habitat",0],["mega6409","بيئة القطط","habitat",0],["mega6410","أعمال مشهورة في الكلاب","art",0],["mega6411","أعمال مشهورة في الأشجار والغابات","art",0],["mega6412","أعمال مشهورة في الورد والزهور","art",0],["mega6413","أعمال مشهورة في البحار والمحيطات","art",0],["mega6414","أعمال مشهورة في الجبال","art",0],["mega6415","أعمال مشهورة في الصحراء","art",0],["mega6416","أعمال مشهورة في الأنهار والبحيرات","art",0],["mega6417","أعمال مشهورة في البراكين والزلازل","art",0],["mega6418","أعمال مشهورة في إعادة التدوير","art",0],["mega6419","أعمال مشهورة في حماية الحياة البرية","art",0],["mega6420","أعمال مشهورة في الحشرات","art",0],["mega6421","أعمال مشهورة في الثعابين والزواحف","art",0],["mega6422","أعمال مشهورة في الطيور البرية","art",0],["mega6423","أعمال مشهورة في الحيتان والدلافين","art",0],["mega6424","أعمال مشهورة في الجمال","art",0],["mega6425","أعمال مشهورة في الأغنام والماعز","art",0],["mega6426","أعمال مشهورة في الأبقار والجاموس","art",0],["mega6427","أعمال مشهورة في الأرانب","art",0],["mega6428","أعمال مشهورة في الحمام","art",0],["mega6429","أعمال مشهورة في الغناء والطرب","art",0],["mega6430","أعمال مشهورة في العود","art",0],["mega6431","أعمال مشهورة في البيانو","art",0],["mega6432","أعمال مشهورة في الكمان","art",0],["mega6433","أعمال مشهورة في الجيتار","art",0],["mega6434","أعمال مشهورة في الطبول والإيقاع","art",0],["mega6435","أعمال مشهورة في الرقص","art",0],["mega6436","أعمال مشهورة في التطريز","art",0],["mega6437","أعمال مشهورة في الكروشيه والتريكو","art",0],["mega6438","أعمال مشهورة في الفخار والخزف","art",0],["mega6439","أعمال مشهورة في الزجاج الملون","art",0],["mega6440","خطة تعلم المجوهرات والإكسسوارات","plan",0],["mega6441","خطة تعلم الأزياء والموضة","plan",0],["mega6442","خطة تعلم المكياج","plan",0],["mega6443","خطة تعلم النحت","plan",0],["mega6444","خطة تعلم الألوان المائية","plan",0],["mega6445","خطة تعلم الزخرفة الإسلامية","plan",0],["mega6446","خطة تعلم العمارة","plan",0],["mega6447","خطة تعلم المتاحف","plan",0],["mega6448","خطة تعلم الفولكلور والتراث","plan",0],["mega6449","خطة تعلم الأمثال الشعبية","plan",0],["mega6450","خطة تعلم الحكم والأقوال","plan",0],["mega6451","خطة تعلم الدول والعواصم","plan",0],["mega6452","خطة تعلم عملات العالم","plan",2],["mega6453","خطة تعلم أعلام الدول","plan",0],["mega6454","خطة تعلم الاختراعات والمخترعون","plan",0],["mega6455","خطة تعلم العلماء والمفكرون","plan",0],["mega6456","خطة تعلم المعلومات العامة","plan",0],["mega6457","خطة تعلم الفنادق والضيافة","plan",0],["mega6458","خطة تعلم الخرائط والملاحة","plan",0],["mega6459","خطة تعلم الحدائق والمتنزهات","plan",0],["mega6460","خطة تعلم الشواطئ","plan",0],["mega6461","خطة تعلم الرحلات البرية","plan",0],["mega6462","خطة تعلم الزواج والخطوبة","plan",0],["mega6463","خطة تعلم الهدايا","plan",0],["mega6464","خطة تعلم الآداب والإتيكيت","plan",0],["mega6465","خطة تعلم التواصل والعلاقات","plan",0],["mega6466","خطة تعلم الصداقة","plan",0],["mega6467","خطة تعلم الجيران والمجتمع","plan",0],["mega6468","خطة تعلم التطوع والعمل الخيري","plan",0],["mega6469","خطة تعلم لغة الجسد","plan",0],["mega6470","خطة تعلم حروف وأصوات الأطفال","plan",0],["mega6471","خطة تعلم أرقام وحساب الأطفال","plan",0],["mega6472","خطة تعلم قصص الأطفال","plan",0],["mega6473","خطة تعلم الألعاب التعليمية","plan",0],["mega6474","خطة تعلم علوم الأطفال","plan",0],["mega6475","خطة تعلم التقويم والمواعيد","plan",0],["mega6476","خطة تعلم القياسات وتحويلات الوحدات","plan",0],["mega6477","خطة تعلم الألوان وخلطها","plan",0],["mega6478","خطة تعلم الرموز والإيموجي","plan",0],["mega6479","خطة تعلم اختصارات لوحة المفاتيح","plan",0],["mega6480","خطة تعلم الذاكرة والتذكر","plan",0],["mega6481","خطة تعلم إدارة الوقت","plan",0],["mega6482","خطة تعلم العادات اليومية","plan",0],["mega6483","خطة تعلم القراءة السريعة","plan",0],["mega6484","خطة تعلم الخطابة والإلقاء","plan",0],["mega6485","خطة تعلم التفاوض","plan",0],["mega6486","خطة تعلم حل المشكلات","plan",0],["mega6487","خطة تعلم التفكير النقدي","plan",0],["mega6488","خطة تعلم اليويو","plan",0],["mega6489","خطة تعلم الكاراتيه","plan",0],["mega6490","خطة تعلم الكونغ فو","plan",0],["mega6491","خطة تعلم الأيكيدو","plan",0],["mega6492","خطة تعلم المبارزة","plan",0],["mega6493","خطة تعلم الرماية الرياضية","plan",0],["mega6494","خطة تعلم القفز بالمظلات","plan",0],["mega6495","خطة تعلم ركوب الأمواج","plan",0],["mega6496","خطة تعلم التزلج على الماء","plan",0],["mega6497","خطة تعلم الكرة الطائرة الشاطئية","plan",0],["mega6498","خطة تعلم سباق السيارات","plan",0],["mega6499","خطة تعلم رالي السيارات","plan",0],["mega6500","خطة تعلم الكارتينج","plan",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6501","خطة تعلم الملاكمة التايلاندية","plan",0],["mega6502","خطة تعلم التزلج اللوحي الثلجي","plan",0],["mega6503","خطة تعلم تزلج المنحدرات","plan",0],["mega6504","خطة تعلم التزلج الفني","plan",0],["mega6505","خطة تعلم الكيرلنج","plan",0],["mega6506","خطة تعلم ألعاب الموبا","plan",0],["mega6507","خطة تعلم البياثلون","plan",0],["mega6508","خطة تعلم كرة الماء","plan",0],["mega6509","خطة تعلم الكايت سيرف","plan",0],["mega6510","خطة تعلم الألواح الشراعية","plan",0],["mega6511","خطة تعلم الكاياك","plan",0],["mega6512","خطة تعلم الرافتينج النهري","plan",0],["mega6513","خطة تعلم الطيران الشراعي","plan",0],["mega6514","خطة تعلم القفز بالحبل المطاطي","plan",0],["mega6515","خطة تعلم الباركور","plan",0],["mega6516","خطة تعلم السكيت بورد","plan",0],["mega6517","خطة تعلم الدراجات الجبلية","plan",0],["mega6518","خطة تعلم الملاحة الرياضية","plan",0],["mega6519","خطة تعلم الخماسي الحديث","plan",0],["mega6520","خطة تعلم الكابادي","plan",0],["mega6521","خطة تعلم كرة الصالات","plan",0],["mega6522","خطة تعلم لعبة الغو","plan",0],["mega6523","خطة تعلم الماهجونغ","plan",0],["mega6524","خطة تعلم السكرابل","plan",0],["mega6525","خطة تعلم الضامة","plan",0],["mega6526","خطة تعلم المنقلة","plan",0],["mega6527","أخلاقيات الكاروم","ethics",0],["mega6528","أخلاقيات البيكلبول","ethics",0],["mega6529","أخلاقيات النتبول","ethics",0],["mega6530","أخلاقيات كرة المراوغة","ethics",0],["mega6531","أخلاقيات الألتميت فريسبي","ethics",0],["mega6532","أخلاقيات لعبة البريدج","ethics",0],["mega6533","أخلاقيات التيك بول","ethics",0],["mega6534","أخلاقيات مصارعة السومو","ethics",0],["mega6535","أخلاقيات الكابويرا","ethics",0],["mega6536","أخلاقيات الكيك بوكسينج","ethics",0],["mega6537","أخلاقيات الجيو جيتسو البرازيلي","ethics",0],["mega6538","أخلاقيات سباق الدرون","ethics",0],["mega6539","أخلاقيات المهندس المدني","ethics",0],["mega6540","أخلاقيات المحامي","ethics",3],["mega6541","أخلاقيات القاضي","ethics",3],["mega6542","أخلاقيات الصيدلي","ethics",0],["mega6543","أخلاقيات الممرض","ethics",0],["mega6544","أخلاقيات الطبيب البيطري","ethics",0],["mega6545","أخلاقيات المعلم","ethics",0],["mega6546","أخلاقيات الأستاذ الجامعي","ethics",0],["mega6547","أخلاقيات المخرج","ethics",0],["mega6548","أخلاقيات الممثل","ethics",0],["mega6549","أخلاقيات كاتب السيناريو","ethics",0],["mega6550","أخلاقيات ميكانيكي السيارات","ethics",0],["mega6551","أخلاقيات الخياط","ethics",0],["mega6552","أخلاقيات الحلاق","ethics",0],["mega6553","أخلاقيات الشيف","ethics",0],["mega6554","أخلاقيات النادل","ethics",0],["mega6555","أخلاقيات سائق التاكسي","ethics",0],["mega6556","أخلاقيات الطيار","ethics",0],["mega6557","أخلاقيات مضيف الطيران","ethics",0],["mega6558","أخلاقيات البحار","ethics",0],["mega6559","أخلاقيات المزارع","ethics",0],["mega6560","أخلاقيات صياد السمك","ethics",0],["mega6561","أخلاقيات أمين المكتبة","ethics",0],["mega6562","أخلاقيات الأرشيفي","ethics",0],["mega6563","أخلاقيات المرشد السياحي","ethics",0],["mega6564","أخلاقيات المدرب الرياضي","ethics",0],["mega6565","أخلاقيات الحكم الرياضي","ethics",0],["mega6566","أخلاقيات الشرطي","ethics",3],["mega6567","أخلاقيات رجل الإطفاء","ethics",0],["mega6568","أخلاقيات المسعف","ethics",0],["mega6569","أخلاقيات مهندس البرمجيات","ethics",0],["mega6570","أخلاقيات مصمم الجرافيك","ethics",0],["mega6571","أخلاقيات مدير المنتج","ethics",0],["mega6572","أخلاقيات رائد الأعمال","ethics",0],["mega6573","أخلاقيات الصائغ","ethics",0],["mega6574","أخلاقيات الإسكافي","ethics",0],["mega6575","بيئة المنجد","habitat",0],["mega6576","بيئة دهان المباني","habitat",0],["mega6577","بيئة عامل البناء","habitat",0],["mega6578","بيئة مهندس الطرق","habitat",0],["mega6579","بيئة مهندس الكهرباء","habitat",0],["mega6580","بيئة مهندس الميكانيكا","habitat",0],["mega6581","بيئة الجيولوجي","habitat",0],["mega6582","بيئة عالم الآثار","habitat",0],["mega6583","بيئة المؤرخ","habitat",0],["mega6584","بيئة الفيلسوف","habitat",0],["mega6585","بيئة حرفي الزجاج","habitat",0],["mega6586","بيئة فني الكهرباء الصناعية","habitat",0],["mega6587","بيئة المساح","habitat",0],["mega6588","بيئة الجزار","habitat",0],["mega6589","بيئة الأسود","habitat",0],["mega6590","بيئة النمور","habitat",0],["mega6591","بيئة الفهود","habitat",0],["mega6592","بيئة الأفيال","habitat",0],["mega6593","بيئة الزرافات","habitat",0],["mega6594","بيئة الحمير الوحشية","habitat",0],["mega6595","بيئة أفراس النهر","habitat",0],["mega6596","بيئة وحيد القرن","habitat",0],["mega6597","بيئة الغوريلا","habitat",0],["mega6598","بيئة الشمبانزي","habitat",0],["mega6599","بيئة الكنغر","habitat",0],["mega6600","بيئة الكوالا","habitat",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6601","بيئة الباندا العملاقة","habitat",0],["mega6602","بيئة الدببة القطبية","habitat",0],["mega6603","بيئة الذئاب","habitat",0],["mega6604","بيئة الثعالب","habitat",0],["mega6605","بيئة السناجب","habitat",0],["mega6606","بيئة القنافذ","habitat",0],["mega6607","بيئة الخفافيش","habitat",0],["mega6608","بيئة البوم","habitat",0],["mega6609","بيئة النسور والعقبان","habitat",0],["mega6610","بيئة الصقور","habitat",0],["mega6611","بيئة البطاريق","habitat",0],["mega6612","بيئة النعام","habitat",0],["mega6613","بيئة الطواويس","habitat",0],["mega6614","بيئة الببغاوات","habitat",0],["mega6615","بيئة البط","habitat",0],["mega6616","بيئة الإوز","habitat",0],["mega6617","بيئة الديك الرومي","habitat",0],["mega6618","بيئة الحمير","habitat",0],["mega6619","بيئة البغال","habitat",0],["mega6620","بيئة الغزلان","habitat",0],["mega6621","بيئة الوعول والماعز الجبلي","habitat",0],["mega6622","بيئة اللاما","habitat",0],["mega6623","بيئة الألبكة","habitat",0],["mega6624","بيئة الرنة","habitat",0],["mega6625","بيئة الموس","habitat",0],["mega6626","بيئة القنادس","habitat",0],["mega6627","بيئة ثعالب الماء","habitat",0],["mega6628","بيئة السلاحف البحرية","habitat",0],["mega6629","بيئة التماسيح","habitat",0],["mega6630","بيئة الضفادع","habitat",0],["mega6631","بيئة الأخطبوط","habitat",0],["mega6632","بيئة الحبار","habitat",0],["mega6633","بيئة قناديل البحر","habitat",0],["mega6634","بيئة نجوم البحر","habitat",0],["mega6635","بيئة أحصنة البحر","habitat",0],["mega6636","بيئة القروش","habitat",0],["mega6637","بيئة الدلافين","habitat",0],["mega6638","بيئة القرود","habitat",0],["mega6639","بيئة القمح","habitat",0],["mega6640","سلامة الذرة","safety",0],["mega6641","سلامة القطن","safety",0],["mega6642","سلامة قصب السكر","safety",0],["mega6643","سلامة بنجر السكر","safety",0],["mega6644","سلامة البطاطس","safety",0],["mega6645","سلامة الطماطم","safety",0],["mega6646","سلامة الخيار","safety",0],["mega6647","سلامة الباذنجان","safety",0],["mega6648","سلامة الفلفل","safety",0],["mega6649","سلامة البصل","safety",0],["mega6650","سلامة الثوم","safety",0],["mega6651","سلامة الخس","safety",0],["mega6652","سلامة السبانخ","safety",0],["mega6653","سلامة البروكلي","safety",0],["mega6654","سلامة القرنبيط","safety",0],["mega6655","سلامة الكوسة","safety",0],["mega6656","سلامة البامية","safety",0],["mega6657","سلامة الملوخية","safety",0],["mega6658","سلامة العدس","safety",0],["mega6659","سلامة الحمص","safety",0],["mega6660","سلامة الفول","safety",0],["mega6661","سلامة الفاصوليا","safety",0],["mega6662","سلامة البازلاء","safety",0],["mega6663","سلامة التفاح","safety",0],["mega6664","سلامة الموز","safety",0],["mega6665","سلامة البرتقال","safety",0],["mega6666","سلامة الليمون","safety",0],["mega6667","سلامة العنب","safety",0],["mega6668","سلامة المانجو","safety",0],["mega6669","سلامة الفراولة","safety",0],["mega6670","سلامة البطيخ","safety",0],["mega6671","سلامة الشمام","safety",0],["mega6672","سلامة الخوخ","safety",0],["mega6673","سلامة المشمش","safety",0],["mega6674","سلامة التين","safety",0],["mega6675","رياضة الرمان","sport",0],["mega6676","رياضة الزيتون","sport",0],["mega6677","رياضة نخيل التمر","sport",0],["mega6678","رياضة جوز الهند","sport",0],["mega6679","رياضة الأناناس","sport",0],["mega6680","رياضة الكيوي","sport",0],["mega6681","رياضة الأفوكادو","sport",0],["mega6682","رياضة المطبخ المصري","sport",0],["mega6683","رياضة المطبخ الشامي","sport",0],["mega6684","رياضة المطبخ المغربي","sport",0],["mega6685","رياضة المطبخ الإيطالي","sport",0],["mega6686","رياضة المطبخ الياباني","sport",0],["mega6687","رياضة المطبخ الهندي","sport",0],["mega6688","رياضة مصر","sport",0],["mega6689","رياضة السعودية","sport",0],["mega6690","رياضة الإمارات","sport",0],["mega6691","رياضة قطر","sport",0],["mega6692","رياضة الكويت","sport",0],["mega6693","رياضة عُمان","sport",0],["mega6694","رياضة الأردن","sport",0],["mega6695","رياضة لبنان","sport",0],["mega6696","رياضة سوريا","sport",0],["mega6697","رياضة العراق","sport",0],["mega6698","رياضة اليمن","sport",0],["mega6699","رياضة فلسطين","sport",0],["mega6700","رياضة المغرب","sport",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6701","رياضة الجزائر","sport",0],["mega6702","رياضة تونس","sport",0],["mega6703","رياضة ليبيا","sport",0],["mega6704","رياضة السودان","sport",0],["mega6705","رياضة تركيا","sport",0],["mega6706","رياضة إيران","sport",0],["mega6707","رياضة باكستان","sport",0],["mega6708","رياضة الهند","sport",0],["mega6709","رياضة الصين","sport",0],["mega6710","رياضة اليابان","sport",0],["mega6711","رياضة كوريا الجنوبية","sport",0],["mega6712","رياضة إندونيسيا","sport",0],["mega6713","رياضة ماليزيا","sport",0],["mega6714","رياضة تايلاند","sport",0],["mega6715","رياضة فيتنام","sport",0],["mega6716","رياضة الفلبين","sport",0],["mega6717","رياضة أستراليا","sport",0],["mega6718","رياضة نيوزيلندا","sport",0],["mega6719","رياضة الولايات المتحدة","sport",0],["mega6720","رياضة كندا","sport",0],["mega6721","رياضة المكسيك","sport",0],["mega6722","رياضة البرازيل","sport",0],["mega6723","رياضة الأرجنتين","sport",0],["mega6724","رياضة تشيلي","sport",0],["mega6725","ترجمة بيرو","terms",0],["mega6726","ترجمة بريطانيا","terms",0],["mega6727","ترجمة فرنسا","terms",0],["mega6728","ترجمة ألمانيا","terms",0],["mega6729","ترجمة إيطاليا","terms",0],["mega6730","ترجمة إسبانيا","terms",0],["mega6731","ترجمة البرتغال","terms",0],["mega6732","ترجمة هولندا","terms",0],["mega6733","ترجمة السويد","terms",0],["mega6734","ترجمة النرويج","terms",0],["mega6735","ترجمة اليونان","terms",0],["mega6736","ترجمة روسيا","terms",0],["mega6737","ترجمة جنوب أفريقيا","terms",0],["mega6738","ترجمة اللغة الإنجليزية","terms",0],["mega6739","ترجمة اللغة الفرنسية","terms",0],["mega6740","ترجمة اللغة الألمانية","terms",0],["mega6741","ترجمة اللغة الإسبانية","terms",0],["mega6742","ترجمة اللغة الإيطالية","terms",0],["mega6743","ترجمة اللغة البرتغالية","terms",0],["mega6744","ترجمة اللغة الروسية","terms",0],["mega6745","ترجمة اللغة الصينية الماندرين","terms",0],["mega6746","ترجمة اللغة اليابانية","terms",0],["mega6747","ترجمة اللغة الكورية","terms",0],["mega6748","ترجمة اللغة الهندية","terms",0],["mega6749","ترجمة اللغة الأوردية","terms",0],["mega6750","ترجمة اللغة الفارسية","terms",0],["mega6751","ترجمة اللغة التركية","terms",0],["mega6752","ترجمة العبرية","terms",0],["mega6753","ترجمة اللغة اليونانية","terms",0],["mega6754","ترجمة اللغة اللاتينية","terms",0],["mega6755","ترجمة اللغة السواحيلية","terms",0],["mega6756","ترجمة اللغة الأمازيغية","terms",0],["mega6757","ترجمة اللغة الكردية","terms",0],["mega6758","ترجمة اللهجة المصرية","terms",0],["mega6759","ترجمة اللهجة الشامية","terms",0],["mega6760","ترجمة اللهجة الخليجية","terms",0],["mega6761","ترجمة اللهجة المغربية","terms",0],["mega6762","ترجمة العربية الفصحى","terms",0],["mega6763","ترجمة النحو العربي","terms",0],["mega6764","ترجمة الصرف العربي","terms",0],["mega6765","ترجمة البلاغة العربية","terms",0],["mega6766","ترجمة عروض الشعر","terms",0],["mega6767","ترجمة الإملاء العربي","terms",0],["mega6768","ترجمة علامات الترقيم","terms",0],["mega6769","ترجمة الأبجدية العربية","terms",0],["mega6770","ترجمة الحروف الصينية هانزي","terms",0],["mega6771","ترجمة الكانجي الياباني","terms",0],["mega6772","ترجمة الهيراغانا","terms",0],["mega6773","ترجمة الكاتاكانا","terms",0],["mega6774","ترجمة الهانغول الكوري","terms",0],["mega6775","ترجمة الأبجدية السيريلية","terms",0],["mega6776","ترجمة لغة الإشارة","terms",0],["mega6777","ترجمة طريقة برايل","terms",0],["mega6778","ترجمة شفرة مورس","terms",0],["mega6779","ترجمة علم الصوتيات","terms",0],["mega6780","ترجمة علم الدلالات","terms",0],["mega6781","ترجمة علم المعاجم","terms",0],["mega6782","ترجمة أصول الكلمات والاشتقاق","terms",0],["mega6783","ترجمة ثنائية اللغة واكتسابها","terms",0],["mega6784","ترجمة محادثة السفر","terms",0],["mega6785","ترجمة المصطلحات الطبية بالإنجليزية","terms",0],["mega6786","ترجمة المصطلحات القانونية","terms",3],["mega6787","ترجمة الكتابة الإبداعية","terms",0],["mega6788","ترجمة رياضيات الجبر","terms",0],["mega6789","أمان الهندسة الرياضية توعية","safety",0],["mega6790","أمان حساب المثلثات توعية","safety",0],["mega6791","أمان الإحصاء توعية","safety",0],["mega6792","أمان الاحتمالات توعية","safety",0],["mega6793","أمان المنطق الرياضي توعية","safety",0],["mega6794","أمان نظرية الأعداد توعية","safety",0],["mega6795","أمان التفاضل والتكامل توعية","safety",0],["mega6796","أمان الفيزياء الحرارية توعية","safety",0],["mega6797","أمان البصريات توعية","safety",0],["mega6798","أمان الصوتيات الفيزيائية توعية","safety",0],["mega6799","أمان الكهرومغناطيسية توعية","safety",0],["mega6800","أمان النسبية توعية","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6801","أمان فيزياء الكم توعية","safety",0],["mega6802","أمان الذرة توعية","safety",0],["mega6803","أمان الجزيئات توعية","safety",0],["mega6804","أمان الكيمياء العضوية توعية","safety",0],["mega6805","أمان الكيمياء التحليلية توعية","safety",0],["mega6806","أمان الجدول الدوري توعية","safety",0],["mega6807","أمان الأحماض والقواعد توعية","safety",0],["mega6808","أمان الكيمياء الحيوية توعية","safety",0],["mega6809","أمان الخلية توعية","safety",0],["mega6810","أمان الوراثة توعية","safety",0],["mega6811","أمان التطور توعية علمية توعية","safety",0],["mega6812","أمان التشريح توعية","safety",0],["mega6813","أمان الفسيولوجيا توعية","safety",0],["mega6814","أمان الميكروبيولوجي توعية","safety",0],["mega6815","أمان الفيروسات توعية","safety",0],["mega6816","أمان المناعة توعية","safety",1],["mega6817","أمان علم النبات توعية","safety",0],["mega6818","أمان الجيولوجيا توعية","safety",0],["mega6819","أمان المعادن توعية","safety",0],["mega6820","أمان الصخور توعية","safety",0],["mega6821","أمان علم التربة توعية","safety",0],["mega6822","أمان المناخ توعية","safety",0],["mega6823","أمان الكواكب توعية","safety",0],["mega6824","أمان النجوم توعية","safety",0],["mega6825","أمان المجرات توعية","safety",0],["mega6826","أمان الثقوب السوداء توعية","safety",0],["mega6827","أمان القمر توعية","safety",0],["mega6828","أمان الشمس توعية","safety",0],["mega6829","أمان الكسوف والخسوف توعية","safety",0],["mega6830","أمان الجاذبية توعية","safety",0],["mega6831","أمان الطاقة توعية","safety",0],["mega6832","أمان الحركة والقوى توعية","safety",0],["mega6833","أمان علم الكهرباء توعية","safety",0],["mega6834","أمان المغناطيس توعية","safety",0],["mega6835","أمان الضوء توعية","safety",0],["mega6836","أمان علم الصوت توعية","safety",0],["mega6837","أمان الحرارة توعية","safety",0],["mega6838","أمان الهواتف الذكية توعية","safety",0],["mega6839","أمان الحواسيب المحمولة توعية","safety",0],["mega6840","أمان الأجهزة اللوحية توعية","safety",0],["mega6841","أمان الساعات الذكية توعية","safety",0],["mega6842","أمان السماعات توعية","safety",0],["mega6843","أمان الكاميرات الرقمية توعية","safety",0],["mega6844","أمان الطابعات توعية","safety",0],["mega6845","أمان الماسحات الضوئية توعية","safety",0],["mega6846","أمان الشاشات توعية","safety",0],["mega6847","أمان فأرة الحاسوب توعية","safety",0],["mega6848","أمان وحدات التخزين المحمولة توعية","safety",0],["mega6849","أمان الأقراص الصلبة وSSD توعية","safety",0],["mega6850","أمان ذاكرة رام توعية","safety",0],["mega6851","أمان المعالجات توعية","safety",0],["mega6852","أمان كروت الشاشة توعية","safety",0],["mega6853","أمان اللوحات الأم توعية","safety",0],["mega6854","أمان أنظمة التشغيل توعية","safety",0],["mega6855","أمان ويندوز توعية","safety",0],["mega6856","أمان لينكس توعية","safety",0],["mega6857","أمان أندرويد توعية","safety",0],["mega6858","أمان نظام آيفون iOS توعية","safety",0],["mega6859","أمان المتصفحات توعية","safety",0],["mega6860","أمان البريد الإلكتروني توعية","safety",0],["mega6861","أمان محركات البحث توعية","safety",0],["mega6862","أمان الخرائط الرقمية توعية","safety",0],["mega6863","أمان الدفع الإلكتروني توعية","safety",0],["mega6864","أمان المحافظ الرقمية توعية","safety",0],["mega6865","أمان كلمات المرور توعية","safety",0],["mega6866","أمان النسخ الاحتياطي توعية","safety",0],["mega6867","أمان اجتماعات الفيديو توعية","safety",0],["mega6868","أمان البث المباشر توعية","safety",0],["mega6869","أمان البودكاست التقني توعية","safety",0],["mega6870","أمان تحرير الصور توعية","safety",0],["mega6871","أمان النمذجة ثلاثية الأبعاد توعية","safety",0],["mega6872","أمان الواقع المعزز توعية","safety",0],["mega6873","أمان الطباعة الملونة توعية","safety",0],["mega6874","أمان المدن الذكية توعية","safety",0],["mega6875","أمان السيارات ذاتية القيادة توعية","safety",0],["mega6876","أمان الروبوتات المنزلية توعية","safety",0],["mega6877","أمان الذكاء الاصطناعي التوليدي توعية","safety",0],["mega6878","أمان التعلم الآلي توعية","safety",0],["mega6879","أمان معالجة اللغة الطبيعية توعية","safety",0],["mega6880","أمان الرؤية الحاسوبية توعية","safety",0],["mega6881","أمان البيانات الضخمة توعية","safety",0],["mega6882","أمان الحوسبة الكمومية توعية","safety",0],["mega6883","أمان التلفزيونات الذكية توعية","safety",0],["mega6884","أمان مكبرات الصوت الذكية توعية","safety",0],["mega6885","أمان الشواحن والكابلات توعية","safety",0],["mega6886","أمان البرامج المكتبية توعية","safety",0],["mega6887","أمان تحويل الملفات توعية","safety",0],["mega6888","أمان الثلاجة توعية","safety",0],["mega6889","أدوات غسالة الملابس","equipment",0],["mega6890","أدوات مجفف الملابس","equipment",0],["mega6891","أدوات الفرن المنزلي","equipment",0],["mega6892","أدوات الميكروويف","equipment",0],["mega6893","أدوات خلاط المطبخ","equipment",0],["mega6894","أدوات عصارة الفواكه","equipment",0],["mega6895","أدوات المكنسة الكهربائية","equipment",0],["mega6896","أدوات مكواة الملابس","equipment",0],["mega6897","أدوات سخان المياه","equipment",0],["mega6898","أدوات المروحة المنزلية","equipment",0],["mega6899","أدوات المدفأة المنزلية","equipment",0],["mega6900","أدوات المصباح المنزلي","equipment",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega6901","أدوات الأثاث الخشبي","equipment",0],["mega6902","أدوات الكنب المنزلي","equipment",0],["mega6903","أدوات الأسرة والمراتب","equipment",0],["mega6904","أدوات خزائن الملابس","equipment",0],["mega6905","أدوات الأبواب المنزلية","equipment",0],["mega6906","أدوات النوافذ المنزلية","equipment",0],["mega6907","أدوات أقفال الأبواب","equipment",0],["mega6908","أدوات مفاتيح الأبواب","equipment",0],["mega6909","أدوات المسامير والبراغي","equipment",0],["mega6910","أدوات مفك البراغي","equipment",0],["mega6911","أدوات المثقاب الكهربائي","equipment",0],["mega6912","أدوات المنشار اليدوي","equipment",0],["mega6913","أدوات المطرقة","equipment",0],["mega6914","أدوات مفتاح الربط","equipment",0],["mega6915","أدوات شريط القياس","equipment",0],["mega6916","أدوات الميزان المنزلي","equipment",0],["mega6917","أدوات ساعة الحائط","equipment",0],["mega6918","أدوات المرآة المنزلية","equipment",0],["mega6919","أدوات الزجاج المنزلي","equipment",0],["mega6920","أدوات ورق الحائط","equipment",0],["mega6921","أدوات الأرضيات المنزلية","equipment",0],["mega6922","أدوات السيراميك المنزلي","equipment",0],["mega6923","أدوات الرخام المنزلي","equipment",0],["mega6924","أدوات أدوات المطبخ","equipment",0],["mega6925","أدوات سكاكين المطبخ","equipment",0],["mega6926","أدوات أواني الطبخ","equipment",0],["mega6927","أدوات أطباق التقديم","equipment",0],["mega6928","أدوات الأكواب المنزلية","equipment",0],["mega6929","أدوات الحديقة المنزلية","equipment",0],["mega6930","أدوات أدوات الحديقة","equipment",0],["mega6931","أدوات الري المنزلي","equipment",0],["mega6932","أدوات حمام السباحة المنزلي","equipment",0],["mega6933","أدوات المصعد المنزلي","equipment",0],["mega6934","أدوات السلالم المنزلية","equipment",0],["mega6935","أدوات أسطح المنازل","equipment",0],["mega6936","أدوات الغلاية الكهربائية","equipment",0],["mega6937","أدوات محمصة الخبز","equipment",0],["mega6938","أدوات القانون (آلة موسيقية)","equipment",3],["mega6939","أعمال مشهورة في الناي","art",0],["mega6940","أعمال مشهورة في التشيلو","art",0],["mega6941","أعمال مشهورة في الكونترباص","art",0],["mega6942","أعمال مشهورة في الهارب","art",0],["mega6943","أعمال مشهورة في الفلوت","art",0],["mega6944","أعمال مشهورة في الكلارينيت","art",0],["mega6945","أعمال مشهورة في الساكسفون","art",0],["mega6946","أعمال مشهورة في الترومبيت","art",0],["mega6947","أعمال مشهورة في الأكورديون","art",0],["mega6948","أعمال مشهورة في الأورغ","art",0],["mega6949","أعمال مشهورة في المزمار","art",0],["mega6950","أعمال مشهورة في الرق","art",0],["mega6951","أعمال مشهورة في الدف","art",0],["mega6952","أعمال مشهورة في الطبلة","art",0],["mega6953","أعمال مشهورة في المزهر","art",0],["mega6954","أعمال مشهورة في الرسم الزيتي","art",0],["mega6955","أعمال مشهورة في الرسم بالفحم","art",0],["mega6956","أعمال مشهورة في الرسم بالباستيل","art",0],["mega6957","أعمال مشهورة في الرسم الرقمي","art",0],["mega6958","أعمال مشهورة في رسم الأنمي","art",0],["mega6959","أعمال مشهورة في المانغا","art",0],["mega6960","أعمال مشهورة في الكاريكاتير","art",0],["mega6961","أعمال مشهورة في الخط الكوفي","art",0],["mega6962","أعمال مشهورة في الخط الديواني","art",0],["mega6963","أعمال مشهورة في الفسيفساء","art",0],["mega6964","أعمال مشهورة في الزخرفة الخشبية","art",0],["mega6965","أعمال مشهورة في نحت الخشب","art",0],["mega6966","أعمال مشهورة في الأوريغامي","art",0],["mega6967","أعمال مشهورة في قص الورق","art",0],["mega6968","أعمال مشهورة في صناعة الشموع","art",0],["mega6969","أعمال مشهورة في صناعة الصابون","art",0],["mega6970","أعمال مشهورة في الغزل والنسيج","art",0],["mega6971","أعمال مشهورة في صباغة الأقمشة","art",0],["mega6972","تغذية الطباعة على القماش توعية","food",1],["mega6973","تغذية المسرح توعية","food",1],["mega6974","تغذية التمثيل توعية","food",1],["mega6975","تغذية الإخراج المسرحي توعية","food",1],["mega6976","تغذية التصوير السينمائي توعية","food",1],["mega6977","تغذية كتابة القصص توعية","food",1],["mega6978","تغذية كتابة الرواية توعية","food",1],["mega6979","تغذية الشعر العامي توعية","food",1],["mega6980","تغذية الربابة توعية","food",1],["mega6981","تغذية البزق توعية","food",1],["mega6982","تغذية الأرغول توعية","food",1],["mega6983","تغذية الترومبون توعية","food",1],["mega6984","تغذية الباسون توعية","food",1],["mega6985","تغذية صناعة الجلود توعية","food",1],["mega6986","تغذية فن الكولاج توعية","food",1],["mega6987","تغذية فن العرائس توعية","food",1],["mega6988","تغذية الجلد توعية","food",1],["mega6989","تغذية الأظافر توعية","food",1],["mega6990","تغذية الأذن توعية","food",1],["mega6991","تغذية الأنف توعية","food",1],["mega6992","تغذية الحلق توعية","food",1],["mega6993","تغذية الرئة توعية","food",1],["mega6994","تغذية الكبد توعية","food",1],["mega6995","تغذية الكلى توعية","food",1],["mega6996","تغذية الأمعاء توعية","food",1],["mega6997","تغذية العضلات توعية","food",1],["mega6998","تغذية الأعصاب توعية","food",1],["mega6999","تغذية الدماغ توعية","food",1],["mega7000","تغذية التوتر توعية","food",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7001","تغذية القلق توعية","food",1],["mega7002","تغذية الاكتئاب توعية","food",1],["mega7003","تغذية الإدمان توعية","food",1],["mega7004","تغذية السمنة توعية","food",1],["mega7005","تغذية النحافة توعية","food",1],["mega7006","تغذية اللياقة القلبية توعية","food",1],["mega7007","تغذية تمارين الإطالة توعية","food",1],["mega7008","تغذية وضعية الجسم توعية","food",1],["mega7009","تغذية آلام الرقبة توعية","food",1],["mega7010","تغذية آلام الكتف توعية","food",1],["mega7011","تغذية آلام الركبة توعية","food",1],["mega7012","تغذية الإصابات الرياضية توعية","food",1],["mega7013","تغذية الحروق توعية","food",1],["mega7014","تغذية الجروح توعية","food",1],["mega7015","تغذية الكسور توعية","food",1],["mega7016","تغذية اللدغات توعية","food",1],["mega7017","تغذية التسمم الغذائي توعية","food",1],["mega7018","تغذية الحمى توعية","food",1],["mega7019","تغذية السعال توعية","food",1],["mega7020","تغذية الزكام توعية","food",1],["mega7021","تغذية الإنفلونزا توعية","food",1],["mega7022","تغذية كورونا توعية","food",1],["mega7023","تغذية ضغط العين توعية","food",1],["mega7024","تغذية السمع توعية","food",1],["mega7025","تغذية اللثة توعية","food",1],["mega7026","تغذية الفم توعية","food",1],["mega7027","تغذية الغدة الدرقية توعية","food",1],["mega7028","تغذية الهرمونات توعية","food",1],["mega7029","تغذية الدورة الشهرية توعية","food",1],["mega7030","تغذية نمو الأطفال توعية","food",1],["mega7031","تغذية المناعة توعية","food",1],["mega7032","تغذية الجهاز البولي والمثانة توعية","food",1],["mega7033","تغذية صحة القدم توعية","food",1],["mega7034","تغذية التوازن والدوخة توعية","food",1],["mega7035","تغذية الأنيميا توعية","food",1],["mega7036","تغذية الكوليسترول توعية","food",1],["mega7037","تغذية التنفس والاسترخاء توعية","food",1],["mega7038","تغذية القانون المدني توعية","food",1],["mega7039","أمان القانون الجنائي توعية","safety",3],["mega7040","أمان قانون العمل توعية","safety",3],["mega7041","أمان العقود توعية","safety",3],["mega7042","أمان قانون الشركات توعية","safety",3],["mega7043","أمان الضرائب توعية","safety",2],["mega7044","أمان الجمارك توعية","safety",3],["mega7045","أمان الملكية الفكرية توعية","safety",0],["mega7046","أمان براءات الاختراع توعية","safety",3],["mega7047","أمان حقوق النشر توعية","safety",3],["mega7048","أمان التحكيم توعية","safety",3],["mega7049","أمان الوساطة توعية","safety",3],["mega7050","أمان المحاكم توعية","safety",3],["mega7051","أمان الإدارة المالية توعية","safety",0],["mega7052","أمان الميزانية الشخصية توعية","safety",2],["mega7053","أمان الادخار توعية","safety",2],["mega7054","أمان القروض توعية","safety",2],["mega7055","أمان بطاقات الائتمان توعية","safety",2],["mega7056","أمان الرهن العقاري توعية","safety",2],["mega7057","أمان السندات توعية","safety",2],["mega7058","أمان صناديق الاستثمار توعية","safety",2],["mega7059","أمان ريادة الأعمال توعية","safety",0],["mega7060","أمان خطة العمل توعية","safety",0],["mega7061","أمان دراسة الجدوى توعية","safety",0],["mega7062","أمان إدارة المخاطر توعية","safety",0],["mega7063","أمان إدارة الجودة توعية","safety",0],["mega7064","أمان الإنتاجية توعية","safety",0],["mega7065","أمان المشتريات توعية","safety",2],["mega7066","أمان العلاقات العامة توعية","safety",0],["mega7067","أمان خدمة ما بعد البيع توعية","safety",0],["mega7068","أمان تحليل السوق توعية","safety",0],["mega7069","أمان تحليل المنافسين توعية","safety",0],["mega7070","أمان المحتوى التسويقي توعية","safety",0],["mega7071","أمان البريد التسويقي توعية","safety",0],["mega7072","أمان إدارة الفرق توعية","safety",0],["mega7073","أمان القيادة توعية","safety",0],["mega7074","أمان اجتماعات العمل توعية","safety",0],["mega7075","أمان السيرة الذاتية توعية","safety",0],["mega7076","أمان العمل عن بعد توعية","safety",0],["mega7077","أمان إدارة المكاتب توعية","safety",0],["mega7078","أمان حماية المستهلك توعية","safety",0],["mega7079","أمان الامتياز التجاري توعية","safety",2],["mega7080","أمان إدارة الأزمات توعية","safety",0],["mega7081","أمان إدارة التغيير توعية","safety",0],["mega7082","أمان إدارة الأداء توعية","safety",0],["mega7083","أمان التدريب والتطوير توعية","safety",0],["mega7084","أمان السلامة المهنية توعية","safety",0],["mega7085","أمان أخلاقيات العمل توعية","safety",0],["mega7086","أمان حوكمة الشركات توعية","safety",0],["mega7087","أمان التخطيط الاستراتيجي توعية","safety",0],["mega7088","أمان رياضيات ابتدائي توعية","safety",0],["mega7089","تطبيقات رياضيات إعدادي","apps",0],["mega7090","تطبيقات رياضيات ثانوي","apps",0],["mega7091","تطبيقات علوم ابتدائي","apps",0],["mega7092","تطبيقات علوم إعدادي","apps",0],["mega7093","تطبيقات لغة عربية ابتدائي","apps",0],["mega7094","تطبيقات لغة عربية إعدادي","apps",0],["mega7095","تطبيقات لغة عربية ثانوي","apps",0],["mega7096","تطبيقات إنجليزية مدرسية","apps",0],["mega7097","تطبيقات قواعد إنجليزية","apps",0],["mega7098","تطبيقات فرنسية مدرسية","apps",0],["mega7099","تطبيقات دراسات اجتماعية","apps",0],["mega7100","تطبيقات تربية دينية تعليمية","apps",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7101","تطبيقات فلسفة","apps",0],["mega7102","تطبيقات علم نفس","apps",0],["mega7103","تطبيقات علم اجتماع","apps",0],["mega7104","تطبيقات تاريخ مصر","apps",0],["mega7105","تطبيقات تاريخ إسلامي تعليمي","apps",0],["mega7106","تطبيقات حضارة فرعونية","apps",0],["mega7107","تطبيقات آثار مصرية","apps",0],["mega7108","تطبيقات مذاكرة فعالة","apps",0],["mega7109","تطبيقات مراجعة امتحانات","apps",0],["mega7110","تطبيقات حل مسائل وتمارين","apps",0],["mega7111","تطبيقات كتابة مقال مدرسي","apps",0],["mega7112","تطبيقات بحث مدرسي","apps",0],["mega7113","تطبيقات عرض تقديمي مدرسي","apps",0],["mega7114","تطبيقات تعلم ذاتي","apps",0],["mega7115","تطبيقات تعليم إلكتروني","apps",0],["mega7116","تطبيقات تنظيم دروس خصوصية","apps",0],["mega7117","تطبيقات إدارة الواجبات","apps",0],["mega7118","تطبيقات تركيز وانتباه","apps",0],["mega7119","تطبيقات خرائط ذهنية","apps",0],["mega7120","تطبيقات تلخيص الدروس","apps",0],["mega7121","تطبيقات بطاقات تعليمية","apps",0],["mega7122","تطبيقات اختبارات ذاتية","apps",0],["mega7123","تطبيقات كتابة يوميات","apps",0],["mega7124","تطبيقات تدوين ملاحظات","apps",0],["mega7125","تطبيقات برمجة أطفال","apps",0],["mega7126","تطبيقات مسابقات علمية","apps",0],["mega7127","تطبيقات منح دراسية","apps",0],["mega7128","تطبيقات جامعات وتوجيه","apps",0],["mega7129","تطبيقات تخصصات جامعية","apps",0],["mega7130","تطبيقات دراسة الطب","apps",0],["mega7131","تطبيقات دراسة الهندسة","apps",0],["mega7132","تطبيقات دراسة القانون","apps",3],["mega7133","تطبيقات دراسة التجارة","apps",2],["mega7134","تطبيقات دراسة الآداب","apps",0],["mega7135","تطبيقات التفاضل والتكامل المدرسي","apps",0],["mega7136","تطبيقات إحصاء مدرسي","apps",0],["mega7137","تطبيقات الهندسة المدرسية","apps",0],["mega7138","تطبيقات الدراجات الكهربائية","apps",0],["mega7139","رحلات في السكوتر الكهربائي","travel",0],["mega7140","رحلات في مترو الأنفاق","travel",0],["mega7141","رحلات في الأتوبيسات","travel",0],["mega7142","رحلات في الترام","travel",0],["mega7143","رحلات في السفن","travel",0],["mega7144","رحلات في الغواصات","travel",0],["mega7145","رحلات في الطائرات الشراعية","travel",0],["mega7146","رحلات في المنطاد","travel",0],["mega7147","رحلات في الصواريخ","travel",0],["mega7148","رحلات في المركبات الفضائية","travel",0],["mega7149","رحلات في الشاحنات","travel",0],["mega7150","رحلات في الجرارات الزراعية","travel",0],["mega7151","رحلات في الرافعات","travel",0],["mega7152","رحلات في الحفارات","travel",0],["mega7153","رحلات في السيارات الهجينة","travel",0],["mega7154","رحلات في إطارات السيارات","travel",0],["mega7155","رحلات في محركات السيارات","travel",0],["mega7156","رحلات في الوقود","travel",0],["mega7157","رحلات في محطات الوقود","travel",0],["mega7158","رحلات في الطرق السريعة","travel",0],["mega7159","رحلات في الجسور","travel",0],["mega7160","رحلات في الأنفاق","travel",0],["mega7161","رحلات في الموانئ","travel",0],["mega7162","رحلات في المطارات","travel",0],["mega7163","رحلات في المدن","travel",0],["mega7164","رحلات في القرى","travel",0],["mega7165","رحلات في الأسواق","travel",0],["mega7166","رحلات في المولات","travel",0],["mega7167","رحلات في المكتبات","travel",0],["mega7168","رحلات في أماكن المدارس","travel",0],["mega7169","رحلات في أماكن المستشفيات","travel",0],["mega7170","رحلات في عمارة المساجد","travel",0],["mega7171","رحلات في عمارة الكنائس","travel",0],["mega7172","رحلات في القلاع","travel",0],["mega7173","رحلات في الأهرامات","travel",0],["mega7174","رحلات في المعابد الأثرية","travel",0],["mega7175","رحلات في حدائق الحيوان","travel",0],["mega7176","رحلات في الشلالات","travel",0],["mega7177","رحلات في الكهوف","travel",0],["mega7178","رحلات في الجزر","travel",0],["mega7179","رحلات في القطب الشمالي","travel",0],["mega7180","رحلات في القطب الجنوبي","travel",0],["mega7181","رحلات في جمع الطوابع","travel",0],["mega7182","رحلات في جمع العملات","travel",2],["mega7183","رحلات في طي الورق كهواية","travel",0],["mega7184","رحلات في ألغاز البازل","travel",0],["mega7185","رحلات في الألعاب اللوحية","travel",0],["mega7186","رحلات في النماذج المصغرة","travel",0],["mega7187","رحلات في جمع البطاقات البريدية","travel",0],["mega7188","بطولات الكريكيت توعية","sport",0],["mega7189","بطولات الرغبي توعية","sport",0],["mega7190","بطولات هوكي الجليد توعية","sport",0],["mega7191","بطولات هوكي الميدان توعية","sport",0],["mega7192","بطولات الجمباز توعية","sport",0],["mega7193","بطولات المصارعة توعية","sport",0],["mega7194","بطولات الجودو توعية","sport",0],["mega7195","بطولات التايكوندو توعية","sport",0],["mega7196","بطولات الغوص توعية","sport",0],["mega7197","بطولات التجديف توعية","sport",0],["mega7198","بطولات ألعاب القوى توعية","sport",0],["mega7199","بطولات الترايثلون توعية","sport",0],["mega7200","بطولات البيسبول توعية","sport",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7201","بطولات كرة القدم الأمريكية توعية","sport",0],["mega7202","بطولات اللاكروس توعية","sport",0],["mega7203","بطولات الدومينو توعية","sport",0],["mega7204","بطولات طاولة الزهر توعية","sport",0],["mega7205","بطولات الكوتشينة توعية","sport",0],["mega7206","بطولات الكلمات المتقاطعة توعية","sport",0],["mega7207","بطولات مكعب روبيك توعية","sport",0],["mega7208","تنظيم تنظيف المنزل","basics",0],["mega7209","تنظيم تنظيم وترتيب البيت","basics",0],["mega7210","تنظيم الديكور الداخلي","basics",0],["mega7211","تنظيم السباكة","basics",0],["mega7212","تنظيم الكهرباء المنزلية","basics",0],["mega7213","تنظيم النجارة","basics",0],["mega7214","تنظيم الحدادة واللحام","basics",0],["mega7215","تنظيم التكييف والتبريد","basics",0],["mega7216","تنظيم الأجهزة المنزلية","basics",0],["mega7217","تنظيم غسيل وكي الملابس","basics",0],["mega7218","تنظيم التخزين والتعبئة","basics",0],["mega7219","تنظيم نقل العفش","basics",0],["mega7220","تنظيم أمن المنزل","basics",0],["mega7221","تنظيم إضاءة المنزل","basics",0],["mega7222","تنظيم الستائر والمفروشات","basics",0],["mega7223","تنظيم السجاد","basics",0],["mega7224","تنظيم تصميم المطابخ","basics",0],["mega7225","تنظيم تجديد الحمامات","basics",0],["mega7226","تنظيم البلكونة والنباتات الداخلية","basics",0],["mega7227","تنظيم العزل الحراري والصوتي","basics",0],["mega7228","تنظيم الحلويات","basics",0],["mega7229","تخزين المخبوزات والعجائن","storage",0],["mega7230","تخزين التوابل والبهارات","storage",0],["mega7231","تخزين حفظ الأغذية","storage",0],["mega7232","تخزين المطبخ الصحي","storage",0],["mega7233","تخزين وصفات الأطفال","storage",0],["mega7234","تخزين الشواء والمشويات","storage",0],["mega7235","تخزين الأسماك والمأكولات البحرية","storage",0],["mega7236","تخزين اللحوم","storage",0],["mega7237","تخزين الخضار والفاكهة","storage",0],["mega7238","تخزين الأجبان والألبان","storage",0],["mega7239","تخزين البيض","storage",0],["mega7240","تخزين الأرز والمكرونة","storage",0],["mega7241","تخزين الشوربات","storage",0],["mega7242","تخزين السلطات","storage",0],["mega7243","تخزين الصوصات","storage",0],["mega7244","تخزين البيتزا","storage",0],["mega7245","تخزين البرجر والساندويتشات","storage",0],["mega7246","تخزين الآيس كريم","storage",0],["mega7247","تخزين الشوكولاتة","storage",0],["mega7248","سلامة الأسنان","safety",1],["mega7249","سلامة العيون","safety",1],["mega7250","سلامة النوم","safety",1],["mega7251","سلامة التغذية","safety",1],["mega7252","سلامة الفيتامينات والمعادن","safety",1],["mega7253","سلامة ضغط الدم","safety",1],["mega7254","سلامة السكري","safety",1],["mega7255","سلامة الصحة النفسية","safety",1],["mega7256","سلامة الحمل والرضاعة","safety",1],["mega7257","سلامة كبار السن","safety",1],["mega7258","سلامة اللقاحات","safety",1],["mega7259","سلامة الحساسية","safety",1],["mega7260","سلامة آلام الظهر","safety",1],["mega7261","سلامة الصداع","safety",1],["mega7262","سلامة الهضم والمعدة","safety",1],["mega7263","سلامة صحة القلب","safety",1],["mega7264","سلامة التنفس والربو","safety",1],["mega7265","سلامة العظام والمفاصل","safety",1],["mega7266","سلامة الإقلاع عن التدخين","safety",1],["mega7267","سلامة شرب الماء والترطيب","safety",1],["mega7268","مستقبل الفيزياء","future",0],["mega7269","مستقبل الكيمياء","future",0],["mega7270","مستقبل الترجمة","future",0],["mega7271","مستقبل الصحافة والإعلام","future",0],["mega7272","مستقبل التسويق","future",0],["mega7273","مستقبل المبيعات","future",2],["mega7274","مستقبل المحاسبة","future",2],["mega7275","مستقبل إدارة المشاريع","future",0],["mega7276","مستقبل الموارد البشرية","future",0],["mega7277","مستقبل خدمة العملاء","future",0],["mega7278","مستقبل اللوجستيات والشحن","future",0],["mega7279","مستقبل التأمين","future",2],["mega7280","مستقبل البنوك","future",2],["mega7281","مستقبل الاستثمار","future",2],["mega7282","مستقبل التجارة الإلكترونية","future",2],["mega7283","مستقبل الإعلانات","future",0],["mega7284","مستقبل الهوية البصرية والبراندنج","future",0],["mega7285","مستقبل التسعير","future",2],["mega7286","مستقبل المخزون والمستودعات","future",2],["mega7287","مستقبل العمل الحر فريلانس","future",0],["mega7288","أسئلة الذكاء الاصطناعي","questions",0],["mega7289","أسئلة الروبوتات","questions",0],["mega7290","أسئلة الشبكات والإنترنت","questions",0],["mega7291","أسئلة الأمن السيبراني","questions",0],["mega7292","أسئلة تحليل البيانات","questions",0],["mega7293","أسئلة مونتاج الفيديو","questions",0],["mega7294","أسئلة هندسة الصوت","questions",0],["mega7295","أسئلة الطباعة ثلاثية الأبعاد","questions",0],["mega7296","أسئلة الطاقة الشمسية","questions",0],["mega7297","أسئلة الموتوسيكلات","questions",0],["mega7298","أسئلة الطيران والطائرات","questions",0],["mega7299","أسئلة الأقمار الصناعية","questions",0],["mega7300","أسئلة تطبيقات الموبايل","questions",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7301","أسئلة ألعاب الفيديو","questions",0],["mega7302","أسئلة الواقع الافتراضي","questions",0],["mega7303","أسئلة البلوك تشين","questions",0],["mega7304","أسئلة الحوسبة السحابية","questions",0],["mega7305","أسئلة إنترنت الأشياء","questions",0],["mega7306","أسئلة البطاريات والشحن","questions",0],["mega7307","أسئلة القطط","questions",0],["mega7308","مقارنة في الكلاب","compare",0],["mega7309","مقارنة في الأشجار والغابات","compare",0],["mega7310","مقارنة في الورد والزهور","compare",0],["mega7311","مقارنة في البحار والمحيطات","compare",0],["mega7312","مقارنة في الجبال","compare",0],["mega7313","مقارنة في الصحراء","compare",0],["mega7314","مقارنة في الأنهار والبحيرات","compare",0],["mega7315","مقارنة في البراكين والزلازل","compare",0],["mega7316","مقارنة في إعادة التدوير","compare",0],["mega7317","مقارنة في حماية الحياة البرية","compare",0],["mega7318","مقارنة في الحشرات","compare",0],["mega7319","مقارنة في الثعابين والزواحف","compare",0],["mega7320","مقارنة في الطيور البرية","compare",0],["mega7321","مقارنة في الحيتان والدلافين","compare",0],["mega7322","مقارنة في الجمال","compare",0],["mega7323","مقارنة في الأغنام والماعز","compare",0],["mega7324","مقارنة في الأبقار والجاموس","compare",0],["mega7325","مقارنة في الأرانب","compare",0],["mega7326","مقارنة في الحمام","compare",0],["mega7327","مقارنة في الغناء والطرب","compare",0],["mega7328","مقارنة في العود","compare",0],["mega7329","مقارنة في البيانو","compare",0],["mega7330","مقارنة في الكمان","compare",0],["mega7331","مقارنة في الجيتار","compare",0],["mega7332","مقارنة في الطبول والإيقاع","compare",0],["mega7333","مقارنة في الرقص","compare",0],["mega7334","مقارنة في التطريز","compare",0],["mega7335","مقارنة في الكروشيه والتريكو","compare",0],["mega7336","مقارنة في الفخار والخزف","compare",0],["mega7337","مقارنة في الزجاج الملون","compare",0],["mega7338","بطولات المجوهرات والإكسسوارات توعية","sport",0],["mega7339","بطولات الأزياء والموضة توعية","sport",0],["mega7340","بطولات المكياج توعية","sport",0],["mega7341","بطولات النحت توعية","sport",0],["mega7342","بطولات الألوان المائية توعية","sport",0],["mega7343","بطولات الزخرفة الإسلامية توعية","sport",0],["mega7344","بطولات العمارة توعية","sport",0],["mega7345","بطولات المتاحف توعية","sport",0],["mega7346","بطولات الفولكلور والتراث توعية","sport",0],["mega7347","بطولات الأمثال الشعبية توعية","sport",0],["mega7348","بطولات الحكم والأقوال توعية","sport",0],["mega7349","بطولات الدول والعواصم توعية","sport",0],["mega7350","بطولات عملات العالم توعية","sport",2],["mega7351","بطولات أعلام الدول توعية","sport",0],["mega7352","بطولات الاختراعات والمخترعون توعية","sport",0],["mega7353","بطولات العلماء والمفكرون توعية","sport",0],["mega7354","بطولات المعلومات العامة توعية","sport",0],["mega7355","بطولات الفنادق والضيافة توعية","sport",0],["mega7356","بطولات الخرائط والملاحة توعية","sport",0],["mega7357","بطولات الحدائق والمتنزهات توعية","sport",0],["mega7358","بطولات الشواطئ توعية","sport",0],["mega7359","بطولات الرحلات البرية توعية","sport",0],["mega7360","بطولات الزواج والخطوبة توعية","sport",0],["mega7361","بطولات الهدايا توعية","sport",0],["mega7362","بطولات الآداب والإتيكيت توعية","sport",0],["mega7363","بطولات التواصل والعلاقات توعية","sport",0],["mega7364","بطولات الصداقة توعية","sport",0],["mega7365","بطولات الجيران والمجتمع توعية","sport",0],["mega7366","بطولات التطوع والعمل الخيري توعية","sport",0],["mega7367","بطولات لغة الجسد توعية","sport",0],["mega7368","بطولات حروف وأصوات الأطفال توعية","sport",0],["mega7369","بطولات أرقام وحساب الأطفال توعية","sport",0],["mega7370","بطولات قصص الأطفال توعية","sport",0],["mega7371","بطولات الألعاب التعليمية توعية","sport",0],["mega7372","بطولات علوم الأطفال توعية","sport",0],["mega7373","بطولات التقويم والمواعيد توعية","sport",0],["mega7374","بطولات القياسات وتحويلات الوحدات توعية","sport",0],["mega7375","بطولات الألوان وخلطها توعية","sport",0],["mega7376","بطولات الرموز والإيموجي توعية","sport",0],["mega7377","بطولات اختصارات لوحة المفاتيح توعية","sport",0],["mega7378","بطولات الذاكرة والتذكر توعية","sport",0],["mega7379","بطولات إدارة الوقت توعية","sport",0],["mega7380","بطولات العادات اليومية توعية","sport",0],["mega7381","بطولات القراءة السريعة توعية","sport",0],["mega7382","بطولات الخطابة والإلقاء توعية","sport",0],["mega7383","بطولات التفاوض توعية","sport",0],["mega7384","بطولات حل المشكلات توعية","sport",0],["mega7385","بطولات التفكير النقدي توعية","sport",0],["mega7386","بطولات اليويو توعية","sport",0],["mega7387","بطولات الكاراتيه توعية","sport",0],["mega7388","بطولات الكونغ فو توعية","sport",0],["mega7389","بطولات الأيكيدو توعية","sport",0],["mega7390","بطولات المبارزة توعية","sport",0],["mega7391","بطولات الرماية الرياضية توعية","sport",0],["mega7392","بطولات القفز بالمظلات توعية","sport",0],["mega7393","بطولات ركوب الأمواج توعية","sport",0],["mega7394","بطولات التزلج على الماء توعية","sport",0],["mega7395","بطولات الكرة الطائرة الشاطئية توعية","sport",0],["mega7396","بطولات سباق السيارات توعية","sport",0],["mega7397","بطولات رالي السيارات توعية","sport",0],["mega7398","بطولات الكارتينج توعية","sport",0],["mega7399","بطولات الملاكمة التايلاندية توعية","sport",0],["mega7400","بطولات التزلج اللوحي الثلجي توعية","sport",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7401","بطولات تزلج المنحدرات توعية","sport",0],["mega7402","بطولات التزلج الفني توعية","sport",0],["mega7403","بطولات الكيرلنج توعية","sport",0],["mega7404","بطولات ألعاب الموبا توعية","sport",0],["mega7405","بطولات البياثلون توعية","sport",0],["mega7406","بطولات كرة الماء توعية","sport",0],["mega7407","بطولات الكايت سيرف توعية","sport",0],["mega7408","بطولات الألواح الشراعية توعية","sport",0],["mega7409","بطولات الكاياك توعية","sport",0],["mega7410","بطولات الرافتينج النهري توعية","sport",0],["mega7411","بطولات الطيران الشراعي توعية","sport",0],["mega7412","بطولات القفز بالحبل المطاطي توعية","sport",0],["mega7413","بطولات الباركور توعية","sport",0],["mega7414","بطولات السكيت بورد توعية","sport",0],["mega7415","بطولات الدراجات الجبلية توعية","sport",0],["mega7416","بطولات الملاحة الرياضية توعية","sport",0],["mega7417","بطولات الخماسي الحديث توعية","sport",0],["mega7418","بطولات الكابادي توعية","sport",0],["mega7419","بطولات كرة الصالات توعية","sport",0],["mega7420","بطولات لعبة الغو توعية","sport",0],["mega7421","بطولات الماهجونغ توعية","sport",0],["mega7422","بطولات السكرابل توعية","sport",0],["mega7423","بطولات الضامة توعية","sport",0],["mega7424","بطولات المنقلة توعية","sport",0],["mega7425","أسئلة الكاروم","questions",0],["mega7426","أسئلة البيكلبول","questions",0],["mega7427","أسئلة النتبول","questions",0],["mega7428","أسئلة كرة المراوغة","questions",0],["mega7429","أسئلة الألتميت فريسبي","questions",0],["mega7430","أسئلة لعبة البريدج","questions",0],["mega7431","أسئلة التيك بول","questions",0],["mega7432","أسئلة مصارعة السومو","questions",0],["mega7433","أسئلة الكابويرا","questions",0],["mega7434","أسئلة الكيك بوكسينج","questions",0],["mega7435","أسئلة الجيو جيتسو البرازيلي","questions",0],["mega7436","أسئلة سباق الدرون","questions",0],["mega7437","أسئلة المهندس المدني","questions",0],["mega7438","أسئلة المحامي","questions",3],["mega7439","أسئلة القاضي","questions",3],["mega7440","أسئلة الصيدلي","questions",0],["mega7441","أسئلة الممرض","questions",0],["mega7442","أسئلة الطبيب البيطري","questions",0],["mega7443","أسئلة المعلم","questions",0],["mega7444","أسئلة الأستاذ الجامعي","questions",0],["mega7445","أسئلة المخرج","questions",0],["mega7446","أسئلة الممثل","questions",0],["mega7447","أسئلة كاتب السيناريو","questions",0],["mega7448","أسئلة ميكانيكي السيارات","questions",0],["mega7449","أسئلة الخياط","questions",0],["mega7450","أسئلة الحلاق","questions",0],["mega7451","أسئلة الشيف","questions",0],["mega7452","أسئلة النادل","questions",0],["mega7453","أسئلة سائق التاكسي","questions",0],["mega7454","أسئلة الطيار","questions",0],["mega7455","أسئلة مضيف الطيران","questions",0],["mega7456","أسئلة البحار","questions",0],["mega7457","أسئلة المزارع","questions",0],["mega7458","أسئلة صياد السمك","questions",0],["mega7459","أسئلة أمين المكتبة","questions",0],["mega7460","أسئلة الأرشيفي","questions",0],["mega7461","أسئلة المرشد السياحي","questions",0],["mega7462","أسئلة المدرب الرياضي","questions",0],["mega7463","أسئلة الحكم الرياضي","questions",0],["mega7464","أسئلة الشرطي","questions",3],["mega7465","أسئلة رجل الإطفاء","questions",0],["mega7466","أسئلة المسعف","questions",0],["mega7467","أسئلة مهندس البرمجيات","questions",0],["mega7468","أسئلة مصمم الجرافيك","questions",0],["mega7469","أسئلة مدير المنتج","questions",0],["mega7470","أسئلة رائد الأعمال","questions",0],["mega7471","أسئلة الصائغ","questions",0],["mega7472","أسئلة الإسكافي","questions",0],["mega7473","أسئلة المنجد","questions",0],["mega7474","أسئلة دهان المباني","questions",0],["mega7475","أسئلة عامل البناء","questions",0],["mega7476","أسئلة مهندس الطرق","questions",0],["mega7477","أسئلة مهندس الكهرباء","questions",0],["mega7478","أسئلة مهندس الميكانيكا","questions",0],["mega7479","أسئلة الجيولوجي","questions",0],["mega7480","أسئلة عالم الآثار","questions",0],["mega7481","أسئلة المؤرخ","questions",0],["mega7482","أسئلة الفيلسوف","questions",0],["mega7483","أسئلة حرفي الزجاج","questions",0],["mega7484","أسئلة فني الكهرباء الصناعية","questions",0],["mega7485","أسئلة المساح","questions",0],["mega7486","أسئلة الجزار","questions",0],["mega7487","أسئلة الأسود","questions",0],["mega7488","أسئلة النمور","questions",0],["mega7489","أسئلة الفهود","questions",0],["mega7490","أسئلة الأفيال","questions",0],["mega7491","أسئلة الزرافات","questions",0],["mega7492","أسئلة الحمير الوحشية","questions",0],["mega7493","أسئلة أفراس النهر","questions",0],["mega7494","أسئلة وحيد القرن","questions",0],["mega7495","أسئلة الغوريلا","questions",0],["mega7496","أسئلة الشمبانزي","questions",0],["mega7497","أسئلة الكنغر","questions",0],["mega7498","أسئلة الكوالا","questions",0],["mega7499","أسئلة الباندا العملاقة","questions",0],["mega7500","أسئلة الدببة القطبية","questions",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7501","أسئلة الذئاب","questions",0],["mega7502","أسئلة الثعالب","questions",0],["mega7503","أسئلة السناجب","questions",0],["mega7504","أسئلة القنافذ","questions",0],["mega7505","أسئلة الخفافيش","questions",0],["mega7506","أسئلة البوم","questions",0],["mega7507","أسئلة النسور والعقبان","questions",0],["mega7508","أسئلة الصقور","questions",0],["mega7509","أسئلة البطاريق","questions",0],["mega7510","أسئلة النعام","questions",0],["mega7511","أسئلة الطواويس","questions",0],["mega7512","أسئلة الببغاوات","questions",0],["mega7513","أسئلة البط","questions",0],["mega7514","أسئلة الإوز","questions",0],["mega7515","أسئلة الديك الرومي","questions",0],["mega7516","أسئلة الحمير","questions",0],["mega7517","أسئلة البغال","questions",0],["mega7518","أسئلة الغزلان","questions",0],["mega7519","أسئلة الوعول والماعز الجبلي","questions",0],["mega7520","أسئلة اللاما","questions",0],["mega7521","أسئلة الألبكة","questions",0],["mega7522","أسئلة الرنة","questions",0],["mega7523","أسئلة الموس","questions",0],["mega7524","أسئلة القنادس","questions",0],["mega7525","أسئلة ثعالب الماء","questions",0],["mega7526","أسئلة السلاحف البحرية","questions",0],["mega7527","أسئلة التماسيح","questions",0],["mega7528","أسئلة الضفادع","questions",0],["mega7529","أسئلة الأخطبوط","questions",0],["mega7530","أسئلة الحبار","questions",0],["mega7531","أسئلة قناديل البحر","questions",0],["mega7532","أسئلة نجوم البحر","questions",0],["mega7533","أسئلة أحصنة البحر","questions",0],["mega7534","أسئلة القروش","questions",0],["mega7535","أسئلة الدلافين","questions",0],["mega7536","أسئلة القرود","questions",0],["mega7537","أسئلة القمح","questions",0],["mega7538","تخزين الذرة","storage",0],["mega7539","تخزين القطن","storage",0],["mega7540","تخزين قصب السكر","storage",0],["mega7541","تخزين بنجر السكر","storage",0],["mega7542","تخزين البطاطس","storage",0],["mega7543","تخزين الطماطم","storage",0],["mega7544","تخزين الخيار","storage",0],["mega7545","تخزين الباذنجان","storage",0],["mega7546","تخزين الفلفل","storage",0],["mega7547","تخزين البصل","storage",0],["mega7548","تخزين الثوم","storage",0],["mega7549","تخزين الجزر","storage",0],["mega7550","تخزين الخس","storage",0],["mega7551","تخزين السبانخ","storage",0],["mega7552","تخزين البروكلي","storage",0],["mega7553","تخزين القرنبيط","storage",0],["mega7554","تخزين الكوسة","storage",0],["mega7555","تخزين البامية","storage",0],["mega7556","تخزين الملوخية","storage",0],["mega7557","تخزين العدس","storage",0],["mega7558","تخزين الحمص","storage",0],["mega7559","تخزين الفول","storage",0],["mega7560","تخزين الفاصوليا","storage",0],["mega7561","تخزين البازلاء","storage",0],["mega7562","تخزين التفاح","storage",0],["mega7563","تخزين الموز","storage",0],["mega7564","تخزين البرتقال","storage",0],["mega7565","تخزين الليمون","storage",0],["mega7566","تخزين العنب","storage",0],["mega7567","تخزين المانجو","storage",0],["mega7568","تخزين الفراولة","storage",0],["mega7569","تخزين البطيخ","storage",0],["mega7570","تخزين الشمام","storage",0],["mega7571","تخزين الخوخ","storage",0],["mega7572","تخزين المشمش","storage",0],["mega7573","تخزين التين","storage",0],["mega7574","مصطلحات الرمان","terms",0],["mega7575","مصطلحات الزيتون","terms",0],["mega7576","مصطلحات نخيل التمر","terms",0],["mega7577","مصطلحات جوز الهند","terms",0],["mega7578","مصطلحات الأناناس","terms",0],["mega7579","مصطلحات الكيوي","terms",0],["mega7580","مصطلحات الأفوكادو","terms",0],["mega7581","مصطلحات المطبخ المصري","terms",0],["mega7582","مصطلحات المطبخ الشامي","terms",0],["mega7583","مصطلحات المطبخ المغربي","terms",0],["mega7584","مصطلحات المطبخ الإيطالي","terms",0],["mega7585","مصطلحات المطبخ الياباني","terms",0],["mega7586","مصطلحات المطبخ الهندي","terms",0],["mega7587","مصطلحات مصر","terms",0],["mega7588","مصطلحات السعودية","terms",0],["mega7589","مصطلحات الإمارات","terms",0],["mega7590","مصطلحات قطر","terms",0],["mega7591","مصطلحات الكويت","terms",0],["mega7592","مصطلحات عُمان","terms",0],["mega7593","مصطلحات الأردن","terms",0],["mega7594","مصطلحات لبنان","terms",0],["mega7595","مصطلحات سوريا","terms",0],["mega7596","مصطلحات العراق","terms",0],["mega7597","مصطلحات اليمن","terms",0],["mega7598","مصطلحات فلسطين","terms",0],["mega7599","مصطلحات المغرب","terms",0],["mega7600","مصطلحات الجزائر","terms",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7601","مصطلحات تونس","terms",0],["mega7602","مصطلحات ليبيا","terms",0],["mega7603","مصطلحات السودان","terms",0],["mega7604","مصطلحات تركيا","terms",0],["mega7605","مصطلحات إيران","terms",0],["mega7606","مصطلحات باكستان","terms",0],["mega7607","مصطلحات الهند","terms",0],["mega7608","مصطلحات الصين","terms",0],["mega7609","مصطلحات اليابان","terms",0],["mega7610","مصطلحات كوريا الجنوبية","terms",0],["mega7611","مصطلحات إندونيسيا","terms",0],["mega7612","مصطلحات ماليزيا","terms",0],["mega7613","مصطلحات تايلاند","terms",0],["mega7614","مصطلحات فيتنام","terms",0],["mega7615","مصطلحات الفلبين","terms",0],["mega7616","مصطلحات أستراليا","terms",0],["mega7617","مصطلحات نيوزيلندا","terms",0],["mega7618","مصطلحات الولايات المتحدة","terms",0],["mega7619","مصطلحات كندا","terms",0],["mega7620","مصطلحات المكسيك","terms",0],["mega7621","مصطلحات البرازيل","terms",0],["mega7622","مصطلحات الأرجنتين","terms",0],["mega7623","مصطلحات تشيلي","terms",0],["mega7624","أخطاء شائعة في بيرو","mistakes",0],["mega7625","أخطاء شائعة في بريطانيا","mistakes",0],["mega7626","أخطاء شائعة في فرنسا","mistakes",0],["mega7627","أخطاء شائعة في ألمانيا","mistakes",0],["mega7628","أخطاء شائعة في إيطاليا","mistakes",0],["mega7629","أخطاء شائعة في إسبانيا","mistakes",0],["mega7630","أخطاء شائعة في البرتغال","mistakes",0],["mega7631","أخطاء شائعة في هولندا","mistakes",0],["mega7632","أخطاء شائعة في السويد","mistakes",0],["mega7633","أخطاء شائعة في النرويج","mistakes",0],["mega7634","أخطاء شائعة في اليونان","mistakes",0],["mega7635","أخطاء شائعة في روسيا","mistakes",0],["mega7636","أخطاء شائعة في جنوب أفريقيا","mistakes",0],["mega7637","أخطاء شائعة في اللغة الإنجليزية","mistakes",0],["mega7638","أخطاء شائعة في اللغة الفرنسية","mistakes",0],["mega7639","أخطاء شائعة في اللغة الألمانية","mistakes",0],["mega7640","أخطاء شائعة في اللغة الإسبانية","mistakes",0],["mega7641","أخطاء شائعة في اللغة الإيطالية","mistakes",0],["mega7642","أخطاء شائعة في اللغة البرتغالية","mistakes",0],["mega7643","أخطاء شائعة في اللغة الروسية","mistakes",0],["mega7644","أخطاء شائعة في اللغة الصينية الماندرين","mistakes",0],["mega7645","أخطاء شائعة في اللغة اليابانية","mistakes",0],["mega7646","أخطاء شائعة في اللغة الكورية","mistakes",0],["mega7647","أخطاء شائعة في اللغة الهندية","mistakes",0],["mega7648","أخطاء شائعة في اللغة الأوردية","mistakes",0],["mega7649","أخطاء شائعة في اللغة الفارسية","mistakes",0],["mega7650","أخطاء شائعة في اللغة التركية","mistakes",0],["mega7651","أخطاء شائعة في العبرية","mistakes",0],["mega7652","أخطاء شائعة في اللغة اليونانية","mistakes",0],["mega7653","أخطاء شائعة في اللغة اللاتينية","mistakes",0],["mega7654","أخطاء شائعة في اللغة السواحيلية","mistakes",0],["mega7655","أخطاء شائعة في اللغة الأمازيغية","mistakes",0],["mega7656","أخطاء شائعة في اللغة الكردية","mistakes",0],["mega7657","أخطاء شائعة في اللهجة المصرية","mistakes",0],["mega7658","أخطاء شائعة في اللهجة الشامية","mistakes",0],["mega7659","أخطاء شائعة في اللهجة الخليجية","mistakes",0],["mega7660","أخطاء شائعة في اللهجة المغربية","mistakes",0],["mega7661","أخطاء شائعة في العربية الفصحى","mistakes",0],["mega7662","أخطاء شائعة في النحو العربي","mistakes",0],["mega7663","أخطاء شائعة في الصرف العربي","mistakes",0],["mega7664","أخطاء شائعة في البلاغة العربية","mistakes",0],["mega7665","أخطاء شائعة في عروض الشعر","mistakes",0],["mega7666","أخطاء شائعة في الإملاء العربي","mistakes",0],["mega7667","أخطاء شائعة في علامات الترقيم","mistakes",0],["mega7668","أخطاء شائعة في الأبجدية العربية","mistakes",0],["mega7669","أخطاء شائعة في الحروف الصينية هانزي","mistakes",0],["mega7670","أخطاء شائعة في الكانجي الياباني","mistakes",0],["mega7671","أخطاء شائعة في الهيراغانا","mistakes",0],["mega7672","أخطاء شائعة في الكاتاكانا","mistakes",0],["mega7673","أخطاء شائعة في الهانغول الكوري","mistakes",0],["mega7674","أخطاء شائعة في الأبجدية السيريلية","mistakes",0],["mega7675","أخطاء شائعة في لغة الإشارة","mistakes",0],["mega7676","أخطاء شائعة في طريقة برايل","mistakes",0],["mega7677","أخطاء شائعة في شفرة مورس","mistakes",0],["mega7678","أخطاء شائعة في علم الصوتيات","mistakes",0],["mega7679","أخطاء شائعة في علم الدلالات","mistakes",0],["mega7680","أخطاء شائعة في علم المعاجم","mistakes",0],["mega7681","أخطاء شائعة في أصول الكلمات والاشتقاق","mistakes",0],["mega7682","أخطاء شائعة في ثنائية اللغة واكتسابها","mistakes",0],["mega7683","أخطاء شائعة في محادثة السفر","mistakes",0],["mega7684","أخطاء شائعة في المصطلحات الطبية بالإنجليزية","mistakes",0],["mega7685","أخطاء شائعة في المصطلحات القانونية","mistakes",3],["mega7686","أخطاء شائعة في الكتابة الإبداعية","mistakes",0],["mega7687","أخطاء شائعة في رياضيات الجبر","mistakes",0],["mega7688","مستقبل الهندسة الرياضية","future",0],["mega7689","مستقبل حساب المثلثات","future",0],["mega7690","مستقبل الإحصاء","future",0],["mega7691","مستقبل الاحتمالات","future",0],["mega7692","مستقبل المنطق الرياضي","future",0],["mega7693","مستقبل نظرية الأعداد","future",0],["mega7694","مستقبل التفاضل والتكامل","future",0],["mega7695","مستقبل الفيزياء الحرارية","future",0],["mega7696","مستقبل البصريات","future",0],["mega7697","مستقبل الصوتيات الفيزيائية","future",0],["mega7698","مستقبل الكهرومغناطيسية","future",0],["mega7699","مستقبل النسبية","future",0],["mega7700","مستقبل فيزياء الكم","future",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7701","مستقبل الذرة","future",0],["mega7702","مستقبل الجزيئات","future",0],["mega7703","مستقبل الكيمياء العضوية","future",0],["mega7704","مستقبل الكيمياء التحليلية","future",0],["mega7705","مستقبل الجدول الدوري","future",0],["mega7706","مستقبل الأحماض والقواعد","future",0],["mega7707","مستقبل الكيمياء الحيوية","future",0],["mega7708","مستقبل الخلية","future",0],["mega7709","مستقبل الوراثة","future",0],["mega7710","مستقبل التطور توعية علمية","future",0],["mega7711","مستقبل التشريح","future",0],["mega7712","مستقبل الفسيولوجيا","future",0],["mega7713","مستقبل الميكروبيولوجي","future",0],["mega7714","مستقبل الفيروسات","future",0],["mega7715","مستقبل المناعة","future",1],["mega7716","مستقبل علم النبات","future",0],["mega7717","مستقبل الجيولوجيا","future",0],["mega7718","مستقبل المعادن","future",0],["mega7719","مستقبل الصخور","future",0],["mega7720","مستقبل علم التربة","future",0],["mega7721","مستقبل المناخ","future",0],["mega7722","مستقبل الكواكب","future",0],["mega7723","مستقبل النجوم","future",0],["mega7724","مستقبل المجرات","future",0],["mega7725","مستقبل الثقوب السوداء","future",0],["mega7726","مستقبل القمر","future",0],["mega7727","مستقبل الشمس","future",0],["mega7728","مستقبل الكسوف والخسوف","future",0],["mega7729","مستقبل الجاذبية","future",0],["mega7730","مستقبل الطاقة","future",0],["mega7731","مستقبل الحركة والقوى","future",0],["mega7732","مستقبل علم الكهرباء","future",0],["mega7733","مستقبل المغناطيس","future",0],["mega7734","مستقبل الضوء","future",0],["mega7735","مستقبل علم الصوت","future",0],["mega7736","مستقبل الحرارة","future",0],["mega7737","مستقبل الهواتف الذكية","future",0],["mega7738","مستقبل الحواسيب المحمولة","future",0],["mega7739","مستقبل الأجهزة اللوحية","future",0],["mega7740","مستقبل الساعات الذكية","future",0],["mega7741","مستقبل السماعات","future",0],["mega7742","مستقبل الكاميرات الرقمية","future",0],["mega7743","مستقبل الطابعات","future",0],["mega7744","مستقبل الماسحات الضوئية","future",0],["mega7745","مستقبل الشاشات","future",0],["mega7746","مستقبل فأرة الحاسوب","future",0],["mega7747","مستقبل وحدات التخزين المحمولة","future",0],["mega7748","مستقبل الأقراص الصلبة وSSD","future",0],["mega7749","مستقبل ذاكرة رام","future",0],["mega7750","مستقبل المعالجات","future",0],["mega7751","مستقبل كروت الشاشة","future",0],["mega7752","مستقبل اللوحات الأم","future",0],["mega7753","مستقبل أنظمة التشغيل","future",0],["mega7754","مستقبل ويندوز","future",0],["mega7755","مستقبل لينكس","future",0],["mega7756","مستقبل أندرويد","future",0],["mega7757","مستقبل نظام آيفون iOS","future",0],["mega7758","مستقبل المتصفحات","future",0],["mega7759","مستقبل البريد الإلكتروني","future",0],["mega7760","مستقبل محركات البحث","future",0],["mega7761","مستقبل الخرائط الرقمية","future",0],["mega7762","مستقبل الدفع الإلكتروني","future",0],["mega7763","مستقبل المحافظ الرقمية","future",0],["mega7764","مستقبل كلمات المرور","future",0],["mega7765","مستقبل النسخ الاحتياطي","future",0],["mega7766","مستقبل اجتماعات الفيديو","future",0],["mega7767","مستقبل البث المباشر","future",0],["mega7768","مستقبل البودكاست التقني","future",0],["mega7769","مستقبل تحرير الصور","future",0],["mega7770","مستقبل النمذجة ثلاثية الأبعاد","future",0],["mega7771","مستقبل الواقع المعزز","future",0],["mega7772","مستقبل الطباعة الملونة","future",0],["mega7773","مستقبل المدن الذكية","future",0],["mega7774","مستقبل السيارات ذاتية القيادة","future",0],["mega7775","مستقبل الروبوتات المنزلية","future",0],["mega7776","مستقبل الذكاء الاصطناعي التوليدي","future",0],["mega7777","مستقبل التعلم الآلي","future",0],["mega7778","مستقبل معالجة اللغة الطبيعية","future",0],["mega7779","مستقبل الرؤية الحاسوبية","future",0],["mega7780","مستقبل البيانات الضخمة","future",0],["mega7781","مستقبل الحوسبة الكمومية","future",0],["mega7782","مستقبل التلفزيونات الذكية","future",0],["mega7783","مستقبل مكبرات الصوت الذكية","future",0],["mega7784","مستقبل الشواحن والكابلات","future",0],["mega7785","مستقبل البرامج المكتبية","future",0],["mega7786","مستقبل تحويل الملفات","future",0],["mega7787","مستقبل الثلاجة","future",0],["mega7788","تنظيم غسالة الملابس","basics",0],["mega7789","تنظيم مجفف الملابس","basics",0],["mega7790","تنظيم الفرن المنزلي","basics",0],["mega7791","تنظيم الميكروويف","basics",0],["mega7792","تنظيم خلاط المطبخ","basics",0],["mega7793","تنظيم عصارة الفواكه","basics",0],["mega7794","تنظيم المكنسة الكهربائية","basics",0],["mega7795","تنظيم مكواة الملابس","basics",0],["mega7796","تنظيم سخان المياه","basics",0],["mega7797","تنظيم المروحة المنزلية","basics",0],["mega7798","تنظيم المدفأة المنزلية","basics",0],["mega7799","تنظيم المصباح المنزلي","basics",0],["mega7800","تنظيم الأثاث الخشبي","basics",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7801","تنظيم الكنب المنزلي","basics",0],["mega7802","تنظيم الأسرة والمراتب","basics",0],["mega7803","تنظيم خزائن الملابس","basics",0],["mega7804","تنظيم الأبواب المنزلية","basics",0],["mega7805","تنظيم النوافذ المنزلية","basics",0],["mega7806","تنظيم أقفال الأبواب","basics",0],["mega7807","تنظيم مفاتيح الأبواب","basics",0],["mega7808","تنظيم المسامير والبراغي","basics",0],["mega7809","تنظيم مفك البراغي","basics",0],["mega7810","تنظيم المثقاب الكهربائي","basics",0],["mega7811","تنظيم المنشار اليدوي","basics",0],["mega7812","تنظيم المطرقة","basics",0],["mega7813","تنظيم مفتاح الربط","basics",0],["mega7814","تنظيم شريط القياس","basics",0],["mega7815","تنظيم الميزان المنزلي","basics",0],["mega7816","تنظيم ساعة الحائط","basics",0],["mega7817","تنظيم المرآة المنزلية","basics",0],["mega7818","تنظيم الزجاج المنزلي","basics",0],["mega7819","تنظيم ورق الحائط","basics",0],["mega7820","تنظيم الأرضيات المنزلية","basics",0],["mega7821","تنظيم السيراميك المنزلي","basics",0],["mega7822","تنظيم الرخام المنزلي","basics",0],["mega7823","تنظيم أدوات المطبخ","basics",0],["mega7824","تنظيم سكاكين المطبخ","basics",0],["mega7825","تنظيم أواني الطبخ","basics",0],["mega7826","تنظيم أطباق التقديم","basics",0],["mega7827","تنظيم الأكواب المنزلية","basics",0],["mega7828","تنظيم الحديقة المنزلية","basics",0],["mega7829","تنظيم أدوات الحديقة","basics",0],["mega7830","تنظيم الري المنزلي","basics",0],["mega7831","تنظيم حمام السباحة المنزلي","basics",0],["mega7832","تنظيم المصعد المنزلي","basics",0],["mega7833","تنظيم السلالم المنزلية","basics",0],["mega7834","تنظيم أسطح المنازل","basics",0],["mega7835","تنظيم الغلاية الكهربائية","basics",0],["mega7836","تنظيم محمصة الخبز","basics",0],["mega7837","تنظيم القانون (آلة موسيقية)","basics",3],["mega7838","مقارنة في الناي","compare",0],["mega7839","مقارنة في التشيلو","compare",0],["mega7840","مقارنة في الكونترباص","compare",0],["mega7841","مقارنة في الهارب","compare",0],["mega7842","مقارنة في الفلوت","compare",0],["mega7843","مقارنة في الكلارينيت","compare",0],["mega7844","مقارنة في الساكسفون","compare",0],["mega7845","مقارنة في الترومبيت","compare",0],["mega7846","مقارنة في الأكورديون","compare",0],["mega7847","مقارنة في الأورغ","compare",0],["mega7848","مقارنة في المزمار","compare",0],["mega7849","مقارنة في الرق","compare",0],["mega7850","مقارنة في الدف","compare",0],["mega7851","مقارنة في الطبلة","compare",0],["mega7852","مقارنة في المزهر","compare",0],["mega7853","مقارنة في الرسم الزيتي","compare",0],["mega7854","مقارنة في الرسم بالفحم","compare",0],["mega7855","مقارنة في الرسم بالباستيل","compare",0],["mega7856","مقارنة في الرسم الرقمي","compare",0],["mega7857","مقارنة في رسم الأنمي","compare",0],["mega7858","مقارنة في المانغا","compare",0],["mega7859","مقارنة في الكاريكاتير","compare",0],["mega7860","مقارنة في الخط الكوفي","compare",0],["mega7861","مقارنة في الخط الديواني","compare",0],["mega7862","مقارنة في الفسيفساء","compare",0],["mega7863","مقارنة في الزخرفة الخشبية","compare",0],["mega7864","مقارنة في نحت الخشب","compare",0],["mega7865","مقارنة في الأوريغامي","compare",0],["mega7866","مقارنة في قص الورق","compare",0],["mega7867","مقارنة في صناعة الشموع","compare",0],["mega7868","مقارنة في صناعة الصابون","compare",0],["mega7869","مقارنة في الغزل والنسيج","compare",0],["mega7870","مقارنة في صباغة الأقمشة","compare",0],["mega7871","سلامة الطباعة على القماش","safety",1],["mega7872","سلامة المسرح","safety",1],["mega7873","سلامة التمثيل","safety",1],["mega7874","سلامة الإخراج المسرحي","safety",1],["mega7875","سلامة التصوير السينمائي","safety",1],["mega7876","سلامة كتابة القصص","safety",1],["mega7877","سلامة كتابة الرواية","safety",1],["mega7878","سلامة الشعر العامي","safety",1],["mega7879","سلامة الربابة","safety",1],["mega7880","سلامة البزق","safety",1],["mega7881","سلامة الأرغول","safety",1],["mega7882","سلامة الترومبون","safety",1],["mega7883","سلامة الباسون","safety",1],["mega7884","سلامة صناعة الجلود","safety",1],["mega7885","سلامة فن الكولاج","safety",1],["mega7886","سلامة فن العرائس","safety",1],["mega7887","سلامة الجلد","safety",1],["mega7888","سلامة الأظافر","safety",1],["mega7889","سلامة الأذن","safety",1],["mega7890","سلامة الأنف","safety",1],["mega7891","سلامة الحلق","safety",1],["mega7892","سلامة الرئة","safety",1],["mega7893","سلامة الكبد","safety",1],["mega7894","سلامة الكلى","safety",1],["mega7895","سلامة الأمعاء","safety",1],["mega7896","سلامة العضلات","safety",1],["mega7897","سلامة الأعصاب","safety",1],["mega7898","سلامة الدماغ","safety",1],["mega7899","سلامة التوتر","safety",1],["mega7900","سلامة القلق","safety",1]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega7901","سلامة الاكتئاب","safety",1],["mega7902","سلامة الإدمان","safety",1],["mega7903","سلامة السمنة","safety",1],["mega7904","سلامة النحافة","safety",1],["mega7905","سلامة اللياقة القلبية","safety",1],["mega7906","سلامة تمارين الإطالة","safety",1],["mega7907","سلامة وضعية الجسم","safety",1],["mega7908","سلامة آلام الرقبة","safety",1],["mega7909","سلامة آلام الكتف","safety",1],["mega7910","سلامة آلام الركبة","safety",1],["mega7911","سلامة الإصابات الرياضية","safety",1],["mega7912","سلامة الحروق","safety",1],["mega7913","سلامة الجروح","safety",1],["mega7914","سلامة الكسور","safety",1],["mega7915","سلامة اللدغات","safety",1],["mega7916","سلامة التسمم الغذائي","safety",1],["mega7917","سلامة الحمى","safety",1],["mega7918","سلامة السعال","safety",1],["mega7919","سلامة الزكام","safety",1],["mega7920","سلامة الإنفلونزا","safety",1],["mega7921","سلامة كورونا","safety",1],["mega7922","سلامة ضغط العين","safety",1],["mega7923","سلامة السمع","safety",1],["mega7924","سلامة اللثة","safety",1],["mega7925","سلامة الفم","safety",1],["mega7926","سلامة الغدة الدرقية","safety",1],["mega7927","سلامة الهرمونات","safety",1],["mega7928","سلامة الدورة الشهرية","safety",1],["mega7929","سلامة نمو الأطفال","safety",1],["mega7930","سلامة المناعة","safety",1],["mega7931","سلامة الجهاز البولي والمثانة","safety",1],["mega7932","سلامة صحة القدم","safety",1],["mega7933","سلامة التوازن والدوخة","safety",1],["mega7934","سلامة الأنيميا","safety",1],["mega7935","سلامة الكوليسترول","safety",1],["mega7936","سلامة التنفس والاسترخاء","safety",1],["mega7937","سلامة القانون المدني","safety",1],["mega7938","مستقبل القانون الجنائي","future",3],["mega7939","مستقبل قانون العمل","future",3],["mega7940","مستقبل العقود","future",3],["mega7941","مستقبل قانون الشركات","future",3],["mega7942","مستقبل الضرائب","future",2],["mega7943","مستقبل الجمارك","future",3],["mega7944","مستقبل الملكية الفكرية","future",0],["mega7945","مستقبل براءات الاختراع","future",3],["mega7946","مستقبل حقوق النشر","future",3],["mega7947","مستقبل التحكيم","future",3],["mega7948","مستقبل الوساطة","future",3],["mega7949","مستقبل المحاكم","future",3],["mega7950","مستقبل الإدارة المالية","future",0],["mega7951","مستقبل الميزانية الشخصية","future",2],["mega7952","مستقبل الادخار","future",2],["mega7953","مستقبل القروض","future",2],["mega7954","مستقبل بطاقات الائتمان","future",2],["mega7955","مستقبل الرهن العقاري","future",2],["mega7956","مستقبل السندات","future",2],["mega7957","مستقبل صناديق الاستثمار","future",2],["mega7958","مستقبل ريادة الأعمال","future",0],["mega7959","مستقبل خطة العمل","future",0],["mega7960","مستقبل دراسة الجدوى","future",0],["mega7961","مستقبل إدارة المخاطر","future",0],["mega7962","مستقبل إدارة الجودة","future",0],["mega7963","مستقبل الإنتاجية","future",0],["mega7964","مستقبل المشتريات","future",2],["mega7965","مستقبل العلاقات العامة","future",0],["mega7966","مستقبل خدمة ما بعد البيع","future",0],["mega7967","مستقبل تحليل السوق","future",0],["mega7968","مستقبل تحليل المنافسين","future",0],["mega7969","مستقبل المحتوى التسويقي","future",0],["mega7970","مستقبل البريد التسويقي","future",0],["mega7971","مستقبل إدارة الفرق","future",0],["mega7972","مستقبل القيادة","future",0],["mega7973","مستقبل اجتماعات العمل","future",0],["mega7974","مستقبل السيرة الذاتية","future",0],["mega7975","مستقبل العمل عن بعد","future",0],["mega7976","مستقبل إدارة المكاتب","future",0],["mega7977","مستقبل حماية المستهلك","future",0],["mega7978","مستقبل الامتياز التجاري","future",2],["mega7979","مستقبل إدارة الأزمات","future",0],["mega7980","مستقبل إدارة التغيير","future",0],["mega7981","مستقبل إدارة الأداء","future",0],["mega7982","مستقبل التدريب والتطوير","future",0],["mega7983","مستقبل السلامة المهنية","future",0],["mega7984","مستقبل أخلاقيات العمل","future",0],["mega7985","مستقبل حوكمة الشركات","future",0],["mega7986","مستقبل التخطيط الاستراتيجي","future",0],["mega7987","مستقبل رياضيات ابتدائي","future",0],["mega7988","تلخيص رياضيات إعدادي","review",0],["mega7989","تلخيص رياضيات ثانوي","review",0],["mega7990","تلخيص علوم ابتدائي","review",0],["mega7991","تلخيص علوم إعدادي","review",0],["mega7992","تلخيص لغة عربية ابتدائي","review",0],["mega7993","تلخيص لغة عربية إعدادي","review",0],["mega7994","تلخيص لغة عربية ثانوي","review",0],["mega7995","تلخيص إنجليزية مدرسية","review",0],["mega7996","تلخيص قواعد إنجليزية","review",0],["mega7997","تلخيص فرنسية مدرسية","review",0],["mega7998","تلخيص دراسات اجتماعية","review",0],["mega7999","تلخيص تربية دينية تعليمية","review",0],["mega8000","تلخيص فلسفة","review",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega8001","تلخيص علم نفس","review",0],["mega8002","تلخيص علم اجتماع","review",0],["mega8003","تلخيص تاريخ مصر","review",0],["mega8004","تلخيص تاريخ إسلامي تعليمي","review",0],["mega8005","تلخيص حضارة فرعونية","review",0],["mega8006","تلخيص آثار مصرية","review",0],["mega8007","تلخيص مذاكرة فعالة","review",0],["mega8008","تلخيص مراجعة امتحانات","review",0],["mega8009","تلخيص حل مسائل وتمارين","review",0],["mega8010","تلخيص كتابة مقال مدرسي","review",0],["mega8011","تلخيص بحث مدرسي","review",0],["mega8012","تلخيص عرض تقديمي مدرسي","review",0],["mega8013","تلخيص تعلم ذاتي","review",0],["mega8014","تلخيص تعليم إلكتروني","review",0],["mega8015","تلخيص تنظيم دروس خصوصية","review",0],["mega8016","تلخيص إدارة الواجبات","review",0],["mega8017","تلخيص تركيز وانتباه","review",0],["mega8018","تلخيص خرائط ذهنية","review",0],["mega8019","تلخيص تلخيص الدروس","review",0],["mega8020","تلخيص بطاقات تعليمية","review",0],["mega8021","تلخيص اختبارات ذاتية","review",0],["mega8022","تلخيص كتابة يوميات","review",0],["mega8023","تلخيص تدوين ملاحظات","review",0],["mega8024","تلخيص برمجة أطفال","review",0],["mega8025","تلخيص مسابقات علمية","review",0],["mega8026","تلخيص منح دراسية","review",0],["mega8027","تلخيص جامعات وتوجيه","review",0],["mega8028","تلخيص تخصصات جامعية","review",0],["mega8029","تلخيص دراسة الطب","review",0],["mega8030","تلخيص دراسة الهندسة","review",0],["mega8031","تلخيص دراسة القانون","review",3],["mega8032","تلخيص دراسة التجارة","review",2],["mega8033","تلخيص دراسة الآداب","review",0],["mega8034","تلخيص التفاضل والتكامل المدرسي","review",0],["mega8035","تلخيص إحصاء مدرسي","review",0],["mega8036","تلخيص الهندسة المدرسية","review",0],["mega8037","تلخيص الدراجات الكهربائية","review",0],["mega8038","أسئلة السكوتر الكهربائي","questions",0],["mega8039","أسئلة مترو الأنفاق","questions",0],["mega8040","أسئلة الأتوبيسات","questions",0],["mega8041","أسئلة الترام","questions",0],["mega8042","أسئلة السفن","questions",0],["mega8043","أسئلة الغواصات","questions",0],["mega8044","أسئلة الطائرات الشراعية","questions",0],["mega8045","أسئلة المنطاد","questions",0],["mega8046","أسئلة الصواريخ","questions",0],["mega8047","أسئلة المركبات الفضائية","questions",0],["mega8048","أسئلة الشاحنات","questions",0],["mega8049","أسئلة الجرارات الزراعية","questions",0],["mega8050","أسئلة الرافعات","questions",0],["mega8051","أسئلة الحفارات","questions",0],["mega8052","أسئلة السيارات الهجينة","questions",0],["mega8053","أسئلة إطارات السيارات","questions",0],["mega8054","أسئلة محركات السيارات","questions",0],["mega8055","أسئلة الوقود","questions",0],["mega8056","أسئلة محطات الوقود","questions",0],["mega8057","أسئلة الطرق السريعة","questions",0],["mega8058","أسئلة الجسور","questions",0],["mega8059","أسئلة الأنفاق","questions",0],["mega8060","أسئلة الموانئ","questions",0],["mega8061","أسئلة المطارات","questions",0],["mega8062","أسئلة المدن","questions",0],["mega8063","أسئلة القرى","questions",0],["mega8064","أسئلة الأسواق","questions",0],["mega8065","أسئلة المولات","questions",0],["mega8066","أسئلة المكتبات","questions",0],["mega8067","أسئلة أماكن المدارس","questions",0],["mega8068","أسئلة أماكن المستشفيات","questions",0],["mega8069","أسئلة عمارة المساجد","questions",0],["mega8070","أسئلة عمارة الكنائس","questions",0],["mega8071","أسئلة القلاع","questions",0],["mega8072","أسئلة الأهرامات","questions",0],["mega8073","أسئلة المعابد الأثرية","questions",0],["mega8074","أسئلة حدائق الحيوان","questions",0],["mega8075","أسئلة الشلالات","questions",0],["mega8076","أسئلة الكهوف","questions",0],["mega8077","أسئلة الجزر","questions",0],["mega8078","أسئلة القطب الشمالي","questions",0],["mega8079","أسئلة القطب الجنوبي","questions",0],["mega8080","أسئلة جمع الطوابع","questions",0],["mega8081","أسئلة جمع العملات","questions",2],["mega8082","أسئلة طي الورق كهواية","questions",0],["mega8083","أسئلة ألغاز البازل","questions",0],["mega8084","أسئلة الألعاب اللوحية","questions",0],["mega8085","أسئلة النماذج المصغرة","questions",0],["mega8086","أسئلة جمع البطاقات البريدية","questions",0],["mega8087","أسئلة الكريكيت","questions",0],["mega8088","أسئلة الرغبي","questions",0],["mega8089","أسئلة هوكي الجليد","questions",0],["mega8090","أسئلة هوكي الميدان","questions",0],["mega8091","أسئلة الجمباز","questions",0],["mega8092","أسئلة المصارعة","questions",0],["mega8093","أسئلة الجودو","questions",0],["mega8094","أسئلة التايكوندو","questions",0],["mega8095","أسئلة الغوص","questions",0],["mega8096","أسئلة التجديف","questions",0],["mega8097","أسئلة ألعاب القوى","questions",0],["mega8098","أسئلة الترايثلون","questions",0],["mega8099","أسئلة البيسبول","questions",0],["mega8100","أسئلة كرة القدم الأمريكية","questions",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega8101","أسئلة اللاكروس","questions",0],["mega8102","أسئلة الدومينو","questions",0],["mega8103","أسئلة طاولة الزهر","questions",0],["mega8104","أسئلة الكوتشينة","questions",0],["mega8105","أسئلة الكلمات المتقاطعة","questions",0],["mega8106","أسئلة مكعب روبيك","questions",0],["mega8107","أسئلة تنظيف المنزل","questions",0],["mega8108","أسئلة تنظيم وترتيب البيت","questions",0],["mega8109","أسئلة الديكور الداخلي","questions",0],["mega8110","أسئلة السباكة","questions",0],["mega8111","أسئلة الكهرباء المنزلية","questions",0],["mega8112","أسئلة النجارة","questions",0],["mega8113","أسئلة الحدادة واللحام","questions",0],["mega8114","أسئلة التكييف والتبريد","questions",0],["mega8115","أسئلة الأجهزة المنزلية","questions",0],["mega8116","أسئلة غسيل وكي الملابس","questions",0],["mega8117","أسئلة التخزين والتعبئة","questions",0],["mega8118","أسئلة نقل العفش","questions",0],["mega8119","أسئلة أمن المنزل","questions",0],["mega8120","أسئلة إضاءة المنزل","questions",0],["mega8121","أسئلة الستائر والمفروشات","questions",0],["mega8122","أسئلة السجاد","questions",0],["mega8123","أسئلة تصميم المطابخ","questions",0],["mega8124","أسئلة تجديد الحمامات","questions",0],["mega8125","أسئلة البلكونة والنباتات الداخلية","questions",0],["mega8126","أسئلة العزل الحراري والصوتي","questions",0],["mega8127","أسئلة الحلويات","questions",0],["mega8128","أسئلة المخبوزات والعجائن","questions",0],["mega8129","أسئلة التوابل والبهارات","questions",0],["mega8130","أسئلة حفظ الأغذية","questions",0],["mega8131","أسئلة المطبخ الصحي","questions",0],["mega8132","أسئلة وصفات الأطفال","questions",0],["mega8133","أسئلة الشواء والمشويات","questions",0],["mega8134","أسئلة الأسماك والمأكولات البحرية","questions",0],["mega8135","أسئلة اللحوم","questions",0],["mega8136","أسئلة الخضار والفاكهة","questions",0],["mega8137","أسئلة الأجبان والألبان","questions",0],["mega8138","أسئلة البيض","questions",0],["mega8139","أسئلة الأرز والمكرونة","questions",0],["mega8140","أسئلة الشوربات","questions",0],["mega8141","أسئلة السلطات","questions",0],["mega8142","أسئلة الصوصات","questions",0],["mega8143","أسئلة البيتزا","questions",0],["mega8144","أسئلة البرجر والساندويتشات","questions",0],["mega8145","أسئلة الآيس كريم","questions",0],["mega8146","أسئلة الشوكولاتة","questions",0],["mega8147","إسعافات الأسنان توعية","health",1],["mega8148","إسعافات العيون توعية","health",1],["mega8149","إسعافات النوم توعية","health",1],["mega8150","إسعافات التغذية توعية","health",1],["mega8151","إسعافات الفيتامينات والمعادن توعية","health",1],["mega8152","إسعافات ضغط الدم توعية","health",1],["mega8153","إسعافات السكري توعية","health",1],["mega8154","إسعافات الصحة النفسية توعية","health",1],["mega8155","إسعافات الحمل والرضاعة توعية","health",1],["mega8156","إسعافات كبار السن توعية","health",1],["mega8157","إسعافات اللقاحات توعية","health",1],["mega8158","إسعافات الحساسية توعية","health",1],["mega8159","إسعافات آلام الظهر توعية","health",1],["mega8160","إسعافات الصداع توعية","health",1],["mega8161","إسعافات الهضم والمعدة توعية","health",1],["mega8162","إسعافات صحة القلب توعية","health",1],["mega8163","إسعافات التنفس والربو توعية","health",1],["mega8164","إسعافات العظام والمفاصل توعية","health",1],["mega8165","إسعافات الإقلاع عن التدخين توعية","health",1],["mega8166","إسعافات شرب الماء والترطيب توعية","health",1],["mega8167","أسئلة الفيزياء","questions",0],["mega8168","أسئلة الكيمياء","questions",0],["mega8169","أسئلة الترجمة","questions",0],["mega8170","أسئلة الصحافة والإعلام","questions",0],["mega8171","أسئلة التسويق","questions",0],["mega8172","أسئلة المبيعات","questions",2],["mega8173","أسئلة المحاسبة","questions",2],["mega8174","أسئلة إدارة المشاريع","questions",0],["mega8175","أسئلة الموارد البشرية","questions",0],["mega8176","أسئلة خدمة العملاء","questions",0],["mega8177","أسئلة اللوجستيات والشحن","questions",0],["mega8178","أسئلة التأمين","questions",2],["mega8179","أسئلة البنوك","questions",2],["mega8180","أسئلة الاستثمار","questions",2],["mega8181","أسئلة التجارة الإلكترونية","questions",2],["mega8182","أسئلة الإعلانات","questions",0],["mega8183","أسئلة الهوية البصرية والبراندنج","questions",0],["mega8184","أسئلة التسعير","questions",2],["mega8185","أسئلة المخزون والمستودعات","questions",2],["mega8186","أسئلة العمل الحر فريلانس","questions",0],["mega8187","سلامة الذكاء الاصطناعي","safety",0],["mega8188","سلامة الروبوتات","safety",0],["mega8189","سلامة الشبكات والإنترنت","safety",0],["mega8190","سلامة الأمن السيبراني","safety",0],["mega8191","سلامة تحليل البيانات","safety",0],["mega8192","سلامة مونتاج الفيديو","safety",0],["mega8193","سلامة هندسة الصوت","safety",0],["mega8194","سلامة الطباعة ثلاثية الأبعاد","safety",0],["mega8195","سلامة الطاقة الشمسية","safety",0],["mega8196","سلامة الموتوسيكلات","safety",0],["mega8197","سلامة الطيران والطائرات","safety",0],["mega8198","سلامة الأقمار الصناعية","safety",0],["mega8199","سلامة تطبيقات الموبايل","safety",0],["mega8200","سلامة ألعاب الفيديو","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega8201","سلامة الواقع الافتراضي","safety",0],["mega8202","سلامة البلوك تشين","safety",0],["mega8203","سلامة الحوسبة السحابية","safety",0],["mega8204","سلامة إنترنت الأشياء","safety",0],["mega8205","سلامة البطاريات والشحن","safety",0],["mega8206","سلامة القطط","safety",0],["mega8207","أسئلة الكلاب","questions",0],["mega8208","أسئلة الأشجار والغابات","questions",0],["mega8209","أسئلة الورد والزهور","questions",0],["mega8210","أسئلة البحار والمحيطات","questions",0],["mega8211","أسئلة الجبال","questions",0],["mega8212","أسئلة الصحراء","questions",0],["mega8213","أسئلة الأنهار والبحيرات","questions",0],["mega8214","أسئلة البراكين والزلازل","questions",0],["mega8215","أسئلة إعادة التدوير","questions",0],["mega8216","أسئلة حماية الحياة البرية","questions",0],["mega8217","أسئلة الحشرات","questions",0],["mega8218","أسئلة الثعابين والزواحف","questions",0],["mega8219","أسئلة الطيور البرية","questions",0],["mega8220","أسئلة الحيتان والدلافين","questions",0],["mega8221","أسئلة الجمال","questions",0],["mega8222","أسئلة الأغنام والماعز","questions",0],["mega8223","أسئلة الأبقار والجاموس","questions",0],["mega8224","أسئلة الأرانب","questions",0],["mega8225","أسئلة الحمام","questions",0],["mega8226","أسئلة الغناء والطرب","questions",0],["mega8227","أسئلة العود","questions",0],["mega8228","أسئلة البيانو","questions",0],["mega8229","أسئلة الكمان","questions",0],["mega8230","أسئلة الجيتار","questions",0],["mega8231","أسئلة الطبول والإيقاع","questions",0],["mega8232","أسئلة الرقص","questions",0],["mega8233","أسئلة التطريز","questions",0],["mega8234","أسئلة الكروشيه والتريكو","questions",0],["mega8235","أسئلة الفخار والخزف","questions",0],["mega8236","أسئلة الزجاج الملون","questions",0],["mega8237","أسئلة المجوهرات والإكسسوارات","questions",0],["mega8238","أسئلة الأزياء والموضة","questions",0],["mega8239","أسئلة المكياج","questions",0],["mega8240","أسئلة النحت","questions",0],["mega8241","أسئلة الألوان المائية","questions",0],["mega8242","أسئلة الزخرفة الإسلامية","questions",0],["mega8243","أسئلة العمارة","questions",0],["mega8244","أسئلة المتاحف","questions",0],["mega8245","أسئلة الفولكلور والتراث","questions",0],["mega8246","أسئلة الأمثال الشعبية","questions",0],["mega8247","أسئلة الحكم والأقوال","questions",0],["mega8248","أسئلة الدول والعواصم","questions",0],["mega8249","أسئلة عملات العالم","questions",2],["mega8250","أسئلة أعلام الدول","questions",0],["mega8251","أسئلة الاختراعات والمخترعون","questions",0],["mega8252","أسئلة العلماء والمفكرون","questions",0],["mega8253","أسئلة المعلومات العامة","questions",0],["mega8254","أسئلة الفنادق والضيافة","questions",0],["mega8255","أسئلة الخرائط والملاحة","questions",0],["mega8256","أسئلة الحدائق والمتنزهات","questions",0],["mega8257","أسئلة الشواطئ","questions",0],["mega8258","أسئلة الرحلات البرية","questions",0],["mega8259","أسئلة الزواج والخطوبة","questions",0],["mega8260","أسئلة الهدايا","questions",0],["mega8261","أسئلة الآداب والإتيكيت","questions",0],["mega8262","أسئلة التواصل والعلاقات","questions",0],["mega8263","أسئلة الصداقة","questions",0],["mega8264","أسئلة الجيران والمجتمع","questions",0],["mega8265","أسئلة التطوع والعمل الخيري","questions",0],["mega8266","أسئلة لغة الجسد","questions",0],["mega8267","أسئلة حروف وأصوات الأطفال","questions",0],["mega8268","أسئلة أرقام وحساب الأطفال","questions",0],["mega8269","أسئلة قصص الأطفال","questions",0],["mega8270","أسئلة الألعاب التعليمية","questions",0],["mega8271","أسئلة علوم الأطفال","questions",0],["mega8272","أسئلة التقويم والمواعيد","questions",0],["mega8273","أسئلة القياسات وتحويلات الوحدات","questions",0],["mega8274","أسئلة الألوان وخلطها","questions",0],["mega8275","أسئلة الرموز والإيموجي","questions",0],["mega8276","أسئلة اختصارات لوحة المفاتيح","questions",0],["mega8277","أسئلة الذاكرة والتذكر","questions",0],["mega8278","أسئلة إدارة الوقت","questions",0],["mega8279","أسئلة العادات اليومية","questions",0],["mega8280","أسئلة القراءة السريعة","questions",0],["mega8281","أسئلة الخطابة والإلقاء","questions",0],["mega8282","أسئلة التفاوض","questions",0],["mega8283","أسئلة حل المشكلات","questions",0],["mega8284","أسئلة التفكير النقدي","questions",0],["mega8285","أسئلة اليويو","questions",0],["mega8286","أسئلة الكاراتيه","questions",0],["mega8287","أسئلة الكونغ فو","questions",0],["mega8288","أسئلة الأيكيدو","questions",0],["mega8289","أسئلة المبارزة","questions",0],["mega8290","أسئلة الرماية الرياضية","questions",0],["mega8291","أسئلة القفز بالمظلات","questions",0],["mega8292","أسئلة ركوب الأمواج","questions",0],["mega8293","أسئلة التزلج على الماء","questions",0],["mega8294","أسئلة الكرة الطائرة الشاطئية","questions",0],["mega8295","أسئلة سباق السيارات","questions",0],["mega8296","أسئلة رالي السيارات","questions",0],["mega8297","أسئلة الكارتينج","questions",0],["mega8298","أسئلة الملاكمة التايلاندية","questions",0],["mega8299","أسئلة التزلج اللوحي الثلجي","questions",0],["mega8300","أسئلة تزلج المنحدرات","questions",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}
{
(function(root){var d=[["mega8301","أسئلة التزلج الفني","questions",0],["mega8302","أسئلة الكيرلنج","questions",0],["mega8303","أسئلة ألعاب الموبا","questions",0],["mega8304","أسئلة البياثلون","questions",0],["mega8305","أسئلة كرة الماء","questions",0],["mega8306","أسئلة الكايت سيرف","questions",0],["mega8307","أسئلة الألواح الشراعية","questions",0],["mega8308","أسئلة الكاياك","questions",0],["mega8309","أسئلة الرافتينج النهري","questions",0],["mega8310","أسئلة الطيران الشراعي","questions",0],["mega8311","أسئلة القفز بالحبل المطاطي","questions",0],["mega8312","أسئلة الباركور","questions",0],["mega8313","أسئلة السكيت بورد","questions",0],["mega8314","أسئلة الدراجات الجبلية","questions",0],["mega8315","أسئلة الملاحة الرياضية","questions",0],["mega8316","أسئلة الخماسي الحديث","questions",0],["mega8317","أسئلة الكابادي","questions",0],["mega8318","أسئلة كرة الصالات","questions",0],["mega8319","أسئلة لعبة الغو","questions",0],["mega8320","أسئلة الماهجونغ","questions",0],["mega8321","أسئلة السكرابل","questions",0],["mega8322","أسئلة الضامة","questions",0],["mega8323","أسئلة المنقلة","questions",0],["mega8324","خطة تعلم الكاروم","plan",0],["mega8325","خطة تعلم البيكلبول","plan",0],["mega8326","خطة تعلم النتبول","plan",0],["mega8327","خطة تعلم كرة المراوغة","plan",0],["mega8328","خطة تعلم الألتميت فريسبي","plan",0],["mega8329","خطة تعلم لعبة البريدج","plan",0],["mega8330","خطة تعلم التيك بول","plan",0],["mega8331","خطة تعلم مصارعة السومو","plan",0],["mega8332","خطة تعلم الكابويرا","plan",0],["mega8333","خطة تعلم الكيك بوكسينج","plan",0],["mega8334","خطة تعلم الجيو جيتسو البرازيلي","plan",0],["mega8335","خطة تعلم سباق الدرون","plan",0],["mega8336","خطة تعلم المهندس المدني","plan",0],["mega8337","خطة تعلم المحامي","plan",3],["mega8338","خطة تعلم القاضي","plan",3],["mega8339","خطة تعلم الصيدلي","plan",0],["mega8340","خطة تعلم الممرض","plan",0],["mega8341","خطة تعلم الطبيب البيطري","plan",0],["mega8342","خطة تعلم المعلم","plan",0],["mega8343","خطة تعلم الأستاذ الجامعي","plan",0],["mega8344","خطة تعلم المخرج","plan",0],["mega8345","خطة تعلم الممثل","plan",0],["mega8346","خطة تعلم كاتب السيناريو","plan",0],["mega8347","خطة تعلم ميكانيكي السيارات","plan",0],["mega8348","خطة تعلم الخياط","plan",0],["mega8349","خطة تعلم الحلاق","plan",0],["mega8350","خطة تعلم الشيف","plan",0],["mega8351","خطة تعلم النادل","plan",0],["mega8352","خطة تعلم سائق التاكسي","plan",0],["mega8353","خطة تعلم الطيار","plan",0],["mega8354","خطة تعلم مضيف الطيران","plan",0],["mega8355","خطة تعلم البحار","plan",0],["mega8356","خطة تعلم المزارع","plan",0],["mega8357","خطة تعلم صياد السمك","plan",0],["mega8358","خطة تعلم أمين المكتبة","plan",0],["mega8359","خطة تعلم الأرشيفي","plan",0],["mega8360","خطة تعلم المرشد السياحي","plan",0],["mega8361","خطة تعلم المدرب الرياضي","plan",0],["mega8362","خطة تعلم الحكم الرياضي","plan",0],["mega8363","خطة تعلم الشرطي","plan",3],["mega8364","خطة تعلم رجل الإطفاء","plan",0],["mega8365","خطة تعلم المسعف","plan",0],["mega8366","خطة تعلم مهندس البرمجيات","plan",0],["mega8367","خطة تعلم مصمم الجرافيك","plan",0],["mega8368","خطة تعلم مدير المنتج","plan",0],["mega8369","خطة تعلم رائد الأعمال","plan",0],["mega8370","خطة تعلم الصائغ","plan",0],["mega8371","خطة تعلم الإسكافي","plan",0],["mega8372","سلامة المنجد","safety",0],["mega8373","سلامة دهان المباني","safety",0],["mega8374","سلامة عامل البناء","safety",0],["mega8375","سلامة مهندس الطرق","safety",0],["mega8376","سلامة مهندس الكهرباء","safety",0],["mega8377","سلامة مهندس الميكانيكا","safety",0],["mega8378","سلامة الجيولوجي","safety",0],["mega8379","سلامة عالم الآثار","safety",0],["mega8380","سلامة المؤرخ","safety",0],["mega8381","سلامة الفيلسوف","safety",0],["mega8382","سلامة حرفي الزجاج","safety",0],["mega8383","سلامة فني الكهرباء الصناعية","safety",0],["mega8384","سلامة المساح","safety",0],["mega8385","سلامة الجزار","safety",0],["mega8386","سلامة الأسود","safety",0],["mega8387","سلامة النمور","safety",0],["mega8388","سلامة الفهود","safety",0],["mega8389","سلامة الأفيال","safety",0],["mega8390","سلامة الزرافات","safety",0],["mega8391","سلامة الحمير الوحشية","safety",0],["mega8392","سلامة أفراس النهر","safety",0],["mega8393","سلامة وحيد القرن","safety",0],["mega8394","سلامة الغوريلا","safety",0],["mega8395","سلامة الشمبانزي","safety",0],["mega8396","سلامة الكنغر","safety",0],["mega8397","سلامة الكوالا","safety",0],["mega8398","سلامة الباندا العملاقة","safety",0],["mega8399","سلامة الدببة القطبية","safety",0],["mega8400","سلامة الذئاب","safety",0]];if(typeof module==='object'&&module.exports)module.exports=d;else{(root.AimoMegaData=root.AimoMegaData||[]).push.apply(root.AimoMegaData,d);}})(typeof self!=='undefined'?self:this);
}