{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLungawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"lungawareness","name":"الرئة توعية","trigger":"صحة الرئة","emoji":"🫁","intro":"أنا مساعد الرئة توعية 🫁 أقدّم توعية عامة عن التنفس وتبادل الغازات وحماية الرئة من الدخان والغبار، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: الإنسان بيتنفس حوالي ١٢ إلى ٢٠ مرة في الدقيقة وقت الراحة عند كثير من البالغين؛ الرقم لوحده مش تشخيص، والأهم ملاحظة ضيق النفس غير المعتاد ومراجعة الطبيب.","concepts":[["تبادل الغازات","تبادل الغازات","في الحويصلات الهوائية بيمر الأكسجين للدم ويخرج ثاني أكسيد الكربون، ودي وظيفة الرئة الأساسية."],["التدخين","التدخين","التدخين من أكبر أعداء الرئة، والإقلاع عنه في أي عمر خطوة وقاية مهمة والدعم الطبي بيساعد كثيرين."],["الغبار والمهنة","الغبار والمهنة","التعرض المهني للغبار والأبخرة يحتاج وسائل حماية مناسبة ومتابعة صحية دورية حسب طبيعة العمل."],["ضيق النفس","ضيق النفس","ضيق النفس المفاجئ أو الشديد أو المصحوب بألم صدر أو زرقة شفاه حالة طارئة تستدعي إسعافًا فورًا."],["السعال المستمر","السعال المستمر","السعال اللي بيستمر أسابيع أو مصحوب بدم أو فقدان وزن أو عرق ليلي يستدعي تقييم طبيب صدر."],["النشاط البدني","النشاط البدني","النشاط البدني المنتظم باعتدال بيدعم كفاءة التنفس واللياقة العامة عند أغلب الناس الأصحاء."],["التهوية","التهوية","تهوية الأماكن المغلقة وتقليل الدخان والروائح النفاذة بيقللوا تهيّج الجهاز التنفسي."],["قياس التنفس","قياس التنفس","اختبار وظائف التنفس عند المختص بيقيس كفاءة الرئة بأرقام، وهو أدق من الانطباع الشخصي وحده."]],"quiz":[["إيه الفكرة الأساسية عن تبادل الغازات؟","الرئة تتبادل الأكسجين وثاني أكسيد الكربون"],["ليه التدخين مهم في التوعية الصحية؟","الإقلاع عن التدخين يحمي الرئة"],["إيه اللي لازم نفتكره بخصوص الغبار والمهنة؟","الحماية المهنية من الغبار ضرورية"],["ازاي نفهم ضيق النفس بشكل صحيح؟","ضيق النفس المفاجئ طارئ"],["إيه الفكرة الأساسية عن السعال المستمر؟","السعال المستمر يستدعي طبيب صدر"],["ليه النشاط البدني مهم في التوعية الصحية؟","النشاط المعتدل يدعم التنفس"],["إيه اللي لازم نفتكره بخصوص التهوية؟","التهوية تقلل التهيّج"],["ازاي نفهم قياس التنفس بشكل صحيح؟","وظائف التنفس تُقاس عند مختص"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioLiverawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"liverawareness","name":"الكبد توعية","trigger":"صحة الكبد","emoji":"🧬","intro":"أنا مساعد الكبد توعية 🧬 أقدّم توعية عامة عن دور الكبد في الأيض وتنقية الجسم وعادات حمايته، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتشرب مشروبات محلاة يوميًا، فتقليلها من ٧ مرات أسبوعيًا إلى مرتين يعني خفضًا حوالي ٧١٪؛ تغييرات صغيرة مستمرة أهون من حمية قاسية قصيرة.","concepts":[["وظائف الكبد","وظائف الكبد","الكبد بيعالج المغذيات وينتج العصارة الصفراوية ويساعد في التعامل مع كثير من المواد، وهو عضو محوري في الأيض."],["الدهون على الكبد","الدهون على الكبد","تراكم الدهون على الكبد شائع ويرتبط غالبًا بنمط الحياة، وتشخيصه ومتابعته عند الطبيب بالفحوصات المناسبة."],["الكحول","الكحول","الكحول ممكن يضر الكبد ضررًا بالغًا، وتجنّبه أو الإقلاع عنه بدعم مختص خطوة حماية أساسية."],["الأدوية والمكملات","الأدوية والمكملات","بعض الأدوية والمكملات والأعشاب ممكن تجهد الكبد، فلا تأخذ منتجات مجهولة وأخبر طبيبك بكل ما تتناوله."],["التهاب الكبد الفيروسي","التهاب الكبد الفيروسي","فيروسات التهاب الكبد لها طرق انتقال ووقاية ولقاحات لبعضها، والمعلومة الدقيقة والفحص عند الطبيب أو جهة صحية موثوقة."],["اصفرار العين","اصفرار العين","اصفرار بياض العين أو الجلد أو بول داكن جدًا علامات تستدعي تقييمًا طبيًا سريعًا وعدم الانتظار."],["الوزن والحركة","الوزن والحركة","الحفاظ على وزن صحي ونشاط منتظم وغذاء متوازن عادات عامة تدعم صحة الكبد عند أغلب الناس."],["تحاليل الكبد","تحاليل الكبد","تحاليل وظائف الكبد أرقام يفسّرها الطبيب في سياق الحالة، ورقم واحد لوحده مش حكم نهائي على صحتك."]],"quiz":[["إيه الفكرة الأساسية عن وظائف الكبد؟","الكبد محور الأيض وتنقية المواد"],["ليه الدهون على الكبد مهم في التوعية الصحية؟","دهون الكبد تُتابَع عند الطبيب"],["إيه اللي لازم نفتكره بخصوص الكحول؟","الكحول يضر الكبد"],["ازاي نفهم الأدوية والمكملات بشكل صحيح؟","أخبر طبيبك بكل الأدوية والمكملات"],["إيه الفكرة الأساسية عن التهاب الكبد الفيروسي؟","الوقاية والفحص عند جهة صحية موثوقة"],["ليه اصفرار العين مهم في التوعية الصحية؟","الاصفرار يستدعي تقييمًا سريعًا"],["إيه اللي لازم نفتكره بخصوص الوزن والحركة؟","الوزن الصحي والحركة يدعمان الكبد"],["ازاي نفهم تحاليل الكبد بشكل صحيح؟","تحاليل الكبد يفسّرها الطبيب في سياقها"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioKidneyawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kidneyawareness","name":"الكلى توعية","trigger":"صحة الكلى","emoji":"🫘","intro":"أنا مساعد الكلى توعية 🫘 أقدّم توعية عامة عن تصفية الدم وتوازن السوائل وعلامات تستدعي متابعة الكلى، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو ضغطك بيُقاس في البيت وسجّلت ١٤ قراءة في أسبوعين، فالمتوسط والسجل المنظم أفيد للطبيب من قراءة واحدة منفردة.","concepts":[["وظيفة الكلى","وظيفة الكلى","الكليتان بتصفّيا الدم من الفضلات وتنظّما الماء والأملاح وتساعدا في ضبط ضغط الدم."],["ضغط الدم","ضغط الدم","ارتفاع ضغط الدم غير المتابع ممكن يضر الكلى مع الوقت، ومتابعة الضغط مع الطبيب وقاية مهمة."],["السكري والكلى","السكري والكلى","السكري يحتاج متابعة دورية لوظائف الكلى والبول حسب إرشاد الطبيب، لأن الضرر المبكر غالبًا بلا أعراض واضحة."],["المسكنات","المسكنات","الإفراط في بعض المسكنات ممكن يجهد الكلى، فلا تستخدمها باستمرار من نفسك واسأل الطبيب أو الصيدلي."],["تورّم الجسم","تورّم الجسم","تورّم الوجه أو الساقين المستمر أو قلة البول الملحوظة علامات تستدعي تقييمًا طبيًا."],["دم في البول","دم في البول","ظهور دم في البول يستدعي مراجعة طبيب وعدم تجاهله حتى لو اختفى وحده."],["حصوات الكلى","حصوات الكلى","ألم شديد في الجنب مع غثيان أو دم في البول ممكن يرتبط بحصوة ويحتاج تقييمًا طبيًا عاجلًا خصوصًا مع حرارة."],["الملح والماء","الملح والماء","تقليل الملح الزائد وشرب الماء بانتظام عادات عامة، لكن كمية السوائل المناسبة لمرضى الكلى يحددها الطبيب."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة الكلى؟","الكلى تصفّي وتنظّم الماء والأملاح"],["ليه ضغط الدم مهم في التوعية الصحية؟","متابعة الضغط تحمي الكلى"],["إيه اللي لازم نفتكره بخصوص السكري والكلى؟","السكري يحتاج متابعة دورية للكلى"],["ازاي نفهم المسكنات بشكل صحيح؟","الإفراط في المسكنات يجهد الكلى"],["إيه الفكرة الأساسية عن تورّم الجسم؟","التورّم المستمر أو قلة البول يستدعيان طبيبًا"],["ليه دم في البول مهم في التوعية الصحية؟","دم البول يستدعي طبيبًا"],["إيه اللي لازم نفتكره بخصوص حصوات الكلى؟","ألم الجنب الشديد مع حرارة عاجل"],["ازاي نفهم الملح والماء بشكل صحيح؟","سوائل مرضى الكلى يحددها الطبيب"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBowelawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bowelawareness","name":"الأمعاء توعية","trigger":"صحة الأمعاء","emoji":"🦠","intro":"أنا مساعد الأمعاء توعية 🦠 أقدّم توعية عامة عن الهضم والامتصاص وحركة الأمعاء وعادات الألياف، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتاكل خضارًا في وجبة واحدة يوميًا وزوّدتها لوجبتين، فأنت ضاعفت فرص الألياف اليومية؛ التدرّج أريح للأمعاء من الزيادة المفاجئة.","concepts":[["دور الأمعاء","دور الأمعاء","الأمعاء الدقيقة بتمتص أغلب المغذيات، والغليظة بتمتص الماء وتكوّن البراز، وحركتهما المنتظمة جزء من راحة الهضم."],["الألياف","الألياف","الألياف من الخضار والفواكه والحبوب الكاملة والبقول بتدعم حركة الأمعاء، وزيادتها تدريجيًا أريح من قفزة مفاجئة."],["الإمساك","الإمساك","الإمساك المستمر أو المصحوب بدم أو ألم شديد أو فقدان وزن يستدعي تقييم طبيب بدل الاعتماد الدائم على منتجات من نفسك."],["الإسهال","الإسهال","الإسهال الشديد أو المصحوب بدم أو حرارة أو علامات جفاف خصوصًا عند الأطفال وكبار السن يستدعي رعاية طبية."],["تغيّر عادة الإخراج","تغيّر عادة الإخراج","تغيّر مستمر في عادة الإخراج لأسابيع، خصوصًا مع دم أو فقدان وزن، سبب مهم لمراجعة طبيب جهاز هضمي."],["البكتيريا النافعة","البكتيريا النافعة","أمعاؤنا فيها مجتمع ميكروبي طبيعي بيتأثر بالغذاء ونمط الحياة، والادعاءات التسويقية عن منتجات سحرية تستحق الحذر."],["الحركة","الحركة","النشاط البدني المنتظم بيدعم حركة الأمعاء عند كثير من الناس ضمن نمط حياة متوازن."],["ألم البطن الشديد","ألم البطن الشديد","ألم بطن شديد مفاجئ أو بطن صلب أو قيء مستمر أو عدم خروج غازات علامات تستدعي طوارئ."]],"quiz":[["إيه الفكرة الأساسية عن دور الأمعاء؟","الأمعاء للامتصاص وتكوين البراز"],["ليه الألياف مهم في التوعية الصحية؟","الألياف التدريجية تدعم حركة الأمعاء"],["إيه اللي لازم نفتكره بخصوص الإمساك؟","الإمساك المستمر مع علامات مقلقة يستدعي طبيبًا"],["ازاي نفهم الإسهال بشكل صحيح؟","الإسهال مع دم أو جفاف يستدعي رعاية"],["إيه الفكرة الأساسية عن تغيّر عادة الإخراج؟","تغيّر الإخراج المستمر يستدعي طبيبًا"],["ليه البكتيريا النافعة مهم في التوعية الصحية؟","الحذر من ادعاءات المنتجات السحرية"],["إيه اللي لازم نفتكره بخصوص الحركة؟","الحركة تدعم الأمعاء"],["ازاي نفهم ألم البطن الشديد بشكل صحيح؟","ألم البطن الشديد المفاجئ طارئ"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioMuscleawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"muscleawareness","name":"العضلات توعية","trigger":"صحة العضلات","emoji":"💪","intro":"أنا مساعد العضلات توعية 💪 أقدّم توعية عامة عن قوة العضلات والمرونة والاستشفاء والوقاية من الإجهاد، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو عملت تمارين مقاومة خفيفة ٢٠ دقيقة مرتين أسبوعيًا، فده ٤٠ دقيقة أسبوعيًا؛ الانتظام التدريجي أهم من جلسة عنيفة واحدة.","concepts":[["وظيفة العضلات","وظيفة العضلات","العضلات بتحرّك الجسم وبتحمي المفاصل وبتدعم التوازن والتمثيل الغذائي، وقوتها بتقل مع قلة الاستخدام."],["التدرّج","التدرّج","زيادة الحمل التدريبية تدريجيًا بتقلل فرصة الإجهاد والإصابة مقارنة بالقفز المفاجئ لأوزان أو مجهود كبير."],["الاستشفاء","الاستشفاء","النوم الكافي وأيام الراحة بين الجلسات الشديدة جزء من بناء القوة، مش كسل ولا تضييع وقت."],["البروتين","البروتين","الغذاء المتوازن اللي فيه بروتين كافٍ بيدعم العضلات، والاحتياج الدقيق بيختلف حسب العمر والنشاط والحالة الصحية."],["ألم العضلات","ألم العضلات","ألم عضلي خفيف بعد مجهود جديد شائع، لكن الألم الشديد أو التورّم أو الضعف المفاجئ يستدعي تقييمًا طبيًا."],["الإحماء","الإحماء","إحماء قصير قبل المجهود وتهدئة بعده عادات بتجهّز الجسم وتقلل الشد المفاجئ عند كثير من الناس."],["الشد العضلي","الشد العضلي","الشد المتكرر أو المصحوب بضعف أو تنميل أو تورّم يستحق مناقشة مع طبيب بدل تجاهله."],["كبار السن","كبار السن","الحفاظ على قوة العضلات مع التقدم في العمر بيدعم الاستقلال وتقليل خطر السقوط، وبإشراف مختص عند الحاجة."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة العضلات؟","العضلات للحركة وحماية المفاصل والتوازن"],["ليه التدرّج مهم في التوعية الصحية؟","التدرّج يقلل الإجهاد والإصابة"],["إيه اللي لازم نفتكره بخصوص الاستشفاء؟","الاستشفاء جزء من بناء القوة"],["ازاي نفهم البروتين بشكل صحيح؟","البروتين الكافي يدعم العضلات"],["إيه الفكرة الأساسية عن ألم العضلات؟","الألم الشديد أو الضعف المفاجئ يستدعي طبيبًا"],["ليه الإحماء مهم في التوعية الصحية؟","الإحماء والتهدئة عادات وقاية"],["إيه اللي لازم نفتكره بخصوص الشد العضلي؟","الشد المتكرر مع ضعف يستدعي طبيبًا"],["ازاي نفهم كبار السن بشكل صحيح؟","قوة العضلات تدعم الاستقلال مع العمر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioNerveawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"nerveawareness","name":"الأعصاب توعية","trigger":"صحة الأعصاب","emoji":"⚡","intro":"أنا مساعد الأعصاب توعية ⚡ أقدّم توعية عامة عن إشارات الأعصاب والإحساس والحركة وعلامات الخطر العصبية، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو سجّلت نوبات التنميل ولقيتها ٦ مرات في أسبوعين، فالمعدل ٣ مرات أسبوعيًا؛ السجل الزمني بيساعد طبيب الأعصاب يفهم النمط.","concepts":[["إشارات الأعصاب","إشارات الأعصاب","الأعصاب بتنقل إشارات الإحساس والحركة بين الجسم والدماغ والحبل الشوكي بسرعة كبيرة."],["التنميل","التنميل","تنميل مستمر أو متكرر أو مصحوب بضعف يستدعي تقييم طبيب، لأن أسبابه متعددة ولا تُعرف بالوصف وحده."],["ضعف مفاجئ","ضعف مفاجئ","ضعف مفاجئ في وجه أو ذراع أو ساق أو صعوبة كلام علامات طارئة تستدعي إسعافًا فورًا وعدم الانتظار."],["ألم عصبي","ألم عصبي","ألم حارق أو كالصدمات في مسار معين ممكن يكون عصبي المنشأ، وتشخيصه عند الطبيب بالفحص وربما اختبارات."],["فيتامينات الأعصاب","فيتامينات الأعصاب","نقص بعض الفيتامينات ممكن يؤثر في الأعصاب، لكن أخذ مكملات بجرعات كبيرة من نفسك مش آمن دائمًا واسأل الطبيب."],["السكري والأعصاب","السكري والأعصاب","السكري غير المتابع ممكن يؤثر في أعصاب القدمين مع الوقت، والفحص الدوري والعناية بالقدم مهمّان."],["الضغط على عصب","الضغط على عصب","أوضاع متكررة أو ضغط طويل على معصم أو كوع ممكن يهيّج عصبًا، وتعديل الوضعية وفواصل الحركة عادات وقاية."],["التشنجات","التشنجات","نوبة تشنج أو فقدان وعي تستدعي رعاية طبية وتقييمًا متخصصًا، وعدم وضع أي شيء في فم المصاب أثناء النوبة."]],"quiz":[["إيه الفكرة الأساسية عن إشارات الأعصاب؟","الأعصاب تنقل الإحساس والحركة"],["ليه التنميل مهم في التوعية الصحية؟","التنميل المستمر أو مع ضعف يستدعي طبيبًا"],["إيه اللي لازم نفتكره بخصوص ضعف مفاجئ؟","الضعف المفاجئ وصعوبة الكلام طارئان"],["ازاي نفهم ألم عصبي بشكل صحيح؟","الألم الحارق قد يكون عصبيًا ويُشخَّص طبيًا"],["إيه الفكرة الأساسية عن فيتامينات الأعصاب؟","المكملات الكبيرة بلا إشراف ليست آمنة دائمًا"],["ليه السكري والأعصاب مهم في التوعية الصحية؟","متابعة السكري تحمي أعصاب القدمين"],["إيه اللي لازم نفتكره بخصوص الضغط على عصب؟","فواصل الحركة وتعديل الوضعية وقاية"],["ازاي نفهم التشنجات بشكل صحيح؟","نوبة التشنج تستدعي رعاية طبية"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBrainawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"brainawareness","name":"الدماغ توعية","trigger":"صحة الدماغ","emoji":"🧠","intro":"أنا مساعد الدماغ توعية 🧠 أقدّم توعية عامة عن وظائف الدماغ والنوم والنشاط الذهني وعلامات الخطر، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو نمت ٦ ساعات بدل ٨ في ٥ ليالٍ، فالنقص التراكمي ١٠ ساعات في الأسبوع؛ ملاحظة النوم جزء من فهم تركيزك ومزاجك.","concepts":[["شبكة الدماغ","شبكة الدماغ","الدماغ شبكة خلايا عصبية بتعالج الإحساس والذاكرة واللغة والقرارات، وبتتأثر بالنوم والنشاط والصحة العامة."],["النوم والدماغ","النوم والدماغ","النوم الكافي بيدعم التركيز والذاكرة والمزاج، والحرمان المتكرر منه بيضعف الأداء الذهني عند أغلب الناس."],["النشاط البدني","النشاط البدني","الحركة المنتظمة بتدعم صحة القلب والدماغ معًا ضمن نمط حياة متوازن."],["التعلم مدى الحياة","التعلم مدى الحياة","تعلم مهارات جديدة والقراءة والتفاعل الاجتماعي أنشطة محفّزة للذهن في كل عمر."],["إصابة الرأس","إصابة الرأس","ضربة رأس مصحوبة بقيء متكرر أو نعاس غير معتاد أو تشنج أو ضعف تستدعي طوارئ فورًا."],["الصداع المفاجئ الشديد","الصداع المفاجئ الشديد","صداع مفاجئ شديد جدًا غير معتاد أو مصحوب بضعف أو اضطراب رؤية أو كلام حالة طارئة."],["ضغط الدم والدماغ","ضغط الدم والدماغ","متابعة ضغط الدم والسكري والكوليسترول مع الطبيب بتحمي أوعية الدماغ على المدى الطويل."],["الذاكرة والنسيان","الذاكرة والنسيان","نسيان متزايد بيؤثر في الحياة اليومية يستحق تقييم طبيب، لأن أسبابه متعددة وبعضها قابل للتعامل المبكر."]],"quiz":[["إيه الفكرة الأساسية عن شبكة الدماغ؟","الدماغ شبكة للذاكرة واللغة والقرار"],["ليه النوم والدماغ مهم في التوعية الصحية؟","النوم يدعم التركيز والذاكرة"],["إيه اللي لازم نفتكره بخصوص النشاط البدني؟","الحركة تدعم القلب والدماغ"],["ازاي نفهم التعلم مدى الحياة بشكل صحيح؟","التعلم والتفاعل يحفّزان الذهن"],["إيه الفكرة الأساسية عن إصابة الرأس؟","ضربة الرأس مع قيء أو نعاس طارئة"],["ليه الصداع المفاجئ الشديد مهم في التوعية الصحية؟","الصداع المفاجئ الشديد جدًا طارئ"],["إيه اللي لازم نفتكره بخصوص ضغط الدم والدماغ؟","متابعة الضغط والسكري تحمي الدماغ"],["ازاي نفهم الذاكرة والنسيان بشكل صحيح؟","النسيان المؤثر يوميًا يستدعي تقييمًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioStressawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"stressawareness","name":"التوتر توعية","trigger":"التوتر","emoji":"🌿","intro":"أنا مساعد التوتر توعية 🌿 أقدّم توعية عامة عن فهم التوتر اليومي وإدارته بعادات صحية ودعم مناسب، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو خصصت ١٠ دقائق تهدئة يوميًا، فده ٧٠ دقيقة أسبوعيًا؛ وقت قصير منتظم أهون من انتظار إجازة طويلة بعيدة.","concepts":[["استجابة التوتر","استجابة التوتر","التوتر استجابة طبيعية للضغوط، لكن استمراره الشديد ممكن يؤثر في النوم والتركيز والجسم."],["علامات التوتر","علامات التوتر","شد عضلي وصداع واضطراب نوم وتشتت وعصبية علامات شائعة ممكن ترتبط بالتوتر، لكنها ليست تشخيصًا وحدها."],["تنظيم اليوم","تنظيم اليوم","تقسيم المهام لأجزاء صغيرة وترتيب الأولويات بيقلل الإحساس بالغمر عند كثير من الناس."],["الحركة والنوم","الحركة والنوم","النشاط البدني المنتظم ونوم كافٍ من أقوى عادات دعم التوازن النفسي اليومي."],["الكافيين","الكافيين","الإفراط في الكافيين ممكن يزوّد القلق واضطراب النوم عند بعض الناس، وملاحظة تأثيره عليك مفيدة."],["الدعم الاجتماعي","الدعم الاجتماعي","الكلام مع شخص موثوق أو مختص وقت الضغط الشديد خطوة قوة، مش ضعف ولا عيب."],["فترات راحة","فترات راحة","فواصل قصيرة منتظمة أثناء العمل بتساعد الذهن والجسم على الاستشفاء بدل الإنهاك المتواصل."],["متى تطلب مختصًا","متى تطلب مختصًا","لو التوتر بيعطّل شغلك أو نومك أو علاقاتك لفترة، فمراجعة مختص نفسي أو طبيب خطوة مناسبة."]],"quiz":[["إيه الفكرة الأساسية عن استجابة التوتر؟","التوتر طبيعي واستمراره الشديد مؤثر"],["ليه علامات التوتر مهم في التوعية الصحية؟","علامات التوتر ليست تشخيصًا وحدها"],["إيه اللي لازم نفتكره بخصوص تنظيم اليوم؟","تقسيم المهام يقلل الغمر"],["ازاي نفهم الحركة والنوم بشكل صحيح؟","الحركة والنوم يدعمان التوازن"],["إيه الفكرة الأساسية عن الكافيين؟","الكافيين الزائد قد يزيد القلق"],["ليه الدعم الاجتماعي مهم في التوعية الصحية؟","طلب الدعم خطوة قوة"],["إيه اللي لازم نفتكره بخصوص فترات راحة؟","الفواصل القصيرة تساعد الاستشفاء"],["ازاي نفهم متى تطلب مختصًا بشكل صحيح؟","تعطيل الحياة اليومية يستدعي مختصًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioAnxietyawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"anxietyawareness","name":"القلق توعية","trigger":"القلق توعية","emoji":"🕊️","intro":"أنا مساعد القلق توعية 🕊️ أقدّم توعية عامة عن فهم القلق وأعراضه العامة وطلب الدعم دون وصمة، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو قيّمت قلقك من ١٠ وسجّلته أسبوعًا، فمتوسط الدرجات وملاحظة المواقف المصاحبة بيساعدا المختص يفهم النمط بدل الاعتماد على يوم واحد.","concepts":[["قلق طبيعي ومرضي","قلق طبيعي ومرضي","قلق عابر قبل امتحان أو مقابلة طبيعي، لكن القلق الشديد المستمر المعطّل للحياة يستحق دعمًا متخصصًا."],["أعراض جسدية","أعراض جسدية","خفقان وتعرّق وشد عضلي واضطراب معدة ممكن تصاحب القلق، لكن أعراضًا مشابهة قد تكون جسدية وتحتاج طبيبًا."],["نوبات الهلع","نوبات الهلع","نوبة هلع مخيفة لكن ألم الصدر أو ضيق النفس أول مرة أو بشكل مختلف يستدعي تقييمًا طبيًا عاجلًا لاستبعاد أسباب جسدية."],["التجنّب","التجنّب","تجنّب المواقف المخيفة بيريح لحظيًا لكنه ممكن يثبّت القلق مع الوقت، والتعامل التدريجي يكون بإرشاد مختص."],["التنفس البطيء","التنفس البطيء","إبطاء التنفس بهدوء ممكن يساعد بعض الناس وقت التوتر، وهو مهارة مساندة لا بديل عن علاج عند الحاجة."],["النوم والكافيين","النوم والكافيين","قلة النوم وكثرة الكافيين والمنبهات ممكن يزوّدوا حساسية القلق عند بعض الأشخاص."],["العلاج النفسي","العلاج النفسي","العلاجات النفسية المنظمة بتساعد كثيرين في فهم القلق وإدارته، والمختص بيحدد المناسب لكل حالة."],["طلب المساعدة","طلب المساعدة","طلب المساعدة النفسية خطوة صحية عادية، ولو راودتك أفكار إيذاء النفس فاطلب مساعدة عاجلة فورًا."]],"quiz":[["إيه الفكرة الأساسية عن قلق طبيعي ومرضي؟","القلق المعطّل المستمر يستحق دعمًا"],["ليه أعراض جسدية مهم في التوعية الصحية؟","الأعراض الجسدية قد تحتاج طبيبًا أيضًا"],["إيه اللي لازم نفتكره بخصوص نوبات الهلع؟","ألم الصدر وضيق النفس يُقيَّمان عاجلًا"],["ازاي نفهم التجنّب بشكل صحيح؟","التجنّب قد يثبّت القلق"],["إيه الفكرة الأساسية عن التنفس البطيء؟","التنفس البطيء مهارة مساندة"],["ليه النوم والكافيين مهم في التوعية الصحية؟","النوم والكافيين يؤثران في القلق"],["إيه اللي لازم نفتكره بخصوص العلاج النفسي؟","العلاج النفسي المنظم يساعد كثيرين"],["ازاي نفهم طلب المساعدة بشكل صحيح؟","أفكار إيذاء النفس تستدعي مساعدة عاجلة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioDepressionawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"depressionawareness","name":"الاكتئاب توعية","trigger":"الاكتئاب توعية","emoji":"🌅","intro":"أنا مساعد الاكتئاب توعية 🌅 أقدّم توعية عامة عن فهم الاكتئاب كحالة صحية وطلب الدعم والعلاج المناسب، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو لاحظت انخفاض مزاجك وطاقتك أغلب أيام أسبوعين متتاليين، فده نمط يستحق تسجيله ومناقشته مع طبيب أو مختص نفسي، مش مجرد يوم وحش.","concepts":[["ليس كسلًا","ليس كسلًا","الاكتئاب حالة صحية بتؤثر في المزاج والطاقة والاهتمام، وهو مش كسل ولا ضعف شخصية."],["علامات شائعة","علامات شائعة","حزن مستمر وفقدان اهتمام وتغيّر نوم وشهية وطاقة وتركيز علامات تستحق تقييم مختص لو استمرت وعطّلت الحياة."],["أسباب متعددة","أسباب متعددة","العوامل الوراثية والنفسية والاجتماعية والجسدية ممكن تتداخل، فلا يوجد سبب واحد بسيط لكل حالة."],["الحركة والضوء","الحركة والضوء","نشاط بدني منتظم وضوء نهار وتواصل اجتماعي عادات داعمة، لكنها لا تغني عن علاج متخصص عند الحاجة."],["العلاج موجود","العلاج موجود","العلاج النفسي والأدوية عند وصف الطبيب خيارات فعّالة لكثيرين، واختيارها ومتابعتها عند مختص فقط."],["دعم قريب","دعم قريب","الاستماع دون حكم وتشجيع طلب المساعدة ومرافقة المواعيد دعم حقيقي لشخص يعاني."],["أفكار إيذاء النفس","أفكار إيذاء النفس","أفكار إيذاء النفس أو الانتحار تستدعي مساعدة عاجلة فورًا من طوارئ أو شخص موثوق قريب وعدم البقاء وحيدًا."],["التعافي تدريجي","التعافي تدريجي","التحسن غالبًا تدريجي وبيحتاج وقتًا ومتابعة، والانتكاسة لا تعني فشل الشخص."]],"quiz":[["إيه الفكرة الأساسية عن ليس كسلًا؟","الاكتئاب حالة صحية لا كسل"],["ليه علامات شائعة مهم في التوعية الصحية؟","العلامات المستمرة المعطّلة تستدعي مختصًا"],["إيه اللي لازم نفتكره بخصوص أسباب متعددة؟","أسباب الاكتئاب متعددة متداخلة"],["ازاي نفهم الحركة والضوء بشكل صحيح؟","العادات داعمة لا بديل عن العلاج"],["إيه الفكرة الأساسية عن العلاج موجود؟","خيارات العلاج عند مختص فقط"],["ليه دعم قريب مهم في التوعية الصحية؟","الاستماع وتشجيع المساعدة دعم حقيقي"],["إيه اللي لازم نفتكره بخصوص أفكار إيذاء النفس؟","أفكار إيذاء النفس عاجلة فورًا"],["ازاي نفهم التعافي تدريجي بشكل صحيح؟","التحسن تدريجي والانتكاسة ليست فشلًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioAddictionawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"addictionawareness","name":"الإدمان توعية","trigger":"الإدمان توعية","emoji":"🧭","intro":"أنا مساعد الإدمان توعية 🧭 أقدّم توعية عامة عن فهم الإدمان كمرض قابل للعلاج وطلب الدعم دون وصمة، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو سجّلت أيام الاستخدام في شهر ولقيتها ٢٠ يومًا من ٣٠، فالنسبة ٦٧٪؛ السجل الصادق بيساعد المختص يبني خطة دعم واقعية.","concepts":[["مرض لا عيب أخلاقي","مرض لا عيب أخلاقي","الإدمان اضطراب صحي بيؤثر في الدماغ والسلوك، والتعافي ممكن بالدعم والعلاج المناسبين."],["علامات الاعتماد","علامات الاعتماد","الحاجة المتزايدة وفقدان السيطرة والاستمرار رغم الضرر علامات تستدعي تقييم مختص إدمان."],["الانسحاب","الانسحاب","أعراض الانسحاب من بعض المواد ممكن تكون خطيرة، فلا توقفها فجأة وحدك واسأل طبيبًا عن الطريق الآمن."],["المحفّزات","المحفّزات","أماكن وأشخاص ومشاعر معينة ممكن تحفّز الرغبة، ومعرفتها جزء من خطة الوقاية من الانتكاس."],["الدعم الأسري","الدعم الأسري","دعم الأسرة بحدود واضحة ودون تمكين للاستخدام بيساعد التعافي، والإرشاد الأسري المتخصص مفيد."],["الانتكاس","الانتكاس","الانتكاس لا يلغي التقدم السابق، والعودة السريعة لطلب الدعم أفضل من الاستسلام والخجل."],["إدمان الشاشات","إدمان الشاشات","الاستخدام القهري للألعاب أو الشاشات المعطّل للنوم والدراسة والعمل يستحق تنظيمًا ودعمًا متخصصًا عند الحاجة."],["طلب المساعدة","طلب المساعدة","مراكز علاج الإدمان والمستشفيات والطبيب النفسي أبواب مساعدة سرية في أماكن كثيرة، وطلبها خطوة شجاعة."]],"quiz":[["إيه الفكرة الأساسية عن مرض لا عيب أخلاقي؟","الإدمان اضطراب صحي قابل للتعافي"],["ليه علامات الاعتماد مهم في التوعية الصحية؟","فقدان السيطرة رغم الضرر علامة مهمة"],["إيه اللي لازم نفتكره بخصوص الانسحاب؟","انسحاب بعض المواد خطير بلا إشراف"],["ازاي نفهم المحفّزات بشكل صحيح؟","معرفة المحفّزات وقاية من الانتكاس"],["إيه الفكرة الأساسية عن الدعم الأسري؟","دعم بحدود واضحة يساعد التعافي"],["ليه الانتكاس مهم في التوعية الصحية؟","الانتكاس لا يلغي التقدم"],["إيه اللي لازم نفتكره بخصوص إدمان الشاشات؟","الاستخدام المعطّل يستحق دعمًا"],["ازاي نفهم طلب المساعدة بشكل صحيح؟","طلب علاج الإدمان خطوة شجاعة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioObesityawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"obesityawareness","name":"السمنة توعية","trigger":"السمنة توعية","emoji":"⚖️","intro":"أنا مساعد السمنة توعية ⚖️ أقدّم توعية عامة عن فهم الوزن الزائد ومخاطره الصحية دون وصمة أو حمية قاسية، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: مؤشر كتلة الجسم لوزن ٩٠ كجم وطول ١٫٧٠ م يساوي ٩٠ ÷ (١٫٧٠×١٫٧٠) ≈ ٣١٫١؛ الرقم مؤشر فرز عام يفسّره الطبيب مع محيط الخصر والحالة الصحية، مش تشخيصًا وحده.","concepts":[["تعريف عام","تعريف عام","السمنة زيادة مفرطة في دهون الجسم بتؤثر في الصحة، وتقييمها عند الطبيب بأكثر من رقم واحد."],["مخاطر مصاحبة","مخاطر مصاحبة","السمنة ترتبط بزيادة خطر السكري وضغط الدم وأمراض القلب والمفاصل، والمتابعة الطبية بتقلل المضاعفات."],["أسباب متعددة","أسباب متعددة","الوراثة والبيئة والنوم والأدوية والحالة النفسية ونمط الحياة عوامل متداخلة، فاللوم والوصمة لا يعالجان."],["تغيير تدريجي","تغيير تدريجي","تغييرات صغيرة مستمرة في الغذاء والحركة أنفع غالبًا من حمية قاسية قصيرة يعقبها ارتداد."],["الحركة اليومية","الحركة اليومية","المشي والنشاط اليومي المنتظم بيدعما القلب والمزاج والوزن، والبداية تكون حسب قدرة كل شخص وحالته."],["النوم والوزن","النوم والوزن","قلة النوم ممكن تزود الشهية وتضعف الالتزام، فنوم كافٍ جزء من خطة صحية متوازنة."],["أدوية وجراحة","أدوية وجراحة","أدوية أو جراحات السمنة قرارات طبية متخصصة بمعايير ومتابعة، ولا تُستخدم بناءً على إعلان أو تجربة غيرك."],["قياسات المتابعة","قياسات المتابعة","الوزن ومحيط الخصر والضغط والتحاليل صورة أكمل من الميزان وحده عند متابعة الطبيب."]],"quiz":[["إيه الفكرة الأساسية عن تعريف عام؟","تقييم السمنة بأكثر من رقم"],["ليه مخاطر مصاحبة مهم في التوعية الصحية؟","المتابعة الطبية تقلل المضاعفات"],["إيه اللي لازم نفتكره بخصوص أسباب متعددة؟","أسباب السمنة متعددة والوصمة لا تعالج"],["ازاي نفهم تغيير تدريجي بشكل صحيح؟","التغيير التدريجي أنفع من القسوة"],["إيه الفكرة الأساسية عن الحركة اليومية؟","الحركة حسب القدرة والحالة"],["ليه النوم والوزن مهم في التوعية الصحية؟","النوم الكافي جزء من الخطة"],["إيه اللي لازم نفتكره بخصوص أدوية وجراحة؟","قرارات الأدوية والجراحة طبية متخصصة"],["ازاي نفهم قياسات المتابعة بشكل صحيح؟","الصورة أكمل من الميزان وحده"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioUnderweightawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"underweightawareness","name":"النحافة توعية","trigger":"النحافة توعية","emoji":"🍽️","intro":"أنا مساعد النحافة توعية 🍽️ أقدّم توعية عامة عن فهم نقص الوزن وأسبابه المحتملة وبناء عادات غذائية متوازنة، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: مؤشر كتلة الجسم لوزن ٤٥ كجم وطول ١٫٦٥ م يساوي ٤٥ ÷ (١٫٦٥×١٫٦٥) ≈ ١٦٫٥؛ الرقم إشارة لمراجعة الطبيب لفهم السبب، مش حكمًا نهائيًا وحده.","concepts":[["نقص الوزن","نقص الوزن","نقص الوزن ممكن يؤثر في الطاقة والمناعة والعظام، وفهم سببه عند الطبيب أهم من مجرد زيادة أكل عشوائية."],["فقدان غير مقصود","فقدان غير مقصود","فقدان وزن ملحوظ دون قصد، خصوصًا مع تعب أو حمى أو تغيّر إخراج، يستدعي تقييمًا طبيًا."],["شهية منخفضة","شهية منخفضة","التوتر والاكتئاب ومشاكل الأسنان والهضم أسباب محتملة لضعف الشهية وتُقيَّم عند مختص."],["وجبات منتظمة","وجبات منتظمة","وجبات منتظمة ووجبات خفيفة مغذية بينها نمط عام بيساعد بعض النحيفين على زيادة مدخولهم تدريجيًا."],["قوة لا دهون فقط","قوة لا دهون فقط","تمارين مقاومة تدريجية مع غذاء متوازن بتدعم بناء عضلات لا مجرد زيادة دهون."],["اضطرابات الأكل","اضطرابات الأكل","الخوف الشديد من الوزن أو تقييد الأكل القهري أو نوبات الأكل والتقيؤ علامات تستدعي مختصًا نفسيًا وطبيًا دون وصمة."],["مكملات الزيادة","مكملات الزيادة","منتجات زيادة الوزن المجهولة ممكن تضر، فلا تستخدمها دون سؤال طبيب أو أخصائي تغذية موثوق."],["متابعة النمو","متابعة النمو","نحافة الأطفال والمراهقين تُتابع بمنحنيات النمو عند طبيب الأطفال لا بالمقارنة مع الأقران."]],"quiz":[["إيه الفكرة الأساسية عن نقص الوزن؟","فهم سبب نقص الوزن عند الطبيب"],["ليه فقدان غير مقصود مهم في التوعية الصحية؟","الفقدان غير المقصود يستدعي طبيبًا"],["إيه اللي لازم نفتكره بخصوص شهية منخفضة؟","ضعف الشهية له أسباب تُقيَّم طبيًا"],["ازاي نفهم وجبات منتظمة بشكل صحيح؟","الوجبات المنتظمة المغذية تساعد تدريجيًا"],["إيه الفكرة الأساسية عن قوة لا دهون فقط؟","المقاومة والغذاء يبنيان عضلات"],["ليه اضطرابات الأكل مهم في التوعية الصحية؟","علامات اضطراب الأكل تستدعي مختصًا"],["إيه اللي لازم نفتكره بخصوص مكملات الزيادة؟","المنتجات المجهولة قد تضر"],["ازاي نفهم متابعة النمو بشكل صحيح؟","نحافة الأطفال بمنحنيات النمو"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioCardiofitness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cardiofitness","name":"اللياقة القلبية توعية","trigger":"لياقة قلبية","emoji":"❤️","intro":"أنا مساعد اللياقة القلبية توعية ❤️ أقدّم توعية عامة عن تحسين لياقة القلب والتنفس بالنشاط التدريجي الآمن، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: مشي سريع ٣٠ دقيقة في ٥ أيام يساوي ١٥٠ دقيقة أسبوعيًا، وهو هدف عام شائع للبالغين الأصحاء يعدّله الطبيب حسب الحالة.","concepts":[["معنى اللياقة القلبية","معنى اللياقة القلبية","اللياقة القلبية قدرة القلب والرئة والعضلات على العمل معًا أثناء مجهود مستمر."],["المشي السريع","المشي السريع","المشي السريع نشاط بسيط فعّال لأغلب الناس، وسرعته المناسبة تسمح بالكلام بجمل قصيرة."],["التدرّج الآمن","التدرّج الآمن","زيادة المدة أو الشدة تدريجيًا بتقلل الإجهاد والإصابة، خصوصًا بعد فترة خمول طويلة."],["نبض المجهود","نبض المجهود","ارتفاع النبض والتنفس مع المجهود طبيعي، لكن ألم الصدر أو دوخة أو ضيق شديد إشارات للتوقف وطلب تقييم."],["قبل البدء","قبل البدء","من لديهم مرض قلب أو أعراض مع المجهود يحتاجون رأي طبيب قبل برنامج رياضي جديد."],["أنشطة متنوعة","أنشطة متنوعة","المشي والسباحة وركوب الدراجة والرقص خيارات هوائية، وأفضلها ما تستطيع الاستمرار عليه بأمان."],["الجلوس الطويل","الجلوس الطويل","كسر الجلوس الطويل بحركة قصيرة منتظمة عادة تدعم القلب والتمثيل الغذائي."],["الاستشفاء","الاستشفاء","أيام راحة ونوم كافٍ جزء من تحسين اللياقة، والإجهاد المزمن بيضعف الأداء."]],"quiz":[["إيه الفكرة الأساسية عن معنى اللياقة القلبية؟","القلب والرئة والعضلات يعملون معًا"],["ليه المشي السريع مهم في التوعية الصحية؟","المشي السريع بسيط وفعّال"],["إيه اللي لازم نفتكره بخصوص التدرّج الآمن؟","التدرّج بعد الخمول أكثر أمانًا"],["ازاي نفهم نبض المجهود بشكل صحيح؟","ألم الصدر والدوخة إشارتا توقف وتقييم"],["إيه الفكرة الأساسية عن قبل البدء؟","مرض القلب يحتاج رأي طبيب قبل الرياضة"],["ليه أنشطة متنوعة مهم في التوعية الصحية؟","الأفضل نشاط تستمر عليه بأمان"],["إيه اللي لازم نفتكره بخصوص الجلوس الطويل؟","كسر الجلوس الطويل يدعم القلب"],["ازاي نفهم الاستشفاء بشكل صحيح؟","الراحة والنوم جزء من اللياقة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioStretchingawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"stretchingawareness","name":"تمارين الإطالة توعية","trigger":"تمارين إطالة","emoji":"🤸","intro":"أنا مساعد تمارين الإطالة توعية 🤸 أقدّم توعية عامة عن إطالة لطيفة للمرونة وتقليل الشد دون ألم أو عنف، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: إطالة ٥ عضلات لمدة ٢٠ ثانية لكل جانب تعني ٥×٢×٢٠ = ٢٠٠ ثانية، أي حوالي ٣ دقائق وثلث؛ جلسة قصيرة منتظمة أهون من مرة طويلة نادرة.","concepts":[["هدف الإطالة","هدف الإطالة","الإطالة بتحافظ على مدى حركة المفاصل ومرونة العضلات وتقلل إحساس الشد عند كثير من الناس."],["لا ألم حاد","لا ألم حاد","الإطالة الصحيحة شد لطيف لا ألم حاد، والألم الحاد إشارة للتوقف وتقييم السبب عند مختص."],["بعد الإحماء","بعد الإحماء","إطالة العضلات وهي دافئة بعد حركة خفيفة أريح غالبًا من شد عضلة باردة بقوة."],["الثبات والتنفس","الثبات والتنفس","الثبات بهدوء مع تنفس منتظم أفضل من النط المتكرر العنيف في نهاية المدى."],["الانتظام","الانتظام","مرونة الجسم بتتحسن بالانتظام أسابيع، لا بجلسة واحدة قاسية تسبب شدًا مؤلمًا."],["إصابات سابقة","إصابات سابقة","من لديهم إصابة أو جراحة حديثة يحتاجون إرشاد علاج طبيعي قبل إطالات موجهة للمنطقة المصابة."],["توازن الجسم","توازن الجسم","إطالة جانبي الجسم بالتساوي تقريبًا بتحافظ على توازن المرونة بين اليمين واليسار."],["مع القوة","مع القوة","الإطالة وحدها لا تبني قوة، وجمعها مع تمارين قوة تدريجية صورة أكمل لصحة الحركة."]],"quiz":[["إيه الفكرة الأساسية عن هدف الإطالة؟","الإطالة للمرونة ومدى الحركة"],["ليه لا ألم حاد مهم في التوعية الصحية؟","الإطالة شد لطيف لا ألم حاد"],["إيه اللي لازم نفتكره بخصوص بعد الإحماء؟","الإطالة بعد إحماء أريح"],["ازاي نفهم الثبات والتنفس بشكل صحيح؟","الثبات والتنفس أفضل من النط العنيف"],["إيه الفكرة الأساسية عن الانتظام؟","المرونة بالانتظام لا بالقسوة"],["ليه إصابات سابقة مهم في التوعية الصحية؟","الإصابة الحديثة تحتاج علاجًا طبيعيًا"],["إيه اللي لازم نفتكره بخصوص توازن الجسم؟","توازن الجانبين في الإطالة"],["ازاي نفهم مع القوة بشكل صحيح؟","الإطالة مع القوة صورة أكمل"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioPostureawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"postureawareness","name":"وضعية الجسم توعية","trigger":"وضعية جسم","emoji":"🧍","intro":"أنا مساعد وضعية الجسم توعية 🧍 أقدّم توعية عامة عن وضعيات الجلوس والوقوف والعمل وحمل الأشياء بأمان، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتقوم تتحرك دقيقتين كل ساعة في يوم عمل ٨ ساعات، فده ١٦ دقيقة حركة موزعة تكسر الجلوس الطويل.","concepts":[["وضعية مريحة","وضعية مريحة","الوضعية الجيدة مريحة ومتوازنة لا متصلبة كالعصا، وتغيير الوضع بانتظام أهم من ثبات مثالي واحد."],["شاشة العمل","شاشة العمل","شاشة في مستوى النظر تقريبًا وكرسي يدعم الظهر وقدمان ثابتتان عناصر مكتب أريح للرقبة والظهر."],["الجلوس الطويل","الجلوس الطويل","الجلوس ساعات دون حركة بيزوّد الشد والتيبس، وفواصل حركة قصيرة منتظمة وقاية بسيطة."],["حمل الأثقال","حمل الأثقال","حمل شيء ثقيل قريبًا من الجسم مع ثني الركب بدل انحناء الظهر وحده أسلوب أأمن عمومًا."],["الهاتف والرقبة","الهاتف والرقبة","إمالة الرأس طويلًا للهاتف بتجهد الرقبة، ورفع الهاتف لمستوى أقرب للعين أريح."],["قوة الجذع","قوة الجذع","عضلات جذع وظهر قوية تدريجيًا بتدعم الوضعية أكثر من الاعتماد على مشدات طوال اليوم."],["حذاء مناسب","حذاء مناسب","حذاء مريح ثابت بيدعم الوقوف والمشي الطويل، والكعب العالي المستمر ممكن يجهد القدم والظهر."],["ألم مستمر","ألم مستمر","ألم وضعية مستمر أو مصحوب بتنميل أو ضعف يستدعي تقييم طبيب أو علاج طبيعي."]],"quiz":[["إيه الفكرة الأساسية عن وضعية مريحة؟","تغيير الوضع أهم من ثبات مثالي"],["ليه شاشة العمل مهم في التوعية الصحية؟","شاشة بمستوى النظر وظهر مدعوم"],["إيه اللي لازم نفتكره بخصوص الجلوس الطويل؟","فواصل الحركة تكسر التيبس"],["ازاي نفهم حمل الأثقال بشكل صحيح؟","الحمل قريبًا مع ثني الركب أأمن"],["إيه الفكرة الأساسية عن الهاتف والرقبة؟","رفع الهاتف أريح للرقبة"],["ليه قوة الجذع مهم في التوعية الصحية؟","قوة الجذع تدعم الوضعية"],["إيه اللي لازم نفتكره بخصوص حذاء مناسب؟","الحذاء المريح الثابت يدعم الجسم"],["ازاي نفهم ألم مستمر بشكل صحيح؟","الألم مع تنميل أو ضعف يستدعي مختصًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioNeckpainawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"neckpainawareness","name":"آلام الرقبة توعية","trigger":"آلام رقبة","emoji":"🧣","intro":"أنا مساعد آلام الرقبة توعية 🧣 أقدّم توعية عامة عن أسباب شد الرقبة الشائعة وعلامات الخطر ومتى تراجع مختصًا، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو شد الرقبة بيظهر بعد ٤ ساعات مكتب كل يوم، فسجل الأيام والوضعية المصاحبة أسبوعًا؛ النمط بيساعد المختص يقترح تعديلات عملية.","concepts":[["شد عضلي شائع","شد عضلي شائع","كثير من آلام الرقبة شد عضلي من وضعية أو نوم أو إجهاد، لكن استمرارها أو شدتها يستدعي تقييمًا."],["وسادة مناسبة","وسادة مناسبة","وسادة تدعم الرقبة دون رفع الرأس بزاوية حادة ممكن تكون أريح، والمناسب بيختلف من شخص لآخر."],["حركة لطيفة","حركة لطيفة","الحركة اللطيفة ضمن حدود الراحة أفضل غالبًا من تثبيت الرقبة تمامًا أيامًا، ما لم ينصح الطبيب بغير ذلك."],["تنميل الذراع","تنميل الذراع","ألم رقبة ممتد للذراع مع تنميل أو ضعف قبضة يستدعي تقييم طبيب وعدم تجاهله."],["بعد حادث","بعد حادث","ألم رقبة بعد حادث أو سقوط، خصوصًا مع دوخة أو تنميل أو ضعف، يستدعي رعاية طبية عاجلة."],["حرارة وتيبس","حرارة وتيبس","ألم رقبة مع حرارة عالية وتيبس شديد وصداع أو طفح علامات طارئة تستدعي إسعافًا."],["فواصل الشاشة","فواصل الشاشة","فواصل منتظمة وتعديل ارتفاع الشاشة بيقللوا إجهاد الرقبة في العمل المكتبي الطويل."],["تمارين بإشراف","تمارين بإشراف","تمارين رقبة موجهة تكون بإرشاد علاج طبيعي خصوصًا مع ألم ممتد أو إصابة سابقة."]],"quiz":[["إيه الفكرة الأساسية عن شد عضلي شائع؟","الشد شائع والاستمرار يستدعي تقييمًا"],["ليه وسادة مناسبة مهم في التوعية الصحية؟","دعم الرقبة دون زاوية حادة"],["إيه اللي لازم نفتكره بخصوص حركة لطيفة؟","حركة لطيفة ضمن الراحة"],["ازاي نفهم تنميل الذراع بشكل صحيح؟","تنميل أو ضعف الذراع يستدعي طبيبًا"],["إيه الفكرة الأساسية عن بعد حادث؟","ألم الرقبة بعد حادث عاجل التقييم"],["ليه حرارة وتيبس مهم في التوعية الصحية؟","حرارة وتيبس رقبة وصداع طارئ"],["إيه اللي لازم نفتكره بخصوص فواصل الشاشة؟","فواصل وارتفاع شاشة مناسب"],["ازاي نفهم تمارين بإشراف بشكل صحيح؟","تمارين الرقبة الموجهة بإشراف"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioShoulderpainawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"shoulderpainawareness","name":"آلام الكتف توعية","trigger":"آلام كتف","emoji":"🏋️","intro":"أنا مساعد آلام الكتف توعية 🏋️ أقدّم توعية عامة عن حركة مفصل الكتف وأسباب الألم الشائعة وعلامات الخطر، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو رفع ذراعك فوق رأسك بيوجعك في ٣ محاولات من ٥، فسجل الحركة المؤلمة ومدتها؛ الوصف الدقيق بيساعد طبيب العظام أو العلاج الطبيعي.","concepts":[["مفصل واسع الحركة","مفصل واسع الحركة","الكتف أوسع مفاصل الجسم حركة، وده بيخليه عرضة للإجهاد والالتهاب مع الاستخدام المتكرر فوق الرأس."],["إجهاد متكرر","إجهاد متكرر","رفع أثقال أو حركات متكررة فوق مستوى الكتف ممكن تهيّج أوتار الكتف، والتدرّج وتقنية صحيحة وقاية."],["تيبس الكتف","تيبس الكتف","تيبس متزايد يحدّ رفع الذراع ولبس الملابس يستحق تقييم مختص وعلاجًا طبيعيًا موجهًا."],["بعد سقوط","بعد سقوط","ألم كتف شديد أو تشوه أو عدم قدرة على تحريك الذراع بعد سقوط يستدعي طوارئ وتصويرًا طبيًا."],["ألم مع أعراض صدر","ألم مع أعراض صدر","ألم كتف مصحوب بألم أو ضغط صدر أو ضيق نفس أو تعرّق بارد حالة طارئة تستدعي إسعافًا."],["ضعف الذراع","ضعف الذراع","ضعف مفاجئ أو متزايد في رفع الذراع يستدعي تقييم طبيب عظام أو أعصاب حسب الحالة."],["حقيبة على كتف واحد","حقيبة على كتف واحد","حمل حقيبة ثقيلة دائمًا على كتف واحد بيجهد الرقبة والكتف، والتوزيع أو حقيبة ظهر أريح."],["إحماء قبل الرياضة","إحماء قبل الرياضة","إحماء وتقوية تدريجية لعضلات الكتف بيدعما ثبات المفصل في الرياضات اللي تستخدم الذراع كثيرًا."]],"quiz":[["إيه الفكرة الأساسية عن مفصل واسع الحركة؟","الكتف واسع الحركة وعرضة للإجهاد"],["ليه إجهاد متكرر مهم في التوعية الصحية؟","التدرّج والتقنية يحميان أوتار الكتف"],["إيه اللي لازم نفتكره بخصوص تيبس الكتف؟","التيبس المتزايد يستحق مختصًا"],["ازاي نفهم بعد سقوط بشكل صحيح؟","تشوه أو عجز حركة بعد سقوط طارئ"],["إيه الفكرة الأساسية عن ألم مع أعراض صدر؟","ألم الكتف مع ضغط صدر طارئ"],["ليه ضعف الذراع مهم في التوعية الصحية؟","ضعف رفع الذراع يستدعي تقييمًا"],["إيه اللي لازم نفتكره بخصوص حقيبة على كتف واحد؟","توزيع الحمل أريح للكتف"],["ازاي نفهم إحماء قبل الرياضة بشكل صحيح؟","الإحماء والتقوية يدعمان ثبات الكتف"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioKneepainawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kneepainawareness","name":"آلام الركبة توعية","trigger":"آلام ركبة","emoji":"🦵","intro":"أنا مساعد آلام الركبة توعية 🦵 أقدّم توعية عامة عن وظيفة الركبة وحمايتها في المشي والرياضة وصعود السلم، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتصعد ٤ أدوار يوميًا، فده حمل متكرر على الركب؛ تقوية عضلات الفخذ تدريجيًا ووزن صحي بيخففوا الحمل عن المفصل.","concepts":[["مفصل حمل","مفصل حمل","الركبة بتحمل وزن الجسم في المشي وصعود السلم، وعضلات فخذ قوية بتشاركها الحمل وتحميها."],["تورّم الركبة","تورّم الركبة","تورّم سريع بعد إصابة أو تورّم مصحوب بحرارة واحمرار يستدعي تقييمًا طبيًا عاجلًا."],["انغلاق الركبة","انغلاق الركبة","إحساس بانغلاق الركبة أو خيانتها وعدم ثباتها يستحق فحص طبيب عظام."],["الوزن والركبة","الوزن والركبة","الوزن الزائد بيزوّد حمل الركبة مع كل خطوة، وخفضه التدريجي بإشراف صحي بيخفف الألم عند كثيرين."],["حذاء وسطح","حذاء وسطح","حذاء ثابت مريح وأسطح أقل قسوة ممكن يريّحوا الركبة في المشي الطويل عند بعض الناس."],["تدرّج الرياضة","تدرّج الرياضة","زيادة الجري أو القفز فجأة بتجهد الركبة، والتدرّج وأيام الراحة وقاية أساسية."],["ألم مستمر","ألم مستمر","ألم ركبة مستمر أسابيع أو بيزيد مع الوقت يستدعي تقييمًا بدل الاعتماد على مسكنات من نفسك."],["علاج طبيعي","علاج طبيعي","برنامج تقوية ومرونة بإشراف علاج طبيعي ركن أساسي في كثير من مشاكل الركبة غير الطارئة."]],"quiz":[["إيه الفكرة الأساسية عن مفصل حمل؟","عضلات الفخذ القوية تحمي الركبة"],["ليه تورّم الركبة مهم في التوعية الصحية؟","التورّم السريع أو مع حرارة عاجل"],["إيه اللي لازم نفتكره بخصوص انغلاق الركبة؟","انغلاق أو عدم ثبات الركبة يستحق فحصًا"],["ازاي نفهم الوزن والركبة بشكل صحيح؟","خفض الوزن التدريجي يخفف حمل الركبة"],["إيه الفكرة الأساسية عن حذاء وسطح؟","حذاء ثابت وسطح ألطف يريّحان الركبة"],["ليه تدرّج الرياضة مهم في التوعية الصحية؟","تدرّج الجري والقفز وقاية"],["إيه اللي لازم نفتكره بخصوص ألم مستمر؟","الألم المستمر يستدعي تقييمًا"],["ازاي نفهم علاج طبيعي بشكل صحيح؟","التقوية بإشراف ركن أساسي"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioSportsinjuryawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sportsinjuryawareness","name":"الإصابات الرياضية توعية","trigger":"إصابات رياضية","emoji":"🏃","intro":"أنا مساعد الإصابات الرياضية توعية 🏃 أقدّم توعية عامة عن الوقاية من إصابات الرياضة والتعرف على علامات تستدعي طبيبًا، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو زوّدت مسافة جريك من ٥ إلى ١٠ كم في أسبوع واحد، فدي زيادة ١٠٠٪ فجأة؛ التدرّج الأصغر أأمن للعضلات والمفاصل.","concepts":[["إحماء وتهدئة","إحماء وتهدئة","إحماء قبل المجهود وتهدئة بعده بيجهّزا الجسم ويقللا الشد المفاجئ عند كثير من الرياضيين."],["زيادة تدريجية","زيادة تدريجية","رفع الحمل أو المسافة أو الشدة تدريجيًا أهم قواعد الوقاية من إصابات الإفراط."],["تقنية صحيحة","تقنية صحيحة","تقنية حركة صحيحة وإشراف مدرب مؤهل بيقللا إصابات الظهر والمفاصل في تمارين القوة."],["ألم حاد","ألم حاد","ألم حاد أثناء اللعب مع تورّم أو صوت فرقعة أو عجز عن الحمل يستدعي إيقاف اللعب وتقييمًا طبيًا."],["ارتجاج الرأس","ارتجاج الرأس","ضربة رأس مع دوخة أو تشوش أو قيء أو صداع متزايد تستدعي إخراجًا من اللعب وتقييمًا طبيًا عاجلًا."],["راحة واستشفاء","راحة واستشفاء","أيام راحة ونوم وغذاء متوازن جزء من التدريب، والإفراط المزمن بيضعف الأداء ويزوّد الإصابة."],["معدات مناسبة","معدات مناسبة","حذاء مناسب للنشاط وواقيات عند الحاجة بيقللوا إصابات القدم والمفاصل والاحتكاك."],["عودة بعد إصابة","عودة بعد إصابة","العودة للعب بعد إصابة تكون تدريجية وبموافقة مختص، لا بمجرد اختفاء الألم يومًا واحدًا."]],"quiz":[["إيه الفكرة الأساسية عن إحماء وتهدئة؟","الإحماء والتهدئة وقاية"],["ليه زيادة تدريجية مهم في التوعية الصحية؟","التدرّج أهم وقاية من الإفراط"],["إيه اللي لازم نفتكره بخصوص تقنية صحيحة؟","التقنية الصحيحة تقلل الإصابات"],["ازاي نفهم ألم حاد بشكل صحيح؟","فرقعة وتورّم وعجز حمل يستدعيان طبيبًا"],["إيه الفكرة الأساسية عن ارتجاج الرأس؟","ضربة الرأس مع تشوش عاجلة"],["ليه راحة واستشفاء مهم في التوعية الصحية؟","الاستشفاء جزء من التدريب"],["إيه اللي لازم نفتكره بخصوص معدات مناسبة؟","معدات مناسبة تقلل الإصابات"],["ازاي نفهم عودة بعد إصابة بشكل صحيح؟","العودة تدريجية بموافقة مختص"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBurnawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"burnawareness","name":"الحروق توعية","trigger":"حروق توعية","emoji":"🔥","intro":"أنا مساعد الحروق توعية 🔥 أقدّم توعية عامة عن الوقاية من الحروق في البيت وخطورة الحروق الكبيرة وطلب الطوارئ، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: حرق يغطي مساحة أكبر من كف يد المصاب تقريبًا، أو في الوجه أو المفاصل، يُعامل بجدية ويستدعي تقييمًا طبيًا سريعًا خصوصًا عند الأطفال.","concepts":[["أنواع الحروق","أنواع الحروق","الحروق ممكن تكون من حرارة أو كهرباء أو مواد كيميائية أو شمس، ولكل نوع خطورة وتعامل طبي مختلف."],["وقاية المطبخ","وقاية المطبخ","إبعاد مقابض الأواني عن حافة البوتاجاز وإبعاد الأطفال عن السوائل الساخنة وقاية منزلية أساسية."],["حرق كبير","حرق كبير","حرق واسع أو عميق أو في الوجه أو اليدين أو المفاصل أو الأعضاء التناسلية يستدعي طوارئ فورًا."],["حرق كهربائي","حرق كهربائي","الحرق الكهربائي ممكن يخفي ضررًا داخليًا، فيستدعي تقييم طوارئ حتى لو بدا الجلد بسيطًا."],["مواد كيميائية","مواد كيميائية","حرق كيميائي في العين أو الجلد يستدعي إسعافًا فوريًا وإخبارهم باسم المادة إن أمكن بأمان."],["خرافات خطيرة","خرافات خطيرة","وضع معجون أسنان أو زيت أو ثلج مباشرة على حرق خرافات ممكن تضر، والتصرف الصحيح طلب إرشاد طبي عاجل."],["استنشاق دخان","استنشاق دخان","حرق مصحوب باستنشاق دخان أو صعوبة تنفس أو صوت مبحوح حالة طارئة تستدعي إسعافًا."],["علامات التهاب","علامات التهاب","احمرار متزايد وألم وحرارة وصديد بعد حرق علامات التهاب تستدعي مراجعة طبيب بسرعة."]],"quiz":[["إيه الفكرة الأساسية عن أنواع الحروق؟","أنواع الحروق تختلف خطورتها"],["ليه وقاية المطبخ مهم في التوعية الصحية؟","إبعاد الأطفال والسوائل الساخنة وقاية"],["إيه اللي لازم نفتكره بخصوص حرق كبير؟","الحرق الواسع أو في الوجه طارئ"],["ازاي نفهم حرق كهربائي بشكل صحيح؟","الحرق الكهربائي يستدعي طوارئ"],["إيه الفكرة الأساسية عن مواد كيميائية؟","الحرق الكيميائي يستدعي إسعافًا فوريًا"],["ليه خرافات خطيرة مهم في التوعية الصحية؟","معجون الأسنان والزيت على الحرق خرافة ضارة"],["إيه اللي لازم نفتكره بخصوص استنشاق دخان؟","استنشاق الدخان مع حرق طارئ"],["ازاي نفهم علامات التهاب بشكل صحيح؟","علامات التهاب الحرق تستدعي طبيبًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioWoundawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"woundawareness","name":"الجروح توعية","trigger":"جروح توعية","emoji":"🩹","intro":"أنا مساعد الجروح توعية 🩹 أقدّم توعية عامة عن أنواع الجروح وعلامات الالتهاب ومتى يحتاج الجرح طبيبًا، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: جرح طوله أكثر من سنتيمترين تقريبًا أو حوافه متباعدة أو بينزف باستمرار مرشح لتقييم طبي لاحتمال غرز، والقرار للطبيب بعد الفحص.","concepts":[["جرح سطحي وعميق","جرح سطحي وعميق","الخدش السطحي غير الجرح العميق أو الملوث، وعمق الجرح ومكانه وسببه بيحددوا خطورته."],["نزيف لا يقف","نزيف لا يقف","نزيف غزير أو لا يتوقف أو مصحوب بدوخة وشحوب يستدعي ضغطًا بقطعة نظيفة وطلب إسعاف فورًا."],["علامات التهاب","علامات التهاب","احمرار ممتد وحرارة وتورّم وألم متزايد وصديد أو خطوط حمراء علامات التهاب تستدعي طبيبًا."],["جرح ملوث","جرح ملوث","جرح من أداة صدئة أو عضة حيوان أو إنسان أو ملوث بالتراب يستدعي تقييمًا طبيًا وسؤالًا عن لقاح التيتانوس."],["جسم غريب","جسم غريب","زجاج أو شظية عميقة داخل جرح لا تُنتزع بعنف في البيت، وتقييم الطوارئ أكثر أمانًا."],["جرح الوجه والمفاصل","جرح الوجه والمفاصل","جروح الوجه أو فوق مفصل أو اللي بتحدّ الحركة تستحق تقييمًا طبيًا دقيقًا."],["مرضى السكري","مرضى السكري","جرح قدم عند مريض سكري يستدعي عناية طبية سريعة حتى لو بدا صغيرًا، لخطر الالتهاب وضعف الالتئام."],["التئام بطيء","التئام بطيء","جرح لا يتحسن أو يفتح من جديد أو يفرز باستمرار يستدعي مراجعة طبيب لبحث السبب."]],"quiz":[["إيه الفكرة الأساسية عن جرح سطحي وعميق؟","عمق الجرح ومكانه يحددان خطورته"],["ليه نزيف لا يقف مهم في التوعية الصحية؟","النزيف الغزير يستدعي إسعافًا"],["إيه اللي لازم نفتكره بخصوص علامات التهاب؟","علامات التهاب الجرح تستدعي طبيبًا"],["ازاي نفهم جرح ملوث بشكل صحيح؟","الجرح الملوث أو العضة يستدعي تقييمًا"],["إيه الفكرة الأساسية عن جسم غريب؟","الجسم الغريب العميق يُقيَّم في الطوارئ"],["ليه جرح الوجه والمفاصل مهم في التوعية الصحية؟","جروح الوجه والمفاصل تستحق تقييمًا"],["إيه اللي لازم نفتكره بخصوص مرضى السكري؟","جرح قدم مريض السكري سريع العناية"],["ازاي نفهم التئام بطيء بشكل صحيح؟","التئام الجرح البطيء يستدعي طبيبًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioFractureawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fractureawareness","name":"الكسور توعية","trigger":"كسور توعية","emoji":"🦴","intro":"أنا مساعد الكسور توعية 🦴 أقدّم توعية عامة عن التعرف على اشتباه الكسر وخطورة تحريك المصاب وطلب الطوارئ، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: سقوط من ارتفاع أكثر من متر تقريبًا مع ألم شديد وتورّم في طرف واحد سبب كافٍ لطلب طوارئ وعدم محاولة المشي على الطرف المصاب.","concepts":[["اشتباه كسر","اشتباه كسر","ألم شديد وتورّم وتشوه أو عجز عن تحريك طرف بعد سقوط علامات اشتباه كسر تستدعي طوارئ."],["لا تحرّك المصاب","لا تحرّك المصاب","تحريك طرف مشتبه بكسره أو محاولة تعديل تشوهه ممكن يزوّد الضرر، والتثبيت والانتظار للإسعاف أأمن."],["كسر مفتوح","كسر مفتوح","عظم ظاهر أو جرح فوق منطقة كسر حالة طارئة تستدعي إسعافًا فوريًا وعدم لمس العظم."],["إصابة عمود فقري","إصابة عمود فقري","ألم ظهر أو رقبة بعد حادث مع تنميل أو ضعف يستدعي عدم تحريك المصاب وطلب إسعاف فورًا."],["أشعة للتشخيص","أشعة للتشخيص","تأكيد الكسر يكون بفحص طبي وتصوير مناسب، فغياب التشوه لا ينفي الكسر دائمًا."],["كسر إجهادي","كسر إجهادي","ألم عظمي متزايد مع رياضة متكررة ممكن يكون كسرًا إجهاديًا ويحتاج تقييم طبيب عظام وراحة موجهة."],["هشاشة وكسور","هشاشة وكسور","كسر من سقوط بسيط عند كبير سن إشارة لفحص صحة العظام عند الطبيب بعد علاج الكسر."],["بعد الجبس","بعد الجبس","ألم متزايد أو تنميل أو ازرقاق أصابع أو تورّم شديد تحت جبس يستدعي مراجعة طوارئ بسرعة."]],"quiz":[["إيه الفكرة الأساسية عن اشتباه كسر؟","تشوه وعجز حركة بعد سقوط اشتباه كسر"],["ليه لا تحرّك المصاب مهم في التوعية الصحية؟","لا تعدّل تشوه طرف مشتبه بكسره"],["إيه اللي لازم نفتكره بخصوص كسر مفتوح؟","الكسر المفتوح طارئ فوري"],["ازاي نفهم إصابة عمود فقري بشكل صحيح؟","اشتباه إصابة العمود الفقري لا يُحرَّك"],["إيه الفكرة الأساسية عن أشعة للتشخيص؟","غياب التشوه لا ينفي الكسر"],["ليه كسر إجهادي مهم في التوعية الصحية؟","الألم العظمي المتزايد مع الرياضة يُقيَّم"],["إيه اللي لازم نفتكره بخصوص هشاشة وكسور؟","كسر من سقوط بسيط يستدعي فحص العظام"],["ازاي نفهم بعد الجبس بشكل صحيح؟","تنميل أو ازرقاق تحت الجبس عاجل"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBiteawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"biteawareness","name":"اللدغات توعية","trigger":"لدغات توعية","emoji":"🦟","intro":"أنا مساعد اللدغات توعية 🦟 أقدّم توعية عامة عن لدغات الحشرات وعضات الحيوانات وعلامات الحساسية والعدوى، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو لدغة سببت تورّمًا بيزيد قطره كل ساعة أو احمرارًا ممتدًا، فتتبّع الحجم بالوقت معلومة مفيدة للطبيب وسبب لمراجعته.","concepts":[["لدغة بسيطة","لدغة بسيطة","أغلب لدغات البعوض حكة واحمرار محدود بيتحسن وحده، لكن الانتشار أو الألم المتزايد يستدعي طبيبًا."],["حساسية شديدة","حساسية شديدة","تورّم شفاه أو لسان أو صعوبة تنفس أو دوخة بعد لدغة علامات حساسية شديدة تستدعي إسعافًا فورًا."],["عضة حيوان","عضة حيوان","عضة كلب أو قطة أو حيوان بري تستدعي غسلًا فوريًا بالماء والصابون ورعاية طبية عاجلة لتقييم داء الكلب واللقاحات."],["لدغة عقرب أو ثعبان","لدغة عقرب أو ثعبان","لدغة عقرب أو ثعبان، خصوصًا عند طفل أو مع أعراض عامة، تستدعي طوارئ فورًا وعدم ربط الطرف أو مصّ السم."],["قراد","قراد","القرادة الملتصقة بالجلد تُزال بحذر دون عصرها، ومراجعة الطبيب عند حمى أو طفح بعدها."],["علامات التهاب","علامات التهاب","ألم واحمرار وحرارة وصديد متزايد حول لدغة علامات التهاب جلدي تستدعي طبيبًا."],["وقاية من البعوض","وقاية من البعوض","ناموسية وملابس تغطي الجلد وإبعاد الماء الراكد عادات تقلل لدغات البعوض حول البيت."],["حكة وخدش","حكة وخدش","خدش اللدغة بعنف ممكن يجرح الجلد ويدخل عدوى، وقص الأظافر وترك المكان أأمن."]],"quiz":[["إيه الفكرة الأساسية عن لدغة بسيطة؟","انتشار احمرار اللدغة يستدعي طبيبًا"],["ليه حساسية شديدة مهم في التوعية الصحية؟","تورّم اللسان وصعوبة التنفس طارئان"],["إيه اللي لازم نفتكره بخصوص عضة حيوان؟","عضة الحيوان تستدعي رعاية عاجلة"],["ازاي نفهم لدغة عقرب أو ثعبان بشكل صحيح؟","لدغة العقرب أو الثعبان طارئة"],["إيه الفكرة الأساسية عن قراد؟","حمى أو طفح بعد قرادة يستدعيان طبيبًا"],["ليه علامات التهاب مهم في التوعية الصحية؟","التهاب مكان اللدغة يستدعي طبيبًا"],["إيه اللي لازم نفتكره بخصوص وقاية من البعوض؟","إبعاد الماء الراكد يقلل البعوض"],["ازاي نفهم حكة وخدش بشكل صحيح؟","الخدش العنيف قد يدخل عدوى"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioFoodpoisoningawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"foodpoisoningawareness","name":"التسمم الغذائي توعية","trigger":"تسمم غذائي","emoji":"🍲","intro":"أنا مساعد التسمم الغذائي توعية 🍲 أقدّم توعية عامة عن سلامة الغذاء وأعراض التسمم الغذائي وعلامات الجفاف الخطيرة، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو ظهرت أعراض عند ٤ أشخاص أكلوا نفس الوجبة من أصل ٥، فالنسبة ٨٠٪؛ إخبار الطبيب أو جهة الصحة بالوجبة المشتركة معلومة مهمة.","concepts":[["أسباب شائعة","أسباب شائعة","بكتيريا وفيروسات وسموم في غذاء ملوث أو محفوظ خطأ أسباب شائعة لاضطراب معدة وأمعاء مفاجئ."],["حفظ الطعام","حفظ الطعام","تبريد بقايا الطعام سريعًا وعدم تركها ساعات في حرارة الغرفة قاعدة سلامة غذاء أساسية."],["طهي كافٍ","طهي كافٍ","طهي اللحوم والبيض جيدًا وفصل النيئ عن المطبوخ بيقللا خطر التلوث المتبادل."],["علامات جفاف","علامات جفاف","عطش شديد وجفاف فم وقلة بول ودوخة علامات جفاف تستدعي رعاية طبية خصوصًا عند طفل أو مسن."],["دم أو حرارة","دم أو حرارة","إسهال دموي أو حرارة عالية أو ألم بطن شديد أو قيء لا يتوقف يستدعي تقييمًا طبيًا عاجلًا."],["غسل اليدين","غسل اليدين","غسل اليدين قبل تحضير الأكل وبعد الحمام ولمس لحم نيئ خطوة وقاية بسيطة فعّالة."],["تاريخ الصلاحية","تاريخ الصلاحية","شم الطعام وحده لا يكفي للحكم على سلامته، والانتباه لتاريخ الصلاحية وطريقة الحفظ أهم."],["فئات أخطر","فئات أخطر","الحوامل وكبار السن وضعيفو المناعة والأطفال الصغار أشد تأثرًا بالتسمم الغذائي ويحتاجون حذرًا ومراجعة أسرع."]],"quiz":[["إيه الفكرة الأساسية عن أسباب شائعة؟","الغذاء الملوث أو المحفوظ خطأ سبب شائع"],["ليه حفظ الطعام مهم في التوعية الصحية؟","تبريد البقايا سريعًا قاعدة أساسية"],["إيه اللي لازم نفتكره بخصوص طهي كافٍ؟","فصل النيئ عن المطبوخ يمنع التلوث"],["ازاي نفهم علامات جفاف بشكل صحيح؟","علامات الجفاف تستدعي رعاية"],["إيه الفكرة الأساسية عن دم أو حرارة؟","إسهال دموي أو قيء مستمر عاجل"],["ليه غسل اليدين مهم في التوعية الصحية؟","غسل اليدين وقاية فعّالة"],["إيه اللي لازم نفتكره بخصوص تاريخ الصلاحية؟","الشم وحده لا يحكم على السلامة"],["ازاي نفهم فئات أخطر بشكل صحيح؟","الفئات الحساسة تحتاج مراجعة أسرع"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioFeverawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"feverawareness","name":"الحمى توعية","trigger":"حمى توعية","emoji":"🌡️","intro":"أنا مساعد الحمى توعية 🌡️ أقدّم توعية عامة عن فهم ارتفاع الحرارة وقياسها وعلامات الخطر خصوصًا عند الأطفال، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: حرارة ٣٨٫٥ درجة مئوية تساوي تقريبًا ١٠١٫٣ فهرنهايت؛ الرقم وحده لا يكفي، وحالة المريض وعمره والأعراض المصاحبة أهم للطبيب.","concepts":[["معنى الحمى","معنى الحمى","الحمى ارتفاع حرارة الجسم فوق المعتاد كرد فعل غالبًا لعدوى أو التهاب، وهي عرض لا مرض بحد ذاتها."],["قياس صحيح","قياس صحيح","ترمومتر موثوق وطريقة قياس صحيحة أدق من لمس الجبهة باليد للحكم على الحرارة."],["رضيع وحمى","رضيع وحمى","حمى رضيع عمره أقل من ثلاثة أشهر تستدعي تقييمًا طبيًا عاجلًا في نفس اليوم."],["علامات خطر","علامات خطر","حمى مع صعوبة تنفس أو تيبس رقبة أو طفح لا يختفي بالضغط أو خمول شديد حالة طارئة."],["حمى مستمرة","حمى مستمرة","حمى تستمر أيامًا أو ترجع بعد تحسن أو مصحوبة بفقدان وزن أو عرق ليلي تستدعي فحص طبيب."],["سوائل وراحة","سوائل وراحة","الراحة وشرب السوائل بانتظام عادات مساندة أثناء الحمى، والدواء وجرعته عند الطبيب أو الصيدلي فقط."],["تشنج حراري","تشنج حراري","تشنج طفل مع حمى يستدعي رعاية طبية عاجلة وعدم وضع أي شيء في فمه أثناء النوبة."],["مضاد حيوي","مضاد حيوي","الحمى لا تعني دائمًا حاجة لمضاد حيوي، ووصفه قرار طبي بعد تقييم السبب."]],"quiz":[["إيه الفكرة الأساسية عن معنى الحمى؟","الحمى عرض لا مرض بذاته"],["ليه قياس صحيح مهم في التوعية الصحية؟","الترمومتر أدق من لمس الجبهة"],["إيه اللي لازم نفتكره بخصوص رضيع وحمى؟","حمى الرضيع الصغير عاجلة"],["ازاي نفهم علامات خطر بشكل صحيح؟","حمى مع تيبس رقبة أو خمول طارئة"],["إيه الفكرة الأساسية عن حمى مستمرة؟","الحمى المستمرة أو الراجعة تستدعي طبيبًا"],["ليه سوائل وراحة مهم في التوعية الصحية؟","الدواء وجرعته عند مختص فقط"],["إيه اللي لازم نفتكره بخصوص تشنج حراري؟","تشنج الطفل مع حمى عاجل"],["ازاي نفهم مضاد حيوي بشكل صحيح؟","الحمى لا تعني مضادًا حيويًا دائمًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioCoughawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"coughawareness","name":"السعال توعية","trigger":"سعال توعية","emoji":"😮‍💨","intro":"أنا مساعد السعال توعية 😮‍💨 أقدّم توعية عامة عن أنواع السعال وأسبابه الشائعة وعلامات تستدعي طبيب صدر، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: سعال مستمر ٣ أسابيع يعني ٢١ يومًا، وهي مدة تستحق تقييم طبيب بدل الانتظار أكثر، خصوصًا مع أعراض مصاحبة.","concepts":[["وظيفة السعال","وظيفة السعال","السعال رد فعل بيطرد مخاطًا أو مهيّجات من مجرى الهواء، فهو عرض له سبب يُبحث عنه عند استمراره."],["سعال حاد","سعال حاد","سعال أيام مع زكام شائع، لكن ضيق نفس أو ألم صدر أو حرارة عالية معه يستدعي تقييمًا سريعًا."],["سعال مزمن","سعال مزمن","سعال يستمر أكثر من ثمانية أسابيع عند بالغ تقريبًا يستحق فحص طبيب صدر لبحث سببه."],["دم مع السعال","دم مع السعال","خروج دم مع السعال، حتى لو قليلًا، يستدعي مراجعة طبية عاجلة وعدم تجاهله."],["مهيّجات","مهيّجات","دخان وغبار وعطور نفاذة ممكن تثير السعال، وتقليل التعرض وتهوية المكان عادات مساندة."],["سعال ليلي","سعال ليلي","سعال يوقظ من النوم باستمرار أو مصحوب بصفير تنفس يستحق تقييم طبيب."],["أدوية السعال","أدوية السعال","أدوية السعال ليست مناسبة لكل عمر وحالة، فاسأل الطبيب أو الصيدلي ولا تشارك دواء غيرك."],["سعال طفل","سعال طفل","سعال رضيع مع صعوبة رضاعة أو تنفس سريع أو ازرقاق يستدعي رعاية عاجلة."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة السعال؟","السعال عرض له سبب"],["ليه سعال حاد مهم في التوعية الصحية؟","سعال مع ضيق نفس يستدعي تقييمًا"],["إيه اللي لازم نفتكره بخصوص سعال مزمن؟","السعال المزمن يستحق طبيب صدر"],["ازاي نفهم دم مع السعال بشكل صحيح؟","دم مع السعال عاجل"],["إيه الفكرة الأساسية عن مهيّجات؟","تقليل المهيّجات يهدئ السعال"],["ليه سعال ليلي مهم في التوعية الصحية؟","سعال ليلي مع صفير يستحق طبيبًا"],["إيه اللي لازم نفتكره بخصوص أدوية السعال؟","دواء السعال ليس للجميع"],["ازاي نفهم سعال طفل بشكل صحيح؟","سعال الرضيع مع تنفس سريع عاجل"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioColdawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"coldawareness","name":"الزكام توعية","trigger":"زكام توعية","emoji":"🤧","intro":"أنا مساعد الزكام توعية 🤧 أقدّم توعية عامة عن نزلة البرد الشائعة وانتقالها والوقاية منها وعلامات المضاعفات، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: غسل اليدين ٢٠ ثانية تقريبًا في كل مرة، ولو عملته ٦ مرات يوميًا فده دقيقتان فقط من يومك مقابل وقاية كبيرة من عدوى كثيرة.","concepts":[["سبب الزكام","سبب الزكام","الزكام عدوى فيروسية شائعة في الأنف والحلق، والمضاد الحيوي لا يعالج الفيروسات."],["انتقال العدوى","انتقال العدوى","رذاذ العطس والسعال ولمس الأسطح ثم الوجه طرق انتقال شائعة لفيروسات الزكام."],["غسل اليدين","غسل اليدين","غسل اليدين بالماء والصابون وتغطية العطس وعدم مشاركة الأدوات عادات تقلل انتشار الزكام."],["مدة الأعراض","مدة الأعراض","أعراض الزكام بتتحسن غالبًا خلال أسبوع إلى عشرة أيام، واستمرارها أو تدهورها يستدعي طبيبًا."],["ألم أذن أو جيوب","ألم أذن أو جيوب","ألم أذن شديد أو ألم وجه وحرارة بعد تحسن أولي علامات مضاعفات محتملة تستدعي تقييمًا."],["راحة وسوائل","راحة وسوائل","الراحة والسوائل الدافئة عادات مساندة مريحة أثناء الزكام دون ادعاء شفاء فوري."],["زكام الرضيع","زكام الرضيع","زكام رضيع مع صعوبة رضاعة أو تنفس أو حرارة يستدعي طبيب أطفال بسرعة."],["وقاية موسمية","وقاية موسمية","نوم كافٍ وتهوية أماكن مزدحمة وتقليل لمس الوجه عادات وقاية في موسم انتشار الزكام."]],"quiz":[["إيه الفكرة الأساسية عن سبب الزكام؟","الزكام فيروسي والمضاد الحيوي لا يعالجه"],["ليه انتقال العدوى مهم في التوعية الصحية؟","الرذاذ ولمس الوجه ينقلان الزكام"],["إيه اللي لازم نفتكره بخصوص غسل اليدين؟","غسل اليدين وتغطية العطس يقللان الانتشار"],["ازاي نفهم مدة الأعراض بشكل صحيح؟","تدهور الزكام أو استمراره يستدعي طبيبًا"],["إيه الفكرة الأساسية عن ألم أذن أو جيوب؟","ألم أذن شديد بعد زكام يستدعي تقييمًا"],["ليه راحة وسوائل مهم في التوعية الصحية؟","الراحة والسوائل مساندة مريحة"],["إيه اللي لازم نفتكره بخصوص زكام الرضيع؟","زكام الرضيع مع صعوبة رضاعة سريع التقييم"],["ازاي نفهم وقاية موسمية بشكل صحيح؟","النوم والتهوية وقاية موسمية"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioFluawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fluawareness","name":"الإنفلونزا توعية","trigger":"إنفلونزا توعية","emoji":"🦠","intro":"أنا مساعد الإنفلونزا توعية 🦠 أقدّم توعية عامة عن الفرق العام بين الإنفلونزا والزكام ولقاحها وفئات الخطر، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بدأت أعراض مفاجئة بحرارة وآلام جسم في موسم شتاء وانتشرت حالات حولك، فاحتمال الإنفلونزا وارد لكن التأكيد والعلاج عند الطبيب.","concepts":[["بداية مفاجئة","بداية مفاجئة","الإنفلونزا بتبدأ غالبًا فجأة بحرارة وآلام جسم وإرهاق أشد من زكام عادي."],["لقاح الإنفلونزا","لقاح الإنفلونزا","لقاح الإنفلونزا الموسمي بيقلل خطر المرض الشديد عند كثيرين، وتوقيته ومناسبته تسأل عنهما طبيبك أو جهة صحية."],["فئات الخطر","فئات الخطر","كبار السن والحوامل وأصحاب أمراض مزمنة وضعيفو المناعة أشد عرضة لمضاعفات الإنفلونزا."],["علامات مضاعفات","علامات مضاعفات","ضيق نفس أو ألم صدر أو حرارة ترجع بعد تحسن أو خمول شديد علامات تستدعي رعاية عاجلة."],["عزل وراحة","عزل وراحة","البقاء في البيت وقت المرض وتغطية السعال بيحموا الآخرين خصوصًا ضعيفي المناعة."],["مضاد فيروسات","مضاد فيروسات","أدوية مضادة للفيروسات قرار طبي مبكر لحالات معينة، ولا تُؤخذ من نفسك أو من وصفة غيرك."],["مضاد حيوي","مضاد حيوي","المضاد الحيوي لا يعالج فيروس الإنفلونزا، ويُستخدم فقط لو شخّص الطبيب عدوى بكتيرية مصاحبة."],["وقاية يومية","وقاية يومية","غسل اليدين وتهوية الأماكن وتجنّب مخالطة مرضى قدر الإمكان عادات وقاية موسمية."]],"quiz":[["إيه الفكرة الأساسية عن بداية مفاجئة؟","الإنفلونزا مفاجئة وأشد من الزكام"],["ليه لقاح الإنفلونزا مهم في التوعية الصحية؟","اللقاح الموسمي يقلل المرض الشديد"],["إيه اللي لازم نفتكره بخصوص فئات الخطر؟","فئات الخطر أشد عرضة للمضاعفات"],["ازاي نفهم علامات مضاعفات بشكل صحيح؟","ضيق النفس مع إنفلونزا عاجل"],["إيه الفكرة الأساسية عن عزل وراحة؟","البقاء بالبيت يحمي الآخرين"],["ليه مضاد فيروسات مهم في التوعية الصحية؟","مضاد الفيروسات قرار طبي"],["إيه اللي لازم نفتكره بخصوص مضاد حيوي؟","المضاد الحيوي لا يعالج الإنفلونزا"],["ازاي نفهم وقاية يومية بشكل صحيح؟","غسل اليدين والتهوية وقاية"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioCovidawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"covidawareness","name":"كورونا توعية تاريخية","trigger":"كورونا توعية","emoji":"😷","intro":"أنا مساعد كورونا توعية تاريخية 😷 أقدّم توعية عامة عن دروس جائحة كورونا والوقاية من العدوى التنفسية بمعلومات محدثة من جهات صحية، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: خلال الجائحة، تقليل مخالطة شخص مصاب من ١٠ أشخاص إلى شخصين يعني خفضًا ٨٠٪ في عدد المخالطين؛ فكرة تقليل الانتشار كانت أساس إجراءات كثيرة.","concepts":[["جائحة عالمية","جائحة عالمية","كورونا جائحة عالمية علّمت العالم سرعة انتشار الفيروسات التنفسية وأهمية الاستعداد الصحي."],["انتقال تنفسي","انتقال تنفسي","فيروس كورونا ينتقل أساسًا عبر رذاذ التنفس والقرب من مصاب، والتهوية بتقلل تركيز الرذاذ في الأماكن المغلقة."],["لقاحات كورونا","لقاحات كورونا","لقاحات كورونا قللت المرض الشديد والوفاة على نطاق واسع، وإرشادات الجرعات الحالية من جهات صحية رسمية."],["معلومة محدثة","معلومة محدثة","إرشادات كورونا بتتغير مع تطور الفيروس والعلم، فالمصدر الموثوق جهة صحية رسمية لا منشورات مجهولة."],["علامات خطر","علامات خطر","ضيق نفس أو ألم صدر أو تشوش أو ازرقاق شفاه مع عدوى تنفسية علامات طارئة في أي زمن."],["كورونا طويل","كورونا طويل","بعض المصابين عانوا أعراضًا ممتدة بعد العدوى، ومتابعتها تكون مع طبيب يقيّم كل حالة."],["حماية الضعفاء","حماية الضعفاء","حماية كبار السن وضعيفي المناعة وقت انتشار عدوى تنفسية مسؤولية اجتماعية وصحية."],["خرافات الجائحة","خرافات الجائحة","ادعاءات علاج سحري انتشرت وقت الجائحة، والتحقق من مصدر طبي موثوق قبل مشاركة أي معلومة واجب."]],"quiz":[["إيه الفكرة الأساسية عن جائحة عالمية؟","الجائحة علّمت أهمية الاستعداد الصحي"],["ليه انتقال تنفسي مهم في التوعية الصحية؟","التهوية تقلل تركيز الرذاذ"],["إيه اللي لازم نفتكره بخصوص لقاحات كورونا؟","اللقاحات قللت المرض الشديد"],["ازاي نفهم معلومة محدثة بشكل صحيح؟","المصدر الموثوق جهة صحية رسمية"],["إيه الفكرة الأساسية عن علامات خطر؟","علامات الخطر التنفسية طارئة"],["ليه كورونا طويل مهم في التوعية الصحية؟","الأعراض الممتدة تُتابَع مع طبيب"],["إيه اللي لازم نفتكره بخصوص حماية الضعفاء؟","حماية الضعفاء مسؤولية صحية"],["ازاي نفهم خرافات الجائحة بشكل صحيح؟","التحقق قبل مشاركة المعلومة واجب"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioEyepressureawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"eyepressureawareness","name":"ضغط العين توعية","trigger":"ضغط عين","emoji":"👁️","intro":"أنا مساعد ضغط العين توعية 👁️ أقدّم توعية عامة عن فهم ضغط العين والجلوكوما وأهمية الفحص الدوري دون أعراض، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: فحص عين شامل مرة كل سنة أو سنتين بعد سن الأربعين إرشاد عام شائع، لكن طبيب العيون بيحدد الموعد حسب عمرك وعوامل خطورتك.","concepts":[["ما ضغط العين","ما ضغط العين","داخل العين سائل بيحافظ على شكلها وضغطها، وارتفاع الضغط ممكن يضر العصب البصري مع الوقت."],["الجلوكوما صامتة","الجلوكوما صامتة","الجلوكوما غالبًا بلا أعراض مبكرة، وفحص العين الدوري هو وسيلة اكتشافها قبل فقدان بصر لا يُعوَّض."],["عوامل خطر","عوامل خطر","تقدم العمر وتاريخ عائلي وسكري وقصر نظر شديد عوامل تزيد احتمال الجلوكوما وتستدعي فحصًا منتظمًا."],["ألم عين شديد","ألم عين شديد","ألم عين شديد مفاجئ مع احمرار وغثيان وتشوش رؤية حالة طارئة تستدعي طبيب عيون فورًا."],["قطرات العين","قطرات العين","قطرات خفض ضغط العين تُستخدم بوصف طبيب عيون وانتظام، ولا تُشارك ولا تُوقف من نفسك."],["قياس الضغط","قياس الضغط","ضغط العين بيُقاس بأجهزة عند طبيب العيون، ولا يُعرف بلمس العين أو بالإحساس."],["مجال البصر","مجال البصر","فحص مجال البصر بيكشف فقدانًا طرفيًا مبكرًا قد لا يلاحظه الشخص في حياته اليومية."],["فحص شامل","فحص شامل","فحص العين الشامل بيشمل الضغط والعصب البصري والشبكية، وهو أكمل من قياس نظر فقط."]],"quiz":[["إيه الفكرة الأساسية عن ما ضغط العين؟","ارتفاع ضغط العين قد يضر العصب البصري"],["ليه الجلوكوما صامتة مهم في التوعية الصحية؟","الجلوكوما صامتة والفحص يكشفها"],["إيه اللي لازم نفتكره بخصوص عوامل خطر؟","التاريخ العائلي والعمر عاملا خطر"],["ازاي نفهم ألم عين شديد بشكل صحيح؟","ألم العين الشديد المفاجئ طارئ"],["إيه الفكرة الأساسية عن قطرات العين؟","قطرات الضغط بوصف طبيب عيون"],["ليه قياس الضغط مهم في التوعية الصحية؟","ضغط العين يُقاس عند طبيب العيون"],["إيه اللي لازم نفتكره بخصوص مجال البصر؟","فحص مجال البصر يكشف الفقدان المبكر"],["ازاي نفهم فحص شامل بشكل صحيح؟","الفحص الشامل أكمل من قياس النظر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioHearingawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"hearingawareness","name":"السمع توعية","trigger":"صحة السمع","emoji":"🦻","intro":"أنا مساعد السمع توعية 🦻 أقدّم توعية عامة عن حماية السمع واكتشاف ضعفه مبكرًا ودعم التواصل، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بترفع صوت التلفزيون من ٢٠ إلى ٣٥ باستمرار وبتطلب إعادة الكلام كثيرًا، فدي ملاحظات تستحق فحص سمع عند مختص.","concepts":[["ضعف تدريجي","ضعف تدريجي","ضعف السمع المرتبط بالعمر أو الضوضاء بييجي تدريجيًا وغالبًا يلاحظه الأهل قبل الشخص نفسه."],["ضوضاء العمل","ضوضاء العمل","العمل في ضوضاء عالية دون حماية أذن ممكن يضر السمع نهائيًا، وواقيات الأذن وقاية أساسية."],["سماعات الأذن","سماعات الأذن","صوت سماعات عالٍ لفترات طويلة بيجهد السمع، وقاعدة عملية: صوت تستطيع معه سماع من حولك وفواصل منتظمة."],["فحص السمع","فحص السمع","فحص سمع عند مختص بيحدد درجة الضعف ونوعه، وهو بداية أي حل مناسب."],["سماعات طبية","سماعات طبية","السماعات الطبية المضبوطة عند مختص بتحسّن التواصل عند كثيرين، واختيارها ليس كشراء سماعة موسيقى."],["تواصل واضح","تواصل واضح","الكلام وجهًا لوجه بهدوء ووضوح وتقليل ضوضاء الخلفية بيساعد ضعيف السمع على الفهم."],["طنين مصاحب","طنين مصاحب","طنين مستمر مع ضعف سمع يستدعي تقييم طبيب أنف وأذن وحنجرة وفحص سمع."],["سمع الأطفال","سمع الأطفال","تأخر كلام طفل أو عدم استجابته للأصوات يستدعي فحص سمع مبكرًا عند مختص أطفال."]],"quiz":[["إيه الفكرة الأساسية عن ضعف تدريجي؟","ضعف السمع التدريجي يلاحظه الأهل"],["ليه ضوضاء العمل مهم في التوعية الصحية؟","واقيات الأذن في الضوضاء أساسية"],["إيه اللي لازم نفتكره بخصوص سماعات الأذن؟","صوت معتدل وفواصل للسماعات"],["ازاي نفهم فحص السمع بشكل صحيح؟","فحص السمع بداية الحل"],["إيه الفكرة الأساسية عن سماعات طبية؟","السماعة الطبية تُضبط عند مختص"],["ليه تواصل واضح مهم في التوعية الصحية؟","الكلام الواضح وجهًا لوجه يساعد"],["إيه اللي لازم نفتكره بخصوص طنين مصاحب؟","طنين مع ضعف سمع يستدعي تقييمًا"],["ازاي نفهم سمع الأطفال بشكل صحيح؟","تأخر الكلام يستدعي فحص سمع مبكرًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioGumawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"gumawareness","name":"اللثة توعية","trigger":"صحة اللثة","emoji":"🦷","intro":"أنا مساعد اللثة توعية 🦷 أقدّم توعية عامة عن صحة اللثة والتهابها وعلاقتها بالأسنان والجسم، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: تنظيف ما بين الأسنان مرة يوميًا يعني حوالي ٣٦٥ مرة سنويًا؛ عادة دقيقة واحدة بتحمي اللثة من تراكم البلاك بين الأسنان.","concepts":[["لثة سليمة","لثة سليمة","اللثة السليمة وردية ومتماسكة ولا تنزف مع فرشاة لطيفة، ونزيفها المتكرر علامة التهاب محتمل."],["البلاك","البلاك","بلاك بكتيري بيتراكم على خط اللثة، والفرشاة وخيط الأسنان اليومي بيقللانه قبل تحوله لجير."],["التهاب اللثة","التهاب اللثة","احمرار وتورّم ونزيف لثة علامات التهاب مبكر قابل للتحسن بعناية وتنظيف عند طبيب أسنان."],["انحسار اللثة","انحسار اللثة","انحسار اللثة وكشف جذور الأسنان وحساسية متزايدة تستحق تقييم طبيب أسنان."],["التدخين واللثة","التدخين واللثة","التدخين بيزوّد أمراض اللثة وبيخفي نزيفها أحيانًا، والإقلاع عنه بيحسّن صحة الفم."],["سكري واللثة","سكري واللثة","السكري وأمراض اللثة بيؤثر كل منهما في الآخر، ومتابعة طبيب الأسنان جزء من رعاية مريض السكري."],["رائحة فم مستمرة","رائحة فم مستمرة","رائحة فم مستمرة رغم النظافة ممكن ترتبط باللثة أو الأسنان وتستحق فحص طبيب أسنان."],["تنظيف دوري","تنظيف دوري","تنظيف جير دوري عند طبيب الأسنان بيحمي اللثة، ومواعيده حسب حالة كل شخص."]],"quiz":[["إيه الفكرة الأساسية عن لثة سليمة؟","نزيف اللثة المتكرر علامة التهاب"],["ليه البلاك مهم في التوعية الصحية؟","الفرشاة والخيط يقللان البلاك"],["إيه اللي لازم نفتكره بخصوص التهاب اللثة؟","التهاب اللثة المبكر قابل للتحسن"],["ازاي نفهم انحسار اللثة بشكل صحيح؟","انحسار اللثة يستحق تقييمًا"],["إيه الفكرة الأساسية عن التدخين واللثة؟","التدخين يزيد أمراض اللثة"],["ليه سكري واللثة مهم في التوعية الصحية؟","السكري واللثة يؤثر كل منهما في الآخر"],["إيه اللي لازم نفتكره بخصوص رائحة فم مستمرة؟","رائحة الفم المستمرة تستحق فحصًا"],["ازاي نفهم تنظيف دوري بشكل صحيح؟","تنظيف الجير الدوري يحمي اللثة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioMouthawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mouthawareness","name":"الفم توعية","trigger":"صحة الفم","emoji":"👄","intro":"أنا مساعد الفم توعية 👄 أقدّم توعية عامة عن صحة الفم واللسان والقرح وفحص أي تغيّر مستمر، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: قرحة فم استمرت أكثر من أسبوعين، أي ١٤ يومًا، دون تحسن تستحق فحص طبيب أسنان أو طبيب مختص وعدم الاكتفاء بالملاحظة.","concepts":[["فم سليم","فم سليم","الفم السليم رطب ولسانه وردي وبلا قرح مستمرة أو بقع غريبة أو ألم عند البلع."],["قرح الفم","قرح الفم","قرح صغيرة مؤلمة شائعة وبتتحسن غالبًا، لكن استمرارها أكثر من أسبوعين يستدعي فحصًا."],["جفاف الفم","جفاف الفم","جفاف فم مستمر ممكن يرتبط بأدوية أو حالات صحية وبيزوّد تسوس الأسنان، ويُناقش مع الطبيب."],["بقع بيضاء أو حمراء","بقع بيضاء أو حمراء","بقعة بيضاء أو حمراء في الفم لا تختفي تستحق تقييم طبيب أسنان أو جراحة وجه وفكين."],["لسان متغيّر","لسان متغيّر","تغيّر مستمر في لون اللسان أو حجمه أو ألم أو كتلة فيه يستدعي فحص مختص."],["نظافة اللسان","نظافة اللسان","تنظيف اللسان بلطف ضمن روتين الفم بيقلل رائحة الفم عند كثير من الناس."],["تبغ الفم","تبغ الفم","التدخين ومضغ التبغ بيزوّدوا خطر سرطان الفم وأمراض اللثة، والإقلاع وقاية كبيرة."],["صعوبة بلع","صعوبة بلع","صعوبة بلع مستمرة أو إحساس بكتلة في الحلق يستدعي تقييم طبيب أنف وأذن وحنجرة."]],"quiz":[["إيه الفكرة الأساسية عن فم سليم؟","قرح أو بقع مستمرة ليست طبيعية"],["ليه قرح الفم مهم في التوعية الصحية؟","قرحة أكثر من أسبوعين تستدعي فحصًا"],["إيه اللي لازم نفتكره بخصوص جفاف الفم؟","جفاف الفم المستمر يُناقش مع الطبيب"],["ازاي نفهم بقع بيضاء أو حمراء بشكل صحيح؟","بقعة فم لا تختفي تستحق تقييمًا"],["إيه الفكرة الأساسية عن لسان متغيّر؟","تغيّر اللسان المستمر يستدعي فحصًا"],["ليه نظافة اللسان مهم في التوعية الصحية؟","تنظيف اللسان اللطيف يقلل الرائحة"],["إيه اللي لازم نفتكره بخصوص تبغ الفم؟","التبغ يزيد خطر سرطان الفم"],["ازاي نفهم صعوبة بلع بشكل صحيح؟","صعوبة البلع المستمرة تستدعي طبيبًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioThyroidawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"thyroidawareness","name":"الغدة الدرقية توعية","trigger":"غدة درقية","emoji":"🦋","intro":"أنا مساعد الغدة الدرقية توعية 🦋 أقدّم توعية عامة عن دور الغدة الدرقية وهرموناتها وأعراض اضطرابها العامة وفحوصها، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو وزنك تغيّر ٥ كجم في شهرين دون تغيير واضح في أكلك ونشاطك، فده تغيّر يستحق مناقشته مع الطبيب وربما فحص درقية ضمن تقييم شامل.","concepts":[["دور الدرقية","دور الدرقية","الغدة الدرقية في الرقبة بتنتج هرمونات بتنظم سرعة الأيض والطاقة وحرارة الجسم."],["خمول الدرقية","خمول الدرقية","تعب وزيادة وزن وحساسية برد وبطء تفكير أعراض ممكن ترتبط بخمول درقية وتُؤكَّد بتحليل دم عند الطبيب."],["فرط الدرقية","فرط الدرقية","خفقان ورعشة وفقدان وزن وحساسية حرارة وقلق أعراض ممكن ترتبط بفرط نشاط وتستدعي تقييم طبيب."],["تضخم الرقبة","تضخم الرقبة","تورّم أو كتلة في مقدمة الرقبة تستحق فحص طبيب وربما موجات صوتية حسب تقييمه."],["تحليل TSH","تحليل TSH","تحليل TSH وهرمونات الدرقية أرقام يفسّرها الطبيب مع الأعراض والأدوية، لا تُفسَّر وحدها من الإنترنت."],["يود الغذاء","يود الغذاء","اليود عنصر لازم لهرمونات الدرقية، والملح المدعّم باليود مصدر شائع، والإفراط في مكملات اليود ممكن يضر."],["درقية وحمل","درقية وحمل","اضطراب الدرقية في الحمل يحتاج متابعة طبيب نساء وغدد، لأن هرموناتها مهمة للأم والجنين."],["دواء الدرقية","دواء الدرقية","دواء هرمون الدرقية يُؤخذ بوصف ومتابعة تحاليل عند الطبيب، ولا يُعدَّل أو يُوقف من نفسك."]],"quiz":[["إيه الفكرة الأساسية عن دور الدرقية؟","هرمونات الدرقية تنظم الأيض والطاقة"],["ليه خمول الدرقية مهم في التوعية الصحية؟","خمول الدرقية يُؤكَّد بتحليل دم"],["إيه اللي لازم نفتكره بخصوص فرط الدرقية؟","فرط الدرقية يستدعي تقييم طبيب"],["ازاي نفهم تضخم الرقبة بشكل صحيح؟","كتلة مقدمة الرقبة تستحق فحصًا"],["إيه الفكرة الأساسية عن تحليل TSH؟","تحاليل الدرقية يفسّرها الطبيب"],["ليه يود الغذاء مهم في التوعية الصحية؟","إفراط مكملات اليود قد يضر"],["إيه اللي لازم نفتكره بخصوص درقية وحمل؟","درقية الحمل تحتاج متابعة متخصصة"],["ازاي نفهم دواء الدرقية بشكل صحيح؟","دواء الدرقية لا يُعدَّل من نفسك"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioHormoneawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"hormoneawareness","name":"الهرمونات توعية","trigger":"هرمونات توعية","emoji":"🧪","intro":"أنا مساعد الهرمونات توعية 🧪 أقدّم توعية عامة عن رسائل الهرمونات في الجسم واضطراباتها العامة وفحوصها عند مختص، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: تسجيل أعراضك أسبوعين وربطها بالنوم والدورة والتوتر بيدي الطبيب نمطًا أوضح من وصف يوم واحد عند مناقشة أي اضطراب هرموني محتمل.","concepts":[["رسائل كيميائية","رسائل كيميائية","الهرمونات رسائل كيميائية من غدد للدم بتنظم النمو والأيض والمزاج والتكاثر والنوم."],["توازن دقيق","توازن دقيق","زيادة هرمون أو نقصه ممكن يغيّر وظائف كثيرة، والتشخيص بيحتاج أعراضًا وتحاليل يفسّرها طبيب غدد."],["هرمون التوتر","هرمون التوتر","الكورتيزول بيساعد الجسم يواجه الضغط، واضطرابه الشديد نادر لكنه مهم ويُقيَّم طبيًا عند اشتباهه."],["إنسولين","إنسولين","الإنسولين بينظم سكر الدم، واضطراب عمله محور السكري ومقاومة الإنسولين ويُتابَع مع الطبيب."],["هرمونات النمو","هرمونات النمو","هرمون النمو مهم لطول الأطفال وكتلة العضلات والعظام، وقصر قامة شديد يستدعي طبيب أطفال وغدد."],["بلوغ مبكر أو متأخر","بلوغ مبكر أو متأخر","بلوغ مبكر جدًا أو متأخر جدًا عند طفل يستحق تقييم طبيب أطفال وغدد دون خجل أو تأجيل."],["مكملات هرمونية","مكملات هرمونية","منتجات تدّعي ضبط الهرمونات أو رفع التستوستيرون مجهولة المصدر ممكن تضر، فاسأل طبيبًا قبل أي منتج."],["تحاليل بتوقيت","تحاليل بتوقيت","بعض تحاليل الهرمونات بتتأثر بوقت اليوم والدورة والأدوية، فاتبع تعليمات الطبيب والمختبر بدقة."]],"quiz":[["إيه الفكرة الأساسية عن رسائل كيميائية؟","الهرمونات رسائل منظمة للجسم"],["ليه توازن دقيق مهم في التوعية الصحية؟","اضطراب الهرمونات يُشخَّص عند طبيب غدد"],["إيه اللي لازم نفتكره بخصوص هرمون التوتر؟","اضطراب الكورتيزول الشديد يُقيَّم طبيًا"],["ازاي نفهم إنسولين بشكل صحيح؟","الإنسولين ينظم سكر الدم"],["إيه الفكرة الأساسية عن هرمونات النمو؟","قصر القامة الشديد يستدعي مختصًا"],["ليه بلوغ مبكر أو متأخر مهم في التوعية الصحية؟","البلوغ المبكر أو المتأخر جدًا يُقيَّم"],["إيه اللي لازم نفتكره بخصوص مكملات هرمونية؟","منتجات ضبط الهرمونات المجهولة قد تضر"],["ازاي نفهم تحاليل بتوقيت بشكل صحيح؟","توقيت تحليل الهرمون مهم"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioMenstrualawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"menstrualawareness","name":"الدورة الشهرية توعية","trigger":"دورة شهرية","emoji":"🌸","intro":"أنا مساعد الدورة الشهرية توعية 🌸 أقدّم توعية عامة عن الدورة الشهرية الطبيعية وتتبّعها وعلامات تستدعي طبيبة نساء، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو دورتك بتيجي كل ٢٨ يومًا تقريبًا وبدأت يوم ١، فالمتوقعة التالية حوالي يوم ٢٩؛ التتبّع الشهري بيكشف الانتظام أو التغيّر ويفيد الطبيبة.","concepts":[["دورة طبيعية","دورة طبيعية","الدورة الشهرية تغيّرات هرمونية شهرية بتجهّز الرحم للحمل، وطولها بيختلف بين النساء وبين الشهور أحيانًا."],["تتبّع الدورة","تتبّع الدورة","تسجيل أول يوم ومدة النزيف والأعراض بيساعدك وطبيبتك على فهم نمطك وملاحظة أي تغيّر."],["نزيف غزير","نزيف غزير","نزيف بيغرق فوطة كل ساعة لساعات أو جلطات كبيرة أو دوخة وشحوب يستدعي رعاية طبية سريعة."],["ألم الدورة","ألم الدورة","ألم خفيف لمتوسط شائع، لكن ألمًا يعطّل الحياة أو يزيد مع الوقت يستحق تقييم طبيبة نساء."],["انقطاع الدورة","انقطاع الدورة","انقطاع دورة منتظمة شهورًا دون حمل يستدعي تقييم طبيبة لبحث السبب بدل الانتظار الطويل."],["نزيف بين الدورات","نزيف بين الدورات","نزيف بين الدورات أو بعد علاقة زوجية أو بعد انقطاع الطمث يستدعي فحص طبيبة نساء."],["نظافة أثناء الدورة","نظافة أثناء الدورة","تغيير الفوط أو السدادات بانتظام وغسل اليدين عادات نظافة أساسية، والسدادة لا تُترك مدة طويلة."],["متلازمة ما قبل الدورة","متلازمة ما قبل الدورة","تقلب مزاج وانتفاخ وحساسية ثدي قبل الدورة شائعة، وشدة تعطل الحياة تستحق مناقشة طبيبة."]],"quiz":[["إيه الفكرة الأساسية عن دورة طبيعية؟","طول الدورة يختلف طبيعيًا"],["ليه تتبّع الدورة مهم في التوعية الصحية؟","تتبّع الدورة يكشف التغيّر"],["إيه اللي لازم نفتكره بخصوص نزيف غزير؟","النزيف الغزير مع دوخة سريع الرعاية"],["ازاي نفهم ألم الدورة بشكل صحيح؟","الألم المعطّل يستحق طبيبة نساء"],["إيه الفكرة الأساسية عن انقطاع الدورة؟","انقطاع الدورة دون حمل يُقيَّم"],["ليه نزيف بين الدورات مهم في التوعية الصحية؟","نزيف بعد انقطاع الطمث يستدعي فحصًا"],["إيه اللي لازم نفتكره بخصوص نظافة أثناء الدورة؟","تغيير منتظم وغسل يدين أساسيان"],["ازاي نفهم متلازمة ما قبل الدورة بشكل صحيح؟","أعراض ما قبل الدورة الشديدة تُناقش طبيًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioChildgrowthawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"childgrowthawareness","name":"نمو الأطفال توعية","trigger":"نمو أطفال","emoji":"👶","intro":"أنا مساعد نمو الأطفال توعية 👶 أقدّم توعية عامة عن منحنيات نمو الأطفال والتطور الحركي واللغوي ومتابعته مع طبيب أطفال، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: وزن طفل اتقاس ٩ كجم ثم ٩٫٦ كجم بعد شهرين، فالزيادة ٦٠٠ جم في شهرين؛ تفسيرها يكون على منحنى نمو عمره عند طبيب الأطفال لا برقم وحده.","concepts":[["منحنى النمو","منحنى النمو","طول الطفل ووزنه بيُتابعا على منحنيات نمو حسب العمر والجنس، والاتجاه عبر الوقت أهم من قياس واحد."],["تطور حركي","تطور حركي","الجلوس والحبو والمشي مراحل بتختلف توقيتاتها بين الأطفال، وتأخر واضح يستحق سؤال طبيب أطفال."],["تطور لغوي","تطور لغوي","الكلمات والجمل بتتطور تدريجيًا، وتأخر كلام أو تراجع مهارات مكتسبة إشارة لتقييم مبكر."],["تغذية النمو","تغذية النمو","غذاء متنوع مناسب للعمر ونوم كافٍ ونشاط ولعب ركائز نمو صحي، والحميات القاسية للأطفال خطيرة دون إشراف."],["لقاحات الأطفال","لقاحات الأطفال","لقاحات الطفولة بتحمي من أمراض خطيرة، وجدولها الرسمي عند طبيب الأطفال أو وحدة الصحة."],["شاشات الأطفال","شاشات الأطفال","وقت شاشة طويل بيقلل لعبًا وحركة ونومًا، وحدود عمرية واضحة بتحمي تطور الطفل."],["بلوغ ونمو","بلوغ ونمو","طفرة نمو البلوغ وتغيّراته بتختلف توقيتًا، وبلوغ مبكر جدًا أو متأخر جدًا يستحق تقييمًا."],["متابعة دورية","متابعة دورية","زيارات متابعة دورية لطبيب الأطفال بتكشف مشاكل نمو أو سمع أو نظر مبكرًا قبل تفاقمها."]],"quiz":[["إيه الفكرة الأساسية عن منحنى النمو؟","اتجاه منحنى النمو أهم من قياس واحد"],["ليه تطور حركي مهم في التوعية الصحية؟","تأخر حركي واضح يستحق طبيب أطفال"],["إيه اللي لازم نفتكره بخصوص تطور لغوي؟","تراجع المهارات يستدعي تقييمًا مبكرًا"],["ازاي نفهم تغذية النمو بشكل صحيح؟","حميات الأطفال القاسية خطيرة دون إشراف"],["إيه الفكرة الأساسية عن لقاحات الأطفال؟","جدول اللقاحات عند طبيب الأطفال"],["ليه شاشات الأطفال مهم في التوعية الصحية؟","حدود الشاشة تحمي التطور"],["إيه اللي لازم نفتكره بخصوص بلوغ ونمو؟","بلوغ مبكر أو متأخر جدًا يُقيَّم"],["ازاي نفهم متابعة دورية بشكل صحيح؟","المتابعة الدورية تكشف مبكرًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioImmuneawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"immuneawareness","name":"المناعة توعية","trigger":"جهاز مناعي","emoji":"🛡️","intro":"أنا مساعد المناعة توعية 🛡️ أقدّم توعية عامة عن عمل الجهاز المناعي ودعمه بعادات صحية وحقيقة منتجات تقوية المناعة، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: نوم ٧ إلى ٩ ساعات لبالغين كثيرين ونشاط منتظم وغذاء متنوع عادات يومية؛ لا منتج واحد يعوّض أساسيات مهملة طوال الأسبوع.","concepts":[["دفاع الجسم","دفاع الجسم","الجهاز المناعي شبكة خلايا وأعضاء بتتعرف على ميكروبات وخلايا غريبة وتواجهها."],["لقاحات","لقاحات","اللقاحات بتدرب المناعة على التعرف على ميكروب قبل مواجهته الحقيقية، وهي من أنجح وسائل الوقاية."],["نوم وغذاء","نوم وغذاء","نوم كافٍ وغذاء متنوع ونشاط معتدل بيدعموا عمل المناعة الطبيعي دون منتجات سحرية."],["عدوى متكررة","عدوى متكررة","عدوى شديدة أو متكررة بشكل غير معتاد أو بطيئة الشفاء تستدعي تقييم طبيب لبحث سبب مناعي أو غيره."],["حساسية ومناعة","حساسية ومناعة","الحساسية استجابة مناعية مفرطة لمادة غير ضارة غالبًا، وتشخيصها وعلاجها عند مختص حساسية."],["مضاد حيوي","مضاد حيوي","المضاد الحيوي لا يقوّي المناعة ولا يعالج فيروسات الزكام، وإفراطه بيخلق مقاومة بكتيرية خطيرة."],["توتر مزمن","توتر مزمن","توتر شديد مزمن وقلة نوم ممكن يضعفوا مقاومة الجسم للعدوى عند بعض الناس."],["منتجات المناعة","منتجات المناعة","ادعاءات منتجات تقوية مناعة فورية تستحق الحذر، واسأل طبيبًا خصوصًا مع أدوية أو أمراض مزمنة."]],"quiz":[["إيه الفكرة الأساسية عن دفاع الجسم؟","المناعة شبكة دفاع ضد الميكروبات"],["ليه لقاحات مهم في التوعية الصحية؟","اللقاحات تدرب المناعة مسبقًا"],["إيه اللي لازم نفتكره بخصوص نوم وغذاء؟","الأساسيات تدعم المناعة بلا سحر"],["ازاي نفهم عدوى متكررة بشكل صحيح؟","العدوى المتكررة الشديدة تستدعي تقييمًا"],["إيه الفكرة الأساسية عن حساسية ومناعة؟","الحساسية استجابة مناعية مفرطة"],["ليه مضاد حيوي مهم في التوعية الصحية؟","إفراط المضاد الحيوي يخلق مقاومة"],["إيه اللي لازم نفتكره بخصوص توتر مزمن؟","التوتر المزمن قد يضعف المقاومة"],["ازاي نفهم منتجات المناعة بشكل صحيح؟","ادعاءات المناعة الفورية تستحق الحذر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioUrinaryawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"urinaryawareness","name":"الجهاز البولي والمثانة توعية","trigger":"جهاز بولي","emoji":"🚻","intro":"أنا مساعد الجهاز البولي والمثانة توعية 🚻 أقدّم توعية عامة عن عمل الكلى والمثانة وعلامات التهاب البول ومتى تراجع طبيبًا، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتصحى للتبول ٣ مرات كل ليلة باستمرار، فده نمط يستحق تسجيله ومناقشته مع الطبيب خصوصًا لو جديد أو متزايد.","concepts":[["مسار البول","مسار البول","الكليتان بتنتجا البول والحالبان بينقلاه للمثانة اللي بتخزنه حتى التبول عبر مجرى البول."],["حرقان البول","حرقان البول","حرقان أو إلحاح متكرر للتبول ممكن يرتبط بالتهاب بولي ويحتاج تحليل بول وتقييم طبيب."],["دم في البول","دم في البول","دم واضح أو وردي في البول يستدعي مراجعة طبيب سريعة حتى لو بلا ألم واختفى وحده."],["حبس البول","حبس البول","حبس البول طويلًا باستمرار عادة غير مريحة للمثانة، والتبول عند الحاجة أريح عمومًا."],["تبول ليلي","تبول ليلي","تبول ليلي متكرر جديد أو متزايد عند بالغ يستحق مناقشة طبيب لبحث أسبابه المتعددة."],["سلس البول","سلس البول","تسرب بول لا إرادي شائع وقابل للتحسن غالبًا بتمارين أو علاج عند مختص، ولا داعي للخجل من طلب مساعدة."],["حمى مع أعراض بول","حمى مع أعراض بول","حمى ورعشة وألم جنب مع حرقان بول علامات التهاب صاعد للكلى تستدعي رعاية عاجلة."],["ماء كافٍ","ماء كافٍ","شرب ماء بانتظام بيدعم صحة الجهاز البولي عمومًا، وكمية خاصة لمرضى قلب أو كلى يحددها الطبيب."]],"quiz":[["إيه الفكرة الأساسية عن مسار البول؟","الكلى تنتج والمثانة تخزن البول"],["ليه حرقان البول مهم في التوعية الصحية؟","حرقان البول يحتاج تحليلًا وتقييمًا"],["إيه اللي لازم نفتكره بخصوص دم في البول؟","دم البول يستدعي طبيبًا سريعًا"],["ازاي نفهم حبس البول بشكل صحيح؟","حبس البول الطويل عادة غير مريحة"],["إيه الفكرة الأساسية عن تبول ليلي؟","التبول الليلي المتزايد يُناقش طبيًا"],["ليه سلس البول مهم في التوعية الصحية؟","سلس البول قابل للتحسن غالبًا"],["إيه اللي لازم نفتكره بخصوص حمى مع أعراض بول؟","حمى وألم جنب مع حرقان عاجلان"],["ازاي نفهم ماء كافٍ بشكل صحيح؟","كمية الماء الخاصة يحددها الطبيب"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioFootawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"footawareness","name":"صحة القدم توعية","trigger":"صحة القدم","emoji":"🦶","intro":"أنا مساعد صحة القدم توعية 🦶 أقدّم توعية عامة عن القدم والمشي والحذاء المناسب وعناية خاصة لمرضى السكري، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: مشي ٨٠٠٠ خطوة يوميًا يعني حوالي ٥٦ ألف خطوة أسبوعيًا؛ حذاء مريح ثابت بيفرق كثيرًا مع هذا الحمل المتكرر على القدمين.","concepts":[["قوس القدم","قوس القدم","قوس القدم بيمتص صدمات المشي وبيوزع الوزن، وألم قوس مستمر يستحق تقييم مختص."],["حذاء مناسب","حذاء مناسب","حذاء بمقاس صحيح ومساحة لأصابع القدم بيقلل الاحتكاك والمسامير والبثور."],["مسامير وبثور","مسامير وبثور","مسامير قدم مؤلمة أو بثور ملتهبة أو متكررة تستحق عناية مختص قدم بدل قصّها بعنف في البيت."],["قدم مريض السكري","قدم مريض السكري","مريض السكري يفحص قدميه يوميًا ويراجع طبيبًا عند أي جرح أو احمرار أو تغيّر، حتى لو بلا ألم."],["ألم كعب","ألم كعب","ألم كعب صباحي مستمر ممكن يرتبط بالتهاب لفافة أخمصية ويُقيَّم عند مختص عظام أو علاج طبيعي."],["أظافر القدم","أظافر القدم","قص أظافر القدم مستقيمًا وتجنّب الأحذية الضيقة بيقللا الظفر الناشب المؤلم."],["تورّم قدم","تورّم قدم","تورّم قدم أو ساق في جهة واحدة مع ألم أو احمرار يستدعي تقييمًا طبيًا عاجلًا لاستبعاد جلطة."],["مشي حافٍ","مشي حافٍ","المشي حافيًا في أماكن غير آمنة بيزوّد خطر جروح وعدوى، خصوصًا لمرضى السكري وضعف الإحساس."]],"quiz":[["إيه الفكرة الأساسية عن قوس القدم؟","ألم قوس القدم المستمر يستحق تقييمًا"],["ليه حذاء مناسب مهم في التوعية الصحية؟","مساحة الأصابع تقلل الاحتكاك"],["إيه اللي لازم نفتكره بخصوص مسامير وبثور؟","لا تقص مسامير القدم بعنف"],["ازاي نفهم قدم مريض السكري بشكل صحيح؟","فحص قدم مريض السكري يوميًا"],["إيه الفكرة الأساسية عن ألم كعب؟","ألم الكعب الصباحي المستمر يُقيَّم"],["ليه أظافر القدم مهم في التوعية الصحية؟","قص مستقيم وحذاء واسع يقللان الناشب"],["إيه اللي لازم نفتكره بخصوص تورّم قدم؟","تورّم ساق واحدة مؤلم عاجل"],["ازاي نفهم مشي حافٍ بشكل صحيح؟","الحافي في مكان غير آمن خطر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBalanceawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"balanceawareness","name":"التوازن والدوخة توعية","trigger":"توازن ودوخة","emoji":"🌀","intro":"أنا مساعد التوازن والدوخة توعية 🌀 أقدّم توعية عامة عن توازن الجسم وأسباب الدوخة العامة وعلامات الخطر العصبية، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو نوبات الدوخة بتحصل مرتين أسبوعيًا وبتستمر دقائق، فسجل وقتها ووضعيتك والأدوية المصاحبة؛ السجل بيساعد الطبيب يفرّق بين أسباب كثيرة.","concepts":[["أنظمة التوازن","أنظمة التوازن","التوازن بيشارك فيه الأذن الداخلية والعين وعضلات ومفاصل الجسم والدماغ معًا."],["دوخة ودوار","دوخة ودوار","إحساس خفة رأس غير دوران الغرفة حولك، ووصف الإحساس بدقة بيساعد الطبيب على التقييم."],["قيام مفاجئ","قيام مفاجئ","دوخة عند القيام فجأة ممكن ترتبط بهبوط ضغط وضعي، وتكرارها أو إغماء معها يستدعي طبيبًا."],["علامات طارئة","علامات طارئة","دوخة مع ضعف أو صعوبة كلام أو رؤية مزدوجة أو صداع شديد علامات طارئة تستدعي إسعافًا."],["أدوية ودوخة","أدوية ودوخة","بعض الأدوية بتسبب دوخة، فأخبر طبيبك بكل أدويتك ولا توقفها من نفسك بسبب الدوخة."],["سقوط كبار السن","سقوط كبار السن","دوخة متكررة عند كبير سن خطر سقوط وكسور، وتقييمها الطبي وإزالة مخاطر البيت وقاية مهمة."],["جفاف ودوخة","جفاف ودوخة","قلة سوائل وحرارة شديدة ممكن يسببا دوخة، واستمرارها رغم الراحة والسوائل يستدعي تقييمًا."],["تمارين توازن","تمارين توازن","تمارين توازن تدريجية بإشراف علاج طبيعي بتدعم الثبات خصوصًا بعد إصابة أو مع تقدم العمر."]],"quiz":[["إيه الفكرة الأساسية عن أنظمة التوازن؟","التوازن عمل مشترك لعدة أنظمة"],["ليه دوخة ودوار مهم في التوعية الصحية؟","وصف الدوخة بدقة يساعد الطبيب"],["إيه اللي لازم نفتكره بخصوص قيام مفاجئ؟","دوخة القيام المتكررة تستدعي طبيبًا"],["ازاي نفهم علامات طارئة بشكل صحيح؟","دوخة مع ضعف أو كلام صعب طارئة"],["إيه الفكرة الأساسية عن أدوية ودوخة؟","أخبر طبيبك بأدويتك عند الدوخة"],["ليه سقوط كبار السن مهم في التوعية الصحية؟","دوخة كبير السن خطر سقوط"],["إيه اللي لازم نفتكره بخصوص جفاف ودوخة؟","دوخة مستمرة رغم السوائل تستدعي تقييمًا"],["ازاي نفهم تمارين توازن بشكل صحيح؟","تمارين التوازن بإشراف تدعم الثبات"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioAnemiaawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"anemiaawareness","name":"الأنيميا توعية","trigger":"أنيميا توعية","emoji":"🩸","intro":"أنا مساعد الأنيميا توعية 🩸 أقدّم توعية عامة عن فقر الدم وأسبابه العامة وأعراضه وفحوصه دون مكملات عشوائية، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: هيموجلوبين أقل من المعدل المرجعي للمختبر إشارة لبحث السبب عند الطبيب، لأن الرقم وحده لا يقول هل السبب نقص حديد أو غيره.","concepts":[["ما الأنيميا","ما الأنيميا","الأنيميا نقص في خلايا الدم الحمراء أو الهيموجلوبين الناقل للأكسجين، وهي نتيجة لها سبب يُبحث عنه."],["أعراض شائعة","أعراض شائعة","تعب وشحوب وضيق نفس مع مجهود وخفقان ودوخة أعراض ممكن ترتبط بالأنيميا وتحتاج تحليل دم."],["نقص الحديد","نقص الحديد","نقص الحديد سبب شائع خصوصًا مع نزيف دورة غزير أو غذاء فقير، لكنه ليس السبب الوحيد دائمًا."],["نزيف خفي","نزيف خفي","أنيميا عند رجل أو امرأة بعد انقطاع الطمث تستدعي بحث مصدر نزيف خفي عند الطبيب."],["حديد الغذاء","حديد الغذاء","لحوم وبقول وخضار ورقية مصادر حديد، وفيتامين ج مع وجبة نباتية بيساعد امتصاصه."],["مكملات حديد","مكملات حديد","مكمل حديد دون تشخيص ممكن يخفي سببًا مهمًا أو يسبب أعراضًا، فلا تأخذه بناءً على تعب وحده."],["أنيميا وحمل","أنيميا وحمل","أنيميا الحمل تُتابَع بتحاليل وطبيبة نساء لأنها تؤثر في الأم والجنين عند شدتها."],["أعراض شديدة","أعراض شديدة","ضيق نفس شديد أو ألم صدر أو إغماء مع شحوب شديد علامات تستدعي طوارئ فورًا."]],"quiz":[["إيه الفكرة الأساسية عن ما الأنيميا؟","الأنيميا نتيجة لها سبب"],["ليه أعراض شائعة مهم في التوعية الصحية؟","أعراض الأنيميا تحتاج تحليل دم"],["إيه اللي لازم نفتكره بخصوص نقص الحديد؟","نقص الحديد شائع وليس وحيدًا"],["ازاي نفهم نزيف خفي بشكل صحيح؟","أنيميا الرجل تستدعي بحث نزيف"],["إيه الفكرة الأساسية عن حديد الغذاء؟","فيتامين ج يساعد امتصاص حديد النبات"],["ليه مكملات حديد مهم في التوعية الصحية؟","مكمل الحديد يحتاج تشخيصًا"],["إيه اللي لازم نفتكره بخصوص أنيميا وحمل؟","أنيميا الحمل تُتابَع بتحاليل"],["ازاي نفهم أعراض شديدة بشكل صحيح؟","إغماء مع شحوب شديد طارئ"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioCholesterolawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cholesterolawareness","name":"الكوليسترول توعية","trigger":"كوليسترول توعية","emoji":"🧈","intro":"أنا مساعد الكوليسترول توعية 🧈 أقدّم توعية عامة عن دهون الدم وأنواعها وعلاقتها بالقلب وفحصها وتفسيرها عند الطبيب، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: تحليل دهون فيه كوليسترول كلي وLDL وHDL ودهون ثلاثية؛ الطبيب بيقرأ الأربعة مع ضغطك وسكرك وتدخينك وعمرك، لا رقمًا واحدًا وحده.","concepts":[["ما الكوليسترول","ما الكوليسترول","الكوليسترول مادة دهنية لازمة للخلايا والهرمونات، ومشكلته في زيادته ونوعه وتوازنه في الدم."],["LDL وHDL","LDL وHDL","LDL المرتفع بيزوّد ترسب الدهون في الشرايين، وHDL بيساعد نقل الكوليسترول بعيدًا عنها نسبيًا."],["بلا أعراض","بلا أعراض","ارتفاع الكوليسترول غالبًا بلا أعراض، وتحاليل الدم الدورية حسب عمرك وخطورتك وسيلة اكتشافه."],["غذاء ودهون","غذاء ودهون","تقليل دهون مشبعة ومتحولة وزيادة ألياف وحركة عادات بتحسّن دهون الدم عند كثيرين."],["وراثة","وراثة","كوليسترول مرتفع جدًا من عمر صغير أو تاريخ عائلي لجلطات مبكرة يستدعي تقييم طبيب متخصص."],["دهون ثلاثية","دهون ثلاثية","دهون ثلاثية مرتفعة جدًا ممكن ترتبط بالتهاب بنكرياس وتحتاج متابعة طبية وغذائية جادة."],["أدوية الدهون","أدوية الدهون","أدوية خفض الكوليسترول قرار طبي حسب خطورة القلب الكلية، ولا تُبدأ أو تُوقف بناءً على منشور."],["صورة القلب الكاملة","صورة القلب الكاملة","ضغط وسكري وتدخين ووزن ونشاط وتاريخ عائلي مع الكوليسترول بيكوّنوا صورة خطورة القلب الحقيقية."]],"quiz":[["إيه الفكرة الأساسية عن ما الكوليسترول؟","المشكلة في زيادة الكوليسترول ونوعه"],["ليه LDL وHDL مهم في التوعية الصحية؟","LDL المرتفع يضر الشرايين"],["إيه اللي لازم نفتكره بخصوص بلا أعراض؟","الكوليسترول المرتفع غالبًا صامت"],["ازاي نفهم غذاء ودهون بشكل صحيح؟","ألياف وحركة وتقليل دهون ضارة"],["إيه الفكرة الأساسية عن وراثة؟","ارتفاع مبكر شديد يستدعي متخصصًا"],["ليه دهون ثلاثية مهم في التوعية الصحية؟","دهون ثلاثية شديدة تحتاج متابعة"],["إيه اللي لازم نفتكره بخصوص أدوية الدهون؟","أدوية الدهون قرار طبي"],["ازاي نفهم صورة القلب الكاملة بشكل صحيح؟","خطورة القلب صورة كاملة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioBreathingrelaxation = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"breathingrelaxation","name":"التنفس والاسترخاء توعية","trigger":"تنفس واسترخاء","emoji":"🌬️","intro":"أنا مساعد التنفس والاسترخاء توعية 🌬️ أقدّم توعية عامة عن تنفس هادئ واسترخاء عضلي كمهارات مساندة للتوتر اليومي، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: تنفس هادئ ٥ دقائق مرتين يوميًا يعني ٧٠ دقيقة أسبوعيًا من ممارسة قصيرة منتظمة، وهي أهون من جلسة طويلة نادرة.","concepts":[["تنفس بطيء","تنفس بطيء","إبطاء الشهيق والزفير بهدوء دون إجهاد ممكن يهدئ توترًا لحظيًا عند كثير من الناس."],["زفير أطول","زفير أطول","جعل الزفير أطول قليلًا من الشهيق إيقاع مريح لبعض الناس وقت القلق الخفيف."],["استرخاء عضلي","استرخاء عضلي","شد عضلة ثواني ثم إرخاؤها بالتناوب بيعلمك ملاحظة الفرق بين التوتر والراحة في جسمك."],["لا دوخة مقصودة","لا دوخة مقصودة","تنفس عميق سريع مفرط ممكن يسبب دوخة وتنميلًا، فالهدف هدوء لا مبالغة."],["مهارة مساندة","مهارة مساندة","الاسترخاء مهارة مساندة للتوتر اليومي، لا بديل عن علاج قلق أو اكتئاب شديد عند مختص."],["مكان ووقت","مكان ووقت","مكان هادئ ووضع مريح ووقت قصير ثابت يوميًا بيسهّلوا بناء عادة استرخاء مستمرة."],["ضيق نفس حقيقي","ضيق نفس حقيقي","ضيق نفس أو ألم صدر لا يُعالج بتمارين تنفس في البيت، بل يستدعي تقييمًا طبيًا عاجلًا."],["يقظة ذهنية","يقظة ذهنية","تركيز الانتباه على الحاضر دون حكم ممارسة بتساعد بعض الناس على التعامل مع أفكار متوترة."]],"quiz":[["إيه الفكرة الأساسية عن تنفس بطيء؟","التنفس البطيء الهادئ يهدئ لحظيًا"],["ليه زفير أطول مهم في التوعية الصحية؟","زفير أطول قليلًا إيقاع مريح"],["إيه اللي لازم نفتكره بخصوص استرخاء عضلي؟","الشد ثم الإرخاء يعلّم ملاحظة التوتر"],["ازاي نفهم لا دوخة مقصودة بشكل صحيح؟","المبالغة في التنفس تسبب دوخة"],["إيه الفكرة الأساسية عن مهارة مساندة؟","الاسترخاء مساند لا بديل علاج"],["ليه مكان ووقت مهم في التوعية الصحية؟","وقت ثابت قصير يبني العادة"],["إيه اللي لازم نفتكره بخصوص ضيق نفس حقيقي؟","ضيق النفس الحقيقي عاجل التقييم"],["ازاي نفهم يقظة ذهنية بشكل صحيح؟","اليقظة تساعد بعض الناس مع التوتر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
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
else root.AimioCivillaw = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"civillaw","name":"القانون المدني توعية","trigger":"قانون مدني","emoji":"⚖️","intro":"أنا مساعد القانون المدني توعية ⚖️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو تعويض متفق عليه 12000 جنيه ويدفع على 4 أقساط متساوية، فالقسط = 12000 ÷ 4 = 3000 جنيه، من غير أي رسوم أو فوائد إضافية.","concepts":[["العقد المدني","العقد المدني","اتفاق بين طرفين أو أكثر؛ يرتب التزامات مثل البيع أو الإيجار أو تقديم خدمة."],["الأهلية","الأهلية","قدرة الشخص قانونًا على إبرام التصرفات؛ وقد تختلف بحسب السن والحالة وفق القانون المحلي."],["المسؤولية المدنية","المسؤولية المدنية","التزام بتعويض ضرر لحق بالغير؛ وتقوم غالبًا على خطأ وضرر وعلاقة سببية."],["الملكية","الملكية","حق استعمال الشيء واستغلاله والتصرف فيه؛ ضمن حدود القانون وحقوق الآخرين."],["التقادم","التقادم","مرور مدة قانونية قد يؤثر في المطالبة بالحق؛ وتختلف المدة بحسب نوع الحق والدعوى."],["البطلان","البطلان","اعتبار التصرف غير منتج لآثاره؛ وقد يكون لعيب جوهري في الرضا أو المحل أو السبب."],["الإثبات","الإثبات","تقديم الدليل على واقعة أو حق؛ كالمستندات والشهادة والقرائن بحسب قواعد كل بلد."],["التعويض","التعويض","مقابل مالي أو عيني لجبر الضرر؛ ويقدر عادة بما لحق المتضرر من خسارة وما فاته من كسب."]],"quiz":[["إيه المقصود بـالعقد المدني؟","اتفاق بين طرفين أو أكثر"],["إيه المقصود بـالأهلية؟","قدرة الشخص قانونًا على إبرام التصرفات"],["إيه المقصود بـالمسؤولية المدنية؟","التزام بتعويض ضرر لحق بالغير"],["إيه المقصود بـالملكية؟","حق استعمال الشيء واستغلاله والتصرف فيه"],["إيه المقصود بـالتقادم؟","مرور مدة قانونية قد يؤثر في المطالبة بالحق"],["إيه المقصود بـالبطلان؟","اعتبار التصرف غير منتج لآثاره"],["إيه المقصود بـالإثبات؟","تقديم الدليل على واقعة أو حق"],["إيه المقصود بـالتعويض؟","مقابل مالي أو عيني لجبر الضرر"],["لو تغيرت أرقام مثال القانون المدني توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCriminallaw = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"criminallaw","name":"القانون الجنائي توعية","trigger":"قانون جنائي","emoji":"🚨","intro":"أنا مساعد القانون الجنائي توعية 🚨 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو مدة عقوبة افتراضية 24 شهرًا ونفذ منها 18 شهرًا، فالمتبقي حسابيًا = 24 - 18 = 6 أشهر، من غير حساب أي تخفيض أو إفراج قانوني.","concepts":[["الجريمة","الجريمة","فعل أو امتناع يعاقب عليه القانون؛ ولا جريمة ولا عقوبة إلا بنص في كثير من الأنظمة."],["الركن المادي","الركن المادي","السلوك الخارجي والنتيجة والعلاقة بينهما؛ وهو ما يظهر من الفعل في الواقع."],["القصد الجنائي","القصد الجنائي","اتجاه إرادة الفاعل إلى الفعل ونتيجته؛ ويختلف عن الخطأ غير المقصود."],["الجنحة والجناية","الجنحة والجناية","تصنيف للجرائم بحسب جسامتها والعقوبة؛ وتختلف الحدود بين الدول."],["الدفاع الشرعي","الدفاع الشرعي","دفع خطر حال غير مشروع بقدر متناسب؛ وتفاصيل شروطه يحددها القانون المحلي."],["قرينة البراءة","قرينة البراءة","اعتبار المتهم بريئًا حتى تثبت إدانته؛ بحكم قضائي وفق إجراءات عادلة."],["التحقيق","التحقيق","جمع الأدلة وسماع الأقوال قبل المحاكمة؛ وتتولاه جهات مختصة بحسب النظام."],["العقوبة","العقوبة","جزاء يقرره القانون ويوقعه القضاء؛ كالحبس أو الغرامة أو تدابير أخرى منصوص عليها."]],"quiz":[["إيه المقصود بـالجريمة؟","فعل أو امتناع يعاقب عليه القانون"],["إيه المقصود بـالركن المادي؟","السلوك الخارجي والنتيجة والعلاقة بينهما"],["إيه المقصود بـالقصد الجنائي؟","اتجاه إرادة الفاعل إلى الفعل ونتيجته"],["إيه المقصود بـالجنحة والجناية؟","تصنيف للجرائم بحسب جسامتها والعقوبة"],["إيه المقصود بـالدفاع الشرعي؟","دفع خطر حال غير مشروع بقدر متناسب"],["إيه المقصود بـقرينة البراءة؟","اعتبار المتهم بريئًا حتى تثبت إدانته"],["إيه المقصود بـالتحقيق؟","جمع الأدلة وسماع الأقوال قبل المحاكمة"],["إيه المقصود بـالعقوبة؟","جزاء يقرره القانون ويوقعه القضاء"],["لو تغيرت أرقام مثال القانون الجنائي توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioLaborlaw = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"laborlaw","name":"قانون العمل توعية","trigger":"قانون عمل","emoji":"🧑‍🏭","intro":"أنا مساعد قانون العمل توعية 🧑‍🏭 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو الأجر الشهري 9000 جنيه وساعات العمل الشهرية 180 ساعة، فأجر الساعة التقريبي = 9000 ÷ 180 = 50 جنيهًا قبل أي خصومات أو بدلات.","concepts":[["عقد العمل","عقد العمل","اتفاق على أداء عمل مقابل أجر تحت إشراف صاحب العمل؛ ويحدد المسمى والأجر والمدة غالبًا."],["الأجر","الأجر","مقابل العمل نقدًا أو عينًا بحسب الاتفاق والقانون؛ وقد يشمل بدلات وحوافز بشروطها."],["ساعات العمل","ساعات العمل","الوقت المخصص لأداء العمل؛ وتنظم القوانين الحد الأقصى والراحات والعمل الإضافي."],["الإجازة السنوية","الإجازة السنوية","راحة مدفوعة يستحقها العامل بشروط؛ وتختلف مدتها بحسب القانون ومدة الخدمة."],["التأمينات الاجتماعية","التأمينات الاجتماعية","نظام حماية ضد مخاطر كالشيخوخة والعجز وإصابات العمل؛ بتمويل واشتراكات منظمة قانونًا."],["إنهاء الخدمة","إنهاء الخدمة","انتهاء علاقة العمل بسبب من الأسباب القانونية؛ وقد تترتب حقوق بحسب سبب الإنهاء."],["السلامة المهنية","السلامة المهنية","إجراءات حماية العامل من مخاطر بيئة العمل؛ كالتدريب ومعدات الوقاية والفحص الدوري."],["النزاع العمالي","النزاع العمالي","خلاف بين العامل وصاحب العمل حول حق أو التزام؛ وقد يحل وديًا أو عبر جهات مختصة."]],"quiz":[["إيه المقصود بـعقد العمل؟","اتفاق على أداء عمل مقابل أجر تحت إشراف صاحب العمل"],["إيه المقصود بـالأجر؟","مقابل العمل نقدًا أو عينًا بحسب الاتفاق والقانون"],["إيه المقصود بـساعات العمل؟","الوقت المخصص لأداء العمل"],["إيه المقصود بـالإجازة السنوية؟","راحة مدفوعة يستحقها العامل بشروط"],["إيه المقصود بـالتأمينات الاجتماعية؟","نظام حماية ضد مخاطر كالشيخوخة والعجز وإصابات العمل"],["إيه المقصود بـإنهاء الخدمة؟","انتهاء علاقة العمل بسبب من الأسباب القانونية"],["إيه المقصود بـالسلامة المهنية؟","إجراءات حماية العامل من مخاطر بيئة العمل"],["إيه المقصود بـالنزاع العمالي؟","خلاف بين العامل وصاحب العمل حول حق أو التزام"],["لو تغيرت أرقام مثال قانون العمل توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioContracts = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"contracts","name":"العقود توعية","trigger":"عقود","emoji":"📝","intro":"أنا مساعد العقود توعية 📝 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو قيمة عقد 50000 جنيه ودفعة مقدمة 20%، فالمقدم = 50000 × 0.20 = 10000 جنيه، والمتبقي = 40000 جنيه.","concepts":[["أطراف العقد","أطراف العقد","الأشخاص أو الجهات الملتزمون بالاتفاق؛ ويجب تحديد هوياتهم وصفاتهم بوضوح."],["محل العقد","محل العقد","العمل أو الشيء المتفق عليه؛ وينبغي وصفه بدقة لتجنب الغموض والنزاع."],["الثمن وطريقة الدفع","الثمن وطريقة الدفع","المقابل المالي ومواعيد سداده؛ مع بيان العملة والضرائب والرسوم إن وجدت."],["مدة العقد","مدة العقد","فترة سريان الالتزامات وتاريخ البدء والانتهاء؛ وشروط التجديد أو الإنهاء المبكر."],["الشرط الجزائي","الشرط الجزائي","مبلغ أو جزاء متفق عليه عند الإخلال؛ وقد يخضع لرقابة القضاء بحسب القانون."],["القوة القاهرة","القوة القاهرة","حدث خارجي لا يمكن توقعه أو دفعه؛ قد يعفي أو يؤجل التنفيذ بحسب النص والقانون."],["الفسخ","الفسخ","إنهاء العقد لسبب كالإخلال الجسيم؛ وقد تترتب إعادة الحال أو التعويض."],["التوقيع","التوقيع","علامة قبول الالتزام بالعقد؛ وقد يكون يدويًا أو إلكترونيًا بحسب الاعتراف القانوني به."]],"quiz":[["إيه المقصود بـأطراف العقد؟","الأشخاص أو الجهات الملتزمون بالاتفاق"],["إيه المقصود بـمحل العقد؟","العمل أو الشيء المتفق عليه"],["إيه المقصود بـالثمن وطريقة الدفع؟","المقابل المالي ومواعيد سداده"],["إيه المقصود بـمدة العقد؟","فترة سريان الالتزامات وتاريخ البدء والانتهاء"],["إيه المقصود بـالشرط الجزائي؟","مبلغ أو جزاء متفق عليه عند الإخلال"],["إيه المقصود بـالقوة القاهرة؟","حدث خارجي لا يمكن توقعه أو دفعه"],["إيه المقصود بـالفسخ؟","إنهاء العقد لسبب كالإخلال الجسيم"],["إيه المقصود بـالتوقيع؟","علامة قبول الالتزام بالعقد"],["لو تغيرت أرقام مثال العقود توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCompanies = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"companies","name":"قانون الشركات توعية","trigger":"قانون شركات","emoji":"🏢","intro":"أنا مساعد قانون الشركات توعية 🏢 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو رأس مال شركة 1000000 جنيه وحصة شريك 25%، فقيمة حصته الاسمية = 1000000 × 0.25 = 250000 جنيه.","concepts":[["الشخصية الاعتبارية","الشخصية الاعتبارية","كيان قانوني مستقل عن الشركاء؛ له ذمة مالية وحقوق والتزامات خاصة به غالبًا."],["رأس المال","رأس المال","الأموال أو الحصص المقدمة لتأسيس الشركة؛ ويقسم أحيانًا إلى أسهم أو حصص."],["المسؤولية المحدودة","المسؤولية المحدودة","اقتصار مسؤولية الشريك غالبًا على حصته؛ مع استثناءات يحددها القانون كالغش."],["عقد التأسيس","عقد التأسيس","وثيقة إنشاء الشركة وبياناتها الأساسية؛ كالغرض ورأس المال والإدارة والشركاء."],["الجمعية العامة","الجمعية العامة","اجتماع الشركاء أو المساهمين لاتخاذ قرارات مهمة؛ كاعتماد الحسابات وتعيين الإدارة."],["مجلس الإدارة","مجلس الإدارة","جهة تدير شؤون الشركة وتمثلها؛ ضمن صلاحيات النظام الأساسي والقانون."],["الأرباح الموزعة","الأرباح الموزعة","جزء من الربح يوزع على الشركاء أو المساهمين؛ بعد الاحتياطيات واعتماد الجهة المختصة."],["التصفية","التصفية","إنهاء نشاط الشركة وسداد ديونها وتوزيع الباقي؛ وفق إجراءات قانونية منظمة."]],"quiz":[["إيه المقصود بـالشخصية الاعتبارية؟","كيان قانوني مستقل عن الشركاء"],["إيه المقصود بـرأس المال؟","الأموال أو الحصص المقدمة لتأسيس الشركة"],["إيه المقصود بـالمسؤولية المحدودة؟","اقتصار مسؤولية الشريك غالبًا على حصته"],["إيه المقصود بـعقد التأسيس؟","وثيقة إنشاء الشركة وبياناتها الأساسية"],["إيه المقصود بـالجمعية العامة؟","اجتماع الشركاء أو المساهمين لاتخاذ قرارات مهمة"],["إيه المقصود بـمجلس الإدارة؟","جهة تدير شؤون الشركة وتمثلها"],["إيه المقصود بـالأرباح الموزعة؟","جزء من الربح يوزع على الشركاء أو المساهمين"],["إيه المقصود بـالتصفية؟","إنهاء نشاط الشركة وسداد ديونها وتوزيع الباقي"],["لو تغيرت أرقام مثال قانون الشركات توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioTaxes = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"taxes","name":"الضرائب توعية","trigger":"ضرائب","emoji":"🧾","intro":"أنا مساعد الضرائب توعية 🧾 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو وعاء ضريبي افتراضي 200000 جنيه ونسبة افتراضية 10%، فالضريبة = 200000 × 0.10 = 20000 جنيه، والنسب الحقيقية تختلف بالبلد والنوع.","concepts":[["الوعاء الضريبي","الوعاء الضريبي","المبلغ أو القيمة التي تحسب عليها الضريبة؛ بعد الخصومات والإعفاءات المقررة."],["ضريبة الدخل","ضريبة الدخل","ضريبة على دخل الأفراد أو الشركات؛ وتحسب غالبًا بشرائح أو نسب محددة قانونًا."],["ضريبة القيمة المضافة","ضريبة القيمة المضافة","ضريبة على استهلاك السلع والخدمات؛ يجمعها البائع ويوردها للدولة غالبًا."],["الإقرار الضريبي","الإقرار الضريبي","بيان يقدمه الممول عن دخله أو نشاطه؛ في مواعيد ونماذج تحددها الجهة المختصة."],["الإعفاء الضريبي","الإعفاء الضريبي","استثناء دخل أو نشاط من الضريبة كليًا أو جزئيًا؛ بشروط ومدة يحددها القانون."],["التهرب الضريبي","التهرب الضريبي","إخفاء الدخل أو تقديم بيانات غير صحيحة لتجنب الضريبة؛ وهو مخالف وقد يعرض لعقوبات."],["الفاتورة الضريبية","الفاتورة الضريبية","مستند يثبت عملية بيع وقيمة الضريبة؛ ويساعد على الشفافية وحقوق المشتري والبائع."],["الفحص الضريبي","الفحص الضريبي","مراجعة الجهة المختصة لمستندات الممول؛ للتحقق من صحة الإقرار وحساب المستحق."]],"quiz":[["إيه المقصود بـالوعاء الضريبي؟","المبلغ أو القيمة التي تحسب عليها الضريبة"],["إيه المقصود بـضريبة الدخل؟","ضريبة على دخل الأفراد أو الشركات"],["إيه المقصود بـضريبة القيمة المضافة؟","ضريبة على استهلاك السلع والخدمات"],["إيه المقصود بـالإقرار الضريبي؟","بيان يقدمه الممول عن دخله أو نشاطه"],["إيه المقصود بـالإعفاء الضريبي؟","استثناء دخل أو نشاط من الضريبة كليًا أو جزئيًا"],["إيه المقصود بـالتهرب الضريبي؟","إخفاء الدخل أو تقديم بيانات غير صحيحة لتجنب الضريبة"],["إيه المقصود بـالفاتورة الضريبية؟","مستند يثبت عملية بيع وقيمة الضريبة"],["إيه المقصود بـالفحص الضريبي؟","مراجعة الجهة المختصة لمستندات الممول"],["لو تغيرت أرقام مثال الضرائب توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCustoms = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"customs","name":"الجمارك توعية","trigger":"جمارك","emoji":"🛃","intro":"أنا مساعد الجمارك توعية 🛃 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو قيمة بضاعة 80000 جنيه ورسم افتراضي 5%، فالرسم = 80000 × 0.05 = 4000 جنيه، قبل الشحن والتأمين وأي رسوم أخرى.","concepts":[["التعريفة الجمركية","التعريفة الجمركية","جدول نسب الرسوم على السلع المستوردة أو المصدرة؛ بحسب تصنيف كل سلعة."],["القيمة الجمركية","القيمة الجمركية","القيمة المعتمدة لحساب الرسوم؛ وتشمل غالبًا ثمن البضاعة وتكاليف محددة قانونًا."],["البيان الجمركي","البيان الجمركي","إقرار ببيانات الشحنة ووصفها وقيمتها؛ يقدم للجمارك لإنهاء الإفراج."],["المنشأ","المنشأ","بلد إنتاج السلعة أو تصنيعها الجوهري؛ وقد يؤثر في الرسوم والاتفاقيات التجارية."],["الإفراج الجمركي","الإفراج الجمركي","السماح بخروج البضاعة من الدائرة الجمركية؛ بعد الفحص وسداد المستحقات واستيفاء الشروط."],["السلع المحظورة","السلع المحظورة","بضائع يمنع استيرادها أو تصديرها قانونًا؛ لأسباب صحية أو أمنية أو بيئية."],["المستخلص الجمركي","المستخلص الجمركي","شخص أو شركة تنهي إجراءات الجمارك نيابة عن صاحب الشحنة؛ بترخيص وضوابط محلية."],["المنطقة الحرة","المنطقة الحرة","منطقة تعامل جمركيًا بقواعد خاصة؛ لتخزين البضائع أو تصنيعها أو إعادة تصديرها."]],"quiz":[["إيه المقصود بـالتعريفة الجمركية؟","جدول نسب الرسوم على السلع المستوردة أو المصدرة"],["إيه المقصود بـالقيمة الجمركية؟","القيمة المعتمدة لحساب الرسوم"],["إيه المقصود بـالبيان الجمركي؟","إقرار ببيانات الشحنة ووصفها وقيمتها"],["إيه المقصود بـالمنشأ؟","بلد إنتاج السلعة أو تصنيعها الجوهري"],["إيه المقصود بـالإفراج الجمركي؟","السماح بخروج البضاعة من الدائرة الجمركية"],["إيه المقصود بـالسلع المحظورة؟","بضائع يمنع استيرادها أو تصديرها قانونًا"],["إيه المقصود بـالمستخلص الجمركي؟","شخص أو شركة تنهي إجراءات الجمارك نيابة عن صاحب الشحنة"],["إيه المقصود بـالمنطقة الحرة؟","منطقة تعامل جمركيًا بقواعد خاصة"],["لو تغيرت أرقام مثال الجمارك توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioIntellectualproperty = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"intellectualproperty","name":"الملكية الفكرية توعية","trigger":"ملكية فكرية","emoji":"💡","intro":"أنا مساعد الملكية الفكرية توعية 💡 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو ترخيص استخدام عمل قيمته 6000 جنيه سنويًا لمدة 3 سنوات، فالإجمالي = 6000 × 3 = 18000 جنيه من غير زيادات.","concepts":[["حقوق المؤلف","حقوق المؤلف","حماية الأعمال الأدبية والفنية الأصلية؛ كالكتب والموسيقى والبرامج والصور."],["العلامة التجارية","العلامة التجارية","إشارة تميز منتجات أو خدمات منشأة عن غيرها؛ كالاسم أو الشعار أو الرمز."],["براءة الاختراع","براءة الاختراع","حق استئثاري مؤقت مقابل كشف اختراع جديد؛ بشروط الجدة والابتكار والقابلية للتطبيق."],["الأسرار التجارية","الأسرار التجارية","معلومات سرية ذات قيمة اقتصادية؛ تحمى باتخاذ إجراءات معقولة للحفاظ على سريتها."],["الترخيص","الترخيص","إذن باستخدام حق فكري بشروط محددة؛ كالمدة والمقابل ونطاق الاستخدام."],["الانتهاك","الانتهاك","استخدام حق محمي دون إذن؛ وقد يؤدي لمطالبات مدنية أو جزاءات بحسب القانون."],["النطاق الإقليمي","النطاق الإقليمي","سريان الحماية غالبًا داخل بلد التسجيل أو الحماية؛ وقد تحتاج تسجيلات في بلدان أخرى."],["الملك العام","الملك العام","أعمال انتهت حمايتها أو لا تشملها؛ فيجوز استخدامها عمومًا مع احترام حقوق أخرى قائمة."]],"quiz":[["إيه المقصود بـحقوق المؤلف؟","حماية الأعمال الأدبية والفنية الأصلية"],["إيه المقصود بـالعلامة التجارية؟","إشارة تميز منتجات أو خدمات منشأة عن غيرها"],["إيه المقصود بـبراءة الاختراع؟","حق استئثاري مؤقت مقابل كشف اختراع جديد"],["إيه المقصود بـالأسرار التجارية؟","معلومات سرية ذات قيمة اقتصادية"],["إيه المقصود بـالترخيص؟","إذن باستخدام حق فكري بشروط محددة"],["إيه المقصود بـالانتهاك؟","استخدام حق محمي دون إذن"],["إيه المقصود بـالنطاق الإقليمي؟","سريان الحماية غالبًا داخل بلد التسجيل أو الحماية"],["إيه المقصود بـالملك العام؟","أعمال انتهت حمايتها أو لا تشملها"],["لو تغيرت أرقام مثال الملكية الفكرية توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioPatents = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"patents","name":"براءات الاختراع توعية","trigger":"براءات اختراع","emoji":"🔬","intro":"أنا مساعد براءات الاختراع توعية 🔬 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو رسوم افتراضية سنوية 2000 جنيه لمدة 5 سنوات، فالإجمالي = 2000 × 5 = 10000 جنيه، والرسوم الحقيقية تختلف بالبلد.","concepts":[["الجدة","الجدة","عدم معرفة الاختراع أو نشره قبل طلب البراءة؛ بمعايير يحددها قانون كل بلد."],["الخطوة الابتكارية","الخطوة الابتكارية","تجاوز الحل لما هو بديهي لأهل الخبرة؛ وليس مجرد تعديل بسيط متوقع."],["القابلية للتطبيق الصناعي","القابلية للتطبيق الصناعي","إمكان استخدام الاختراع عمليًا في صناعة أو زراعة أو مجال نافع؛ لا مجرد فكرة مجردة."],["وصف الاختراع","وصف الاختراع","شرح تفصيلي يمكّن المختص من تنفيذه؛ ويرفق غالبًا برسوم وأمثلة."],["المطالبات","المطالبات","بنود تحدد نطاق الحماية المطلوبة بدقة؛ وهي أساس تفسير حدود البراءة."],["الأولوية","الأولوية","الاستناد إلى تاريخ طلب سابق في بلد آخر؛ ضمن مهلة واتفاقيات دولية محددة."],["مدة الحماية","مدة الحماية","فترة الحق الاستئثاري من تاريخ الإيداع غالبًا؛ وتشترط رسوم دورية في كثير من الأنظمة."],["الترخيص الإجباري","الترخيص الإجباري","سماح قانوني باستخدام الاختراع دون موافقة المالك؛ في حالات وشروط استثنائية منظمة."]],"quiz":[["إيه المقصود بـالجدة؟","عدم معرفة الاختراع أو نشره قبل طلب البراءة"],["إيه المقصود بـالخطوة الابتكارية؟","تجاوز الحل لما هو بديهي لأهل الخبرة"],["إيه المقصود بـالقابلية للتطبيق الصناعي؟","إمكان استخدام الاختراع عمليًا في صناعة أو زراعة أو مجال نافع"],["إيه المقصود بـوصف الاختراع؟","شرح تفصيلي يمكّن المختص من تنفيذه"],["إيه المقصود بـالمطالبات؟","بنود تحدد نطاق الحماية المطلوبة بدقة"],["إيه المقصود بـالأولوية؟","الاستناد إلى تاريخ طلب سابق في بلد آخر"],["إيه المقصود بـمدة الحماية؟","فترة الحق الاستئثاري من تاريخ الإيداع غالبًا"],["إيه المقصود بـالترخيص الإجباري؟","سماح قانوني باستخدام الاختراع دون موافقة المالك"],["لو تغيرت أرقام مثال براءات الاختراع توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCopyright = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"copyright","name":"حقوق النشر توعية","trigger":"حقوق نشر","emoji":"©️","intro":"أنا مساعد حقوق النشر توعية ©️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو مقابل نشر صورة 1500 جنيه لكل استخدام واستخدمت 4 مرات باتفاق، فالإجمالي = 1500 × 4 = 6000 جنيه.","concepts":[["العمل الأصلي","العمل الأصلي","إنتاج فكري فيه قدر من الإبداع الشخصي؛ كالنص والصورة واللحن والبرنامج."],["الحقوق الأدبية","الحقوق الأدبية","حق المؤلف في نسبة العمل إليه واحترام سلامته؛ وقد لا تقبل التنازل في بعض الأنظمة."],["الحقوق المالية","الحقوق المالية","حق استغلال العمل اقتصاديًا؛ كالنشر والنسخ والعرض والترجمة مقابل عائد."],["الاستخدام العادل","الاستخدام العادل","استخدام محدود لأغراض كالنقد أو التعليم؛ بحدود تختلف كثيرًا بين الدول."],["الاقتباس","الاقتباس","نقل جزء محدود من عمل مع نسبة المصدر؛ ولا يبيح نسخ العمل كله عادة."],["التسجيل","التسجيل","إيداع العمل لدى جهة مختصة كدليل إثبات؛ والحماية قد تنشأ بمجرد الإبداع في أنظمة كثيرة."],["انتهاء الحماية","انتهاء الحماية","دخول العمل الملك العام بعد مدة قانونية؛ وتحسب غالبًا من وفاة المؤلف بسنوات محددة."],["المحتوى المفتوح","المحتوى المفتوح","أعمال مرخصة بشروط تسمح بإعادة الاستخدام؛ كرخص المشاع الإبداعي بأنواعها المختلفة."]],"quiz":[["إيه المقصود بـالعمل الأصلي؟","إنتاج فكري فيه قدر من الإبداع الشخصي"],["إيه المقصود بـالحقوق الأدبية؟","حق المؤلف في نسبة العمل إليه واحترام سلامته"],["إيه المقصود بـالحقوق المالية؟","حق استغلال العمل اقتصاديًا"],["إيه المقصود بـالاستخدام العادل؟","استخدام محدود لأغراض كالنقد أو التعليم"],["إيه المقصود بـالاقتباس؟","نقل جزء محدود من عمل مع نسبة المصدر"],["إيه المقصود بـالتسجيل؟","إيداع العمل لدى جهة مختصة كدليل إثبات"],["إيه المقصود بـانتهاء الحماية؟","دخول العمل الملك العام بعد مدة قانونية"],["إيه المقصود بـالمحتوى المفتوح؟","أعمال مرخصة بشروط تسمح بإعادة الاستخدام"],["لو تغيرت أرقام مثال حقوق النشر توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioArbitration = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"arbitration","name":"التحكيم توعية","trigger":"تحكيم","emoji":"⚖️","intro":"أنا مساعد التحكيم توعية ⚖️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو رسوم تحكيم افتراضية 30000 جنيه واتفق الطرفان على تقاسمها بالتساوي، فنصيب كل طرف = 30000 ÷ 2 = 15000 جنيه.","concepts":[["اتفاق التحكيم","اتفاق التحكيم","اتفاق على حل النزاع أمام محكمين بدل المحكمة؛ وقد يرد كبند في العقد أو اتفاق مستقل."],["هيئة التحكيم","هيئة التحكيم","محكم فرد أو أكثر يفصل في النزاع؛ ويختارون باتفاق الطرفين أو وفق قواعد مؤسسة."],["التحكيم المؤسسي","التحكيم المؤسسي","إدارة النزاع عبر مركز تحكيم متخصص؛ بقواعد وإجراءات ورسوم معلنة غالبًا."],["حكم التحكيم","حكم التحكيم","قرار الهيئة الفاصل في النزاع؛ ويكون ملزمًا وقابلًا للتنفيذ بشروط قانونية."],["السرية","السرية","عدم نشر تفاصيل النزاع والجلسات غالبًا؛ وهي ميزة شائعة مقارنة بالمحاكم العلنية."],["مكان التحكيم","مكان التحكيم","المقر القانوني للإجراءات؛ ويؤثر في القانون الإجرائي ورقابة محاكم ذلك المكان."],["لغة التحكيم","لغة التحكيم","اللغة المعتمدة للمذكرات والجلسات؛ وتحدد بالاتفاق أو بقرار الهيئة."],["بطلان الحكم","بطلان الحكم","إلغاء حكم التحكيم لأسباب محددة؛ كعيب في الاتفاق أو الإجراءات أو تجاوز الاختصاص."]],"quiz":[["إيه المقصود بـاتفاق التحكيم؟","اتفاق على حل النزاع أمام محكمين بدل المحكمة"],["إيه المقصود بـهيئة التحكيم؟","محكم فرد أو أكثر يفصل في النزاع"],["إيه المقصود بـالتحكيم المؤسسي؟","إدارة النزاع عبر مركز تحكيم متخصص"],["إيه المقصود بـحكم التحكيم؟","قرار الهيئة الفاصل في النزاع"],["إيه المقصود بـالسرية؟","عدم نشر تفاصيل النزاع والجلسات غالبًا"],["إيه المقصود بـمكان التحكيم؟","المقر القانوني للإجراءات"],["إيه المقصود بـلغة التحكيم؟","اللغة المعتمدة للمذكرات والجلسات"],["إيه المقصود بـبطلان الحكم؟","إلغاء حكم التحكيم لأسباب محددة"],["لو تغيرت أرقام مثال التحكيم توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioMediation = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mediation","name":"الوساطة توعية","trigger":"وساطة","emoji":"🤝","intro":"أنا مساعد الوساطة توعية 🤝 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو تكلفة وساطة افتراضية 8000 جنيه على جلستين متساويتين، فتكلفة الجلسة = 8000 ÷ 2 = 4000 جنيه.","concepts":[["الوسيط","الوسيط","طرف محايد يساعد على الحوار والتقريب؛ ولا يفرض حكمًا ملزمًا على الطرفين."],["الطوعية","الطوعية","دخول الوساطة والاستمرار فيها برضا الأطراف غالبًا؛ مع إمكان الانسحاب بحسب القواعد."],["السرية","السرية","حفظ ما يقال في الجلسات وعدم استخدامه ضد طرف لاحقًا؛ بحدود القانون والاتفاق."],["المصالح لا المواقف","المصالح لا المواقف","البحث عن احتياجات كل طرف الحقيقية؛ بدل التمسك بمطالب جامدة قد تعطل الحل."],["الجلسة المشتركة","الجلسة المشتركة","اجتماع الوسيط بالطرفين معًا؛ لعرض القضايا وقواعد الحوار والاستماع المتبادل."],["الاجتماع المنفرد","الاجتماع المنفرد","لقاء الوسيط بكل طرف على حدة؛ لفهم المخاوف واختبار خيارات التسوية بسرية."],["اتفاق التسوية","اتفاق التسوية","وثيقة الحل الذي يرضى به الطرفان؛ وقد يكتسب قوة تنفيذية بإجراءات محلية."],["الوساطة والمحكمة","الوساطة والمحكمة","الوساطة تسعى لاتفاق رضائي؛ بينما المحكمة تصدر حكمًا ملزمًا بعد نظر النزاع."]],"quiz":[["إيه المقصود بـالوسيط؟","طرف محايد يساعد على الحوار والتقريب"],["إيه المقصود بـالطوعية؟","دخول الوساطة والاستمرار فيها برضا الأطراف غالبًا"],["إيه المقصود بـالسرية؟","حفظ ما يقال في الجلسات وعدم استخدامه ضد طرف لاحقًا"],["إيه المقصود بـالمصالح لا المواقف؟","البحث عن احتياجات كل طرف الحقيقية"],["إيه المقصود بـالجلسة المشتركة؟","اجتماع الوسيط بالطرفين معًا"],["إيه المقصود بـالاجتماع المنفرد؟","لقاء الوسيط بكل طرف على حدة"],["إيه المقصود بـاتفاق التسوية؟","وثيقة الحل الذي يرضى به الطرفان"],["إيه المقصود بـالوساطة والمحكمة؟","الوساطة تسعى لاتفاق رضائي"],["لو تغيرت أرقام مثال الوساطة توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCourts = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"courts","name":"المحاكم توعية","trigger":"محاكم","emoji":"🏛️","intro":"أنا مساعد المحاكم توعية 🏛️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو رسوم افتراضية 1200 جنيه وعدد نسخ مطلوبة 3 نسخ بسعر 100 جنيه، فالإجمالي = 1200 + 300 = 1500 جنيه.","concepts":[["الاختصاص","الاختصاص","صلاحية محكمة معينة بنظر نوع النزاع ومكانه؛ بحسب القيمة والموضوع والموطن."],["صحيفة الدعوى","صحيفة الدعوى","مستند بدء المطالبة أمام المحكمة؛ يبين الأطراف والوقائع والطلبات والأدلة."],["الجلسة","الجلسة","اجتماع المحكمة لسماع الأطراف وفحص المستندات؛ وقد تؤجل لاستكمال إجراءات."],["الحكم","الحكم","قرار المحكمة الفاصل في النزاع؛ ويبين الأسباب والمنطوق القابل للتنفيذ أو الطعن."],["الاستئناف","الاستئناف","طلب إعادة نظر الحكم أمام محكمة أعلى؛ خلال مهلة وشروط يحددها القانون."],["النقض أو التمييز","النقض أو التمييز","طعن لمراجعة تطبيق القانون لا وقائع النزاع غالبًا؛ أمام أعلى محكمة مختصة."],["التنفيذ","التنفيذ","إلزام المحكوم عليه بتنفيذ الحكم؛ عبر جهات وإجراءات رسمية كالحجز عند الامتناع."],["المساعدة القضائية","المساعدة القضائية","دعم قانوني أو إعفاء من رسوم لغير القادرين؛ بشروط تختلف بحسب البلد."]],"quiz":[["إيه المقصود بـالاختصاص؟","صلاحية محكمة معينة بنظر نوع النزاع ومكانه"],["إيه المقصود بـصحيفة الدعوى؟","مستند بدء المطالبة أمام المحكمة"],["إيه المقصود بـالجلسة؟","اجتماع المحكمة لسماع الأطراف وفحص المستندات"],["إيه المقصود بـالحكم؟","قرار المحكمة الفاصل في النزاع"],["إيه المقصود بـالاستئناف؟","طلب إعادة نظر الحكم أمام محكمة أعلى"],["إيه المقصود بـالنقض أو التمييز؟","طعن لمراجعة تطبيق القانون لا وقائع النزاع غالبًا"],["إيه المقصود بـالتنفيذ؟","إلزام المحكوم عليه بتنفيذ الحكم"],["إيه المقصود بـالمساعدة القضائية؟","دعم قانوني أو إعفاء من رسوم لغير القادرين"],["لو تغيرت أرقام مثال المحاكم توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioFinancialmgmt = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"financialmgmt","name":"الإدارة المالية توعية","trigger":"إدارة مالية","emoji":"💰","intro":"أنا مساعد الإدارة المالية توعية 💰 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو إيرادات شهر 200000 جنيه ومصروفات 150000 جنيه، فالفائض التشغيلي قبل بنود أخرى = 200000 - 150000 = 50000 جنيه.","concepts":[["التدفق النقدي","التدفق النقدي","حركة النقد الداخل والخارج خلال فترة؛ وهو مختلف عن الربح المحاسبي المسجل."],["رأس المال العامل","رأس المال العامل","الموارد اللازمة للتشغيل اليومي؛ ويحسب غالبًا بالأصول المتداولة ناقص الالتزامات المتداولة."],["السيولة","السيولة","قدرة المنشأة على سداد التزاماتها القريبة؛ دون بيع أصولها بخسارة كبيرة."],["الموازنة","الموازنة","خطة مالية لفترة قادمة للإيرادات والمصروفات؛ تقارن بالفعلي لاكتشاف الانحرافات."],["هامش الربح","هامش الربح","نسبة الربح إلى الإيرادات؛ ويوضح ما يتبقى من كل وحدة مبيعات بعد التكاليف."],["هيكل التمويل","هيكل التمويل","مزيج الديون وحقوق الملكية لتمويل النشاط؛ ويؤثر في المخاطر وتكلفة التمويل."],["نقطة التعادل","نقطة التعادل","مستوى المبيعات الذي تتساوى عنده الإيرادات والتكاليف؛ فلا ربح ولا خسارة عنده."],["الرقابة المالية","الرقابة المالية","متابعة الإنفاق والتحصيل والانحرافات؛ باتخاذ إجراءات تصحيحية موثقة وفي وقتها."]],"quiz":[["إيه المقصود بـالتدفق النقدي؟","حركة النقد الداخل والخارج خلال فترة"],["إيه المقصود بـرأس المال العامل؟","الموارد اللازمة للتشغيل اليومي"],["إيه المقصود بـالسيولة؟","قدرة المنشأة على سداد التزاماتها القريبة"],["إيه المقصود بـالموازنة؟","خطة مالية لفترة قادمة للإيرادات والمصروفات"],["إيه المقصود بـهامش الربح؟","نسبة الربح إلى الإيرادات"],["إيه المقصود بـهيكل التمويل؟","مزيج الديون وحقوق الملكية لتمويل النشاط"],["إيه المقصود بـنقطة التعادل؟","مستوى المبيعات الذي تتساوى عنده الإيرادات والتكاليف"],["إيه المقصود بـالرقابة المالية؟","متابعة الإنفاق والتحصيل والانحرافات"],["لو تغيرت أرقام مثال الإدارة المالية توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioPersonalbudget = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"personalbudget","name":"الميزانية الشخصية توعية","trigger":"ميزانية شخصية","emoji":"🧮","intro":"أنا مساعد الميزانية الشخصية توعية 🧮 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو دخلك الشهري 12000 جنيه وخصصت 50% للاحتياجات، فالمبلغ = 12000 × 0.50 = 6000 جنيه، ويتبقى 6000 جنيه لباقي البنود.","concepts":[["الدخل الصافي","الدخل الصافي","ما يصلك فعليًا بعد الخصومات الإلزامية؛ وهو الأساس الواقعي لبناء الميزانية."],["المصروفات الثابتة","المصروفات الثابتة","بنود شبه ثابتة كل شهر؛ كالإيجار والاشتراكات وأقساط الالتزامات القائمة."],["المصروفات المتغيرة","المصروفات المتغيرة","بنود تتغير بحسب الاستخدام؛ كالطعام والمواصلات والترفيه والملابس."],["قاعدة 50/30/20","قاعدة 50/30/20","تقسيم إرشادي للدخل بين احتياجات ورغبات وادخار وسداد ديون؛ وليس قاعدة ملزمة للجميع."],["تتبع الإنفاق","تتبع الإنفاق","تسجيل المصروفات وتصنيفها دوريًا؛ لاكتشاف التسربات الصغيرة المتكررة."],["صندوق الطوارئ","صندوق الطوارئ","مبلغ محفوظ لظروف مفاجئة؛ يبنى تدريجيًا بحسب الدخل والالتزامات والمخاطر."],["مراجعة الميزانية","مراجعة الميزانية","مقارنة المخطط بالفعلي نهاية الفترة؛ وتعديل البنود بدل لوم النفس أو ترك الخطة."],["الأهداف المالية","الأهداف المالية","غايات محددة بمبلغ وموعد؛ كشراء جهاز أو سداد التزام أو تكوين احتياطي."]],"quiz":[["إيه المقصود بـالدخل الصافي؟","ما يصلك فعليًا بعد الخصومات الإلزامية"],["إيه المقصود بـالمصروفات الثابتة؟","بنود شبه ثابتة كل شهر"],["إيه المقصود بـالمصروفات المتغيرة؟","بنود تتغير بحسب الاستخدام"],["إيه المقصود بـقاعدة 50/30/20؟","تقسيم إرشادي للدخل بين احتياجات ورغبات وادخار وسداد ديون"],["إيه المقصود بـتتبع الإنفاق؟","تسجيل المصروفات وتصنيفها دوريًا"],["إيه المقصود بـصندوق الطوارئ؟","مبلغ محفوظ لظروف مفاجئة"],["إيه المقصود بـمراجعة الميزانية؟","مقارنة المخطط بالفعلي نهاية الفترة"],["إيه المقصود بـالأهداف المالية؟","غايات محددة بمبلغ وموعد"],["لو تغيرت أرقام مثال الميزانية الشخصية توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioSaving = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"saving","name":"الادخار توعية","trigger":"ادخار","emoji":"🐖","intro":"أنا مساعد الادخار توعية 🐖 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو ادخرت 1000 جنيه شهريًا لمدة 12 شهرًا، فالمجموع = 1000 × 12 = 12000 جنيه قبل أي عائد أو رسوم.","concepts":[["الهدف الادخاري","الهدف الادخاري","مبلغ محدد لغرض وموعد واضحين؛ يجعل الادخار قابلًا للقياس والمتابعة."],["الدفع لنفسك أولًا","الدفع لنفسك أولًا","تحويل مبلغ الادخار عند قبض الدخل؛ قبل الإنفاق الاختياري المتاح."],["الأتمتة","الأتمتة","تحويل دوري تلقائي لحساب الادخار؛ يقلل النسيان والاعتماد على قوة الإرادة."],["حساب منفصل","حساب منفصل","فصل مدخرات الهدف عن مصروفات اليوم؛ لتقليل السحب العشوائي منها."],["السيولة والأمان","السيولة والأمان","سهولة الوصول للمال وحماية أصله؛ وهما مهمان خاصة لصندوق الطوارئ القريب."],["التضخم","التضخم","ارتفاع عام في الأسعار يقلل القوة الشرائية؛ ولذلك قد يفقد النقد الخامل قيمته مع الوقت."],["العائد","العائد","ما يضاف إلى المدخرات من أرباح أو فوائد؛ ويختلف بحسب الأداة والمخاطر والشروط."],["الادخار التدريجي","الادخار التدريجي","البدء بمبلغ صغير وزيادته مع الدخل؛ فالاستمرارية أهم من انتظار مبلغ كبير."]],"quiz":[["إيه المقصود بـالهدف الادخاري؟","مبلغ محدد لغرض وموعد واضحين"],["إيه المقصود بـالدفع لنفسك أولًا؟","تحويل مبلغ الادخار عند قبض الدخل"],["إيه المقصود بـالأتمتة؟","تحويل دوري تلقائي لحساب الادخار"],["إيه المقصود بـحساب منفصل؟","فصل مدخرات الهدف عن مصروفات اليوم"],["إيه المقصود بـالسيولة والأمان؟","سهولة الوصول للمال وحماية أصله"],["إيه المقصود بـالتضخم؟","ارتفاع عام في الأسعار يقلل القوة الشرائية"],["إيه المقصود بـالعائد؟","ما يضاف إلى المدخرات من أرباح أو فوائد"],["إيه المقصود بـالادخار التدريجي؟","البدء بمبلغ صغير وزيادته مع الدخل"],["لو تغيرت أرقام مثال الادخار توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioLoans = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"loans","name":"القروض توعية","trigger":"قروض","emoji":"🏦","intro":"أنا مساعد القروض توعية 🏦 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو قرض افتراضي 60000 جنيه يسدد على 12 قسطًا متساويًا من أصل المبلغ فقط، فالقسط = 60000 ÷ 12 = 5000 جنيه قبل الفوائد والرسوم.","concepts":[["أصل القرض","أصل القرض","المبلغ المقترض قبل الفوائد والرسوم؛ وهو ما يجب رده إضافة لتكلفة الاقتراض."],["سعر الفائدة","سعر الفائدة","نسبة تكلفة الاقتراض سنويًا غالبًا؛ وقد تكون ثابتة أو متغيرة بحسب العقد."],["القسط","القسط","دفعة دورية تشمل جزءًا من الأصل والفائدة؛ بحسب جدول السداد المتفق عليه."],["مدة القرض","مدة القرض","فترة السداد من الصرف حتى آخر قسط؛ والمدة الأطول تخفض القسط وترفع إجمالي التكلفة غالبًا."],["الضمان","الضمان","أصل أو كفالة تؤمن سداد القرض؛ وقد يطالب بها المقرض عند التعثر وفق القانون."],["الجدارة الائتمانية","الجدارة الائتمانية","تقييم قدرة المقترض والتزامه بالسداد؛ بناء على الدخل والديون والسجل السابق."],["التعثر","التعثر","عدم سداد الأقساط في مواعيدها؛ وقد يترتب غرامات وتأثر السجل وإجراءات قانونية."],["التكلفة الإجمالية","التكلفة الإجمالية","مجموع الأقساط والرسوم والتأمين إن وجد؛ وهي أهم من النظر إلى القسط وحده."]],"quiz":[["إيه المقصود بـأصل القرض؟","المبلغ المقترض قبل الفوائد والرسوم"],["إيه المقصود بـسعر الفائدة؟","نسبة تكلفة الاقتراض سنويًا غالبًا"],["إيه المقصود بـالقسط؟","دفعة دورية تشمل جزءًا من الأصل والفائدة"],["إيه المقصود بـمدة القرض؟","فترة السداد من الصرف حتى آخر قسط"],["إيه المقصود بـالضمان؟","أصل أو كفالة تؤمن سداد القرض"],["إيه المقصود بـالجدارة الائتمانية؟","تقييم قدرة المقترض والتزامه بالسداد"],["إيه المقصود بـالتعثر؟","عدم سداد الأقساط في مواعيدها"],["إيه المقصود بـالتكلفة الإجمالية؟","مجموع الأقساط والرسوم والتأمين إن وجد"],["لو تغيرت أرقام مثال القروض توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCreditcards = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"creditcards","name":"بطاقات الائتمان توعية","trigger":"بطاقات ائتمان","emoji":"💳","intro":"أنا مساعد بطاقات الائتمان توعية 💳 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو حد البطاقة 20000 جنيه وأنفقت 5000 جنيه، فالمستخدم = 5000 ÷ 20000 × 100 = 25% من الحد.","concepts":[["الحد الائتماني","الحد الائتماني","أقصى مبلغ تسمح الجهة المصدرة بإنفاقه بالبطاقة؛ بحسب تقييمها للعميل وشروطها."],["فترة السماح","فترة السماح","مدة قد لا تحسب فيها فائدة على المشتريات؛ إذا سدد كامل الرصيد المستحق في موعده."],["الحد الأدنى للسداد","الحد الأدنى للسداد","أقل مبلغ مطلوب لتجنب التأخير؛ لكنه يترك باقي الرصيد خاضعًا للفائدة غالبًا."],["كشف الحساب","كشف الحساب","بيان العمليات والرصيد وتاريخ الاستحقاق؛ ومراجعته تساعد على كشف الأخطاء والاحتيال."],["رسوم البطاقة","رسوم البطاقة","مبالغ إصدار أو تجديد أو سحب نقدي أو تأخير؛ وتختلف بحسب البنك ونوع البطاقة."],["السحب النقدي","السحب النقدي","أخذ نقد من حد البطاقة؛ وغالبًا تكون تكلفته أعلى من المشتريات العادية."],["نسبة الاستخدام","نسبة الاستخدام","الرصيد مقسومًا على الحد الائتماني؛ وارتفاعها المستمر قد يضعف التقييم الائتماني."],["الاحتيال","الاحتيال","استخدام البطاقة دون إذن صاحبها؛ ويتطلب إبلاغ المصدر فورًا وحفظ بيانات البطاقة سرية."]],"quiz":[["إيه المقصود بـالحد الائتماني؟","أقصى مبلغ تسمح الجهة المصدرة بإنفاقه بالبطاقة"],["إيه المقصود بـفترة السماح؟","مدة قد لا تحسب فيها فائدة على المشتريات"],["إيه المقصود بـالحد الأدنى للسداد؟","أقل مبلغ مطلوب لتجنب التأخير"],["إيه المقصود بـكشف الحساب؟","بيان العمليات والرصيد وتاريخ الاستحقاق"],["إيه المقصود بـرسوم البطاقة؟","مبالغ إصدار أو تجديد أو سحب نقدي أو تأخير"],["إيه المقصود بـالسحب النقدي؟","أخذ نقد من حد البطاقة"],["إيه المقصود بـنسبة الاستخدام؟","الرصيد مقسومًا على الحد الائتماني"],["إيه المقصود بـالاحتيال؟","استخدام البطاقة دون إذن صاحبها"],["لو تغيرت أرقام مثال بطاقات الائتمان توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioMortgage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mortgage","name":"الرهن العقاري توعية","trigger":"رهن عقاري","emoji":"🏠","intro":"أنا مساعد الرهن العقاري توعية 🏠 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو ثمن عقار 2000000 جنيه ودفعة أولى 20%، فالدفعة = 400000 جنيه، والمبلغ الممول حسابيًا = 1600000 جنيه قبل التكاليف.","concepts":[["الدفعة الأولى","الدفعة الأولى","جزء من ثمن العقار يدفعه المشتري مقدمًا؛ والباقي قد يمول بقرض مضمون بالعقار."],["الضمان العقاري","الضمان العقاري","حق للممول على العقار عند التعثر؛ وينظم القانون إجراءات التنفيذ والبيع."],["نسبة التمويل للقيمة","نسبة التمويل للقيمة","مبلغ القرض مقسومًا على قيمة العقار؛ وكلما ارتفعت زادت المخاطر والتكلفة غالبًا."],["تقييم العقار","تقييم العقار","تقدير خبير معتمد لقيمة العقار السوقية؛ ليعتمد عليه الممول في قرار التمويل."],["الفائدة الثابتة والمتغيرة","الفائدة الثابتة والمتغيرة","ثبات سعر الفائدة أو تغيره بمؤشر مرجعي؛ ويؤثر ذلك في قيمة القسط مستقبلًا."],["مدة التمويل","مدة التمويل","سنوات سداد القرض العقاري؛ والمدة الأطول تخفض القسط وترفع إجمالي الفوائد غالبًا."],["التأمين على العقار","التأمين على العقار","تغطية مخاطر كالحريق والتلف؛ وقد يشترطه الممول لحماية الضمان والمقترض."],["السداد المبكر","السداد المبكر","دفع جزء أو كل القرض قبل موعده؛ وقد توجد رسوم أو شروط يجب قراءتها في العقد."]],"quiz":[["إيه المقصود بـالدفعة الأولى؟","جزء من ثمن العقار يدفعه المشتري مقدمًا"],["إيه المقصود بـالضمان العقاري؟","حق للممول على العقار عند التعثر"],["إيه المقصود بـنسبة التمويل للقيمة؟","مبلغ القرض مقسومًا على قيمة العقار"],["إيه المقصود بـتقييم العقار؟","تقدير خبير معتمد لقيمة العقار السوقية"],["إيه المقصود بـالفائدة الثابتة والمتغيرة؟","ثبات سعر الفائدة أو تغيره بمؤشر مرجعي"],["إيه المقصود بـمدة التمويل؟","سنوات سداد القرض العقاري"],["إيه المقصود بـالتأمين على العقار؟","تغطية مخاطر كالحريق والتلف"],["إيه المقصود بـالسداد المبكر؟","دفع جزء أو كل القرض قبل موعده"],["لو تغيرت أرقام مثال الرهن العقاري توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioBonds = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bonds","name":"السندات توعية","trigger":"سندات","emoji":"📜","intro":"أنا مساعد السندات توعية 📜 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو سند قيمته الاسمية 10000 جنيه وكوبون افتراضي 8% سنويًا، فالدفعة السنوية = 10000 × 0.08 = 800 جنيه قبل الضرائب والرسوم.","concepts":[["القيمة الاسمية","القيمة الاسمية","المبلغ المكتوب على السند ويرد عند الاستحقاق غالبًا؛ إذا التزم المصدر بالسداد."],["الكوبون","الكوبون","دفعة فائدة دورية لحامل السند؛ تحسب بنسبة من القيمة الاسمية وبمواعيد محددة."],["تاريخ الاستحقاق","تاريخ الاستحقاق","موعد رد أصل السند وانتهاء مدته؛ وقد توجد خيارات استدعاء مبكر بشروط."],["مخاطر الائتمان","مخاطر الائتمان","احتمال عجز المصدر عن دفع الفوائد أو الأصل؛ وتقيمه وكالات تصنيف متخصصة."],["سعر السوق","سعر السوق","قيمة تداول السند قبل استحقاقه؛ ويتحرك عكس اتجاه أسعار الفائدة غالبًا."],["العائد حتى الاستحقاق","العائد حتى الاستحقاق","معدل يجمع الكوبونات وفرق سعر الشراء عن القيمة الاسمية؛ بافتراض الاحتفاظ والسداد الكامل."],["السند الحكومي","السند الحكومي","دين تصدره دولة لتمويل إنفاقها؛ ومخاطره تختلف بحسب وضع الدولة وعملتها."],["سند الشركات","سند الشركات","دين تصدره شركة لتمويل نشاطها؛ ويتوقف أمانه على قوة الشركة وتدفقاتها النقدية."]],"quiz":[["إيه المقصود بـالقيمة الاسمية؟","المبلغ المكتوب على السند ويرد عند الاستحقاق غالبًا"],["إيه المقصود بـالكوبون؟","دفعة فائدة دورية لحامل السند"],["إيه المقصود بـتاريخ الاستحقاق؟","موعد رد أصل السند وانتهاء مدته"],["إيه المقصود بـمخاطر الائتمان؟","احتمال عجز المصدر عن دفع الفوائد أو الأصل"],["إيه المقصود بـسعر السوق؟","قيمة تداول السند قبل استحقاقه"],["إيه المقصود بـالعائد حتى الاستحقاق؟","معدل يجمع الكوبونات وفرق سعر الشراء عن القيمة الاسمية"],["إيه المقصود بـالسند الحكومي؟","دين تصدره دولة لتمويل إنفاقها"],["إيه المقصود بـسند الشركات؟","دين تصدره شركة لتمويل نشاطها"],["لو تغيرت أرقام مثال السندات توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioInvestmentfunds = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"investmentfunds","name":"صناديق الاستثمار توعية","trigger":"صناديق استثمار","emoji":"🧺","intro":"أنا مساعد صناديق الاستثمار توعية 🧺 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو اشتريت 100 وحدة بسعر 15 جنيهًا للوحدة، فالقيمة = 100 × 15 = 1500 جنيه قبل رسوم الشراء أو الاسترداد.","concepts":[["الوحدة الاستثمارية","الوحدة الاستثمارية","حصة صغيرة في أصول الصندوق المجمعة؛ وتتغير قيمتها بحسب أداء تلك الأصول."],["مدير الصندوق","مدير الصندوق","جهة مهنية تدير الأصول وفق سياسة معلنة؛ مقابل رسوم إدارة موضحة في النشرة."],["التنويع","التنويع","توزيع الأموال على أصول متعددة؛ لتقليل أثر تعثر أصل واحد على المحفظة كلها."],["نشرة الاكتتاب","نشرة الاكتتاب","وثيقة أهداف الصندوق ومخاطره ورسومه وسياسته؛ وقراءتها أساسية قبل أي قرار."],["صافي قيمة الأصول","صافي قيمة الأصول","قيمة أصول الصندوق بعد التزاماته مقسومة على عدد الوحدات؛ لتحديد سعر الوحدة."],["رسوم الإدارة","رسوم الإدارة","مقابل إدارة الصندوق يحسب غالبًا بنسبة سنوية؛ ويخصم من أصول الصندوق."],["الاسترداد","الاسترداد","بيع الوحدات وإعادة قيمتها للمستثمر؛ بمواعيد ورسوم تحددها وثائق الصندوق."],["مخاطر السوق","مخاطر السوق","تقلب قيمة الأصول صعودًا وهبوطًا؛ فلا توجد عوائد مضمونة في صناديق الأسهم مثلًا."]],"quiz":[["إيه المقصود بـالوحدة الاستثمارية؟","حصة صغيرة في أصول الصندوق المجمعة"],["إيه المقصود بـمدير الصندوق؟","جهة مهنية تدير الأصول وفق سياسة معلنة"],["إيه المقصود بـالتنويع؟","توزيع الأموال على أصول متعددة"],["إيه المقصود بـنشرة الاكتتاب؟","وثيقة أهداف الصندوق ومخاطره ورسومه وسياسته"],["إيه المقصود بـصافي قيمة الأصول؟","قيمة أصول الصندوق بعد التزاماته مقسومة على عدد الوحدات"],["إيه المقصود بـرسوم الإدارة؟","مقابل إدارة الصندوق يحسب غالبًا بنسبة سنوية"],["إيه المقصود بـالاسترداد؟","بيع الوحدات وإعادة قيمتها للمستثمر"],["إيه المقصود بـمخاطر السوق؟","تقلب قيمة الأصول صعودًا وهبوطًا"],["لو تغيرت أرقام مثال صناديق الاستثمار توعية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioEntrepreneurship = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"entrepreneurship","name":"ريادة الأعمال","trigger":"ريادة أعمال","emoji":"🚀","intro":"أنا مساعد ريادة الأعمال 🚀 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو تكلفة بدء مشروع 80000 جنيه ومتوقع صافي تدفق شهري 8000 جنيه، ففترة استرداد بسيطة = 80000 ÷ 8000 = 10 أشهر قبل المخاطر والتغيرات.","concepts":[["المشكلة والحل","المشكلة والحل","بدء المشروع من حاجة حقيقية لدى فئة محددة؛ لا من منتج بلا مستخدم واضح."],["العميل المستهدف","العميل المستهدف","الشريحة الأقرب للاستفادة والدفع؛ وتوصف بخصائصها وسلوكها واحتياجاتها."],["النموذج الأولي","النموذج الأولي","نسخة مبسطة لاختبار الفكرة بسرعة؛ قبل إنفاق كبير على المنتج الكامل."],["التحقق من السوق","التحقق من السوق","اختبار الطلب بمقابلات ومبيعات تجريبية؛ بدل الاكتفاء بآراء الأصدقاء والمجاملات."],["نموذج العمل","نموذج العمل","طريقة خلق القيمة وتوصيلها وتحقيق الإيراد؛ وتشمل القنوات والتكاليف والشركاء."],["التمويل الأولي","التمويل الأولي","موارد بدء المشروع من مدخرات أو شركاء أو جهات؛ مقابل التزامات أو حصص بحسب الاتفاق."],["المخاطر المحسوبة","المخاطر المحسوبة","تجربة خطوات صغيرة قابلة للقياس والتراجع؛ لا مغامرة بكل الموارد دفعة واحدة."],["التوسع","التوسع","زيادة العملاء أو الأسواق بعد إثبات النموذج؛ مع الحفاظ على الجودة والتدفق النقدي."]],"quiz":[["إيه المقصود بـالمشكلة والحل؟","بدء المشروع من حاجة حقيقية لدى فئة محددة"],["إيه المقصود بـالعميل المستهدف؟","الشريحة الأقرب للاستفادة والدفع"],["إيه المقصود بـالنموذج الأولي؟","نسخة مبسطة لاختبار الفكرة بسرعة"],["إيه المقصود بـالتحقق من السوق؟","اختبار الطلب بمقابلات ومبيعات تجريبية"],["إيه المقصود بـنموذج العمل؟","طريقة خلق القيمة وتوصيلها وتحقيق الإيراد"],["إيه المقصود بـالتمويل الأولي؟","موارد بدء المشروع من مدخرات أو شركاء أو جهات"],["إيه المقصود بـالمخاطر المحسوبة؟","تجربة خطوات صغيرة قابلة للقياس والتراجع"],["إيه المقصود بـالتوسع؟","زيادة العملاء أو الأسواق بعد إثبات النموذج"],["لو تغيرت أرقام مثال ريادة الأعمال، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioBusinessplan = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"businessplan","name":"خطة العمل","trigger":"خطة عمل","emoji":"🗺️","intro":"أنا مساعد خطة العمل 🗺️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو مبيعات متوقعة 1000 وحدة بسعر 200 جنيه، فالإيراد المتوقع = 1000 × 200 = 200000 جنيه قبل التكاليف.","concepts":[["الملخص التنفيذي","الملخص التنفيذي","عرض موجز للفكرة والسوق والاحتياج المالي؛ يقرأ أولًا ويلخص الخطة كلها."],["وصف المشروع","وصف المشروع","طبيعة النشاط والمنتج أو الخدمة والميزة المقدمة؛ والشكل القانوني إن تقرر."],["تحليل السوق","تحليل السوق","حجم الطلب والعملاء والمنافسين واتجاهات النمو؛ بمصادر وافتراضات موثقة."],["خطة التسويق","خطة التسويق","كيفية الوصول للعملاء وإقناعهم؛ عبر القنوات والرسائل والعروض والميزانية."],["الخطة التشغيلية","الخطة التشغيلية","خطوات الإنتاج أو تقديم الخدمة يوميًا؛ والموردين والمعدات والموظفين والجودة."],["الخطة المالية","الخطة المالية","توقعات الإيرادات والتكاليف والتدفق النقدي؛ لفترات واقعية وسيناريوهات مختلفة."],["الافتراضات","الافتراضات","الأرقام والشروط التي بنيت عليها التوقعات؛ ويجب إعلانها واختبار حساسيتها."],["مؤشرات المتابعة","مؤشرات المتابعة","أرقام تقاس دوريًا للحكم على التقدم؛ كالمبيعات والاحتفاظ بالعملاء وهامش الربح."]],"quiz":[["إيه المقصود بـالملخص التنفيذي؟","عرض موجز للفكرة والسوق والاحتياج المالي"],["إيه المقصود بـوصف المشروع؟","طبيعة النشاط والمنتج أو الخدمة والميزة المقدمة"],["إيه المقصود بـتحليل السوق؟","حجم الطلب والعملاء والمنافسين واتجاهات النمو"],["إيه المقصود بـخطة التسويق؟","كيفية الوصول للعملاء وإقناعهم"],["إيه المقصود بـالخطة التشغيلية؟","خطوات الإنتاج أو تقديم الخدمة يوميًا"],["إيه المقصود بـالخطة المالية؟","توقعات الإيرادات والتكاليف والتدفق النقدي"],["إيه المقصود بـالافتراضات؟","الأرقام والشروط التي بنيت عليها التوقعات"],["إيه المقصود بـمؤشرات المتابعة؟","أرقام تقاس دوريًا للحكم على التقدم"],["لو تغيرت أرقام مثال خطة العمل، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioFeasibility = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"feasibility","name":"دراسة الجدوى","trigger":"دراسة جدوى","emoji":"🔍","intro":"أنا مساعد دراسة الجدوى 🔍 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو استثمار أولي 300000 جنيه وصافي تدفق سنوي متوقع 75000 جنيه، فالاسترداد البسيط = 300000 ÷ 75000 = 4 سنوات قبل الخصم والمخاطر.","concepts":[["الجدوى السوقية","الجدوى السوقية","وجود طلب كاف وسعر مناسب وحصة ممكنة؛ في مواجهة المنافسين والبدائل."],["الجدوى الفنية","الجدوى الفنية","توافر التقنية والمعدات والخبرة والموقع؛ وقدرة التشغيل بالطاقة المطلوبة."],["الجدوى المالية","الجدوى المالية","مقارنة التكاليف بالعوائد والتدفقات؛ بمؤشرات كفترة الاسترداد وصافي القيمة الحالية."],["الجدوى القانونية","الجدوى القانونية","توافق المشروع مع التراخيص والقوانين والضرائب؛ وعدم وجود مانع تنظيمي جوهري."],["التكاليف الاستثمارية","التكاليف الاستثمارية","نفقات التأسيس والمعدات والتجهيز قبل التشغيل؛ مع احتياطي للطوارئ والتأخير."],["تكاليف التشغيل","تكاليف التشغيل","نفقات دورية كالأجور والخامات والإيجار والطاقة؛ وتقدر بواقعية لا بتفاؤل زائد."],["تحليل الحساسية","تحليل الحساسية","اختبار أثر تغير المبيعات أو الأسعار أو التكاليف؛ لمعرفة نقاط ضعف المشروع."],["السيناريوهات","السيناريوهات","توقعات متفائلة وأساسية ومتشائمة؛ تساعد على قرار لا يعتمد على رقم واحد."]],"quiz":[["إيه المقصود بـالجدوى السوقية؟","وجود طلب كاف وسعر مناسب وحصة ممكنة"],["إيه المقصود بـالجدوى الفنية؟","توافر التقنية والمعدات والخبرة والموقع"],["إيه المقصود بـالجدوى المالية؟","مقارنة التكاليف بالعوائد والتدفقات"],["إيه المقصود بـالجدوى القانونية؟","توافق المشروع مع التراخيص والقوانين والضرائب"],["إيه المقصود بـالتكاليف الاستثمارية؟","نفقات التأسيس والمعدات والتجهيز قبل التشغيل"],["إيه المقصود بـتكاليف التشغيل؟","نفقات دورية كالأجور والخامات والإيجار والطاقة"],["إيه المقصود بـتحليل الحساسية؟","اختبار أثر تغير المبيعات أو الأسعار أو التكاليف"],["إيه المقصود بـالسيناريوهات؟","توقعات متفائلة وأساسية ومتشائمة"],["لو تغيرت أرقام مثال دراسة الجدوى، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioRiskmgmt = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"riskmgmt","name":"إدارة المخاطر","trigger":"إدارة مخاطر","emoji":"🛡️","intro":"أنا مساعد إدارة المخاطر 🛡️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو احتمال خطر 20% وأثره المالي 50000 جنيه، فالقيمة المتوقعة للخطر = 0.20 × 50000 = 10000 جنيه لأغراض المقارنة.","concepts":[["تحديد الخطر","تحديد الخطر","رصد أحداث قد تؤثر سلبًا أو إيجابًا في الأهداف؛ من داخل المنشأة وخارجها."],["الاحتمال والأثر","الاحتمال والأثر","تقدير فرصة حدوث الخطر وحجم نتائجه؛ لترتيب الأولويات بموضوعية."],["سجل المخاطر","سجل المخاطر","وثيقة تجمع الخطر ومالكه وخطته ومؤشراته؛ وتحدث دوريًا لا مرة واحدة."],["التجنب","التجنب","إلغاء النشاط المسبب للخطر أو تغييره جذريًا؛ عندما يكون الأثر غير مقبول."],["التخفيف","التخفيف","تقليل الاحتمال أو الأثر بإجراءات وقائية؛ كالصيانة والتدريب والنسخ الاحتياطي."],["النقل","النقل","تحويل جزء من الأثر لطرف آخر؛ كالتأمين أو التعاقد بشروط واضحة."],["القبول","القبول","تحمل الخطر بوعي مع احتياطي وخطة بديلة؛ إذا كانت تكلفة المعالجة أكبر من الأثر."],["خطة الطوارئ","خطة الطوارئ","خطوات جاهزة عند تحقق الخطر؛ تحدد المسؤولين والاتصالات والموارد والبدائل."]],"quiz":[["إيه المقصود بـتحديد الخطر؟","رصد أحداث قد تؤثر سلبًا أو إيجابًا في الأهداف"],["إيه المقصود بـالاحتمال والأثر؟","تقدير فرصة حدوث الخطر وحجم نتائجه"],["إيه المقصود بـسجل المخاطر؟","وثيقة تجمع الخطر ومالكه وخطته ومؤشراته"],["إيه المقصود بـالتجنب؟","إلغاء النشاط المسبب للخطر أو تغييره جذريًا"],["إيه المقصود بـالتخفيف؟","تقليل الاحتمال أو الأثر بإجراءات وقائية"],["إيه المقصود بـالنقل؟","تحويل جزء من الأثر لطرف آخر"],["إيه المقصود بـالقبول؟","تحمل الخطر بوعي مع احتياطي وخطة بديلة"],["إيه المقصود بـخطة الطوارئ؟","خطوات جاهزة عند تحقق الخطر"],["لو تغيرت أرقام مثال إدارة المخاطر، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioQualitymgmt = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"qualitymgmt","name":"إدارة الجودة","trigger":"إدارة جودة","emoji":"✅","intro":"أنا مساعد إدارة الجودة ✅ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو فحصت 500 منتج ووجدت 10 معيبة، فنسبة العيوب = 10 ÷ 500 × 100 = 2%.","concepts":[["المواصفة","المواصفة","متطلبات محددة يجب أن يحققها المنتج أو الخدمة؛ قابلة للقياس والفحص."],["العميل ومتطلباته","العميل ومتطلباته","فهم ما يتوقعه العميل فعلًا؛ فالجودة ليست كمالًا مجردًا بل ملاءمة للاستخدام."],["الفحص","الفحص","مقارنة المنتج بالمواصفة في مراحل محددة؛ لاكتشاف العيب قبل وصوله للعميل."],["عدم المطابقة","عدم المطابقة","انحراف عن المتطلبات المحددة؛ يوثق ويعالج ويمنع تكراره من جذوره."],["السبب الجذري","السبب الجذري","العامل الأساسي وراء المشكلة؛ ومعالجته تمنع عودة العيب لا تخفي أعراضه فقط."],["التحسين المستمر","التحسين المستمر","تطويرات صغيرة متكررة في العمليات؛ بناء على بيانات وشكاوى واقتراحات العاملين."],["مؤشرات الجودة","مؤشرات الجودة","أرقام كالعيوب والمرتجعات وزمن الاستجابة؛ ترصد الاتجاه وتكشف الانحراف مبكرًا."],["التدقيق الداخلي","التدقيق الداخلي","مراجعة منهجية للالتزام بالإجراءات؛ بهدف التحسين لا تصيد أخطاء الأفراد."]],"quiz":[["إيه المقصود بـالمواصفة؟","متطلبات محددة يجب أن يحققها المنتج أو الخدمة"],["إيه المقصود بـالعميل ومتطلباته؟","فهم ما يتوقعه العميل فعلًا"],["إيه المقصود بـالفحص؟","مقارنة المنتج بالمواصفة في مراحل محددة"],["إيه المقصود بـعدم المطابقة؟","انحراف عن المتطلبات المحددة"],["إيه المقصود بـالسبب الجذري؟","العامل الأساسي وراء المشكلة"],["إيه المقصود بـالتحسين المستمر؟","تطويرات صغيرة متكررة في العمليات"],["إيه المقصود بـمؤشرات الجودة؟","أرقام كالعيوب والمرتجعات وزمن الاستجابة"],["إيه المقصود بـالتدقيق الداخلي؟","مراجعة منهجية للالتزام بالإجراءات"],["لو تغيرت أرقام مثال إدارة الجودة، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioProductivity = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"productivity","name":"الإنتاجية","trigger":"إنتاجية","emoji":"⚙️","intro":"أنا مساعد الإنتاجية ⚙️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو أنتج فريق 800 وحدة في 40 ساعة عمل، فالإنتاجية = 800 ÷ 40 = 20 وحدة في الساعة.","concepts":[["المخرجات والمدخلات","المخرجات والمدخلات","نسبة ما ينتج إلى الموارد المستخدمة؛ كالوقت والعمالة والخامات والطاقة."],["الهدر","الهدر","نشاط يستهلك موارد دون قيمة للعميل؛ كالانتظار والنقل الزائد وإعادة العمل."],["الأتمتة","الأتمتة","استخدام تقنية لتنفيذ مهام متكررة؛ بعد تبسيط العملية لا قبل إصلاح فوضاها."],["توزيع المهام","توزيع المهام","إسناد العمل بحسب المهارة والطاقة والأولوية؛ لتقليل الاختناقات والإرهاق."],["الاختناق","الاختناق","مرحلة أبطأ تحد من إنتاج العملية كلها؛ وتحسين غيرها قد لا يرفع الناتج النهائي."],["الجودة أولًا","الجودة أولًا","إنتاج سريع معيب يخلق إعادة عمل وتكلفة؛ فالسرعة الحقيقية تشمل الصواب من أول مرة."],["الراحة والتركيز","الراحة والتركيز","فترات راحة منتظمة تحافظ على الانتباه؛ والإجهاد المستمر يخفض الجودة والسلامة."],["قياس عادل","قياس عادل","مؤشرات واضحة تراعي صعوبة المهام وظروفها؛ لا أرقامًا تدفع للتلاعب أو الإنهاك."]],"quiz":[["إيه المقصود بـالمخرجات والمدخلات؟","نسبة ما ينتج إلى الموارد المستخدمة"],["إيه المقصود بـالهدر؟","نشاط يستهلك موارد دون قيمة للعميل"],["إيه المقصود بـالأتمتة؟","استخدام تقنية لتنفيذ مهام متكررة"],["إيه المقصود بـتوزيع المهام؟","إسناد العمل بحسب المهارة والطاقة والأولوية"],["إيه المقصود بـالاختناق؟","مرحلة أبطأ تحد من إنتاج العملية كلها"],["إيه المقصود بـالجودة أولًا؟","إنتاج سريع معيب يخلق إعادة عمل وتكلفة"],["إيه المقصود بـالراحة والتركيز؟","فترات راحة منتظمة تحافظ على الانتباه"],["إيه المقصود بـقياس عادل؟","مؤشرات واضحة تراعي صعوبة المهام وظروفها"],["لو تغيرت أرقام مثال الإنتاجية، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioProcurement = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"procurement","name":"المشتريات","trigger":"مشتريات","emoji":"🛒","intro":"أنا مساعد المشتريات 🛒 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو اشتريت 200 وحدة بسعر 45 جنيهًا، فالقيمة = 200 × 45 = 9000 جنيه قبل الشحن والضرائب.","concepts":[["طلب الشراء","طلب الشراء","وثيقة داخلية تحدد الاحتياج والكمية والمواصفة والموعد؛ واعتمادها قبل التعاقد."],["عروض الأسعار","عروض الأسعار","مقارنة موردين بشروط موحدة؛ تشمل السعر والجودة والتسليم والدفع والضمان."],["تقييم المورد","تقييم المورد","قياس الاعتمادية والجودة والالتزام بالمواعيد؛ لا السعر الأرخص وحده."],["أمر الشراء","أمر الشراء","اتفاق رسمي بالصنف والكمية والسعر وشروط التسليم؛ يلزم الطرفين بحسب شروطه."],["الاستلام والفحص","الاستلام والفحص","مطابقة البضاعة الواردة للأمر والمواصفة؛ وتوثيق أي نقص أو تلف فورًا."],["شروط الدفع","شروط الدفع","مواعيد وطريقة سداد المورد؛ وتؤثر في السيولة والعلاقة التجارية والسعر."],["التكلفة الكلية","التكلفة الكلية","السعر مضافًا إليه الشحن والتخزين والعيوب والتمويل؛ وهي أساس المقارنة العادلة."],["أخلاقيات الشراء","أخلاقيات الشراء","تجنب تضارب المصالح والهدايا المؤثرة؛ وتوثيق القرارات بشفافية قابلة للمراجعة."]],"quiz":[["إيه المقصود بـطلب الشراء؟","وثيقة داخلية تحدد الاحتياج والكمية والمواصفة والموعد"],["إيه المقصود بـعروض الأسعار؟","مقارنة موردين بشروط موحدة"],["إيه المقصود بـتقييم المورد؟","قياس الاعتمادية والجودة والالتزام بالمواعيد"],["إيه المقصود بـأمر الشراء؟","اتفاق رسمي بالصنف والكمية والسعر وشروط التسليم"],["إيه المقصود بـالاستلام والفحص؟","مطابقة البضاعة الواردة للأمر والمواصفة"],["إيه المقصود بـشروط الدفع؟","مواعيد وطريقة سداد المورد"],["إيه المقصود بـالتكلفة الكلية؟","السعر مضافًا إليه الشحن والتخزين والعيوب والتمويل"],["إيه المقصود بـأخلاقيات الشراء؟","تجنب تضارب المصالح والهدايا المؤثرة"],["لو تغيرت أرقام مثال المشتريات، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioPublicrelations = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"publicrelations","name":"العلاقات العامة","trigger":"علاقات عامة","emoji":"📣","intro":"أنا مساعد العلاقات العامة 📣 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو ميزانية فعالية 60000 جنيه وحضر 300 شخص، فتكلفة الحضور للفرد = 60000 ÷ 300 = 200 جنيه.","concepts":[["السمعة","السمعة","انطباع الجمهور المتراكم عن المنشأة؛ يبنى بالفعل المتسق لا بالشعارات وحدها."],["الجمهور المستهدف","الجمهور المستهدف","فئات تتأثر بالمنشأة أو تؤثر فيها؛ كالعملاء والإعلام والمجتمع والموظفين."],["البيان الصحفي","البيان الصحفي","نص رسمي يعلن خبرًا أو موقفًا؛ بصياغة دقيقة ومعلومات قابلة للتحقق."],["إدارة الأزمة إعلاميًا","إدارة الأزمة إعلاميًا","تواصل سريع وصادق عند حدث سلبي؛ بمعلومات مؤكدة وخطوات معالجة واضحة."],["العلاقات الإعلامية","العلاقات الإعلامية","بناء تواصل مهني مع الصحفيين ووسائل الإعلام؛ باحترام استقلاليتهم ومواعيدهم."],["المسؤولية المجتمعية","المسؤولية المجتمعية","مبادرات نفع حقيقي للمجتمع والبيئة؛ لا مجرد دعاية موسمية بلا أثر."],["المتحدث الرسمي","المتحدث الرسمي","شخص مدرب يمثل المنشأة أمام الجمهور؛ برسائل معتمدة وردود هادئة على الأسئلة الصعبة."],["قياس الأثر","قياس الأثر","رصد التغطية واتجاهات الجمهور والثقة؛ لا عد المنشورات فقط دون جودة الرسالة."]],"quiz":[["إيه المقصود بـالسمعة؟","انطباع الجمهور المتراكم عن المنشأة"],["إيه المقصود بـالجمهور المستهدف؟","فئات تتأثر بالمنشأة أو تؤثر فيها"],["إيه المقصود بـالبيان الصحفي؟","نص رسمي يعلن خبرًا أو موقفًا"],["إيه المقصود بـإدارة الأزمة إعلاميًا؟","تواصل سريع وصادق عند حدث سلبي"],["إيه المقصود بـالعلاقات الإعلامية؟","بناء تواصل مهني مع الصحفيين ووسائل الإعلام"],["إيه المقصود بـالمسؤولية المجتمعية؟","مبادرات نفع حقيقي للمجتمع والبيئة"],["إيه المقصود بـالمتحدث الرسمي؟","شخص مدرب يمثل المنشأة أمام الجمهور"],["إيه المقصود بـقياس الأثر؟","رصد التغطية واتجاهات الجمهور والثقة"],["لو تغيرت أرقام مثال العلاقات العامة، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioAftersales = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"aftersales","name":"خدمة ما بعد البيع","trigger":"خدمة ما بعد البيع","emoji":"🔧","intro":"أنا مساعد خدمة ما بعد البيع 🔧 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو 1000 عميل اشترى وقدم 40 طلب صيانة في شهر، فنسبة الطلبات = 40 ÷ 1000 × 100 = 4%.","concepts":[["الضمان","الضمان","تعهد بإصلاح أو استبدال عيوب محددة خلال مدة؛ بشروط واستثناءات مكتوبة."],["الصيانة الوقائية","الصيانة الوقائية","فحص دوري قبل حدوث العطل؛ يطيل العمر ويقلل التوقفات المفاجئة."],["قطع الغيار","قطع الغيار","مكونات بديلة متوافقة ومتوافرة بأسعار معلنة؛ وتوافرها جزء من قيمة المنتج."],["مركز الخدمة","مركز الخدمة","جهة معتمدة للفحص والإصلاح؛ بمواعيد واضحة وتوثيق لحالة الجهاز والتكلفة."],["الاستبدال والاسترجاع","الاستبدال والاسترجاع","حقوق العميل عند عيب أو عدم مطابقة؛ تنظمها القوانين وسياسة البائع المعلنة."],["الدعم الفني","الدعم الفني","مساعدة العميل على التشغيل وحل المشكلات؛ عبر قنوات ومواعيد استجابة محددة."],["رضا العميل","رضا العميل","قياس تجربة ما بعد الشراء باستبيانات وشكاوى؛ ومعالجة الأسباب لا الأرقام فقط."],["الولاء","الولاء","عودة العميل للشراء والتوصية بالمنتج؛ ويتغذى على خدمة صادقة وسريعة بعد البيع."]],"quiz":[["إيه المقصود بـالضمان؟","تعهد بإصلاح أو استبدال عيوب محددة خلال مدة"],["إيه المقصود بـالصيانة الوقائية؟","فحص دوري قبل حدوث العطل"],["إيه المقصود بـقطع الغيار؟","مكونات بديلة متوافقة ومتوافرة بأسعار معلنة"],["إيه المقصود بـمركز الخدمة؟","جهة معتمدة للفحص والإصلاح"],["إيه المقصود بـالاستبدال والاسترجاع؟","حقوق العميل عند عيب أو عدم مطابقة"],["إيه المقصود بـالدعم الفني؟","مساعدة العميل على التشغيل وحل المشكلات"],["إيه المقصود بـرضا العميل؟","قياس تجربة ما بعد الشراء باستبيانات وشكاوى"],["إيه المقصود بـالولاء؟","عودة العميل للشراء والتوصية بالمنتج"],["لو تغيرت أرقام مثال خدمة ما بعد البيع، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioMarketanalysis = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"marketanalysis","name":"تحليل السوق","trigger":"تحليل سوق","emoji":"📊","intro":"أنا مساعد تحليل السوق 📊 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو مبيعات السوق الكلية 10000000 جنيه ومبيعات منشأة 1500000 جنيه، فحصتها = 1500000 ÷ 10000000 × 100 = 15%.","concepts":[["حجم السوق","حجم السوق","إجمالي مبيعات أو عملاء فئة معينة في منطقة وفترة؛ ويقدر بمصادر وافتراضات معلنة."],["الشريحة المستهدفة","الشريحة المستهدفة","جزء من السوق باحتياجات وسلوك متقارب؛ تركز عليه المنشأة عروضها ورسائلها."],["اتجاهات السوق","اتجاهات السوق","تغيرات في أذواق العملاء والتقنية والأسعار؛ ترصد مبكرًا لتعديل العرض."],["الحصة السوقية","الحصة السوقية","نصيب المنشأة من مبيعات السوق الكلية؛ وتقارن عبر الزمن وبين المنافسين."],["القوى التنافسية","القوى التنافسية","ضغوط المنافسين والموردين والعملاء والبدائل والداخلين الجدد؛ وتؤثر في الربحية."],["بحث العملاء","بحث العملاء","مقابلات واستبيانات وبيانات سلوك؛ لفهم الدوافع لا مجرد جمع آراء مجاملة."],["الموسمية","الموسمية","تقلب الطلب بحسب فصول أو مناسبات؛ ويؤثر في المخزون والتوظيف والتسويق."],["فرص السوق","فرص السوق","احتياجات غير مشبعة أو شرائح مهملة؛ تتحقق منها المنشأة قبل الاستثمار فيها."]],"quiz":[["إيه المقصود بـحجم السوق؟","إجمالي مبيعات أو عملاء فئة معينة في منطقة وفترة"],["إيه المقصود بـالشريحة المستهدفة؟","جزء من السوق باحتياجات وسلوك متقارب"],["إيه المقصود بـاتجاهات السوق؟","تغيرات في أذواق العملاء والتقنية والأسعار"],["إيه المقصود بـالحصة السوقية؟","نصيب المنشأة من مبيعات السوق الكلية"],["إيه المقصود بـالقوى التنافسية؟","ضغوط المنافسين والموردين والعملاء والبدائل والداخلين الجدد"],["إيه المقصود بـبحث العملاء؟","مقابلات واستبيانات وبيانات سلوك"],["إيه المقصود بـالموسمية؟","تقلب الطلب بحسب فصول أو مناسبات"],["إيه المقصود بـفرص السوق؟","احتياجات غير مشبعة أو شرائح مهملة"],["لو تغيرت أرقام مثال تحليل السوق، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioCompetition = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"competition","name":"تحليل المنافسين","trigger":"منافسين","emoji":"🏁","intro":"أنا مساعد تحليل المنافسين 🏁 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو سعر منتجك 500 جنيه وسعر منافس 450 جنيهًا، فالفرق = 50 جنيهًا، ونسبته لسعر المنافس = 50 ÷ 450 × 100 ≈ 11.1%.","concepts":[["المنافس المباشر","المنافس المباشر","يقدم منتجًا مشابهًا لنفس العملاء؛ ويقارن بالسعر والجودة والخدمة والقنوات."],["المنافس غير المباشر","المنافس غير المباشر","يلبي الحاجة نفسها بطريقة مختلفة؛ كبديل تقني أو خدمة من قطاع آخر."],["نقاط القوة والضعف","نقاط القوة والضعف","مزايا وعيوب المنشأة مقارنة بالمنافسين؛ بناء على أدلة لا انطباعات داخلية."],["الميزة التنافسية","الميزة التنافسية","سبب يختار به العميل منشأتك دون غيرها؛ كجودة أو سرعة أو تخصص أو ثقة."],["حرب الأسعار","حرب الأسعار","خفض متتابع للأسعار بين المنافسين؛ قد يدمر هوامش الجميع دون مكسب دائم."],["تمييز المنتج","تمييز المنتج","إضافة قيمة يدركها العميل فعلًا؛ كضمان أطول أو تجربة أسهل أو تصميم أفضل."],["رصد المنافسين","رصد المنافسين","متابعة عروضهم وأسعارهم وإطلاقاتهم بطرق مشروعة؛ دون تجسس أو معلومات مسروقة."],["المنافسة الشريفة","المنافسة الشريفة","تنافس بالجودة والسعر والخدمة؛ لا بتشويه سمعة المنافس أو تضليل العملاء."]],"quiz":[["إيه المقصود بـالمنافس المباشر؟","يقدم منتجًا مشابهًا لنفس العملاء"],["إيه المقصود بـالمنافس غير المباشر؟","يلبي الحاجة نفسها بطريقة مختلفة"],["إيه المقصود بـنقاط القوة والضعف؟","مزايا وعيوب المنشأة مقارنة بالمنافسين"],["إيه المقصود بـالميزة التنافسية؟","سبب يختار به العميل منشأتك دون غيرها"],["إيه المقصود بـحرب الأسعار؟","خفض متتابع للأسعار بين المنافسين"],["إيه المقصود بـتمييز المنتج؟","إضافة قيمة يدركها العميل فعلًا"],["إيه المقصود بـرصد المنافسين؟","متابعة عروضهم وأسعارهم وإطلاقاتهم بطرق مشروعة"],["إيه المقصود بـالمنافسة الشريفة؟","تنافس بالجودة والسعر والخدمة"],["لو تغيرت أرقام مثال تحليل المنافسين، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioContentmarketing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"contentmarketing","name":"المحتوى التسويقي","trigger":"محتوى تسويقي","emoji":"✍️","intro":"أنا مساعد المحتوى التسويقي ✍️ أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو نشرت 20 مقالًا وجلبت 10000 زيارة، فمتوسط الزيارات للمقال = 10000 ÷ 20 = 500 زيارة.","concepts":[["الجمهور والاحتياج","الجمهور والاحتياج","كتابة لشخص محدد ومشكلة محددة؛ لا محتوى عامًا يناسب الجميع ولا يفيد أحدًا."],["تقويم المحتوى","تقويم المحتوى","خطة مواضيع ومواعيد وقنوات ومسؤولين؛ تحافظ على الانتظام وتنوع الصيغ."],["العنوان الجاذب الصادق","العنوان الجاذب الصادق","عنوان يثير الفضول دون مبالغة مضللة؛ ويعد بما يقدمه المحتوى فعلًا."],["قيمة تعليمية","قيمة تعليمية","شرح وحلول وأمثلة عملية تسبق البيع؛ فالثقة تبنى بالفائدة المتكررة."],["دعوة لاتخاذ إجراء","دعوة لاتخاذ إجراء","خطوة تالية واضحة للقارئ؛ كالتسجيل أو التجربة أو قراءة دليل أعمق."],["إعادة توظيف المحتوى","إعادة توظيف المحتوى","تحويل مقال إلى فيديو أو منشورات أو نشرة؛ لتصل الفكرة لقنوات مختلفة بجهد أقل."],["تحسين محركات البحث","تحسين محركات البحث","تنظيم المحتوى حول أسئلة الجمهور وكلماتهم؛ بجودة حقيقية لا حشو كلمات."],["قياس الأداء","قياس الأداء","متابعة الزيارات والتحويلات والاحتفاظ؛ لتطوير المواضيع النافعة وإيقاف غير المجدي."]],"quiz":[["إيه المقصود بـالجمهور والاحتياج؟","كتابة لشخص محدد ومشكلة محددة"],["إيه المقصود بـتقويم المحتوى؟","خطة مواضيع ومواعيد وقنوات ومسؤولين"],["إيه المقصود بـالعنوان الجاذب الصادق؟","عنوان يثير الفضول دون مبالغة مضللة"],["إيه المقصود بـقيمة تعليمية؟","شرح وحلول وأمثلة عملية تسبق البيع"],["إيه المقصود بـدعوة لاتخاذ إجراء؟","خطوة تالية واضحة للقارئ"],["إيه المقصود بـإعادة توظيف المحتوى؟","تحويل مقال إلى فيديو أو منشورات أو نشرة"],["إيه المقصود بـتحسين محركات البحث؟","تنظيم المحتوى حول أسئلة الجمهور وكلماتهم"],["إيه المقصود بـقياس الأداء؟","متابعة الزيارات والتحويلات والاحتفاظ"],["لو تغيرت أرقام مثال المحتوى التسويقي، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioEmailmarketing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"emailmarketing","name":"البريد التسويقي","trigger":"بريد تسويقي","emoji":"📧","intro":"أنا مساعد البريد التسويقي 📧 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو أرسلت 10000 رسالة وفتحها 2500 مستقبل، فمعدل الفتح = 2500 ÷ 10000 × 100 = 25%.","concepts":[["القائمة البريدية","القائمة البريدية","عناوين أشخاص وافقوا على تلقي الرسائل؛ وشراء قوائم جاهزة يضر الثقة والقانون غالبًا."],["الاشتراك المؤكد","الاشتراك المؤكد","تأكيد صاحب البريد رغبته برابط تحقق؛ يقلل العناوين الوهمية والشكاوى."],["عنوان الرسالة","عنوان الرسالة","سطر يلخص الفائدة بصدق ووضوح؛ دون خداع يدفع لفتح ثم إلغاء اشتراك."],["التقسيم","التقسيم","تصنيف المشتركين بحسب اهتماماتهم وسلوكهم؛ لرسائل أنسب وأقل إزعاجًا."],["إلغاء الاشتراك","إلغاء الاشتراك","رابط واضح يوقف الرسائل فورًا؛ واحترامه واجب قانوني وأخلاقي في أنظمة كثيرة."],["معدل النقر","معدل النقر","نسبة من ضغطوا رابطًا داخل الرسالة؛ ويقاس من المستلمين أو من الفاتحين بحسب التعريف."],["الرسائل المزعجة","الرسائل المزعجة","بريد غير مرغوب أو مضلل؛ يخفض سمعة المرسل وقد يحجب رسائله المشروعة."],["اختبار أ/ب","اختبار أ/ب","مقارنة نسختين بعنصر مختلف واحد؛ لمعرفة الأفضل ببيانات لا بذوق شخصي."]],"quiz":[["إيه المقصود بـالقائمة البريدية؟","عناوين أشخاص وافقوا على تلقي الرسائل"],["إيه المقصود بـالاشتراك المؤكد؟","تأكيد صاحب البريد رغبته برابط تحقق"],["إيه المقصود بـعنوان الرسالة؟","سطر يلخص الفائدة بصدق ووضوح"],["إيه المقصود بـالتقسيم؟","تصنيف المشتركين بحسب اهتماماتهم وسلوكهم"],["إيه المقصود بـإلغاء الاشتراك؟","رابط واضح يوقف الرسائل فورًا"],["إيه المقصود بـمعدل النقر؟","نسبة من ضغطوا رابطًا داخل الرسالة"],["إيه المقصود بـالرسائل المزعجة؟","بريد غير مرغوب أو مضلل"],["إيه المقصود بـاختبار أ/ب؟","مقارنة نسختين بعنصر مختلف واحد"],["لو تغيرت أرقام مثال البريد التسويقي، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioTeammgmt = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"teammgmt","name":"إدارة الفرق","trigger":"إدارة فرق","emoji":"👥","intro":"أنا مساعد إدارة الفرق 👥 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو مشروع يحتاج 120 ساعة عمل وفريق من 4 أفراد يعمل كل منهم 6 ساعات منتجة يوميًا، فالطاقة اليومية = 24 ساعة، والمدة التقريبية = 120 ÷ 24 = 5 أيام.","concepts":[["هدف مشترك","هدف مشترك","نتيجة واضحة يتفق عليها الفريق؛ تربط مهام الأفراد بصورة أكبر مفهومة."],["الأدوار والمسؤوليات","الأدوار والمسؤوليات","تحديد من يفعل ماذا ومن يقرر؛ لتقليل التداخل والفراغات واللوم المتبادل."],["اجتماع المتابعة","اجتماع المتابعة","لقاء قصير منتظم لعرض التقدم والعوائق؛ بقرارات ومهام ومواعيد موثقة."],["الثقة والأمان النفسي","الثقة والأمان النفسي","قدرة الأعضاء على السؤال والاعتراف بالخطأ؛ دون خوف من إهانة أو عقاب فوري."],["حل الخلاف","حل الخلاف","مناقشة المشكلة والبيانات لا الأشخاص؛ والاتفاق على تجربة أو قرار ومراجعته."],["التغذية الراجعة","التغذية الراجعة","ملاحظات محددة وقابلة للتنفيذ في وقتها؛ تشمل ما نجح وما يحتاج تحسينًا."],["توزيع العبء","توزيع العبء","موازنة المهام بحسب الطاقة والمهارة؛ ومراقبة الإرهاق قبل أن يتحول لاستقالة."],["الاحتفال بالإنجاز","الاحتفال بالإنجاز","تقدير التقدم علنًا وبعدالة؛ يعزز الانتماء والدافعية لمواصلة العمل."]],"quiz":[["إيه المقصود بـهدف مشترك؟","نتيجة واضحة يتفق عليها الفريق"],["إيه المقصود بـالأدوار والمسؤوليات؟","تحديد من يفعل ماذا ومن يقرر"],["إيه المقصود بـاجتماع المتابعة؟","لقاء قصير منتظم لعرض التقدم والعوائق"],["إيه المقصود بـالثقة والأمان النفسي؟","قدرة الأعضاء على السؤال والاعتراف بالخطأ"],["إيه المقصود بـحل الخلاف؟","مناقشة المشكلة والبيانات لا الأشخاص"],["إيه المقصود بـالتغذية الراجعة؟","ملاحظات محددة وقابلة للتنفيذ في وقتها"],["إيه المقصود بـتوزيع العبء؟","موازنة المهام بحسب الطاقة والمهارة"],["إيه المقصود بـالاحتفال بالإنجاز؟","تقدير التقدم علنًا وبعدالة"],["لو تغيرت أرقام مثال إدارة الفرق، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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
else root.AimioLeadership = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"leadership","name":"القيادة","trigger":"قيادة","emoji":"🧭","intro":"أنا مساعد القيادة 🧭 أشرح المفاهيم الأساسية بأمثلة بسيطة واختبار قصير. الشرح توعية عامة فقط وليس نصيحة قانونية أو مالية ملزمة لحالتك، وللحالات الخاصة راجع مختصًا مؤهلًا. اسألني عن أي مفهوم أو اطلب مثالًا محسوبًا.","calcExample":"مثال محسوب: لو هدف فريق رفع الإنتاج من 80 إلى 100 وحدة يوميًا، فالزيادة المطلوبة = 20 وحدة، ونسبتها = 20 ÷ 80 × 100 = 25%.","concepts":[["الرؤية","الرؤية","صورة مستقبلية واضحة وملهمة للفريق؛ تترجم لأهداف وخطوات قابلة للقياس."],["القدوة","القدوة","التزام القائد بما يطالب به غيره؛ فالسلوك اليومي أقوى من الخطب والشعارات."],["اتخاذ القرار","اتخاذ القرار","اختيار بين بدائل بمعلومات كافية ووقت مناسب؛ مع تحمل مسؤولية النتائج ومراجعتها."],["التفويض","التفويض","إسناد مهمة وصلاحية لشخص مناسب؛ مع متابعة دون تدخل خانق في كل تفصيلة."],["الاستماع","الاستماع","فهم مخاوف الفريق وأفكاره قبل الحكم؛ ويكشف عوائق لا تظهر في التقارير."],["تحفيز الأفراد","تحفيز الأفراد","ربط العمل بمعنى وتقدير وفرص نمو؛ فالمال وحده لا يصنع التزامًا طويلًا."],["إدارة التغيير","إدارة التغيير","شرح سبب التغيير وأثره ودعم المتأثرين؛ بدل فرضه فجأة وانتظار القبول."],["المساءلة العادلة","المساءلة العادلة","محاسبة على نتائج متفق عليها بمعايير ثابتة؛ دون تمييز أو مفاجآت ظالمة."]],"quiz":[["إيه المقصود بـالرؤية؟","صورة مستقبلية واضحة وملهمة للفريق"],["إيه المقصود بـالقدوة؟","التزام القائد بما يطالب به غيره"],["إيه المقصود بـاتخاذ القرار؟","اختيار بين بدائل بمعلومات كافية ووقت مناسب"],["إيه المقصود بـالتفويض؟","إسناد مهمة وصلاحية لشخص مناسب"],["إيه المقصود بـالاستماع؟","فهم مخاوف الفريق وأفكاره قبل الحكم"],["إيه المقصود بـتحفيز الأفراد؟","ربط العمل بمعنى وتقدير وفرص نمو"],["إيه المقصود بـإدارة التغيير؟","شرح سبب التغيير وأثره ودعم المتأثرين"],["إيه المقصود بـالمساءلة العادلة؟","محاسبة على نتائج متفق عليها بمعايير ثابتة"],["لو تغيرت أرقام مثال القيادة، تعمل إيه؟","تعيد الحساب بنفس المعادلة وتراجع الافتراضات والشروط قبل أي قرار"],["هل شرح المساعد نصيحة ملزمة لحالتك الخاصة؟","لا، توعية عامة فقط وتراجع مختصًا مؤهلًا للحالات الخاصة"]]};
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