{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioClimate = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"climate","name":"المناخ","trigger":"مناخ","emoji":"🌦️","intro":"المناخ هو نمط الطقس المعتاد في منطقة عبر سنوات طويلة، ودراسته بتفسر الفصول والأمطار وتغيرات البيئة والزراعة.","calcExample":"لو متوسط حرارة شهر كان 30 درجة وارتفع درجتين، يبقى المتوسط الجديد 30 + 2 = 32 درجة.","concepts":[["الفرق عن الطقس","المناخ نمط طويل والطقس حالة قصيرة","الطقس حالة أيام، بينما المناخ متوسط أنماط الطقس عبر عقود."],["خطوط العرض","البعد عن خط الاستواء يؤثر في الحرارة","المناطق قرب خط الاستواء أسخن عموما، وقرب القطبين أبرد."],["التيارات البحرية","تنقل الحرارة حول المحيطات","التيارات الدافئة بتدفي السواحل اللي بتمر بيها، والباردة بتبردها."],["الارتفاع عن البحر","الحرارة تنخفض مع الارتفاع","كل ما طلعنا جبلا الحرارة بتقل، عشان كده قمم الجبال باردة حتى في المناطق الحارة."],["الغازات الدفيئة","تحبس حرارة في الغلاف الجوي","ثاني أكسيد الكربون والميثان بيحبسوا حرارة، وزيادتهم بترفع حرارة الأرض."],["الفصول","ميل محور الأرض يسبب تعاقب الفصول","ميل محور دوران الأرض بيغير زاوية أشعة الشمس على نصفي الكرة عبر السنة."],["الأمطار الموسمية","رياح موسمية تحمل مطرا غزيرا","الرياح الموسمية بتجيب أمطارا موسمية مهمة للزراعة في جنوب آسيا وغيرها."],["التكيف المناخي","استعداد المجتمعات لتغيرات المناخ","ترشيد الماء وزراعة محاصيل متحملة وبنية تحتية قوية أمثلة للتكيف مع تغير المناخ."]],"quiz":[["المناخ نمط عبر مدة إيه؟","سنوات طويلة"],["الطقس حالة مدتها إيه؟","أيام"],["أسخن المناطق عموما قرب إيه؟","خط الاستواء"],["الحرارة مع الارتفاع عن البحر بتزيد ولا تقل؟","تقل"],["سبب تعاقب الفصول ميل إيه؟","محور الأرض"],["غاز دفيء مشهور اسمه إيه؟","ثاني أكسيد الكربون"],["متوسط 30 ارتفع درجتين يبقى كام؟","32"],["التيارات الدافئة بتعمل إيه للسواحل؟","تدفيها"],["رياح تحمل مطرا موسميا اسمها إيه؟","الموسمية"],["أبرد المناطق عموما قرب إيه؟","القطبين"]]};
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
else root.AimioPlanets = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"planets","name":"الكواكب","trigger":"كواكب","emoji":"🪐","intro":"الكواكب أجرام بتدور حوالين الشمس في مجموعتنا الشمسية، ولكل كوكب حجم ومدار وغلاف جوي وخصائص مميزة.","calcExample":"عدد كواكب المجموعة الشمسية 8، فلو عددنا الصخرية الأربعة الأولى يتبقى 8 - 4 = 4 كواكب عملاقة.","concepts":[["عطارد","أقرب كوكب للشمس وأصغرها","عطارد سطحه مليان فوهات وحرارته بتتغير بشدة بين النهار والليل."],["الزهرة","أسخن كوكب بغلاف جوي كثيف","الزهرة حرارته عالية جدا بسبب غلافه الكثيف من ثاني أكسيد الكربون."],["الأرض","الكوكب الوحيد المعروف بالحياة","الأرض فيها ماء سائل وغلاف جوي بالأكسجين وظروف مناسبة للحياة المعروفة."],["المريخ","الكوكب الأحمر بأكسيد الحديد","المريخ لونه أحمر من صدأ الحديد على سطحه، وفيه أكبر بركان معروف."],["المشتري","أكبر كوكب في المجموعة الشمسية","المشتري عملاق غازي، وبقعته الحمراء العظيمة عاصفة ضخمة مستمرة من قرون."],["زحل","عملاق بحلقات لامعة من الجليد والصخور","حلقات زحل بتتكون من جزيئات جليد وصخور بتدور حوالين الكوكب."],["أورانوس ونبتون","عملاقان جليديان بعيدان","أورانوس بيدور على جنبه تقريبا، ونبتون أبعد كوكب ورياحه من الأسرع."],["الكواكب الخارجية","كواكب تدور حول نجوم أخرى","العلماء اكتشفوا آلاف الكواكب الخارجية حوالين نجوم بعيدة بطرق رصد دقيقة."]],"quiz":[["عدد كواكب المجموعة الشمسية كام؟","8"],["أقرب كوكب للشمس اسمه إيه؟","عطارد"],["أسخن كوكب اسمه إيه؟","الزهرة"],["الكوكب الأحمر اسمه إيه؟","المريخ"],["أكبر كوكب اسمه إيه؟","المشتري"],["الكوكب المشهور بالحلقات اسمه إيه؟","زحل"],["أبعد كوكب عن الشمس اسمه إيه؟","نبتون"],["الكواكب الصخرية عددها كام؟","4"],["حلقات زحل من جليد وإيه؟","صخور"],["كواكب حول نجوم أخرى اسمها إيه؟","الخارجية"]]};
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
else root.AimioStars = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"stars","name":"النجوم","trigger":"نجوم","emoji":"⭐","intro":"النجوم كرات غازية ضخمة بتنتج الطاقة بالاندماج النووي في قلبها، ودراستها بتكشف عمر الكون وتكوين العناصر.","calcExample":"الشمس عمرها حوالي 4.6 مليار سنة، فلو عمر نجم آخر ضعف عمرها يبقى 4.6 × 2 = 9.2 مليار سنة.","concepts":[["الاندماج النووي","مصدر طاقة النجوم في قلوبها","قلب النجم بيحول الهيدروجين لهيليوم بالاندماج وبيطلق طاقة هائلة."],["ميلاد النجوم","تتكون من سحب غاز وغبار منهارة","الجاذبية بتجمع الغاز والغبار في سديم لحد ما يشتعل قلب نجم جديد."],["لون النجم","يدل على حرارة سطحه","النجوم الزرقاء أسخن، والحمراء أبرد نسبيا، والصفراء زي الشمس متوسطة."],["النجوم العملاقة","نجوم ضخمة قصيرة العمر نسبيا","النجوم الأكبر كتلة بتحرق وقودها أسرع وعمرها أقصر من النجوم الصغيرة."],["الأقزام البيضاء","بقايا نجوم متوسطة بعد موتها","الشمس هتنتهي قزما أبيض كثيفا بعد ما تخلص مراحلها الأخيرة."],["المستعر الأعظم","انفجار نجم ضخم في نهاية عمره","انفجار السوبرنوفا بينشر عناصر ثقيلة في الفضاء بتتكون منها كواكب جديدة."],["السنة الضوئية","مسافة يقطعها الضوء في سنة","السنة الضوئية حوالي 9.5 تريليون كيلومتر، وهي وحدة مسافة لا زمن."],["الكوكبات","أنماط نجوم ظاهرة من الأرض","الكوكبات أشكال تخيلها البشر بين النجوم، ونجومها مش بالضرورة قريبة من بعض."]],"quiz":[["مصدر طاقة النجوم اسمه إيه؟","الاندماج النووي"],["النجوم بتتكون من سحب غاز وإيه؟","غبار"],["النجوم الزرقاء أسخن ولا أبرد من الحمراء؟","أسخن"],["لون الشمس كنجم إيه؟","أصفر"],["انفجار نجم ضخم اسمه إيه؟","المستعر الأعظم"],["السنة الضوئية وحدة إيه؟","مسافة"],["السنة الضوئية حوالي كام تريليون كيلومتر؟","9.5"],["الشمس هتنتهي إيه؟","قزما أبيض"],["عمر الشمس حوالي كام مليار سنة؟","4.6"],["النجوم الأكبر كتلة عمرها أطول ولا أقصر؟","أقصر"]]};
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
else root.AimioGalaxies = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"galaxies","name":"المجرات","trigger":"مجرات","emoji":"🌌","intro":"المجرات تجمعات هائلة من النجوم والغاز والغبار والمادة المظلمة، ومجرتنا درب التبانة واحدة من مليارات المجرات.","calcExample":"قطر درب التبانة حوالي 100 ألف سنة ضوئية، فنصف قطرها التقريبي 100000 ÷ 2 = 50000 سنة ضوئية.","concepts":[["درب التبانة","مجرتنا الحلزونية التي تضم الشمس","الشمس نجمة في ذراع من أذرع درب التبانة الحلزونية بعيدا عن مركزها."],["المجرات الحلزونية","أذرع ملتفة حول مركز مضيء","المجرات الحلزونية فيها أذرع غنية بالغاز بتتكون فيها نجوم جديدة."],["المجرات الإهليجية","شكل بيضاوي ونجوم قديمة غالبا","المجرات الإهليجية غازها قليل ونجومها قديمة وشكلها بيضاوي."],["المجرات غير المنتظمة","بلا شكل منتظم واضح","بعض المجرات شكلها غير منتظم بسبب تفاعلات وجاذبية مجرات قريبة."],["مركز المجرة","ثقب أسود فائق الكتلة في المركز","مركز درب التبانة فيه ثقب أسود فائق الكتلة اسمه القوس أ النجمي."],["المادة المظلمة","مادة غير مرئية تؤثر بالجاذبية","المادة المظلمة بتفسر سرعة دوران المجرات، وطبيعتها لسه لغزا علميا."],["تصادم المجرات","اندماج بطيء عبر ملايين السنين","المجرات ممكن تندمج ببطء، ودرب التبانة هتندمج مع أندروميدا بعد مليارات السنين."],["أندروميدا","أقرب مجرة حلزونية كبيرة لنا","مجرة أندروميدا على بعد حوالي 2.5 مليون سنة ضوئية من الأرض."]],"quiz":[["مجرتنا اسمها إيه؟","درب التبانة"],["شكل درب التبانة إيه؟","حلزوني"],["أقرب مجرة حلزونية كبيرة اسمها إيه؟","أندروميدا"],["بعد أندروميدا حوالي كام مليون سنة ضوئية؟","2.5"],["في مركز مجرتنا ثقب أسود نوعه إيه؟","فائق الكتلة"],["مادة غير مرئية تؤثر بالجاذبية اسمها إيه؟","المادة المظلمة"],["قطر درب التبانة حوالي كام ألف سنة ضوئية؟","100"],["نصف قطرها التقريبي كام سنة ضوئية؟","50000"],["المجرات الإهليجية نجومها غالبا إيه؟","قديمة"],["أذرع الحلزونية غنية بإيه؟","الغاز"]]};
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
else root.AimioBlackholes = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"blackholes","name":"الثقوب السوداء","trigger":"ثقوب سوداء","emoji":"🕳️","intro":"الثقوب السوداء مناطق جاذبيتها شديدة جدا لدرجة إن الضوء نفسه ميقدرش يهرب منها، وبتتكون غالبا من موت نجوم ضخمة.","calcExample":"لو كتلة ثقب أسود 10 أضعاف كتلة الشمس ونصف قطر أفق حدثه حوالي 30 كيلومترا، فثقب بكتلة 20 ضعفا نصف قطره حوالي 30 × 2 = 60 كيلومترا.","concepts":[["أفق الحدث","حد اللاعودة حول الثقب الأسود","أفق الحدث هو الحد اللي بعده مفيش حاجة، ولا الضوء، تقدر تخرج من الثقب."],["تكون الثقب الأسود","انهيار قلب نجم ضخم على نفسه","لما نجم ضخم يموت وينهار قلبه بجاذبيته ممكن يتكون ثقب أسود."],["الجاذبية الشديدة","كتلة هائلة في حجم صغير","الثقب الأسود بيضغط كتلة ضخمة في منطقة صغيرة فجاذبيته بتبقى شديدة جدا."],["قرص التراكم","غاز ساخن يدور حول الثقب ويشع","الغاز اللي بيقع في الثقب بيسخن وبيشع أشعة قوية قبل ما يعبر أفق الحدث."],["الثقوب فائقة الكتلة","في مراكز المجرات بملايين الشموس","مراكز مجرات كتير فيها ثقوب سوداء كتلتها ملايين أو مليارات أضعاف الشمس."],["صورة الثقب الأسود","أول صورة مباشرة سنة 2019","العلماء صوروا ظل ثقب أسود في مجرة بعيدة سنة 2019 بشبكة تلسكوبات عالمية."],["الموجات الثقالية","تموجات في الزمكان من اندماج الثقوب","اندماج ثقبين أسودين بيطلق موجات ثقالية رصدتها أجهزة حساسة على الأرض."],["لا تبتلع كل شيء","جاذبيتها كأي جسم بنفس الكتلة من بعيد","من مسافة آمنة جاذبية الثقب الأسود زي جاذبية أي جسم بنفس كتلته."]],"quiz":[["حد اللاعودة حول الثقب اسمه إيه؟","أفق الحدث"],["الضوء يقدر يهرب من الثقب الأسود؟","لا"],["الثقب الأسود بيتكون من انهيار إيه؟","قلب نجم ضخم"],["غاز ساخن حوالين الثقب اسمه قرص إيه؟","التراكم"],["الثقوب في مراكز المجرات نوعها إيه؟","فائقة الكتلة"],["أول صورة مباشرة لثقب أسود سنة كام؟","2019"],["اندماج ثقبين بيطلق موجات إيه؟","ثقالية"],["ثقب 20 ضعف الشمس نصف قطر أفقه حوالي كام كيلومتر؟","60"],["جاذبية الثقب من بعيد زي جسم بنفس إيه؟","الكتلة"],["كتلة الثقب مضغوطة في حجم إيه؟","صغير"]]};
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
else root.AimioMoon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"moon","name":"القمر","trigger":"قمر الأرض","emoji":"🌙","intro":"القمر التابع الطبيعي الوحيد للأرض، وبيأثر في المد والجزر وبيضيء الليل بأطواره المتغيرة عبر الشهر.","calcExample":"دورة أطوار القمر حوالي 29.5 يوم، ففي سنتين قمريتين تقريبا 29.5 × 24 = 708 أيام.","concepts":[["أطوار القمر","تغير شكله المضيء عبر الشهر","الهلال والتربيع والبدر أطوار بتحصل من تغير زاوية إضاءة الشمس للقمر."],["المد والجزر","جاذبية القمر تحرك مياه البحار","جاذبية القمر بتشد مياه المحيطات فبتعمل مدا وجزرا مرتين يوميا غالبا."],["سطح القمر","فوهات وبحار بازلتية داكنة","سطح القمر مليان فوهات اصطدام، وبقعه الداكنة سهول بازلتية قديمة."],["لا غلاف جوي يذكر","سماء سوداء ودرجات حرارة متطرفة","القمر ملوش غلاف جوي عملي، فحرارته بتتغير بشدة بين النهار والليل."],["الدوران المتزامن","نفس الوجه يقابل الأرض دائما","القمر بيدور حوالين نفسه في نفس زمن دورانه حوالين الأرض فبنرى وجهه نفسه."],["الهبوط على القمر","أول هبوط بشري سنة 1969","رواد أبولو 11 هبطوا على القمر سنة 1969 وكان نيل أرمسترونج أول من مشي عليه."],["تكون القمر","اصطدام جسم ضخم بالأرض قديما","النظرية الراجحة إن جسما بحجم المريخ اصطدم بالأرض فتكون القمر من الحطام."],["الابتعاد البطيء","القمر يبتعد عن الأرض تدريجيا","القمر بيبعد عن الأرض حوالي 3.8 سم كل سنة بسبب تفاعلات المد والجزر."]],"quiz":[["دورة أطوار القمر حوالي كام يوم؟","29.5"],["المد والجزر سببه جاذبية إيه؟","القمر"],["أول هبوط بشري على القمر سنة كام؟","1969"],["أول من مشي على القمر اسمه إيه؟","نيل أرمسترونج"],["بنرى من القمر نفس إيه دائما؟","الوجه"],["القمر بيبعد عن الأرض كام سم سنويا تقريبا؟","3.8"],["بقع القمر الداكنة سهول إيه؟","بازلتية"],["طور القمر المكتمل اسمه إيه؟","البدر"],["القمر ليه غلاف جوي عملي؟","لا"],["سنتان قمريتان حوالي كام يوم؟","708"]]};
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
else root.AimioSun = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sun","name":"الشمس","trigger":"شمسنا","emoji":"☀️","intro":"الشمس نجم مجموعتنا الشمسية ومصدر الضوء والحرارة للحياة على الأرض، وطاقتها جاية من اندماج نووي في قلبها.","calcExample":"ضوء الشمس بياخد حوالي 8 دقائق و20 ثانية عشان يوصل الأرض، يعني بالثواني 8 × 60 + 20 = 500 ثانية.","concepts":[["قلب الشمس","اندماج الهيدروجين لهيليوم","في قلب الشمس الحرارة والضغط هائلين فبيندمج الهيدروجين وبيطلق طاقة."],["سطح الشمس","طبقة مضيئة نراها من الأرض","السطح المرئي للشمس حرارته حوالي 5500 درجة مئوية تقريبا."],["البقع الشمسية","مناطق أبرد نسبيا على السطح","البقع الشمسية مناطق نشاط مغناطيسي بتبان أغمق لأنها أبرد من حواليها."],["الرياح الشمسية","جسيمات مشحونة تنطلق من الشمس","الرياح الشمسية بتتفاعل مع مجال الأرض المغناطيسي وبتعمل الشفق القطبي."],["الشفق القطبي","أضواء ملونة قرب القطبين","جسيمات الرياح الشمسية بتصطدم بغازات الغلاف الجوي فبتلمع بألوان جميلة."],["عمر الشمس","حوالي 4.6 مليار سنة","الشمس في منتصف عمرها تقريبا، ووقودها الهيدروجيني هيكفي مليارات السنين."],["حجم الشمس","أكبر من الأرض بمليون مرة حجما تقريبا","قطر الشمس حوالي 109 أضعاف قطر الأرض وكتلتها أغلب كتلة المجموعة الشمسية."],["النظر الآمن","لا تنظر للشمس مباشرة أبدا","النظر المباشر للشمس بيضر العين بشدة، ولازم وسائل رصد آمنة مخصصة."]],"quiz":[["طاقة الشمس جاية من إيه؟","الاندماج النووي"],["ضوء الشمس بيوصل الأرض في حوالي كام دقيقة؟","8"],["حرارة سطح الشمس حوالي كام درجة؟","5500"],["عمر الشمس حوالي كام مليار سنة؟","4.6"],["جسيمات تنطلق من الشمس اسمها إيه؟","الرياح الشمسية"],["أضواء قرب القطبين اسمها إيه؟","الشفق القطبي"],["قطر الشمس حوالي كام ضعف قطر الأرض؟","109"],["البقع الشمسية أبرد ولا أسخن من حواليها؟","أبرد"],["النظر المباشر للشمس آمن؟","لا"],["500 ثانية تساوي 8 دقائق وكام ثانية؟","20"]]};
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
else root.AimioEclipses = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"eclipses","name":"الكسوف والخسوف","trigger":"كسوف وخسوف","emoji":"🌑","intro":"الكسوف والخسوف ظاهرتان فلكيتان بتحصل لما الشمس والأرض والقمر يصطفوا، فظل جسم يقع على جسم تاني.","calcExample":"كسوف الشمس الكلي ممكن يستمر دقائق قليلة، فلو استمر 4 دقائق يبقى بالثواني 4 × 60 = 240 ثانية.","concepts":[["كسوف الشمس","القمر يحجب الشمس عن الأرض","الكسوف بيحصل في طور المحاق لما القمر يعدي بين الأرض والشمس."],["خسوف القمر","ظل الأرض يقع على القمر","الخسوف بيحصل في طور البدر لما الأرض تكون بين الشمس والقمر."],["الكسوف الكلي","يحجب قرص الشمس بالكامل","في الكسوف الكلي بيبان هالة الشمس الخارجية حوالين قرص القمر الأسود."],["الكسوف الحلقي","حلقة ضوء حول القمر","الكسوف الحلقي بيحصل لما القمر أبعد فيبان أصغر وتفضل حلقة من الشمس حوالينه."],["القمر الدموي","لون أحمر للقمر وقت الخسوف الكلي","الغلاف الجوي للأرض بيكسر ضوءا أحمر على القمر المخسوف فيبان محمرا."],["السلامة في الكسوف","نظارات مخصصة فقط لا نظارات عادية","مشاهدة كسوف الشمس لازم بنظارات كسوف معتمدة، والنظارة الشمسية العادية مش آمنة."],["ندرة الكسوف الكلي","منطقة ضيقة على الأرض تراه","الكسوف الكلي بيبان من شريط ضيق، بينما الخسوف بيبان من نص الكرة الأرضية الليلي كله."],["التنبؤ بالكسوف","حسابات فلكية دقيقة لمواعيده","العلماء بيحسبوا مواعيد الكسوف والخسوف بدقة قبلها بسنين طويلة."]],"quiz":[["الكسوف القمر بيحجب إيه؟","الشمس"],["الخسوف ظل الأرض بيقع على إيه؟","القمر"],["الكسوف بيحصل في طور إيه؟","المحاق"],["الخسوف بيحصل في طور إيه؟","البدر"],["لون القمر وقت الخسوف الكلي غالبا إيه؟","أحمر"],["مشاهدة الكسوف بنظارة شمسية عادية آمنة؟","لا"],["حلقة ضوء حوالين القمر اسمها كسوف إيه؟","حلقي"],["هالة الشمس بتبان في كسوف إيه؟","الكلي"],["4 دقائق تساوي كام ثانية؟","240"],["الخسوف بيبان من مساحة أكبر ولا أصغر من الكسوف الكلي؟","أكبر"]]};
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
else root.AimioGravity = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"gravity","name":"الجاذبية","trigger":"جاذبية","emoji":"🍎","intro":"الجاذبية قوة تجاذب بين الكتل، وهي اللي بتخلي الأجسام تقع على الأرض والكواكب تدور حوالين الشمس والقمر حوالين الأرض.","calcExample":"جسم كتلته 5 كجم وزنه على الأرض تقريبا 5 × 10 = 50 نيوتن باعتبار عجلة الجاذبية حوالي 10 متر لكل ثانية تربيع تقريبا.","concepts":[["قانون نيوتن للجاذبية","التجاذب يزيد بالكتلة ويقل بالمسافة","قوة الجاذبية بتتناسب مع حاصل ضرب الكتلتين وعكسيا مع مربع المسافة بينهما."],["عجلة الجاذبية الأرضية","حوالي 9.8 متر لكل ثانية تربيع","الأجسام الساقطة حرا قرب سطح الأرض بتتسارع بحوالي 9.8 متر لكل ثانية تربيع."],["الوزن والكتلة","الكتلة ثابتة والوزن قوة جاذبية","كتلة الجسم ثابتة في أي مكان، بينما وزنه بيتغير بتغير جاذبية المكان."],["المدارات","سقوط مستمر حول الجسم المركزي","القمر الصناعي في مداره بيقع باستمرار حوالين الأرض من غير ما يصطدم بيها."],["انعدام الوزن الظاهري","رواد الفضاء في سقوط حر مستمر","رواد محطة الفضاء بيطفوا لأنهم والمحطة في سقوط حر حوالين الأرض."],["جاذبية القمر","سدس جاذبية الأرض تقريبا","وزن الجسم على القمر حوالي سدس وزنه على الأرض، وكتلته زي ما هي."],["المد والجزر","أثر جاذبية القمر على البحار","اختلاف جاذبية القمر على جهتي الأرض بيحرك مياه المحيطات مدا وجزرا."],["الثقوب السوداء","جاذبية قصوى تحبس الضوء","عند الثقب الأسود الجاذبية شديدة لدرجة إن سرعة الهروب بتتجاوز سرعة الضوء."]],"quiz":[["عجلة جاذبية الأرض حوالي كام؟","9.8"],["جسم 5 كجم وزنه تقريبا كام نيوتن؟","50"],["الكتلة بتتغير على القمر؟","لا"],["وزن الجسم على القمر حوالي كام من وزنه على الأرض؟","السدس"],["القمر الصناعي في مداره في حالة إيه؟","سقوط مستمر"],["رواد الفضاء بيطفوا لأنهم في إيه؟","سقوط حر"],["الجاذبية بتقل بزيادة إيه؟","المسافة"],["المد والجزر سببه جاذبية إيه أساسا؟","القمر"],["قانون الجاذبية العام مرتبط بعالم اسمه إيه؟","نيوتن"],["الوزن وحدته إيه؟","النيوتن"]]};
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
else root.AimioEnergy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"energy","name":"الطاقة","trigger":"طاقة فيزيائية","emoji":"⚡","intro":"الطاقة قدرة على إنجاز شغل أو إحداث تغير، وصورها كتير زي الحركية والحرارية والكهربائية والكيميائية، وبتتحول من صورة لصورة.","calcExample":"طاقة حركة جسم كتلته 2 كجم وسرعته 3 متر في الثانية = نص × 2 × 3 تربيع = 9 جول.","concepts":[["طاقة الحركة","طاقة الجسم المتحرك","طاقة الحركة بتزيد مع الكتلة ومع مربع السرعة، فمضاعفة السرعة بتضاعفها أربع مرات."],["طاقة الوضع","طاقة مخزنة بسبب الموضع أو الحالة","الجسم المرتفع ليه طاقة وضع جاذبية بتتحول لحركة لما يقع."],["حفظ الطاقة","الطاقة لا تفنى ولا تستحدث","الطاقة بتتحول بين الصور ومجموعها ثابت في النظام المعزول."],["الطاقة الحرارية","طاقة حركة جسيمات المادة","كل ما زادت حركة جسيمات المادة ارتفعت حرارتها وطاقتها الحرارية."],["الطاقة الكيميائية","مخزنة في روابط المواد","الغذاء والوقود والبطاريات بيخزنوا طاقة كيميائية بتتحرر بالتفاعلات."],["الطاقة الكهربائية","طاقة التيار الكهربائي","الكهرباء بتنقل الطاقة بسرعة وبتتحول لضوء وحرارة وحركة في الأجهزة."],["مصادر متجددة","شمس ورياح وماء لا تنفد قريبا","الطاقة الشمسية وطاقة الرياح والماء مصادر متجددة أنظف من الوقود الأحفوري."],["كفاءة الطاقة","نسبة المفيد إلى المدخل الكلي","الأجهزة الأكفأ بتحول نسبة أكبر من الطاقة لشغل مفيد وبتضيع أقل كحرارة."]],"quiz":[["طاقة حركة كتلة 2 وسرعة 3 تساوي كام جول؟","9"],["مضاعفة السرعة بتضاعف طاقة الحركة كام مرة؟","4"],["طاقة الجسم المرتفع اسمها طاقة إيه؟","الوضع"],["الطاقة بتفنى؟","لا"],["الغذاء بيخزن طاقة إيه؟","كيميائية"],["وحدة قياس الطاقة إيه؟","الجول"],["مصدر متجدد من الشمس اسمه إيه؟","الطاقة الشمسية"],["نسبة الشغل المفيد للطاقة الكلية اسمها إيه؟","الكفاءة"],["طاقة حركة الجسيمات اسمها إيه؟","الحرارية"],["البطاريات بتخزن طاقة إيه؟","كيميائية"]]};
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
else root.AimioMotion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"motion","name":"الحركة والقوى","trigger":"حركة وقوى","emoji":"🏃","intro":"الحركة والقوى فرع فيزيائي بيدرس وصف الحركة وأسبابها، وقوانين نيوتن اللي بتفسر دفع الأجسام وسقوطها ودورانها.","calcExample":"لو جسم قطع 100 متر في 20 ثانية بسرعة ثابتة، فسرعته = 100 ÷ 20 = 5 متر في الثانية.","concepts":[["السرعة","المسافة المقطوعة في وحدة الزمن","السرعة بتتقاس بالمتر في الثانية أو الكيلومتر في الساعة."],["التسارع","تغير السرعة مع الزمن","التسارع ممكن يكون زيادة سرعة أو نقصانها أو تغير اتجاهها."],["قانون نيوتن الأول","الجسم يبقى على حاله ما لم تؤثر قوة","الجسم الساكن يفضل ساكنا والمتحرك يفضل بسرعته ما لم تؤثر عليه قوة خارجية."],["قانون نيوتن الثاني","القوة تساوي الكتلة في التسارع","كل ما زادت القوة على جسم زاد تسارعه، وكل ما زادت كتلته قل تسارعه."],["قانون نيوتن الثالث","لكل فعل رد فعل مساو ومعاكس","لما تدفع حائطا، الحائط بيدفعك بقوة مساوية في الاتجاه المعاكس."],["الاحتكاك","قوة تعاكس الحركة بين سطحين","الاحتكاك بيبطئ الأجسام المنزلقة لكنه ضروري للمشي ومسك الأشياء."],["القوة المحصلة","مجموع القوى المؤثرة في الجسم","لو القوى متوازنة فالمحصلة صفر والسرعة ثابتة، ولو اختلت حصل تسارع."],["القصور الذاتي","مقاومة الجسم لتغير حالته الحركية","الكتلة الأكبر قصورها أكبر، فبيصعب تحريكها أو إيقافها."]],"quiz":[["100 متر في 20 ثانية السرعة كام؟","5"],["تغير السرعة مع الزمن اسمه إيه؟","التسارع"],["القوة تساوي الكتلة في إيه؟","التسارع"],["لكل فعل رد فعل إيه؟","مساو ومعاكس"],["قوة تعاكس الانزلاق اسمها إيه؟","الاحتكاك"],["مقاومة تغير الحالة الحركية اسمها إيه؟","القصور الذاتي"],["القوى المتوازنة محصلتها كام؟","صفر"],["قانون نيوتن الأول بيتكلم عن بقاء الجسم على إيه؟","حاله"],["وحدة قياس القوة إيه؟","النيوتن"],["الاحتكاك ضروري لعملية إيه يومية؟","المشي"]]};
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
else root.AimioElectricity = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"electricity","name":"علم الكهرباء","trigger":"علم كهرباء","emoji":"🔌","intro":"علم الكهرباء بيدرس الشحنات والتيار والجهد والمقاومة والدوائر، وهو أساس الإضاءة والأجهزة والاتصالات الحديثة مع مراعاة السلامة.","calcExample":"بقانون أوم، لو الجهد 12 فولت والمقاومة 4 أوم فالتيار = 12 ÷ 4 = 3 أمبير.","concepts":[["الشحنة الكهربائية","خاصية جسيمات كالإلكترون والبروتون","الشحنات المتشابهة بتتنافر والمختلفة بتتجاذب، والإلكترون سالب والبروتون موجب."],["التيار الكهربائي","تدفق الشحنات في موصل","التيار بيتقاس بالأمبير وبيسري في الأسلاك المعدنية بسبب حركة الإلكترونات."],["الجهد الكهربائي","فرق طاقة يدفع التيار في الدائرة","الجهد بيتقاس بالفولت، والبطارية بتوفر جهدا بيدفع التيار في الدائرة."],["المقاومة","معارضة المادة لمرور التيار","المقاومة بتتقاس بالأوم، والنحاس مقاومته قليلة فبيستخدم في الأسلاك."],["قانون أوم","الجهد يساوي التيار في المقاومة","قانون أوم بيربط الجهد والتيار والمقاومة في الدوائر البسيطة."],["الدائرة المغلقة","مسار كامل لمرور التيار","التيار مش بيسري إلا في دائرة مغلقة فيها مصدر وموصلات وحمل."],["التوصيل على التوالي والتوازي","طريقتان لربط مكونات الدائرة","في التوازي كل جهاز ليه مساره الخاص، فتعطل جهاز مش بيوقف الباقي غالبا."],["السلامة الكهربائية","الماء والعزل والفيوزات تحمي الإنسان","متلمسش أسلاكا مكشوفة ولا أجهزة بيد مبللة، والفيوز بيقطع التيار عند الخطر."]],"quiz":[["وحدة قياس التيار إيه؟","الأمبير"],["وحدة قياس الجهد إيه؟","الفولت"],["وحدة قياس المقاومة إيه؟","الأوم"],["جهد 12 ومقاومة 4 التيار كام أمبير؟","3"],["قانون ربط الجهد والتيار والمقاومة اسمه إيه؟","قانون أوم"],["الشحنات المتشابهة بتتجاذب ولا بتتنافر؟","بتتنافر"],["النحاس بيستخدم في الأسلاك لأن مقاومته إيه؟","قليلة"],["التيار بيسري في دائرة إيه؟","مغلقة"],["لمس جهاز كهربائي بيد مبللة آمن؟","لا"],["في التوازي تعطل جهاز بيوقف الباقي غالبا؟","لا"]]};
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
else root.AimioMagnetism = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"magnetism","name":"المغناطيس","trigger":"مغناطيس علم","emoji":"🧲","intro":"المغناطيسية قوة بتجذب مواد زي الحديد وبتوجه البوصلة، ومرتبطة ارتباطا وثيقا بالكهرباء في المواتير والمولدات.","calcExample":"لو مغناطيس جذب 8 مشابك ورق ومغناطيس أقوى جذب ضعفها، فالأقوى جذب 8 × 2 = 16 مشبكا.","concepts":[["قطبا المغناطيس","شمالي وجنوبي لا ينفصلان","كل مغناطيس ليه قطب شمالي وجنوبي، وكسره بيدي مغناطيسين أصغر لكل منهما قطبان."],["التجاذب والتنافر","الأقطاب المختلفة تتجاذب والمتشابهة تتنافر","القطب الشمالي بيجذب الجنوبي وبينفر من شمالي آخر."],["المواد المغناطيسية","الحديد والنيكل والكوبالت تنجذب بقوة","مش كل المعادن بتنجذب للمغناطيس، فالألومنيوم والنحاس انجذابهم ضعيف جدا."],["البوصلة","إبرة مغناطيسية تشير للشمال","إبرة البوصلة بتتجه مع المجال المغناطيسي للأرض فبتدل على الشمال المغناطيسي."],["المجال المغناطيسي الأرضي","يحمي الأرض من جسيمات شمسية","مجال الأرض المغناطيسي بيحرف جسيمات الرياح الشمسية وبيحمي الغلاف الجوي."],["المغناطيس الكهربائي","ملف وتيار وقلب حديدي","المغناطيس الكهربائي بيشتغل ويبطل بالتيار، وبيستخدم في الرافعات والأجراس."],["إزالة المغنطة","الحرارة والطرق يضعفان المغناطيس","تسخين المغناطيس أو طرقه بشدة ممكن يضعف مغناطيسيته أو يزيلها."],["خطوط المجال","تصور اتجاه القوة المغناطيسية","برادة الحديد حوالين المغناطيس بترسم خطوط المجال من الشمال للجنوب خارج المغناطيس."]],"quiz":[["المغناطيس ليه كام قطب؟","اتنين"],["الأقطاب المختلفة بتتجاذب ولا بتتنافر؟","بتتجاذب"],["الأقطاب المتشابهة بتتجاذب ولا بتتنافر؟","بتتنافر"],["معدن بينجذب بقوة للمغناطيس اسمه إيه؟","الحديد"],["إبرة البوصلة بتشير لإيه؟","الشمال المغناطيسي"],["مغناطيس بيشتغل بالتيار اسمه إيه؟","الكهربائي"],["تسخين المغناطيس ممكن يعمل إيه؟","يضعف مغناطيسيته"],["مجال الأرض بيحميها من جسيمات إيه؟","الشمسية"],["مغناطيس جذب 8 وأقوى جذب الضعف يعني كام؟","16"],["برادة الحديد بترسم إيه حوالين المغناطيس؟","خطوط المجال"]]};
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
else root.AimioLight = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"light","name":"الضوء","trigger":"علم ضوء","emoji":"💡","intro":"الضوء موجات كهرومغناطيسية بنشوف بيها العالم، ودراسته بتفسر الألوان والظلال والانعكاس والانكسار وسرعته الهائلة.","calcExample":"الضوء بيقطع حوالي 300 ألف كيلومتر في الثانية، ففي ثانيتين بيقطع 300000 × 2 = 600000 كيلومتر.","concepts":[["سرعة الضوء","أسرع سرعة معروفة في الكون","سرعة الضوء في الفراغ حوالي 300 ألف كيلومتر في الثانية."],["الطيف المرئي","ألوان قوس قزح السبعة","الضوء الأبيض بيتحلل لألوان الطيف من الأحمر الأطول موجة للبنفسجي الأقصر."],["الانعكاس","ارتداد الضوء عن الأسطح","الأسطح المصقولة بتعكس الضوء بانتظام فبنشوف صورا، والخشنة بتشتته."],["الانكسار","انحناء الضوء عند تغير الوسط","العصا في الماء بتبان مكسورة بسبب انكسار الضوء عند سطح الماء."],["الظل","منطقة يحجب عنها جسم معتم الضوء","الظل بيتكون ورا الجسم المعتم، وحجمه بيتغير ببعد مصدر الضوء."],["المواد الشفافة والمعتمة","الشفافة تمرر الضوء والمعتمة تحجبه","الزجاج شفاف، والورق المشمع شبه شفاف، والخشب معتم."],["الألوان","الجسم يعكس لونه ويمتص الباقي","التفاحة الحمراء بتعكس الأحمر وبتمتص باقي ألوان الضوء الأبيض غالبا."],["الليزر","ضوء مركز بلون واحد واتجاه واحد","الليزر بيستخدم في الطب والاتصالات والقياس لأنه مركز ودقيق."]],"quiz":[["سرعة الضوء حوالي كام ألف كيلومتر في الثانية؟","300"],["الضوء في ثانيتين بيقطع كام كيلومتر؟","600000"],["أطول ألوان الطيف موجة إيه؟","الأحمر"],["أقصر ألوان الطيف موجة إيه؟","البنفسجي"],["ارتداد الضوء عن سطح اسمه إيه؟","الانعكاس"],["انحناء الضوء عند تغير الوسط اسمه إيه؟","الانكسار"],["منطقة محجوب عنها الضوء اسمها إيه؟","الظل"],["الزجاج مادة إيه؟","شفافة"],["الخشب مادة إيه؟","معتمة"],["ضوء مركز بلون واحد اسمه إيه؟","الليزر"]]};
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
else root.AimioSound = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sound","name":"علم الصوت","trigger":"علم صوت","emoji":"🎵","intro":"علم الصوت بيدرس نشأة الصوت من الاهتزاز وانتقاله وخصائصه زي الحدة والعلو، وبيفسر السمع والموسيقى والصدى.","calcExample":"لو صوت قطع 680 مترا في الهواء وسرعته حوالي 340 مترا في الثانية، فالزمن = 680 ÷ 340 = ثانيتان.","concepts":[["نشأة الصوت","الصوت يبدأ باهتزاز جسم","الأوتار والأحبال الصوتية والطبلة بتهتز فبتولد موجات صوتية في الهواء."],["انتقال الصوت","يحتاج وسطا ماديا كالهواء","الصوت بينتقل في الهواء والماء والصلب، ومش بينتقل في الفراغ."],["حدة الصوت","ترتبط بتردد الاهتزاز","التردد الأعلى بيدي صوتا أحد، والأقل بيدي صوتا أغلظ."],["علو الصوت","يرتبط بسعة الموجة وطاقتها","الاهتزاز الأقوى بيدي صوتا أعلى، وبيتقاس بالديسيبل."],["الصدى","انعكاس الصوت عن سطح بعيد","الصدى بيستخدم في قياس أعماق البحار بأجهزة السونار."],["الرنين الصوتي","تضخيم الصوت عند تردد طبيعي","جسم الجيتار بيرن مع الأوتار فبيضخم صوتها ويغنيه."],["نطاق سمع الإنسان","من 20 إلى 20000 هرتز تقريبا","الإنسان بيسمع ترددات بين حوالي 20 و20000 هرتز، وبيقل النطاق مع العمر."],["حماية السمع","الأصوات العالية الطويلة تضر الأذن","سماعات بصوت عال لفترات طويلة ممكن تضعف السمع، فخلي الصوت معتدلا."]],"quiz":[["الصوت بيبدأ بإيه؟","الاهتزاز"],["الصوت بينتقل في الفراغ؟","لا"],["حدة الصوت بترتبط بإيه؟","التردد"],["علو الصوت بيتقاس بإيه؟","الديسيبل"],["انعكاس الصوت عن سطح بعيد اسمه إيه؟","الصدى"],["قياس أعماق البحار بالصدى اسمه إيه؟","السونار"],["أعلى تردد يسمعه الإنسان حوالي كام هرتز؟","20000"],["أقل تردد يسمعه الإنسان حوالي كام هرتز؟","20"],["680 مترا بسرعة 340 الزمن كام ثانية؟","2"],["الأصوات العالية الطويلة بتضر إيه؟","السمع"]]};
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
else root.AimioHeat = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"heat","name":"الحرارة","trigger":"حرارة علم","emoji":"🔥","intro":"الحرارة طاقة بتنتقل بين الأجسام بسبب اختلاف درجات حرارتها، وفهمها بيساعد في الطبخ والعزل والتدفئة والتبريد.","calcExample":"لو جسم حرارته 80 درجة وبرد بمقدار 25 درجة، فحرارته الجديدة = 80 - 25 = 55 درجة.","concepts":[["انتقال الحرارة","من الأسخن إلى الأبرد دائما","الحرارة بتنتقل تلقائيا من الجسم الأسخن للأبرد لحد الاتزان الحراري."],["التوصيل","انتقال الحرارة بالتلامس المباشر","الملعقة المعدنية في الشاي السخن بتسخن بالتوصيل."],["الحمل","انتقال الحرارة بحركة السوائل والغازات","الماء السخن بيطلع لفوق في الحلة والبارد بينزل فبيتوزع التسخين."],["الإشعاع","انتقال الحرارة بموجات دون وسط","حرارة الشمس والمدفأة بتوصلنا بالإشعاع حتى من غير تلامس."],["العزل الحراري","مواد تبطئ انتقال الحرارة","الصوف والفوم والهواء المحبوس عوازل بتقلل فقد الحرارة في البيوت والملابس."],["التمدد والانكماش","الأجسام تتمدد بالحرارة وتنكمش بالبرودة","قضبان السكة الحديد ليها فواصل عشان تتمدد في الصيف من غير ما تتعوج."],["تغيرات الحالة","الانصهار والغليان والتكاثف","التسخين بيصهر الجليد ويغلي الماء، والتبريد بيكثف البخار ويجمد الماء."],["قياس الحرارة","الترمومتر يقيس درجة الحرارة","الترمومترات الرقمية والسائلة بتقيس الحرارة بالدرجة المئوية أو الفهرنهايت."]],"quiz":[["الحرارة بتنتقل من الأسخن إلى إيه؟","الأبرد"],["انتقال الحرارة بالتلامس اسمه إيه؟","التوصيل"],["انتقال الحرارة بحركة السوائل اسمه إيه؟","الحمل"],["حرارة الشمس بتوصلنا بإيه؟","الإشعاع"],["مواد تبطئ انتقال الحرارة اسمها إيه؟","العوازل"],["80 درجة بردت 25 تبقى كام؟","55"],["فواصل قضبان السكة سببها إيه؟","التمدد الحراري"],["تحول الجليد لماء بالتسخين اسمه إيه؟","الانصهار"],["تحول البخار لماء بالتبريد اسمه إيه؟","التكاثف"],["أداة قياس الحرارة اسمها إيه؟","الترمومتر"]]};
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
else root.AimioSmartphones = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"smartphones","name":"الهواتف الذكية","trigger":"هواتف ذكية","emoji":"📱","intro":"أنا مساعد الهواتف الذكية، هساعدك تختار موبايل يناسب استخدامك وتفهم الشاشة والكاميرا والبطارية والمعالج من غير تعقيد.","calcExample":"لو بطارية موبايل 5000 مللي أمبير واستهلاكك 500 في الساعة، نظريًا تكفي 5000 ÷ 500 = 10 ساعات.","concepts":[["الشاشة","ما هو الشاشة؟","سطح العرض، ودقتها ومعدل تحديثها بيأثروا على وضوح الصورة وسلاسة الحركة"],["المعالج","ما هو المعالج؟","شريحة تنفيذ الأوامر وتشغيل التطبيقات والألعاب"],["ذاكرة الوصول العشوائي","ما هو ذاكرة الوصول العشوائي؟","مساحة مؤقتة للتطبيقات المفتوحة، وزيادتها تساعد على التنقل بينها"],["التخزين الداخلي","ما هو التخزين الداخلي؟","مكان حفظ التطبيقات والصور والملفات داخل الهاتف"],["الكاميرا","ما هو الكاميرا؟","تلتقط الصور والفيديو، وجودتها مش بعدد الميجا بكسل بس"],["البطارية","ما هو البطارية؟","مصدر طاقة الهاتف وتقاس غالبًا بالمللي أمبير ساعة"],["الشحن السريع","ما هو الشحن السريع؟","تقنية ترفع نسبة الشحن في وقت أقصر بشاحن وكابل متوافقين"],["مقاومة الماء","ما هو مقاومة الماء؟","تصنيف يوضح تحمل الهاتف للرش أو الغمر بشروط محددة"]],"quiz":[["إيه اللي بيشغل التطبيقات والألعاب؟","المعالج"],["ذاكرة التطبيقات المفتوحة اسمها إيه؟","ذاكرة الوصول العشوائي"],["البطارية بتتقاس غالبًا بإيه؟","مللي أمبير ساعة"],["جودة الكاميرا بعدد الميجا بكسل بس؟","لا"],["الشحن السريع يحتاج إيه متوافق؟","شاحن وكابل"],["مكان حفظ الصور داخل الهاتف؟","التخزين الداخلي"],["معدل تحديث الشاشة يؤثر على إيه؟","سلاسة الحركة"],["تصنيف مقاومة الماء يوضح إيه؟","تحمل الرش أو الغمر بشروط"],["الشاشة الأوضح ترتبط بإيه؟","الدقة"],["أهم حاجة قبل شراء موبايل؟","تحديد الاستخدام والميزانية"]]};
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
else root.AimioLaptops = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"laptops","name":"الحواسيب المحمولة","trigger":"حواسيب محمولة","emoji":"💻","intro":"أنا مساعد الحواسيب المحمولة، هشرح لك اختيار اللابتوب للدراسة والشغل والألعاب والفرق بين المعالج والرام والتخزين.","calcExample":"لو لابتوب سعره 30000 جنيه وهتستخدمه 5 سنين، تكلفته السنوية التقريبية 30000 ÷ 5 = 6000 جنيه.","concepts":[["المعالج","ما هو المعالج؟","ينفذ مهام البرامج ويؤثر بقوة على سرعة الجهاز"],["الرام","ما هو الرام؟","ذاكرة مؤقتة للبرامج المفتوحة في نفس الوقت"],["قرص SSD","ما هو قرص SSD؟","تخزين سريع يقلل وقت فتح النظام والبرامج"],["كارت الشاشة","ما هو كارت الشاشة؟","يعالج الرسوميات والألعاب والتصميم ثلاثي الأبعاد"],["الشاشة","ما هو الشاشة؟","حجمها ودقتها ونوعها يحددوا راحة العين والعمل"],["لوحة المفاتيح","ما هو لوحة المفاتيح؟","وسيلة الإدخال الأساسية وإضاءتها الخلفية مفيدة في الظلام"],["منافذ التوصيل","ما هو منافذ التوصيل؟","فتحات USB وHDMI وغيرها لتوصيل الملحقات والشاشات"],["التبريد","ما هو التبريد؟","مراوح ومشتتات تمنع سخونة المكونات وانخفاض الأداء"]],"quiz":[["أسرع نوع تخزين شائع؟","SSD"],["الرام وظيفتها إيه؟","تشغيل البرامج المفتوحة مؤقتًا"],["الألعاب تحتاج غالبًا إيه قوي؟","كارت الشاشة"],["منفذ توصيل شاشة خارجية شائع؟","HDMI"],["السخونة الزايدة ممكن تعمل إيه؟","تقلل الأداء"],["المعالج مسؤول عن إيه؟","تنفيذ مهام البرامج"],["إضاءة لوحة المفاتيح مفيدة إمتى؟","في الظلام"],["لابتوب الدراسة يركز على إيه؟","بطارية ووزن وسعر مناسب"],["زيادة الرام تساعد في إيه؟","فتح برامج أكتر"],["أول خطوة قبل الشراء؟","تحديد الاستخدام"]]};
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
else root.AimioTablets = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"tablets","name":"الأجهزة اللوحية","trigger":"أجهزة لوحية","emoji":"📲","intro":"أنا مساعد الأجهزة اللوحية، هساعدك تختار تابلت للقراءة والدراسة والرسم والمشاهدة وتفهم القلم والشاشة والتخزين.","calcExample":"لو درس فيديو حجمه 2 جيجا وعندك 20 جيجا فاضية، تقدر تحفظ 20 ÷ 2 = 10 دروس بنفس الحجم.","concepts":[["الشاشة اللمسية","ما هو الشاشة اللمسية؟","تستجيب للمس والقلم وتحدد تجربة القراءة والرسم"],["القلم الرقمي","ما هو القلم الرقمي؟","أداة كتابة ورسم دقيقة وحساسية الضغط مهمة للفنانين"],["الاتصال الخلوي","ما هو الاتصال الخلوي؟","إمكانية تركيب شريحة للإنترنت بعيدًا عن الواي فاي"],["الواي فاي","ما هو الواي فاي؟","اتصال لاسلكي بالإنترنت داخل البيت أو المكتب"],["التخزين","ما هو التخزين؟","مساحة حفظ الكتب والفيديوهات والتطبيقات"],["البطارية","ما هو البطارية؟","تحدد مدة الدراسة والمشاهدة قبل إعادة الشحن"],["لوحة مفاتيح خارجية","ما هو لوحة مفاتيح خارجية؟","تحول التابلت لأداة كتابة أسرع عند الحاجة"],["نظام التشغيل","ما هو نظام التشغيل؟","البرنامج الأساسي الذي يدير التطبيقات والواجهة"]],"quiz":[["أداة الرسم الدقيقة؟","القلم الرقمي"],["الاتصال بالشريحة اسمه إيه؟","الاتصال الخلوي"],["حساسية الضغط مهمة لمين؟","الفنانين"],["الواي فاي يوصل بإيه؟","الإنترنت لاسلكيًا"],["الكتابة الطويلة أسهل بإيه؟","لوحة مفاتيح خارجية"],["مساحة الكتب والفيديو؟","التخزين"],["برنامج إدارة التطبيقات؟","نظام التشغيل"],["تابلت القراءة يحتاج شاشة إيه؟","مريحة للعين"],["البطارية تحدد إيه؟","مدة الاستخدام قبل الشحن"],["قبل الشراء تحدد إيه؟","الاستخدام الأساسي"]]};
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
else root.AimioSmartwatches = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"smartwatches","name":"الساعات الذكية","trigger":"ساعات ذكية","emoji":"⌚","intro":"أنا مساعد الساعات الذكية، هشرح لك تتبع الرياضة والنوم والنبض والإشعارات واختيار ساعة تناسب موبايلك.","calcExample":"لو مشيت 8000 خطوة وهدفك 10000، أنجزت 8000 ÷ 10000 × 100 = 80٪ من الهدف.","concepts":[["مستشعر النبض","ما هو مستشعر النبض؟","يقيس نبض القلب من المعصم باستخدام الضوء غالبًا"],["تتبع النوم","ما هو تتبع النوم؟","يرصد مدة النوم ومراحله بصورة تقديرية"],["GPS","ما هو GPS؟","يحدد الموقع والمسافة في الجري والمشي الخارجي"],["الإشعارات","ما هو الإشعارات؟","تنبيهات المكالمات والرسائل تظهر على الساعة"],["مقاومة الماء","ما هو مقاومة الماء؟","توضح إمكانية السباحة أو تحمل الرش حسب التصنيف"],["حزام الساعة","ما هو حزام الساعة؟","يؤثر على الراحة وثبات القياس على المعصم"],["البطارية","ما هو البطارية؟","مدة التشغيل تختلف حسب الشاشة والمستشعرات"],["تتبع الرياضة","ما هو تتبع الرياضة؟","يسجل النشاط والسعرات والمسافة بصورة تقديرية"]],"quiz":[["قياس النبض من المعصم بإيه؟","مستشعر النبض"],["تحديد مسافة الجري الخارجي؟","GPS"],["تتبع النوم دقيق طبيًا تمامًا؟","لا، تقديري"],["تنبيهات الرسائل اسمها إيه؟","الإشعارات"],["السباحة تحتاج التأكد من إيه؟","مقاومة الماء"],["ثبات القياس يتأثر بإيه؟","حزام الساعة وربطه"],["السعرات المحسوبة دقيقة تمامًا؟","لا، تقديرية"],["توافق الساعة يتراجع مع إيه؟","الموبايل ونظام تشغيله"],["البطارية تتأثر بإيه؟","الشاشة والمستشعرات"],["هدف الخطوات يقاس بإيه؟","عدد الخطوات"]]};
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
else root.AimioHeadphones = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"headphones","name":"السماعات","trigger":"سماعات","emoji":"🎧","intro":"أنا مساعد السماعات، هساعدك تختار سماعة للموسيقى والمكالمات والألعاب وتفهم إلغاء الضوضاء والبلوتوث والراحة.","calcExample":"لو سماعة بطاريتها 30 ساعة وبتسمع 3 ساعات يوميًا، تكفي تقريبًا 30 ÷ 3 = 10 أيام.","concepts":[["إلغاء الضوضاء النشط","ما هو إلغاء الضوضاء النشط؟","ميكروفونات تلتقط الضوضاء وتولد موجة معاكسة لتقليلها"],["البلوتوث","ما هو البلوتوث؟","اتصال لاسلكي قصير المدى بالموبايل والكمبيوتر"],["المحرك الصوتي","ما هو المحرك الصوتي؟","الجزء الذي يحول الإشارة الكهربائية إلى صوت"],["الميكروفون","ما هو الميكروفون؟","يلتقط صوتك للمكالمات والتسجيل"],["علبة الشحن","ما هو علبة الشحن؟","تحفظ السماعات الصغيرة وتشحنها عدة مرات"],["مقاومة العرق","ما هو مقاومة العرق؟","تصنيف يوضح تحمل الرطوبة أثناء الرياضة"],["زمن التأخير","ما هو زمن التأخير؟","تأخر الصوت عن الصورة ويهم في الألعاب والفيديو"],["وسائد الأذن","ما هو وسائد الأذن؟","تؤثر على الراحة والعزل في السماعات الكبيرة"]],"quiz":[["تقنية تقليل ضوضاء الشارع؟","إلغاء الضوضاء النشط"],["الاتصال اللاسلكي القصير؟","البلوتوث"],["تحويل الإشارة لصوت يتم بإيه؟","المحرك الصوتي"],["المكالمات تحتاج إيه؟","الميكروفون"],["علبة السماعات الصغيرة تعمل إيه؟","تحفظ وتشحن"],["تأخر الصوت عن الصورة اسمه إيه؟","زمن التأخير"],["الرياضة تحتاج مقاومة إيه؟","العرق والرطوبة"],["راحة السماعة الكبيرة تتأثر بإيه؟","وسائد الأذن"],["سماعة الألعاب يهمها إيه؟","زمن تأخير قليل"],["قبل الشراء تجرب إيه؟","الراحة على الأذن"]]};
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
else root.AimioDigitalcameras = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"digitalcameras","name":"الكاميرات الرقمية","trigger":"كاميرات رقمية","emoji":"📷","intro":"أنا مساعد الكاميرات الرقمية، هشرح لك العدسات والمستشعر والتعريض واختيار كاميرا للصور والفيديو.","calcExample":"لو صورت 200 صورة حجم الواحدة 10 ميجا، المساحة المطلوبة 200 × 10 = 2000 ميجا تقريبًا.","concepts":[["المستشعر","ما هو المستشعر؟","يلتقط الضوء ويحوله إلى صورة رقمية"],["العدسة","ما هو العدسة؟","تجمع الضوء وتحدد زاوية الرؤية والتقريب"],["فتحة العدسة","ما هو فتحة العدسة؟","تتحكم في كمية الضوء وعمق الميدان"],["سرعة الغالق","ما هو سرعة الغالق؟","مدة تعرض المستشعر للضوء وتؤثر على تجميد الحركة"],["حساسية ISO","ما هو حساسية ISO؟","تضخيم إشارة المستشعر في الإضاءة الضعيفة مع ضوضاء محتملة"],["التركيز التلقائي","ما هو التركيز التلقائي؟","يضبط وضوح الهدف تلقائيًا"],["مثبت الصورة","ما هو مثبت الصورة؟","يقلل اهتزاز اليد في الصور والفيديو"],["صيغة RAW","ما هو صيغة RAW؟","ملف صورة بمعلومات أكثر للتعديل الاحترافي"]],"quiz":[["الجزء الملتقط للضوء؟","المستشعر"],["زاوية الرؤية تحددها إيه؟","العدسة"],["تجميد الحركة يرتبط بإيه؟","سرعة الغالق"],["الإضاءة الضعيفة نرفع إيه بحذر؟","ISO"],["عمق الميدان يتأثر بإيه؟","فتحة العدسة"],["وضوح الهدف تلقائيًا اسمه إيه؟","التركيز التلقائي"],["تقليل اهتزاز اليد؟","مثبت الصورة"],["ملف التعديل الاحترافي؟","RAW"],["زيادة ISO قد تسبب إيه؟","ضوضاء"],["العدسة الواسعة تناسب إيه؟","المناظر والأماكن الضيقة"]]};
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
else root.AimioPrinters = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"printers","name":"الطابعات","trigger":"طابعات","emoji":"🖨️","intro":"أنا مساعد الطابعات، هساعدك تختار طابعة للبيت أو المكتب وتفهم الحبر والليزر والطباعة على الوجهين.","calcExample":"لو هتطبع 600 صفحة وتكلفة الصفحة جنيه، التكلفة 600 × 1 = 600 جنيه.","concepts":[["طابعة الحبر","ما هو طابعة الحبر؟","ترش قطرات حبر وتناسب الصور والاستخدام المنزلي"],["طابعة الليزر","ما هو طابعة الليزر؟","تستخدم مسحوق حبر وحرارة وتناسب النصوص بكميات كبيرة"],["الدقة DPI","ما هو الدقة DPI؟","عدد النقاط في البوصة ويؤثر على وضوح الطباعة"],["الطباعة على الوجهين","ما هو الطباعة على الوجهين؟","طباعة وجهي الورقة لتوفير الورق"],["درج الورق","ما هو درج الورق؟","مكان وضع الورق وسعته تحدد مرات التعبئة"],["الاتصال اللاسلكي","ما هو الاتصال اللاسلكي؟","الطباعة من الموبايل والكمبيوتر عبر الشبكة"],["خرطوشة الحبر","ما هو خرطوشة الحبر؟","وعاء الحبر القابل للاستبدال أو التعبئة"],["سرعة الطباعة","ما هو سرعة الطباعة؟","عدد الصفحات في الدقيقة غالبًا"]],"quiz":[["طابعة النصوص الكثيرة؟","الليزر"],["طابعة الصور المنزلية غالبًا؟","الحبر"],["DPI تعني إيه؟","نقاط في البوصة"],["توفير الورق يتم بإيه؟","الطباعة على الوجهين"],["الطباعة من الموبايل تحتاج إيه؟","اتصال لاسلكي متوافق"],["سرعة الطباعة تقاس بإيه؟","صفحات في الدقيقة"],["وعاء الحبر اسمه إيه؟","خرطوشة"],["سعة درج الورق تؤثر على إيه؟","مرات التعبئة"],["قبل الشراء تحسب إيه؟","تكلفة الصفحة"],["الليزر يستخدم إيه؟","مسحوق حبر وحرارة"]]};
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
else root.AimioScanners = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"scanners","name":"الماسحات الضوئية","trigger":"ماسحات ضوئية","emoji":"📄","intro":"أنا مساعد الماسحات الضوئية، هشرح لك مسح المستندات والصور وتحويلها لملفات واضحة قابلة للبحث.","calcExample":"لو هتمسح 120 صفحة وسرعة الماسح 20 صفحة في الدقيقة، الوقت 120 ÷ 20 = 6 دقائق.","concepts":[["المسح الضوئي","ما هو المسح الضوئي؟","تحويل الورق أو الصورة إلى ملف رقمي"],["الدقة DPI","ما هو الدقة DPI؟","عدد النقاط في البوصة ويؤثر على وضوح التفاصيل"],["وحدة التغذية ADF","ما هو وحدة التغذية ADF؟","تسحب عدة أوراق تلقائيًا للمسح المتتابع"],["التعرف الضوئي OCR","ما هو التعرف الضوئي OCR؟","تحويل صورة النص إلى نص قابل للبحث والتعديل"],["المسح على الوجهين","ما هو المسح على الوجهين؟","مسح وجهي الورقة في مرور واحد أو مرورين"],["صيغة PDF","ما هو صيغة PDF؟","صيغة شائعة لحفظ المستندات ومشاركتها"],["الماسح المسطح","ما هو الماسح المسطح؟","سطح زجاجي مناسب للكتب والصور الحساسة"],["عمق اللون","ما هو عمق اللون؟","عدد درجات اللون التي يلتقطها الماسح"]],"quiz":[["تحويل الورق لملف اسمه إيه؟","المسح الضوئي"],["النص القابل للبحث يتم بإيه؟","OCR"],["سحب أوراق كتير تلقائيًا؟","وحدة التغذية ADF"],["وضوح التفاصيل يرتبط بإيه؟","الدقة DPI"],["صيغة المستندات الشائعة؟","PDF"],["الكتب تناسب ماسح إيه؟","المسطح"],["مسح وجهي الورقة اسمه إيه؟","المسح على الوجهين"],["درجات اللون اسمها إيه؟","عمق اللون"],["دقة أعلى تعني ملف إيه غالبًا؟","أكبر حجمًا"],["تنظيف الزجاج يقلل إيه؟","الخطوط والبقع"]]};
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
else root.AimioMonitors = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"monitors","name":"الشاشات","trigger":"شاشات كمبيوتر","emoji":"🖥️","intro":"أنا مساعد شاشات الكمبيوتر، هساعدك تختار شاشة للشغل والألعاب والتصميم وتفهم الدقة والتردد ونوع اللوحة.","calcExample":"لو شاشة عرضها 1920 وارتفاعها 1080، عدد البكسلات 1920 × 1080 = 2073600 بكسل.","concepts":[["الدقة","ما هو الدقة؟","عدد البكسلات أفقيًا ورأسيًا ويحدد وضوح التفاصيل"],["معدل التحديث","ما هو معدل التحديث؟","عدد مرات تحديث الصورة في الثانية ويقاس بالهرتز"],["زمن الاستجابة","ما هو زمن الاستجابة؟","سرعة تغير البكسل ويهم في الألعاب السريعة"],["لوحة IPS","ما هو لوحة IPS؟","زوايا رؤية وألوان جيدة غالبًا للعمل والتصميم"],["لوحة VA","ما هو لوحة VA؟","تباين عالٍ وسواد أعمق غالبًا"],["السطوع","ما هو السطوع؟","قوة إضاءة الشاشة وتقاس بالنت"],["نسبة العرض","ما هو نسبة العرض؟","علاقة العرض بالارتفاع مثل 16:9"],["منفذ HDMI","ما هو منفذ HDMI؟","ينقل الصورة والصوت رقميًا من الجهاز للشاشة"]],"quiz":[["عدد البكسلات اسمه إيه؟","الدقة"],["تحديث الصورة يقاس بإيه؟","الهرتز"],["الألعاب السريعة يهمها إيه؟","معدل تحديث عالٍ وزمن استجابة قليل"],["لوحة الألوان وزوايا الرؤية؟","IPS"],["التباين العالي غالبًا في إيه؟","VA"],["سطوع الشاشة يقاس بإيه؟","النت"],["نسبة 16:9 تعني إيه؟","علاقة العرض بالارتفاع"],["نقل الصورة والصوت رقميًا؟","HDMI"],["شاشة التصميم يهمها إيه؟","دقة الألوان"],["حجم الشاشة يقاس بإيه؟","القطر بالبوصة"]]};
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
else root.AimioComputermouse = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"computermouse","name":"فأرة الحاسوب","trigger":"فأرة حاسوب","emoji":"🖱️","intro":"أنا مساعد فأرة الحاسوب، هشرح لك أنواع الماوس وحساسيته وأزراره واختياره للشغل والألعاب والراحة.","calcExample":"لو حساسية الماوس 800 DPI وحركته بوصة واحدة، المؤشر يتحرك 800 نقطة تقريبًا.","concepts":[["المستشعر البصري","ما هو المستشعر البصري؟","يتتبع حركة الماوس بالضوء على السطح"],["حساسية DPI","ما هو حساسية DPI؟","عدد النقاط لكل بوصة وتحدد سرعة حركة المؤشر"],["عجلة التمرير","ما هو عجلة التمرير؟","لتحريك الصفحات والمستندات لأعلى وأسفل"],["الأزرار الجانبية","ما هو الأزرار الجانبية؟","اختصارات إضافية للتنقل أو أوامر الألعاب"],["الماوس اللاسلكي","ما هو الماوس اللاسلكي؟","يعمل بالبلوتوث أو مستقبل USB صغير"],["الماوس العمودي","ما هو الماوس العمودي؟","تصميم يقلل التواء المعصم لبعض المستخدمين"],["معدل الاقتراع","ما هو معدل الاقتراع؟","عدد مرات إرسال الحركة للكمبيوتر في الثانية"],["سطح الماوس","ما هو سطح الماوس؟","وسادة تحسن الانزلاق ودقة التتبع"]],"quiz":[["تتبع الحركة بالضوء اسمه إيه؟","المستشعر البصري"],["سرعة المؤشر ترتبط بإيه؟","DPI"],["تحريك الصفحة يتم بإيه؟","عجلة التمرير"],["أزرار إضافية مكانها فين غالبًا؟","الجانب"],["الماوس اللاسلكي يتصل بإيه؟","بلوتوث أو مستقبل USB"],["تصميم راحة المعصم؟","الماوس العمودي"],["إرسال الحركة في الثانية اسمه إيه؟","معدل الاقتراع"],["الوسادة تحت الماوس اسمها إيه؟","سطح الماوس"],["DPI عالٍ يعني مؤشر إيه؟","أسرع"],["اختيار الماوس يراعي إيه؟","حجم اليد والراحة"]]};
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
else root.AimioUsbstorage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"usbstorage","name":"وحدات التخزين المحمولة","trigger":"وحدات تخزين","emoji":"💾","intro":"أنا مساعد وحدات التخزين المحمولة، هشرح لك الفلاشة وكروت الذاكرة والهارد الخارجي وسرعات النقل والتهيئة.","calcExample":"لو هتنقل 60 جيجا بسرعة 20 ميجا في الثانية، الوقت تقريبًا 60000 ÷ 20 = 3000 ثانية أي 50 دقيقة.","concepts":[["الفلاشة USB","ما هو الفلاشة USB؟","وحدة تخزين صغيرة توصل بمنفذ USB لنقل الملفات"],["كارت الذاكرة","ما هو كارت الذاكرة؟","بطاقة صغيرة لتوسيع تخزين الكاميرات والموبايلات"],["الهارد الخارجي","ما هو الهارد الخارجي؟","وحدة تخزين كبيرة محمولة للنسخ الاحتياطي"],["سرعة النقل","ما هو سرعة النقل؟","كمية البيانات المنقولة في الثانية"],["التهيئة","ما هو التهيئة؟","تجهيز وحدة التخزين بنظام ملفات وقد تمحو البيانات"],["نظام الملفات","ما هو نظام الملفات؟","طريقة تنظيم الملفات مثل exFAT وNTFS"],["الإخراج الآمن","ما هو الإخراج الآمن؟","فصل الوحدة بعد إنهاء الكتابة لتقليل تلف الملفات"],["التشفير","ما هو التشفير؟","حماية البيانات بكلمة مرور أو مفتاح"]],"quiz":[["وحدة USB الصغيرة اسمها إيه؟","الفلاشة"],["توسيع تخزين الكاميرا بإيه؟","كارت الذاكرة"],["النسخ الكبير المحمول؟","الهارد الخارجي"],["التهيئة ممكن تعمل إيه؟","تمحو البيانات"],["تنظيم الملفات اسمه إيه؟","نظام الملفات"],["فصل الوحدة بأمان اسمه إيه؟","الإخراج الآمن"],["حماية البيانات بكلمة مرور؟","التشفير"],["سرعة النقل تقاس بإيه؟","بيانات في الثانية"],["ملفات أكبر من 4 جيجا تحتاج إيه؟","نظام ملفات مناسب مثل exFAT"],["قبل التهيئة تعمل إيه؟","نسخة احتياطية"]]};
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
else root.AimioHarddrives = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"harddrives","name":"الأقراص الصلبة وSSD","trigger":"أقراص صلبة","emoji":"🗄️","intro":"أنا مساعد الأقراص الصلبة وSSD، هشرح لك الفرق بين HDD وSSD والسعة والسرعة وعمر التخزين.","calcExample":"لو قرص 1000 جيجا واستخدمت 750، المتبقي 1000 − 750 = 250 جيجا.","concepts":[["HDD","ما هو HDD؟","قرص ميكانيكي بأطباق دوارة وسعة كبيرة بسعر أقل غالبًا"],["SSD","ما هو SSD؟","تخزين إلكتروني بلا أجزاء متحركة وأسرع في الفتح والنقل"],["السعة","ما هو السعة؟","حجم البيانات الذي يستوعبه القرص"],["سرعة القراءة","ما هو سرعة القراءة؟","سرعة جلب البيانات من القرص"],["سرعة الكتابة","ما هو سرعة الكتابة؟","سرعة حفظ البيانات على القرص"],["واجهة SATA","ما هو واجهة SATA؟","وصلة شائعة للأقراص التقليدية وبعض SSD"],["واجهة NVMe","ما هو واجهة NVMe؟","اتصال سريع لأقراص SSD الحديثة عبر PCIe"],["النسخ الاحتياطي","ما هو النسخ الاحتياطي؟","نسخة إضافية تحمي من تلف القرص"]],"quiz":[["القرص الميكانيكي اسمه إيه؟","HDD"],["الأسرع غالبًا؟","SSD"],["حجم البيانات اسمه إيه؟","السعة"],["جلب البيانات اسمه إيه؟","القراءة"],["حفظ البيانات اسمه إيه؟","الكتابة"],["وصلة الأقراص التقليدية؟","SATA"],["SSD الحديث السريع؟","NVMe"],["الحماية من تلف القرص؟","النسخ الاحتياطي"],["SSD فيه أجزاء متحركة؟","لا"],["النظام أسرع على إيه؟","SSD"]]};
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
else root.AimioRam = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"ram","name":"ذاكرة رام","trigger":"ذاكرة رام","emoji":"🧩","intro":"أنا مساعد ذاكرة الرام، هشرح لك دورها في سرعة الكمبيوتر واختيار السعة والتردد والتوافق مع اللوحة الأم.","calcExample":"لو برامجك بتستخدم 10 جيجا وعندك رام 16، المتبقي تقريبًا 16 − 10 = 6 جيجا.","concepts":[["الذاكرة المؤقتة","ما هو الذاكرة المؤقتة؟","تحفظ بيانات البرامج أثناء التشغيل وتفقدها عند إطفاء الجهاز"],["السعة","ما هو السعة؟","حجم الرام بالجيجا ويحدد عدد البرامج المفتوحة براحة"],["التردد","ما هو التردد؟","سرعة عمل الرام ويقاس بالميجا هرتز"],["DDR","ما هو DDR؟","جيل ذاكرة الرام مثل DDR4 وDDR5"],["القناة المزدوجة","ما هو القناة المزدوجة؟","استخدام قطعتين لتحسين عرض نقل البيانات"],["زمن التأخير","ما هو زمن التأخير؟","وقت استجابة الرام للأوامر"],["التوافق","ما هو التوافق؟","مطابقة جيل الرام وترددها للوحة والمعالج"],["الذاكرة الافتراضية","ما هو الذاكرة الافتراضية؟","استخدام جزء من التخزين عند امتلاء الرام"]],"quiz":[["بيانات الرام تروح إمتى؟","عند إطفاء الجهاز"],["حجم الرام يقاس بإيه؟","الجيجا"],["سرعة الرام اسمها إيه؟","التردد"],["جيل الرام يرمز له بإيه؟","DDR"],["قطعتين لتحسين النقل؟","القناة المزدوجة"],["استجابة الرام اسمها إيه؟","زمن التأخير"],["قبل الشراء تراجع إيه؟","التوافق"],["امتلاء الرام يستخدم إيه؟","الذاكرة الافتراضية"],["رام أكتر تساعد في إيه؟","برامج مفتوحة أكتر"],["DDR5 تركب مكان DDR4؟","لا"]]};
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
else root.AimioProcessors = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"processors","name":"المعالجات","trigger":"معالجات","emoji":"⚙️","intro":"أنا مساعد المعالجات، هشرح لك الأنوية والتردد والكاش واختيار CPU للشغل والألعاب والتصميم.","calcExample":"لو معالج 8 أنوية وبرنامج بيستخدم 4 أنوية، بيستخدم 4 ÷ 8 × 100 = 50٪ من الأنوية.","concepts":[["النواة","ما هو النواة؟","وحدة تنفيذ داخل المعالج تستطيع معالجة مهام"],["الخيط","ما هو الخيط؟","مسار تنفيذ يساعد النواة على إدارة مهام متزامنة"],["التردد","ما هو التردد؟","سرعة دورات المعالج ويقاس بالجيجا هرتز"],["ذاكرة الكاش","ما هو ذاكرة الكاش؟","ذاكرة صغيرة سريعة قريبة من الأنوية"],["المعالج الرسومي المدمج","ما هو المعالج الرسومي المدمج؟","جزء لعرض الرسوميات دون كارت منفصل"],["استهلاك الطاقة","ما هو استهلاك الطاقة؟","الحرارة والطاقة التي يحتاجها المعالج والتبريد"],["المقبس","ما هو المقبس؟","مكان تركيب المعالج على اللوحة الأم"],["كسر السرعة","ما هو كسر السرعة؟","رفع التردد فوق الرسمي مع مخاطر حرارة واستقرار"]],"quiz":[["وحدة التنفيذ داخل CPU؟","النواة"],["مسار التنفيذ اسمه إيه؟","الخيط"],["سرعة الدورات تقاس بإيه؟","الجيجا هرتز"],["الذاكرة السريعة القريبة؟","الكاش"],["عرض بدون كارت منفصل؟","المعالج الرسومي المدمج"],["تركيب المعالج على اللوحة؟","المقبس"],["رفع التردد فوق الرسمي؟","كسر السرعة"],["أنوية أكتر تفيد إيه؟","مهام متوازية"],["الحرارة تحتاج إيه؟","تبريد مناسب"],["توافق المعالج يراجع مع إيه؟","اللوحة الأم"]]};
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
else root.AimioGraphicscards = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"graphicscards","name":"كروت الشاشة","trigger":"كروت شاشة","emoji":"🎮","intro":"أنا مساعد كروت الشاشة، هشرح لك GPU وذاكرة الفيديو واختيار كارت للألعاب والمونتاج والتصميم ثلاثي الأبعاد.","calcExample":"لو لعبة شغالة 120 إطار في الثانية وشاشة 60 هرتز، الشاشة تعرض 60 إطارًا في الثانية كحد أقصى.","concepts":[["GPU","ما هو GPU؟","شريحة معالجة الرسوميات والحسابات المتوازية"],["ذاكرة الفيديو VRAM","ما هو ذاكرة الفيديو VRAM؟","ذاكرة الكارت للخامات والإطارات"],["الإطارات FPS","ما هو الإطارات FPS؟","عدد الصور المعروضة في الثانية"],["الدقة","ما هو الدقة؟","وضوح الصورة وزيادتها ترفع الحمل على الكارت"],["تتبع الأشعة","ما هو تتبع الأشعة؟","محاكاة واقعية للضوء والانعكاسات"],["التبريد","ما هو التبريد؟","مراوح ومشتتات تتحكم في حرارة الكارت"],["منفذ العرض","ما هو منفذ العرض؟","HDMI أو DisplayPort لتوصيل الشاشة"],["مزود الطاقة","ما هو مزود الطاقة؟","يجب أن يكفي استهلاك الكارت وباقي الجهاز"]],"quiz":[["شريحة الرسوميات اسمها إيه؟","GPU"],["ذاكرة الكارت اسمها إيه؟","VRAM"],["صور في الثانية اسمها إيه؟","FPS"],["زيادة الدقة تعمل إيه؟","ترفع الحمل"],["واقعية الضوء والانعكاس؟","تتبع الأشعة"],["حرارة الكارت يتحكم فيها إيه؟","التبريد"],["توصيل الشاشة بإيه؟","HDMI أو DisplayPort"],["طاقة الكارت من إيه؟","مزود الطاقة"],["الخامات العالية تحتاج إيه؟","VRAM أكثر"],["قبل الشراء تراجع إيه؟","الطاقة وحجم الكيسة"]]};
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
else root.AimioMotherboards = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"motherboards","name":"اللوحات الأم","trigger":"لوحات أم","emoji":"🔌","intro":"أنا مساعد اللوحات الأم، هشرح لك دورها في توصيل المكونات واختيار المقبس والمنافذ وحجم اللوحة.","calcExample":"لو لوحة فيها 4 أماكن رام وركبت قطعتين، المتبقي 4 − 2 = مكانان للتوسعة.","concepts":[["المقبس","ما هو المقبس؟","مكان تركيب المعالج ويحدد التوافق"],["شريحة اللوحة","ما هو شريحة اللوحة؟","تنظم الاتصال بين المعالج والمكونات"],["أماكن الرام","ما هو أماكن الرام؟","فتحات تركيب ذاكرة الوصول العشوائي"],["منفذ PCIe","ما هو منفذ PCIe؟","لتركيب كارت الشاشة وبطاقات التوسعة"],["منافذ SATA","ما هو منافذ SATA؟","لتوصيل أقراص التخزين التقليدية"],["فتحة M.2","ما هو فتحة M.2؟","لتركيب أقراص SSD الحديثة"],["البيوس UEFI","ما هو البيوس UEFI؟","برنامج بدء التشغيل وإعدادات العتاد"],["حجم اللوحة","ما هو حجم اللوحة؟","قياس مثل ATX وMicro-ATX يناسب الكيسة"]],"quiz":[["مكان المعالج اسمه إيه؟","المقبس"],["تنظيم اتصال المكونات؟","شريحة اللوحة"],["تركيب الرام فين؟","أماكن الرام"],["كارت الشاشة يركب فين؟","PCIe"],["الأقراص التقليدية توصل بإيه؟","SATA"],["SSD الحديث يركب فين؟","M.2"],["إعدادات العتاد عند البدء؟","UEFI"],["ATX يعني إيه؟","حجم لوحة"],["توافق اللوحة يبدأ بإيه؟","المعالج"],["حجم الكيسة يحدد إيه؟","حجم اللوحة المناسب"]]};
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
else root.AimioOperatingsystems = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"operatingsystems","name":"أنظمة التشغيل","trigger":"أنظمة تشغيل","emoji":"🧠","intro":"أنا مساعد أنظمة التشغيل، هشرح لك إزاي النظام يدير الجهاز والتطبيقات والملفات والأمان والتحديثات.","calcExample":"لو تحديث حجمه 2 جيجا وسرعة النت 10 ميجا في الثانية، الوقت تقريبًا 2000 ÷ 10 = 200 ثانية.","concepts":[["النواة","ما هو النواة؟","قلب النظام الذي يتواصل مع العتاد"],["واجهة المستخدم","ما هو واجهة المستخدم؟","الشاشات والقوائم التي تتعامل معها"],["إدارة الملفات","ما هو إدارة الملفات؟","تنظيم المجلدات والملفات والبحث عنها"],["التطبيقات","ما هو التطبيقات؟","برامج تعمل فوق نظام التشغيل"],["التحديثات","ما هو التحديثات؟","إصلاحات أمان وتحسينات وميزات جديدة"],["الأذونات","ما هو الأذونات؟","سماح التطبيق بالوصول للكاميرا أو الموقع وغيره"],["حساب المستخدم","ما هو حساب المستخدم؟","مساحة وإعدادات منفصلة لكل شخص"],["برامج التعريف","ما هو برامج التعريف؟","وسيط يعرّف النظام على العتاد"]],"quiz":[["قلب النظام اسمه إيه؟","النواة"],["القوائم والشاشات اسمها إيه؟","واجهة المستخدم"],["تنظيم المجلدات اسمه إيه؟","إدارة الملفات"],["إصلاحات الأمان تأتي في إيه؟","التحديثات"],["وصول التطبيق للكاميرا يحتاج إيه؟","إذن"],["إعدادات منفصلة لكل شخص؟","حساب المستخدم"],["تعريف العتاد للنظام؟","برامج التعريف"],["البرامج تعمل فوق إيه؟","نظام التشغيل"],["تأجيل التحديثات الأمنية خطر؟","نعم"],["قبل تغيير النظام تعمل إيه؟","نسخة احتياطية"]]};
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
else root.AimioWindowsos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"windowsos","name":"ويندوز","trigger":"ويندوز","emoji":"🪟","intro":"أنا مساعد ويندوز، هساعدك في الإعدادات والملفات والاختصارات والتحديثات وحل المشكلات الشائعة بهدوء.","calcExample":"لو عندك 5 مجلدات في كل واحد 20 ملف، العدد الكلي 5 × 20 = 100 ملف.","concepts":[["قائمة ابدأ","ما هو قائمة ابدأ؟","مدخل البرامج والإعدادات والبحث"],["مستكشف الملفات","ما هو مستكشف الملفات؟","أداة تصفح المجلدات والملفات"],["شريط المهام","ما هو شريط المهام؟","مكان البرامج المفتوحة والمثبتة والساعة"],["الإعدادات","ما هو الإعدادات؟","التحكم في النظام والشبكة والحسابات"],["تحديث ويندوز","ما هو تحديث ويندوز؟","تنزيل إصلاحات الأمان والتحسينات"],["مدير المهام","ما هو مدير المهام؟","يراقب البرامج واستهلاك المعالج والرام"],["سلة المحذوفات","ما هو سلة المحذوفات؟","مكان مؤقت للملفات المحذوفة قبل حذفها نهائيًا"],["نقطة الاستعادة","ما هو نقطة الاستعادة؟","حالة نظام يمكن الرجوع لها عند المشكلات"]],"quiz":[["مدخل البرامج والبحث؟","قائمة ابدأ"],["تصفح المجلدات بإيه؟","مستكشف الملفات"],["البرامج المفتوحة تظهر فين؟","شريط المهام"],["إصلاحات الأمان منين؟","تحديث ويندوز"],["مراقبة استهلاك الرام؟","مدير المهام"],["الملفات المحذوفة مؤقتًا فين؟","سلة المحذوفات"],["الرجوع لحالة نظام سابقة؟","نقطة الاستعادة"],["التحكم في الشبكة منين؟","الإعدادات"],["اختصار النسخ إيه؟","Ctrl+C"],["اختصار اللصق إيه؟","Ctrl+V"]]};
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
else root.AimioLinuxos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"linuxos","name":"لينكس","trigger":"لينكس","emoji":"🐧","intro":"أنا مساعد لينكس، هشرح لك التوزيعات والطرفية والحزم والأذونات واختيار نظام مناسب لجهازك.","calcExample":"لو ملف 900 ميجا وسرعة التنزيل 30 ميجا في الثانية، الوقت 900 ÷ 30 = 30 ثانية.","concepts":[["التوزيعة","ما هو التوزيعة؟","نسخة لينكس بواجهة وبرامج وإعدادات معينة"],["الطرفية","ما هو الطرفية؟","واجهة كتابة أوامر للتحكم في النظام"],["مدير الحزم","ما هو مدير الحزم؟","أداة تثبيت البرامج وتحديثها وإزالتها"],["الأذونات","ما هو الأذونات؟","قواعد قراءة وكتابة وتنفيذ الملفات"],["المستخدم الجذر","ما هو المستخدم الجذر؟","حساب صلاحيات كاملة يستخدم بحذر"],["الواجهة الرسومية","ما هو الواجهة الرسومية؟","بيئة سطح مكتب بالنوافذ والقوائم"],["المستودع","ما هو المستودع؟","مصدر موثوق لحزم البرامج"],["النواة","ما هو النواة؟","قلب لينكس الذي يدير العتاد والعمليات"]],"quiz":[["نسخة لينكس اسمها إيه؟","التوزيعة"],["كتابة الأوامر فين؟","الطرفية"],["تثبيت البرامج بإيه؟","مدير الحزم"],["قراءة وكتابة الملفات تحكمها إيه؟","الأذونات"],["صلاحيات كاملة لحساب إيه؟","الجذر"],["سطح المكتب اسمه إيه؟","الواجهة الرسومية"],["مصدر الحزم الموثوق؟","المستودع"],["قلب لينكس اسمه إيه؟","النواة"],["أمر عرض المجلد الحالي؟","pwd"],["استخدام الجذر يكون إزاي؟","بحذر"]]};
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
else root.AimioAndroidos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"androidos","name":"أندرويد","trigger":"أندرويد","emoji":"🤖","intro":"أنا مساعد أندرويد، هساعدك في الإعدادات والتطبيقات والأذونات والبطارية والتحديثات على موبايلك.","calcExample":"لو تطبيق بيستهلك 15٪ بطارية من 100٪، المتبقي 100 − 15 = 85٪.","concepts":[["متجر التطبيقات","ما هو متجر التطبيقات؟","مكان تنزيل التطبيقات وتحديثها"],["الأذونات","ما هو الأذونات؟","تحكم وصول التطبيق للكاميرا والموقع والملفات"],["الإشعارات","ما هو الإشعارات؟","تنبيهات التطبيقات التي يمكن تخصيصها"],["الويدجت","ما هو الويدجت؟","عنصر صغير على الشاشة لعرض معلومة أو اختصار"],["وضع توفير البطارية","ما هو وضع توفير البطارية؟","يقلل نشاط الخلفية لإطالة التشغيل"],["التحديث الأمني","ما هو التحديث الأمني؟","إصلاح ثغرات وتحسين حماية الجهاز"],["الحساب","ما هو الحساب؟","يربط التطبيقات والنسخ الاحتياطي والخدمات"],["التخزين","ما هو التخزين؟","مساحة التطبيقات والصور والملفات"]],"quiz":[["تنزيل التطبيقات منين؟","متجر التطبيقات"],["وصول التطبيق للموقع يحتاج إيه؟","إذن"],["تنبيهات التطبيقات اسمها إيه؟","الإشعارات"],["عنصر الشاشة الصغير؟","الويدجت"],["إطالة البطارية بوضع إيه؟","توفير البطارية"],["إصلاح الثغرات اسمه إيه؟","التحديث الأمني"],["ربط النسخ الاحتياطي بإيه؟","الحساب"],["مساحة الصور والتطبيقات؟","التخزين"],["تطبيق مجهول المصدر خطر؟","نعم"],["مراجعة الأذونات مهمة ليه؟","حماية الخصوصية"]]};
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
else root.AimioIos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"ios","name":"نظام آيفون iOS","trigger":"نظام آيفون","emoji":"🍎","intro":"أنا مساعد نظام آيفون، هشرح لك الإعدادات والتطبيقات والخصوصية والتحديثات والنسخ الاحتياطي ببساطة.","calcExample":"لو صورك 3000 صورة ومسحت 500، المتبقي 3000 − 500 = 2500 صورة.","concepts":[["متجر التطبيقات","ما هو متجر التطبيقات؟","مكان تنزيل التطبيقات وتحديثها على آيفون"],["مركز التحكم","ما هو مركز التحكم؟","اختصارات سريعة للواي فاي والسطوع وغيره"],["الإشعارات","ما هو الإشعارات؟","تنبيهات التطبيقات مع أوضاع تركيز للتقليل"],["الخصوصية","ما هو الخصوصية؟","إعدادات تتبع التطبيقات والوصول للبيانات"],["تحديث النظام","ما هو تحديث النظام؟","ميزات وإصلاحات أمان جديدة"],["النسخ الاحتياطي","ما هو النسخ الاحتياطي؟","حفظ نسخة من بيانات الجهاز لاستعادتها"],["بصمة الوجه","ما هو بصمة الوجه؟","فتح الجهاز بالتعرف على الوجه في الموديلات الداعمة"],["التخزين","ما هو التخزين؟","مساحة التطبيقات والصور والفيديو"]],"quiz":[["تنزيل التطبيقات منين؟","متجر التطبيقات"],["اختصارات الواي فاي والسطوع؟","مركز التحكم"],["تقليل التنبيهات بأوضاع إيه؟","التركيز"],["تتبع التطبيقات يتراجع منين؟","الخصوصية"],["إصلاحات الأمان تأتي مع إيه؟","تحديث النظام"],["استعادة البيانات تحتاج إيه؟","نسخة احتياطية"],["فتح الجهاز بالوجه؟","بصمة الوجه"],["مساحة الصور اسمها إيه؟","التخزين"],["قبل التحديث تعمل إيه؟","نسخة احتياطية وشحن كافٍ"],["مراجعة أذونات التطبيقات ليه؟","الخصوصية"]]};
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
else root.AimioWebbrowsers = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"webbrowsers","name":"المتصفحات","trigger":"متصفحات","emoji":"🌐","intro":"أنا مساعد المتصفحات، هشرح لك التبويبات والإشارات والإضافات والخصوصية واختصارات تصفح أسرع وأأمن.","calcExample":"لو فتحت 12 تبويب وقفلت 5، المتبقي 12 − 5 = 7 تبويبات.","concepts":[["شريط العنوان","ما هو شريط العنوان؟","مكان كتابة رابط الموقع أو البحث"],["التبويب","ما هو التبويب؟","صفحة مفتوحة داخل نافذة المتصفح"],["الإشارة المرجعية","ما هو الإشارة المرجعية؟","حفظ رابط للرجوع له بسرعة"],["الإضافة","ما هو الإضافة؟","أداة تضيف وظيفة للمتصفح"],["ملفات تعريف الارتباط","ما هو ملفات تعريف الارتباط؟","بيانات صغيرة تحفظ تسجيل الدخول والتفضيلات"],["التصفح الخاص","ما هو التصفح الخاص؟","وضع يقلل حفظ السجل على الجهاز ولا يجعلك مجهولًا تمامًا"],["السجل","ما هو السجل؟","قائمة الصفحات التي زرتها"],["مانع النوافذ","ما هو مانع النوافذ؟","يقلل النوافذ المنبثقة المزعجة"]],"quiz":[["كتابة رابط الموقع فين؟","شريط العنوان"],["صفحة داخل النافذة اسمها إيه؟","تبويب"],["حفظ رابط للرجوع؟","إشارة مرجعية"],["وظيفة إضافية للمتصفح؟","إضافة"],["حفظ تسجيل الدخول بإيه؟","ملفات تعريف الارتباط"],["التصفح الخاص يخفيك تمامًا؟","لا"],["الصفحات السابقة فين؟","السجل"],["تقليل المنبثقات بإيه؟","مانع النوافذ"],["اختصار تبويب جديد؟","Ctrl+T"],["الإضافات المجهولة خطر؟","نعم"]]};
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
else root.AimioEmail = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"email","name":"البريد الإلكتروني","trigger":"بريد إلكتروني","emoji":"✉️","intro":"أنا مساعد البريد الإلكتروني، هساعدك تكتب رسائل واضحة وتنظم صندوق الوارد وتحمي حسابك من الرسائل المشبوهة.","calcExample":"لو عندك 80 رسالة وراجعت 25 يوميًا، تخلصها في 80 ÷ 25 = 3.2 يوم تقريبًا.","concepts":[["صندوق الوارد","ما هو صندوق الوارد؟","مكان الرسائل المستلمة"],["الموضوع","ما هو الموضوع؟","عنوان قصير يوضح هدف الرسالة"],["المرفق","ما هو المرفق؟","المرفق ملف بيتبعت مع رسالة البريد، زي صورة أو مستند، ولازم تتأكد من حجمه وصيغته قبل الإرسال عشان يوصل سليم."],["النسخة الكربونية CC","ما هو النسخة الكربونية CC؟","إرسال نسخة لشخص إضافي ظاهر للجميع"],["النسخة المخفية BCC","ما هو النسخة المخفية BCC؟","إرسال نسخة دون ظهور العنوان للآخرين"],["البريد المزعج","ما هو البريد المزعج؟","رسائل غير مرغوبة أو مشبوهة"],["التصيد","ما هو التصيد؟","رسائل تخدعك لسرقة بياناتك"],["التوقيع","ما هو التوقيع؟","بيانات ختامية ثابتة في نهاية الرسالة"]],"quiz":[["الرسائل المستلمة فين؟","صندوق الوارد"],["هدف الرسالة يظهر فين؟","الموضوع"],["ملف مع الرسالة اسمه إيه؟","مرفق"],["نسخة ظاهرة للجميع؟","CC"],["نسخة مخفية؟","BCC"],["رسائل غير مرغوبة؟","البريد المزعج"],["خداع لسرقة البيانات؟","التصيد"],["بيانات نهاية الرسالة؟","التوقيع"],["رابط مشبوه تعمل إيه؟","لا تضغط وتحقق"],["كلمة مرور البريد تشاركها؟","لا"]]};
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
else root.AimioSearchengines = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"searchengines","name":"محركات البحث","trigger":"محركات بحث","emoji":"🔍","intro":"أنا مساعد محركات البحث، هعلمك تصيغ بحثك وتفلتر النتائج وتتحقق من المصادر بسرعة.","calcExample":"لو بحث جاب 100 نتيجة وراجعت أول 10، راجعت 10 ÷ 100 × 100 = 10٪ من النتائج.","concepts":[["الكلمات المفتاحية","ما هو الكلمات المفتاحية؟","كلمات تصف ما تبحث عنه بدقة"],["علامات الاقتباس","ما هو علامات الاقتباس؟","بحث عن عبارة مطابقة تمامًا"],["عامل الاستبعاد","ما هو عامل الاستبعاد؟","علامة ناقص لاستبعاد كلمة من النتائج"],["الفلاتر","ما هو الفلاتر؟","تضييق النتائج بالوقت أو النوع أو اللغة"],["المصدر","ما هو المصدر؟","الجهة الناشرة للمعلومة"],["النتيجة المدعومة","ما هو النتيجة المدعومة؟","إعلان مدفوع يظهر مع النتائج"],["البحث بالصورة","ما هو البحث بالصورة؟","العثور على صور مشابهة أو مصدر صورة"],["التحقق","ما هو التحقق؟","مقارنة المعلومة بأكثر من مصدر موثوق"]],"quiz":[["وصف البحث بدقة بإيه؟","الكلمات المفتاحية"],["عبارة مطابقة بين إيه؟","علامات الاقتباس"],["استبعاد كلمة بعلامة إيه؟","الناقص"],["تضييق النتائج بالوقت؟","الفلاتر"],["الجهة الناشرة اسمها إيه؟","المصدر"],["الإعلان المدفوع اسمه إيه؟","نتيجة مدعومة"],["مصدر صورة يعرف بإيه؟","البحث بالصورة"],["تأكيد المعلومة يتم بإيه؟","التحقق من مصادر"],["أول نتيجة دايمًا الأصح؟","لا"],["بحث أدق يحتاج كلمات إيه؟","محددة"]]};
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
else root.AimioDigitalmaps = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"digitalmaps","name":"الخرائط الرقمية","trigger":"خرائط رقمية","emoji":"🗺️","intro":"أنا مساعد الخرائط الرقمية، هشرح لك الموقع والاتجاهات وحركة المرور وحفظ الأماكن وتخطيط الطريق.","calcExample":"لو طريق 60 كيلومتر وسرعتك 60 كم/ساعة، الوقت التقريبي 60 ÷ 60 = ساعة واحدة.","concepts":[["الموقع الحالي","ما هو الموقع الحالي؟","نقطة وجودك التي يحددها GPS غالبًا"],["الاتجاهات","ما هو الاتجاهات؟","إرشادات خطوة بخطوة للوصول لهدف"],["حركة المرور","ما هو حركة المرور؟","ازدحام الطرق وتأثيره على وقت الوصول"],["العلامة","ما هو العلامة؟","حفظ مكان مهم للرجوع له"],["طبقة القمر الصناعي","ما هو طبقة القمر الصناعي؟","عرض صور جوية للأماكن"],["إعادة التوجيه","ما هو إعادة التوجيه؟","تغيير الطريق عند الخطأ أو الازدحام"],["المسافة","ما هو المسافة؟","طول الطريق بين نقطتين"],["وقت الوصول","ما هو وقت الوصول؟","تقدير زمن الرحلة حسب الطريق والمرور"]],"quiz":[["تحديد مكانك غالبًا بإيه؟","GPS"],["إرشادات الوصول اسمها إيه؟","الاتجاهات"],["الازدحام يظهر في إيه؟","حركة المرور"],["حفظ مكان مهم؟","علامة"],["صور جوية في طبقة إيه؟","القمر الصناعي"],["تغيير الطريق اسمه إيه؟","إعادة التوجيه"],["طول الطريق اسمه إيه؟","المسافة"],["زمن الرحلة التقديري؟","وقت الوصول"],["الخرائط دقيقة دايمًا؟","لا، تحتاج انتباه"],["قبل السفر تنزل إيه؟","خريطة دون اتصال"]]};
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
else root.AimioEpayment = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"epayment","name":"الدفع الإلكتروني توعية","trigger":"دفع إلكتروني","emoji":"💳","intro":"أنا مساعد الدفع الإلكتروني للتوعية، هشرح لك البطاقات والروابط الآمنة والتحقق قبل الدفع وحماية بياناتك.","calcExample":"لو اشتريت حاجة بـ400 جنيه ورسوم 2٪، الرسوم 400 × 0.02 = 8 جنيهات.","concepts":[["البطاقة البنكية","ما هو البطاقة البنكية؟","وسيلة دفع مرتبطة بحساب أو حد ائتماني"],["رمز التحقق OTP","ما هو رمز التحقق OTP؟","كود مؤقت لتأكيد العملية ولا يشارك مع أحد"],["صفحة دفع آمنة","ما هو صفحة دفع آمنة؟","صفحة رسمية مشفرة لإدخال بيانات الدفع"],["الرسوم","ما هو الرسوم؟","مبلغ إضافي قد يخصم مقابل الخدمة"],["الإيصال الرقمي","ما هو الإيصال الرقمي؟","إثبات إلكتروني لعملية الدفع"],["الاسترجاع","ما هو الاسترجاع؟","إعادة مبلغ عملية ملغاة أو مرتجعة"],["حد العملية","ما هو حد العملية؟","أقصى مبلغ مسموح في عملية أو يوم"],["التصيد","ما هو التصيد؟","روابط ورسائل مزيفة لسرقة بيانات الدفع"]],"quiz":[["كود تأكيد العملية؟","OTP"],["مشاركة OTP مع موظف؟","لا أبدًا"],["إثبات الدفع الإلكتروني؟","الإيصال الرقمي"],["إعادة مبلغ ملغي؟","الاسترجاع"],["أقصى مبلغ مسموح؟","حد العملية"],["روابط مزيفة لسرقة البيانات؟","التصيد"],["قبل الدفع تتحقق من إيه؟","الموقع والمبلغ"],["رسوم الخدمة اسمها إيه؟","الرسوم"],["بيانات البطاقة ترسل في محادثة؟","لا"],["عملية غريبة تعمل إيه؟","تكلم البنك فورًا"]]};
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
else root.AimioDigitalwallets = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"digitalwallets","name":"المحافظ الرقمية توعية","trigger":"محافظ رقمية","emoji":"👛","intro":"أنا مساعد المحافظ الرقمية للتوعية، هشرح لك الشحن والتحويل والدفع بالهاتف وحدود المحفظة وحمايتها.","calcExample":"لو محفظتك فيها 1000 جنيه ودفعت 250، المتبقي 1000 − 250 = 750 جنيهًا.","concepts":[["المحفظة الرقمية","ما هو المحفظة الرقمية؟","حساب على الهاتف لحفظ مبلغ والدفع والتحويل"],["الشحن","ما هو الشحن؟","إضافة مبلغ للمحفظة بوسيلة معتمدة"],["التحويل","ما هو التحويل؟","التحويل إرسال مبلغ من محفظتك الرقمية لشخص تاني برقم موبايله أو حسابه، وراجع الرقم والمبلغ كويس قبل التأكيد."],["رمز QR","ما هو رمز QR؟","رمز يمسح بالكاميرا لبدء الدفع"],["الرقم السري","ما هو الرقم السري؟","كود حماية لا يشارك مع أحد"],["حد المحفظة","ما هو حد المحفظة؟","أقصى رصيد أو عملية حسب القواعد"],["سجل العمليات","ما هو سجل العمليات؟","قائمة المدفوعات والتحويلات السابقة"],["رسوم التحويل","ما هو رسوم التحويل؟","مبلغ قد يخصم مقابل الخدمة"]],"quiz":[["حساب دفع على الهاتف؟","المحفظة الرقمية"],["إضافة مبلغ اسمها إيه؟","الشحن"],["إرسال مبلغ لشخص؟","التحويل"],["الدفع بمسح رمز؟","QR"],["كود الحماية اسمه إيه؟","الرقم السري"],["مشاركة الرقم السري؟","لا"],["أقصى رصيد اسمه إيه؟","حد المحفظة"],["العمليات السابقة فين؟","سجل العمليات"],["قبل التحويل تراجع إيه؟","الرقم والمبلغ"],["رسالة تطلب الرقم السري؟","مشبوهة"]]};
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
else root.AimioPasswords = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"passwords","name":"كلمات المرور","trigger":"كلمات مرور","emoji":"🔐","intro":"أنا مساعد كلمات المرور، هعلمك تعمل كلمة قوية فريدة وتستخدم التحقق بخطوتين ومدير كلمات مرور بأمان.","calcExample":"لو كلمة مرور 8 حروف وكل حرف 26 اختيارًا، الاحتمالات 26 أس 8 وهي أكثر من 200 مليار.","concepts":[["كلمة قوية","ما هو كلمة قوية؟","طويلة وغير متوقعة وتجمع أنواع حروف ورموز"],["عبارة المرور","ما هو عبارة المرور؟","جملة طويلة سهلة التذكر وصعبة التخمين"],["التحقق بخطوتين","ما هو التحقق بخطوتين؟","تأكيد إضافي بعد كلمة المرور"],["مدير كلمات المرور","ما هو مدير كلمات المرور؟","برنامج يحفظ كلمات فريدة بصورة مشفرة"],["إعادة الاستخدام","ما هو إعادة الاستخدام؟","نفس الكلمة لحسابات كثيرة وهو خطر"],["تسريب البيانات","ما هو تسريب البيانات؟","انكشاف بيانات من خدمة ما"],["رموز الاسترداد","ما هو رموز الاسترداد؟","رموز احتياطية لاسترجاع الحساب"],["البصمة","ما هو البصمة؟","فتح الحساب أو الجهاز ببصمة الإصبع أو الوجه"]],"quiz":[["أفضل كلمة مرور تكون إيه؟","طويلة وفريدة"],["جملة سهلة التذكر؟","عبارة المرور"],["تأكيد إضافي اسمه إيه؟","التحقق بخطوتين"],["حفظ كلمات مشفرة بإيه؟","مدير كلمات المرور"],["نفس الكلمة لكل الحسابات؟","خطر"],["انكشاف بيانات خدمة؟","تسريب"],["استرجاع الحساب برموز إيه؟","رموز الاسترداد"],["فتح بالوجه أو الإصبع؟","البصمة"],["تاريخ ميلادك كلمة جيدة؟","لا"],["بعد تسريب تعمل إيه؟","تغير كلمة المرور"]]};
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
else root.AimioBackup = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"backup","name":"النسخ الاحتياطي","trigger":"نسخ احتياطي","emoji":"🛟","intro":"أنا مساعد النسخ الاحتياطي، هشرح لك تحفظ نسخ ملفاتك وصورك وتستعيدها لو الجهاز ضاع أو تلف.","calcExample":"لو ملفاتك 90 جيجا ونسختها على قرصين، تحتاج 90 × 2 = 180 جيجا لمساحة النسختين.","concepts":[["النسخة الاحتياطية","ما هو النسخة الاحتياطية؟","نسخة إضافية من البيانات لاستعادتها عند الفقد"],["النسخ التلقائي","ما هو النسخ التلقائي؟","حفظ دوري دون تدخل يدوي كل مرة"],["الاستعادة","ما هو الاستعادة؟","إرجاع البيانات من النسخة الاحتياطية"],["قاعدة 3-2-1","ما هو قاعدة 3-2-1؟","ثلاث نسخ على وسيطين وواحدة خارج المكان"],["التشفير","ما هو التشفير؟","حماية النسخة من القراءة غير المصرح بها"],["الاحتفاظ بالإصدارات","ما هو الاحتفاظ بالإصدارات؟","حفظ نسخ قديمة للرجوع قبل خطأ أو حذف"],["اختبار الاستعادة","ما هو اختبار الاستعادة؟","تجربة استرجاع ملف للتأكد أن النسخة تعمل"],["المزامنة","ما هو المزامنة؟","تحديث الملفات بين أجهزة وليست دائمًا نسخًا احتياطيًا كاملًا"]],"quiz":[["نسخة إضافية للبيانات؟","النسخة الاحتياطية"],["حفظ دوري تلقائي؟","النسخ التلقائي"],["إرجاع البيانات اسمه إيه؟","الاستعادة"],["قاعدة النسخ المشهورة؟","3-2-1"],["حماية النسخة بإيه؟","التشفير"],["الرجوع لنسخة قديمة؟","الاحتفاظ بالإصدارات"],["التأكد أن النسخة تعمل؟","اختبار الاستعادة"],["المزامنة تساوي نسخ احتياطي دايمًا؟","لا"],["نسخة واحدة على نفس الجهاز كفاية؟","لا"],["قبل حذف الأصل تعمل إيه؟","تتحقق من النسخة"]]};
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
else root.AimioVideomeetings = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"videomeetings","name":"اجتماعات الفيديو","trigger":"اجتماعات فيديو","emoji":"📹","intro":"أنا مساعد اجتماعات الفيديو، هساعدك تجهز الكاميرا والصوت والمشاركة وآداب الاجتماع عن بعد.","calcExample":"لو اجتماع ساعة وكل متحدث 10 دقائق، عدد المتحدثين 60 ÷ 10 = 6 متحدثين.","concepts":[["رابط الاجتماع","ما هو رابط الاجتماع؟","رابط الاجتماع هو عنوان الدخول للجلسة، بتبعته للمشاركين ويدخلوا منه في المعاد، وحافظ عليه من النشر العام."],["كتم الميكروفون","ما هو كتم الميكروفون؟","إيقاف صوتك مؤقتًا لتقليل الضوضاء"],["مشاركة الشاشة","ما هو مشاركة الشاشة؟","عرض ملف أو برنامج على الحاضرين"],["الخلفية الافتراضية","ما هو الخلفية الافتراضية؟","استبدال خلفية الكاميرا بصورة أو تمويه"],["التسجيل","ما هو التسجيل؟","حفظ الاجتماع بعد إذن الحاضرين"],["غرفة الانتظار","ما هو غرفة الانتظار؟","منطقة قبول المشاركين قبل الدخول"],["الدردشة","ما هو الدردشة؟","رسائل نصية أثناء الاجتماع"],["جودة الاتصال","ما هو جودة الاتصال؟","استقرار النت وتأثيره على الصوت والصورة"]],"quiz":[["الدخول للجلسة بإيه؟","رابط الاجتماع"],["إيقاف صوتك مؤقتًا؟","كتم الميكروفون"],["عرض ملف للحاضرين؟","مشاركة الشاشة"],["تمويه الخلفية اسمه إيه؟","الخلفية الافتراضية"],["تسجيل الاجتماع يحتاج إيه؟","إذن الحاضرين"],["قبول المشاركين منين؟","غرفة الانتظار"],["رسائل أثناء الاجتماع؟","الدردشة"],["تقطيع الصورة سببه غالبًا؟","جودة الاتصال"],["قبل الاجتماع تختبر إيه؟","الكاميرا والصوت"],["الكلام فوق الآخرين مناسب؟","لا"]]};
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
else root.AimioLivestreaming = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"livestreaming","name":"البث المباشر","trigger":"بث مباشر","emoji":"🔴","intro":"أنا مساعد البث المباشر، هشرح لك تجهيز الكاميرا والصوت والإنترنت والتفاعل مع الجمهور بثبات وأمان.","calcExample":"لو سرعة الرفع المطلوبة 6 ميجا وبثيت ساعتين، البيانات تقريبًا 6 × 7200 ÷ 8 = 5400 ميجا.","concepts":[["سرعة الرفع","ما هو سرعة الرفع؟","سرعة إرسال الفيديو من جهازك للمنصة"],["معدل البت","ما هو معدل البت؟","كمية بيانات الفيديو في الثانية"],["المشهد","ما هو المشهد؟","ترتيب الكاميرا والصور والنصوص على الشاشة"],["المشرف","ما هو المشرف؟","شخص يساعد في إدارة التعليقات"],["الدردشة","ما هو الدردشة؟","تعليقات الجمهور أثناء البث"],["التأخير","ما هو التأخير؟","فرق زمني بين الحدث ووصوله للمشاهد"],["الإضاءة","ما هو الإضاءة؟","وضوح وجهك وتقليل الظلال"],["اختبار البث","ما هو اختبار البث؟","تجربة خاصة قبل الظهور للجمهور"]],"quiz":[["إرسال الفيديو للمنصة يحتاج إيه؟","سرعة رفع"],["بيانات الفيديو في الثانية؟","معدل البت"],["ترتيب عناصر الشاشة؟","المشهد"],["إدارة التعليقات يساعد فيها مين؟","المشرف"],["تعليقات الجمهور اسمها إيه؟","الدردشة"],["فرق زمن الوصول اسمه إيه؟","التأخير"],["وضوح الوجه يتأثر بإيه؟","الإضاءة"],["قبل البث تعمل إيه؟","اختبار خاص"],["معدل بت أعلى يحتاج إيه؟","رفع أسرع"],["بياناتك الخاصة تظهر في البث؟","لا"]]};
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
else root.AimioTechpodcast = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"techpodcast","name":"البودكاست التقني","trigger":"بودكاست تقني","emoji":"🎙️","intro":"أنا مساعد البودكاست التقني، هساعدك تخطط حلقات عن التقنية وتسجل صوتًا واضحًا وتنشر بانتظام.","calcExample":"لو حلقة 40 دقيقة وتسجيلها الخام 50، قصيت 50 − 40 = 10 دقائق.","concepts":[["الحلقة","ما هو الحلقة؟","موضوع صوتي واحد يقدم للجمهور"],["الإعداد","ما هو الإعداد؟","بحث النقاط والأسئلة قبل التسجيل"],["الميكروفون","ما هو الميكروفون؟","يلتقط الصوت وجودته أهم من الكاميرا في البودكاست"],["المعالجة الصوتية","ما هو المعالجة الصوتية؟","تقليل الضوضاء وضبط مستوى الصوت"],["المقدمة","ما هو المقدمة؟","بداية تعرف بالبرنامج والحلقة"],["الضيف","ما هو الضيف؟","شخص يشارك خبرته في الحلقة"],["الوصف","ما هو الوصف؟","ملخص وروابط تساعد المستمع"],["النشر المنتظم","ما هو النشر المنتظم؟","جدول ثابت يبني عادة لدى الجمهور"]],"quiz":[["موضوع صوتي واحد اسمه إيه؟","الحلقة"],["بحث النقاط قبل التسجيل؟","الإعداد"],["أهم أداة صوت؟","الميكروفون"],["تقليل الضوضاء اسمه إيه؟","المعالجة الصوتية"],["بداية تعريف البرنامج؟","المقدمة"],["مشارك الخبرة اسمه إيه؟","الضيف"],["ملخص الحلقة اسمه إيه؟","الوصف"],["بناء عادة الجمهور بإيه؟","النشر المنتظم"],["مكان هادئ يفيد إيه؟","وضوح الصوت"],["حقوق موسيقى الحلقة تراجع؟","نعم"]]};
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
else root.AimioPhotoediting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"photoediting","name":"تحرير الصور","trigger":"تحرير صور","emoji":"🖼️","intro":"أنا مساعد تحرير الصور، هشرح لك القص والإضاءة والألوان والطبقات وتصدير الصورة بجودة مناسبة.","calcExample":"لو صورة عرضها 4000 بكسل وصغرتها للنصف، العرض الجديد 4000 ÷ 2 = 2000 بكسل.","concepts":[["القص","ما هو القص؟","إزالة أجزاء من أطراف الصورة لتحسين التكوين"],["التعريض","ما هو التعريض؟","ضبط سطوع الصورة العام"],["التباين","ما هو التباين؟","الفرق بين المناطق الفاتحة والداكنة"],["تشبع اللون","ما هو تشبع اللون؟","قوة الألوان وحيويتها"],["الطبقات","ما هو الطبقات؟","مستويات تعديل منفصلة فوق الصورة"],["القناع","ما هو القناع؟","إظهار أو إخفاء جزء من التعديل"],["الحدة","ما هو الحدة؟","الحدة إبراز تفاصيل الحواف في الصورة عشان تبان أوضح، والزيادة منها بتعمل هالات مزعجة حوالين العناصر."],["التصدير","ما هو التصدير؟","حفظ نسخة بصيغة وحجم للاستخدام المطلوب"]],"quiz":[["إزالة أطراف الصورة؟","القص"],["سطوع الصورة العام؟","التعريض"],["فرق الفاتح والداكن؟","التباين"],["قوة الألوان اسمها إيه؟","التشبع"],["تعديلات منفصلة اسمها إيه؟","الطبقات"],["إخفاء جزء من التعديل؟","القناع"],["إبراز الحواف اسمه إيه؟","الحدة"],["حفظ نسخة للاستخدام؟","التصدير"],["قبل التعديل تحفظ إيه؟","الأصل"],["تشبع زائد يعمل إيه؟","ألوان غير طبيعية"]]};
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
else root.AimioModeling3d = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"modeling3d","name":"النمذجة ثلاثية الأبعاد","trigger":"نمذجة ثلاثية","emoji":"🧊","intro":"أنا مساعد النمذجة ثلاثية الأبعاد، هشرح لك بناء المجسمات والخامات والإضاءة والتصيير خطوة بخطوة.","calcExample":"لو مجسم فيه 1000 وجه وضاعفت التفاصيل مرتين، العدد التقريبي 1000 × 2 = 2000 وجه.","concepts":[["المجسم","ما هو المجسم؟","شكل ثلاثي الأبعاد داخل البرنامج"],["الرأس Vertex","ما هو الرأس Vertex؟","نقطة من نقاط بناء الشكل"],["الحافة Edge","ما هو الحافة Edge؟","الحافة خط بيوصل بين نقطتين في النموذج ثلاثي الأبعاد، ومجموعة الحواف بترسم هيكل الشكل ووجوهه."],["الوجه Face","ما هو الوجه Face؟","سطح يتكون من حواف ونقاط"],["الخامة","ما هو الخامة؟","مظهر السطح ولونه ولمعانه"],["الإضاءة","ما هو الإضاءة؟","مصادر ضوء تظهر الظل والعمق"],["التصيير Render","ما هو التصيير Render؟","حساب الصورة النهائية من المشهد"],["التصدير","ما هو التصدير؟","حفظ المجسم بصيغة لبرنامج أو طباعة أخرى"]],"quiz":[["شكل ثلاثي داخل البرنامج؟","المجسم"],["نقطة بناء الشكل؟","Vertex"],["خط بين نقطتين؟","الحافة"],["سطح من حواف؟","الوجه"],["لون ولمعان السطح؟","الخامة"],["الظل والعمق من إيه؟","الإضاءة"],["الصورة النهائية من المشهد؟","التصيير"],["حفظ لبرنامج آخر؟","التصدير"],["تفاصيل أكثر تعني وجوه إيه؟","أكثر"],["حفظ المشروع بانتظام مهم؟","نعم"]]};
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
else root.AimioAugmentedreality = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"augmentedreality","name":"الواقع المعزز","trigger":"واقع معزز","emoji":"👓","intro":"أنا مساعد الواقع المعزز، هشرح لك إزاي تظهر عناصر رقمية فوق العالم الحقيقي وتستخدمها في التعليم والتسوق.","calcExample":"لو تطبيق يعرض 3 نماذج في الغرفة وحذفت واحدًا، المتبقي 3 − 1 = نموذجان.","concepts":[["الواقع المعزز","ما هو الواقع المعزز؟","إضافة عناصر رقمية فوق مشهد حقيقي"],["تتبع السطح","ما هو تتبع السطح؟","اكتشاف الأرض أو الطاولة لوضع العنصر عليها"],["الكاميرا","ما هو الكاميرا؟","تلتقط المشهد الحقيقي لعرض العناصر فوقه"],["المستشعرات","ما هو المستشعرات؟","تقيس حركة الجهاز واتجاهه"],["النموذج ثلاثي الأبعاد","ما هو النموذج ثلاثي الأبعاد؟","عنصر رقمي يمكن تدويره وتكبيره"],["العلامة","ما هو العلامة؟","صورة أو رمز يتعرف عليه التطبيق"],["التفاعل","ما هو التفاعل؟","لمس العنصر الرقمي وتحريكه"],["الخصوصية","ما هو الخصوصية؟","حماية صور المكان والبيانات الملتقطة"]],"quiz":[["عناصر رقمية فوق الحقيقي؟","الواقع المعزز"],["اكتشاف الطاولة اسمه إيه؟","تتبع السطح"],["التقاط المشهد بإيه؟","الكاميرا"],["قياس حركة الجهاز؟","المستشعرات"],["عنصر يدور ويكبر؟","نموذج ثلاثي الأبعاد"],["رمز يتعرف عليه التطبيق؟","العلامة"],["تحريك العنصر باللمس؟","التفاعل"],["صور المكان تحتاج إيه؟","خصوصية"],["الواقع المعزز يلغي الحقيقي؟","لا"],["استخدام تعليمي مثال؟","عرض نموذج تشريحي"]]};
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
else root.AimioColorprinting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"colorprinting","name":"الطباعة الملونة","trigger":"طباعة ملونة","emoji":"🌈","intro":"أنا مساعد الطباعة الملونة، هشرح لك ألوان CMYK ودقة الصور والورق ومعايرة الألوان لنتائج قريبة من الشاشة.","calcExample":"لو هتطبع 50 نسخة تكلفة النسخة 4 جنيهات، الإجمالي 50 × 4 = 200 جنيه.","concepts":[["CMYK","ما هو CMYK؟","ألوان الطباعة: سماوي وأرجواني وأصفر وأسود"],["RGB","ما هو RGB؟","ألوان الشاشة: أحمر وأخضر وأزرق"],["الدقة","ما هو الدقة؟","عدد نقاط الصورة ويؤثر على وضوح المطبوع"],["الورق اللامع","ما هو الورق اللامع؟","يعطي ألوانًا زاهية للصور غالبًا"],["الورق المطفي","ما هو الورق المطفي؟","انعكاس أقل ومظهر هادئ"],["الهامش الآمن","ما هو الهامش الآمن؟","مسافة من الحافة لا يوضع فيها محتوى مهم"],["النزيف Bleed","ما هو النزيف Bleed؟","امتداد التصميم بعد حافة القص"],["معايرة اللون","ما هو معايرة اللون؟","ضبط الشاشة والطابعة لتقريب النتائج"]],"quiz":[["ألوان الطباعة اسمها إيه؟","CMYK"],["ألوان الشاشة اسمها إيه؟","RGB"],["وضوح المطبوع يرتبط بإيه؟","الدقة"],["صور زاهية على ورق إيه؟","لامع"],["انعكاس أقل على ورق إيه؟","مطفي"],["محتوى مهم بعيد عن الحافة؟","الهامش الآمن"],["امتداد بعد القص اسمه إيه؟","النزيف"],["تقريب لون الشاشة والطابعة؟","المعايرة"],["أسود CMYK رمزه إيه؟","K"],["قبل كمية كبيرة تطبع إيه؟","عينة"]]};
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
else root.AimioSmartcities = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"smartcities","name":"المدن الذكية","trigger":"مدن ذكية","emoji":"🏙️","intro":"أنا مساعد المدن الذكية، هشرح لك إزاي البيانات والمستشعرات تحسن المرور والطاقة والخدمات مع حماية الخصوصية.","calcExample":"لو إشارة ذكية وفرت دقيقتين لكل سيارة ومرت 1000 سيارة، التوفير 2000 دقيقة.","concepts":[["المستشعر","ما هو المستشعر؟","يجمع بيانات عن المرور أو الهواء أو الطاقة"],["إدارة المرور","ما هو إدارة المرور؟","تنظيم الإشارات والطرق لتقليل الازدحام"],["العداد الذكي","ما هو العداد الذكي؟","يقيس استهلاك الكهرباء أو الماء ويرسل القراءة"],["الإنارة الذكية","ما هو الإنارة الذكية؟","إضاءة تتكيف مع الوقت والحركة"],["منصة البيانات","ما هو منصة البيانات؟","تجمع المعلومات لاتخاذ قرارات"],["الخصوصية","ما هو الخصوصية؟","حماية بيانات السكان من الاستخدام غير المصرح"],["النقل العام الذكي","ما هو النقل العام الذكي؟","معلومات مواعيد وازدحام لحظية"],["الاستدامة","ما هو الاستدامة؟","تقليل الهدر والانبعاثات"]],"quiz":[["جمع بيانات المرور بإيه؟","المستشعرات"],["تقليل الازدحام بإدارة إيه؟","المرور"],["قياس الاستهلاك وإرساله؟","العداد الذكي"],["إضاءة تتكيف مع الحركة؟","الإنارة الذكية"],["تجميع المعلومات للقرار؟","منصة البيانات"],["حماية بيانات السكان؟","الخصوصية"],["مواعيد لحظية للنقل؟","النقل العام الذكي"],["تقليل الهدر والانبعاثات؟","الاستدامة"],["التقنية وحدها تحل كل مشكلة؟","لا"],["بيانات السكان تجمع بلا حدود؟","لا"]]};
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
else root.AimioSelfdrivingcars = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"selfdrivingcars","name":"السيارات ذاتية القيادة","trigger":"سيارات ذاتية","emoji":"🚗","intro":"أنا مساعد السيارات ذاتية القيادة، هشرح لك الحساسات والخرائط ومستويات القيادة الذاتية وحدود الأمان.","calcExample":"لو سيارة قطعت 120 كيلومترًا في ساعتين، متوسط سرعتها 120 ÷ 2 = 60 كم/ساعة.","concepts":[["الكاميرات","ما هو الكاميرات؟","ترصد الطريق والعلامات والمشاة"],["الرادار","ما هو الرادار؟","يقيس مسافة وسرعة الأجسام بموجات راديوية"],["الليدار","ما هو الليدار؟","يرسم خريطة ثلاثية بنبضات ضوئية"],["خريطة عالية الدقة","ما هو خريطة عالية الدقة؟","تفاصيل دقيقة للطريق والحارات"],["التخطيط","ما هو التخطيط؟","اختيار مسار وسرعة آمنين"],["مستوى القيادة الذاتية","ما هو مستوى القيادة الذاتية؟","درجة اعتماد السيارة على السائق"],["الفرملة التلقائية","ما هو الفرملة التلقائية؟","إيقاف أو إبطاء عند خطر وشيك"],["إشراف السائق","ما هو إشراف السائق؟","انتباه الإنسان وتدخله عند الحاجة في أنظمة كثيرة"]],"quiz":[["رصد العلامات والمشاة بإيه؟","الكاميرات"],["قياس المسافة بموجات راديوية؟","الرادار"],["خريطة بنبضات ضوئية؟","الليدار"],["تفاصيل الحارات في إيه؟","خريطة عالية الدقة"],["اختيار مسار آمن اسمه إيه؟","التخطيط"],["درجة الاعتماد على السائق؟","مستوى القيادة الذاتية"],["إبطاء عند خطر؟","الفرملة التلقائية"],["انتباه الإنسان اسمه إيه؟","إشراف السائق"],["كل سيارة ذاتية تمامًا؟","لا"],["الطقس السيئ قد يؤثر على إيه؟","الحساسات"]]};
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
else root.AimioHomerobots = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"homerobots","name":"الروبوتات المنزلية","trigger":"روبوتات منزلية","emoji":"🏠","intro":"أنا مساعد الروبوتات المنزلية، هشرح لك المكانس الذكية والمساعدات المنزلية والخرائط والصيانة والأمان.","calcExample":"لو مكنسة تنظف 20 مترًا مربعًا في 10 دقائق، تنظف 60 مترًا في 30 دقيقة بنفس المعدل.","concepts":[["المكنسة الروبوت","ما هو المكنسة الروبوت؟","تنظف الأرض وتتحرك بخريطة ومستشعرات"],["رسم الخريطة","ما هو رسم الخريطة؟","حفظ شكل الغرف والعوائق"],["منطقة ممنوعة","ما هو منطقة ممنوعة؟","مكان يمنع الروبوت من دخوله"],["قاعدة الشحن","ما هو قاعدة الشحن؟","يرجع لها الروبوت لشحن البطارية"],["المسح الرطب","ما هو المسح الرطب؟","تنظيف الأرض بقطعة مبللة في موديلات داعمة"],["المستشعرات","ما هو المستشعرات؟","تجنب السقوط والاصطدام"],["الجدولة","ما هو الجدولة؟","تشغيل التنظيف في مواعيد محددة"],["الصيانة","ما هو الصيانة؟","تنظيف الفرش والفلتر وتفريغ الغبار"]],"quiz":[["تنظيف الأرض تلقائيًا؟","المكنسة الروبوت"],["حفظ شكل الغرف؟","رسم الخريطة"],["منع دخول مكان؟","منطقة ممنوعة"],["شحن البطارية فين؟","قاعدة الشحن"],["تنظيف بقطعة مبللة؟","المسح الرطب"],["تجنب السقوط بإيه؟","المستشعرات"],["تشغيل بمواعيد؟","الجدولة"],["تنظيف الفلتر اسمه إيه؟","صيانة"],["الأسلاك على الأرض تعمل إيه؟","قد تعيق الروبوت"],["خريطة البيت بيانات حساسة؟","نعم"]]};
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
else root.AimioGenerativeai = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"generativeai","name":"الذكاء الاصطناعي التوليدي","trigger":"ذكاء توليدي","emoji":"✨","intro":"أنا مساعد الذكاء الاصطناعي التوليدي، هشرح لك إنشاء النصوص والصور والتحقق من النتائج واستخدامه بمسؤولية.","calcExample":"لو راجعت 8 فقرات من 10 أنشأها النموذج، راجعت 8 ÷ 10 × 100 = 80٪ منها.","concepts":[["النموذج التوليدي","ما هو النموذج التوليدي؟","نظام ينتج نصًا أو صورة أو صوتًا جديدًا"],["المطالبة Prompt","ما هو المطالبة Prompt؟","تعليماتك التي توجه النموذج"],["الهلوسة","ما هو الهلوسة؟","معلومة مقنعة لكنها غير صحيحة"],["التحقق","ما هو التحقق؟","مراجعة النتيجة بمصادر موثوقة"],["بيانات التدريب","ما هو بيانات التدريب؟","أمثلة تعلم منها النموذج الأنماط"],["السياق","ما هو السياق؟","معلومات المحادثة التي تؤثر في الرد"],["حقوق الملكية","ما هو حقوق الملكية؟","احترام ملكية النصوص والصور المستخدمة"],["الخصوصية","ما هو الخصوصية؟","عدم إدخال بيانات حساسة بلا حاجة"]],"quiz":[["إنتاج نص أو صورة جديد؟","النموذج التوليدي"],["تعليماتك للنموذج اسمها إيه؟","المطالبة"],["معلومة مقنعة خاطئة؟","الهلوسة"],["مراجعة بمصادر موثوقة؟","التحقق"],["أمثلة تعلم النموذج؟","بيانات التدريب"],["معلومات المحادثة المؤثرة؟","السياق"],["احترام ملكية المحتوى؟","حقوق الملكية"],["بيانات حساسة تدخلها؟","لا بلا حاجة"],["النموذج يفهم كإنسان تمامًا؟","لا"],["نتيجة مهمة تراجعها؟","نعم"]]};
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
else root.AimioMachinelearning = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"machinelearning","name":"التعلم الآلي","trigger":"تعلم آلي","emoji":"📈","intro":"أنا مساعد التعلم الآلي، هشرح لك إزاي النماذج تتعلم من البيانات والفرق بين التدريب والاختبار والدقة.","calcExample":"لو نموذج أصاب في 90 مثالًا من 100، دقته 90 ÷ 100 × 100 = 90٪.","concepts":[["بيانات التدريب","ما هو بيانات التدريب؟","أمثلة يتعلم منها النموذج"],["بيانات الاختبار","ما هو بيانات الاختبار؟","أمثلة جديدة لقياس الأداء"],["النموذج","ما هو النموذج؟","قواعد رياضية تعلمت نمطًا من البيانات"],["التصنيف","ما هو التصنيف؟","توقع فئة مثل بريد مزعج أو عادي"],["الانحدار","ما هو الانحدار؟","توقع رقم مثل سعر أو حرارة"],["فرط التخصيص","ما هو فرط التخصيص؟","حفظ بيانات التدريب وضعف الأداء على الجديد"],["السمات","ما هو السمات؟","خصائص الإدخال التي يستخدمها النموذج"],["الدقة","ما هو الدقة؟","نسبة التوقعات الصحيحة"]],"quiz":[["أمثلة التعلم اسمها إيه؟","بيانات التدريب"],["قياس الأداء بأمثلة جديدة؟","بيانات الاختبار"],["توقع فئة اسمه إيه؟","التصنيف"],["توقع رقم اسمه إيه؟","الانحدار"],["حفظ التدريب وضعف الجديد؟","فرط التخصيص"],["خصائص الإدخال اسمها إيه؟","السمات"],["نسبة الصح اسمها إيه؟","الدقة"],["نمط متعلم من البيانات؟","النموذج"],["بيانات منحازة تنتج إيه؟","نتائج منحازة"],["اختبار النموذج مهم ليه؟","قياس الأداء الحقيقي"]]};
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
else root.AimioNaturallanguage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"naturallanguage","name":"معالجة اللغة الطبيعية","trigger":"لغة طبيعية","emoji":"💬","intro":"أنا مساعد معالجة اللغة الطبيعية، هشرح لك فهم النصوص والترجمة الآلية وتحليل المشاعر والتلخيص.","calcExample":"لو نص 1000 كلمة ولخصته في 200، التلخيص 200 ÷ 1000 × 100 = 20٪ من الأصل.","concepts":[["معالجة اللغة الطبيعية","ما هو معالجة اللغة الطبيعية؟","تمكين الحاسوب من فهم اللغة البشرية وتوليدها"],["الترميز Token","ما هو الترميز Token؟","تقسيم النص لوحدات يعالجها النموذج"],["تحليل المشاعر","ما هو تحليل المشاعر؟","تحديد نبرة النص إيجابية أو سلبية"],["الترجمة الآلية","ما هو الترجمة الآلية؟","تحويل نص من لغة لأخرى بالحاسوب"],["التلخيص","ما هو التلخيص؟","اختصار النص مع الحفاظ على أهم أفكاره"],["التعرف على الكيانات","ما هو التعرف على الكيانات؟","استخراج أسماء وأماكن وتواريخ من النص"],["تصنيف النص","ما هو تصنيف النص؟","وضع النص في فئة مثل شكوى أو استفسار"],["السياق","ما هو السياق؟","معنى الكلمة حسب ما حولها"]],"quiz":[["فهم الحاسوب للغة؟","معالجة اللغة الطبيعية"],["تقسيم النص لوحدات؟","الترميز"],["نبرة النص تحدد بإيه؟","تحليل المشاعر"],["تحويل لغة لأخرى؟","الترجمة الآلية"],["اختصار أهم الأفكار؟","التلخيص"],["استخراج الأسماء والأماكن؟","التعرف على الكيانات"],["وضع النص في فئة؟","تصنيف النص"],["معنى الكلمة مما حولها؟","السياق"],["السخرية قد تخدع النموذج؟","نعم"],["النص العربي يحتاج بيانات إيه؟","عربية جيدة"]]};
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
else root.AimioComputervision = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"computervision","name":"الرؤية الحاسوبية","trigger":"رؤية حاسوبية","emoji":"👁️","intro":"أنا مساعد الرؤية الحاسوبية، هشرح لك تعرف الحاسوب على الصور والأشياء والوجوه وحدود الدقة والخصوصية.","calcExample":"لو نظام كشف 45 سيارة من 50 في صورة، نسبة الكشف 45 ÷ 50 × 100 = 90٪.","concepts":[["تصنيف الصورة","ما هو تصنيف الصورة؟","تحديد ما تحتويه الصورة عمومًا"],["كشف الأشياء","ما هو كشف الأشياء؟","تحديد مكان كل شيء داخل الصورة"],["تجزئة الصورة","ما هو تجزئة الصورة؟","تلوين كل بكسل حسب الشيء الذي ينتمي له"],["التعرف على الوجوه","ما هو التعرف على الوجوه؟","مطابقة وجه بهوية أو التحقق منه"],["قراءة النص OCR","ما هو قراءة النص OCR؟","استخراج الكتابة من الصورة"],["بيانات التدريب","ما هو بيانات التدريب؟","صور مصنفة يتعلم منها النموذج"],["الإضاءة","ما هو الإضاءة؟","تؤثر بقوة على جودة الكشف"],["الخصوصية","ما هو الخصوصية؟","حماية صور الأشخاص وبياناتهم"]],"quiz":[["ما تحتويه الصورة عمومًا؟","تصنيف الصورة"],["مكان كل شيء؟","كشف الأشياء"],["كل بكسل لفئة؟","تجزئة الصورة"],["مطابقة وجه بهوية؟","التعرف على الوجوه"],["كتابة من صورة؟","OCR"],["صور يتعلم منها النموذج؟","بيانات التدريب"],["جودة الكشف تتأثر بإيه؟","الإضاءة"],["صور الأشخاص تحتاج إيه؟","خصوصية وإذن"],["النظام لا يخطئ أبدًا؟","لا"],["صور منحازة تنتج إيه؟","أداء غير عادل"]]};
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
else root.AimioBigdata = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bigdata","name":"البيانات الضخمة","trigger":"بيانات ضخمة","emoji":"🗃️","intro":"أنا مساعد البيانات الضخمة، هشرح لك حجم البيانات وسرعتها وتنوعها وتخزينها وتحليلها بمسؤولية.","calcExample":"لو نظام يجمع مليون سجل يوميًا، في 30 يومًا يجمع 30 مليون سجل.","concepts":[["الحجم","ما هو الحجم؟","كمية البيانات الكبيرة"],["السرعة","ما هو السرعة؟","معدل وصول البيانات وتغيرها"],["التنوع","ما هو التنوع؟","نصوص وصور وأرقام وسجلات مختلفة"],["التخزين الموزع","ما هو التخزين الموزع؟","تقسيم البيانات على أجهزة كثيرة"],["المعالجة المتوازية","ما هو المعالجة المتوازية؟","تقسيم العمل على معالجات متعددة"],["جودة البيانات","ما هو جودة البيانات؟","دقة البيانات واكتمالها واتساقها"],["لوحة المؤشرات","ما هو لوحة المؤشرات؟","عرض بصري لأهم الأرقام"],["حوكمة البيانات","ما هو حوكمة البيانات؟","قواعد الوصول والاحتفاظ والحماية"]],"quiz":[["كمية البيانات اسمها إيه؟","الحجم"],["معدل الوصول اسمه إيه؟","السرعة"],["أنواع بيانات مختلفة؟","التنوع"],["تقسيم على أجهزة؟","التخزين الموزع"],["تقسيم العمل؟","المعالجة المتوازية"],["دقة واكتمال البيانات؟","جودة البيانات"],["عرض أهم الأرقام؟","لوحة المؤشرات"],["قواعد الوصول والحماية؟","حوكمة البيانات"],["بيانات أكثر تعني قرارًا أصح دايمًا؟","لا"],["بيانات شخصية تحتاج إيه؟","حماية وغرض واضح"]]};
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
else root.AimioQuantumcomputing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"quantumcomputing","name":"الحوسبة الكمومية","trigger":"حوسبة كمومية","emoji":"⚛️","intro":"أنا مساعد الحوسبة الكمومية، هشرح لك الكيوبت والتراكب والتشابك وإمكانياتها وحدودها بلغة مبسطة.","calcExample":"لو عندك 3 كيوبت، عدد حالات الأساس الممكنة 2 أس 3 = 8 حالات.","concepts":[["الكيوبت","ما هو الكيوبت؟","الكيوبت وحدة المعلومات الكمومية، وبيقدر يكون في تراكب حالات قبل القياس، وده أساس قوة الحوسبة الكمومية."],["التراكب","ما هو التراكب؟","إمكانية تمثيل احتمالات حالات قبل القياس"],["التشابك","ما هو التشابك؟","ارتباط كمومي قوي بين كيوبتات"],["القياس","ما هو القياس؟","قراءة نتيجة تنهي التراكب"],["الخوارزمية الكمومية","ما هو الخوارزمية الكمومية؟","خطوات تستغل خصائص الكم لحل مسائل معينة"],["تصحيح الأخطاء","ما هو تصحيح الأخطاء؟","حماية الحساب من الضوضاء وفقدان الحالة"],["التبريد الشديد","ما هو التبريد الشديد؟","تحتاجه أنظمة كثيرة للحفاظ على الاستقرار"],["التفوق الكمومي","ما هو التفوق الكمومي؟","حل مسألة أسرع عمليًا من الحاسوب التقليدي في حالة محددة"]],"quiz":[["وحدة المعلومات الكمومية؟","الكيوبت"],["احتمالات حالات قبل القياس؟","التراكب"],["ارتباط قوي بين كيوبتات؟","التشابك"],["قراءة النتيجة اسمها إيه؟","القياس"],["خطوات حل كمومية؟","خوارزمية كمومية"],["الحماية من الضوضاء؟","تصحيح الأخطاء"],["أنظمة كثيرة تحتاج إيه؟","تبريد شديد"],["أسرع في مسألة محددة؟","تفوق كمومي"],["الكمومي أسرع في كل شيء؟","لا"],["القياس يغير الحالة؟","نعم"]]};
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
else root.AimioSmarttvs = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"smarttvs","name":"التلفزيونات الذكية","trigger":"تلفزيونات ذكية","emoji":"📺","intro":"أنا مساعد التلفزيونات الذكية، هساعدك تختار الحجم والدقة ونظام التطبيقات والصوت ومسافة المشاهدة.","calcExample":"لو مسافة المشاهدة 2.5 متر، شاشة حول 55 بوصة قد تكون مناسبة لكثير من الغرف.","concepts":[["الدقة 4K","ما هو الدقة 4K؟","تفاصيل أعلى من Full HD على شاشات كبيرة"],["HDR","ما هو HDR؟","مدى أوسع للسطوع والألوان"],["معدل التحديث","ما هو معدل التحديث؟","سلاسة الحركة خاصة في الرياضة والألعاب"],["نظام التطبيقات","ما هو نظام التطبيقات؟","واجهة تشغيل منصات المشاهدة"],["منافذ HDMI","ما هو منافذ HDMI؟","توصيل أجهزة الألعاب والريسيفر"],["مكبر الصوت","ما هو مكبر الصوت؟","جودة صوت التلفزيون الداخلية"],["وضع الألعاب","ما هو وضع الألعاب؟","وضع الألعاب في التلفزيون بيقلل تأخير الإدخال عشان استجابة اللعبة تبقى أسرع، مقابل تعطيل بعض معالجات الصورة."],["الريموت الصوتي","ما هو الريموت الصوتي؟","بحث وتحكم بالأوامر الصوتية"]],"quiz":[["تفاصيل أعلى من Full HD؟","4K"],["سطوع وألوان أوسع؟","HDR"],["سلاسة الحركة ترتبط بإيه؟","معدل التحديث"],["تشغيل منصات المشاهدة؟","نظام التطبيقات"],["توصيل جهاز ألعاب بإيه؟","HDMI"],["تقليل تأخير الألعاب؟","وضع الألعاب"],["تحكم بالصوت؟","الريموت الصوتي"],["حجم الشاشة يراعي إيه؟","مسافة المشاهدة"],["صوت أقوى قد يحتاج إيه؟","مكبر صوت خارجي"],["تحديث نظام التلفزيون مهم؟","نعم"]]};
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
else root.AimioSmartspeakers = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"smartspeakers","name":"مكبرات الصوت الذكية","trigger":"مكبرات ذكية","emoji":"🔊","intro":"أنا مساعد مكبرات الصوت الذكية، هشرح لك الأوامر الصوتية والتحكم بالمنزل والموسيقى والخصوصية.","calcExample":"لو مكبر صوت يعمل 10 ساعات بشحنة واستخدمته ساعتين يوميًا، يكفي 10 ÷ 2 = 5 أيام.","concepts":[["المساعد الصوتي","ما هو المساعد الصوتي؟","برنامج يفهم الأوامر ويرد صوتيًا"],["كلمة التنبيه","ما هو كلمة التنبيه؟","عبارة تبدأ الاستماع للأمر"],["التحكم بالمنزل","ما هو التحكم بالمنزل؟","تشغيل أجهزة متوافقة بالأوامر"],["البث الصوتي","ما هو البث الصوتي؟","تشغيل موسيقى وبودكاست عبر الإنترنت"],["الميكروفون","ما هو الميكروفون؟","يلتقط صوتك ويمكن كتمه في أجهزة كثيرة"],["الروتين","ما هو الروتين؟","سلسلة أوامر تنفذ بعبارة واحدة"],["الاقتران","ما هو الاقتران؟","ربط المكبر بالهاتف أو الشبكة"],["الخصوصية","ما هو الخصوصية؟","إعدادات التسجيلات وحذفها"]],"quiz":[["فهم الأوامر والرد صوتيًا؟","المساعد الصوتي"],["عبارة بدء الاستماع؟","كلمة التنبيه"],["تشغيل أجهزة متوافقة؟","التحكم بالمنزل"],["موسيقى عبر الإنترنت؟","البث الصوتي"],["التقاط صوتك بإيه؟","الميكروفون"],["أوامر بعبارة واحدة؟","الروتين"],["ربط بالشبكة اسمه إيه؟","الاقتران"],["حذف التسجيلات منين؟","إعدادات الخصوصية"],["كتم الميكروفون يفيد إيه؟","الخصوصية"],["توافق الأجهزة يتراجع قبل إيه؟","الشراء"]]};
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
else root.AimioChargerscables = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"chargerscables","name":"الشواحن والكابلات","trigger":"شواحن وكابلات","emoji":"🔋","intro":"أنا مساعد الشواحن والكابلات، هشرح لك الواط وUSB-C والشحن السريع واختيار شاحن آمن لجهازك.","calcExample":"لو شاحن 20 واط يعمل ساعة، الطاقة المنقولة نظريًا 20 واط ساعة قبل الفقد.","concepts":[["الواط","ما هو الواط؟","قدرة الشاحن الكهربائية"],["USB-C","ما هو USB-C؟","منفذ حديث قابل للقلب لنقل الطاقة والبيانات"],["الشحن السريع","ما هو الشحن السريع؟","قدرة أعلى وبروتوكول متوافق لشحن أسرع"],["الكابل","ما هو الكابل؟","ينقل الطاقة والبيانات وجودته تؤثر على السرعة"],["الحماية من الحرارة","ما هو الحماية من الحرارة؟","تقليل الطاقة أو الإيقاف عند سخونة زائدة"],["الشاحن اللاسلكي","ما هو الشاحن اللاسلكي؟","ينقل الطاقة بملف مغناطيسي دون كابل للجهاز"],["الجهد والتيار","ما هو الجهد والتيار؟","قيم كهربائية تحدد قدرة الشحن"],["التوافق","ما هو التوافق؟","مطابقة الشاحن والكابل لمتطلبات الجهاز"]],"quiz":[["قدرة الشاحن تقاس بإيه؟","الواط"],["منفذ حديث قابل للقلب؟","USB-C"],["شحن أسرع يحتاج إيه؟","قدرة وبروتوكول متوافق"],["نقل الطاقة والبيانات بإيه؟","الكابل"],["إيقاف عند سخونة؟","حماية من الحرارة"],["شحن دون كابل للجهاز؟","لاسلكي"],["قيم تحدد القدرة؟","الجهد والتيار"],["مطابقة متطلبات الجهاز؟","التوافق"],["كابل تالف تستخدمه؟","لا"],["شاحن مجهول رخيص خطر؟","قد يكون خطرًا"]]};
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
else root.AimioOfficesoftware = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"officesoftware","name":"البرامج المكتبية","trigger":"برامج مكتبية","emoji":"📑","intro":"أنا مساعد البرامج المكتبية، هشرح لك معالجة النصوص والجداول والعروض وتنظيم المستندات والعمل المشترك.","calcExample":"لو جدول فيه 20 صفًا و5 أعمدة، عدد الخلايا 20 × 5 = 100 خلية.","concepts":[["معالج النصوص","ما هو معالج النصوص؟","كتابة وتنسيق المستندات"],["الجدول الحسابي","ما هو الجدول الحسابي؟","تنظيم الأرقام والصيغ والرسوم"],["العرض التقديمي","ما هو العرض التقديمي؟","العرض التقديمي شرائح مرتبة لعرض الأفكار قدام جمهور، وكل شريحة فكرة واحدة بصريًا بسيطة وواضحة."],["الصيغة","ما هو الصيغة؟","عملية حسابية داخل خلية الجدول"],["القالب","ما هو القالب؟","تصميم جاهز يبدأ منه المستند"],["التعليقات","ما هو التعليقات؟","ملاحظات مراجعة دون تغيير النص الأصلي"],["تتبع التغييرات","ما هو تتبع التغييرات؟","إظهار التعديلات ومن قام بها"],["التصدير PDF","ما هو التصدير PDF؟","حفظ نسخة ثابتة الشكل للمشاركة"]],"quiz":[["كتابة المستندات بإيه؟","معالج النصوص"],["أرقام وصيغ في إيه؟","الجدول الحسابي"],["شرائح الأفكار اسمها إيه؟","العرض التقديمي"],["عملية داخل خلية؟","الصيغة"],["تصميم جاهز اسمه إيه؟","القالب"],["ملاحظات مراجعة؟","التعليقات"],["إظهار التعديلات؟","تتبع التغييرات"],["نسخة ثابتة الشكل؟","PDF"],["حفظ تلقائي يفيد إيه؟","تقليل فقد العمل"],["صيغة المجموع الشهيرة؟","SUM"]]};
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
else root.AimioFileconversion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fileconversion","name":"تحويل الملفات","trigger":"تحويل ملفات","emoji":"🔄","intro":"أنا مساعد تحويل الملفات، هشرح لك صيغ المستندات والصور والصوت والفيديو والحفاظ على الجودة والخصوصية.","calcExample":"لو حولت 12 ملفًا وكل ملف يأخذ 5 ثوانٍ، الوقت 12 × 5 = 60 ثانية.","concepts":[["الصيغة","ما هو الصيغة؟","طريقة ترميز الملف مثل PDF وJPG"],["الضغط","ما هو الضغط؟","تقليل حجم الملف مع احتمال فقد جودة"],["التحويل دون فقد","ما هو التحويل دون فقد؟","حفظ الجودة الأصلية قدر الإمكان"],["التحويل مع فقد","ما هو التحويل مع فقد؟","تقليل الحجم مقابل فقد بعض التفاصيل"],["الامتداد","ما هو الامتداد؟","حروف بعد نقطة اسم الملف توضح نوعه"],["الترميز","ما هو الترميز؟","طريقة ضغط الصوت أو الفيديو"],["الدقة","ما هو الدقة؟","تفاصيل الصورة أو الفيديو بعد التحويل"],["الخصوصية","ما هو الخصوصية؟","عدم رفع ملفات حساسة لمواقع مجهولة"]],"quiz":[["طريقة ترميز الملف؟","الصيغة"],["تقليل حجم الملف؟","الضغط"],["حفظ الجودة قدر الإمكان؟","تحويل دون فقد"],["تقليل حجم بفقد تفاصيل؟","تحويل مع فقد"],["حروف بعد النقطة؟","الامتداد"],["ضغط الصوت والفيديو؟","الترميز"],["تفاصيل الصورة اسمها إيه؟","الدقة"],["ملف حساس لموقع مجهول؟","لا"],["تغيير الامتداد وحده يحول الملف؟","لا"],["قبل التحويل تحتفظ بإيه؟","الأصل"]]};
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
else root.AimioFridge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fridge","name":"الثلاجة","trigger":"ثلاجة","emoji":"🧊","intro":"أنا مساعد الثلاجة 🧊 أساعدك تظبط الحرارة، ترتب الأكل صح، وتفهم أسباب ضعف التبريد والتلج والروائح من غير ما تبوّظ حاجة. تنبيه سلامة: افصل الكهرباء قبل أي فك أو تنظيف عميق، وما تلمسش مواسير الغاز ولا تحاول تشحن فريون بنفسك؛ دي شغل فني مختص.","calcExample":"مثال محسوب: لو الثلاجة بتستهلك 120 وات وبتشتغل فعليًا 12 ساعة في اليوم، الاستهلاك = 120×12÷1000 = 1.44 كيلووات ساعة يوميًا، يعني حوالي 43 كيلووات ساعة في الشهر.","concepts":[["حرارة","درجة الحرارة المناسبة","خلي كابينة الثلاجة حوالين 3 إلى 5 درجات مئوية والفريزر حوالين سالب 18، لأن البرودة الزيادة بتجمّد الخضار وبتزود استهلاك الكهرباء على الفاضي."],["ترتيب","ترتيب الأكل جوّه الثلاجة","حط اللحوم النية تحت خالص في علب مقفولة عشان ما تنقّطش على غيرها، واللبن والبيض في الرف الداخلي مش في الباب لأنه أدفى مكان."],["جوان","جوان الباب","لو الجوان مش قافل كويس الهوا البارد بيهرب والكومبريسور بيشتغل زيادة. جرّب ورقة تقفل عليها الباب؛ لو بتتسحب بسهولة يبقى الجوان محتاج تنظيف أو تغيير."],["تلج","تراكم التلج في الفريزر","التلج الكتير غالبًا من فتح الباب كتير أو جوان ضعيف أو أكل سخن دخل على طول. سيّح التلج وافصل الجهاز قبل ما تكسره بأداة حادة عشان ما تخرمش المواسير."],["تهوية","مكان الثلاجة والتهوية","سيب مسافة ورا الثلاجة وجوانبها حسب كتالوجها عشان الحرارة تطلع، وبعدها عن البوتاجاز والشمس المباشرة، لأن السخونة حوالينها بتضعف التبريد."],["روائح","الروائح الكريهة","نضّف أي أكل بايظ وانسكابات، وحط علبة بيكربونات صودا مفتوحة تمتص الريحة، وراجع مصرف تصريف الميه لو الريحة راجعة من ورا."],["صوت","أصوات غريبة","الطقطقة الخفيفة طبيعية مع تمدد البلاستيك، لكن الخبط المستمر أو صوت مروحة بتحك في تلج محتاج فحص، خصوصًا لو معاه ضعف تبريد."],["نقل","نقل الثلاجة وتشغيلها","انقلها واقفة قدر الإمكان، وبعد النقل سيبها واقفة ساعات قبل التشغيل حسب الكتالوج عشان زيت الكومبريسور يرجع مكانه وما يتضرش."]],"quiz":[["إيه أهم حاجة تعرفها عن درجة الحرارة المناسبة؟","خلي كابينة الثلاجة حوالين 3 إلى 5 درجات مئوية والفريزر حوالين سالب 18، لأن البرودة الزيادة بتجمّد الخضار وبتزود استهلاك الكهرباء على الفاضي."],["في موضوعنا، ترتيب الأكل جوّه الثلاجة معناها إيه عمليًا؟","حط اللحوم النية تحت خالص في علب مقفولة عشان ما تنقّطش على غيرها، واللبن والبيض في الرف الداخلي مش في الباب لأنه أدفى مكان."],["لو سألتك عن جوان الباب، هتقول إيه؟","لو الجوان مش قافل كويس الهوا البارد بيهرب والكومبريسور بيشتغل زيادة. جرّب ورقة تقفل عليها الباب؛ لو بتتسحب بسهولة يبقى الجوان محتاج تنظيف أو تغيير."],["إزاي تتعامل صح مع تراكم التلج في الفريزر؟","التلج الكتير غالبًا من فتح الباب كتير أو جوان ضعيف أو أكل سخن دخل على طول. سيّح التلج وافصل الجهاز قبل ما تكسره بأداة حادة عشان ما تخرمش المواسير."],["إيه أهم حاجة تعرفها عن مكان الثلاجة والتهوية؟","سيب مسافة ورا الثلاجة وجوانبها حسب كتالوجها عشان الحرارة تطلع، وبعدها عن البوتاجاز والشمس المباشرة، لأن السخونة حوالينها بتضعف التبريد."],["في موضوعنا، الروائح الكريهة معناها إيه عمليًا؟","نضّف أي أكل بايظ وانسكابات، وحط علبة بيكربونات صودا مفتوحة تمتص الريحة، وراجع مصرف تصريف الميه لو الريحة راجعة من ورا."],["لو سألتك عن أصوات غريبة، هتقول إيه؟","الطقطقة الخفيفة طبيعية مع تمدد البلاستيك، لكن الخبط المستمر أو صوت مروحة بتحك في تلج محتاج فحص، خصوصًا لو معاه ضعف تبريد."],["إزاي تتعامل صح مع نقل الثلاجة وتشغيلها؟","انقلها واقفة قدر الإمكان، وبعد النقل سيبها واقفة ساعات قبل التشغيل حسب الكتالوج عشان زيت الكومبريسور يرجع مكانه وما يتضرش."],["إيه أهم تنبيه سلامة في الثلاجة؟","افصل الكهرباء قبل أي فك أو تنظيف عميق، وما تلمسش مواسير الغاز ولا تحاول تشحن فريون بنفسك؛ دي شغل فني مختص."],["اديني مثال محسوب يوضح فكرة عملية في الثلاجة؟","مثال محسوب: لو الثلاجة بتستهلك 120 وات وبتشتغل فعليًا 12 ساعة في اليوم، الاستهلاك = 120×12÷1000 = 1.44 كيلووات ساعة يوميًا، يعني حوالي 43 كيلووات ساعة في الشهر."]]};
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
else root.AimioWashingmachine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"washingmachine","name":"غسالة الملابس","trigger":"غسالة ملابس","emoji":"👕","intro":"أنا مساعد غسالة الملابس 👕 أساعدك تختار البرنامج والحمولة والمسحوق، وتفهم الاهتزاز والتسريب وعدم العصر خطوة بخطوة. تنبيه سلامة: افصل الكهرباء واقفل محبس الميه قبل فك أي خرطوم أو فلتر، وما تشغّلش الغسالة لو فيه تسريب واصل للكهرباء.","calcExample":"مثال محسوب: لو سعة الغسالة 8 كيلو، الحمولة المريحة للقطن حوالي 6 إلى 7 كيلو هدوم ناشفة؛ لو حطيت 10 كيلو هتضغط على الموتور والغسيل مش هينضف كويس.","concepts":[["حمولة","الحمولة الصح","ما تملاش الحلة على آخرها؛ الهدوم محتاجة مساحة تتحرك في الميه. الحمولة الزيادة بتضعف التنظيف وبتزود الاهتزاز وتعب المساعدين."],["برامج","اختيار البرنامج","القطن لليومي، والحساس للصوف والحرير، والسريع للحمولات الخفيفة قليلة الاتساخ. الحرارة العالية مش دايمًا أنضف وبتبهت الألوان وبتستهلك كهرباء."],["مسحوق","كمية المسحوق","المسحوق الزيادة بيعمل رغوة ورواسب وريحة كمكمة، والقليل ما بينضفش. التزم بعلامة الدرج ونوع مسحوق مناسب للغسالات الأوتوماتيك."],["اهتزاز","الاهتزاز والمشي","اتأكد إن الغسالة مستوية على الأرض ومسامير النقل اتشالت من ورا، ووزّع الهدوم وما تغسلش قطعة تقيلة واحدة لوحدها عشان ما تخبطش الحلة."],["عصر","الغسالة مش بتعصر","أسباب شائعة: حمولة مش متوازنة، فلتر صرف مسدود، أو خرطوم الصرف متني. نضّف الفلتر بحذر بعد فصل الكهرباء وجهّز فوطة لميه هتنزل."],["ريحة","ريحة الكمكمة","سيب الباب والدرج مفتوحين شوية بعد الغسيل للتهوية، ونضّف جوان الباب والفلتر، واعمل دورة تنظيف حلة حسب الكتالوج من وقت للتاني."],["فرز","فرز الهدوم","افصل الأبيض عن الملون، واقفل السوسته والخطافات، وقلّب الهدوم المطبوعة على ضهرها، وراجع الجيوب عشان العملات والمناديل ما تبوّظش الغسلة."],["خراطيم","خراطيم الميه والصرف","راجع الخراطيم كل فترة لأي تشقق أو انتفاخ، وما تزنقش خرطوم الصرف ولا ترفعه زيادة عن اللي الكتالوج بيقوله عشان الصرف يشتغل صح."]],"quiz":[["في موضوعنا، الحمولة الصح معناها إيه عمليًا؟","ما تملاش الحلة على آخرها؛ الهدوم محتاجة مساحة تتحرك في الميه. الحمولة الزيادة بتضعف التنظيف وبتزود الاهتزاز وتعب المساعدين."],["لو سألتك عن اختيار البرنامج، هتقول إيه؟","القطن لليومي، والحساس للصوف والحرير، والسريع للحمولات الخفيفة قليلة الاتساخ. الحرارة العالية مش دايمًا أنضف وبتبهت الألوان وبتستهلك كهرباء."],["إزاي تتعامل صح مع كمية المسحوق؟","المسحوق الزيادة بيعمل رغوة ورواسب وريحة كمكمة، والقليل ما بينضفش. التزم بعلامة الدرج ونوع مسحوق مناسب للغسالات الأوتوماتيك."],["إيه أهم حاجة تعرفها عن الاهتزاز والمشي؟","اتأكد إن الغسالة مستوية على الأرض ومسامير النقل اتشالت من ورا، ووزّع الهدوم وما تغسلش قطعة تقيلة واحدة لوحدها عشان ما تخبطش الحلة."],["في موضوعنا، الغسالة مش بتعصر معناها إيه عمليًا؟","أسباب شائعة: حمولة مش متوازنة، فلتر صرف مسدود، أو خرطوم الصرف متني. نضّف الفلتر بحذر بعد فصل الكهرباء وجهّز فوطة لميه هتنزل."],["لو سألتك عن ريحة الكمكمة، هتقول إيه؟","سيب الباب والدرج مفتوحين شوية بعد الغسيل للتهوية، ونضّف جوان الباب والفلتر، واعمل دورة تنظيف حلة حسب الكتالوج من وقت للتاني."],["إزاي تتعامل صح مع فرز الهدوم؟","افصل الأبيض عن الملون، واقفل السوسته والخطافات، وقلّب الهدوم المطبوعة على ضهرها، وراجع الجيوب عشان العملات والمناديل ما تبوّظش الغسلة."],["إيه أهم حاجة تعرفها عن خراطيم الميه والصرف؟","راجع الخراطيم كل فترة لأي تشقق أو انتفاخ، وما تزنقش خرطوم الصرف ولا ترفعه زيادة عن اللي الكتالوج بيقوله عشان الصرف يشتغل صح."],["إيه أهم تنبيه سلامة في غسالة الملابس؟","افصل الكهرباء واقفل محبس الميه قبل فك أي خرطوم أو فلتر، وما تشغّلش الغسالة لو فيه تسريب واصل للكهرباء."],["اديني مثال محسوب يوضح فكرة عملية في غسالة الملابس؟","مثال محسوب: لو سعة الغسالة 8 كيلو، الحمولة المريحة للقطن حوالي 6 إلى 7 كيلو هدوم ناشفة؛ لو حطيت 10 كيلو هتضغط على الموتور والغسيل مش هينضف كويس."]]};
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
else root.AimioClothesdryer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"clothesdryer","name":"مجفف الملابس","trigger":"مجفف ملابس","emoji":"🌬️","intro":"أنا مساعد مجفف الملابس 🌬️ أساعدك تختار حرارة التجفيف، تحمي هدومك من الانكماش، وتحافظ على الفلتر والتهوية. تنبيه سلامة: نضّف فلتر الوبر بعد كل مرة، لأن تراكمه خطر حريق وبيضعف التجفيف؛ وما تجففش هدوم ملوثة ببنزين أو زيوت قابلة للاشتعال.","calcExample":"مثال محسوب: لو المجفف 2500 وات واشتغل 45 دقيقة، الاستهلاك = 2.5×0.75 = 1.875 كيلووات ساعة للغسلة الواحدة تقريبًا.","concepts":[["فلتر الوبر","فلتر الوبر","شيل الوبر من الفلتر بعد كل دورة، واغسله لو عليه طبقة منعم قماش، لأن انسداده بيطوّل الوقت ويرفع الحرارة جوّه المجفف."],["حرارة","درجات الحرارة","الحرارة العالية للقطن والفوط، والمتوسطة للمخلوط، والمنخفضة أو الهوا البارد للحساس والرياضي عشان ما ينكمشش أو يسيح."],["انكماش","انكماش الهدوم","الصوف والقطن غير المعالج بينكمشوا بالحرارة والحركة، فاقرأ تيكت الهدوم وجرّب قطعة واحدة الأول لو مش متأكد."],["حمولة","حمولة المجفف","الحمولة الزيادة بتخلي الهدوم تطلع مندّية ومكرمشة، والقليلة أوي بتهدر كهرباء. سيب مساحة للهوا السخن يلف حوالين الهدوم."],["تهوية","تهوية المجفف","المجفف اللي بيطرد هوا لازم خرطومه يكون قصير ومش متني وطالع لبره، لأن الرطوبة المحبوسة بتعمل عفن وبتضعف التجفيف."],["كرمشة","تقليل الكرمشة","طلّع الهدوم على طول بعد الدورة وعلّقها أو اطويها، واستخدم برنامج ضد الكرمشة لو موجود بدل ما تسيبها مكومة سخنة."],["حساس رطوبة","حساس الرطوبة","برامج الحساس بتوقف لما الهدوم تنشف وبتوفر كهرباء، لكن المنعم والرواسب على الحساس ممكن تخليه يوقف بدري؛ نضّفه حسب الكتالوج."],["تكثيف","مجفف التكثيف والمضخة الحرارية","مجفف التكثيف بيجمع الميه في درج لازم يتفضى، والمضخة الحرارية أوفر في الكهرباء لكن أبطأ وفلترها محتاج عناية منتظمة."]],"quiz":[["لو سألتك عن فلتر الوبر، هتقول إيه؟","شيل الوبر من الفلتر بعد كل دورة، واغسله لو عليه طبقة منعم قماش، لأن انسداده بيطوّل الوقت ويرفع الحرارة جوّه المجفف."],["إزاي تتعامل صح مع درجات الحرارة؟","الحرارة العالية للقطن والفوط، والمتوسطة للمخلوط، والمنخفضة أو الهوا البارد للحساس والرياضي عشان ما ينكمشش أو يسيح."],["إيه أهم حاجة تعرفها عن انكماش الهدوم؟","الصوف والقطن غير المعالج بينكمشوا بالحرارة والحركة، فاقرأ تيكت الهدوم وجرّب قطعة واحدة الأول لو مش متأكد."],["في موضوعنا، حمولة المجفف معناها إيه عمليًا؟","الحمولة الزيادة بتخلي الهدوم تطلع مندّية ومكرمشة، والقليلة أوي بتهدر كهرباء. سيب مساحة للهوا السخن يلف حوالين الهدوم."],["لو سألتك عن تهوية المجفف، هتقول إيه؟","المجفف اللي بيطرد هوا لازم خرطومه يكون قصير ومش متني وطالع لبره، لأن الرطوبة المحبوسة بتعمل عفن وبتضعف التجفيف."],["إزاي تتعامل صح مع تقليل الكرمشة؟","طلّع الهدوم على طول بعد الدورة وعلّقها أو اطويها، واستخدم برنامج ضد الكرمشة لو موجود بدل ما تسيبها مكومة سخنة."],["إيه أهم حاجة تعرفها عن حساس الرطوبة؟","برامج الحساس بتوقف لما الهدوم تنشف وبتوفر كهرباء، لكن المنعم والرواسب على الحساس ممكن تخليه يوقف بدري؛ نضّفه حسب الكتالوج."],["في موضوعنا، مجفف التكثيف والمضخة الحرارية معناها إيه عمليًا؟","مجفف التكثيف بيجمع الميه في درج لازم يتفضى، والمضخة الحرارية أوفر في الكهرباء لكن أبطأ وفلترها محتاج عناية منتظمة."],["إيه أهم تنبيه سلامة في مجفف الملابس؟","نضّف فلتر الوبر بعد كل مرة، لأن تراكمه خطر حريق وبيضعف التجفيف؛ وما تجففش هدوم ملوثة ببنزين أو زيوت قابلة للاشتعال."],["اديني مثال محسوب يوضح فكرة عملية في مجفف الملابس؟","مثال محسوب: لو المجفف 2500 وات واشتغل 45 دقيقة، الاستهلاك = 2.5×0.75 = 1.875 كيلووات ساعة للغسلة الواحدة تقريبًا."]]};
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
else root.AimioOven = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"oven","name":"الفرن المنزلي","trigger":"فرن منزلي","emoji":"🔥","intro":"أنا مساعد الفرن المنزلي 🔥 أساعدك تظبط الحرارة والرفوف ووقت التسوية، وتفهم فرق الغاز والكهرباء والشواية والمروحة. تنبيه سلامة: الفرن والشواية سخنين جدًا؛ استخدم جوانتي فرن ناشف، وبعّد الأطفال والدهون القريبة من النار، ولو شميت ريحة غاز اقفل المحبس وافتح الشبابيك وما تولّعش نور.","calcExample":"مثال محسوب: لو وصفة على 180 درجة لمدة 40 دقيقة وفرنك بيحمى زيادة 10 درجات، جرّب 170 درجة وراقب آخر 10 دقايق بدل ما تقلل الوقت فجأة.","concepts":[["تسخين","التسخين المسبق","سخّن الفرن قبل دخول الأكل خصوصًا للمخبوزات، لأن الدخول على فرن بارد بيبوّظ الارتفاع والتسوية وبيطوّل الوقت."],["رفوف","موضع الرف","الرف الأوسط هو الأساس لمعظم الأكل، والعلوي للتحمير، والسفلي لقاعدة بيتزا أو فطير عايزة قرمشة من تحت."],["مروحة","فرن المروحة","المروحة بتوزع الحرارة أسرع، فغالبًا بنقلل الحرارة حوالي 20 درجة أو الوقت شوية عن الوصفة العادية ونراقب النتيجة."],["غاز وكهرباء","فرق الغاز والكهرباء","فرن الغاز رطوبته أعلى وحرارته من تحت غالبًا، والكهرباء أثبت في الحرارة. كل فرن له طبع، فجرّب ودوّن ملاحظاتك."],["شواية","الشواية العلوية","الشواية للتحمير السريع من فوق وبتحتاج مراقبة لحظة بلحظة، لأن الأكل ممكن يتحرق في دقايق خصوصًا لو قريب من العنصر."],["ترمومتر","ترمومتر الفرن","ترمومتر فرن بسيط بيكشف فرق حرارة المؤشر عن الحقيقة، وده بيحل مشاكل كيك بيهبط أو أكل بيتحمر من بره وني من جوّه."],["تنظيف","تنظيف الفرن","نضّف الدهون المتراكمة أول بأول بعد ما يبرد وافصل الكهرباء أو الغاز حسب النوع، لأن الدهون القديمة بتدخن وبتعمل ريحة وطعم وحش."],["باب","باب الفرن وجوانه","لو الحرارة بتتسرب من الباب التسوية هتضعف والواجهة هتسخن زيادة. ما تحطش وزن على الباب المفتوح وما تقفلوش بعنف."]],"quiz":[["إزاي تتعامل صح مع التسخين المسبق؟","سخّن الفرن قبل دخول الأكل خصوصًا للمخبوزات، لأن الدخول على فرن بارد بيبوّظ الارتفاع والتسوية وبيطوّل الوقت."],["إيه أهم حاجة تعرفها عن موضع الرف؟","الرف الأوسط هو الأساس لمعظم الأكل، والعلوي للتحمير، والسفلي لقاعدة بيتزا أو فطير عايزة قرمشة من تحت."],["في موضوعنا، فرن المروحة معناها إيه عمليًا؟","المروحة بتوزع الحرارة أسرع، فغالبًا بنقلل الحرارة حوالي 20 درجة أو الوقت شوية عن الوصفة العادية ونراقب النتيجة."],["لو سألتك عن فرق الغاز والكهرباء، هتقول إيه؟","فرن الغاز رطوبته أعلى وحرارته من تحت غالبًا، والكهرباء أثبت في الحرارة. كل فرن له طبع، فجرّب ودوّن ملاحظاتك."],["إزاي تتعامل صح مع الشواية العلوية؟","الشواية للتحمير السريع من فوق وبتحتاج مراقبة لحظة بلحظة، لأن الأكل ممكن يتحرق في دقايق خصوصًا لو قريب من العنصر."],["إيه أهم حاجة تعرفها عن ترمومتر الفرن؟","ترمومتر فرن بسيط بيكشف فرق حرارة المؤشر عن الحقيقة، وده بيحل مشاكل كيك بيهبط أو أكل بيتحمر من بره وني من جوّه."],["في موضوعنا، تنظيف الفرن معناها إيه عمليًا؟","نضّف الدهون المتراكمة أول بأول بعد ما يبرد وافصل الكهرباء أو الغاز حسب النوع، لأن الدهون القديمة بتدخن وبتعمل ريحة وطعم وحش."],["لو سألتك عن باب الفرن وجوانه، هتقول إيه؟","لو الحرارة بتتسرب من الباب التسوية هتضعف والواجهة هتسخن زيادة. ما تحطش وزن على الباب المفتوح وما تقفلوش بعنف."],["إيه أهم تنبيه سلامة في الفرن المنزلي؟","الفرن والشواية سخنين جدًا؛ استخدم جوانتي فرن ناشف، وبعّد الأطفال والدهون القريبة من النار، ولو شميت ريحة غاز اقفل المحبس وافتح الشبابيك وما تولّعش نور."],["اديني مثال محسوب يوضح فكرة عملية في الفرن المنزلي؟","مثال محسوب: لو وصفة على 180 درجة لمدة 40 دقيقة وفرنك بيحمى زيادة 10 درجات، جرّب 170 درجة وراقب آخر 10 دقايق بدل ما تقلل الوقت فجأة."]]};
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
else root.AimioMicrowave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"microwave","name":"الميكروويف","trigger":"ميكروويف","emoji":"📡","intro":"أنا مساعد الميكروويف 📡 أساعدك تسخّن وتفك التجميد وتطبخ بسرعة، وتعرف إيه ينفع يدخل وإيه خطر. تنبيه سلامة: ما تحطش معدن ولا فويل ولا أطباق بمدهّب، وما تسخّنش بيض بقشره أو علب مقفولة؛ ولو الباب أو الشبك تالف وقّف الاستخدام وروح لفني.","calcExample":"مثال محسوب: لو الميكروويف 1000 وات وسخّنت 3 دقايق، الاستهلاك = 1×(3÷60)=0.05 كيلووات ساعة، يعني تكلفة بسيطة جدًا مقارنة بالفرن.","concepts":[["موجات","الميكروويف بيشتغل إزاي","الموجات بتهز جزيئات الميه في الأكل فتسخنه من جوّه لبره نسبيًا، عشان كده الأكل الرطب بيسخن أسرع من الناشف."],["أواني","الأواني المناسبة","الزجاج والسيراميك والبلاستيك المكتوب عليه آمن للميكروويف ينفعوا، والمعدن بيعكس الموجات وممكن يعمل شرر ويبوّظ الجهاز."],["تغطية","تغطية الأكل","غطّي الأكل بغطا مناسب أو منديل مطبخ رطب عشان يحتفظ بالبخار وما يطرطشش، وسيب فتحة صغيرة للبخار يطلع."],["تقليب","التقليب والراحة","قلّب الأكل في نص الوقت وسيبه يرتاح دقيقة بعد التسخين، لأن الحرارة بتتوزع وبتكمل تسوية النقط الباردة."],["فك تجميد","فك التجميد","استخدم برنامج فك التجميد أو قوة منخفضة على فترات، لأن القوة العالية بتطبخ الأطراف وتسيب القلب مجمد."],["قوة","مستويات القوة","القوة الكاملة للميه والشوربة، والمتوسطة للأرز والمكرونة، والمنخفضة للزبدة والشوكولاتة والأكل الحساس."],["نقاط ساخنة","النقاط الساخنة","الأكل ممكن يكون بارد من بره وسخن جدًا من جوّه، فدوّق بحذر خصوصًا أكل الأطفال ورجّ الزجاجة أو قلّبها قبل التقديم."],["تنظيف","تنظيف الميكروويف","سخّن كباية ميه بليمون دقايق عشان البخار يفك الدهون، وامسح بفوطة ناعمة، وما تستخدمش سلك خشن على السطح الداخلي."]],"quiz":[["إيه أهم حاجة تعرفها عن الميكروويف بيشتغل إزاي؟","الموجات بتهز جزيئات الميه في الأكل فتسخنه من جوّه لبره نسبيًا، عشان كده الأكل الرطب بيسخن أسرع من الناشف."],["في موضوعنا، الأواني المناسبة معناها إيه عمليًا؟","الزجاج والسيراميك والبلاستيك المكتوب عليه آمن للميكروويف ينفعوا، والمعدن بيعكس الموجات وممكن يعمل شرر ويبوّظ الجهاز."],["لو سألتك عن تغطية الأكل، هتقول إيه؟","غطّي الأكل بغطا مناسب أو منديل مطبخ رطب عشان يحتفظ بالبخار وما يطرطشش، وسيب فتحة صغيرة للبخار يطلع."],["إزاي تتعامل صح مع التقليب والراحة؟","قلّب الأكل في نص الوقت وسيبه يرتاح دقيقة بعد التسخين، لأن الحرارة بتتوزع وبتكمل تسوية النقط الباردة."],["إيه أهم حاجة تعرفها عن فك التجميد؟","استخدم برنامج فك التجميد أو قوة منخفضة على فترات، لأن القوة العالية بتطبخ الأطراف وتسيب القلب مجمد."],["في موضوعنا، مستويات القوة معناها إيه عمليًا؟","القوة الكاملة للميه والشوربة، والمتوسطة للأرز والمكرونة، والمنخفضة للزبدة والشوكولاتة والأكل الحساس."],["لو سألتك عن النقاط الساخنة، هتقول إيه؟","الأكل ممكن يكون بارد من بره وسخن جدًا من جوّه، فدوّق بحذر خصوصًا أكل الأطفال ورجّ الزجاجة أو قلّبها قبل التقديم."],["إزاي تتعامل صح مع تنظيف الميكروويف؟","سخّن كباية ميه بليمون دقايق عشان البخار يفك الدهون، وامسح بفوطة ناعمة، وما تستخدمش سلك خشن على السطح الداخلي."],["إيه أهم تنبيه سلامة في الميكروويف؟","ما تحطش معدن ولا فويل ولا أطباق بمدهّب، وما تسخّنش بيض بقشره أو علب مقفولة؛ ولو الباب أو الشبك تالف وقّف الاستخدام وروح لفني."],["اديني مثال محسوب يوضح فكرة عملية في الميكروويف؟","مثال محسوب: لو الميكروويف 1000 وات وسخّنت 3 دقايق، الاستهلاك = 1×(3÷60)=0.05 كيلووات ساعة، يعني تكلفة بسيطة جدًا مقارنة بالفرن."]]};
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
else root.AimioBlender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"blender","name":"خلاط المطبخ","trigger":"خلاط مطبخ","emoji":"🥤","intro":"أنا مساعد خلاط المطبخ 🥤 أساعدك تعمل عصائر وشورب وصوصات، وتختار السرعة وتحافظ على الشفرات والجوان. تنبيه سلامة: ما تحطش إيدك أو معلقة جوّه الخلاط وهو شغال، وافصل الفيشة قبل الفك والتنظيف؛ الشفرات حادة حتى وهي واقفة.","calcExample":"مثال محسوب: لو هتعمل سموذي 600 مللي في خلاط سعته 1.5 لتر، املاه لحد 40٪ بس عشان الخليط يتحرك وما يفيضش من الغطا.","concepts":[["ترتيب","ترتيب المكونات","حط السوائل الأول وبعدين الطري وبعدين التلج أو المجمد فوق، عشان الشفرات تلاقي سائل يحرّك الخليط من أول ثانية."],["سرعات","السرعات والنبض","ابدأ بسرعة قليلة وبعدين علّي، واستخدم النبض المتقطع للتكسير والتحكم بدل التشغيل المستمر اللي بيسخن الموتور."],["تلج","تكسير التلج","مش كل خلاط يقدر على التلج الجاف؛ ضيف شوية سائل وكمية تلج معقولة، ولو الصوت بقى عنيف وقّف وقلّب بعد فصل الكهرباء."],["سخن","خلط الشوربة السخنة","ما تملاش الخلاط أكتر من نصه بالأكل السخن وافتح فتحة الغطا وغطيها بفوطة، لأن البخار بيضغط وممكن ينفجر الغطا."],["شفرات","الشفرات والجوان","لو فيه تسريب من تحت غالبًا الجوان مش راكب صح أو اتآكل. ركّبه مستقيم وما تشدّش القاعدة بعنف زيادة."],["تنظيف","تنظيف الخلاط","اشطف بسرعة بعد الاستخدام، واخلط ميه دافية بنقطة صابون ثواني، وبعدين افصل وفك واغسل بحذر من الشفرات."],["موتور","ريحة شياط أو سخونة","لو الموتور سخن أو طلع ريحة، وقّف وسيبه يبرد وقلل الحمولة؛ الخليط التقيل من غير سائل بيجهد الموتور جدًا."],["اختيار","اختيار خلاط مناسب","بص على قوة الموتور وخامة الشفشق وسهولة الفك، مش الوات بس؛ شفشق زجاج تقيل وثابت، والبلاستيك أخف وأأمن مع الأطفال."]],"quiz":[["في موضوعنا، ترتيب المكونات معناها إيه عمليًا؟","حط السوائل الأول وبعدين الطري وبعدين التلج أو المجمد فوق، عشان الشفرات تلاقي سائل يحرّك الخليط من أول ثانية."],["لو سألتك عن السرعات والنبض، هتقول إيه؟","ابدأ بسرعة قليلة وبعدين علّي، واستخدم النبض المتقطع للتكسير والتحكم بدل التشغيل المستمر اللي بيسخن الموتور."],["إزاي تتعامل صح مع تكسير التلج؟","مش كل خلاط يقدر على التلج الجاف؛ ضيف شوية سائل وكمية تلج معقولة، ولو الصوت بقى عنيف وقّف وقلّب بعد فصل الكهرباء."],["إيه أهم حاجة تعرفها عن خلط الشوربة السخنة؟","ما تملاش الخلاط أكتر من نصه بالأكل السخن وافتح فتحة الغطا وغطيها بفوطة، لأن البخار بيضغط وممكن ينفجر الغطا."],["في موضوعنا، الشفرات والجوان معناها إيه عمليًا؟","لو فيه تسريب من تحت غالبًا الجوان مش راكب صح أو اتآكل. ركّبه مستقيم وما تشدّش القاعدة بعنف زيادة."],["لو سألتك عن تنظيف الخلاط، هتقول إيه؟","اشطف بسرعة بعد الاستخدام، واخلط ميه دافية بنقطة صابون ثواني، وبعدين افصل وفك واغسل بحذر من الشفرات."],["إزاي تتعامل صح مع ريحة شياط أو سخونة؟","لو الموتور سخن أو طلع ريحة، وقّف وسيبه يبرد وقلل الحمولة؛ الخليط التقيل من غير سائل بيجهد الموتور جدًا."],["إيه أهم حاجة تعرفها عن اختيار خلاط مناسب؟","بص على قوة الموتور وخامة الشفشق وسهولة الفك، مش الوات بس؛ شفشق زجاج تقيل وثابت، والبلاستيك أخف وأأمن مع الأطفال."],["إيه أهم تنبيه سلامة في خلاط المطبخ؟","ما تحطش إيدك أو معلقة جوّه الخلاط وهو شغال، وافصل الفيشة قبل الفك والتنظيف؛ الشفرات حادة حتى وهي واقفة."],["اديني مثال محسوب يوضح فكرة عملية في خلاط المطبخ؟","مثال محسوب: لو هتعمل سموذي 600 مللي في خلاط سعته 1.5 لتر، املاه لحد 40٪ بس عشان الخليط يتحرك وما يفيضش من الغطا."]]};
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
else root.AimioJuicer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"juicer","name":"عصارة الفواكه","trigger":"عصارة فواكه","emoji":"🍊","intro":"أنا مساعد عصارة الفواكه 🍊 أساعدك تفرق بين العصارة البطيئة والسريعة، وتطلع عصير أكتر بتنظيف أسهل. تنبيه سلامة: ما تدخلش إيدك أو معلقة في فتحة التغذية وهي شغالة، واستخدم الدافع المخصص، وافصل الكهرباء قبل الفك والغسيل.","calcExample":"مثال محسوب: لو عصرت كيلو برتقال وطلع 450 مللي عصير، نسبة العائد 45٪ من الوزن تقريبًا، وده رقم تقارن بيه كفاءة عصارتك.","concepts":[["بطيئة وسريعة","العصارة البطيئة والسريعة","البطيئة بتعصر بالضغط وبتطلع عصير أهدى ورغوة أقل، والسريعة بتقطع بالطرد المركزي وأسرع لكن أكسدتها ورغوتها أعلى."],["تحضير","تحضير الفاكهة","اغسل الفاكهة وشيل البذر القاسي والقشر المر زي قشر البرتقال السميك، وقطّع على قد فتحة التغذية عشان ما تزقش بعنف."],["خضار ورقي","الخضار الورقي","السبانخ والبقدونس بينفعوا أكتر في العصارة البطيئة، ولفّهم مع قطعة فاكهة صلبة زي التفاح عشان يتعصروا أحسن."],["ألياف","الألياف والعصير","العصير من غير ألياف بيرفع سكر الدم أسرع من أكل الفاكهة كاملة، فخلي العصير جزء من نظامك مش بديل دائم للفاكهة."],["انسداد","انسداد العصارة","لو العصارة اتكتمت وقّف واعكس الاتجاه لو فيه زر عكسي، وما تزودش دفع؛ الألياف الطويلة زي الكرفس ممكن تلف وتسد."],["تنظيف","التنظيف الفوري","اغسل الأجزاء على طول بعد العصر لأن اللب بينشف وبيصعّب التنظيف وبيعمل ريحة، واستخدم فرشة المصفاة المرفقة."],["تخزين","تخزين العصير الطازج","اشرب العصير بسرعة أو خزّنه في إزازة مليانة على آخرها في الثلاجة عشان الهوا يقل، ولونه ممكن يتغير بالأكسدة."],["ليمون","إضافة الليمون","عصرة ليمون بتحسّن الطعم وبتقلل تغيّر اللون شوية، لكنها ما بتحفظش العصير أيام؛ التبريد والسرعة أهم."]],"quiz":[["لو سألتك عن العصارة البطيئة والسريعة، هتقول إيه؟","البطيئة بتعصر بالضغط وبتطلع عصير أهدى ورغوة أقل، والسريعة بتقطع بالطرد المركزي وأسرع لكن أكسدتها ورغوتها أعلى."],["إزاي تتعامل صح مع تحضير الفاكهة؟","اغسل الفاكهة وشيل البذر القاسي والقشر المر زي قشر البرتقال السميك، وقطّع على قد فتحة التغذية عشان ما تزقش بعنف."],["إيه أهم حاجة تعرفها عن الخضار الورقي؟","السبانخ والبقدونس بينفعوا أكتر في العصارة البطيئة، ولفّهم مع قطعة فاكهة صلبة زي التفاح عشان يتعصروا أحسن."],["في موضوعنا، الألياف والعصير معناها إيه عمليًا؟","العصير من غير ألياف بيرفع سكر الدم أسرع من أكل الفاكهة كاملة، فخلي العصير جزء من نظامك مش بديل دائم للفاكهة."],["لو سألتك عن انسداد العصارة، هتقول إيه؟","لو العصارة اتكتمت وقّف واعكس الاتجاه لو فيه زر عكسي، وما تزودش دفع؛ الألياف الطويلة زي الكرفس ممكن تلف وتسد."],["إزاي تتعامل صح مع التنظيف الفوري؟","اغسل الأجزاء على طول بعد العصر لأن اللب بينشف وبيصعّب التنظيف وبيعمل ريحة، واستخدم فرشة المصفاة المرفقة."],["إيه أهم حاجة تعرفها عن تخزين العصير الطازج؟","اشرب العصير بسرعة أو خزّنه في إزازة مليانة على آخرها في الثلاجة عشان الهوا يقل، ولونه ممكن يتغير بالأكسدة."],["في موضوعنا، إضافة الليمون معناها إيه عمليًا؟","عصرة ليمون بتحسّن الطعم وبتقلل تغيّر اللون شوية، لكنها ما بتحفظش العصير أيام؛ التبريد والسرعة أهم."],["إيه أهم تنبيه سلامة في عصارة الفواكه؟","ما تدخلش إيدك أو معلقة في فتحة التغذية وهي شغالة، واستخدم الدافع المخصص، وافصل الكهرباء قبل الفك والغسيل."],["اديني مثال محسوب يوضح فكرة عملية في عصارة الفواكه؟","مثال محسوب: لو عصرت كيلو برتقال وطلع 450 مللي عصير، نسبة العائد 45٪ من الوزن تقريبًا، وده رقم تقارن بيه كفاءة عصارتك."]]};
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
else root.AimioVacuumcleaner = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"vacuumcleaner","name":"المكنسة الكهربائية","trigger":"مكنسة كهربائية","emoji":"🧹","intro":"أنا مساعد المكنسة الكهربائية 🧹 أساعدك تختار النوع، تحافظ على الشفط، وتنضف الفلاتر من غير ما تبوّظ الموتور. تنبيه سلامة: ما تشفطش ميه أو رماد سخن أو زجاج مكسور بمكنسة عادية، وافصلها قبل تغيير الكيس أو فك أي انسداد.","calcExample":"مثال محسوب: لو مكنسة 1600 وات اشتغلت نص ساعة، الاستهلاك = 1.6×0.5 = 0.8 كيلووات ساعة، فالشفط الكويس أهم من رقم الوات لوحده.","concepts":[["شفط","قوة الشفط الحقيقية","الوات بيقيس استهلاك الكهرباء مش الشفط نفسه؛ بص على تدفق الهوا وتصميم الرأس والفلتر النضيف عشان نتيجة حقيقية."],["فلتر","الفلاتر","الفلتر المسدود بيخنق الشفط وبيسخّن الموتور. نضّف أو غيّر الفلتر حسب الكتالوج، وسيبه ينشف تمامًا لو غسلته قبل التركيب."],["كيس وبدون","بكيس وبدون كيس","اللي بكيس بتحافظ على الشفط مدة أطول وتنظيفها أنضف، وبدون كيس بتوفر أكياس لكن علبتها وفلترها محتاجين تفريغ وتنظيف متكرر."],["رؤوس","رؤوس التنظيف","رأس السجاد بفرشة دوّارة بيرفع الوبر، ورأس الأرض الصلبة الناعم بيحمي الباركيه، وفوهة الشقوق للزوايا وبين الكنب."],["انسداد","ضعف الشفط المفاجئ","دور على انسداد في الخرطوم أو الأنبوبة أو الرأس، وراجع امتلاء الكيس أو العلبة قبل ما تظن إن الموتور باظ."],["سلك وبطارية","سلكية ولاسلكية","السلكية أقوى لشغل طويل، واللاسلكية أخف وأسرع للتنظيف اليومي لكن بطاريتها ووقت تشغيلها محدودين."],["سجاد","تنظيف السجاد","امشِ ببطء رايح جاي عشان الفرشة ترفع التراب من العمق، والسرعة الزيادة بتعدي على الوسخ من غير ما تشفطه."],["تخزين","تخزين المكنسة","فضّي العلبة وخزّنها في مكان ناشف، وما تشدّش السلك من آخره بعنف عشان ما تقطعش التوصيلات الداخلية."]],"quiz":[["إزاي تتعامل صح مع قوة الشفط الحقيقية؟","الوات بيقيس استهلاك الكهرباء مش الشفط نفسه؛ بص على تدفق الهوا وتصميم الرأس والفلتر النضيف عشان نتيجة حقيقية."],["إيه أهم حاجة تعرفها عن الفلاتر؟","الفلتر المسدود بيخنق الشفط وبيسخّن الموتور. نضّف أو غيّر الفلتر حسب الكتالوج، وسيبه ينشف تمامًا لو غسلته قبل التركيب."],["في موضوعنا، بكيس وبدون كيس معناها إيه عمليًا؟","اللي بكيس بتحافظ على الشفط مدة أطول وتنظيفها أنضف، وبدون كيس بتوفر أكياس لكن علبتها وفلترها محتاجين تفريغ وتنظيف متكرر."],["لو سألتك عن رؤوس التنظيف، هتقول إيه؟","رأس السجاد بفرشة دوّارة بيرفع الوبر، ورأس الأرض الصلبة الناعم بيحمي الباركيه، وفوهة الشقوق للزوايا وبين الكنب."],["إزاي تتعامل صح مع ضعف الشفط المفاجئ؟","دور على انسداد في الخرطوم أو الأنبوبة أو الرأس، وراجع امتلاء الكيس أو العلبة قبل ما تظن إن الموتور باظ."],["إيه أهم حاجة تعرفها عن سلكية ولاسلكية؟","السلكية أقوى لشغل طويل، واللاسلكية أخف وأسرع للتنظيف اليومي لكن بطاريتها ووقت تشغيلها محدودين."],["في موضوعنا، تنظيف السجاد معناها إيه عمليًا؟","امشِ ببطء رايح جاي عشان الفرشة ترفع التراب من العمق، والسرعة الزيادة بتعدي على الوسخ من غير ما تشفطه."],["لو سألتك عن تخزين المكنسة، هتقول إيه؟","فضّي العلبة وخزّنها في مكان ناشف، وما تشدّش السلك من آخره بعنف عشان ما تقطعش التوصيلات الداخلية."],["إيه أهم تنبيه سلامة في المكنسة الكهربائية؟","ما تشفطش ميه أو رماد سخن أو زجاج مكسور بمكنسة عادية، وافصلها قبل تغيير الكيس أو فك أي انسداد."],["اديني مثال محسوب يوضح فكرة عملية في المكنسة الكهربائية؟","مثال محسوب: لو مكنسة 1600 وات اشتغلت نص ساعة، الاستهلاك = 1.6×0.5 = 0.8 كيلووات ساعة، فالشفط الكويس أهم من رقم الوات لوحده."]]};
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
else root.AimioClothesiron = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"clothesiron","name":"مكواة الملابس","trigger":"مكواة ملابس","emoji":"♨️","intro":"أنا مساعد مكواة الملابس ♨️ أساعدك تظبط الحرارة والبخار حسب القماش، وتحافظ على قاعدة المكواة من الترسبات. تنبيه سلامة: المكواة بتحرق بسرعة؛ ما تسيبهاش شغالة من غير مراقبة، ووقفها على قاعدتها، وبعّد السلك والمكواة السخنة عن الأطفال.","calcExample":"مثال محسوب: لو المكواة 2000 وات واشتغلت 20 دقيقة، الاستهلاك = 2×(20÷60)=0.67 كيلووات ساعة تقريبًا لجلسة كي واحدة.","concepts":[["حرارة القماش","حرارة كل قماش","الصناعي والحرير حرارة قليلة، والصوف متوسطة مع بخار، والقطن والكتان حرارة عالية. اقرأ تيكت الهدوم وابدأ بالأقل حرارة."],["بخار","استخدام البخار","البخار بيفك الكرمشة الصعبة لكنه محتاج حرارة كافية عشان ما ينقّطش ميه على الهدوم؛ املأ الخزان قبل ما تسخن المكواة."],["ميه مقطرة","نوع الميه","الميه العسرة بتعمل ترسبات كلسية تسد فتحات البخار. استخدم ميه حسب كتالوج مكواتك، وكتير من الشركات بتنصح بخليط أو ميه مقطرة."],["ترسبات","إزالة الترسبات","استخدم خاصية التنظيف الذاتي أو محلول إزالة ترسبات مخصص، واعملها بعيد عن الهدوم لأنها بتطلع ميه وسخة وترسبات."],["قاعدة","قاعدة المكواة","القاعدة الملزقة أو المخربشة بتجرّ على القماش. نضّفها وهي باردة بقطعة ناعمة ومنتج مناسب، وما تستخدمش سلك معدني."],["كرمشة","كي الهدوم المكرمشة","الهدوم المندّية شوية بتتكوي أسهل من الناشفة تمامًا، وعلّق القطعة بعد الكي لحد ما تبرد عشان الكرمشة ما ترجعش."],["حرق","علامات الحرق واللمعة","الحرارة الزيادة بتعمل لمعة على الصوف والأسود؛ اكوِ على الضهر أو حط قماشة قطن فاصلة بين المكواة والهدوم الحساسة."],["تخزين","تخزين المكواة","فضّي خزان الميه بعد الاستخدام وخزّنها واقفة على قاعدتها بعد ما تبرد، عشان ما تسرّبش ولا تصدي من جوّه."]],"quiz":[["إيه أهم حاجة تعرفها عن حرارة كل قماش؟","الصناعي والحرير حرارة قليلة، والصوف متوسطة مع بخار، والقطن والكتان حرارة عالية. اقرأ تيكت الهدوم وابدأ بالأقل حرارة."],["في موضوعنا، استخدام البخار معناها إيه عمليًا؟","البخار بيفك الكرمشة الصعبة لكنه محتاج حرارة كافية عشان ما ينقّطش ميه على الهدوم؛ املأ الخزان قبل ما تسخن المكواة."],["لو سألتك عن نوع الميه، هتقول إيه؟","الميه العسرة بتعمل ترسبات كلسية تسد فتحات البخار. استخدم ميه حسب كتالوج مكواتك، وكتير من الشركات بتنصح بخليط أو ميه مقطرة."],["إزاي تتعامل صح مع إزالة الترسبات؟","استخدم خاصية التنظيف الذاتي أو محلول إزالة ترسبات مخصص، واعملها بعيد عن الهدوم لأنها بتطلع ميه وسخة وترسبات."],["إيه أهم حاجة تعرفها عن قاعدة المكواة؟","القاعدة الملزقة أو المخربشة بتجرّ على القماش. نضّفها وهي باردة بقطعة ناعمة ومنتج مناسب، وما تستخدمش سلك معدني."],["في موضوعنا، كي الهدوم المكرمشة معناها إيه عمليًا؟","الهدوم المندّية شوية بتتكوي أسهل من الناشفة تمامًا، وعلّق القطعة بعد الكي لحد ما تبرد عشان الكرمشة ما ترجعش."],["لو سألتك عن علامات الحرق واللمعة، هتقول إيه؟","الحرارة الزيادة بتعمل لمعة على الصوف والأسود؛ اكوِ على الضهر أو حط قماشة قطن فاصلة بين المكواة والهدوم الحساسة."],["إزاي تتعامل صح مع تخزين المكواة؟","فضّي خزان الميه بعد الاستخدام وخزّنها واقفة على قاعدتها بعد ما تبرد، عشان ما تسرّبش ولا تصدي من جوّه."],["إيه أهم تنبيه سلامة في مكواة الملابس؟","المكواة بتحرق بسرعة؛ ما تسيبهاش شغالة من غير مراقبة، ووقفها على قاعدتها، وبعّد السلك والمكواة السخنة عن الأطفال."],["اديني مثال محسوب يوضح فكرة عملية في مكواة الملابس؟","مثال محسوب: لو المكواة 2000 وات واشتغلت 20 دقيقة، الاستهلاك = 2×(20÷60)=0.67 كيلووات ساعة تقريبًا لجلسة كي واحدة."]]};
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
else root.AimioWaterheater = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"waterheater","name":"سخان المياه","trigger":"سخان مياه","emoji":"🚿","intro":"أنا مساعد سخان المياه 🚿 أساعدك تختار السعة والحرارة، وتفهم الفرق بين الكهرباء والغاز والفوري، وتصينه بأمان. تنبيه سلامة: تركيب سخان الغاز وتهويته وصمام الأمان شغل فني مختص؛ ريحة غاز أو تسريب أو صوت غريب يعني وقّف الاستخدام واطلب فني فورًا.","calcExample":"مثال محسوب: أسرة 4 أفراد بتحتاج غالبًا سخان خزان 50 إلى 80 لتر حسب الاستخدام؛ لو كل فرد بيستهلك 20 لتر ميه سخنة في الدش، الإجمالي 80 لتر قبل الخلط بالبارد.","concepts":[["سعة","اختيار السعة","السعة بتتحدد بعدد الأفراد ونقاط الاستخدام في نفس الوقت، مش بحجم الحمام بس. السخان الصغير بيخلص بسرعة والكبير بيهدر طاقة في التسخين."],["حرارة","درجة حرارة السخان","حرارة حوالين 55 إلى 60 درجة توازن بين الراحة وتقليل الترسبات وخطر الحرق، والحرارة الأعلى بكتير بتزود الفقد والخطر."],["فوري وخزان","الفوري والخزان","الفوري بيسخن عند الطلب وبيوفر مكان لكنه محتاج قدرة كهرباء أو غاز عالية، والخزان بيدي ميه جاهزة لكنه بيفقد حرارة وهو واقف."],["صمام أمان","صمام الأمان","صمام الأمان بيطلع ضغط زيادة لو الحرارة عليت، ولازم يكون راكب صح ومتصل بصرف آمن، وما يتسدش أو يتلغي أبدًا."],["ترسبات","الترسبات وعمود المغنيسيوم","الميه العسرة بتعمل ترسبات على السخان وبتقلل كفاءته، وعمود المغنيسيوم بيحمي الخزان من الصدأ وبيحتاج فحص وتغيير دوري بفني."],["عزل مواسير","عزل المواسير","عزل مواسير الميه السخنة بيقلل فقد الحرارة وبيخلي الميه توصل سخنة أسرع، خصوصًا لو السخان بعيد عن الحمام."],["تسريب","تسريب السخان","نقطة ميه من وصلة ممكن تتصلح، لكن تسريب من جسم الخزان نفسه غالبًا معناه صدأ داخلي وعمره قرب يخلص؛ اقفل الميه والكهرباء وكلم فني."],["غاز","سخان الغاز والتهوية","سخان الغاز محتاج مدخنة وتهوية سليمة عشان غازات الاحتراق تطلع بره، وأي صدأ في المدخنة أو لهب أصفر كبير علامة خطر."]],"quiz":[["في موضوعنا، اختيار السعة معناها إيه عمليًا؟","السعة بتتحدد بعدد الأفراد ونقاط الاستخدام في نفس الوقت، مش بحجم الحمام بس. السخان الصغير بيخلص بسرعة والكبير بيهدر طاقة في التسخين."],["لو سألتك عن درجة حرارة السخان، هتقول إيه؟","حرارة حوالين 55 إلى 60 درجة توازن بين الراحة وتقليل الترسبات وخطر الحرق، والحرارة الأعلى بكتير بتزود الفقد والخطر."],["إزاي تتعامل صح مع الفوري والخزان؟","الفوري بيسخن عند الطلب وبيوفر مكان لكنه محتاج قدرة كهرباء أو غاز عالية، والخزان بيدي ميه جاهزة لكنه بيفقد حرارة وهو واقف."],["إيه أهم حاجة تعرفها عن صمام الأمان؟","صمام الأمان بيطلع ضغط زيادة لو الحرارة عليت، ولازم يكون راكب صح ومتصل بصرف آمن، وما يتسدش أو يتلغي أبدًا."],["في موضوعنا، الترسبات وعمود المغنيسيوم معناها إيه عمليًا؟","الميه العسرة بتعمل ترسبات على السخان وبتقلل كفاءته، وعمود المغنيسيوم بيحمي الخزان من الصدأ وبيحتاج فحص وتغيير دوري بفني."],["لو سألتك عن عزل المواسير، هتقول إيه؟","عزل مواسير الميه السخنة بيقلل فقد الحرارة وبيخلي الميه توصل سخنة أسرع، خصوصًا لو السخان بعيد عن الحمام."],["إزاي تتعامل صح مع تسريب السخان؟","نقطة ميه من وصلة ممكن تتصلح، لكن تسريب من جسم الخزان نفسه غالبًا معناه صدأ داخلي وعمره قرب يخلص؛ اقفل الميه والكهرباء وكلم فني."],["إيه أهم حاجة تعرفها عن سخان الغاز والتهوية؟","سخان الغاز محتاج مدخنة وتهوية سليمة عشان غازات الاحتراق تطلع بره، وأي صدأ في المدخنة أو لهب أصفر كبير علامة خطر."],["إيه أهم تنبيه سلامة في سخان المياه؟","تركيب سخان الغاز وتهويته وصمام الأمان شغل فني مختص؛ ريحة غاز أو تسريب أو صوت غريب يعني وقّف الاستخدام واطلب فني فورًا."],["اديني مثال محسوب يوضح فكرة عملية في سخان المياه؟","مثال محسوب: أسرة 4 أفراد بتحتاج غالبًا سخان خزان 50 إلى 80 لتر حسب الاستخدام؛ لو كل فرد بيستهلك 20 لتر ميه سخنة في الدش، الإجمالي 80 لتر قبل الخلط بالبارد."]]};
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
else root.AimioFan = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fan","name":"المروحة المنزلية","trigger":"مروحة منزلية","emoji":"🌀","intro":"أنا مساعد المروحة المنزلية 🌀 أساعدك تختار النوع والمقاس، وتوزع الهوا صح، وتنضف الريش من غير ما تبوّظ الاتزان. تنبيه سلامة: افصل المروحة قبل التنظيف أو فك الشبك، وما تدخلش صباعك أو قماشة بين الريش وهي بتلف، وثبّت مروحة السقف بفني.","calcExample":"مثال محسوب: مروحة 60 وات شغالة 8 ساعات بتستهلك 60×8÷1000=0.48 كيلووات ساعة، وهي أوفر بكتير من التكييف لو الهوا كفاية.","concepts":[["أنواع","أنواع المراوح","مروحة عمود للتنقل، وحائط لتوفير الأرض، وسقف لتوزيع هوا الأوضة كلها، ومكتب للمساحة الصغيرة. اختيار النوع حسب المكان والاستخدام."],["اتجاه","اتجاه دوران مروحة السقف","في الصيف خلي الهوا ينزل لتحت يعمل نسمة، وفي الشتا اعكس الاتجاه بسرعة قليلة عشان يوزع الهوا السخن المتجمع فوق."],["مقاس","مقاس المروحة","الأوضة الكبيرة محتاجة قطر أكبر أو مروحة أقوى، والمروحة الصغيرة في مكان واسع هتلف على آخرها من غير نتيجة مريحة."],["تنظيف","تنظيف الريش","التراب على الريش بيقلل الهوا وبيعمل عدم اتزان وصوت. افصل الكهرباء وامسح الريش والشبك بفوطة مندّية ونشّف كويس."],["اهتزاز","اهتزاز وصوت","الاهتزاز ممكن من ريشة متنية أو تراب غير متساوي أو مسامير مرخية. ما تتنيش الريش بإيدك عشوائيًا لأن الاتزان حساس."],["توزيع هوا","توزيع الهوا في الأوضة","حط المروحة بحيث تدفع الهوا البارد من الشباك أو توجهه على الناس مباشرة؛ المروحة بتبرد الجسم بالإحساس مش بتخفض حرارة الأوضة."],["موتور","سخونة الموتور","لو الموتور سخن أو المروحة بتلف ببطء وبتزن، ممكن تكون محتاجة تزييت حسب نوعها أو مكثف ضعيف، ودي صيانة فني لو مش متأكد."],["أمان أطفال","أمان الأطفال والحيوانات","اختار شبك فتحاته ضيقة وثبّت المروحة العمود على قاعدة ثابتة، وبعّد السلك عن متناول الأطفال عشان ما يشدوهاش."]],"quiz":[["لو سألتك عن أنواع المراوح، هتقول إيه؟","مروحة عمود للتنقل، وحائط لتوفير الأرض، وسقف لتوزيع هوا الأوضة كلها، ومكتب للمساحة الصغيرة. اختيار النوع حسب المكان والاستخدام."],["إزاي تتعامل صح مع اتجاه دوران مروحة السقف؟","في الصيف خلي الهوا ينزل لتحت يعمل نسمة، وفي الشتا اعكس الاتجاه بسرعة قليلة عشان يوزع الهوا السخن المتجمع فوق."],["إيه أهم حاجة تعرفها عن مقاس المروحة؟","الأوضة الكبيرة محتاجة قطر أكبر أو مروحة أقوى، والمروحة الصغيرة في مكان واسع هتلف على آخرها من غير نتيجة مريحة."],["في موضوعنا، تنظيف الريش معناها إيه عمليًا؟","التراب على الريش بيقلل الهوا وبيعمل عدم اتزان وصوت. افصل الكهرباء وامسح الريش والشبك بفوطة مندّية ونشّف كويس."],["لو سألتك عن اهتزاز وصوت، هتقول إيه؟","الاهتزاز ممكن من ريشة متنية أو تراب غير متساوي أو مسامير مرخية. ما تتنيش الريش بإيدك عشوائيًا لأن الاتزان حساس."],["إزاي تتعامل صح مع توزيع الهوا في الأوضة؟","حط المروحة بحيث تدفع الهوا البارد من الشباك أو توجهه على الناس مباشرة؛ المروحة بتبرد الجسم بالإحساس مش بتخفض حرارة الأوضة."],["إيه أهم حاجة تعرفها عن سخونة الموتور؟","لو الموتور سخن أو المروحة بتلف ببطء وبتزن، ممكن تكون محتاجة تزييت حسب نوعها أو مكثف ضعيف، ودي صيانة فني لو مش متأكد."],["في موضوعنا، أمان الأطفال والحيوانات معناها إيه عمليًا؟","اختار شبك فتحاته ضيقة وثبّت المروحة العمود على قاعدة ثابتة، وبعّد السلك عن متناول الأطفال عشان ما يشدوهاش."],["إيه أهم تنبيه سلامة في المروحة المنزلية؟","افصل المروحة قبل التنظيف أو فك الشبك، وما تدخلش صباعك أو قماشة بين الريش وهي بتلف، وثبّت مروحة السقف بفني."],["اديني مثال محسوب يوضح فكرة عملية في المروحة المنزلية؟","مثال محسوب: مروحة 60 وات شغالة 8 ساعات بتستهلك 60×8÷1000=0.48 كيلووات ساعة، وهي أوفر بكتير من التكييف لو الهوا كفاية."]]};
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
else root.AimioHeater = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"heater","name":"المدفأة المنزلية","trigger":"مدفأة منزلية","emoji":"🌡️","intro":"أنا مساعد المدفأة المنزلية 🌡️ أساعدك تختار نوع التدفئة المناسب، وتوزع الدفا، وتحافظ على أمان البيت في الشتا. تنبيه سلامة: ما تسيبش مدفأة شغالة وانت نايم أو بره البيت، وبعّدها عن الستائر والبطاطين، ومدفأة الغاز أو الكيروسين محتاجة تهوية وكاشف أول أكسيد كربون.","calcExample":"مثال محسوب: مدفأة 2000 وات شغالة 5 ساعات بتستهلك 2×5=10 كيلووات ساعة، فالترموستات والعزل بيفرقوا جدًا في الفاتورة.","concepts":[["أنواع","أنواع المدافئ","الكهرباء الزيتية دفاها ثابت وبطيء، والسيراميك سريعة، والهالوجين بتدفي اللي قدامها، والغاز قوية لكن تهويتها وأمانها أهم حاجة."],["قدرة","قدرة التدفئة","الأوضة المعزولة الصغيرة ممكن تكفيها 1500 وات، والكبيرة أو سيئة العزل محتاجة أكتر أو مصدرين موزعين بدل مدفأة واحدة على آخرها."],["ترموستات","الترموستات","الترموستات بيفصل ويشغل حسب الحرارة وبيوفر كهرباء وبيمنع السخونة الزيادة، فاضبطه على حرارة مريحة مش على أقصى درجة."],["مسافة أمان","مسافة الأمان","سيب مسافة كافية حوالين المدفأة حسب كتالوجها، وما تنشرش هدوم عليها ولا تحطها ورا باب أو تحت مكتب مقفول."],["زيتية","المدفأة الزيتية","الزيتية بتسخن ببطء وبتفضل دافية بعد الفصل، ومناسبة لغرف النوم نسبيًا لأن سطحها أقل حدة، لكنها تقيلة وبتاخد وقت."],["جفاف","جفاف الهوا","التدفئة بتجفف الهوا والجلد والأنف، فكباية ميه أو مرطب بسيط وتهوية قصيرة يوميًا بيحسّنوا الراحة."],["سلك","السلك والمشترك","المدفأة بتسحب تيار عالي، فوصّلها في فيشة حائط مباشرة وتجنب المشتركات الضعيفة والوصلات اللي بتسخن."],["عزل","العزل قبل التدفئة","سد شقوق الشبابيك والأبواب وسجادة على الأرض الباردة بيخلوا نفس المدفأة تدفي أحسن وباستهلاك أقل."]],"quiz":[["إزاي تتعامل صح مع أنواع المدافئ؟","الكهرباء الزيتية دفاها ثابت وبطيء، والسيراميك سريعة، والهالوجين بتدفي اللي قدامها، والغاز قوية لكن تهويتها وأمانها أهم حاجة."],["إيه أهم حاجة تعرفها عن قدرة التدفئة؟","الأوضة المعزولة الصغيرة ممكن تكفيها 1500 وات، والكبيرة أو سيئة العزل محتاجة أكتر أو مصدرين موزعين بدل مدفأة واحدة على آخرها."],["في موضوعنا، الترموستات معناها إيه عمليًا؟","الترموستات بيفصل ويشغل حسب الحرارة وبيوفر كهرباء وبيمنع السخونة الزيادة، فاضبطه على حرارة مريحة مش على أقصى درجة."],["لو سألتك عن مسافة الأمان، هتقول إيه؟","سيب مسافة كافية حوالين المدفأة حسب كتالوجها، وما تنشرش هدوم عليها ولا تحطها ورا باب أو تحت مكتب مقفول."],["إزاي تتعامل صح مع المدفأة الزيتية؟","الزيتية بتسخن ببطء وبتفضل دافية بعد الفصل، ومناسبة لغرف النوم نسبيًا لأن سطحها أقل حدة، لكنها تقيلة وبتاخد وقت."],["إيه أهم حاجة تعرفها عن جفاف الهوا؟","التدفئة بتجفف الهوا والجلد والأنف، فكباية ميه أو مرطب بسيط وتهوية قصيرة يوميًا بيحسّنوا الراحة."],["في موضوعنا، السلك والمشترك معناها إيه عمليًا؟","المدفأة بتسحب تيار عالي، فوصّلها في فيشة حائط مباشرة وتجنب المشتركات الضعيفة والوصلات اللي بتسخن."],["لو سألتك عن العزل قبل التدفئة، هتقول إيه؟","سد شقوق الشبابيك والأبواب وسجادة على الأرض الباردة بيخلوا نفس المدفأة تدفي أحسن وباستهلاك أقل."],["إيه أهم تنبيه سلامة في المدفأة المنزلية؟","ما تسيبش مدفأة شغالة وانت نايم أو بره البيت، وبعّدها عن الستائر والبطاطين، ومدفأة الغاز أو الكيروسين محتاجة تهوية وكاشف أول أكسيد كربون."],["اديني مثال محسوب يوضح فكرة عملية في المدفأة المنزلية؟","مثال محسوب: مدفأة 2000 وات شغالة 5 ساعات بتستهلك 2×5=10 كيلووات ساعة، فالترموستات والعزل بيفرقوا جدًا في الفاتورة."]]};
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
else root.AimioLamp = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"lamp","name":"المصباح المنزلي","trigger":"مصباح منزلي","emoji":"💡","intro":"أنا مساعد المصباح المنزلي 💡 أساعدك تختار لمبة وأباجورة مناسبة للمكان، وتفهم اللومن وحرارة اللون وتوفير الكهرباء. تنبيه سلامة: افصل الكهرباء قبل تغيير لمبة أو فك دواية، وما تركّبش لمبة وات أعلى من اللي الأباجورة مصممة له عشان الحرارة ما تبوّظش العازل.","calcExample":"مثال محسوب: لمبة ليد 9 وات بتدي حوالي 800 لومن، وهي بديل لمبة عادية 60 وات تقريبًا؛ لو اشتغلت 5 ساعات يوميًا تستهلك 0.045 كيلووات ساعة بس.","concepts":[["لومن","اللومن مش الوات","اللومن بيقيس كمية النور، والوات بيقيس الاستهلاك. قارن اللمبات باللومن عشان تعرف هتنور قد إيه فعلًا."],["حرارة لون","حرارة لون النور","النور الدافي حوالين 2700 كلفن مريح لغرف النوم والمعيشة، والأبيض الطبيعي حوالين 4000 مناسب للمطبخ والمكتب والشغل الدقيق."],["ليد","لمبات الليد","الليد أوفر وأطول عمرًا وأقل حرارة، لكن جودتها بتفرق؛ اللمبة الرخيصة ممكن ترعش أو لونها يبقى وحش أو عمرها يقصر."],["ديمر","المخفت أو الديمر","مش كل لمبة ليد بتشتغل مع ديمر، فلازم يكون مكتوب عليها قابلة للتخفيت والديمر نفسه متوافق عشان ما ترعشش أو تزن."],["أباجورة","اختيار الأباجورة","غطا الأباجورة بيوزع النور ويقلل الوهج، والقاعدة التقيلة أأمن، وارتفاع المصباح جنب الكنبة يخلي النور على مستوى القراءة."],["وهج","الوهج وإجهاد العين","اللمبة المكشوفة في مستوى العين بتتعب، فاستخدم غطا أو وجه النور للحائط أو السقف في أماكن الراحة."],["قاعدة لمبة","قاعدة اللمبة","اتأكد من مقاس القاعدة زي E27 أو E14 قبل الشراء، وركّب اللمبة بلف معتدل من غير عنف عشان ما تكسرش القاعدة."],["رعشة","رعشة النور","الرعشة ممكن من لمبة ضعيفة أو ديمر غير متوافق أو توصيلة مرخية؛ لو الرعشة في أكتر من مكان كلم كهربائي يفحص."]],"quiz":[["إيه أهم حاجة تعرفها عن اللومن مش الوات؟","اللومن بيقيس كمية النور، والوات بيقيس الاستهلاك. قارن اللمبات باللومن عشان تعرف هتنور قد إيه فعلًا."],["في موضوعنا، حرارة لون النور معناها إيه عمليًا؟","النور الدافي حوالين 2700 كلفن مريح لغرف النوم والمعيشة، والأبيض الطبيعي حوالين 4000 مناسب للمطبخ والمكتب والشغل الدقيق."],["لو سألتك عن لمبات الليد، هتقول إيه؟","الليد أوفر وأطول عمرًا وأقل حرارة، لكن جودتها بتفرق؛ اللمبة الرخيصة ممكن ترعش أو لونها يبقى وحش أو عمرها يقصر."],["إزاي تتعامل صح مع المخفت أو الديمر؟","مش كل لمبة ليد بتشتغل مع ديمر، فلازم يكون مكتوب عليها قابلة للتخفيت والديمر نفسه متوافق عشان ما ترعشش أو تزن."],["إيه أهم حاجة تعرفها عن اختيار الأباجورة؟","غطا الأباجورة بيوزع النور ويقلل الوهج، والقاعدة التقيلة أأمن، وارتفاع المصباح جنب الكنبة يخلي النور على مستوى القراءة."],["في موضوعنا، الوهج وإجهاد العين معناها إيه عمليًا؟","اللمبة المكشوفة في مستوى العين بتتعب، فاستخدم غطا أو وجه النور للحائط أو السقف في أماكن الراحة."],["لو سألتك عن قاعدة اللمبة، هتقول إيه؟","اتأكد من مقاس القاعدة زي E27 أو E14 قبل الشراء، وركّب اللمبة بلف معتدل من غير عنف عشان ما تكسرش القاعدة."],["إزاي تتعامل صح مع رعشة النور؟","الرعشة ممكن من لمبة ضعيفة أو ديمر غير متوافق أو توصيلة مرخية؛ لو الرعشة في أكتر من مكان كلم كهربائي يفحص."],["إيه أهم تنبيه سلامة في المصباح المنزلي؟","افصل الكهرباء قبل تغيير لمبة أو فك دواية، وما تركّبش لمبة وات أعلى من اللي الأباجورة مصممة له عشان الحرارة ما تبوّظش العازل."],["اديني مثال محسوب يوضح فكرة عملية في المصباح المنزلي؟","مثال محسوب: لمبة ليد 9 وات بتدي حوالي 800 لومن، وهي بديل لمبة عادية 60 وات تقريبًا؛ لو اشتغلت 5 ساعات يوميًا تستهلك 0.045 كيلووات ساعة بس."]]};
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
else root.AimioWoodenfurniture = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"woodenfurniture","name":"الأثاث الخشبي","trigger":"أثاث خشبي","emoji":"🪑","intro":"أنا مساعد الأثاث الخشبي 🪑 أساعدك تفرق أنواع الخشب، تحافظ على اللمعة، وتعالج الخدوش والرطوبة والصرير. تنبيه سلامة: ما تقفش على كراسي أو أدراج، وثبّت الدواليب الطويلة في الحائط ضد الانقلاب خصوصًا مع الأطفال، واحذر الشظايا والمسامير البارزة.","calcExample":"مثال محسوب: لو طاولة 120×80 سم وعايز مفرش يتدلى 20 سم من كل جهة، المقاس = 160×120 سم.","concepts":[["أنواع خشب","أنواع الخشب","الزان قوي ومتحمل، والسويدي أخف وأرخص، والكونتر والميلامين ألواح مصنعة ثابتة الشكل لكنها بتتأثر بالميه عند الحواف."],["رطوبة","الرطوبة والخشب","الخشب بيتمدد وينكمش مع الرطوبة، فبعده عن التسريبات والشبابيك المبلولة، وامسح أي ميه تقع عليه على طول."],["تنظيف","تنظيف الأثاث الخشبي","فوطة ناعمة مندّية بسيط تكفي غالبًا، والمنظفات القوية والميه الكتير بتبوّظ الدهان واللمعة مع الوقت."],["خدوش","الخدوش الخفيفة","الخدش السطحي ممكن يتحسن بقلم ترميم أو شمع بلون قريب، وجرب في مكان مخفي الأول عشان اللون ما يختلفش."],["شمس","الشمس والبهتان","الشمس المباشرة بتبّهت لون الخشب والقماش، فبدّل مكان القطع أحيانًا أو استخدم ستارة خفيفة في الأوقات القوية."],["حشرات","سوس الخشب","ثقوب صغيرة ونشارة ناعمة حوالين القطعة علامة سوس محتمل؛ اعزل القطعة وكلم مختص قبل ما ينتشر لباقي الأثاث."],["مفصلات","المفصلات والصرير","نقطة زيت خفيفة أو شحم على المفصلة بيوقف الصرير، وشد المسامير المرخية من غير ما تربط زيادة فتفوت الخشب."],["نقل","نقل الأثاث الخشبي","ارفع القطعة ما تجرّهاش على الأرض عشان الرجلين والأرضية ما يتخدشوش، وفك الأجزاء القابلة للفك في النقل الطويل."]],"quiz":[["في موضوعنا، أنواع الخشب معناها إيه عمليًا؟","الزان قوي ومتحمل، والسويدي أخف وأرخص، والكونتر والميلامين ألواح مصنعة ثابتة الشكل لكنها بتتأثر بالميه عند الحواف."],["لو سألتك عن الرطوبة والخشب، هتقول إيه؟","الخشب بيتمدد وينكمش مع الرطوبة، فبعده عن التسريبات والشبابيك المبلولة، وامسح أي ميه تقع عليه على طول."],["إزاي تتعامل صح مع تنظيف الأثاث الخشبي؟","فوطة ناعمة مندّية بسيط تكفي غالبًا، والمنظفات القوية والميه الكتير بتبوّظ الدهان واللمعة مع الوقت."],["إيه أهم حاجة تعرفها عن الخدوش الخفيفة؟","الخدش السطحي ممكن يتحسن بقلم ترميم أو شمع بلون قريب، وجرب في مكان مخفي الأول عشان اللون ما يختلفش."],["في موضوعنا، الشمس والبهتان معناها إيه عمليًا؟","الشمس المباشرة بتبّهت لون الخشب والقماش، فبدّل مكان القطع أحيانًا أو استخدم ستارة خفيفة في الأوقات القوية."],["لو سألتك عن سوس الخشب، هتقول إيه؟","ثقوب صغيرة ونشارة ناعمة حوالين القطعة علامة سوس محتمل؛ اعزل القطعة وكلم مختص قبل ما ينتشر لباقي الأثاث."],["إزاي تتعامل صح مع المفصلات والصرير؟","نقطة زيت خفيفة أو شحم على المفصلة بيوقف الصرير، وشد المسامير المرخية من غير ما تربط زيادة فتفوت الخشب."],["إيه أهم حاجة تعرفها عن نقل الأثاث الخشبي؟","ارفع القطعة ما تجرّهاش على الأرض عشان الرجلين والأرضية ما يتخدشوش، وفك الأجزاء القابلة للفك في النقل الطويل."],["إيه أهم تنبيه سلامة في الأثاث الخشبي؟","ما تقفش على كراسي أو أدراج، وثبّت الدواليب الطويلة في الحائط ضد الانقلاب خصوصًا مع الأطفال، واحذر الشظايا والمسامير البارزة."],["اديني مثال محسوب يوضح فكرة عملية في الأثاث الخشبي؟","مثال محسوب: لو طاولة 120×80 سم وعايز مفرش يتدلى 20 سم من كل جهة، المقاس = 160×120 سم."]]};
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
else root.AimioSofa = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sofa","name":"الكنب المنزلي","trigger":"كنب منزلي","emoji":"🛋️","intro":"أنا مساعد الكنب المنزلي 🛋️ أساعدك تختار المقاس والقماش والحشو، وتحافظ على الشكل والراحة سنين. تنبيه سلامة: ثبّت الكنبة القابلة للقلب والسرير المخفي حسب تعليماتها، وما تخليش الأطفال ينطوا عليها أو يلعبوا في آلية الفتح عشان ما تتقفلش على صوابعهم.","calcExample":"مثال محسوب: لو حيطة المعيشة 3.5 متر، كنبة 2.2 متر بتسيب 1.3 متر موزعة للجوانب والترابيزة الجانبية من غير ما تخنق المكان.","concepts":[["مقاس","مقاس الكنبة","قيس الحيطة والباب والممر قبل الشراء، وسيب مساحة مرور مريحة حوالين الكنبة وترابيزة القهوة عشان المكان ما يبقاش مزنوق."],["حشو","حشو المخدات","الإسفنج عالي الكثافة بيحافظ على الشكل، والفايبر طري لكنه بيهبط أسرع، والمخلوط بيدي راحة وثبات مع تقليب المخدات بانتظام."],["قماش","قماش الكنبة","القماش المنسوج بيتحمل الاستخدام اليومي، والمخمل شكله فخم لكنه بيبين الاتجاه والوبر، والجلد سهل المسح لكنه بيسخن وبيحتاج ترطيب."],["هيكل","هيكل الكنبة","الهيكل الخشب القوي والمفاصل المثبتة كويس أهم من الشكل الخارجي، وجرّب تقعد وتتحرك واسمع أي صرير أو رخاوة."],["عمق","عمق القعدة","القعدة العميقة مريحة للاسترخاء لكنها متعبة لقصار القامة وكبار السن، فجرّب رجليك توصل الأرض وضهرك مسنود."],["تنظيف","تنظيف الكنبة","اشفط التراب أسبوعيًا بفوهة تنجيد، وعالج البقع بسرعة حسب كود تنظيف القماش، وجرب أي منظف في مكان مخفي الأول."],["روائح","روائح الكنبة","التهوية والشفط المنتظم أهم من المعطرات، وبيكربونات الصودا على القماش المناسب ممكن تمتص ريحة خفيفة قبل الشفط."],["ترتيب","ترتيب الكنب في الأوضة","وجه الكنبة لنقطة تركيز زي تلفزيون أو شباك، وسيب مسار حركة واضح، وما تلزقش كل حاجة في الحيطان لو المكان واسع."]],"quiz":[["لو سألتك عن مقاس الكنبة، هتقول إيه؟","قيس الحيطة والباب والممر قبل الشراء، وسيب مساحة مرور مريحة حوالين الكنبة وترابيزة القهوة عشان المكان ما يبقاش مزنوق."],["إزاي تتعامل صح مع حشو المخدات؟","الإسفنج عالي الكثافة بيحافظ على الشكل، والفايبر طري لكنه بيهبط أسرع، والمخلوط بيدي راحة وثبات مع تقليب المخدات بانتظام."],["إيه أهم حاجة تعرفها عن قماش الكنبة؟","القماش المنسوج بيتحمل الاستخدام اليومي، والمخمل شكله فخم لكنه بيبين الاتجاه والوبر، والجلد سهل المسح لكنه بيسخن وبيحتاج ترطيب."],["في موضوعنا، هيكل الكنبة معناها إيه عمليًا؟","الهيكل الخشب القوي والمفاصل المثبتة كويس أهم من الشكل الخارجي، وجرّب تقعد وتتحرك واسمع أي صرير أو رخاوة."],["لو سألتك عن عمق القعدة، هتقول إيه؟","القعدة العميقة مريحة للاسترخاء لكنها متعبة لقصار القامة وكبار السن، فجرّب رجليك توصل الأرض وضهرك مسنود."],["إزاي تتعامل صح مع تنظيف الكنبة؟","اشفط التراب أسبوعيًا بفوهة تنجيد، وعالج البقع بسرعة حسب كود تنظيف القماش، وجرب أي منظف في مكان مخفي الأول."],["إيه أهم حاجة تعرفها عن روائح الكنبة؟","التهوية والشفط المنتظم أهم من المعطرات، وبيكربونات الصودا على القماش المناسب ممكن تمتص ريحة خفيفة قبل الشفط."],["في موضوعنا، ترتيب الكنب في الأوضة معناها إيه عمليًا؟","وجه الكنبة لنقطة تركيز زي تلفزيون أو شباك، وسيب مسار حركة واضح، وما تلزقش كل حاجة في الحيطان لو المكان واسع."],["إيه أهم تنبيه سلامة في الكنب المنزلي؟","ثبّت الكنبة القابلة للقلب والسرير المخفي حسب تعليماتها، وما تخليش الأطفال ينطوا عليها أو يلعبوا في آلية الفتح عشان ما تتقفلش على صوابعهم."],["اديني مثال محسوب يوضح فكرة عملية في الكنب المنزلي؟","مثال محسوب: لو حيطة المعيشة 3.5 متر، كنبة 2.2 متر بتسيب 1.3 متر موزعة للجوانب والترابيزة الجانبية من غير ما تخنق المكان."]]};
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
else root.AimioBedsmattresses = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bedsmattresses","name":"الأسرة والمراتب","trigger":"أسرة ومراتب","emoji":"🛏️","intro":"أنا مساعد الأسرة والمراتب 🛏️ أساعدك تختار مقاس وصلابة المرتبة، وتحافظ عليها من الهبوط والرطوبة وعث الغبار. تنبيه سلامة: ما تنطش على المرتبة أو السرير، وثبّت السرير الدورين وسلّمه كويس، وخلي مسافة أمان للأطفال بعيد عن الحائط والأثاث الحاد.","calcExample":"مثال محسوب: مرتبة 160×200 سم مساحتها 3.2 متر مربع، وملاية بمطاط لازم عمقها يناسب سمك المرتبة زائد 5 سم على الأقل عشان ما تفلتش.","concepts":[["صلابة","صلابة المرتبة","الصلابة المناسبة بتخلي العمود الفقري مستقيم؛ النايم على جنبه بيحتاج طراوة أكتر عند الكتف والورك، والنايم على ضهره دعم أوسط."],["أنواع","أنواع المراتب","السست المتصلة أرخص، والمنفصلة بتقلل انتقال الحركة، والإسفنج الطبي بياخد شكل الجسم لكنه أدفى، واللاتكس مرن ومتحمل."],["مقاس","مقاس السرير والمرتبة","قيس المرتبة نفسها مش اسم المقاس بس، لأن المقاسات بتختلف بين الشركات، واتأكد إنها تدخل من الباب والسلم."],["تقليب","تقليب المرتبة","لف المرتبة راس لرجلين كل فترة لو تصميمها يسمح، عشان الهبوط يتوزع وما تتكونش حفرة في مكان النوم المعتاد."],["واقي","واقي المرتبة","الواقي المقاوم للميه بيحمي من العرق والانسكابات وعث الغبار، وبيطوّل عمر المرتبة خصوصًا مع الأطفال."],["تهوية","تهوية المرتبة","سيب السرير يتهوى شوية الصبح قبل ترتيبه، وحط المرتبة على قاعدة بتسمح بمرور الهوا عشان الرطوبة ما تعملش عفن."],["عمر","عمر المرتبة","لو صحيت موجوع والمرتبة هابطة أو بتصدر صوت سست، غالبًا عمرها الافتراضي خلص حتى لو شكلها الخارجي سليم."],["قاعدة","قاعدة السرير","الشرائح المتقاربة بتدعم مرتبة الإسفنج أحسن من الفراغات الواسعة، والقاعدة الضعيفة بتبوّظ إحساس مرتبة كويسة."]],"quiz":[["إزاي تتعامل صح مع صلابة المرتبة؟","الصلابة المناسبة بتخلي العمود الفقري مستقيم؛ النايم على جنبه بيحتاج طراوة أكتر عند الكتف والورك، والنايم على ضهره دعم أوسط."],["إيه أهم حاجة تعرفها عن أنواع المراتب؟","السست المتصلة أرخص، والمنفصلة بتقلل انتقال الحركة، والإسفنج الطبي بياخد شكل الجسم لكنه أدفى، واللاتكس مرن ومتحمل."],["في موضوعنا، مقاس السرير والمرتبة معناها إيه عمليًا؟","قيس المرتبة نفسها مش اسم المقاس بس، لأن المقاسات بتختلف بين الشركات، واتأكد إنها تدخل من الباب والسلم."],["لو سألتك عن تقليب المرتبة، هتقول إيه؟","لف المرتبة راس لرجلين كل فترة لو تصميمها يسمح، عشان الهبوط يتوزع وما تتكونش حفرة في مكان النوم المعتاد."],["إزاي تتعامل صح مع واقي المرتبة؟","الواقي المقاوم للميه بيحمي من العرق والانسكابات وعث الغبار، وبيطوّل عمر المرتبة خصوصًا مع الأطفال."],["إيه أهم حاجة تعرفها عن تهوية المرتبة؟","سيب السرير يتهوى شوية الصبح قبل ترتيبه، وحط المرتبة على قاعدة بتسمح بمرور الهوا عشان الرطوبة ما تعملش عفن."],["في موضوعنا، عمر المرتبة معناها إيه عمليًا؟","لو صحيت موجوع والمرتبة هابطة أو بتصدر صوت سست، غالبًا عمرها الافتراضي خلص حتى لو شكلها الخارجي سليم."],["لو سألتك عن قاعدة السرير، هتقول إيه؟","الشرائح المتقاربة بتدعم مرتبة الإسفنج أحسن من الفراغات الواسعة، والقاعدة الضعيفة بتبوّظ إحساس مرتبة كويسة."],["إيه أهم تنبيه سلامة في الأسرة والمراتب؟","ما تنطش على المرتبة أو السرير، وثبّت السرير الدورين وسلّمه كويس، وخلي مسافة أمان للأطفال بعيد عن الحائط والأثاث الحاد."],["اديني مثال محسوب يوضح فكرة عملية في الأسرة والمراتب؟","مثال محسوب: مرتبة 160×200 سم مساحتها 3.2 متر مربع، وملاية بمطاط لازم عمقها يناسب سمك المرتبة زائد 5 سم على الأقل عشان ما تفلتش."]]};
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
else root.AimioWardrobes = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"wardrobes","name":"خزائن الملابس","trigger":"خزائن ملابس","emoji":"🚪","intro":"أنا مساعد خزائن الملابس 🚪 أساعدك تصمم التقسيمة الداخلية، تستغل الارتفاع، وتحافظ على الأبواب والمفصلات والهدوم. تنبيه سلامة: ثبّت الدولاب الطويل في الحائط ضد الانقلاب، وما تتسلقش الأرفف، وخلي الأبواب المنزلقة في مجراها عشان ما تقعش.","calcExample":"مثال محسوب: دولاب عرضه 180 سم ممكن يتقسم 90 سم تعليق طويل و90 سم أرفف وأدراج، فيديك توازن بين الفساتين والهدوم المطوية.","concepts":[["تقسيمة","التقسيمة الداخلية","خصص جزء تعليق طويل وجزء قصير وأرفف للهدوم المطوية وأدراج للصغير، حسب هدومك الفعلية مش شكل الكتالوج بس."],["عمق","عمق الدولاب","العمق حوالين 60 سم مناسب للشماعات من غير ما الهدوم تتحشر في الباب، والأقل من كده بيخلي الكم يزنق."],["أبواب","أبواب جرار ومفصلية","الجرار بيوفر مساحة فتح لكنه بيخبي نص الدولاب دايمًا، والمفصلي بيفتح كله لكنه محتاج مساحة قدام الدولاب."],["رطوبة","الرطوبة والعفن","ما تلزقش الدولاب في حيطة رطبة، وسيب تهوية بسيطة وهدوم ناشفة تمامًا قبل التخزين عشان ريحة الكمكمة والعفن."],["مفصلات","ضبط المفصلات","الباب المائل غالبًا بيتصلح بمسامير ضبط المفصلة، لف ربع لفة كل مرة وجرّب، وما تفكش كل حاجة مرة واحدة."],["إضاءة","إضاءة الدولاب","شريط ليد بحساس فتح بيخليك تشوف الهدوم بوضوح، وركّبه بعيد عن الهدوم وبطريقة آمنة من غير أسلاك مكشوفة."],["تخزين موسمي","التخزين الموسمي","الهدوم الموسمية في علب شفافة فوق أو تحت، واكتب عليها المحتوى، واغسلها قبل التخزين عشان العثة ما تلاقيش أكل."],["شماعات","الشماعات المناسبة","الشماعة العريضة للبدل والجواكت، والرفيعة المخملية بتوفر مكان وبتمنع الانزلاق، والسلك الرفيع بيعلّم على الكتف."]],"quiz":[["إيه أهم حاجة تعرفها عن التقسيمة الداخلية؟","خصص جزء تعليق طويل وجزء قصير وأرفف للهدوم المطوية وأدراج للصغير، حسب هدومك الفعلية مش شكل الكتالوج بس."],["في موضوعنا، عمق الدولاب معناها إيه عمليًا؟","العمق حوالين 60 سم مناسب للشماعات من غير ما الهدوم تتحشر في الباب، والأقل من كده بيخلي الكم يزنق."],["لو سألتك عن أبواب جرار ومفصلية، هتقول إيه؟","الجرار بيوفر مساحة فتح لكنه بيخبي نص الدولاب دايمًا، والمفصلي بيفتح كله لكنه محتاج مساحة قدام الدولاب."],["إزاي تتعامل صح مع الرطوبة والعفن؟","ما تلزقش الدولاب في حيطة رطبة، وسيب تهوية بسيطة وهدوم ناشفة تمامًا قبل التخزين عشان ريحة الكمكمة والعفن."],["إيه أهم حاجة تعرفها عن ضبط المفصلات؟","الباب المائل غالبًا بيتصلح بمسامير ضبط المفصلة، لف ربع لفة كل مرة وجرّب، وما تفكش كل حاجة مرة واحدة."],["في موضوعنا، إضاءة الدولاب معناها إيه عمليًا؟","شريط ليد بحساس فتح بيخليك تشوف الهدوم بوضوح، وركّبه بعيد عن الهدوم وبطريقة آمنة من غير أسلاك مكشوفة."],["لو سألتك عن التخزين الموسمي، هتقول إيه؟","الهدوم الموسمية في علب شفافة فوق أو تحت، واكتب عليها المحتوى، واغسلها قبل التخزين عشان العثة ما تلاقيش أكل."],["إزاي تتعامل صح مع الشماعات المناسبة؟","الشماعة العريضة للبدل والجواكت، والرفيعة المخملية بتوفر مكان وبتمنع الانزلاق، والسلك الرفيع بيعلّم على الكتف."],["إيه أهم تنبيه سلامة في خزائن الملابس؟","ثبّت الدولاب الطويل في الحائط ضد الانقلاب، وما تتسلقش الأرفف، وخلي الأبواب المنزلقة في مجراها عشان ما تقعش."],["اديني مثال محسوب يوضح فكرة عملية في خزائن الملابس؟","مثال محسوب: دولاب عرضه 180 سم ممكن يتقسم 90 سم تعليق طويل و90 سم أرفف وأدراج، فيديك توازن بين الفساتين والهدوم المطوية."]]};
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
else root.AimioDoors = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"doors","name":"الأبواب المنزلية","trigger":"أبواب منزلية","emoji":"🚪","intro":"أنا مساعد الأبواب المنزلية 🚪 أساعدك تختار خامة الباب، تظبط المفصلات والكالون، وتعالج الاحتكاك والصرير. تنبيه سلامة: ما تقفلش باب على صوابع الأطفال، وثبّت الباب التقيل بمفصلات مناسبة لوزنه، وباب الحريق أو المدخل ما يتعدلش بطريقة تبوّظ أمانه.","calcExample":"مثال محسوب: باب عرضه 90 سم وارتفاعه 210 سم مساحته 1.89 متر مربع، وده يساعدك تحسب دهان أو قشرة أو عزل صوت تقريبي.","concepts":[["خامات","خامات الأبواب","الخشب المصمت تقيل وعازل، والكبس أخف وأرخص للغرف، والمعدن المصفح للأمان، وكل خامة ليها وزن ومفصلات مناسبة."],["مفصلات","المفصلات","عدد المفصلات وقوتها حسب وزن الباب وارتفاعه، والمفصلة المرخية بتخلي الباب يهبط ويحك في الأرض أو الحلق."],["احتكاك","الباب بيحك","حدد مكان الاحتكاك بورقة أو طباشير، والسبب ممكن هبوط مفصلة أو انتفاخ خشب بالرطوبة أو حلق مش مستوي."],["عزل صوت","عزل صوت الباب","الفراغ تحت الباب وحوالينه بيعدي الصوت، فالجوان المطاطي والعتبة المناسبة بيحسنوا الخصوصية من غير تغيير الباب كله."],["دهان","دهان وصيانة الباب","صنفر خفيف ونضّف التراب قبل الدهان، وادهن الحواف العلوية والسفلية كمان عشان الرطوبة ما تدخلش الخشب."],["مقابض","المقابض والأكر","الأكرة لازم تكون مريحة وارتفاعها مناسب، والأكر الطويلة أسهل لكبار السن والأطفال من المقبض الدائري."],["أمان","أمان باب الشقة","باب قوي من غير حلق وكالون كويسين مش كفاية؛ التثبيت في الحيطة ونقاط القفل والعين السحرية جزء من منظومة الأمان."],["رطوبة حمام","باب الحمام","باب الحمام محتاج خامة ودهان يتحملوا الرطوبة وفتحة تهوية أو شفاط، وإلا هينتفخ من تحت ويقشر."]],"quiz":[["في موضوعنا، خامات الأبواب معناها إيه عمليًا؟","الخشب المصمت تقيل وعازل، والكبس أخف وأرخص للغرف، والمعدن المصفح للأمان، وكل خامة ليها وزن ومفصلات مناسبة."],["لو سألتك عن المفصلات، هتقول إيه؟","عدد المفصلات وقوتها حسب وزن الباب وارتفاعه، والمفصلة المرخية بتخلي الباب يهبط ويحك في الأرض أو الحلق."],["إزاي تتعامل صح مع الباب بيحك؟","حدد مكان الاحتكاك بورقة أو طباشير، والسبب ممكن هبوط مفصلة أو انتفاخ خشب بالرطوبة أو حلق مش مستوي."],["إيه أهم حاجة تعرفها عن عزل صوت الباب؟","الفراغ تحت الباب وحوالينه بيعدي الصوت، فالجوان المطاطي والعتبة المناسبة بيحسنوا الخصوصية من غير تغيير الباب كله."],["في موضوعنا، دهان وصيانة الباب معناها إيه عمليًا؟","صنفر خفيف ونضّف التراب قبل الدهان، وادهن الحواف العلوية والسفلية كمان عشان الرطوبة ما تدخلش الخشب."],["لو سألتك عن المقابض والأكر، هتقول إيه؟","الأكرة لازم تكون مريحة وارتفاعها مناسب، والأكر الطويلة أسهل لكبار السن والأطفال من المقبض الدائري."],["إزاي تتعامل صح مع أمان باب الشقة؟","باب قوي من غير حلق وكالون كويسين مش كفاية؛ التثبيت في الحيطة ونقاط القفل والعين السحرية جزء من منظومة الأمان."],["إيه أهم حاجة تعرفها عن باب الحمام؟","باب الحمام محتاج خامة ودهان يتحملوا الرطوبة وفتحة تهوية أو شفاط، وإلا هينتفخ من تحت ويقشر."],["إيه أهم تنبيه سلامة في الأبواب المنزلية؟","ما تقفلش باب على صوابع الأطفال، وثبّت الباب التقيل بمفصلات مناسبة لوزنه، وباب الحريق أو المدخل ما يتعدلش بطريقة تبوّظ أمانه."],["اديني مثال محسوب يوضح فكرة عملية في الأبواب المنزلية؟","مثال محسوب: باب عرضه 90 سم وارتفاعه 210 سم مساحته 1.89 متر مربع، وده يساعدك تحسب دهان أو قشرة أو عزل صوت تقريبي."]]};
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
else root.AimioWindows = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"windows","name":"النوافذ المنزلية","trigger":"نوافذ منزلية","emoji":"🪟","intro":"أنا مساعد النوافذ المنزلية 🪟 أساعدك تختار القطاع والزجاج، تحسّن العزل، وتعالج التسريب والتكثيف وصعوبة الفتح. تنبيه سلامة: ما تتسلقش الشباك أو تقف على عتبته، وركّب حماية للأطفال في الأدوار العالية، والزجاج المكسور يتشال بحذر وبجوانتي سميك.","calcExample":"مثال محسوب: شباك 120×120 سم مساحته 1.44 متر مربع، ولو عايز ستارة بتغطي مرة ونص العرض هتحتاج قماش عرضه 180 سم تقريبًا.","concepts":[["قطاعات","قطاعات الشبابيك","الألومنيوم قوي ورفيع، واليو بي في سي عزله أحسن غالبًا، والخشب شكله دافي لكنه محتاج صيانة دهان دورية."],["زجاج مزدوج","الزجاج المزدوج","طبقتين زجاج بينهم هوا أو غاز بيقللوا الحرارة والصوت والتكثيف، وكل ما الإحكام كان أحسن النتيجة أفضل."],["جوان","جوان الشباك","الجوان الناشف أو المقطوع بيدخل هوا وتراب وميه مطر، وتغييره أرخص بكتير من تغيير الشباك كله."],["تكثيف","تكثيف الميه على الزجاج","التكثيف بيحصل لما هوا دافي رطب يقابل زجاج بارد، والتهوية وتقليل مصادر الرطوبة بيقللوه، والتكثيف بين الطبقتين معناه إحكام باظ."],["ناموسية","الناموسية","الناموسية بتسمح بالتهوية من غير حشرات، وراجع إطارها ومغناطيسها أو مجراها عشان ما تسيبش فتحات صغيرة."],["فتح","الشباك تقيل في الفتح","نضّف المجرى من التراب وراجع العجل في الجرار أو المفصلات في المفصلي، وما تزقش بعنف عشان ما تكسرش القطاع."],["عزل حرارة","عزل الحرارة","الزجاج العاكس أو المنخفض الانبعاث بيقلل دخول حرارة الشمس، والستارة الخارجية أو الشيش بيوقف الحرارة قبل الزجاج."],["أمان","أمان الشبابيك","كالون شباك سليم وترباس إضافي في الأدوار الأرضية بيفرقوا، وما تسيبش شباك مفتوح على مصراعيه وانت بره."]],"quiz":[["لو سألتك عن قطاعات الشبابيك، هتقول إيه؟","الألومنيوم قوي ورفيع، واليو بي في سي عزله أحسن غالبًا، والخشب شكله دافي لكنه محتاج صيانة دهان دورية."],["إزاي تتعامل صح مع الزجاج المزدوج؟","طبقتين زجاج بينهم هوا أو غاز بيقللوا الحرارة والصوت والتكثيف، وكل ما الإحكام كان أحسن النتيجة أفضل."],["إيه أهم حاجة تعرفها عن جوان الشباك؟","الجوان الناشف أو المقطوع بيدخل هوا وتراب وميه مطر، وتغييره أرخص بكتير من تغيير الشباك كله."],["في موضوعنا، تكثيف الميه على الزجاج معناها إيه عمليًا؟","التكثيف بيحصل لما هوا دافي رطب يقابل زجاج بارد، والتهوية وتقليل مصادر الرطوبة بيقللوه، والتكثيف بين الطبقتين معناه إحكام باظ."],["لو سألتك عن الناموسية، هتقول إيه؟","الناموسية بتسمح بالتهوية من غير حشرات، وراجع إطارها ومغناطيسها أو مجراها عشان ما تسيبش فتحات صغيرة."],["إزاي تتعامل صح مع الشباك تقيل في الفتح؟","نضّف المجرى من التراب وراجع العجل في الجرار أو المفصلات في المفصلي، وما تزقش بعنف عشان ما تكسرش القطاع."],["إيه أهم حاجة تعرفها عن عزل الحرارة؟","الزجاج العاكس أو المنخفض الانبعاث بيقلل دخول حرارة الشمس، والستارة الخارجية أو الشيش بيوقف الحرارة قبل الزجاج."],["في موضوعنا، أمان الشبابيك معناها إيه عمليًا؟","كالون شباك سليم وترباس إضافي في الأدوار الأرضية بيفرقوا، وما تسيبش شباك مفتوح على مصراعيه وانت بره."],["إيه أهم تنبيه سلامة في النوافذ المنزلية؟","ما تتسلقش الشباك أو تقف على عتبته، وركّب حماية للأطفال في الأدوار العالية، والزجاج المكسور يتشال بحذر وبجوانتي سميك."],["اديني مثال محسوب يوضح فكرة عملية في النوافذ المنزلية؟","مثال محسوب: شباك 120×120 سم مساحته 1.44 متر مربع، ولو عايز ستارة بتغطي مرة ونص العرض هتحتاج قماش عرضه 180 سم تقريبًا."]]};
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
else root.AimioLocks = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"locks","name":"أقفال الأبواب","trigger":"أقفال أبواب","emoji":"🔐","intro":"أنا مساعد أقفال الأبواب 🔐 أساعدك تفهم أنواع الكوالين والسلندر، تختار قفل مناسب، وتحافظ عليه من العطل. تنبيه سلامة: ما تحاولش تفتح قفل مش بتاعك، ولو اتقفل عليك أو المفتاح اتكسر جوّه كلم فني أقفال موثوق، وما ترشش زيت تقيل جوّه السلندر.","calcExample":"مثال محسوب: لو باب الشقة محتاج سلندر 70 مم متقسم 35/35، القياس الغلط بخمسة مللي ممكن يخلي السلندر بارز وسهل الكسر.","concepts":[["سلندر","السلندر أو القلب","السلندر هو الجزء اللي بيدخل فيه المفتاح، وجودته وعدد دبابيسه ومقاومته للحفر والكسر بيحددوا أمان القفل الحقيقي."],["أنواع","أنواع الكوالين","كالون عادي للغرف، ومتعدد النقاط لباب الشقة، وقفل إلكتروني ببصمة أو كود، وكل نوع له بطارية وصيانة وطريقة طوارئ."],["مقاس","مقاس السلندر","السلندر ما يبرزش بره وش الباب زيادة عشان ما يتمسكش ويتكسر، وقيس من نص مسمار التثبيت لكل جهة."],["صيانة","صيانة القفل","نقطة مزلق مخصص للأقفال أو جرافيت خفيف أحسن من الزيت اللي بيلم تراب، ولو المفتاح بيعلق ما تلفوش بعنف."],["نسخ مفاتيح","نسخ المفاتيح","المفاتيح العادية بتتنسخ بسهولة، والمفاتيح المحمية بكارت أصعب في النسخ وبتديك تحكم مين معاه نسخة."],["تركيب","تركيب الكالون","محاذاة لسان الكالون مع فتحة الحلق مهمة؛ لو الباب لازم يتزق عشان يقفل فالمشكلة ضبط مش قوة إيد."],["إلكتروني","القفل الإلكتروني","راجع عمر البطارية وطريقة الفتح عند فصلها، وغيّر الكود الافتراضي فورًا وما تشاركهوش مع ناس مش محتاجينه."],["عطل","المفتاح بيلف على الفاضي","ده ممكن يكون سلندر تالف أو وصلة داخلية مكسورة، والتجربة بعنف ممكن تقفل الباب نهائيًا؛ وقّف وكلم فني."]],"quiz":[["إزاي تتعامل صح مع السلندر أو القلب؟","السلندر هو الجزء اللي بيدخل فيه المفتاح، وجودته وعدد دبابيسه ومقاومته للحفر والكسر بيحددوا أمان القفل الحقيقي."],["إيه أهم حاجة تعرفها عن أنواع الكوالين؟","كالون عادي للغرف، ومتعدد النقاط لباب الشقة، وقفل إلكتروني ببصمة أو كود، وكل نوع له بطارية وصيانة وطريقة طوارئ."],["في موضوعنا، مقاس السلندر معناها إيه عمليًا؟","السلندر ما يبرزش بره وش الباب زيادة عشان ما يتمسكش ويتكسر، وقيس من نص مسمار التثبيت لكل جهة."],["لو سألتك عن صيانة القفل، هتقول إيه؟","نقطة مزلق مخصص للأقفال أو جرافيت خفيف أحسن من الزيت اللي بيلم تراب، ولو المفتاح بيعلق ما تلفوش بعنف."],["إزاي تتعامل صح مع نسخ المفاتيح؟","المفاتيح العادية بتتنسخ بسهولة، والمفاتيح المحمية بكارت أصعب في النسخ وبتديك تحكم مين معاه نسخة."],["إيه أهم حاجة تعرفها عن تركيب الكالون؟","محاذاة لسان الكالون مع فتحة الحلق مهمة؛ لو الباب لازم يتزق عشان يقفل فالمشكلة ضبط مش قوة إيد."],["في موضوعنا، القفل الإلكتروني معناها إيه عمليًا؟","راجع عمر البطارية وطريقة الفتح عند فصلها، وغيّر الكود الافتراضي فورًا وما تشاركهوش مع ناس مش محتاجينه."],["لو سألتك عن المفتاح بيلف على الفاضي، هتقول إيه؟","ده ممكن يكون سلندر تالف أو وصلة داخلية مكسورة، والتجربة بعنف ممكن تقفل الباب نهائيًا؛ وقّف وكلم فني."],["إيه أهم تنبيه سلامة في أقفال الأبواب؟","ما تحاولش تفتح قفل مش بتاعك، ولو اتقفل عليك أو المفتاح اتكسر جوّه كلم فني أقفال موثوق، وما ترشش زيت تقيل جوّه السلندر."],["اديني مثال محسوب يوضح فكرة عملية في أقفال الأبواب؟","مثال محسوب: لو باب الشقة محتاج سلندر 70 مم متقسم 35/35، القياس الغلط بخمسة مللي ممكن يخلي السلندر بارز وسهل الكسر."]]};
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
else root.AimioKeys = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"keys","name":"مفاتيح الأبواب","trigger":"مفاتيح أبواب","emoji":"🔑","intro":"أنا مساعد مفاتيح الأبواب 🔑 أساعدك تنظم نسخك، تفرق أنواع المفاتيح، وتتصرف لو مفتاح ضاع أو اتكسر. تنبيه سلامة: ما تكتبش عنوان البيت على الميدالية، وما تسيبش نسخة تحت الدواسة أو في مكان متوقع، ولو مفتاح الشقة ضاع غيّر السلندر.","calcExample":"مثال محسوب: لو عندك 6 أبواب وكل باب له نسختين احتياطي، يبقى عندك 12 نسخة احتياطي محتاجة تنظيم وتسمية من غير ما تكتب العنوان عليها.","concepts":[["أنواع","أنواع المفاتيح","المفتاح المسنن العادي، ومفتاح النقاط أو الكمبيوتر، والمفتاح المحمي، والمفتاح الذكي، وكل نوع له سلندر وطريقة نسخ مختلفة."],["نسخ","نسخ مفتاح","النسخة الدقيقة محتاجة أصل سليم وماكينة مضبوطة، والنسخة من نسخة مهترئة بتطلع أضعف وممكن تعلق في الكالون."],["تنظيم","تنظيم المفاتيح","استخدم حلقات ملونة أو غطا مفتاح بلون لكل باب، واحفظ الاحتياطي في مكان آمن معروف لأهل البيت بس."],["ضياع","ضياع المفتاح","لو المفتاح ضاع وممكن يتربط بيك أو بعنوانك، تغيير السلندر أأمن من الاطمئنان إنه مش هيتلاقى."],["كسر","مفتاح اتكسر في الكالون","ما تزقش الجزء المكسور لجوه، وحاول تطلعه بملقاط رفيع لو باين، ولو مش باين كلم فني قبل ما تبوّظ السلندر."],["صدأ","صدأ المفتاح","المفتاح الصدئ بيوسخ السلندر وبيضعف، نضّفه ونشّفه، ولو سنانه اتآكلت اعمل نسخة من أصل سليم وارمي القديم."],["مفتاح ذكي","المفتاح الذكي والريموت","بطارية الريموت الضعيفة بتقلل المدى، واحفظ المفتاح الاحتياطي بعيد عن العربية أو الباب عشان ما يفضلش مفتوح الإشارة."],["تسليم","تسليم مفاتيح لمستأجر أو عامل","دوّن مين أخد نسخة وامتى، وغيّر الكود أو السلندر بعد انتهاء الشغل أو الإيجار لو الأمان يستدعي."]],"quiz":[["إيه أهم حاجة تعرفها عن أنواع المفاتيح؟","المفتاح المسنن العادي، ومفتاح النقاط أو الكمبيوتر، والمفتاح المحمي، والمفتاح الذكي، وكل نوع له سلندر وطريقة نسخ مختلفة."],["في موضوعنا، نسخ مفتاح معناها إيه عمليًا؟","النسخة الدقيقة محتاجة أصل سليم وماكينة مضبوطة، والنسخة من نسخة مهترئة بتطلع أضعف وممكن تعلق في الكالون."],["لو سألتك عن تنظيم المفاتيح، هتقول إيه؟","استخدم حلقات ملونة أو غطا مفتاح بلون لكل باب، واحفظ الاحتياطي في مكان آمن معروف لأهل البيت بس."],["إزاي تتعامل صح مع ضياع المفتاح؟","لو المفتاح ضاع وممكن يتربط بيك أو بعنوانك، تغيير السلندر أأمن من الاطمئنان إنه مش هيتلاقى."],["إيه أهم حاجة تعرفها عن مفتاح اتكسر في الكالون؟","ما تزقش الجزء المكسور لجوه، وحاول تطلعه بملقاط رفيع لو باين، ولو مش باين كلم فني قبل ما تبوّظ السلندر."],["في موضوعنا، صدأ المفتاح معناها إيه عمليًا؟","المفتاح الصدئ بيوسخ السلندر وبيضعف، نضّفه ونشّفه، ولو سنانه اتآكلت اعمل نسخة من أصل سليم وارمي القديم."],["لو سألتك عن المفتاح الذكي والريموت، هتقول إيه؟","بطارية الريموت الضعيفة بتقلل المدى، واحفظ المفتاح الاحتياطي بعيد عن العربية أو الباب عشان ما يفضلش مفتوح الإشارة."],["إزاي تتعامل صح مع تسليم مفاتيح لمستأجر أو عامل؟","دوّن مين أخد نسخة وامتى، وغيّر الكود أو السلندر بعد انتهاء الشغل أو الإيجار لو الأمان يستدعي."],["إيه أهم تنبيه سلامة في مفاتيح الأبواب؟","ما تكتبش عنوان البيت على الميدالية، وما تسيبش نسخة تحت الدواسة أو في مكان متوقع، ولو مفتاح الشقة ضاع غيّر السلندر."],["اديني مثال محسوب يوضح فكرة عملية في مفاتيح الأبواب؟","مثال محسوب: لو عندك 6 أبواب وكل باب له نسختين احتياطي، يبقى عندك 12 نسخة احتياطي محتاجة تنظيم وتسمية من غير ما تكتب العنوان عليها."]]};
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