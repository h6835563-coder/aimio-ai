{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioEmoji = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug": "emoji", "name": "الرموز والإيموجي", "trigger": "إيموجي", "emoji": "😀", "intro": "أساعدك على اختيار الإيموجي المناسب وفهم معاني الرموز في رسائلك بلطف ووضوح.", "concepts": [["معنى الإيموجي", "معنى الإيموجي حسب السياق", "معنى الإيموجي يظهر من سياق الرسالة، فالوجه نفسه قد يعني الفرح أو المزاح بحسب الكلام حوله."], ["الوجه السعيد", "الوجه السعيد", "الوجه المبتسم 😀 يعبّر غالبًا عن الفرح والود."], ["القلب", "رمز القلب", "القلب ❤️ يعبّر عن الحب والمودة والتقدير."], ["إشارة اليد", "إشارات اليد", "إشارات اليد قد تختلف معانيها بين الثقافات، لذلك نختارها بحذر ونراعي من نرسل إليه."], ["الوضوح", "الإيموجي لا يغني عن الكلمات", "في الأمور المهمة نكتب الكلمات بوضوح ولا نعتمد على الإيموجي وحده حتى لا يحدث سوء فهم."], ["الاختيار المهذب", "اختيار إيموجي مهذب", "نختار إيموجي لطيفًا ومناسبًا للشخص والمناسبة، ونتجنب ما قد يزعج الآخرين."], ["رموز الطقس", "رموز الطقس", "رموز مثل الشمس ☀️ والمطر 🌧️ تساعدنا على فهم حالة الطقس بسرعة."], ["البحث بالاسم", "البحث عن إيموجي باسمه", "يمكننا البحث عن الإيموجي بكتابة اسمه أو وصفه، مثل كتابة قلب أو نجمة، في لوحة مفاتيح الهاتف."]], "quiz": [["ممّ يظهر معنى الإيموجي؟", "من سياق الرسالة"], ["عمّ يعبّر الوجه المبتسم غالبًا؟", "الفرح والود"], ["عمّ يعبّر رمز القلب؟", "الحب والمودة"], ["هل تختلف معاني إشارات اليد بين الثقافات؟", "نعم"], ["هل يكفي الإيموجي وحده في الأمور المهمة؟", "لا"], ["ماذا نتجنب عند اختيار الإيموجي؟", "ما قد يزعج الآخرين"], ["ماذا يعني رمز الشمس في الطقس؟", "طقس مشمس"], ["ماذا يعني رمز المطر؟", "نزول المطر"], ["كيف نبحث عن إيموجي في الهاتف؟", "بكتابة اسمه أو وصفه"], ["ما مثال على وصف للبحث عن إيموجي؟", "قلب أو نجمة"]], "calcExample": "رسالة فيها 3 وجوه سعيدة وقلبان تحتوي على 3 + 2 = 5 رموز إيموجي."};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioKeyboard = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug": "keyboard", "name": "اختصارات لوحة المفاتيح", "trigger": "اختصارات لوحة المفاتيح", "emoji": "⌨️", "intro": "أعلّمك أهم اختصارات لوحة المفاتيح لتكتب وتنسخ وتحفظ بسرعة، على ويندوز غالبًا بزر Ctrl وعلى ماك بزر Command في كثير منها.", "concepts": [["النسخ", "اختصار النسخ", "لنسخ النص أو الملف المحدد اضغط Ctrl + C على ويندوز، أو Command + C على ماك."], ["اللصق", "اختصار اللصق", "للصق ما نسخته اضغط Ctrl + V على ويندوز، أو Command + V على ماك."], ["القص", "اختصار القص", "لقص النص أو الملف المحدد ونقله إلى مكان آخر اضغط Ctrl + X على ويندوز، أو Command + X على ماك."], ["التراجع", "اختصار التراجع", "للتراجع عن آخر خطوة اضغط Ctrl + Z على ويندوز، أو Command + Z على ماك."], ["الحفظ", "اختصار الحفظ", "لحفظ عملك اضغط Ctrl + S على ويندوز، أو Command + S على ماك."], ["البحث", "اختصار البحث", "للبحث عن كلمة داخل الصفحة أو المستند اضغط Ctrl + F على ويندوز، أو Command + F على ماك."], ["تحديد الكل", "اختصار تحديد الكل", "لتحديد كل النص أو كل العناصر اضغط Ctrl + A على ويندوز، أو Command + A على ماك."], ["التبديل بين النوافذ", "التبديل بين النوافذ", "على ويندوز اضغط Alt + Tab للتبديل بين النوافذ المفتوحة."]], "quiz": [["ما اختصار النسخ على ويندوز؟", "Ctrl + C"], ["ما اختصار اللصق على ويندوز؟", "Ctrl + V"], ["ما اختصار القص على ويندوز؟", "Ctrl + X"], ["ما اختصار التراجع على ويندوز؟", "Ctrl + Z"], ["ما اختصار الحفظ على ويندوز؟", "Ctrl + S"], ["ما اختصار البحث داخل الصفحة؟", "Ctrl + F"], ["ما اختصار تحديد الكل؟", "Ctrl + A"], ["ما اختصار التبديل بين النوافذ على ويندوز؟", "Alt + Tab"], ["ما الزر الذي يحل محل Ctrl في كثير من اختصارات ماك؟", "Command"], ["ما اختصار النسخ على ماك؟", "Command + C"]], "calcExample": "إذا وفّر عليك الاختصار 3 ثوانٍ واستخدمته 20 مرة، توفّر 3 × 20 = 60 ثانية، أي دقيقة كاملة."};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioMemoryskills = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: عندك 60 كلمة عايز تحفظها. لو راجعتها بالتكرار المتباعد 5 مرات (اليوم، بعد يوم، بعد 3 أيام، بعد أسبوع، بعد أسبوعين) وكل مراجعة 10 دقائق، يبقى المجموع 50 دقيقة موزعة، بدل 50 دقيقة في جلسة واحدة بتنسي أغلبها بسرعة.", "concepts": [["استرجاع نشط", "الاسترجاع النشط (Retrieval Practice)", "إنك تختبر نفسك وتفتكر المعلومة من غير ما تبص عليها، بدل إعادة القراءة بس. محاولة التذكر نفسها بتقوّي الذاكرة أكثر من القراءة المتكررة، وده مثبت في أبحاث التعلم."], ["تكرار متباعد", "التكرار المتباعد (Spaced Repetition)", "مراجعة المعلومة على فترات بتزيد تدريجيًا، زي بعد يوم ثم 3 أيام ثم أسبوع ثم شهر. التباعد بيحارب منحنى النسيان وبيثبّت المعلومة في الذاكرة طويلة المدى بجهد أقل."], ["ذاكرة عاملة", "الذاكرة العاملة وحدودها", "الذاكرة العاملة هي مساحة التفكير المؤقتة، وسعتها محدودة: حوالي 4 عناصر أو مجموعات في نفس الوقت عند أغلب الناس. عشان كده تقسيم المعلومات وعدم تحميل نفسك كتير مرة واحدة بيفرق جدًا."], ["تجميع", "التجميع (Chunking)", "ضم عناصر صغيرة في مجموعات لها معنى، زي حفظ رقم 01001234567 كمجموعات بدل 11 رقم منفصل. التجميع بيقلل الحمل على الذاكرة العاملة وبيسهّل الحفظ والاسترجاع."], ["قصر الذاكرة", "قصر الذاكرة (Method of Loci)", "ربط كل معلومة بمكان مألوف في بيتك أو طريقك، وتخيّلها هناك بصورة غريبة وواضحة، وبعدين تمشي في الأماكن بالترتيب عشان تفتكر. تقنية قديمة وقوية خصوصًا للقوائم المرتبة."], ["ربط وتوسيع", "الربط والتوسيع (Elaboration)", "ربط المعلومة الجديدة بحاجة تعرفها أصلًا، وشرحها بكلماتك وسؤال نفسك: ليه؟ وإزاي؟ كل ما زادت الروابط والمعنى، سهل الاسترجاع بعدين."], ["نوم وتثبيت", "النوم وتثبيت الذاكرة", "أثناء النوم المخ بيثبّت اللي اتعلمته وينقله لذاكرة أطول. قلة النوم بتضعف الحفظ والتركيز، فالمذاكرة قبل النوم مع نوم كافي أفضل من السهر الطويل."], ["تداخل ونسيان", "التداخل والنسيان", "معلومات متشابهة ممكن تتداخل وتزاحم بعضها، والنسيان بيكون أسرع في أول فترة بعد التعلم. الحل: مراجعة مبكرة، وتمييز المتشابهات بالمقارنة، وتغيير مكان أو طريقة المراجعة."]], "emoji": "🧠", "intro": "أنا مساعد الذاكرة والتذكر 🧠 أقدر أساعدك تحفظ أسرع وتفتكر أطول بطرق مثبتة زي الاسترجاع النشط والتكرار المتباعد وربط المعلومات بصور وقصص. اسألني عن أي تقنية أو اطلب خطة حفظ لمادة معينة.", "name": "الذاكرة والتذكر", "quiz": [["إيه الفرق بين الاسترجاع النشط وإعادة القراءة؟", "الاسترجاع النشط تفتكر من غير ما تبص، وإعادة القراءة مجرد مرور بالعين"], ["التكرار المتباعد يعني مراجعة على فترات عاملة إزاي؟", "فترات بتزيد تدريجيًا: يوم، 3 أيام، أسبوع، شهر"], ["سعة الذاكرة العاملة حوالي كام عنصر؟", "حوالي 4 عناصر أو مجموعات"], ["التجميع بيعمل إيه في رقم طويل؟", "بيقسمه لمجموعات لها معنى فبيسهل حفظه"], ["في قصر الذاكرة بتربط المعلومة بإيه؟", "بمكان مألوف وصورة واضحة فيه"], ["سؤال «ليه وإزاي» عن المعلومة اسمه إيه؟", "الربط والتوسيع"], ["النوم بيساعد الذاكرة إزاي؟", "بيثبّت اللي اتعلمته أثناء النوم"], ["ليه المعلومات المتشابهة بتتنسي أو بتتلخبط؟", "بسبب التداخل بينها"], ["امتى النسيان بيكون أسرع؟", "في أول فترة بعد التعلم"], ["إيه حل التداخل بين المعلومات المتشابهة؟", "مراجعة مبكرة ومقارنة لتمييز المتشابهات"]], "slug": "memoryskills", "trigger": "ذاكرة وتذكر"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioTimemgmt = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: عندك تقرير تقديرك له ساعتين. بمغالطة التخطيط زوّد 50% فيبقى الحجز 3 ساعات. ببومودورو: 3 ساعات = 6 جولات (25 شغل + 5 راحة) مع راحة طويلة في النص، يعني حوالي 3 ساعات ونص على الساعة من البداية للنهاية.", "concepts": [["مصفوفة أيزنهاور", "مصفوفة أيزنهاور (عاجل/مهم)", "تقسيم المهام لأربع خانات: عاجل ومهم اعمله فورًا، مهم وغير عاجل خطط له، عاجل وغير مهم فوّضه أو اختصره، وغير عاجل وغير مهم احذفه. السر إن أغلب وقتك يروح للمهم غير العاجل."], ["بومودورو", "تقنية بومودورو (Pomodoro)", "شغل مركز 25 دقيقة ثم راحة 5 دقائق، وبعد 4 جولات راحة أطول 15-30 دقيقة. بتساعد على التركيز وبتخلي البدء في مهمة كبيرة أسهل لأن الالتزام قصير."], ["حجز الوقت", "حجز الوقت (Time Blocking)", "تخصيص فترات محددة في جدولك لكل مهمة أو نوع شغل، بدل قائمة مهام مفتوحة. اللي له وقت محجوز بيتنفذ غالبًا، واللي مش محجوز بيضيع بين المشاغل."], ["أهم مهمة", "أهم مهمة في اليوم (MIT)", "تحديد مهمة واحدة هي الأهم وإنجازها أولًا قبل الزحمة. لو اليوم باز، تبقى على الأقل خلصت اللي يفرق فعلًا. ممكن توسعها لقاعدة 1-3-5: مهمة كبيرة و3 متوسطة و5 صغيرة."], ["قانون باركنسون", "قانون باركنسون", "الشغل بيتمدد عشان يملأ الوقت المتاح له. لو حددت لنفسك مهلة أقصر واقعية، غالبًا هتخلص أسرع وبتركيز أعلى بدل التسويف لآخر لحظة."], ["مغالطة التخطيط", "مغالطة التخطيط وتقدير الوقت", "الناس عادة بتقلل تقدير الوقت اللازم للمهام. الحل: راجع تجاربك السابقة، وزوّد هامش أمان 30-50%، وقسّم المهمة الكبيرة لأجزاء صغيرة تقديرها أدق."], ["تجميع المهام", "تجميع المهام المتشابهة (Batching)", "جمع المهام الصغيرة المتشابهة زي الرد على الرسائل والمكالمات في فترة واحدة بدل تشتيتها على اليوم. التنقل المستمر بين المهام بيضيع وقت وتركيز في كل مرة."], ["مراجعة الوقت", "تدقيق الوقت والمراجعة الأسبوعية", "تسجيل وقتك فعليًا راح فين لمدة أيام، ثم مراجعة أسبوعية قصيرة: إيه اتعمل؟ إيه اتأجل وليه؟ وإيه أولويات الأسبوع الجاي؟ من غير قياس، الإحساس بالوقت بيخدع."]], "emoji": "⏰", "intro": "أنا مساعد إدارة الوقت ⏰ أقدر أساعدك ترتب أولوياتك وتخطط يومك وتخلص مهامك من غير تسويف، بتقنيات زي مصفوفة أيزنهاور وبومودورو وحجز الوقت. قولي مهامك وأنا أرتبها معاك.", "name": "إدارة الوقت", "quiz": [["المهم وغير العاجل في مصفوفة أيزنهاور تعمل فيه إيه؟", "تخطط له وتحجز له وقت"], ["جولة بومودورو مدتها كام وبعدها راحة كام؟", "25 دقيقة شغل و5 دقائق راحة"], ["بعد 4 جولات بومودورو تعمل إيه؟", "راحة أطول 15-30 دقيقة"], ["حجز الوقت يعني إيه؟", "تخصيص فترة محددة في الجدول لكل مهمة"], ["أهم مهمة في اليوم (MIT) تتعمل إمتى؟", "أولًا قبل الزحمة"], ["قانون باركنسون بيقول إيه؟", "الشغل بيتمدد ليملأ الوقت المتاح"], ["مغالطة التخطيط هي إننا بنعمل إيه؟", "بنقلل تقدير الوقت اللازم للمهام"], ["هامش الأمان المقترح عند تقدير الوقت كام؟", "30-50% زيادة"], ["تجميع المهام بيقلل إيه؟", "التنقل المستمر بين المهام وضياع التركيز"], ["تدقيق الوقت هدفه إيه؟", "تعرف وقتك فعليًا بيروح فين"]], "slug": "timemgmt", "trigger": "إدارة وقت"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioHabits = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: لو اتحسنت 1% كل يوم في عادة ما، بعد سنة يبقى مستواك 1.01 أس 365 ≈ 37.8 ضعف البداية. ولو تراجعت 1% يوميًا يبقى 0.99 أس 365 ≈ 0.03. الأرقام توضيحية لفكرة التراكم، مش وعد بنتيجة حرفية.", "concepts": [["حلقة العادة", "حلقة العادة: إشارة وروتين ومكافأة", "كل عادة ليها إشارة بتبدأها (وقت، مكان، شعور)، وروتين بيتعمل، ومكافأة بتعززه. عشان تغيّر عادة، حدد الإشارة والمكافأة الأول وبعدين بدّل الروتين."], ["تكديس العادات", "تكديس العادات (Habit Stacking)", "ربط عادة جديدة بعادة ثابتة عندك أصلًا: «بعد ما أعمل القهوة، هقرأ صفحتين». العادة القديمة بتبقى هي الإشارة، فمش محتاج تفتكر من نفسك."], ["عادة صغيرة", "ابدأ صغير جدًا (قاعدة الدقيقتين)", "صغّر العادة لنسخة تاخد دقيقتين: بدل «أتمرن ساعة» خليها «ألبس هدوم التمرين». البداية السهلة بتكسر المقاومة، والاستمرارية أهم من الحجم في الأول."], ["بيئة", "تصميم البيئة", "خلّي العادة الكويسة سهلة وواضحة (الكتاب على المخدة، هدوم الرياضة قدامك) والعادة الوحشة صعبة وبعيدة (الموبايل بره أوضة النوم). البيئة بتغلب قوة الإرادة أغلب الوقت."], ["نية تنفيذ", "نية التنفيذ (لو-إذن)", "خطة بصيغة: «لو حصل كذا، هعمل كذا»، زي «لو خلصت العشا، همشي 10 دقائق». تحديد الوقت والمكان مسبقًا بيزوّد احتمال التنفيذ بشكل مثبت في الأبحاث."], ["تتبع العادة", "تتبع العادة وعدم كسر السلسلة", "علّم على كل يوم تنفذ فيه في تقويم أو تطبيق، والسلسلة المرئية بتحفزك تكمل. لو فاتك يوم، ارجع تاني يوم فورًا: فوات مرة حادث، وفوات مرتين بداية عادة جديدة عكسية."], ["هوية", "العادات والهوية", "ركّز على الشخص اللي عايز تبقاه مش النتيجة بس: «أنا شخص بيقرأ» بدل «عايز أقرأ كتاب». كل تنفيذ صغير دليل بيبني الهوية دي وبيخلي العادة تثبت."], ["احتكاك", "الاحتكاك: سهّل الكويس وصعّب الوحش", "كل خطوة زيادة قبل السلوك بتقلل احتمال حدوثه. قلّل خطوات العادة الكويسة (جهّز من بالليل) وزوّد خطوات العادة الوحشة (احذف التطبيق، خلي الحلويات بعيد)."]], "emoji": "🌅", "intro": "أنا مساعد العادات اليومية 🌅 أقدر أساعدك تبني عادات كويسة وتكسر عادات مضرة بخطوات صغيرة ثابتة، من غير ما تعتمد على الحماس بس. قولي العادة اللي عايزها ونبدأ.", "name": "العادات اليومية", "quiz": [["حلقة العادة مكوناتها إيه؟", "إشارة وروتين ومكافأة"], ["تكديس العادات يعني تربط العادة الجديدة بإيه؟", "بعادة ثابتة عندك أصلًا"], ["قاعدة الدقيقتين هدفها إيه؟", "تصغير البداية لكسر المقاومة"], ["ليه تصميم البيئة بيغلب قوة الإرادة؟", "لأنه بيخلي الكويس سهل وواضح والوحش صعب"], ["صيغة نية التنفيذ عاملة إزاي؟", "لو حصل كذا، هعمل كذا"], ["لو فاتك يوم في العادة تعمل إيه؟", "ترجع تاني يوم فورًا ومتفوّتش مرتين"], ["التركيز على الهوية يعني تقول إيه؟", "أنا شخص بيقرأ، مش بس عايز أقرأ كتاب"], ["الاحتكاك بيأثر على السلوك إزاي؟", "كل خطوة زيادة بتقلل احتمال حدوثه"], ["تتبع العادة في تقويم فايدته إيه؟", "السلسلة المرئية بتحفزك تكمل"], ["أهم في البداية: حجم العادة ولا استمراريتها؟", "الاستمرارية"]], "slug": "habits", "trigger": "عادات يومية"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioSpeedreading = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: قرأت 900 كلمة في 3 دقائق، سرعتك = 900 ÷ 3 = 300 كلمة/دقيقة. كتاب 60,000 كلمة بالسرعة دي ياخد 60,000 ÷ 300 = 200 دقيقة، يعني حوالي 3 ساعات و20 دقيقة، بشرط إن فهمك يفضل كافي لهدفك.", "concepts": [["سرعة وفهم", "السرعة مقابل الفهم", "فيه مقايضة حقيقية: كل ما تزود السرعة جدًا، الفهم بيقل، خصوصًا في النصوص الصعبة. القراءة السريعة النافعة هي أسرع سرعة تحقق فهمك المطلوب، وتختلف حسب الهدف: تصفح، مذاكرة، أو متعة."], ["نطق داخلي", "النطق الداخلي (Subvocalization)", "إنك تنطق الكلمات في سرك وانت بتقرأ، وده بيحد سرعتك بسرعة الكلام تقريبًا. تقليله بالتدريب على التقاط المعنى بالعين ممكن، لكن إلغاءه تمامًا قد يضر فهم النصوص المعقدة."], ["حركات العين", "حركات العين والتثبيتات", "العين بتتحرك بقفزات (saccades) وبتقف لحظات (fixations) تلتقط فيها الكلمات. القراء الأسرع بيلتقطوا كلمات أكثر في كل وقفة ويرجعوا لورا أقل، وده بيتحسن بالتدريب."], ["تجميع الكلمات", "قراءة مجموعات الكلمات", "بدل قراءة كلمة كلمة، درّب عينك تلتقط عبارات قصيرة ذات معنى مرة واحدة، زي «في صباح اليوم التالي». التجميع بيقلل عدد الوقفات وبيخلي المعنى أوضح."], ["معاينة", "المعاينة قبل القراءة (Preview)", "قبل القراءة العميقة، بص على العناوين والمقدمة والخلاصة والصور والكلمات البارزة. المعاينة بتبني خريطة ذهنية بتخلي القراءة بعدها أسرع والفهم أعلى."], ["مؤشر", "استخدام مؤشر أو إصبع", "تحريك إصبع أو قلم تحت السطر بإيقاع ثابت بيساعد العين متضيعش وبيقلل الرجوع لورا، وبيظبط الإيقاع. أداة تدريب بسيطة وفعّالة عند ناس كتير."], ["هدف القراءة", "حدد هدفك وأسئلتك", "اسأل نفسك قبل ما تبدأ: أنا بقرأ ليه؟ وإيه اللي بدور عليه؟ القراءة بهدف وأسئلة بتخليك تميّز المهم من الحشو وتعدّي اللي مش لازم بسرعة من غير ذنب."], ["مفردات وخلفية", "المفردات والمعرفة السابقة", "أكبر عامل في سرعة الفهم هو معرفتك بموضوع النص ومفرداته. بناء المفردات والقراءة الواسعة في مجالك بيرفع سرعتك الحقيقية أكثر من أي حيلة بصرية."]], "emoji": "📚", "intro": "أنا مساعد القراءة السريعة 📚 أقدر أعلمك تقرأ أسرع بفهم حقيقي، من غير وعود خيالية: سرعة مناسبة لهدفك، ومعاينة ذكية، وتدريب على تجميع الكلمات. قولي بتقرأ إيه وهدفك إيه.", "name": "القراءة السريعة", "quiz": [["إيه المقايضة الأساسية في القراءة السريعة؟", "زيادة السرعة جدًا بتقلل الفهم"], ["النطق الداخلي بيحد سرعتك بإيه تقريبًا؟", "بسرعة الكلام"], ["العين بتقرأ بحركات اسمها إيه ووقفات اسمها إيه؟", "قفزات saccades وتثبيتات fixations"], ["قراءة مجموعات الكلمات بتقلل إيه؟", "عدد وقفات العين"], ["المعاينة قبل القراءة بتبص فيها على إيه؟", "العناوين والمقدمة والخلاصة والصور"], ["المؤشر أو الإصبع بيساعد في إيه؟", "بيظبط الإيقاع وبيقلل الرجوع لورا"], ["قبل القراءة تسأل نفسك إيه؟", "بقرأ ليه وبدور على إيه"], ["أكبر عامل في سرعة الفهم إيه؟", "المفردات والمعرفة السابقة بالموضوع"], ["القراءة بهدف بتساعدك تميّز إيه؟", "المهم من الحشو"], ["المعاينة بتبني إيه قبل القراءة العميقة؟", "خريطة ذهنية للنص"]], "slug": "speedreading", "trigger": "قراءة سريعة"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioPublicspeaking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: عندك عرض 10 دقائق. سرعة الكلام المريحة حوالي 130 كلمة/دقيقة، يعني نصك حوالي 1,300 كلمة. وزّعها: بداية دقيقة، وثلاث نقاط كل واحدة دقيقتين ونص (7.5)، وخاتمة دقيقة ونص، وسيب هامش للوقفات.", "concepts": [["جمهور وهدف", "اعرف جمهورك وهدفك", "قبل أي تحضير اسأل: مين اللي قدامي؟ يعرفوا إيه؟ وعايزهم يطلعوا بإيه: معلومة، شعور، ولا فعل؟ كل قرار بعد كده، من الأمثلة للغة، بيتبني على الإجابة دي."], ["بداية قوية", "البداية اللي تشد (Hook)", "أول 30 ثانية بتحدد انتباه الجمهور. ابدأ بسؤال، أو قصة قصيرة، أو رقم مفاجئ، أو مشكلة تهمهم، وبلاش تبدأ باعتذار أو تعريف طويل بنفسك."], ["بنية", "بنية واضحة: ثلاث نقاط", "الجمهور بيفتكر البنية البسيطة: مقدمة، وثلاث نقاط رئيسية لكل واحدة مثال، وخاتمة تلخص وتدعو لفعل. أعلن خريطتك واربط النقاط بجمل انتقالية واضحة."], ["قصص", "القصص والأمثلة", "القصة الملموسة بتثبت في الذاكرة أكثر من الأرقام المجردة. استخدم موقفًا حقيقيًا أو مثالًا قريبًا من حياة الجمهور لتوضيح كل نقطة، من غير إطالة تسرق الوقت."], ["صوت", "الصوت: سرعة ووقفات وتنويع", "نوّع نبرتك وسرعتك، واعمل وقفات مقصودة بعد الجمل المهمة عشان توصل وتدي الجمهور وقت يفكر. الكلام بسرعة ثابتة على نغمة واحدة بينيّم الجمهور مهما كان المحتوى قوي."], ["لغة جسد", "لغة الجسد والتواصل البصري", "قف ثابتًا، وحرّك إيدك بما يدعم كلامك، وبص في عيون أفراد مختلفين من الجمهور ثواني لكل واحد. تجنب قراءة الشرائح أو النظر للأرض طول الوقت."], ["شرائح", "شرائح تدعم مش تسرق العرض", "الشريحة للصورة أو الرقم أو الكلمة المفتاحية، مش فقرات تتقري. لو الجمهور بيقرأ الشريحة، مش هيسمعك. خليك أنت العرض، والشريحة مساعدة بصرية."], ["تدريب", "التدريب والتسجيل", "اتدرب بصوت عالي واقفًا، وسجّل نفسك فيديو، وراجع: الوقت، والكلمات الحشو زي «يعني» و«آه»، وأماكن التلعثم. التدريب الموزع على أيام أفضل من حشو ليلة العرض."]], "emoji": "🎙️", "intro": "أنا مساعد الخطابة والإلقاء 🎙️ أقدر أساعدك تحضّر كلمة أو عرض وتقدمه بثقة: بداية تشد، وبنية واضحة، وصوت ولغة جسد مؤثرين، وتدريب يقلل التوتر. قولي المناسبة والجمهور والمدة.", "name": "الخطابة والإلقاء", "quiz": [["أول سؤالين قبل تحضير أي كلمة إيه؟", "مين الجمهور وعايزهم يطلعوا بإيه"], ["أول 30 ثانية وظيفتها إيه؟", "تشد انتباه الجمهور"], ["تبدأ بإيه بدل الاعتذار؟", "سؤال أو قصة قصيرة أو رقم مفاجئ"], ["البنية البسيطة اللي الجمهور بيفتكرها إيه؟", "مقدمة وثلاث نقاط وخاتمة"], ["ليه القصص بتثبت أكثر من الأرقام المجردة؟", "لأنها ملموسة وقريبة من الحياة"], ["الوقفة بعد الجملة المهمة فايدتها إيه؟", "بتوصل المعنى وبتدي وقت للتفكير"], ["التواصل البصري الصحيح عامل إزاي؟", "تبص لأفراد مختلفين ثواني لكل واحد"], ["الشريحة الجيدة فيها إيه؟", "صورة أو رقم أو كلمة مفتاحية، مش فقرات"], ["أفضل طريقة تدريب قبل العرض إيه؟", "بصوت عالي واقفًا مع تسجيل ومراجعة"], ["الكلمات الحشو زي «يعني» و«آه» بتكتشفها إزاي؟", "بتسجيل نفسك ومراجعة التسجيل"]], "slug": "publicspeaking", "trigger": "خطابة"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioNegotiation = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: بائع أقل سعر يقبله 80 ألف، ومشتري أعلى سعر يدفعه 100 ألف. نطاق الاتفاق ZOPA من 80 إلى 100 ألف، وحجمه 20 ألف. لو اتفقوا على 90 ألف، كل طرف كسب 10 آلاف من حدّه. لو أقل سعر للبائع 110، مفيش نطاق اتفاق أصلًا.", "concepts": [["بديل", "أفضل بديل عند عدم الاتفاق (BATNA)", "قوتك في التفاوض جاية من بديلك لو مفيش اتفاق: عرض تاني، مورد تاني، أو الاستغناء. كل ما بديلك أقوى، موقفك أقوى. حدده وحسّنه قبل ما تقعد على الترابيزة."], ["نطاق اتفاق", "نطاق الاتفاق الممكن (ZOPA)", "المنطقة اللي فيها حدود الطرفين بتتقاطع: أعلى سعر يقبله المشتري وأقل سعر يقبله البائع. لو مفيش تقاطع، مفيش اتفاق ممكن بالشروط الحالية ولازم تتغير عناصر تانية."], ["مصالح", "المصالح لا المواقف", "الموقف هو اللي بيقوله الطرف («عايز 100»)، والمصلحة هي السبب وراه (سيولة، أمان، سرعة). التفاوض على المصالح بيفتح حلول ترضي الطرفين، أما التصادم على المواقف بيقفل الباب."], ["حد أدنى", "حدك الأدنى وسعر الانسحاب", "حدد قبل التفاوض النقطة اللي بعدها الانسحاب أفضل من الاتفاق، والتزم بيها. من غير حد مسبق، ضغط اللحظة ممكن يزقك لاتفاق تندم عليه."], ["تثبيت", "التثبيت (Anchoring)", "أول رقم بيتقال بيأثر على كل اللي بعده، حتى لو كان بعيد. لو عندك مبرر قوي، اعرض رقمك الأول بثقة واربطه بمعايير موضوعية، ولو الطرف التاني ثبّت رقمًا متطرفًا، متتفاوضش حوله كأنه طبيعي."], ["تنازل", "التنازلات بالمقابل", "متديش تنازل مجانًا: كل تنازل يقابله تنازل أو مقابل، وبخطوات صغيرة بتقل مع الوقت. التنازل الكبير المفاجئ بيعلّم الطرف التاني يضغط أكثر."], ["إنصات", "الإنصات وتسمية المشاعر", "اسمع أكثر ما تتكلم، ولخّص كلام الطرف التاني وسمّي شعوره («شكلك قلقان من التأخير»). ده بيبني ثقة وبيكشف المصالح الحقيقية وبيهدي التوتر."], ["معايير موضوعية", "معايير موضوعية عادلة", "استند لأسعار السوق، أو تكاليف موثقة، أو سوابق، أو رأي خبير، بدل صراع الإرادات. المعيار الخارجي بيخلي الاتفاق مقبولًا ومبررًا للطرفين."]], "emoji": "🤝", "intro": "أنا مساعد التفاوض 🤝 أقدر أساعدك تحضّر لأي تفاوض: مرتب، سعر، صفقة، أو خلاف، بفهم مصالح الطرفين وبدائلك وحدودك قبل ما تبدأ. قولي الموقف وأنا أجهزك.", "name": "التفاوض", "quiz": [["BATNA معناها إيه؟", "أفضل بديل عند عدم الاتفاق"], ["قوتك في التفاوض جاية منين؟", "من قوة بديلك لو مفيش اتفاق"], ["ZOPA هي منطقة إيه؟", "تقاطع حدود الطرفين حيث الاتفاق ممكن"], ["لو مفيش تقاطع بين حدود الطرفين، الحل إيه؟", "تغيير عناصر تانية في الصفقة"], ["الفرق بين الموقف والمصلحة إيه؟", "الموقف هو المطلوب، والمصلحة هي السبب وراه"], ["سعر الانسحاب بيتحدد إمتى؟", "قبل التفاوض"], ["التثبيت Anchoring بيأثر إزاي؟", "أول رقم بيأثر على كل الأرقام بعده"], ["قاعدة التنازلات إيه؟", "كل تنازل بمقابل وبخطوات صغيرة"], ["تسمية شعور الطرف التاني فايدتها إيه؟", "بتبني ثقة وبتهدي التوتر وتكشف المصالح"], ["أمثلة المعايير الموضوعية إيه؟", "أسعار السوق والتكاليف الموثقة والسوابق"]], "slug": "negotiation", "trigger": "تفاوض"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioProblemsolving = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: حلان بمصفوفة قرار، المعايير: التأثير وزنه 50%، التكلفة 30%، السرعة 20% (درجات من 10، والأعلى أفضل). الحل أ: تأثير 8، تكلفة 6، سرعة 9، مجموعه = 8×0.5 + 6×0.3 + 9×0.2 = 4 + 1.8 + 1.8 = 7.6. الحل ب: 9 و4 و5، مجموعه = 4.5 + 1.2 + 1 = 6.7. يبقى الحل أ أفضل حسب معاييرك.", "concepts": [["تعريف المشكلة", "عرّف المشكلة بدقة", "المشكلة المعرفة غلط بتتحل غلط. صِف الوضع الحالي والوضع المطلوب والفجوة بينهم بأرقام ووقائع، من غير قفز للحلول. «المبيعات نزلت 20% في شهرين» أوضح من «الشغل وحش»."], ["سبب جذري", "السبب الجذري وخمسة لماذا", "اسأل «ليه؟» خمس مرات ورا بعض عشان تنزل من العرض الظاهر للسبب الجذري. علاج العرض بس بيخلي المشكلة ترجع، أما السبب الجذري فحلّه بيمنع تكرارها."], ["مخطط عظمة السمكة", "مخطط عظمة السمكة (Ishikawa)", "رسم المشكلة كرأس سمكة وأسبابها المحتملة فروعًا في فئات زي: ناس، طريقة، أدوات، مواد، بيئة، قياس. بيساعد فريقًا كاملًا يشوف الصورة وما ينساش فئة أسباب."], ["تقسيم", "قسّم المشكلة الكبيرة", "المشكلة الضخمة بتخوف وبتشل. قسّمها لأجزاء صغيرة مستقلة، وحل كل جزء لوحده، ورتّب الأجزاء حسب التأثير وسهولة الحل. التقدم في جزء بيبني زخمًا للباقي."], ["توليد حلول", "ولّد حلولًا كثيرة قبل الحكم", "افصل توليد الأفكار عن تقييمها: اكتب كل الحلول الممكنة حتى الغريبة، من غير نقد فوري. الكمية بتولّد الجودة، والحكم المبكر بيقتل الأفكار الجديدة."], ["معايير اختيار", "مصفوفة القرار", "قيّم كل حل بمعايير مرجحة زي: التكلفة، الوقت، التأثير، المخاطرة، وسهولة التنفيذ، وادّي درجات. المصفوفة بتخلي المقارنة عادلة وشفافة بدل الانطباعات."], ["قيود", "افهم القيود والموارد", "كل مشكلة ليها قيود: وقت، ميزانية، ناس، قوانين. حدد القيود الحقيقية من القيود المفترضة، فكتير من «المستحيل» بيكون عادة قديمة مش قيدًا فعليًا."], ["تجربة صغيرة", "اختبر بحل صغير أولًا (Prototype)", "قبل تعميم الحل، جرّبه على نطاق صغير وقيس النتيجة: دورة خطط-نفّذ-تحقق-عدّل (PDCA). التجربة الرخيصة بتكشف العيوب قبل ما تكلفك كتير."]], "emoji": "🧩", "intro": "أنا مساعد حل المشكلات 🧩 أقدر أمشي معاك خطوة خطوة: نحدد المشكلة صح، نلاقي سببها الجذري، نولّد حلول، ونختار ونختبر الأفضل. قولي المشكلة اللي واقفة قدامك.", "name": "حل المشكلات", "quiz": [["تعريف المشكلة الجيد بيوصف إيه؟", "الوضع الحالي والمطلوب والفجوة بينهم"], ["تقنية خمسة لماذا هدفها إيه؟", "الوصول للسبب الجذري"], ["ليه علاج العرض الظاهر مش كافي؟", "لأن المشكلة بترجع لو السبب الجذري موجود"], ["مخطط عظمة السمكة بيعمل إيه؟", "بينظم الأسباب المحتملة في فئات"], ["تقسيم المشكلة الكبيرة فايدته إيه؟", "بيخلي كل جزء قابلًا للحل وبيبني زخمًا"], ["ليه نفصل توليد الحلول عن تقييمها؟", "لأن الحكم المبكر بيقتل الأفكار الجديدة"], ["مصفوفة القرار بتقارن الحلول بإيه؟", "بمعايير مرجحة ودرجات"], ["الفرق بين القيد الحقيقي والمفترض إيه؟", "المفترض عادة قديمة مش قيد فعلي"], ["دورة PDCA خطواتها إيه؟", "خطط، نفّذ، تحقق، عدّل"], ["التجربة الصغيرة قبل التعميم فايدتها إيه؟", "بتكشف العيوب قبل ما تكلفك كتير"]], "slug": "problemsolving", "trigger": "حل مشكلات"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioCriticalthinking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: مرض نادر يصيب 1 من كل 1000، واختباره دقته 99%. من 100,000 شخص: المصابون 100، يظهر منهم 99 إيجابيًا. الأصحاء 99,900، يظهر 1% منهم إيجابيًا كذبًا = 999. فاحتمال إن الإيجابي مصاب فعلًا = 99 ÷ (99+999) ≈ 9% بس. ده أثر المعدل الأساسي.", "concepts": [["ادعاء ودليل", "فرّق بين الادعاء والدليل", "الادعاء هو اللي بيتقال، والدليل هو ما يدعمه: بيانات، تجربة، مصدر موثوق. اسأل دايمًا: ما الدليل؟ وهل حجمه يناسب قوة الادعاء؟ الادعاءات الاستثنائية تحتاج أدلة استثنائية."], ["ارتباط وسببية", "الارتباط لا يعني السببية", "إن حاجتين بيحصلوا مع بعض مش معناه إن واحدة سببت التانية؛ ممكن عامل تالت يسبب الاتنين، أو صدفة. إثبات السببية يحتاج تجارب مضبوطة أو أدلة أقوى من مجرد التزامن."], ["تحيز تأكيدي", "التحيز التأكيدي", "ميلنا نصدق اللي يوافق رأينا ونتجاهل اللي يعارضه. علاجه: دور بنفسك على أقوى حجة ضد رأيك، واسأل: إيه الدليل اللي لو ظهر هيغيّر رأيي؟"], ["معدل أساسي", "المعدل الأساسي (Base Rate)", "قبل تفسير حالة فردية، بص على نسبتها العامة في المجتمع. نتيجة اختبار إيجابية لمرض نادر جدًا غالبًا إنذار كاذب، لأن المرض نفسه نادر أصلًا. تجاهل المعدل الأساسي بيضخّم الاحتمالات."], ["قابلية التكذيب", "قابلية التكذيب (Falsifiability)", "الادعاء العلمي لازم يكون قابلًا للاختبار وإمكان إثبات خطئه. لو كل نتيجة ممكنة بتتفسّر على إنها تأكيد للادعاء، فهو مش ادعاء قابل للفحص أصلًا."], ["مغالطات", "المغالطات المنطقية الشائعة", "زي رجل القش (تشويه حجة الخصم ثم الرد عليها)، والهجوم على الشخص بدل حجته، والاحتكام للجهل («محدش أثبت العكس يبقى صح»). معرفتها بتحميك من الإقناع الزائف."], ["مصدر", "تقييم المصدر والقراءة الجانبية", "اسأل: مين بيقول؟ وإيه مصلحته؟ وإيه سجله؟ والقراءة الجانبية يعني تفتح مصادر تانية تشوف بتقول إيه عن المصدر والادعاء، بدل الغوص في الصفحة نفسها بس."], ["بنية الحجة", "بنية الحجة: مقدمات ونتيجة", "أي حجة ليها مقدمات ونتيجة بتتبعها. افحص: هل المقدمات صحيحة؟ وهل النتيجة بتتبعها فعلًا؟ حجة ممكن تكون سليمة البنية لكن مقدماتها غلط، أو العكس."]], "emoji": "🤔", "intro": "أنا مساعد التفكير النقدي 🤔 أقدر أساعدك تقيّم الادعاءات والأخبار والحجج بهدوء: ما الدليل؟ وإيه البدائل؟ وإيه التحيزات؟ من غير ما أفرض عليك رأيًا. هات أي ادعاء ونفحصه مع بعض.", "name": "التفكير النقدي", "quiz": [["الفرق بين الادعاء والدليل إيه؟", "الادعاء ما يُقال، والدليل ما يدعمه"], ["الادعاءات الاستثنائية تحتاج إيه؟", "أدلة استثنائية"], ["ليه الارتباط لا يعني السببية؟", "لأن عاملًا تالتًا أو صدفة ممكن يفسر التزامن"], ["التحيز التأكيدي هو ميلنا لإيه؟", "تصديق ما يوافق رأينا وتجاهل ما يعارضه"], ["علاج التحيز التأكيدي إيه؟", "البحث عن أقوى حجة ضد رأيك"], ["المعدل الأساسي يعني تبص على إيه؟", "نسبة الظاهرة العامة قبل تفسير حالة فردية"], ["الادعاء العلمي لازم يكون قابلًا لإيه؟", "للاختبار وإمكان إثبات خطئه"], ["مغالطة رجل القش هي إيه؟", "تشويه حجة الخصم ثم الرد على التشويه"], ["القراءة الجانبية معناها إيه؟", "مراجعة مصادر أخرى عن المصدر والادعاء"], ["فحص الحجة بيكون على مستويين إيه؟", "صحة المقدمات واتباع النتيجة لها"]], "slug": "criticalthinking", "trigger": "تفكير نقدي"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioYoyo = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample": "مثال محسوب: لو طولك لحد السرة من الأرض 105 سم، يبقى طول خيطك المناسب حوالي 105 سم من اليويو لحد حلقة صباعك. لو الخيط اللي جاي مع اليويو 130 سم، قص حوالي 25 سم واعمل حلقة جديدة، وهتحس بتحكم أسهل فورًا.", "concepts": [["أجزاء اليويو", "أجزاء اليويو", "اليويو نصان (halves) بيربطهم محور (axle)، وحواليه غالبًا محمل كريات (bearing) بيخليه يلف مدة أطول، والخيط بيلف حوالين المحور أو المحمل وطرفه حلقة في صباعك الأوسط."], ["متجاوب وغير متجاوب", "متجاوب (Responsive) وغير متجاوب (Unresponsive)", "المتجاوب بيرجع لإيدك بشدة خفيفة، ومناسب للمبتدئين والحيل الأساسية. غير المتجاوب مابيرجعش بالشدة وبيحتاج حركة ربط (bind) عشان يرجع، وهو بتاع الحيل المتقدمة بالخيط."], ["طول الخيط", "طول الخيط المناسب", "حط اليويو على الأرض والخيط مشدود لفوق؛ الطول المناسب للمبتدئ يوصل حوالي سرة البطن. الخيط الأطول بيدي مساحة حيل أكبر لكن تحكم أصعب، والأقصر تحكم أسهل وسرعة أعلى."], ["رمية صحيحة", "الرمية الصحيحة والنوم (Sleeper)", "امسك اليويو وراحة إيدك لفوق، وارميه لتحت بقوة وسيبه يلف في آخر الخيط وهو نايم (sleeper) من غير ما يرجع فورًا. الرمية القوية المستقيمة هي أساس كل الحيل، والميلان بيقتل اللف بسرعة."], ["حيل أساسية", "حيل البداية المشهورة", "من أول الحيل: النائم (Sleeper)، ومشي الكلب (Walk the Dog) على الأرض، والمهد (Rock the Baby) بتمرير اليويو في مثلث الخيط، وحول العالم (Around the World) بلفة كاملة حوالين إيدك."], ["شد الخيط", "شد الخيط (String Tension)", "اللف المتكرر بيلف الخيط على نفسه وبيخليه يتعقد ويميل باليويو. الحل تفك الشد بتدوير الخيط أو تركه يتدلى ويلف حرًا حتى يرتخي، وترجع لشد محايد."], ["ربط", "الربط (Bind) لليويو غير المتجاوب", "عشان ترجع يويو غير متجاوب، بتدخل حلقة خيط في فجوته وهو بيلف فالخيط يمسك ويتلف ويرجع لإيدك. الربط أول مهارة لازم تتعلمها قبل الانتقال لغير المتجاوب."], ["صيانة", "صيانة اليويو والخيط", "الخيط بيهترئ مع اللعب ولازم يتغير بانتظام، غالبًا كل ساعات لعب أو لما يبان عليه التآكل، عشان ما يتقطعش ويطير اليويو. المحمل بيتنضف أحيانًا، ونقطة زيت خفيفة بتخلي اليويو متجاوبًا أكثر."]], "emoji": "🪀", "intro": "أنا مساعد اليويو 🪀 أقدر أعلمك من أول رمية صح لحد الحيل المشهورة، وأساعدك تختار يويو مناسب وتصينه وتحل مشاكل الخيط. قولي مستواك ونوع اليويو اللي معاك.", "name": "اليويو", "quiz": [["المحمل الكريات (bearing) وظيفته إيه؟", "يخلي اليويو يلف مدة أطول"], ["اليويو المتجاوب بيرجع إزاي؟", "بشدة خفيفة على الخيط"], ["اليويو غير المتجاوب بيرجع بإيه؟", "بحركة الربط bind"], ["طول الخيط المناسب للمبتدئ يوصل لفين؟", "حوالي سرة البطن واليويو على الأرض"], ["النائم (Sleeper) يعني اليويو بيعمل إيه؟", "بيلف في آخر الخيط من غير ما يرجع فورًا"], ["حيلة مشي الكلب بتتعمل فين؟", "على الأرض واليويو بيلف ويمشي"], ["شد الخيط الزائد بيسبب إيه؟", "تعقد الخيط وميلان اليويو"], ["الربط bind بيشتغل إزاي؟", "إدخال حلقة خيط في فجوة اليويو وهو بيلف فيمسك ويرجع"], ["ليه الخيط لازم يتغير بانتظام؟", "لأنه بيهترئ وممكن يتقطع ويطير اليويو"], ["نقطة زيت في المحمل بتخلي اليويو إيه؟", "متجاوبًا أكثر"]], "slug": "yoyo", "trigger": "يويو"};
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
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t)) return null;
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
if (/متوسط/.test(t)) {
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
else root.AimioKarate = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو كسبت 3 نقاط في كل جولة من 4 جولات، يبقى مجموعك 3×4=12 نقطة.","concepts":[["كاتا","الكاتا","الكاتا سلسلة حركات مرتبة ضد خصوم متخيلين، وبتدرّب التوازن والدقة وتوقيت الضربة."],["كوميتيه","الكوميتيه","الكوميتيه هو النزال التدريبي أو التنافسي، وفيه التحكم في قوة الضربة أهم من إصابة الخصم."],["كيهون","الكيهون","الكيهون هو تدريب الأساسيات زي اللكمة المستقيمة والصدة، وبيتكرر لحد ما الحركة تبقى تلقائية."],["أحزمة ملونة","الأحزمة","الأحزمة الملونة بتوضح مستوى الطالب، والحزام الأسود بداية مرحلة أعمق مش نهاية التعلم."],["وقفة زينكوتسو","الوقفة الأمامية","وقفة زينكوتسو داتشي بتوزع الوزن على الرجل الأمامية أكتر، وبتدي قوة وثبات للكمة."],["إيبون","نقطة الإيبون","في الكوميتيه الإيبون نقطة كاملة، وبتتحسب لضربة صحيحة بتوقيت ومسافة وتحكم ممتازين."],["دو جو","آداب الدوجو","الدوجو مكان التدريب، والانحناءة فيه علامة احترام للمدرب والزملاء وللفن نفسه."],["ماكيوارا","لوحة الماكيوارا","الماكيوارا لوحة تدريب مبطنة بيضرب عليها اللاعب لتقوية قبضته وتحسين محاذاة اللكمة بأمان تدريجي."]],"emoji":"🥋","intro":"أهلاً بيك في الكاراتيه، فن قتالي ياباني أصله من أوكيناوا بيعتمد على اللكمات والركلات والصدات المنضبطة. هنتعلم الكاتا والكوميتيه والحزام وآداب الدوجو خطوة بخطوة.","name":"الكاراتيه","quiz":[["الكاراتيه أصله من جزيرة يابانية اسمها إيه؟","أوكيناوا"],["سلسلة الحركات ضد خصوم متخيلين اسمها إيه؟","كاتا"],["النزال التدريبي اسمه إيه؟","كوميتيه"],["تدريب الأساسيات اسمه إيه؟","كيهون"],["مكان التدريب اسمه إيه؟","دوجو"],["النقطة الكاملة في النزال اسمها إيه؟","إيبون"],["الحزام اللي بيبدأ مرحلة أعمق لونه إيه؟","أسود"],["اللكمة المستقيمة بتتدرّب ضمن إيه؟","كيهون"],["الانحناءة في الدوجو علامة على إيه؟","احترام"],["لوحة تقوية القبضة اسمها إيه؟","ماكيوارا"]],"slug":"karate","trigger":"فن الكاراتيه"};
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
else root.AimioKungfu = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو بتتمرن 45 دقيقة في اليوم 4 أيام في الأسبوع، يبقى 45×4=180 دقيقة يعني 3 ساعات أسبوعياً.","concepts":[["شاولين","أسلوب شاولين","أسلوب شاولين مشهور بحركاته القوية والقفزات، وارتبط بمعبد شاولين في الصين من قرون طويلة."],["وينج تشون","الوينج تشون","الوينج تشون أسلوب قريب المدى بيعتمد على خط الوسط والصد والضرب في نفس اللحظة تقريباً."],["تاي تشي","التاي تشي","التاي تشي حركات بطيئة وانسيابية بتحسّن التوازن والتنفس، وأصله فن قتالي داخلي صيني."],["تاولو","التاولو","التاولو هو عرض الأشكال الحركية في الووشو التنافسي، وبيتقيّم على الدقة والصعوبة والأداء."],["سانشو","السانشو","السانشو نزال صيني بيجمع اللكم والركل والرمي، وله قواعد وقفازات وواقيات للسلامة."],["عصا طويلة","العصا الطويلة","العصا الطويلة من أقدم الأسلحة التقليدية، وتدريبها بيطوّر التناسق وقوة الوسط واليدين."],["تشي قونغ","التشي قونغ","التشي قونغ تمارين تنفس وحركة هادية هدفها الوعي بالجسم والاسترخاء وتحسين الوقفة."],["وقفة الحصان","وقفة الحصان","وقفة ما بو أو وقفة الحصان بتقوّي الرجلين وبتعلّم الثبات، وبتتدرّب لفترات قصيرة بالتدريج."]],"emoji":"🐉","intro":"أهلاً بيك في الكونغ فو، اسم جامع للفنون القتالية الصينية بأساليب كتير زي الشاولين والوينج تشون والتاي تشي. هنتعرف على الأشكال والأسلحة التقليدية والتنفس والتوازن.","name":"الكونغ فو","quiz":[["الكونغ فو أصله من بلد إيه؟","الصين"],["المعبد المشهور المرتبط بالأسلوب القوي اسمه إيه؟","شاولين"],["الأسلوب قريب المدى بخط الوسط اسمه إيه؟","وينج تشون"],["الحركات البطيئة الانسيابية اسمها إيه؟","تاي تشي"],["عرض الأشكال في الووشو اسمه إيه؟","تاولو"],["النزال اللي بيجمع لكم وركل ورمي اسمه إيه؟","سانشو"],["تمارين التنفس الهادية اسمها إيه؟","تشي قونغ"],["وقفة تقوية الرجلين اسمها وقفة إيه؟","الحصان"],["السلاح التقليدي الطويل من الخشب هو إيه؟","العصا"],["الكونغ فو اسم جامع لفنون بلد إيه؟","الصين"]],"slug":"kungfu","trigger":"الكونغ فو الصيني"};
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
else root.AimioAikido = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو عملت 6 مجموعات سقوط آمن وكل مجموعة 5 مرات، يبقى 6×5=30 مرة تدريب.","concepts":[["أوكيمي","الأوكيمي","الأوكيمي هو فن السقوط والتدحرج بأمان، وهو أول ما يتعلمه الطالب قبل أي رمية."],["أيكيدوكا","ممارس الأيكيدو","الأيكيدوكا هو ممارس الفن، وبيتعلم يستقبل الهجوم بهدوء ويعيد توجيه طاقة الخصم."],["إيريمي","الدخول إيريمي","إيريمي حركة دخول مباشرة جنب المهاجم، وبتخليك في مكان آمن وقريب للسيطرة."],["تينكان","الدوران تينكان","تينكان دوران على قدم واحدة بيغيّر اتجاه الجسم وبيخلي قوة المهاجم تعدي من جنبك."],["شيهوناجي","رمية الاتجاهات الأربعة","شيهوناجي رمية بتلف فيها ذراع الخصم فوق رأسه ثم ترميه في اتجاه من أربعة اتجاهات."],["كوتي جايشي","قلب المعصم","كوتي جايشي إمساكة بتلف معصم الخصم للخارج، ولازم تتدرّب ببطء شديد لحماية المفصل."],["هاكاما","لبس الهاكاما","الهاكاما بنطلون واسع تقليدي بيلبسه المتقدمون، وحركته بتخفي خطوات القدمين جزئياً."],["أويشيبا","المؤسس أويشيبا","موريهيه أويشيبا أسس الأيكيدو في اليابان في أوائل القرن العشرين وسماه طريق التناغم."]],"emoji":"🌀","intro":"أهلاً بيك في الأيكيدو، فن ياباني أسسه موريهيه أويشيبا وبيعتمد على تحويل قوة المهاجم بدل مواجهتها مباشرة. هنتعلم السقوط الآمن والإمساكات والرميات الدائرية.","name":"الأيكيدو","quiz":[["الأيكيدو أصله من بلد إيه؟","اليابان"],["مؤسس الأيكيدو اسمه إيه؟","أويشيبا"],["فن السقوط الآمن اسمه إيه؟","أوكيمي"],["حركة الدخول المباشر اسمها إيه؟","إيريمي"],["حركة الدوران على قدم واحدة اسمها إيه؟","تينكان"],["إمساكة قلب المعصم اسمها إيه؟","كوتي جايشي"],["البنطلون الواسع التقليدي اسمه إيه؟","هاكاما"],["رمية الاتجاهات الأربعة اسمها إيه؟","شيهوناجي"],["ممارس الأيكيدو بيتسمى إيه؟","أيكيدوكا"],["الأيكيدو بيحوّل قوة مين بدل مواجهتها؟","المهاجم"]],"slug":"aikido","trigger":"فن الأيكيدو"};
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
else root.AimioFencing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: مباراة الإقصاء بتتلعب على 15 لمسة، ولو النتيجة 12-9 يبقى الفرق 12-9=3 لمسات.","concepts":[["سلاح الشيش","الشيش","الشيش سلاح خفيف هدفه الجذع فقط، وله قاعدة أولوية بتحدد مين ياخد اللمسة عند اللمس المتبادل."],["سلاح الإيبيه","الإيبيه","الإيبيه أثقل من الشيش وهدفه الجسم كله، ومفيهوش أولوية فممكن الطرفين يسجلوا معاً."],["سيف عربي","السيف العربي","السيف العربي أو السابر بيضرب بالحد والنصل، وهدفه الجزء العلوي من الجسم فوق الوسط."],["حركة الطعن","الطعن","الطعن اندفاع بالرجل الأمامية مع مد الذراع، وهو أسرع طريقة للوصول لهدف الخصم."],["أولوية الهجوم","قاعدة الأولوية","في الشيش والسابر الهجوم الصحيح المبدوء بمد الذراع بياخد الأولوية لو الطرفين لمسوا."],["قناع واقي","القناع الواقي","القناع المعدني بيحمي الوجه، والبدلة البيضاء مصنوعة من قماش مقاوم لاختراق النصل."],["ملعب بيست","حلبة البيست","البيست حلبة طويلة ضيقة طولها 14 متراً، والخروج من آخرها بيدي الخصم لمسة."],["لمسة مزدوجة","اللمسة المزدوجة","اللمسة المزدوجة في الإيبيه بتحصل لو الطرفين لمسوا في نفس الوقت تقريباً فيتسجل لكل واحد نقطة."]],"emoji":"🤺","intro":"أهلاً بيك في المبارزة، رياضة السيف الأولمبية بثلاثة أسلحة: الشيش والإيبيه والسيف العربي. هنتعلم اللمسات ومناطق الهدف وخطوات التقدم والتراجع والطعن.","name":"المبارزة","quiz":[["أسلحة المبارزة عددها كام؟","3"],["السلاح اللي هدفه الجذع فقط اسمه إيه؟","الشيش"],["السلاح اللي هدفه الجسم كله اسمه إيه؟","الإيبيه"],["السلاح اللي بيضرب بالحد اسمه السيف إيه؟","العربي"],["الاندفاع للأمام بالسيف اسمه إيه؟","الطعن"],["طول حلبة البيست كام متر؟","14"],["قاعدة مين ياخد اللمسة اسمها إيه؟","الأولوية"],["مباراة الإقصاء على كام لمسة؟","15"],["القناع بيحمي إيه؟","الوجه"],["لون بدلة المبارزة التقليدي إيه؟","أبيض"]],"slug":"fencing","trigger":"رياضة المبارزة"};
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
else root.AimioSportshooting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو أصبت 9 من 10 أطباق في جولة، يبقى نسبة إصابتك 9÷10×100=90٪.","concepts":[["أمان الميدان","قواعد الأمان","قاعدة الأمان الأولى إن فوهة السلاح الرياضي تتوجه دايماً لاتجاه آمن، والإصبع بعيد عن الزناد لحد لحظة التصويب."],["بندقية هوائية","البندقية الهوائية","البندقية الهوائية الأولمبية بتضرب على هدف من مسافة 10 أمتار، والنقطة الكاملة في مركز صغير جداً."],["مسدس هوائي","المسدس الهوائي","المسدس الهوائي بيتلعب بيد واحدة من 10 أمتار، وثبات المعصم والتنفس الهادي أساس الدقة."],["أطباق طائرة","الأطباق الطائرة","في رماية الأطباق بينطلق قرص طيني في الهواء واللاعب يصيبه ببندقية خرطوش رياضية."],["وضع الانبطاح","وضع الانبطاح","وضع الانبطاح من أوضاع البندقية الثلاثة مع الوقوف والركوع، وهو الأكثر ثباتاً عادة."],["تنفس الرامي","التحكم في التنفس","الرامي بيضغط الزناد في وقفة التنفس الطبيعية بين الشهيق والزفير عشان الجسم يثبت."],["هدف عشري","التسجيل العشري","في النهائيات بتتحسب الطلقة بأعشار النقطة، فالمركز الكامل 10.9 وده بيفرق بين الأبطال."],["سكيت وتراب","السكيت والتراب","التراب أطباقه بتطير بعيداً عن الرامي، أما السكيت فأطباقه بتعدي من الجوانب في مسارات متقاطعة."]],"emoji":"🎯","intro":"أهلاً بيك في الرماية الرياضية، رياضة دقة وتركيز بأنواع زي البندقية الهوائية والمسدس والرماية على الأطباق الطائرة. هنتعلم الوقفة والتنفس وقواعد الأمان الصارمة في الميادين.","name":"الرماية الرياضية","quiz":[["البندقية الهوائية الأولمبية مسافتها كام متر؟","10"],["المسدس الهوائي بيتلعب بكام يد؟","واحدة"],["القرص الطيني الطائر اسمه إيه؟","طبق"],["أكثر أوضاع البندقية ثباتاً هو إيه؟","الانبطاح"],["أعلى طلقة عشرية قيمتها كام؟","10.9"],["الأطباق اللي بتطير بعيد عن الرامي نوعها إيه؟","تراب"],["الأطباق المتقاطعة من الجوانب نوعها إيه؟","سكيت"],["الإصبع يفضل بعيد عن إيه لحد التصويب؟","الزناد"],["فوهة السلاح لازم تتوجه لاتجاه إيه؟","آمن"],["الرماية الرياضية أساسها الدقة وإيه؟","التركيز"]],"slug":"sportshooting","trigger":"الرماية الرياضية"};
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
else root.AimioSkydiving = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو فتحت المظلة على ارتفاع 1200 متر ومعدل نزولك 5 أمتار في الثانية، يبقى زمن النزول 1200÷5=240 ثانية يعني 4 دقائق.","concepts":[["سقوط حر","السقوط الحر","السقوط الحر هو مرحلة النزول قبل فتح المظلة، وسرعته القصوى حوالي 200 كم في الساعة في وضع البطن."],["مظلة احتياطية","المظلة الاحتياطية","كل قافز معاه مظلة رئيسية واحتياطية، والاحتياطية بتتطوى وتتفحص بواسطة مختص معتمد دورياً."],["ارتفاع الفتح","ارتفاع فتح المظلة","فتح المظلة بيحصل عادة على ارتفاع آمن متفق عليه قبل القفز، والتأخير عنه خطر ممنوع."],["هبوط دقيق","الهبوط الدقيق","في منافسات دقة الهبوط بيحاول اللاعب يلمس مركز هدف صغير على الأرض بقدمه أولاً."],["تانديم","القفز الترادفي","التانديم قفز للمبتدئين مربوطين بمدرب خبير بيتحكم في المظلة من القفز لحد الهبوط."],["تشكيلات جوية","التشكيلات الجوية","التشكيلات الجوية فرق بتمسك أيدي بعض في السقوط الحر وبتعمل أشكالاً محددة قبل الفتح."],["ألتي ميتر","مقياس الارتفاع","الألتي ميتر جهاز على المعصم أو الصدر بيوري القافز ارتفاعه عشان يعرف لحظة الفتح."],["رياح الهبوط","اتجاه الرياح","الهبوط بيكون عكس اتجاه الرياح عشان سرعة المظلة على الأرض تقل ويبقى النزول أأمن."]],"emoji":"🪂","intro":"أهلاً بيك في القفز بالمظلات، رياضة جوية بيقفز فيها اللاعب من طيارة ويفتح مظلته على ارتفاع محدد ويهبط بدقة على هدف. هنتعلم السقوط الحر والتحكم بالمظلة وقواعد الأمان.","name":"القفز بالمظلات","quiz":[["مرحلة النزول قبل فتح المظلة اسمها إيه؟","السقوط الحر"],["سرعة السقوط الحر القصوى حوالي كام كم في الساعة؟","200"],["المظلة التانية للطوارئ اسمها إيه؟","الاحتياطية"],["القفز مع مدرب مربوط بيه اسمه إيه؟","تانديم"],["جهاز قياس الارتفاع اسمه إيه؟","ألتي ميتر"],["الهبوط بيكون عكس اتجاه إيه؟","الرياح"],["منافسة لمس مركز الهدف اسمها دقة إيه؟","الهبوط"],["الفرق اللي بتعمل أشكال في الجو اسمها إيه؟","تشكيلات"],["المظلة الاحتياطية بيطويها مين؟","مختص"],["القفز بيحصل من إيه؟","طيارة"]],"slug":"skydiving","trigger":"القفز بالمظلات"};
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
else root.AimioSurfing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو ركبت 8 موجات في ساعة وكل موجة 20 ثانية، يبقى وقت ركوبك الفعلي 8×20=160 ثانية.","concepts":[["لوح طويل","اللوح الطويل","اللوح الطويل أسهل للمبتدئين لأنه أكثر ثباتاً وبيساعد على التقاط الموجات الصغيرة بدري."],["بوب أب","الوقوف بوب أب","البوب أب هو القفز من وضع النوم على اللوح لوضع الوقوف بحركة واحدة سريعة ومتوازنة."],["أولوية الموجة","أولوية الموجة","أولوية الموجة للي أقرب لقمة التكسر، وممنوع تقطع الطريق على راكب بدأ الموجة قبلك."],["زعانف اللوح","زعانف اللوح","الزعانف تحت اللوح بتدي ثباتاً واتجاهاً، وعددها وشكلها بيأثروا على المناورة في الموجة."],["شمع اللوح","شمع اللوح","شمع خاص بيتحط على سطح اللوح عشان رجلين اللاعب متزحلقش أثناء الوقوف والمناورة."],["حبل الأمان","حبل الربط","حبل الربط بيوصل كاحل اللاعب باللوح عشان اللوح ميبعدش عنه بعد السقوط في الماء."],["تيارات ساحبة","التيار الساحب","التيار الساحب قناة ماء راجعة للبحر، والخروج منه بيكون بالسباحة موازياً للشاطئ مش عكسه."],["أنبوب الموجة","أنبوب الموجة","الأنبوب أو الباريل هو الفراغ داخل الموجة المتكسرة، والدخول فيه والخروج منه من أصعب الحركات."]],"emoji":"🏄","intro":"أهلاً بيك في ركوب الأمواج، رياضة بحرية بيقف فيها اللاعب على لوح وينزلق على وجه موجة متكسرة ناحية الشاطئ. هنتعلم قراءة الموجة والوقوف والتوازن وأدب الأولوية في الماء.","name":"ركوب الأمواج","quiz":[["اللوح الأسهل للمبتدئين هو اللوح إيه؟","الطويل"],["القفز للوقوف على اللوح اسمه إيه؟","بوب أب"],["الشمع بيتحط على اللوح عشان يمنع إيه؟","التزحلق"],["حبل الربط بيوصل اللوح بإيه؟","الكاحل"],["الفراغ داخل الموجة اسمه إيه؟","الأنبوب"],["الخروج من التيار الساحب بالسباحة إزاي؟","موازي"],["أولوية الموجة للي أقرب لإيه؟","القمة"],["الزعانف مكانها فين في اللوح؟","تحت"],["راكب الموجة بيقف على إيه؟","لوح"],["قطع الطريق على راكب قبلك يعتبر إيه؟","ممنوع"]],"slug":"surfing","trigger":"ركوب الأمواج البحرية"};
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
else root.AimioWaterskiing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو القارب ماشي 54 كم في الساعة لمدة 10 ثواني، يبقى المسافة 54×1000÷3600×10=150 متراً.","concepts":[["إقلاع مائي","الإقلاع من الماء","الإقلاع بيبدأ واللاعب في الماء ركبه مثنية وذراعيه ممدودتين، وبيسيب القارب يرفعه من غير ما يشد الحبل."],["سلالوم مائي","السلالوم","السلالوم مرور متعرج حوالين عوامات على زلاجة واحدة، وكل ما الحبل يقصر الصعوبة تزيد."],["قفز منحدر مائي","القفز على المنحدر","القفز المائي بيعدي فيه اللاعب على منحدر عائم ويطير في الهواء، والمسافة هي اللي بتتحسب."],["حركات استعراضية","التريك","التريك حركات دوران وقفزات على زلاجة قصيرة عريضة، وكل حركة لها قيمة نقاط محددة."],["سترة نجاة","سترة النجاة","سترة النجاة المعتمدة إلزامية في المنافسات والتدريب، وبتحمي اللاعب عند السقوط بسرعة عالية."],["مقبض الحبل","مقبض الحبل","مقبض الحبل بيتسمك بإيدين والذراعين مفرودين، والشد بالذراعين بيوقع اللاعب لقدام."],["حافة الزلاجة","حافة الزلاجة","ميل الزلاجة على حافتها هو اللي بيخلي اللاعب يلف ويقطع الماء بدل ما ينزلق جانبياً."],["سرعة القارب","سرعة القارب","سرعة القارب بتتظبط حسب مستوى اللاعب ونوع المسابقة، والزيادة المفاجئة خطر على المبتدئ."]],"emoji":"🎿","intro":"أهلاً بيك في التزلج على الماء، رياضة بيشد فيها قارب اللاعب بحبل وهو واقف على زلاجات فوق سطح الماء. هنتعلم الإقلاع من الماء والسلالوم والقفز والحركات الاستعراضية.","name":"التزلج على الماء","quiz":[["اللي بيشد اللاعب على الماء هو إيه؟","القارب"],["المرور المتعرج حوالين العوامات اسمه إيه؟","سلالوم"],["السلالوم بيتلعب على كام زلاجة؟","واحدة"],["القفز بيكون على منحدر إيه؟","عائم"],["الحركات الاستعراضية اسمها إيه؟","تريك"],["سترة النجاة في التدريب تعتبر إيه؟","إلزامية"],["ركب اللاعب عند الإقلاع بتكون إيه؟","مثنية"],["ميل الزلاجة على حافتها بيساعد على إيه؟","اللف"],["شد الحبل بالذراعين بيوقع اللاعب فين؟","قدام"],["سرعة القارب بتتظبط حسب مستوى مين؟","اللاعب"]],"slug":"waterskiing","trigger":"التزلج على الماء"};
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
else root.AimioBeachvolleyball = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: الشوط بيخلص عند 21 نقطة بفرق نقطتين، فلو النتيجة 20-20 لازم فريق يوصل 22-20 عشان يكسب.","concepts":[["فريق ثنائي","لاعبان فقط","كل فريق لاعبان اتنين بس، فكل لاعب لازم يجيد الإرسال والاستقبال والإعداد والهجوم والصد."],["ملعب رملي","الملعب الرملي","الملعب 16×8 أمتار على رمل، والحركة على الرمل أصعب فالقفز أقل ارتفاعاً من الصالات."],["ثلاث لمسات","ثلاث لمسات","الفريق له ثلاث لمسات كحد أقصى قبل عبور الكرة، واللمسة الأولى غالباً استقبال للإرسال."],["صد الشبكة","الصد","الصد عند الشبكة بيتحسب لمسة من الثلاث، ولاعب الصد بيختار يقفل خط أو قطر حسب إشارة زميله."],["إرسال شاطئي","الإرسال","الإرسال القوي مع الرياح عامل مهم على الشاطئ، وكتير من اللاعبين بيستخدموا إرسالاً عائماً يصعب استقباله."],["تبديل الجوانب","تبديل الجوانب","الفرق بتبدل الجوانب كل 7 نقاط في الشوط عشان الشمس والرياح متظلمش فريقاً واحداً."],["شوط حاسم","الشوط الحاسم","المباراة من شوطين عند 21 نقطة، ولو تعادلوا يتلعب شوط حاسم قصير عند 15 نقطة."],["إشارة الأصابع","إشارات الصد","لاعب الصد بيحط إيديه ورا ضهره وبيشير بأصابعه لزميله على اتجاه الصد والدفاع المخطط."]],"emoji":"🏐","intro":"أهلاً بيك في الكرة الطائرة الشاطئية، لعبة فريقين كل فريق لاعبين اتنين على رمل وشَبكة، واللمسات ثلاث قبل ما الكرة تعدي. هنتعلم الإرسال والصد والاستقبال على الرمل.","name":"الكرة الطائرة الشاطئية","quiz":[["كل فريق فيه كام لاعب؟","2"],["الملعب طوله كام متر؟","16"],["الفريق له كام لمسة كحد أقصى؟","3"],["الشوط العادي بيخلص عند كام نقطة؟","21"],["الشوط الحاسم بيخلص عند كام نقطة؟","15"],["الفرق بتبدل الجوانب كل كام نقطة؟","7"],["الصد بيتحسب من اللمسات؟","أيوه"],["الإرسال العائم بيصعب إيه؟","الاستقبال"],["سطح الملعب مصنوع من إيه؟","رمل"],["إشارات الصد بتتعمل بإيه ورا الضهر؟","الأصابع"]],"slug":"beachvolleyball","trigger":"طائرة شاطئية"};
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
else root.AimioMotorracing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"calcExample":"مثال حسابي: لو لفة الحلبة 5 كم والسباق 60 لفة، يبقى طول السباق 5×60=300 كم.","concepts":[["خط السباق","خط السباق","خط السباق هو المسار الأسرع حوالين الحلبة، بيدخل المنعطف واسعاً ويخرج واسعاً لتقليل حدة اللفة."],["وقفة صيانة","وقفة الصيانة","وقفة الصيانة تغيير إطارات سريع في ثوانٍ قليلة، وتوقيتها ممكن يكسب أو يخسر مراكز كاملة."],["إطارات لينة","الإطارات اللينة","الإطارات اللينة بتمسك الأرض أكتر وبتدي سرعة، لكنها بتتآكل أسرع من الإطارات الصلبة."],["علم أصفر","العلم الأصفر","العلم الأصفر معناه خطر على الحلبة والتجاوز ممنوع، والسائق لازم يهدي فوراً في المنطقة دي."],["علم مربعات","العلم المربعات","العلم الأبيض والأسود المربعات بيعلن نهاية السباق لما أول عربية تعدي خط النهاية."],["انسيابية هوائية","الديناميكا الهوائية","الأجنحة بتضغط العربية لتحت عشان تثبت في المنعطفات، وده اسمه القوة السفلية أو الداون فورس."],["تجاوز منافس","التجاوز","التجاوز الناجح بيحتاج فرملة متأخرة محسوبة ومساحة كافية، والاحتكاك المتعمد بيعرض السائق لعقوبة."],["تصفيات التأهل","التصفيات","التصفيات بتحدد ترتيب الانطلاق حسب أسرع لفة، وصاحب المركز الأول بينطلق من المقدمة."]],"emoji":"🏎️","intro":"أهلاً بيك في سباق السيارات، رياضة سرعة وتكتيك على حلبات مغلقة بعربيات مصممة للمنافسة وفريق صيانة سريع. هنتعلم خط السباق والإطارات ووقفة الصيانة والأعلام.","name":"سباق السيارات","quiz":[["المسار الأسرع حوالين الحلبة اسمه إيه؟","خط السباق"],["تغيير الإطارات السريع اسمه وقفة إيه؟","الصيانة"],["الإطارات الأسرع والأسرع تآكلاً هي إيه؟","اللينة"],["العلم الأصفر معناه إيه؟","خطر"],["علم نهاية السباق شكله إيه؟","مربعات"],["القوة اللي بتضغط العربية لتحت اسمها إيه؟","الداون فورس"],["ترتيب الانطلاق بيتحدد من إيه؟","التصفيات"],["صاحب أسرع لفة بينطلق منين؟","المقدمة"],["التجاوز وقت العلم الأصفر يعتبر إيه؟","ممنوع"],["الأجنحة وظيفتها تثبيت العربية في إيه؟","المنعطفات"]],"slug":"motorracing","trigger":"سباقات السيارات"};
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
else root.AimioRallyracing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"rallyracing","name":"رالي السيارات","trigger":"رالي السيارات","emoji":"🚗","intro":"أهلاً بيك في رالي السيارات، سباقات على مراحل خاصة في طرق ترابية وثلجية وأسفلتية مع ملاح بيقرأ الطريق للسائق. هنتعلم ملاحظات الطريق والتوقيت التراكمي وإعدادات العربية لكل سطح.","calcExample":"مثال حسابي: لو مرحلة طولها 20 كم ومتوسط سرعتك 80 كم في الساعة، يبقى زمنها 20÷80=0.25 ساعة يعني 15 دقيقة.","concepts":[["ملاح الرالي","الملاح","الملاح قاعد جنب السائق وبيقرأ ملاحظات الطريق بصوت عالٍ قبل كل منعطف بثوانٍ قليلة."],["ملاحظات الطريق","ملاحظات الطريق","ملاحظات الطريق وصف مرقم لحدة المنعطفات والمطبات، وبتتكتب في جولة استطلاع قبل السباق."],["مرحلة خاصة","المرحلة الخاصة","المرحلة الخاصة جزء مقفول من الطريق بيتلعب ضد الساعة، ومجموع أزمنة المراحل بيحدد الترتيب."],["زمن تراكمي","الزمن التراكمي","الفائز أقل زمن تراكمي في كل المراحل، مش أول واحد يوصل لأن الانطلاقات متباعدة بفاصل زمني."],["سطح ترابي","الطرق الترابية","على التراب العربية بتنزلق أكتر، فالسائق بيستخدم الانزلاق المتحكم فيه عشان يلف بسرعة."],["إطارات ثلجية","إطارات الثلج","إطارات الثلج أضيق وبها مسامير معدنية صغيرة بتعض في الجليد عشان تزود التماسك."],["قفزة رالي","القفزات","بعض المراحل فيها مطبات بتطير العربية لحظات، والهبوط المستقيم بيحمي التعليق والإطارات."],["منطقة صيانة","منطقة الصيانة","بين المراحل فيه منطقة صيانة بوقت محدود، والفريق بيصلح ويبدل الإطارات حسب السطح الجاي."]],"quiz":[["اللي بيقرأ الطريق للسائق اسمه إيه؟","الملاح"],["وصف المنعطفات المرقم اسمه ملاحظات إيه؟","الطريق"],["الجزء المقفول ضد الساعة اسمه مرحلة إيه؟","خاصة"],["الفائز صاحب أقل زمن إيه؟","تراكمي"],["إطارات الثلج فيها مسامير من إيه؟","معدن"],["على التراب السائق بيستخدم الانزلاق إيه؟","المتحكم"],["جولة كتابة الملاحظات قبل السباق اسمها إيه؟","استطلاع"],["إصلاح العربية بيحصل في منطقة إيه؟","الصيانة"],["الانطلاقات في الرالي بتكون إيه؟","متباعدة"],["الهبوط بعد القفزة لازم يكون إيه؟","مستقيم"]]};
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
else root.AimioKarting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"karting","name":"الكارتينج","trigger":"سباق الكارتينج","emoji":"🏁","intro":"أهلاً بيك في الكارتينج، عربيات صغيرة مفتوحة قريبة من الأرض على حلبات قصيرة، وهي بوابة أبطال كتير لسباقات أكبر. هنتعلم خط اللفة والفرملة والانزلاق البسيط وقواعد الأمان.","calcExample":"مثال حسابي: لو لفتك 40 ثانية وعملت 15 لفة بنفس الزمن، يبقى مجموعك 40×15=600 ثانية يعني 10 دقائق.","concepts":[["عربية كارت","عربية الكارت","عربية الكارت خفيفة ومن غير تعليق تقريباً، فإحساس السائق بالطريق مباشر وحاد جداً."],["قمة المنعطف","قمة المنعطف","قمة المنعطف أو الأبيكس هي أقرب نقطة لداخل اللفة، ولمسها صح بيختصر زمن اللفة."],["فرملة كارت","الفرملة","الفرملة في الكارت على العجلات الخلفية غالباً، فالفرملة القوية أثناء اللف بتلف العربية حوالين نفسها."],["خوذة كارت","الخوذة","الخوذة الكاملة وبدلة السباق والقفازات أساسية حتى في حلبات التأجير الترفيهية للأمان."],["تجاوز نظيف","التجاوز النظيف","التجاوز النظيف من غير لمس، وترك مساحة للمنافس في المنعطف قاعدة احترام وأمان."],["ضغط إطارات","ضغط الإطارات","ضغط الإطارات بيأثر على التماسك، والضغط الصح بيتغير مع حرارة الحلبة وطول السباق."],["انطلاق متدحرج","الانطلاق المتدحرج","الانطلاق المتدحرج بيبدأ والعربيات ماشية في صفوف، والعلم الأخضر هو إشارة بدء السباق."],["حلبة داخلية","الحلبات الداخلية","الحلبات الداخلية قصيرة وضيقة ومنعطفاتها كتير، فالتركيز على الخط النظيف أهم من السرعة القصوى."]],"quiz":[["عربية الكارت قريبة من إيه؟","الأرض"],["أقرب نقطة لداخل اللفة اسمها إيه؟","الأبيكس"],["فرامل الكارت غالباً على العجلات إيه؟","الخلفية"],["إشارة بدء السباق علم لونه إيه؟","أخضر"],["الخوذة المطلوبة نوعها إيه؟","كاملة"],["التجاوز الصح من غير إيه؟","لمس"],["ضغط الإطارات بيأثر على إيه؟","التماسك"],["الانطلاق والعربيات ماشية اسمه إيه؟","متدحرج"],["الحلبات الداخلية منعطفاتها إيه؟","كتير"],["الكارت بوابة لسباقات إيه؟","أكبر"]]};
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
else root.AimioMuaythai = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"muaythai","name":"الملاكمة التايلاندية","trigger":"الملاكمة التايلاندية","emoji":"🥊","intro":"أهلاً بيك في الملاكمة التايلاندية أو المواي تاي، فن الأطراف الثمانية: قبضتين وكوعين وركبتين وساقين. هنتعلم الركلة الدائرية والكلينش وطقوس الواي كرو وصد الركلات بالساق.","calcExample":"مثال حسابي: النزال الاحترافي 5 جولات كل جولة 3 دقائق، يبقى زمن اللعب 5×3=15 دقيقة غير الراحات.","concepts":[["أطراف ثمانية","الأطراف الثمانية","المواي تاي بيسمح باللكم والكوع والركبة والركل، عشان كده بيتسمى فن الأطراف الثمانية."],["ركلة مواي دائرية","الركلة الدائرية","الركلة الدائرية بتضرب بالساق نفسها مش بالقدم، وبتستهدف فخذ الخصم أو جسمه بقوة دوران الورك."],["كلينش تايلاندي","الكلينش","الكلينش إمساك رقبة الخصم من قريب لضرب الركب، والسيطرة على التوازن فيه حاسمة."],["واي كرو","طقس الواي كرو","الواي كرو رقصة طقسية قبل النزال بيحيي فيها اللاعب مدربه ومعسكره ويظهر احترامه."],["صد بالساق","صد الركلة بالساق","صد الركلة بيكون برفع الساق ومقابلة ركلة الخصم بعظمة الساق، وهو مؤلم لكنه فعال دفاعياً."],["مونجكون","عصابة المونجكون","المونجكون عصابة رأس تقليدية بيلبسها اللاعب في الطقس وبيشيلها المدرب قبل بدء النزال."],["لكمة مستقيمة","اللكمة المستقيمة","اللكمة المستقيمة الأمامية بتقيس المسافة وبتجهز للركلة أو الكوع اللي بعدها."],["معسكر تدريب","معسكرات تايلاند","معسكرات المواي تاي في تايلاند مشهورة بتدريب يومي مكثف وجري صباحي وضرب وسادات."]],"quiz":[["المواي تاي فن الأطراف كام؟","8"],["الركلة الدائرية بتضرب بإيه؟","الساق"],["إمساك الرقبة لضرب الركب اسمه إيه؟","كلينش"],["الطقس قبل النزال اسمه إيه؟","واي كرو"],["عصابة الرأس التقليدية اسمها إيه؟","مونجكون"],["صد الركلة بيكون برفع إيه؟","الساق"],["النزال الاحترافي كام جولة؟","5"],["المواي تاي أصله من بلد إيه؟","تايلاند"],["قوة الركلة الدائرية من دوران إيه؟","الورك"],["اللكمة الأمامية بتقيس إيه؟","المسافة"]]};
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
else root.AimioSnowboarding = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"snowboarding","name":"التزلج اللوحي الثلجي","trigger":"سنوبورد الثلج","emoji":"🏂","intro":"أهلاً بيك في السنوبورد، انزلاق على الثلج بلوح واحد والقدمين مربوطتين عليه جنب بعض. هنتعلم الحواف واللفات والقفزات في حديقة الثلج وربطات الأمان.","calcExample":"مثال حسابي: لو نزلت منحدر طوله 900 متر في 3 دقائق، يبقى متوسط سرعتك 900÷180=5 أمتار في الثانية.","concepts":[["حافة كعب","حافة الكعب","حافة الكعب هي الحافة الخلفية للوح، والضغط عليها بيوقف الانزلاق ويلف اللاعب لجهة الكعبين."],["حافة أصابع","حافة الأصابع","حافة الأصابع هي الحافة الأمامية، والتوازن عليها بيحتاج ثني الركب والميل ناحية المنحدر."],["ربطات اللوح","الربطات","الربطات بتثبت الحذاء على اللوح بزوايا محسوبة، وزاوية القدمين بتأثر على الراحة والتحكم."],["حديقة ثلج","حديقة الثلج","حديقة الثلج منطقة قفزات وقضبان معدنية للحركات، وكل عنصر له مستوى صعوبة معلن."],["نصف أنبوب","النصف أنبوب","النصف أنبوب منحدر على شكل حرف U بيطلع اللاعب على جدرانه ويعمل حركات هوائية."],["وقفة منتظمة","الوقفة المنتظمة","الوقفة المنتظمة القدم الشمال قدام، أما الجوفي فالقدم اليمين قدام حسب راحة اللاعب."],["خوذة ثلج","الخوذة والنظارة","الخوذة ونظارة الثلج أساسيتان، والنظارة بتحمي العين من الوهج والرياح والثلج المتطاير."],["بودرة ثلجية","الثلج البودرة","الثلج البودرة الخفيف ممتع للوح العريض، لكنه بيخفي الصخور فالحذر واجب خارج المسارات."]],"quiz":[["السنوبورد بيتلعب على كام لوح؟","واحد"],["الحافة الخلفية للوح اسمها حافة إيه؟","الكعب"],["الحافة الأمامية اسمها حافة إيه؟","الأصابع"],["المنحدر على شكل حرف U اسمه إيه؟","النصف أنبوب"],["الوقفة اللي اليمين فيها قدام اسمها إيه؟","جوفي"],["منطقة القفزات والقضبان اسمها حديقة إيه؟","الثلج"],["النظارة بتحمي العين من إيه؟","الوهج"],["الربطات بتثبت إيه على اللوح؟","الحذاء"],["الثلج الخفيف اسمه إيه؟","بودرة"],["الوقفة اللي الشمال فيها قدام اسمها إيه؟","منتظمة"]]};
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
else root.AimioAlpineskiing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"alpineskiing","name":"تزلج المنحدرات","trigger":"تزلج المنحدرات","emoji":"⛷️","intro":"أهلاً بيك في تزلج المنحدرات، نزول سريع على الثلج بزلاجتين وعصايتين بين بوابات في سباقات زي السلالوم والانحدار. هنتعلم اللفة المنحوتة والوقفة والفرملة على شكل بيتزا للمبتدئين.","calcExample":"مثال حسابي: لو سباق الانحدار طوله 3000 متر وخلصته في 120 ثانية، يبقى متوسط سرعتك 3000÷120=25 متراً في الثانية يعني 90 كم في الساعة.","concepts":[["سلالوم ثلجي","السلالوم","السلالوم لفات قصيرة سريعة بين بوابات متقاربة، وبيختبر الرشاقة أكتر من السرعة القصوى."],["سباق الانحدار","الانحدار","الانحدار أسرع سباقات التزلج وبواباته متباعدة، وسرعاته بتعدي 120 كم في الساعة أحياناً."],["لفة منحوتة","اللفة المنحوتة","اللفة المنحوتة بتميل فيها الزلاجة على حافتها وترسم قوساً نظيفاً من غير انزلاق جانبي."],["وضع بيتزا","وضع البيتزا","وضع البيتزا للمبتدئين مقدمة الزلاجتين قريبة والمؤخرة بعيدة، وبيبطئ النزول بأمان."],["عصي تزلج","عصي التزلج","العصي بتساعد على التوازن وتوقيت اللفة، وغرزها الخفيف بيعلن بداية اللفة الجديدة."],["حذاء صلب","الحذاء الصلب","حذاء التزلج صلب وبيثبت الكاحل، وربطته بالزلاجة بتتفك تلقائياً عند السقوط القوي للحماية."],["ثلج مضغوط","المسارات المجهزة","المسارات المجهزة ثلجها مضغوط وممهد بآلات خاصة، ودرجات صعوبتها ملونة من الأخضر للأسود."],["تزلج عملاق","السلالوم العملاق","السلالوم العملاق بواباته أبعد من السلالوم العادي، فلفاته أوسع وسرعته أعلى منه."]],"quiz":[["اللفات القصيرة بين بوابات متقاربة اسمها إيه؟","سلالوم"],["أسرع سباق تزلج اسمه إيه؟","الانحدار"],["وضع تبطيء المبتدئين اسمه إيه؟","بيتزا"],["اللفة على الحافة من غير انزلاق اسمها إيه؟","منحوتة"],["ربطة الحذاء بتتفك عند إيه؟","السقوط"],["أصعب درجة مسار لونها إيه؟","أسود"],["العصي بتساعد على التوازن وإيه؟","التوقيت"],["السلالوم العملاق بواباته إيه من العادي؟","أبعد"],["سرعة الانحدار بتعدي كام كم في الساعة؟","120"],["حذاء التزلج بيوصف بإنه إيه؟","صلب"]]};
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
else root.AimioFigureskating = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"figureskating","name":"التزلج الفني","trigger":"التزلج الفني","emoji":"⛸️","intro":"أهلاً بيك في التزلج الفني على الجليد، مزيج رياضة وفن فيه قفزات ودورانات وحركات أقدام على أنغام الموسيقى. هنتعلم الأكسل واللوتز والدورانات وأنواع المنافسات الفردية والزوجية.","calcExample":"مثال حسابي: لو قفزة قيمتها الأساسية 8 نقاط وخدت إضافة تنفيذ 2، يبقى مجموعها 8+2=10 نقاط.","concepts":[["قفزة أكسل","الأكسل","الأكسل القفزة الوحيدة اللي بتقلع للأمام، ففيها نصف لفة زيادة عن عدد لفاتها الاسمي."],["قفزة لوتز","اللوتز","اللوتز قفزة بتقلع من الحافة الخارجية الخلفية بمساعدة سن الزلاجة، وهي من أصعب القفزات."],["دوران قائم","الدوران القائم","الدوران القائم لف سريع على قدم واحدة في وضع واقف، وسرعته بتزيد بضم الذراعين للجسم."],["حركات أقدام","سلسلة الخطوات","سلسلة الخطوات حركات أقدام معقدة على إيقاع الموسيقى، وبتتقيّم على الحواف والتنوع."],["برنامج قصير","البرنامج القصير","البرنامج القصير عرض محدد العناصر في زمن قصير، وبيسبق التزلج الحر الأطول في المنافسة."],["تزلج زوجي","التزلج الزوجي","التزلج الزوجي فيه رفعات ورميات قفز مشتركة، والتزامن بين الشريكين أساس الدرجات."],["رقص جليدي","الرقص على الجليد","الرقص على الجليد بيركز على الخطوات والإيقاع والرفعات المنخفضة، من غير قفزات مرمية."],["حواف زلاجة","حواف النصل","نصل الزلاجة له حافتان داخلية وخارجية وبينهما أخدود، والتحكم في الحافة أساس كل حركة."]],"quiz":[["القفزة اللي بتقلع للأمام اسمها إيه؟","أكسل"],["القفزة من الحافة الخارجية الخلفية اسمها إيه؟","لوتز"],["اللف السريع على قدم واحدة اسمه إيه؟","دوران"],["العرض القصير محدد العناصر اسمه البرنامج إيه؟","القصير"],["التزلج الزوجي فيه رفعات وإيه؟","رميات"],["الرقص على الجليد بيركز على الخطوات وإيه؟","الإيقاع"],["نصل الزلاجة له كام حافة؟","2"],["ضم الذراعين بيزود سرعة إيه؟","الدوران"],["سلسلة الخطوات بتتعمل على إيقاع إيه؟","الموسيقى"],["الأكسل فيه نصف لفة إيه؟","زيادة"]]};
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
else root.AimioCurling = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"curling","name":"الكيرلنج","trigger":"لعبة الكيرلنج","emoji":"🥌","intro":"أهلاً بيك في الكيرلنج، لعبة جليدية بيزحلق فيها الفريق حجارة جرانيت مصقولة ناحية هدف دائري، وزملاؤه بيكنسوا الجليد قدامها. هنتعلم الكنس والبيت والمطرقة وتكتيك الحواجز.","calcExample":"مثال حسابي: لو فريقك كسب 2 في شوط و1 في اللي بعده وخسر 3، يبقى صافي نقاطك 2+1-3=0.","concepts":[["حجر جرانيت","حجر الجرانيت","حجر الكيرلنج من جرانيت مصقول وزنه حوالي 20 كجم، ومقبضه بيدي دوراناً خفيفاً للحجر."],["هدف البيت","البيت","البيت دوائر متحدة المركز على الجليد، وأقرب حجر لمركزه هو اللي بيحسب النقاط للفريق."],["كنس الجليد","الكنس","الكنس قدام الحجر بيذيب طبقة رقيقة من الجليد فالحجر يمشي أبعد وينحني أقل."],["مطرقة أخيرة","المطرقة","المطرقة هي آخر حجر في الشوط، وامتلكها ميزة تكتيكية كبيرة لأنها آخر فرصة للتسجيل."],["حجر حاجز","الحاجز","الحاجز حجر بيتحط قدام البيت لحماية حجر مسجل أو لسد طريق الخصم عن المركز."],["شوط كيرلنج","الشوط","المباراة 10 أشواط غالباً، وكل فريق بيرمي 8 حجارة في الشوط بالتبادل مع الخصم."],["قائد الفريق","القائد سكيب","السكيب قائد الفريق وبيقف عند الهدف ويوجه الرامي لمكان الحجر وسرعته المطلوبة."],["انحناء الحجر","انحناء المسار","دوران الحجر بيخلي مساره ينحني تدريجياً، ومن هنا جه اسم اللعبة من كلمة الانحناء."]],"quiz":[["حجر الكيرلنج مصنوع من إيه؟","جرانيت"],["وزن الحجر حوالي كام كجم؟","20"],["الدوائر الهدف اسمها إيه؟","البيت"],["الكنس بيخلي الحجر يمشي إيه؟","أبعد"],["آخر حجر في الشوط اسمه إيه؟","المطرقة"],["المباراة غالباً كام شوط؟","10"],["كل فريق بيرمي كام حجر في الشوط؟","8"],["قائد الفريق اسمه إيه؟","سكيب"],["الحجر اللي بيحمي المسجل اسمه إيه؟","حاجز"],["دوران الحجر بيخلي مساره إيه؟","ينحني"]]};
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
else root.AimioMobagames = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mobagames","name":"ألعاب الموبا","trigger":"ألعاب الموبا","emoji":"🎮","intro":"أهلاً بيك في ألعاب الموبا، معارك فرق إلكترونية خمسة ضد خمسة على خريطة بثلاثة مسارات وقاعدة لازم تتدمر. هنتعلم الأدوار والذهب والرؤية والقتال الجماعي من غير ما نذكر نتائج حية.","calcExample":"مثال حسابي: لو جمعت 1500 ذهب واشتريت عنصراً بـ1100، يبقى معاك 1500-1100=400 ذهب.","concepts":[["مسارات الخريطة","المسارات الثلاثة","الخريطة فيها مسار علوي وأوسط وسفلي، وكل مسار فيه أبراج دفاعية لازم تتكسر بالترتيب."],["دور الدعم","دور الدعم","الدعم بيحمي حامل الضرر وبيحط أدوات رؤية، ونجاحه بيبان في حماية الفريق مش قتلاته."],["غابة الخريطة","الغابة","الغابة منطقة بين المسارات فيها وحوش محايدة، ولاعب الغابة بيتنقل منها للمفاجأة على المسارات."],["أدوات الرؤية","الرؤية","أدوات الرؤية بتكشف مناطق من الخريطة لفترة، وغياب الرؤية بيخلي الفريق عرضة للكمائن."],["قتال جماعي","القتال الجماعي","القتال الجماعي اشتباك الفريقين كاملين، والتمركز وحماية الأقوى هجومياً بيحسموه غالباً."],["ذهب العناصر","الذهب والعناصر","الذهب بييجي من قتل الجنود والوحوش والأهداف، وبيتصرف على عناصر بتقوي الشخصية تدريجياً."],["هدف كبير","الأهداف الكبيرة","الأهداف الكبيرة وحوش قوية بتدي الفريق مزايا جماعية، وتوقيت أخذها قرار تكتيكي مهم."],["قاعدة الخصم","تدمير القاعدة","الفوز بيتحقق بتدمير قاعدة الخصم في قلب معسكره، مش بعدد القتلات وحده أبداً."]],"quiz":[["الموبا فرقها كام ضد كام غالباً؟","5"],["الخريطة فيها كام مسار؟","3"],["اللي بيحمي حامل الضرر دوره إيه؟","الدعم"],["المنطقة بين المسارات اسمها إيه؟","الغابة"],["أدوات كشف الخريطة اسمها أدوات إيه؟","الرؤية"],["الفوز بيتحقق بتدمير إيه؟","القاعدة"],["الذهب بيتصرف على إيه؟","عناصر"],["اشتباك الفريقين كاملين اسمه قتال إيه؟","جماعي"],["الأبراج في المسارات وظيفتها إيه؟","دفاعية"],["الوحوش القوية ذات المزايا اسمها أهداف إيه؟","كبيرة"]]};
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
else root.AimioBiathlon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"biathlon","name":"البياثلون","trigger":"البياثلون الشتوي","emoji":"🎯","intro":"أهلاً بيك في البياثلون، رياضة شتوية بتجمع التزلج الريفي السريع مع رماية دقيقة بالبندقية على أهداف صغيرة. هنتعلم أوضاع الرماية وحلقة العقوبة وتهدئة النبض قبل التصويب.","calcExample":"مثال حسابي: لو أخطأت هدفين وكل خطأ حلقة عقوبة 150 متراً، يبقى هتتزلج زيادة 2×150=300 متر.","concepts":[["تزلج ريفي","التزلج الريفي","التزلج الريفي في البياثلون بأسلوب حر سريع على مسارات متموجة، والبندقية على ضهر اللاعب."],["رماية منبطحة","الرماية منبطحاً","الرماية منبطحاً على هدف قطره 45 مم من 50 متراً، وهي أدق من الرماية واقفاً عادة."],["رماية واقفة","الرماية واقفاً","الرماية واقفاً هدفها أكبر 115 مم لأن ثبات الجسم أقل، وتهدئة التنفس فيها أصعب."],["حلقة عقوبة","حلقة العقوبة","كل هدف يفوت اللاعب يلف حلقة عقوبة 150 متراً في سباقات كتير، وده بيكلفه وقتاً ثميناً."],["نبض هادئ","تهدئة النبض","اللاعب بيهدي سرعته قبل ميدان الرماية عشان نبضه ينزل ويقدر يثبت البندقية على الهدف."],["خمسة أهداف","خمسة أهداف","في كل وقفة رماية خمسة أهداف وخمس طلقات، وأي خطأ بيتحول لعقوبة حسب نوع السباق."],["سباق سرعة","سباق السرعة","سباق السرعة قصير نسبياً وفيه وقفتا رماية، أما الفردي الطويل ففيه أربع وقفات وعقوبة زمنية."],["عصي وبندقية","حمل البندقية","البندقية بتتحمل على الضهر أثناء التزلج، وبتتعبأ وتتفرغ فقط داخل ميدان الرماية للأمان."]],"quiz":[["البياثلون بيجمع التزلج مع إيه؟","الرماية"],["مسافة الرماية كام متر؟","50"],["هدف الرماية منبطحاً قطره كام مم؟","45"],["هدف الرماية واقفاً قطره كام مم؟","115"],["حلقة العقوبة طولها كام متر؟","150"],["في كل وقفة كام هدف؟","5"],["اللاعب بيهدي قبل الرماية عشان ينزل إيه؟","النبض"],["البندقية بتتحمل فين أثناء التزلج؟","الضهر"],["سباق السرعة فيه كام وقفة رماية؟","2"],["السباق الفردي الطويل فيه كام وقفة؟","4"]]};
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
else root.AimioWaterpolo = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"waterpolo","name":"كرة الماء","trigger":"لعبة كرة الماء","emoji":"🤽","intro":"أهلاً بيك في كرة الماء، لعبة جماعية في حمام سباحة بيتسابق فيها فريقان على تسجيل أهداف في مرمى عائم وهم بيعوموا طول الوقت. هنتعلم التمرير بيد واحدة والاستبعاد المؤقت وحركة البيضة.","calcExample":"مثال حسابي: المباراة 4 أشواط كل شوط 8 دقائق لعب فعلي، يبقى مجموع اللعب 4×8=32 دقيقة.","concepts":[["سبعة لاعبين","سبعة في الماء","كل فريق سبعة لاعبين في الماء منهم حارس مرمى، والتبديلات مفتوحة من منطقة مخصصة."],["حركة البيضة","ركل البيضة","ركل البيضة حركة رجلين دائرية متعاكسة بتخلي اللاعب عائماً ومرتفعاً من غير ما يلمس القاع."],["تمرير بيد","التمرير بيد واحدة","الكرة بتتمسك وتتمرر بيد واحدة بس لغير الحارس، ولمسها باليدين خطأ بيقلب الاستحواذ."],["استبعاد مؤقت","الاستبعاد المؤقت","الخطأ الجسيم عقوبته استبعاد 20 ثانية، والفريق الناقص بيدافع بستة لاعبين ضد سبعة."],["حارس مرمى","حارس المرمى","الحارس الوحيد المسموح له يمسك الكرة باليدين داخل منطقته، وبيبدأ الهجمات المرتدة بتمريرة طويلة."],["ساعة هجوم","ساعة الهجوم","الفريق المهاجم له 30 ثانية للتسديد، ولو خلصت من غير تسديدة بيخسر الكرة للخصم."],["مرمى عائم","المرمى العائم","المرمى عائم على سطح الماء وعرضه 3 أمتار، والتسديدة لازم تعدي خطه بالكامل عشان تتحسب."],["ماء عميق","عمق الحمام","حمام المنافسات عميق بحيث اللاعب ميلمسش القاع، فاللياقة والسباحة القوية شرط أساسي."]],"quiz":[["كل فريق كام لاعب في الماء؟","7"],["حركة العوم بالرجلين اسمها ركل إيه؟","البيضة"],["الكرة بتتمرر بكام يد لغير الحارس؟","واحدة"],["الاستبعاد المؤقت مدته كام ثانية؟","20"],["ساعة الهجوم كام ثانية؟","30"],["المباراة كام شوط؟","4"],["كل شوط كام دقيقة؟","8"],["عرض المرمى كام متر؟","3"],["الحارس يمسك الكرة بكام يد؟","2"],["اللاعب في حمام المنافسات ممنوع يلمس إيه؟","القاع"]]};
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
else root.AimioKitesurfing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kitesurfing","name":"الكايت سيرف","trigger":"الكايت سيرف","emoji":"🪁","intro":"أهلاً بيك في الكايت سيرف، رياضة بيشد فيها طيارة شراعية كبيرة اللاعب على لوح فوق الماء بقوة الرياح. هنتعلم نافذة الرياح والتحكم بالبار وأنظمة الأمان وفك الطيارة عند الخطر.","calcExample":"مثال حسابي: لو رياح سرعتها 20 عقدة والعقدة 1.852 كم في الساعة، يبقى سرعتها 20×1.852=37 كم في الساعة تقريباً.","concepts":[["نافذة الرياح","نافذة الرياح","نافذة الرياح هي المنطقة اللي الطيارة بتطير فيها قدام اللاعب، وحافتها أضعف قوة ووسطها أقوى قوة."],["بار التحكم","بار التحكم","بار التحكم في إيد اللاعب وموصول بحبال للطيارة، ودفعه بعيداً بيقلل قوة الشد فوراً."],["حزام الوسط","حزام الوسط","حزام الوسط بيوصل الطيارة بجسم اللاعب عشان قوة الشد تتوزع على الوسط مش الذراعين بس."],["فك سريع","نظام الفك السريع","نظام الفك السريع بيفصل الطيارة عن اللاعب في الطوارئ، ولازم التدرب عليه قبل النزول للماء."],["إقلاع الطيارة","إطلاق الطيارة","إطلاق الطيارة بيتم بمساعد على الشاطئ وبإشارات يد متفق عليها، بعيداً عن الناس والعوائق."],["لوح توين تيب","اللوح ثنائي الاتجاه","اللوح ثنائي الاتجاه بيمشي في الاتجاهين من غير ما اللاعب يلفه، وهو الشائع للمبتدئين."],["اتجاه الرياح","رياح جانبية","الرياح الجانبية الموازية للشاطئ هي الأأمن، أما الرياح البعيدة عن الشاطئ فبتسحب اللاعب لعرض البحر."],["قفزات هوائية","القفز بالطيارة","القفزة بتتعمل بتوجيه الطيارة لفوق بسرعة مع حافة اللوح، فترفع اللاعب في الهواء ثواني."]],"quiz":[["اللي بيشد اللاعب على الماء هو إيه؟","طيارة"],["منطقة طيران الطيارة اسمها نافذة إيه؟","الرياح"],["دفع البار بعيداً بيقلل إيه؟","الشد"],["الحزام بيوصل الطيارة بإيه؟","الوسط"],["فصل الطيارة في الطوارئ اسمه الفك إيه؟","السريع"],["أأمن رياح هي الموازية لإيه؟","الشاطئ"],["اللوح اللي بيمشي في اتجاهين اسمه إيه؟","توين تيب"],["إطلاق الطيارة بيتم بمساعدة مين؟","مساعد"],["وسط نافذة الرياح قوته إيه؟","أقوى"],["القفزة بتتعمل بتوجيه الطيارة فين؟","لفوق"]]};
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
else root.AimioWindsurfing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"windsurfing","name":"الألواح الشراعية","trigger":"الألواح الشراعية","emoji":"⛵","intro":"أهلاً بيك في ركوب الألواح الشراعية، رياضة بتجمع لوحاً وشراعاً مربوطاً بمفصل، واللاعب بيوجّه الشراع بإيديه وهو واقف. هنتعلم رفع الشراع والانطلاق واللفة والانزلاق السريع فوق الماء.","calcExample":"مثال حسابي: لو مشيت 6 كم في 20 دقيقة، يبقى متوسط سرعتك 6÷(20÷60)=18 كم في الساعة.","concepts":[["رفع الشراع","رفع الشراع من الماء","المبتدئ بيرفع الشراع من الماء بحبل، وبيقف على اللوح وظهره للرياح قبل ما يمسك الذراع."],["ذراع الشراع","ذراع الشراع","ذراع الشراع أو البوم هو اللي بيمسكه اللاعب بإيديه عشان يضبط زاوية الشراع مع الرياح."],["مفصل الصاري","مفصل الصاري","مفصل مرن بيربط الصاري باللوح وبيسمح للشراع يميل في كل الاتجاهات من غير ما ينفصل."],["انزلاق سريع","الانزلاق فوق الماء","عند سرعة كافية اللوح بينزلق فوق سطح الماء بدل ما يشقه، وده اسمه البلانينج وبيحتاج رياحاً أقوى."],["لفة أمامية","اللفة أمام الرياح","اللفة أمام الرياح بتمر فيها مقدمة اللوح في اتجاه الرياح، وبيبدل اللاعب مكانه حوالين الصاري."],["لفة خلفية","اللفة خلف الرياح","اللفة خلف الرياح أسرع وأخطر لأن الشراع بيتنقل فجأة للجهة التانية بقوة الرياح."],["حزام خصر","حزام الخصر والخطوط","خطوط الحزام بتوصل ذراع الشراع بحزام خصر اللاعب فتخفف الحمل عن ذراعيه في الرياح القوية."],["زعنفة اللوح","زعنفة اللوح الشراعي","الزعنفة تحت مؤخرة اللوح بتمنع الانزلاق الجانبي وبتدي ثباتاً عند السرعات العالية."]],"quiz":[["الشراع مربوط باللوح بإيه؟","مفصل"],["اللي بيمسكه اللاعب لضبط الشراع اسمه إيه؟","البوم"],["الانزلاق فوق سطح الماء اسمه إيه؟","بلانينج"],["اللفة اللي مقدمة اللوح تمر في الرياح اسمها إيه؟","أمامية"],["اللفة الأسرع والأخطر اسمها إيه؟","خلفية"],["حزام الخصر بيخفف الحمل عن إيه؟","الذراعين"],["الزعنفة بتمنع الانزلاق إيه؟","الجانبي"],["المبتدئ بيرفع الشراع بإيه؟","حبل"],["ظهر اللاعب عند البداية بيكون ناحية إيه؟","الرياح"],["البلانينج بيحتاج رياحاً إيه؟","أقوى"]]};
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
else root.AimioKayaking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kayaking","name":"الكاياك","trigger":"رياضة الكاياك","emoji":"🛶","intro":"أهلاً بيك في الكاياك، قارب ضيق بيقعد فيه اللاعب ورجليه ممدودة وبيجدف بمجداف ذي ريشة في كل طرف. هنتعلم أنواع الكاياك والانقلاب والإنقاذ الذاتي وسباقات السلالوم في المياه البيضاء.","calcExample":"مثال حسابي: لو جدفت 12 كم في ساعتين، يبقى متوسط سرعتك 12÷2=6 كم في الساعة.","concepts":[["مجداف مزدوج","المجداف المزدوج","مجداف الكاياك له ريشة في كل طرف، والضربات بتتبدل يمين وشمال بحركة دوران من الجذع."],["تنورة قمرة","تنورة القمرة","تنورة القمرة غطاء بيقفل فتحة القارب حوالين وسط اللاعب وبيمنع دخول الماء عند الانقلاب."],["انقلاب إسكيمو","لفة الإسكيمو","لفة الإسكيمو إعادة القارب لوضعه بعد الانقلاب من غير ما اللاعب يخرج، بحركة مجداف وورك."],["مياه بيضاء","المياه البيضاء","المياه البيضاء منحدرات نهرية سريعة رغوية، ودرجات صعوبتها من واحد لستة حسب خطورتها."],["سلالوم نهري","سلالوم المياه البيضاء","سلالوم الكاياك مرور بين بوابات معلقة فوق نهر سريع، بعضها مع التيار وبعضها عكسه."],["كاياك بحري","الكاياك البحري","الكاياك البحري طويل ومستقر للمسافات، وفيه حجرات مغلقة للتخزين والطفو عند الانقلاب."],["سترة طفو","سترة الطفو","سترة الطفو إلزامية في الأنهار والبحر، ولازم تكون مقاسها مضبوطاً عشان متطلعش فوق الرأس."],["ضربة أمامية","الضربة الأمامية","الضربة الأمامية الصحيحة بتبدأ من دوران الجذع مش شد الذراعين، فتتوزع القوة وتقل الإصابات."]],"quiz":[["مجداف الكاياك له كام ريشة؟","2"],["غطاء فتحة القارب اسمه إيه؟","تنورة"],["إعادة القارب بعد الانقلاب اسمها لفة إيه؟","الإسكيمو"],["المنحدرات النهرية الرغوية اسمها المياه إيه؟","البيضاء"],["درجات صعوبة المياه البيضاء لحد كام؟","6"],["الكاياك الطويل للمسافات اسمه إيه؟","البحري"],["سترة الطفو في الأنهار تعتبر إيه؟","إلزامية"],["الضربة الأمامية بتبدأ من دوران إيه؟","الجذع"],["بوابات السلالوم معلقة فوق إيه؟","النهر"],["رجلي اللاعب في الكاياك بتكون إيه؟","ممدودة"]]};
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
else root.AimioRafting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"rafting","name":"الرافتينج النهري","trigger":"الرافتينج النهري","emoji":"🚣","intro":"أهلاً بيك في الرافتينج، نزول جماعي في قارب مطاطي كبير على منحدرات نهرية سريعة بقيادة مرشد بيوجّه الفريق. هنتعلم أوامر التجديف والسلامة وقراءة التيار ودرجات صعوبة الأنهار.","calcExample":"مثال حسابي: لو قارب فيه 8 مجدفين وكل واحد قوته التقريبية 50 واط، يبقى مجموع القوة 8×50=400 واط.","concepts":[["مرشد النهر","مرشد القارب","المرشد بيقعد في مؤخرة القارب وبيصدر أوامر التجديف وبيوجه بمجدافه الطويل في المنحدرات."],["أوامر تجديف","أوامر التجديف","أوامر زي جدف قدام وجدف ورا وقف بتتنفذ فوراً وبتناغم، والتأخير ممكن يقلب القارب."],["قارب مطاطي","القارب المطاطي","القارب المطاطي مقسم لحجرات هواء مستقلة، فلو حجرة اتخرمت الباقي بيخلي القارب عائماً."],["خوذة وسترة","الخوذة والسترة","الخوذة وسترة الطفو إلزاميتان، والسترة لازم تكون مشدودة كويس عشان متتزحلقش في الماء."],["وضع سباحة","وضع السباحة الآمن","لو وقعت في منحدر اسبح على ضهرك ورجليك قدامك مرفوعة عشان متتحشرش بين الصخور."],["دوامة نهرية","الدوامة خلف الصخرة","الدوامة منطقة ماء هادئ خلف الصخور، وبيستخدمها المرشد للراحة أو إنقاذ سابح وقع."],["درجات نهر","درجات صعوبة النهر","درجة النهر من واحد هادئ لستة شبه مستحيل، والرحلات التجارية غالباً لحد الدرجة الرابعة."],["حبل إنقاذ","حبل الإنقاذ","حبل الإنقاذ في كيس بيترمي للسابح، والمرشد بيتدرب على رميه بدقة من القارب والشاطئ."]],"quiz":[["قائد قارب الرافتينج اسمه إيه؟","المرشد"],["المرشد بيقعد فين في القارب؟","المؤخرة"],["القارب المطاطي مقسم لحجرات إيه؟","هواء"],["الخوذة وسترة الطفو تعتبر إيه؟","إلزامية"],["السباحة الآمنة في المنحدر على إيه؟","الضهر"],["الماء الهادئ خلف الصخرة اسمه إيه؟","دوامة"],["درجات صعوبة النهر لحد كام؟","6"],["الرحلات التجارية غالباً لحد الدرجة كام؟","4"],["حبل الإنقاذ بيترمي لمين؟","السابح"],["أوامر التجديف لازم تتنفذ إزاي؟","فوراً"]]};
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
else root.AimioParagliding = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"paragliding","name":"الطيران الشراعي","trigger":"الطيران الشراعي","emoji":"🪂","intro":"أهلاً بيك في الطيران الشراعي أو الباراجلايدنج، طيران بجناح قماشي خفيف بيقلع اللاعب بيه جرياً من منحدر ويحلق بالتيارات الحرارية. هنتعلم الإقلاع والتحكم بالفرامل وقراءة الهواء والهبوط الآمن.","calcExample":"مثال حسابي: لو جناحك بينزل متراً كل ثانية وانت على ارتفاع 600 متر من غير تيارات صاعدة، يبقى زمن طيرانك 600÷1=600 ثانية يعني 10 دقائق.","concepts":[["جناح قماشي","الجناح القماشي","الجناح مصنوع من قماش خفيف بخلايا مفتوحة من قدام بتمتلي هواء فتحافظ على شكله الانسيابي."],["إقلاع جري","الإقلاع بالجري","الإقلاع بيكون بجري اللاعب نازلاً المنحدر لحد ما الجناح يرفعه، ومفيش محرك في الطيران الحر."],["فرامل جناح","حبال الفرامل","حبال الفرامل في إيد اللاعب وشدها بيبطئ الجناح أو يلفه، والشد الزائد ممكن يوقف الجناح خطيراً."],["تيار حراري","التيارات الحرارية","التيار الحراري هواء صاعد سخن من الأرض، واللاعب بيلف جواه دوائر عشان يكسب ارتفاعاً."],["حزام مقعد","حزام المقعد","اللاعب قاعد في حزام مقعد مريح وفيه مظلة احتياطية وواقي ضهر بيخفف صدمة الهبوط."],["طيران ترادفي","الطيران الترادفي","الطيران الترادفي للمبتدئين مع طيار خبير قاعد وراهم وبيتحكم في الجناح من الإقلاع للهبوط."],["هبوط مواجه","الهبوط عكس الرياح","الهبوط بيكون عكس اتجاه الرياح وبسرعة منخفضة، واللاعب بيجري خطوات أخيرة على الأرض."],["طقس طيران","فحص الطقس","فحص الرياح والعواصف قبل الطيران إلزامي، والرياح القوية أو المضطربة سبب كافٍ لإلغاء اليوم."]],"quiz":[["جناح الباراجلايدنج مصنوع من إيه؟","قماش"],["الإقلاع بيكون بإيه من المنحدر؟","الجري"],["حبال التحكم في السرعة اسمها إيه؟","الفرامل"],["الهواء الصاعد السخن اسمه تيار إيه؟","حراري"],["اللاعب قاعد في إيه؟","حزام"],["الطيران مع خبير اسمه إيه؟","ترادفي"],["الهبوط بيكون عكس اتجاه إيه؟","الرياح"],["الشد الزائد للفرامل ممكن يعمل إيه للجناح؟","يوقفه"],["فحص الطقس قبل الطيران يعتبر إيه؟","إلزامي"],["خلايا الجناح بتمتلي بإيه؟","هواء"]]};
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
else root.AimioBungeejumping = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bungeejumping","name":"القفز بالحبل المطاطي","trigger":"القفز بالحبل المطاطي","emoji":"🪢","intro":"أهلاً بيك في القفز بالحبل المطاطي أو البانجي، قفز من ارتفاع عالٍ مربوط بحبل مطاطي بيشد ويرتد باللاعب قبل ما يلمس الأرض أو الماء. هنتعلم حساب طول الحبل حسب الوزن وأنظمة الربط والسلامة.","calcExample":"مثال حسابي: لو منصة ارتفاعها 100 متر والحبل بيتمدد لثلاثة أضعاف طوله الأصلي 25 متراً، يبقى أقصى نزول 25×3=75 متراً ويفضل 25 متراً فوق الأرض.","concepts":[["حبل مطاطي","الحبل المطاطي","الحبل مصنوع من خيوط مطاطية كتير مجمعة، وبيتمدد ويخزن الطاقة ثم يرتد باللاعب لفوق."],["ربط الكاحل","ربط الكاحل والحزام","الربط بيكون عند الكاحلين مع حزام جسم احتياطي، وبيتفحص مرتين قبل القفز من مختصين."],["وزن القافز","الوزن وطول الحبل","طول الحبل ونوعه بيتحدد حسب وزن القافز بدقة، فالحبل الخفيف لوزن تقيل خطر ممنوع."],["ارتداد متكرر","الارتداد","بعد أول نزول الحبل بيرتد باللاعب لفوق وتحت مرات أصغر لحد ما الحركة تهدأ تماماً."],["منصة قفز","منصات القفز","المنصات ممكن تكون جسوراً أو أبراجاً أو رافعات، وكل موقع له حدود رياح وارتفاع معتمدة."],["قفز مائي","لمس الماء","في بعض المواقع بيظبطوا الحبل عشان القافز يلمس الماء بإيديه بس، وده بيحتاج حساباً دقيقاً جداً."],["فحص طبي","موانع صحية","مشاكل القلب والضغط والعين والضهر موانع محتملة، والموقع المحترم بيسأل عنها قبل القفز."],["عمر الحبل","عمر الحبل الافتراضي","الحبال لها عدد قفزات أقصى وبعدها بتتعدم، وكل قفزة بتتسجل في سجل الحبل الرسمي."]],"quiz":[["حبل البانجي مصنوع من خيوط إيه؟","مطاطية"],["الربط الأساسي عند إيه؟","الكاحلين"],["طول الحبل بيتحدد حسب إيه؟","الوزن"],["الحركة بعد أول نزول اسمها إيه؟","ارتداد"],["المنصات ممكن تكون جسوراً أو إيه؟","أبراج"],["لمس الماء بيحتاج حساباً إيه؟","دقيق"],["مشاكل القلب تعتبر من إيه؟","الموانع"],["كل قفزة بتتسجل في سجل إيه؟","الحبل"],["الحبل بعد عدد قفزات أقصى بيحصل له إيه؟","يتعدم"],["الحزام الاحتياطي بيكون على إيه؟","الجسم"]]};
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
else root.AimioParkour = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"parkour","name":"الباركور","trigger":"رياضة الباركور","emoji":"🧱","intro":"أهلاً بيك في الباركور، فن التنقل بكفاءة فوق الحواجز والجدران بالجري والقفز والتسلق والتدحرج. هنتعلم القفز الدقيق والفولت والتدحرج لامتصاص الصدمة والتدرج الآمن في التدريب.","calcExample":"مثال حسابي: لو بتتمرن 3 مرات في الأسبوع وكل مرة ساعة ونصف، يبقى مجموعك 3×1.5=4.5 ساعة أسبوعياً.","concepts":[["قفز دقيق","القفز الدقيق","القفز الدقيق هبوط على نقطة صغيرة زي حافة أو عمود والثبات عليها من غير خطوة زيادة."],["تدحرج امتصاص","التدحرج","التدحرج على الكتف بعد قفزة عالية بيوزع قوة الهبوط على الجسم بدل ما تتركز في الركب."],["فولت سريع","الفولت","الفولت تجاوز حاجز بلمسة يد واحدة أو اتنين مع استمرار الجري، وله أنواع زي الكونج والداش."],["تسلق جدار","تسلق الجدار","تسلق الجدار بيبدأ بخطوة على الجدار نفسه ودفع لفوق لحد ما الإيد تمسك الحافة العليا."],["هبوط صامت","الهبوط الصامت","الهبوط الصحيح على مقدمة القدم وبثني الركب والورك، والصوت العالي علامة تقنية غلط."],["تدرج آمن","التدرج في التدريب","التدرج بيبدأ بارتفاعات صغيرة على أرض آمنة، والقفزات العالية من غير أساس سبب إصابات خطيرة."],["رؤية المسار","قراءة المسار","اللاعب بيقرأ المسار بعينه قبل ما يجري وبيخطط لكل حاجز، والتردد في النص أخطر من البطء."],["أصل فرنسي","أصل الباركور","الباركور نشأ في ضواحي باريس في فرنسا مستلهماً من تدريبات عسكرية وطبيعية للتنقل."]],"quiz":[["الهبوط الثابت على نقطة صغيرة اسمه قفز إيه؟","دقيق"],["امتصاص قوة الهبوط بالتدحرج على إيه؟","الكتف"],["تجاوز الحاجز بلمسة يد اسمه إيه؟","فولت"],["الهبوط الصحيح على مقدمة إيه؟","القدم"],["الصوت العالي عند الهبوط علامة إيه؟","غلط"],["الباركور نشأ في بلد إيه؟","فرنسا"],["تسلق الجدار بيبدأ بخطوة على إيه؟","الجدار"],["قراءة المسار بتتعمل بإيه قبل الجري؟","العين"],["التدريب بيبدأ بارتفاعات إيه؟","صغيرة"],["الكونج والداش أنواع من إيه؟","الفولت"]]};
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
else root.AimioSkateboarding = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"skateboarding","name":"السكيت بورد","trigger":"السكيت بورد","emoji":"🛹","intro":"أهلاً بيك في السكيت بورد، لوح بعجلات صغيرة بيعمل بيه اللاعب قفزات وحركات على الأرض والمنحدرات والقضبان. هنتعلم الأولي والكيك فليب والوقفة والدفع بالقدم وقواعد حديقة التزلج.","calcExample":"مثال حسابي: لو عملت 20 محاولة أولي ونجحت 5، يبقى نسبة نجاحك 5÷20×100=25٪.","concepts":[["حركة أولي","الأولي","الأولي قفزة أساسية بيضرب فيها اللاعب مؤخرة اللوح لتحت ويسحب قدمه الأمامية لفوق فيطير اللوح معاه."],["كيك فليب","الكيك فليب","الكيك فليب أولي مع ركلة جانبية بتلف اللوح حوالين محوره الطولي قبل ما يمسكه اللاعب بقدميه."],["دفع بالقدم","الدفع بالقدم","الدفع بيكون بقدم على الأرض والثانية على اللوح، والقدم اللي بتدفع مبتلمسش اللوح أثناء الدفع."],["وقفة لوح منتظمة","الوقفة المنتظمة والجوفي","الوقفة المنتظمة القدم الشمال قدام والجوفي اليمين قدام، واللاعب بيختار حسب راحته الطبيعية."],["منحدر ربعي","المنحدر الربعي","المنحدر الربعي جدار منحني بيطلع عليه اللاعب ويرجع نازلاً، وحافته المعدنية للانزلاق والحركات."],["انزلاق قضيب","الانزلاق على القضيب","الانزلاق أو الجرايند احتكاك محاور العجلات بقضيب معدني أثناء الحركة، وبيحتاج توازناً دقيقاً."],["خوذة وواقيات","الخوذة والواقيات","الخوذة وواقيات الركب والكوع أساسية للمبتدئين، والسقوط الصحيح بالتدحرج بيقلل الإصابات."],["لوح وعجلات","اللوح والعجلات","عرض اللوح وصلابة العجلات بيختلفوا بين الشارع والمنحدرات، والعجلات الطرية أريح على الأسفلت الخشن."]],"quiz":[["القفزة الأساسية في السكيت اسمها إيه؟","أولي"],["الحركة اللي بتلف اللوح طولياً اسمها إيه؟","كيك فليب"],["الدفع بيكون بقدم على إيه؟","الأرض"],["الوقفة اللي اليمين فيها قدام اسمها إيه؟","جوفي"],["المنحدر المنحني في الحديقة اسمه إيه؟","ربعي"],["احتكاك المحاور بالقضيب اسمه إيه؟","جرايند"],["الخوذة للمبتدئ تعتبر إيه؟","أساسية"],["الأولي بيبدأ بضرب مؤخرة إيه؟","اللوح"],["العجلات الطرية أريح على أسفلت إيه؟","خشن"],["السقوط الصحيح بيكون بإيه؟","التدحرج"]]};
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
else root.AimioMountainbiking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mountainbiking","name":"الدراجات الجبلية","trigger":"الدراجات الجبلية","emoji":"🚵","intro":"أهلاً بيك في الدراجات الجبلية، ركوب دراجات قوية على مسارات ترابية وصخرية بصدمات ممتصة وإطارات عريضة خشنة. هنتعلم وضع الهجوم والفرملة على التراب وأنواع المسارات وصيانة أساسية.","calcExample":"مثال حسابي: لو طلعت صعوداً 400 متر في 5 كم، يبقى متوسط الميل 400÷5000×100=8٪.","concepts":[["وضع الهجوم","وضع الهجوم","وضع الهجوم وقوف على الدواسات بمستوى واحد وركب وذراعين مثنيين، وبيجهز الجسم للمطبات."],["ممتص صدمات","ممتص الصدمات","ممتص الصدمات الأمامي بيبلع المطبات، وبعض الدراجات فيها ممتص خلفي كمان للمسارات الصعبة."],["إطارات خشنة","الإطارات الخشنة","الإطارات العريضة ذات النتوءات بتمسك التراب والصخر، وضغطها أقل من دراجات الطريق لتماسك أعلى."],["فرملة ترابية","الفرملة على التراب","الفرملة الأمامية أقوى لكن الزيادة بتزحلق العجلة، فالتوزيع المتوازن على الفرملتين أأمن."],["مسار مفرد","المسار المفرد","المسار المفرد طريق ضيق بعرض دراجة واحدة في الغابة، وله درجات صعوبة ملونة زي التزلج."],["نزول منحدر","النزول الحاد","في النزول الحاد الوزن بيروح ورا المقعد والعين باصة قدام بعيد، مش على العجلة الأمامية."],["خوذة جبلية","الخوذة والقفازات","الخوذة والقفازات والنظارة أساسية، وفي النزول الشديد بيتزود واقي ركب وخوذة كاملة الوجه."],["صيانة سلسلة","صيانة السلسلة","تنظيف السلسلة وتزييتها بعد كل رحلة ترابية بيطول عمر التروس وبيخلي النقل أنعم."]],"quiz":[["الوقوف على الدواسات بمستوى واحد اسمه وضع إيه؟","الهجوم"],["اللي بيبلع المطبات اسمه ممتص إيه؟","الصدمات"],["إطارات الدراجة الجبلية نتوءاتها بتمسك إيه؟","التراب"],["الفرملة الأقوى هي إيه؟","الأمامية"],["الطريق الضيق في الغابة اسمه مسار إيه؟","مفرد"],["في النزول الحاد الوزن بيروح فين؟","ورا"],["العين في النزول باصة فين؟","قدام"],["السلسلة بعد الرحلة الترابية محتاجة إيه؟","تزييت"],["ضغط إطارات الجبلية أقل عشان إيه؟","التماسك"],["خوذة النزول الشديد بتغطي إيه؟","الوجه"]]};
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
else root.AimioOrienteering = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"orienteering","name":"الملاحة الرياضية","trigger":"الملاحة الرياضية","emoji":"🧭","intro":"أهلاً بيك في الملاحة الرياضية أو الأورينتيرينج، سباق جري في الطبيعة بيزور فيه اللاعب نقاط تحكم بترتيب محدد مستخدماً خريطة وبوصلة. هنتعلم قراءة الخريطة وتوجيهها واختيار الطريق الأسرع.","calcExample":"مثال حسابي: لو مسارك 6 كم وخلصته في 45 دقيقة، يبقى إيقاعك 45÷6=7.5 دقيقة لكل كيلومتر.","concepts":[["خريطة تفصيلية","الخريطة التفصيلية","خريطة الملاحة مرسومة بمقياس كبير وبتوري الصخور والحفر والغطاء النباتي بألوان متفق عليها دولياً."],["بوصلة إبهام","بوصلة الإبهام","بوصلة الإبهام بتتلبس في الإبهام وبتخلي اللاعب يتابع مكانه على الخريطة وهو بيجري."],["نقطة تحكم","نقطة التحكم","نقطة التحكم علم برتقالي وأبيض في مكان محدد، واللاعب بيسجل وصوله بشريحة إلكترونية."],["توجيه الخريطة","توجيه الخريطة","توجيه الخريطة لفها بحيث شمالها يطابق شمال الأرض، فالمعالم اللي قدامك تطابق اللي في الخريطة."],["اختيار طريق","اختيار الطريق","اختيار الطريق موازنة بين الخط المستقيم الصعب والطريق الطويل السهل، والأسرع مش دايماً الأقصر."],["خطوط كنتور","خطوط الكنتور","خطوط الكنتور بتوصل النقاط متساوية الارتفاع، وتقاربها معناه منحدر حاد وتباعدها أرض مستوية."],["هجوم أخير","نقطة الهجوم","نقطة الهجوم معلم واضح قريب من نقطة التحكم، بيوصل له اللاعب بسرعة ثم يبحث بدقة حواليه."],["إيقاع جري","الإيقاع والتركيز","الجري السريع من غير قراءة بيضيع وقتاً في البحث، فاللاعب بيبطئ قرب النقطة ويسرع في الطرق الواضحة."]],"quiz":[["اللاعب بيزور نقاط إيه بالترتيب؟","تحكم"],["أدوات اللاعب خريطة وإيه؟","بوصلة"],["علم نقطة التحكم لونه برتقالي وإيه؟","أبيض"],["لف الخريطة لمطابقة الشمال اسمه إيه؟","توجيه"],["تقارب خطوط الكنتور معناه منحدر إيه؟","حاد"],["المعلم الواضح القريب من النقطة اسمه نقطة إيه؟","الهجوم"],["تسجيل الوصول بيكون بشريحة إيه؟","إلكترونية"],["الأسرع مش دايماً هو الطريق إيه؟","الأقصر"],["بوصلة الإبهام بتتلبس فين؟","الإبهام"],["اللاعب بيبطئ قرب إيه؟","النقطة"]]};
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
else root.AimioModernpentathlon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"modernpentathlon","name":"الخماسي الحديث","trigger":"الخماسي الحديث","emoji":"🏅","intro":"أهلاً بيك في الخماسي الحديث، رياضة أولمبية بتجمع المبارزة والسباحة وقفز الحواجز والجري والرماية بالليزر في منافسة واحدة. هنتعلم نظام النقاط والحدث المدمج الأخير وتاريخها العسكري.","calcExample":"مثال حسابي: لو جمعت 250 نقطة مبارزة و300 سباحة و280 حواجز، يبقى مجموعك قبل الأخير 250+300+280=830 نقطة.","concepts":[["خمس رياضات","خمس رياضات","الخماسي بيجمع مبارزة وسباحة وفروسية قفز حواجز وجري ورماية، وكلها في يوم واحد غالباً."],["حدث مدمج","الحدث المدمج","الحدث المدمج الأخير بيجمع الجري والرماية بالليزر بالتناوب، وبيبدأ اللاعبون بفروق نقاطهم زمنياً."],["مبارزة نقطة","مبارزة اللمسة الواحدة","المبارزة بالإيبيه على لمسة واحدة ضد كل منافس، فالسرعة والحسم أهم من الاستعراض."],["رماية ليزر","رماية الليزر","الرماية بمسدس ليزر على أهداف إلكترونية، ولازم تصيب خمس مرات قبل ما تكمل جريك."],["حصان قرعة","حصان بالقرعة","في قفز الحواجز الحصان بييجي بالقرعة واللاعب بيتمرن معاه دقائق قليلة بس قبل المنافسة."],["نقاط تراكمية","نظام النقاط","كل رياضة بتتحول لنقاط، وترتيب البداية في الحدث الأخير بيترجم فروق النقاط لثواني انتظار."],["أصل عسكري","الأصل العسكري","الفكرة مستوحاة من جندي يوصل رسالة فيعبر بلاداً بسيف وحصان وسباحة وجري ورماية."],["سباحة حرة","سباحة 200 متر","السباحة 200 متر حرة ضد الساعة، وكل ثانية أسرع بتزود نقاط اللاعب في الترتيب العام."]],"quiz":[["الخماسي الحديث فيه كام رياضة؟","5"],["الحدث الأخير بيجمع الجري مع إيه؟","الرماية"],["الرماية بمسدس إيه؟","ليزر"],["لازم تصيب كام مرة قبل إكمال الجري؟","5"],["الحصان بييجي بإيه؟","القرعة"],["المبارزة بسلاح إيه؟","الإيبيه"],["المبارزة على كام لمسة؟","واحدة"],["السباحة مسافتها كام متر؟","200"],["فروق النقاط بتتحول لإيه في الأخير؟","ثواني"],["الفكرة مستوحاة من مين يوصل رسالة؟","جندي"]]};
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
else root.AimioKabaddi = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kabaddi","name":"الكابادي","trigger":"رياضة الكابادي","emoji":"🤼","intro":"أهلاً بيك في الكابادي، لعبة جماعية هندية بيعدي فيها مهاجم لملعب الخصم يلمس أكبر عدد ويرجع وهو بيردد كلمة كابادي من غير ما ياخد نفس. هنتعلم الغارة والدفاع والإحياء والنقاط.","calcExample":"مثال حسابي: لو غارتك لمست 3 مدافعين ورجعت سالماً، يبقى فريقك كسب 3 نقاط وخرج 3 من الخصم مؤقتاً.","concepts":[["غارة مهاجم","الغارة","الغارة دخول مهاجم واحد ملعب الخصم في 30 ثانية يلمس مدافعين ويرجع لملعبه سالماً."],["ترديد كابادي","ترديد الكلمة","المهاجم بيردد كابادي كابادي بصوت مسموع طول الغارة إثباتاً إنه مخدش نفساً جديداً."],["إمساك دفاعي","الإمساك الدفاعي","الدفاع بيكسب نقطة لو مسك المهاجم ومنعه يرجع، وبيستخدم السلاسل البشرية للإمساك الجماعي."],["إحياء لاعب","الإحياء","كل نقطة بيكسبها الفريق بترجع لاعباً من لاعبيه الخارجين للملعب، فالمباراة بتتقلب بسرعة."],["خط وسط","خط الوسط","خط الوسط بيقسم الملعب، والمهاجم لازم يعديه راجعاً عشان غارته تتحسب ناجحة."],["نقطة إضافية","نقطة البونص","نقطة البونص بتتكسب بعبور خط إضافي عميق في ملعب الخصم بشروط عدد المدافعين."],["كل خروج","إخراج الفريق كله","إخراج كل لاعبي الخصم اسمه لونا وبيكسب نقطتين إضافيتين، ثم الفريق بيرجع كاملاً."],["ملعب صغير","أبعاد الملعب","ملعب الرجال 13×10 أمتار تقريباً، والسطح الحديث حصيرة مطاطية بتخفف صدمات السقوط."]],"quiz":[["الكابادي أصله من بلد إيه؟","الهند"],["دخول المهاجم ملعب الخصم اسمه إيه؟","غارة"],["الغارة مدتها كام ثانية؟","30"],["المهاجم بيردد كلمة إيه؟","كابادي"],["الدفاع بيكسب بإمساك مين؟","المهاجم"],["كل نقطة بترجع لاعباً اسمه إيه؟","إحياء"],["إخراج الفريق كله اسمه إيه؟","لونا"],["اللونا بيكسب كام نقطة إضافية؟","2"],["طول ملعب الرجال كام متر؟","13"],["المهاجم لازم يرجع عابراً خط إيه؟","الوسط"]]};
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
else root.AimioFutsal = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"futsal","name":"كرة الصالات","trigger":"كرة الصالات","emoji":"⚽","intro":"أهلاً بيك في كرة الصالات أو الفوتسال، كرة قدم مصغرة داخل صالة بخمسة لاعبين وكرة أثقل أقل ارتداداً ومهارات قريبة سريعة. هنتعلم التبديل الطائر والأخطاء المتراكمة وحارس المرمى المهاجم.","calcExample":"مثال حسابي: المباراة شوطان كل شوط 20 دقيقة لعب فعلي، يبقى المجموع 2×20=40 دقيقة.","concepts":[["خمسة لاعبين","خمسة ضد خمسة","كل فريق خمسة منهم حارس، والملعب صغير فكل لاعب بيلمس الكرة مرات كتير في المباراة."],["كرة ثقيلة","الكرة الأقل ارتداداً","كرة الفوتسال أصغر وأثقل وارتدادها قليل، فبتفضل على الأرض ومناسبة للتمرير السريع القصير."],["تبديل طائر","التبديل الطائر","التبديلات غير محدودة وبتحصل أثناء اللعب من منطقة محددة، فإيقاع المباراة بيضل عالياً."],["أخطاء متراكمة","الأخطاء المتراكمة","بعد خمسة أخطاء في الشوط كل خطأ جديد بيبقى ضربة حرة مباشرة من نقطة خاصة من غير حائط."],["حارس مهاجم","الحارس الطائر","الحارس الطائر حارس أو لاعب بقميص مختلف بيتقدم كمهاجم إضافي لما الفريق خسران وبيخاطر."],["ركلات جانبية","إدخال الكرة بالقدم","الكرة اللي تطلع من الجانب بترجع بركلة قدم من الخط في 4 ثوانٍ، مش برمية يدين."],["قاعدة أربع","قاعدة الأربع ثوانٍ","الحارس واللاعب عند إدخال الكرة معاهم 4 ثوانٍ بس، والحكم بيعد بأصابعه بصوت واضح."],["أصل برازيلي","الأصل الأوروغواياني","الفوتسال نشأ في أوروغواي وانتشر في البرازيل، ومهاراته القريبة غذت نجوم كرة قدم كباراً."]],"quiz":[["كل فريق كام لاعب؟","5"],["كرة الفوتسال ارتدادها إيه؟","قليل"],["التبديلات أثناء اللعب اسمها إيه؟","طائرة"],["الأخطاء المتراكمة بتبدأ بعد كام خطأ؟","5"],["المهاجم الإضافي بقميص مختلف اسمه الحارس إيه؟","الطائر"],["الكرة الجانبية بترجع بإيه؟","القدم"],["مهلة إدخال الكرة كام ثانية؟","4"],["المباراة شوطان كل شوط كام دقيقة؟","20"],["الفوتسال نشأ في بلد إيه؟","أوروغواي"],["انتشر الفوتسال بقوة في بلد إيه؟","البرازيل"]]};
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
else root.AimioGogame = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"gogame","name":"لعبة الغو","trigger":"لعبة الغو","emoji":"⚫","intro":"أهلاً بيك في لعبة الغو، لعبة لوحية صينية قديمة بيحاصر فيها لاعبان بحجارة سوداء وبيضاء أكبر مساحة على شبكة 19×19. هنتعلم الأسر والحريات والعينين ونقاط التعويض.","calcExample":"مثال حسابي: لو سيطرت على 60 نقطة مساحة وأسرت 10 حجارة، يبقى مجموعك قبل التعويض 60+10=70 نقطة.","concepts":[["حجارة سوداء","الحجارة السوداء والبيضاء","الأسود بيبدأ اللعب، والحجارة بتتحط على تقاطعات الخطوط مش داخل المربعات، ومبتتحركش بعد وضعها."],["حريات الحجر","الحريات","حرية الحجر نقطة فاضية مجاورة له، ولو مجموعة فقدت كل حرياتها بتتأسر وتتشال من اللوح."],["أسر مجموعة","الأسر","الأسر بيحصل بإحاطة مجموعة الخصم بالكامل، والحجارة المأسورة بتبقى نقاطاً للي أسرها."],["عينان حية","العينان","المجموعة اللي لها عينان داخليتان منفصلتان حية ومستحيل تتأسر، لأن الخصم مبيقدرش يملاهما."],["نقاط تعويض","الكومي","الكومي نقاط تعويض للأبيض مقابل إن الأسود بدأ، وغالباً 6.5 نقطة عشان مفيش تعادل."],["لوح تسعة عشر","لوح 19×19","اللوح الرسمي 19×19 خطاً، والمبتدئين بيبدأوا على 9×9 عشان المباراة تخلص أسرع ويتعلموا الأساسيات."],["قاعدة كو","قاعدة الكو","قاعدة الكو بتمنع تكرار نفس الوضع فوراً، فاللاعب لازم يلعب في مكان تاني قبل ما يرد الأسر."],["افتتاح زوايا","الزوايا أولاً","الزوايا أسهل مكان لبناء مساحة لأن حرفي اللوح بيساعدوا، ثم الحواف ثم الوسط أخيراً."]],"quiz":[["الغو أصله من بلد إيه؟","الصين"],["اللوح الرسمي كام في كام؟","19"],["اللي بيبدأ اللعب لونه إيه؟","الأسود"],["الحجارة بتتحط على إيه؟","التقاطعات"],["النقطة الفاضية المجاورة اسمها إيه؟","حرية"],["المجموعة الحية لها كام عين؟","2"],["نقاط تعويض الأبيض اسمها إيه؟","كومي"],["الكومي غالباً كام نقطة؟","6.5"],["قاعدة منع التكرار اسمها إيه؟","كو"],["أسهل مكان لبناء مساحة هو إيه؟","الزوايا"]]};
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
else root.AimioMahjong = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mahjong","name":"الماهجونغ","trigger":"لعبة الماهجونغ","emoji":"🀄","intro":"أهلاً بيك في الماهجونغ، لعبة بلاطات صينية لأربعة لاعبين بيبنوا فيها مجموعات وثلاثيات لحد ما يكملوا يداً فائزة. هنتعلم البلاطات والبونغ والتشاو ورياح المقاعد ونقاط اليد.","calcExample":"مثال حسابي: اليد الفائزة 14 بلاطة غالباً، فلو معاك 13 بلاطة وسحبت واحدة يبقى 13+1=14 وتقدر تعلن الفوز لو اكتملت.","concepts":[["بلاطات مرسومة","أنواع البلاطات","البلاطات فيها دوائر وخيزران وحروف صينية مرقمة من واحد لتسعة، إضافة للرياح والتنانين."],["ثلاثية بونغ","البونغ","البونغ ثلاث بلاطات متماثلة، واللاعب يقدر ياخد بلاطة مرمية من أي خصم ليكملها ويكشفها."],["تسلسل تشاو","التشاو","التشاو تسلسل ثلاث بلاطات متتالية من نفس النوع، وبيتاخد بس من اللاعب اللي قبلك مباشرة."],["رياح مقاعد","رياح المقاعد","كل لاعب له ريح مقعد شرق أو جنوب أو غرب أو شمال، وثلاثية ريحك بتدي نقاطاً إضافية."],["تنانين ملونة","بلاطات التنانين","التنانين أحمر وأخضر وأبيض، وثلاثية أي تنين مجموعة شرفية لها قيمة في حساب اليد."],["جدار بلاطات","جدار البلاطات","البلاطات بتترتب جداراً مربعاً في النص، وكل لاعب يسحب ويرمي بلاطة في دوره بالتناوب."],["يد فائزة","اليد الفائزة","اليد الفائزة غالباً أربع مجموعات من ثلاث وزوج واحد، يعني 14 بلاطة عند إعلان الفوز."],["بلاطات زهور","الزهور والموسم","بلاطات الزهور والفصول مكافآت إضافية في نسخ كتير، وبتتسحب بديلاً عنها من آخر الجدار."]],"quiz":[["الماهجونغ أصله من بلد إيه؟","الصين"],["عدد اللاعبين غالباً كام؟","4"],["ثلاث بلاطات متماثلة اسمها إيه؟","بونغ"],["تسلسل ثلاث متتالية اسمه إيه؟","تشاو"],["التشاو بيتاخد من اللاعب إيه؟","اللي قبلك"],["اليد الفائزة كام بلاطة؟","14"],["اليد فيها أربع مجموعات وإيه؟","زوج"],["ألوان التنانين أحمر وأخضر وإيه؟","أبيض"],["البلاطات بتترتب في النص على شكل إيه؟","جدار"],["رياح المقاعد منها الشرق وإيه؟","الجنوب"]]};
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
else root.AimioScrabble = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"scrabble","name":"السكرابل","trigger":"لعبة سكرابل","emoji":"🔤","intro":"أهلاً بيك في سكرابل، لعبة كلمات لوحية بيكوّن فيها اللاعبون كلمات متقاطعة ببلاطات حروف لها قيم نقاط مختلفة. هنتعلم المربعات المضاعفة وبلاطة الفراغ وبينغو السبع حروف.","calcExample":"مثال حسابي: لو كلمتك حروفها مجموعها 12 نقطة ووقعت على مربع مضاعفة كلمة مرتين، يبقى نتيجتها 12×2=24 نقطة.","concepts":[["بلاطات حروف","بلاطات الحروف","كل لاعب معاه 7 بلاطات حروف على حامل، وبيسحب بديلاً بعد كل دور عشان يكمل سبعة."],["قيم الحروف","قيم الحروف","الحروف الشائعة بنقطة واحدة والنادرة زي الزاي والقاف بنقاط عالية، فالكلمة القصيرة ممكن تكسب كتير."],["مربع مضاعفة","المربعات المضاعفة","مربعات ملونة بتضاعف قيمة الحرف أو الكلمة كلها، وأقوى مربع مضاعفة كلمة ثلاث مرات في الأركان."],["بينغو سبعة","البينغو","استخدام البلاطات السبعة كلها في دور واحد اسمه بينغو وبيكسب مكافأة 50 نقطة إضافية."],["بلاطة فراغ","بلاطة الفراغ","بلاطة الفراغ بتمثل أي حرف يختاره اللاعب لكن قيمتها صفر، وهي أقوى بلاطة تكتيكياً رغم كده."],["كلمة أولى","الكلمة الأولى","أول كلمة لازم تعدي على نجمة وسط اللوح، وبتاخد مضاعفة كلمة مرتين تلقائياً."],["تقاطع كلمات","تقاطع الكلمات","كل كلمة جديدة لازم تتصل بكلمات موجودة، وأي كلمات جانبية تتكون لازم تكون صحيحة كلها."],["تحدي كلمة","التحدي","الخصم يقدر يتحدى كلمة مشكوك فيها، ولو غلط بتتشال وبيخسر اللاعب دوره ونقاطها."]],"quiz":[["كل لاعب معاه كام بلاطة؟","7"],["استخدام السبعة كلها اسمه إيه؟","بينغو"],["مكافأة البينغو كام نقطة؟","50"],["البلاطة اللي تمثل أي حرف اسمها إيه؟","الفراغ"],["قيمة بلاطة الفراغ كام؟","صفر"],["أول كلمة لازم تعدي على إيه؟","النجمة"],["أقوى مضاعفة كلمة كام مرة؟","3"],["الحروف النادرة نقاطها إيه؟","عالية"],["الكلمة المشكوك فيها ممكن يتعمل لها إيه؟","تحدي"],["الكلمات الجديدة لازم تتصل بإيه؟","موجودة"]]};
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
else root.AimioCheckers = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"checkers","name":"الضامة","trigger":"لعبة الضامة","emoji":"♟️","intro":"أهلاً بيك في الضامة، لعبة لوحية بيتحرك فيها كل لاعب بقطع على المربعات السوداء ويأسر قطع الخصم بالقفز فوقها. هنتعلم الأسر الإجباري والأسر المتعدد والملك اللي بيتحرك في كل الاتجاهات.","calcExample":"مثال حسابي: لو أسرت 3 قطع في قفزة متعددة واحدة، يبقى قطع الخصم نقصت من 12 إلى 12-3=9 قطع.","concepts":[["مربعات سوداء","المربعات السوداء فقط","القطع بتتحرك قطرياً على المربعات السوداء بس، وكل لاعب بيبدأ باثنتي عشرة قطعة في النسخة الشائعة."],["أسر بالقفز","الأسر بالقفز","الأسر بيحصل بالقفز فوق قطعة خصم مجاورة لمربع فاضٍ وراها، والقطعة المقفوز فوقها بتتشال."],["أسر إجباري","الأسر الإجباري","في أغلب القواعد الأسر إجباري لو متاح، وتجاهله ممكن يعرض قطعتك للإزالة عقوبة."],["أسر متعدد","الأسر المتعدد","بعد قفزة أسر لو فيه قفزة تانية متاحة بنفس القطعة لازم تكمل، فممكن تأسر سلسلة كاملة."],["تتويج ملك","الملك المتوج","القطعة اللي توصل آخر صف عند الخصم بتتوج ملكاً وبتتحرك قطرياً لقدام وورا."],["لوح ثمانية","لوح 8×8","النسخة الإنجليزية على لوح 8×8، أما الدولية فعلى 10×10 وبعشرين قطعة لكل لاعب."],["نهاية لعبة","الفوز في الضامة","الفوز بأسر كل قطع الخصم أو حبسها بحيث ميقدرش يتحرك في دوره أبداً."],["تضحية قطعة","التضحية","التضحية بقطعة أحياناً بتفتح سلسلة أسر أكبر، لأن الأسر الإجباري بيجبر الخصم على الطريق اللي رسمته."]],"quiz":[["القطع بتتحرك على مربعات لونها إيه؟","أسود"],["كل لاعب بيبدأ بكام قطعة؟","12"],["الأسر بيحصل بإيه فوق القطعة؟","القفز"],["الأسر المتاح يعتبر إيه؟","إجباري"],["القطعة اللي توصل آخر صف بتبقى إيه؟","ملك"],["الملك بيتحرك لقدام وإيه؟","ورا"],["النسخة الدولية لوحها كام في كام؟","10"],["قطع النسخة الدولية لكل لاعب كام؟","20"],["الفوز ممكن بحبس قطع إيه؟","الخصم"],["الحركة في الضامة اتجاهها إيه؟","قطري"]]};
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
else root.AimioMancala = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mancala","name":"المنقلة","trigger":"لعبة المنقلة","emoji":"🫘","intro":"أهلاً بيك في المنقلة، لعبة حصى قديمة بيوزع فيها اللاعب بذوراً من حفرة على الحفر اللي بعدها عشان يجمع أكتر في مخزنه. هنتعلم البذر والأسر والدور الإضافي وقاعدة الحفرة الفاضية.","calcExample":"مثال حسابي: لو بذرت 6 بذور وآخر بذرة وقعت في مخزنك، يبقى كسبت دوراً إضافياً ومخزنك زاد بذرة واحدة على الأقل.","concepts":[["حفر وبذور","الحفر والبذور","اللوح صفان من ست حفر ومخزن في كل طرف، وكل حفرة بتبدأ بأربع بذور في نسخة كالاه الشائعة."],["بذر الحصى","البذر","البذر رفع بذور حفرة وتوزيعها واحدة واحدة عكس عقارب الساعة، وبتعدي مخزنك وتتخطى مخزن الخصم."],["دور إضافي","الدور الإضافي","لو آخر بذرة وقعت في مخزنك بتاخد دوراً تاني فوراً، ودي أقوى حركة تكتيكية في اللعبة."],["أسر مقابل","أسر الحفرة المقابلة","لو آخر بذرة وقعت في حفرة فاضية في صفك بتأسرها وبذور الحفرة المقابلة في صف الخصم."],["مخزن كالاه","المخزن","المخزن أو الكالاه بيجمع بذورك المحسوبة، وصاحب البذور الأكثر في مخزنه آخر اللعبة بيكسب."],["نهاية صف","نهاية اللعبة","اللعبة بتخلص لما صف لاعب يفضى كله، وبذور الصف التاني بتروح لمخزن صاحبها."],["حساب مسبق","الحساب المسبق","عد البذور قبل البذر بيخليك تعرف آخر بذرة هتقع فين، وهو سر اللاعب الشاطر في المنقلة."],["أصل منقلة أفريقي","الأصل القديم","ألعاب المنقلة من أقدم ألعاب العالم وانتشرت من أفريقيا وآسيا بأسماء وقواعد محلية كتير."]],"quiz":[["كل صف فيه كام حفرة؟","6"],["كل حفرة بتبدأ بكام بذرة؟","4"],["توزيع البذور اسمه إيه؟","البذر"],["آخر بذرة في مخزنك بتديك إيه؟","دور إضافي"],["الأسر بياخد بذور الحفرة إيه؟","المقابلة"],["تجميع البذور بيكون في إيه؟","المخزن"],["اللعبة بتخلص لما صف يبقى إيه؟","فاضي"],["البذر بيعدي مخزنك ويتخطى مخزن مين؟","الخصم"],["المنقلة انتشرت من قارة إيه؟","أفريقيا"],["سر اللاعب الشاطر عد إيه؟","البذور"]]};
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
else root.AimioCarrom = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"carrom","name":"الكاروم","trigger":"لعبة الكاروم","emoji":"🎯","intro":"أهلاً بيك في الكاروم، لعبة لوحية هندية بيضرب فيها اللاعب قرصاً ضارباً بأصبعه عشان يدخل أقراصاً ملونة في جيوب الأركان. هنتعلم الملكة الحمراء والسترايكر وقواعد الخطوط والنقاط.","calcExample":"مثال حسابي: لو دخلت 4 أقراص بيضاء بنقطتين و3 سوداء بنقطة، يبقى مجموعك 4×2+3×1=11 نقطة.","concepts":[["قرص ضارب","السترايكر","السترايكر قرص أكبر وأثقل بيضربه اللاعب بأصبعه من خط القاعدة ناحية أقراص الوسط."],["ملكة حمراء","الملكة الحمراء","الملكة قرص أحمر في الوسط قيمته عالية، ولازم تغطيها بإدخال قرص عادي بعدها مباشرة."],["أقراص بيضاء","الأقراص البيضاء والسوداء","الأقراص البيضاء بنقطتين والسوداء بنقطة في قواعد كتير، والمجموع الأعلى بيكسب الجولة."],["جيوب أركان","جيوب الأركان","اللوح مربع وفي كل ركن جيب، وإدخال قرص بيخلي اللاعب يكمل دوره من غير ما يبدل."],["خط قاعدة","خط القاعدة","الضرب بيكون من بين خطي القاعدة في جهة اللاعب، والسترايكر لازم يلمس الخطين عند الإطلاق."],["خطأ سترايكر","إدخال السترايكر","إدخال السترايكر نفسه في جيب خطأ بيكلف اللاعب قرصاً من رصيده وبيخسر دوره فوراً."],["بودرة لوح","بودرة الانزلاق","بودرة ناعمة بتترش على اللوح الخشبي عشان الأقراص تنزلق بسلاسة وسرعة محسوبة."],["ضربة ارتدادية","الضربة الارتدادية","الضربة الارتدادية بتصطدم بحافة اللوح الأول ثم بالقرص، وبتفتح زوايا مستحيلة مباشرة."]],"quiz":[["القرص الضارب اسمه إيه؟","سترايكر"],["القرص الأحمر في الوسط اسمه إيه؟","الملكة"],["الملكة لازم تتغطى بقرص إيه؟","عادي"],["الأقراص البيضاء بكام نقطة؟","2"],["الأقراص السوداء بكام نقطة؟","1"],["الجيوب مكانها فين؟","الأركان"],["الضرب بيكون من خط إيه؟","القاعدة"],["إدخال السترايكر في جيب يعتبر إيه؟","خطأ"],["البودرة بتساعد الأقراص على إيه؟","الانزلاق"],["الكاروم أصله من بلد إيه؟","الهند"]]};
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
else root.AimioPickleball = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"pickleball","name":"البيكلبول","trigger":"رياضة البيكلبول","emoji":"🏓","intro":"أهلاً بيك في البيكلبول، رياضة مضرب سريعة الانتشار بتجمع عناصر من التنس وتنس الطاولة والريشة على ملعب صغير بشبكة منخفضة. هنتعلم منطقة المطبخ والإرسال من تحت والدينك الهادئ.","calcExample":"مثال حسابي: المباراة غالباً لحد 11 نقطة بفرق نقطتين، فلو النتيجة 10-10 لازم فريق يوصل 12-10 عشان يكسب.","concepts":[["منطقة مطبخ","منطقة المطبخ","منطقة المطبخ شريط قدام الشبكة ممنوع فيه ضرب الكرة في الهواء، ولازم تستنى ارتدادها الأول."],["إرسال تحت","الإرسال من تحت","الإرسال بيكون من تحت مستوى الوسط وبحركة لأعلى، وبيتوجه قطرياً لمربع إرسال الخصم."],["دينك هادئ","الدينك","الدينك ضربة هادية قصيرة بتقع في مطبخ الخصم، وهدفها إجبار الخصم يرفع الكرة فتهاجمها."],["كرة مثقبة","الكرة المثقبة","الكرة بلاستيكية مثقبة خفيفة سرعتها أقل من كرة التنس، فالتبادلات أطول واللعبة ألطف على المفاصل."],["قاعدة ارتدادين","قاعدة الارتدادين","الكرة لازم ترتد مرة في كل جهة في بداية النقطة قبل ما حد يضربها في الهواء."],["تسجيل مرسل","التسجيل للمرسل","في القواعد التقليدية الفريق المرسل بس هو اللي بيكسب نقاطاً، فكسر الإرسال مهم جداً."],["مضرب صلب","المضرب الصلب","المضرب صلب وخفيف أكبر من مضرب تنس الطاولة وأصغر من مضرب التنس، ومن غير أوتار."],["لعب زوجي","الزوجي الشائع","الزوجي هو الشكل الأشهر لأنه بيغطي الملعب الصغير بسهولة وبيخلي اللعبة اجتماعية وممتعة."]],"quiz":[["المنطقة قدام الشبكة اسمها إيه؟","المطبخ"],["في المطبخ ممنوع ضرب الكرة في إيه؟","الهواء"],["الإرسال بيكون منين؟","تحت"],["الضربة الهادية القصيرة اسمها إيه؟","دينك"],["الكرة البلاستيكية فيها إيه؟","ثقوب"],["الكرة لازم ترتد كام مرة في كل جهة أول النقطة؟","مرة"],["المباراة غالباً لحد كام نقطة؟","11"],["اللي بيكسب نقاطاً في القواعد التقليدية هو مين؟","المرسل"],["المضرب من غير إيه؟","أوتار"],["الشكل الأشهر للعب هو إيه؟","الزوجي"]]};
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
else root.AimioNetball = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"netball","name":"النتبول","trigger":"رياضة النتبول","emoji":"🏐","intro":"أهلاً بيك في النتبول، لعبة جماعية سبعة ضد سبعة كل لاعب فيها له منطقة محددة مبيخرجش عنها، والهدف تسجيل الكرة في حلقة من غير لوحة خلفية. هنتعلم المراكز وقاعدة الثلاث ثوانٍ وعدم المشي بالكرة.","calcExample":"مثال حسابي: المباراة 4 أرباع كل ربع 15 دقيقة، يبقى مجموع اللعب 4×15=60 دقيقة.","concepts":[["سبعة مراكز","سبعة مراكز","كل فريق سبعة لاعبين بمراكز مكتوبة على الصدر، وكل مركز له مناطق مسموحة في الملعب بس."],["مناطق ملعب","مناطق الملعب","الملعب مقسم ثلاث مناطق، ومهاجم التسجيل مبيخرجش من منطقة الهجوم والدائرة أبداً."],["ثلاث ثوانٍ","قاعدة الثلاث ثوانٍ","اللاعب معاه 3 ثوانٍ بس يمرر أو يسدد بعد استلام الكرة، والتأخير بيقلب الاستحواذ للخصم."],["ممنوع المشي","ممنوع المشي بالكرة","المشي أو تنطيط الكرة ممنوع، واللاعب بيثبت قدماً ويلف على التانية قبل التمرير."],["حلقة بلا لوحة","الحلقة بلا لوحة","الحلقة على عمود من غير لوحة خلفية، فالتسديدة لازم تكون بقوس عالٍ ودقة كبيرة."],["دائرة تسديد","دائرة التسديد","التسجيل بيكون بس من داخل دائرة التسديد، والمسجل ومساعده هما الوحيدان المسموح لهما بدخولها هجومياً."],["مسافة دفاع","مسافة الدفاع","المدافع لازم يبعد 90 سم عن الكرة قبل ما يرفع إيده للدفاع، والقرب الزائد خطأ."],["تمرير سريع","التمرير السريع","غياب التنطيط بيخلي التمرير السريع والتحرك من غير كرة أساس بناء أي هجمة ناجحة."]],"quiz":[["كل فريق كام لاعب؟","7"],["الملعب مقسم كام منطقة؟","3"],["مهلة التمرير كام ثانية؟","3"],["المشي بالكرة يعتبر إيه؟","ممنوع"],["الحلقة من غير إيه؟","لوحة"],["التسجيل من داخل إيه؟","الدائرة"],["مسافة المدافع عن الكرة كام سم؟","90"],["المراكز مكتوبة على إيه؟","الصدر"],["المباراة كام ربع؟","4"],["كل ربع كام دقيقة؟","15"]]};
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
else root.AimioDodgeball = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"dodgeball","name":"كرة المراوغة","trigger":"كرة المراوغة","emoji":"🔴","intro":"أهلاً بيك في كرة المراوغة أو الدودج بول، لعبة فريقين بيحاولوا يصيبوا لاعبي الخصم بكرات لينة ويتفادوا الإصابة أو يمسكوا الكرة. هنتعلم الإمساك المنقذ وعودة اللاعبين وقواعد الأمان في التصويب.","calcExample":"مثال حسابي: لو فريقك 6 لاعبين وخرج 2 ورجع 1 بإمساك، يبقى اللي في الملعب 6-2+1=5 لاعبين.","concepts":[["إصابة خصم","الإصابة المباشرة","إصابة لاعب خصم بالكرة مباشرة قبل ما تلمس الأرض بتخرجه من الملعب لحد نهاية الشوط."],["إمساك منقذ","الإمساك المنقذ","مسك كرة الخصم في الهواء بيخرج الرامي وبيرجع لاعباً من فريقك الخارجين للملعب."],["تفادي كرة","التفادي","التفادي بالانحناء والقفز والمراوغة مهارة أساسية، والبقاء قريباً من الخط الخلفي بيدي وقتاً أطول."],["كرات متعددة","كرات متعددة","المباريات الحديثة بتتلعب بعدة كرات لينة في نفس الوقت، فالوعي بمحيطك أهم من التركيز على كرة واحدة."],["خط وسط المراوغة","خط الوسط","اللاعب مبيعديش خط الوسط لملعب الخصم، وتجاوزه بيخرج اللاعب أو يلغي إصابته."],["تصويب آمن","التصويب الآمن","التصويب على الرأس ممنوع في قواعد كتير، والكرات اللينة المصممة للعبة شرط أمان أساسي."],["بداية اندفاع","اندفاع البداية","الكرات بتتحط على خط الوسط والفريقان بيندفعوا لخطفها عند الصافرة في بداية الشوط."],["آخر لاعب","آخر لاعب واقف","الشوط بيخلص لما فريق يخرج كل لاعبيه، وآخر لاعب واقف ممكن يقلب النتيجة بإمساك واحد."]],"quiz":[["إصابة الخصم بالكرة بتخرجه لحد إيه؟","الشوط"],["مسك كرة الخصم بيخرج مين؟","الرامي"],["الإمساك بيرجع لاعباً منين؟","الخارجين"],["اللاعب مبيعديش خط إيه؟","الوسط"],["التصويب على إيه ممنوع؟","الرأس"],["الكرات في اللعبة بتكون إيه؟","لينة"],["الكرات عند البداية على خط إيه؟","الوسط"],["الشوط بيخلص لما فريق يخرج كل مين؟","لاعبيه"],["البقاء قرب الخط الخلفي بيدي إيه؟","وقت"],["الوعي بالمحيط مهم بسبب كرات إيه؟","متعددة"]]};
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
else root.AimioUltimatefrisbee = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"ultimatefrisbee","name":"الألتميت فريسبي","trigger":"الألتميت فريسبي","emoji":"🥏","intro":"أهلاً بيك في الألتميت فريسبي، لعبة جماعية بالقرص الطائر بيمرر فيها الفريق القرص من غير ما يجري بيه لحد منطقة نهاية الخصم. هنتعلم الرميات الخلفية والأمامية وروح اللعبة والتحكيم الذاتي.","calcExample":"مثال حسابي: لو فريقك سجل 7 نقاط والخصم 5، يبقى فرق النقاط 7-5=2 لصالحك.","concepts":[["منطقة نهاية","منطقة النهاية","النقطة بتتسجل بمسك القرص داخل منطقة نهاية الخصم، وبعدها الفرق بتبدل جهات الهجوم."],["ممنوع الجري","ممنوع الجري بالقرص","اللاعب مبيجريش بالقرص، بيقف ويثبت قدماً ويرمي في 10 ثوانٍ قبل ما العداد يخلص."],["رمية خلفية","الرمية الخلفية","الرمية الخلفية أشهر رمية، القرص بيطلع من جنب الجسم بلف معصم يخليه يطير مستقراً."],["رمية أمامية","الرمية الأمامية","الرمية الأمامية أو الفورهاند بتطلع من الجهة التانية للجسم، ومفيدة حوالين المدافع القريب."],["روح اللعبة","روح اللعبة","روح اللعبة مبدأ أساسي: اللاعبون بيحكموا نفسهم بنفسهم وبيحترموا الخصم حتى في أعلى المنافسات."],["سقوط قرص","سقوط القرص","لو القرص وقع أو طلع برا بيروح الاستحواذ للفريق التاني فوراً من مكان السقوط."],["دفاع ضاغط","الدفاع الضاغط","مدافع بيعد الثواني قدام الرامي وبيجبره يرمي لجهة محددة، وباقي الدفاع بيغطي المستقبلين."],["قفز مسك","المسك الطائر","المسك الطائر قفزة أفقية لالتقاط قرص بعيد، وهو من أجمل لقطات اللعبة وأخطرها على الجسم."]],"quiz":[["النقطة بتتسجل بمسك القرص في منطقة إيه؟","النهاية"],["الجري بالقرص يعتبر إيه؟","ممنوع"],["مهلة الرمي كام ثانية؟","10"],["أشهر رمية اسمها إيه؟","الخلفية"],["الرمية الأمامية اسمها التاني إيه؟","فورهاند"],["اللاعبون بيحكموا مين بنفسهم؟","نفسهم"],["سقوط القرص بينقل الاستحواذ لمين؟","الخصم"],["مبدأ احترام الخصم اسمه روح إيه؟","اللعبة"],["المسك الطائر قفزة اتجاهها إيه؟","أفقية"],["المدافع قدام الرامي بيعد إيه؟","الثواني"]]};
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
else root.AimioBridgegame = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bridgegame","name":"لعبة البريدج","trigger":"لعبة البريدج","emoji":"🃏","intro":"أهلاً بيك في لعبة البريدج، لعبة ورق شراكات لأربعة لاعبين فيها مزايدة لتحديد العقد ثم لعب لتنفيذه أو إفشاله. هنتعلم المزايدة والدمي والرابح واللمّات من غير أي مراهنة.","calcExample":"مثال حسابي: عقد 3 بلا رابح يعني لازم تكسب 6+3=9 لمّات من 13 عشان تنفذ العقد.","concepts":[["شراكتان","شراكتان متقابلتان","أربعة لاعبين شراكتين متقابلتين، وكل لاعب بياخد 13 ورقة من مجموعة 52 ورقة كاملة."],["مزايدة عقد","المزايدة","المزايدة حوار مرمز بين الشركاء لتحديد عدد اللمّات ونوع الرابح، وأعلى مزايدة بتبقى العقد."],["يد الدمي","الدمي","بعد أول ورقة شريك المنفذ بيفرش أوراقه على الطاولة مكشوفة وبيبقى الدمي، والمنفذ بيلعب اليدين."],["ورق رابح","الرابح","الرابح نوع ورق بيغلب الأنواع التانية، وعقد بلا رابح بيتلعب من غير أي نوع مميز."],["لمّات ثلاث","اللمّات","كل لمّة أربع أوراق واحدة من كل لاعب، وأعلى ورقة من نوع البداية أو رابح بتكسبها."],["نقاط أوراق","نقاط الأوراق العالية","تقييم اليد بيحسب الآس 4 والملك 3 والملكة 2 والولد 1، وده أساس قرارات المزايدة."],["دفاع عقد","إفشال العقد","الدفاع بيحاول يكسب لمّات كفاية لإفشال عقد الخصم، واختيار ورقة الافتتاح قرار حاسم."],["ضعف مفتوح","فتحة ضعيفة","الفتحة الضعيفة مزايدة بمستوى عالٍ ويد ضعيفة لتعطيل مزايدة الخصوم وإرباك حساباتهم."]],"quiz":[["البريدج بيلعبه كام لاعب؟","4"],["كل لاعب بياخد كام ورقة؟","13"],["أعلى مزايدة بتبقى إيه؟","العقد"],["الشريك اللي بيفرش أوراقه اسمه إيه؟","الدمي"],["النوع اللي بيغلب الباقي اسمه إيه؟","الرابح"],["عقد 3 بلا رابح يحتاج كام لمّة؟","9"],["نقاط الآس في التقييم كام؟","4"],["نقاط الملك كام؟","3"],["الدفاع بيحاول يعمل إيه في العقد؟","يفشله"],["الفتحة الضعيفة هدفها تعطيل إيه؟","المزايدة"]]};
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
else root.AimioTeqball = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"teqball","name":"التيك بول","trigger":"رياضة التيك بول","emoji":"🏓","intro":"أهلاً بيك في التيك بول، لعبة على طاولة منحنية بيمرر فيها اللاعبون كرة قدم فوق شبكة صغيرة بأي جزء من الجسم غير الذراعين. هنتعلم اللمسات الثلاث وقاعدة عدم تكرار نفس الجزء والنقاط.","calcExample":"مثال حسابي: الشوط غالباً لحد 12 نقطة، فلو النتيجة 11-11 لازم فريق يكسب بنقطتين متتاليتين عشان يحسم.","concepts":[["طاولة منحنية","الطاولة المنحنية","الطاولة سطحها منحني لتحت من الجانبين فالكرة بترتد ناحية اللاعب، وفي وسطها شبكة صلبة صغيرة."],["لمسات التيك الثلاث","ثلاث لمسات","كل لاعب أو فريق له 3 لمسات كحد أقصى قبل ما يرجع الكرة لجهة الخصم فوق الشبكة."],["ممنوع ذراعين","ممنوع الذراعان","لمس الكرة بالذراعين أو اليدين ممنوع، واللعب بالقدم والرأس والصدر والفخذ بس."],["قاعدة تكرار","عدم تكرار الجزء","ممنوع لمس الكرة بنفس جزء الجسم مرتين ورا بعض، فاللاعب بيبدل بين القدم والفخذ والرأس."],["إرسال تيك","الإرسال","الإرسال بيتلعب من ورا الطاولة ولازم يعدي الشبكة ويقع في جهة الخصم، وله محاولتان."],["لمس طاولة","لمس الطاولة","لمس الطاولة أو الشبكة أثناء اللعب خطأ بيخسر النقطة، فالتوازن حوالين الطاولة مهارة أساسية."],["زوجي التيك بول","الفردي والزوجي","التيك بول بيتلعب فردي وزوجي، وفي الزوجي اللمسات الثلاث بتتوزع بين الشريكين بذكاء."],["حافة طاولة","كرة الحافة","الكرة اللي تلمس حافة الطاولة وتقع برا بتتعاد غالباً لأن اتجاهها بيبقى عشوائياً صعباً."]],"quiz":[["سطح الطاولة شكله إيه؟","منحني"],["كل فريق له كام لمسة؟","3"],["لمس الكرة بإيه ممنوع؟","الذراعين"],["ممنوع تكرار لمس الكرة بنفس إيه؟","الجزء"],["الإرسال له كام محاولة؟","2"],["لمس الطاولة أثناء اللعب يعتبر إيه؟","خطأ"],["الشوط غالباً لحد كام نقطة؟","12"],["الكرة المستخدمة كرة إيه؟","قدم"],["في وسط الطاولة فيه إيه؟","شبكة"],["اللعب بالقدم والرأس وإيه؟","الصدر"]]};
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
else root.AimioSumo = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sumo","name":"مصارعة السومو","trigger":"مصارعة السومو","emoji":"🍚","intro":"أهلاً بيك في مصارعة السومو، رياضة يابانية تقليدية بيحاول فيها المصارع يدفع خصمه برا الحلبة الدائرية أو يوقعه على الأرض. هنتعلم الدوهيو والماواشي والطقوس والرتب.","calcExample":"مثال حسابي: بطولة السومو 15 يوماً والمصارع بيلعب مباراة كل يوم، فلو كسب 10 يبقى سجله 10 فوز و5 خسارة.","concepts":[["حلبة دوهيو","الدوهيو","الدوهيو حلبة دائرية من الطين قطرها 4.55 متر، والخروج منها أو لمس الأرض بغير القدم خسارة."],["حزام ماواشي","الماواشي","الماواشي حزام قماشي سميك بيلبسه المصارع، والإمساك بيه لرمي الخصم تكتيك أساسي."],["دفع وصد","الدفع والصد","أسلوب الدفع بيبعد الخصم بكفوف مفتوحة على الصدر والوجه، وأسلوب الإمساك بالحزام للرمي."],["رميات سومو","الرميات","رميات السومو كتير ومسجلة رسمياً، ومنها الرمية فوق الورك والرمي بلف الذراع."],["طقس ملح","رمي الملح","المصارع بيرمي ملحاً في الحلبة قبل النزال تطهيراً رمزياً، وبيخبط رجليه لطرد الشر في الطقس."],["رتبة يوكوزونا","اليوكوزونا","اليوكوزونا أعلى رتبة في السومو ومبيتنزلش منها، لكنه بيعتزل لو مستواه مبقاش يليق بالرتبة."],["بداية تاتشي","الانطلاقة","الانطلاقة اصطدام قوي من وضع القرفصاء عند إشارة متزامنة، وتوقيتها ممكن يحسم النزال في ثوانٍ."],["بطولة خمسة","بطولات السنة","فيه ست بطولات كبرى في السنة كل واحدة 15 يوماً، وسجل الفوز بيحدد صعود الرتب وهبوطها."]],"quiz":[["السومو أصله من بلد إيه؟","اليابان"],["الحلبة الدائرية اسمها إيه؟","دوهيو"],["قطر الحلبة كام متر؟","4.55"],["الحزام السميك اسمه إيه؟","ماواشي"],["المصارع بيرمي إيه تطهيراً؟","ملح"],["أعلى رتبة اسمها إيه؟","يوكوزونا"],["البطولة مدتها كام يوم؟","15"],["بطولات السنة الكبرى عددها كام؟","6"],["الخسارة بلمس الأرض بغير إيه؟","القدم"],["الإمساك بالحزام هدفه إيه؟","الرمي"]]};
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
else root.AimioCapoeira = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"capoeira","name":"الكابويرا","trigger":"فن الكابويرا","emoji":"🤸","intro":"أهلاً بيك في الكابويرا، فن برازيلي بيجمع القتال والرقص والموسيقى والحركات البهلوانية في حلقة اسمها هودا. هنتعلم الجينجا والركلات الدائرية وآلة البيريمباو وأصلها الأفريقي.","calcExample":"مثال حسابي: لو حلقة التدريب ساعة فيها 4 جولات لعب كل جولة 10 دقائق، يبقى زمن اللعب 4×10=40 دقيقة.","concepts":[["حركة جينجا","الجينجا","الجينجا حركة التأرجح الأساسية رايح جاي، وبتخلي اللاعب دايماً متحركاً وصعب الإمساك بيه."],["حلقة هودا","الهودا","الهودا حلقة اللاعبين والموسيقيين اللي بيتلعب جواها، والطاقة والغناء بيقودوا إيقاع اللعب."],["بيريمباو","البيريمباو","البيريمباو آلة وترية بقوس وقرعة رنانة، وعازفها بيتحكم في سرعة اللعب ونوعه بالكامل."],["ركلة كابويرا دائرية","الركلات الدائرية","ركلات الكابويرا دائرية وواسعة وبتتجنب أكتر ما بتتصد، والهروب بانحناءة أسلوب دفاعي أساسي."],["حركات أرضية","الحركات الأرضية","الحركات الأرضية والوقوف على اليدين جزء من اللعب، وبتفتح زوايا ركل مفاجئة من تحت."],["أصل أفريقي","الأصل الأفريقي البرازيلي","الكابويرا نشأت بين الأفارقة المستعبدين في البرازيل، واتخفت في شكل رقص وموسيقى تحت المنع."],["حبل ملون","الحبل الملون","الحبل الملون حوالين الوسط بيبين مستوى اللاعب، وألوانه وترتيبها بيختلفوا بين المدارس."],["غناء جماعي","الغناء والتصفيق","الغناء بالبرتغالية والتصفيق جزء من الهودا، وكلمات الأغاني بتحكي تاريخ الفن وأبطاله."]],"quiz":[["الكابويرا نشأت في بلد إيه؟","البرازيل"],["حركة التأرجح الأساسية اسمها إيه؟","جينجا"],["الحلقة اللي بيتلعب جواها اسمها إيه؟","هودا"],["الآلة الوترية القائدة اسمها إيه؟","بيريمباو"],["ركلات الكابويرا شكلها إيه؟","دائرية"],["الحبل الملون بيبين إيه؟","المستوى"],["الغناء في الهودا بلغة إيه؟","البرتغالية"],["الكابويرا اتخفت في شكل رقص وإيه؟","موسيقى"],["الهروب بالانحناء أسلوب إيه؟","دفاعي"],["عازف البيريمباو بيتحكم في إيه؟","الإيقاع"]]};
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
else root.AimioKickboxing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kickboxing","name":"الكيك بوكسينج","trigger":"الكيك بوكسينج","emoji":"🥋","intro":"أهلاً بيك في الكيك بوكسينج، رياضة قتالية بتجمع لكمات الملاكمة مع ركلات قوية بالساق والقدم في حلبة بقفازات. هنتعلم الركلة الأمامية والدائرية وصد الركلات والمسافة.","calcExample":"مثال حسابي: لو عملت 5 جولات وسادات كل جولة 3 دقائق، يبقى زمن التدريب 5×3=15 دقيقة غير الراحات.","concepts":[["ركلة كيك دائرية","الركلة الدائرية","الركلة الدائرية بتلف الورك وتضرب بالساق، وبتستهدف الفخذ أو الجسم أو الرأس حسب القواعد."],["ركلة أمامية","الركلة الأمامية","الركلة الأمامية دفع بمشط القدم لصد الخصم المتقدم والحفاظ على المسافة الآمنة."],["صد ركلة","صد الركلة بالساق","صد الركلة برفع الساق ومقابلتها بعظمة الساق، وتوقيته بيحتاج قراءة حركة ورك الخصم."],["مسافة قتال","إدارة المسافة","إدارة المسافة إنك تكون برا مدى ركلة الخصم وتدخل بلكماتك في اللحظة المناسبة بس."],["لكمات متتالية","الكومبو","الكومبو سلسلة لكمات وركلات مخططة، وأشهرها لكمة مستقيمة ثم ركلة دائرية بالساق الخلفية."],["قفازات وواقي","القفازات وواقي الساق","القفازات وواقي الساق والأسنان أساسية في التدريب، وواقي الرأس للمبتدئين في النزالات التدريبية."],["جولات نزال","جولات النزال","النزالات غالباً 3 جولات كل جولة 3 دقائق، والتحكيم على الضربات النظيفة والسيطرة."],["لياقة ساقين","لياقة الساقين","تدريب الساقين بالقفز على الحبل والجري أساس قوة الركلات وتحمل جولات النزال كاملة."]],"quiz":[["الكيك بوكسينج بيجمع اللكم مع إيه؟","الركل"],["الركلة الدائرية بتضرب بإيه؟","الساق"],["الركلة الأمامية هدفها الحفاظ على إيه؟","المسافة"],["صد الركلة بيكون برفع إيه؟","الساق"],["سلسلة الضربات المخططة اسمها إيه؟","كومبو"],["النزال غالباً كام جولة؟","3"],["كل جولة كام دقيقة؟","3"],["واقي الأسنان في التدريب يعتبر إيه؟","أساسي"],["قراءة حركة إيه بتساعد صد الركلة؟","الورك"],["القفز على الحبل بيقوي إيه؟","الساقين"]]};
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
else root.AimioBrazilianjiujitsu = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"brazilianjiujitsu","name":"الجيو جيتسو البرازيلي","trigger":"الجيو جيتسو البرازيلي","emoji":"🥋","intro":"أهلاً بيك في الجيو جيتسو البرازيلي، فن قتالي أرضي بيستخدم الرافعة والتقنية عشان الأصغر يقدر يسيطر على الأكبر ويخضعه بخنق أو قفل مفصل. هنتعلم الجارد والتمرير والإخضاع والاستسلام بالطبطبة.","calcExample":"مثال حسابي: لو اتمرنت 4 حصص في الأسبوع وكل حصة 90 دقيقة، يبقى مجموعك 4×90=360 دقيقة يعني 6 ساعات.","concepts":[["وضع جارد","الجارد","الجارد وضع اللاعب على ضهره ورجليه حوالين الخصم للسيطرة، وهو قلب اللعب الأرضي كله."],["تمرير جارد","تمرير الجارد","تمرير الجارد تجاوز رجلين الخصم للوصول لوضع سيطرة جانبي، وبيحتاج ضغطاً وصبراً وتوازناً."],["خنق مثلث","خنق المثلث","خنق المثلث لف الرجلين حوالين رقبة الخصم وذراعه، وبيتدرّب ببطء وطبطبة فورية عند الإحساس."],["قفل ذراع","قفل الذراع","قفل الذراع مد ذراع الخصم عكس مفصل الكوع، والطبطبة قبل الألم قاعدة أمان لا تُكسر."],["طبطبة استسلام","الطبطبة","الطبطبة على جسم الخصم أو الأرض إشارة استسلام فورية، والاستمرار بعدها ممنوع تماماً."],["بدلة جي","بدلة الجي","بدلة الجي قماش سميك بيتمسك من الياقة والأكمام للخنق والسيطرة، وفيه لعب من غير بدلة كمان."],["وضع ماونت","الماونت","الماونت جلوس على صدر الخصم وهو على ضهره، وهو وضع سيطرة قوي جداً في النقاط والهجوم."],["أحزمة الجيو جيتسو","الأحزمة","الأحزمة أبيض وأزرق وبنفسجي وبني وأسود، والترقية بطيئة وبتاخد سنين من التدريب المنتظم."]],"quiz":[["الجيو جيتسو البرازيلي لعبه الأساسي فين؟","الأرض"],["الوضع على الضهر بالرجلين حوالين الخصم اسمه إيه؟","جارد"],["تجاوز رجلين الخصم اسمه تمرير إيه؟","الجارد"],["خنق الرجلين حوالين الرقبة اسمه إيه؟","المثلث"],["إشارة الاستسلام اسمها إيه؟","طبطبة"],["البدلة السميكة اسمها إيه؟","جي"],["الجلوس على صدر الخصم اسمه إيه؟","ماونت"],["أول حزام لونه إيه؟","أبيض"],["أعلى حزام لونه إيه؟","أسود"],["قفل الذراع بيضغط على مفصل إيه؟","الكوع"]]};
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
else root.AimioDroneracing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"droneracing","name":"سباق الدرون","trigger":"سباق الدرون","emoji":"🚁","intro":"أهلاً بيك في سباق الدرون، سباقات طائرات صغيرة بدون طيار بيقودها اللاعب بنظارة واقع افتراضي من منظور الطائرة نفسها عبر بوابات مضيئة. هنتعلم وضع الأكرو والبطاريات وبوابات المسار وقواعد الأمان.","calcExample":"مثال حسابي: لو لفة المسار 20 ثانية والسباق 5 لفات، يبقى زمنك من غير أخطاء 5×20=100 ثانية.","concepts":[["منظور أول","القيادة بالمنظور الأول","اللاعب لابس نظارة بتعرض كاميرا الدرون مباشرة، فبيحس إنه قاعد جوه الطائرة وهي بتطير."],["وضع أكرو","وضع الأكرو","وضع الأكرو تحكم يدوي كامل من غير تثبيت تلقائي، وهو وضع السباقات الاحترافية والحركات البهلوانية."],["بوابات مضيئة","بوابات المسار","المسار بوابات وأعلام مضيئة لازم الدرون تعدي منها بترتيب محدد، وتفويت بوابة بيكلف وقتاً أو إقصاء."],["بطارية ليثيوم","بطاريات الليثيوم","بطاريات السباق ليثيوم خفيفة قوية وبتخلص في دقائق، وشحنها وتخزينها له قواعد أمان صارمة."],["مراوح صغيرة","المراوح والمحركات","المراوح الصغيرة بتلف بسرعة هائلة، ولمسها وهي شغالة خطر فالتعامل بيكون والبطارية مفصولة."],["محاكي طيران","التدريب بالمحاكي","المحاكي على الكمبيوتر بيعلّم التحكم من غير تحطيم درون حقيقية، وهو بداية كل متسابق جاد."],["منطقة أمان","منطقة الأمان","المتفرجون ورا شبك حماية والطيارون في منطقة منفصلة، وممنوع الطيران فوق الناس أبداً."],["إصلاح سريع","الإصلاح بين الجولات","التحطم جزء من السباق، والمتسابق الشاطر بيبدل مروحة أو ذراعاً مكسورة في دقائق بين الجولات."]],"quiz":[["اللاعب بيقود الدرون بإيه على عينه؟","نظارة"],["الكاميرا بتعرض منظور مين؟","الطائرة"],["وضع التحكم اليدوي الكامل اسمه إيه؟","أكرو"],["الدرون لازم تعدي من إيه بترتيب؟","بوابات"],["بطاريات السباق نوعها إيه؟","ليثيوم"],["التدريب الآمن بيكون على إيه؟","المحاكي"],["المتفرجون ورا إيه؟","شبك"],["الطيران فوق الناس يعتبر إيه؟","ممنوع"],["لمس المراوح وهي شغالة يعتبر إيه؟","خطر"],["تفويت بوابة ممكن يكلف إيه؟","إقصاء"]]};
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
else root.AimioCivilengineer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"civilengineer","name":"المهندس المدني","trigger":"مهنة المهندس المدني","emoji":"🏗️","intro":"المهندس المدني بيصمم ويشرف على تنفيذ المباني والكباري والطرق وشبكات المية والصرف، وبيتأكد إن المنشأ آمن ويتحمل الأحمال.","calcExample":"لو عمود بيتحمل حمل 60 طن وعدد الأعمدة 4، يبقى الحمل الكلي التقريبي 60 × 4 = 240 طن.","concepts":[["الأحمال","الأحمال على المنشأ","الأحمال هي القوى اللي بيتحملها المبنى زي وزن الخرسانة والحديد والأثاث والناس والرياح."],["الخرسانة المسلحة","الخرسانة والحديد مع بعض","الخرسانة قوية في الضغط والحديد قوي في الشد، وعشان كده بيكملوا بعض في الخرسانة المسلحة."],["الأساسات","الأساسات بتنقل الحمل للتربة","الأساسات بتنقل وزن المبنى للتربة، ونوعها بيختلف حسب قوة التربة وارتفاع المبنى."],["التربة","فحص التربة قبل البناء","فحص التربة بيحدد قدرة تحملها وعمق المية الجوفية قبل اختيار الأساسات."],["الكباري","الكباري بتعبر العوائق","الكوبري بينقل الطريق فوق نهر أو طريق تاني، وتصميمه بيراعي الأحمال والاهتزاز والتمدد."],["الصرف الصحي","شبكات الصرف الصحي","شبكات الصرف بتجمع مية الصرف وتنقلها لمحطات المعالجة بعيد عن البيوت."],["المخططات","قراءة المخططات الهندسية","المخططات بتوضح الأبعاد والتفاصيل، والمهندس بيقارن التنفيذ بيها في الموقع."],["السلامة بالموقع","سلامة موقع الإنشاء","الخوذة والحذاء الواقي والسقالات الآمنة أساسيات لحماية العمال في موقع البناء."]],"quiz":[["الخرسانة قوية في إيه؟","الضغط"],["الحديد قوي في إيه؟","الشد"],["إيه اللي بينقل وزن المبنى للتربة؟","الأساسات"],["فحص إيه بيحدد قدرة التحمل قبل البناء؟","التربة"],["الكوبري بيعدي فوق إيه؟","نهر أو طريق"],["الصرف الصحي بيروح فين؟","محطات المعالجة"],["المخططات بتوضح إيه؟","الأبعاد والتفاصيل"],["إيه بيلبسه العامل لحماية راسه؟","الخوذة"],["حمل 50 طن على 3 أعمدة يساوي كام؟","150 طن"],["مين بيشرف على تنفيذ المباني والكباري؟","المهندس المدني"]]};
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
else root.AimioLawyer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"lawyer","name":"المحامي","trigger":"مهنة المحاماة","emoji":"⚖️","intro":"المحامي بيمثل موكليه قدام المحاكم وبيقدم استشارات قانونية وبيكتب العقود والمذكرات، ودي توعية عامة مش استشارة قانونية لحالة معينة.","calcExample":"لو محامي عنده 12 قضية وخلص 5، يبقى فاضل 12 − 5 = 7 قضايا.","concepts":[["التوكيل","التوكيل للمحامي","التوكيل مستند رسمي بيفوض المحامي يمثل الموكل في إجراءات محددة."],["المذكرة","المذكرة القانونية","المذكرة شرح مكتوب لوقائع القضية والأسانيد القانونية بيقدمه المحامي للمحكمة."],["العقد","صياغة العقود","العقد اتفاق ملزم بين طرفين، وصياغته الواضحة بتقلل النزاعات بعدين."],["الدعوى","رفع الدعوى","الدعوى طلب رسمي للمحكمة للفصل في نزاع، وليها إجراءات ومواعيد محددة."],["الأدلة","الأدلة في القضية","الأدلة ممكن تكون مستندات أو شهود أو خبرة فنية، والمحكمة بتوزن قيمتها."],["المرافعة","المرافعة قدام المحكمة","المرافعة عرض شفهي من المحامي لشرح قضيته والرد على الطرف التاني."],["الاستئناف","الاستئناف على الحكم","الاستئناف طعن على حكم محكمة أول درجة قدام محكمة أعلى في ميعاد قانوني."],["سرية الموكل","سرية معلومات الموكل","المحامي ملتزم يحافظ على سرية معلومات موكله وما يفشيهاش."]],"quiz":[["المستند اللي بيفوض المحامي اسمه إيه؟","التوكيل"],["الشرح المكتوب للمحكمة اسمه إيه؟","المذكرة"],["الاتفاق الملزم بين طرفين اسمه إيه؟","العقد"],["الطلب الرسمي للمحكمة اسمه إيه؟","الدعوى"],["الشهود والمستندات من إيه؟","الأدلة"],["العرض الشفهي للمحامي اسمه إيه؟","المرافعة"],["الطعن على حكم أول درجة اسمه إيه؟","الاستئناف"],["المحامي لازم يحافظ على إيه؟","سرية الموكل"],["12 قضية خلص 5 يفضل كام؟","7"],["مين بيمثل الموكل قدام المحكمة؟","المحامي"]]};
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
else root.AimioJudgeawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"judgeawareness","name":"القاضي (توعية)","trigger":"مهنة القاضي توعية","emoji":"👨‍⚖️","intro":"القاضي بيفصل في النزاعات وبيصدر الأحكام بناء على القانون والأدلة، ودي توعية عامة عن دور القضاء مش رأي في أي قضية.","calcExample":"لو محكمة نظرت 40 قضية في 5 أيام بالتساوي، يبقى المعدل 40 ÷ 5 = 8 قضايا في اليوم.","concepts":[["الحياد","حياد القاضي","القاضي لازم يكون محايد وما ينحازش لأي طرف في القضية."],["الحكم","إصدار الحكم","الحكم قرار المحكمة النهائي في النزاع، وبيكون مسبب بأسباب قانونية."],["الأدلة","تقدير الأدلة","القاضي بيقدر الأدلة المعروضة وبيبني حكمه عليها وعلى القانون."],["الجلسة","جلسة المحاكمة","الجلسة موعد رسمي بيسمع فيه القاضي الأطراف والشهود والمرافعات."],["الخبرة","الخبير الفني","المحكمة ممكن تستعين بخبير فني في مسائل متخصصة زي الطب أو الهندسة."],["الدرجات","درجات التقاضي","القضاء له درجات، والحكم ممكن يطعن عليه قدام درجة أعلى حسب القانون."],["تنفيذ الحكم","تنفيذ الأحكام","تنفيذ الحكم بيتم بجهات مختصة بعد ما الحكم يبقى واجب النفاذ."],["استقلال القضاء","استقلال القضاء","استقلال القضاء معناه إن القاضي بيحكم بالقانون من غير ضغط من أي جهة."]],"quiz":[["القاضي لازم يكون إيه بين الطرفين؟","محايد"],["قرار المحكمة في النزاع اسمه إيه؟","الحكم"],["القاضي بيبني حكمه على القانون وإيه؟","الأدلة"],["الموعد الرسمي لسماع الأطراف اسمه إيه؟","الجلسة"],["مين بيساعد المحكمة في المسائل الفنية؟","الخبير"],["الطعن بيكون قدام درجة إيه؟","أعلى"],["الحكم بيتنفذ لما يبقى إيه؟","واجب النفاذ"],["القاضي بيحكم من غير إيه؟","ضغط"],["40 قضية في 5 أيام المعدل كام؟","8"],["مين بيفصل في النزاعات؟","القاضي"]]};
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
else root.AimioPharmacist = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"pharmacist","name":"الصيدلي","trigger":"مهنة الصيدلي","emoji":"💊","intro":"الصيدلي بيصرف الأدوية وبيشرح طريقة استعمالها وبيتابع تفاعلاتها، ودي توعية عامة مش بديل عن استشارة الطبيب أو الصيدلي المختص.","calcExample":"لو علبة فيها 30 قرص والمريض بياخد قرصين في اليوم حسب الروشتة، يبقى العلبة تكفي 30 ÷ 2 = 15 يوم.","concepts":[["الروشتة","قراءة الروشتة","الروشتة وصفة الطبيب، والصيدلي بيتأكد من الدوا والجرعة قبل الصرف."],["الجرعة","الجرعة الصحيحة","الجرعة هي كمية الدوا في المرة وعدد المرات، ولازم الالتزام بتعليمات الطبيب."],["التفاعلات","تفاعلات الأدوية","بعض الأدوية بتتفاعل مع بعض أو مع أكل معين، والصيدلي بينبه لكده."],["تاريخ الصلاحية","تاريخ صلاحية الدوا","ما ينفعش استعمال دوا منتهي الصلاحية، ولازم التأكد من التاريخ على العلبة."],["التخزين","تخزين الأدوية","أدوية كتير بتتخزن بعيد عن الحرارة والرطوبة، وبعضها بيحتاج تلاجة حسب النشرة."],["النشرة","نشرة الدوا","نشرة الدوا فيها طريقة الاستعمال والتحذيرات والآثار الجانبية المحتملة."],["البديل","البديل الدوائي","البديل فيه نفس المادة الفعالة بتركيز مماثل، والصيدلي بيشرح الفرق للمريض."],["المضاد الحيوي","المضادات الحيوية توعية","المضاد الحيوي بيتصرف بوصفة طبية، ووقف العلاج بدري ممكن يضر."]],"quiz":[["وصفة الطبيب اسمها إيه؟","الروشتة"],["كمية الدوا في المرة اسمها إيه؟","الجرعة"],["بعض الأدوية بتتفاعل مع إيه؟","أدوية أو أكل"],["ما ينفعش استعمال دوا إيه؟","منتهي الصلاحية"],["الأدوية بتتخزن بعيد عن إيه؟","الحرارة والرطوبة"],["التحذيرات موجودة في إيه؟","نشرة الدوا"],["البديل فيه نفس إيه؟","المادة الفعالة"],["المضاد الحيوي بيتصرف بإيه؟","وصفة طبية"],["30 قرص بمعدل قرصين يوميا يكفي كام يوم؟","15"],["مين بيصرف الدوا ويشرح استعماله؟","الصيدلي"]]};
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
else root.AimioNurse = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"nurse","name":"الممرض","trigger":"مهنة التمريض","emoji":"🩺","intro":"الممرض بيرعى المرضى وبيتابع العلامات الحيوية وبيدي العلاج الموصوف وبيساعد في التعافي، ودي توعية عامة مش تشخيص أو علاج.","calcExample":"لو ممرض بيتابع 6 مرضى وكل مريض محتاج قياسين في الوردية، يبقى مجموع القياسات 6 × 2 = 12 قياس.","concepts":[["العلامات الحيوية","العلامات الحيوية","العلامات الحيوية تشمل الحرارة والنبض والضغط ومعدل التنفس وتشبع الأكسجين."],["الحقن","إعطاء الحقن بأمان","الحقن بيتم بسرنجة معقمة لمرة واحدة وبطريقة آمنة للتخلص منها."],["الجرح","العناية بالجروح","تنضيف الجرح وتغيير الغيار بانتظام بيقلل خطر العدوى."],["العدوى","مكافحة العدوى","غسل الإيدين ولبس الجوانتي من أهم وسائل منع انتقال العدوى."],["الملف الطبي","تسجيل حالة المريض","الممرض بيسجل القياسات والعلاج في ملف المريض عشان الفريق الطبي يتابع."],["المحاليل","المحاليل الوريدية","المحلول الوريدي بيدي سوائل أو أدوية عن طريق الوريد بمعدل محسوب."],["التعافي","دعم تعافي المريض","تشجيع المريض على الحركة والتنفس العميق بعد العمليات بيساعد التعافي حسب تعليمات الطبيب."],["الوردية","تسليم الوردية","تسليم الوردية نقل معلومات المرضى من فريق التمريض للفريق اللي بعده."]],"quiz":[["الحرارة والنبض والضغط من إيه؟","العلامات الحيوية"],["السرنجة بتستعمل كام مرة؟","مرة واحدة"],["تغيير الغيار بيقلل خطر إيه؟","العدوى"],["أهم وسيلة لمنع العدوى إيه؟","غسل الإيدين"],["القياسات بتتسجل في إيه؟","ملف المريض"],["المحلول الوريدي بيدخل عن طريق إيه؟","الوريد"],["الحركة بعد العملية بتساعد إيه؟","التعافي"],["نقل المعلومات بين الفرق اسمه إيه؟","تسليم الوردية"],["6 مرضى في قياسين يساوي كام؟","12"],["مين بيتابع العلامات الحيوية؟","الممرض"]]};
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
else root.AimioVeterinarian = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"veterinarian","name":"الطبيب البيطري","trigger":"مهنة الطبيب البيطري","emoji":"🐾","intro":"الطبيب البيطري بيعالج الحيوانات وبيتابع صحتها وتطعيماتها وبيحمي صحة الإنسان من الأمراض المشتركة، ودي توعية عامة.","calcExample":"لو عيادة طعمت 24 قطة في 4 أيام بالتساوي، يبقى المعدل 24 ÷ 4 = 6 قطط في اليوم.","concepts":[["التطعيم","تطعيم الحيوانات","التطعيم بيحمي الحيوان من أمراض خطيرة زي السعار والبارفو حسب جدول الطبيب."],["السعار","مرض السعار توعية","السعار مرض فيروسي خطير بينتقل بعضة حيوان مصاب، والتطعيم أهم وسيلة وقاية."],["الفحص الدوري","فحص الحيوان الدوري","الفحص الدوري بيكشف مشاكل الأسنان والوزن والقلب بدري."],["التغذية الحيوانية","تغذية الحيوان","كل حيوان له احتياجات غذائية مختلفة حسب نوعه وعمره ووزنه."],["التعقيم","تعقيم الحيوانات الأليفة","التعقيم عملية جراحية بتمنع التكاثر وبتقلل مشاكل صحية وسلوكية معينة."],["الأمراض المشتركة","أمراض مشتركة بين الإنسان والحيوان","بعض الأمراض بتنتقل بين الحيوان والإنسان، والنظافة والتطعيم بيقللوا الخطر."],["الطفيليات","الطفيليات الخارجية والداخلية","البراغيث والديدان طفيليات بتضر الحيوان وبتحتاج وقاية دورية."],["سلامة الغذاء","فحص اللحوم والألبان","البيطري بيفحص الحيوانات والمنتجات الحيوانية لحماية غذاء الإنسان."]],"quiz":[["التطعيم بيحمي من مرض خطير زي إيه؟","السعار"],["السعار بينتقل بإيه؟","عضة حيوان مصاب"],["الفحص الدوري بيكشف المشاكل إمتى؟","بدري"],["احتياجات الغذاء بتختلف حسب إيه؟","النوع والعمر والوزن"],["التعقيم بيمنع إيه؟","التكاثر"],["الأمراض اللي بتنتقل بين الحيوان والإنسان اسمها إيه؟","مشتركة"],["البراغيث والديدان من إيه؟","الطفيليات"],["البيطري بيفحص اللحوم لحماية إيه؟","غذاء الإنسان"],["24 قطة في 4 أيام المعدل كام؟","6"],["مين بيعالج الحيوانات؟","الطبيب البيطري"]]};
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
else root.AimioTeacher = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"teacher","name":"المعلم","trigger":"مهنة المعلم","emoji":"📚","intro":"المعلم بيشرح الدروس وبيقيم الطلاب وبيبني مهاراتهم وشخصيتهم جوه الفصل وبراه.","calcExample":"لو فصل فيه 36 طالب واتقسموا مجموعات من 6، يبقى عدد المجموعات 36 ÷ 6 = 6 مجموعات.","concepts":[["خطة الدرس","خطة الدرس","خطة الدرس بتحدد الأهداف والأنشطة والوسائل قبل دخول الفصل."],["الأهداف التعليمية","أهداف التعلم","هدف الدرس بيوصف اللي الطالب هيقدر يعمله بعد الدرس."],["التقويم","تقويم الطلاب","التقويم قياس فهم الطلاب بأسئلة وواجبات واختبارات."],["الفروق الفردية","مراعاة الفروق الفردية","الطلاب بيختلفوا في سرعة الفهم، والمعلم بينوع الشرح والأنشطة."],["إدارة الفصل","إدارة الفصل الدراسي","إدارة الفصل تنظيم الوقت والقواعد عشان التعلم يمشي بهدوء."],["الوسائل التعليمية","الوسائل والأنشطة","الصور والتجارب والخرائط وسائل بتقرب المعلومة للطالب."],["التغذية الراجعة","التغذية الراجعة","تعليق المعلم على شغل الطالب بيوريه نقاط القوة واللي محتاج تحسين."],["التعلم النشط","التعلم بالمشاركة","التعلم النشط بيخلي الطالب يشارك ويناقش ويحل بدل ما يسمع بس."]],"quiz":[["المعلم بيحضر إيه قبل الفصل؟","خطة الدرس"],["هدف الدرس بيوصف قدرة مين؟","الطالب"],["قياس فهم الطلاب اسمه إيه؟","التقويم"],["الطلاب بيختلفوا في إيه؟","سرعة الفهم"],["تنظيم وقت الفصل اسمه إيه؟","إدارة الفصل"],["الصور والتجارب من إيه؟","الوسائل التعليمية"],["تعليق المعلم على الشغل اسمه إيه؟","التغذية الراجعة"],["التعلم النشط بيخلي الطالب إيه؟","يشارك"],["36 طالب في مجموعات 6 يساوي كام مجموعة؟","6"],["مين بيشرح الدروس؟","المعلم"]]};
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
else root.AimioProfessor = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"professor","name":"الأستاذ الجامعي","trigger":"مهنة الأستاذ الجامعي","emoji":"🎓","intro":"الأستاذ الجامعي بيدرس لطلاب الجامعة وبيعمل أبحاث علمية وبيشرف على رسائل الماجستير والدكتوراه.","calcExample":"لو أستاذ بيشرف على 9 رسائل وخلصت 4، يبقى فاضل 9 − 4 = 5 رسائل.","concepts":[["المحاضرة","المحاضرة الجامعية","المحاضرة شرح متخصص لموضوع في مقرر جامعي قدام الطلاب."],["البحث العلمي","البحث والنشر","البحث العلمي دراسة منظمة لسؤال، ونتايجه بتتنشر في مجلات محكمة."],["الرسالة","الإشراف على الرسائل","الأستاذ بيشرف على رسالة الطالب وبيوجهه في المنهج والكتابة."],["المقرر","توصيف المقرر","توصيف المقرر بيحدد الموضوعات والأهداف وطريقة التقييم."],["المنهجية","منهجية البحث","المنهجية طريقة جمع البيانات وتحليلها للإجابة عن سؤال البحث."],["المؤتمر العلمي","المؤتمرات العلمية","المؤتمرات بتجمع الباحثين لعرض النتايج وتبادل الخبرات."],["الترقية","الترقية الأكاديمية","الترقية لدرجة أعلى بتعتمد على الأبحاث والتدريس وخدمة الجامعة."],["أخلاقيات البحث","أمانة البحث العلمي","نسب كلام غيرك لنفسك سرقة علمية، ولازم توثيق المصادر."]],"quiz":[["الشرح المتخصص في الجامعة اسمه إيه؟","المحاضرة"],["نتايج البحث بتتنشر في مجلات إيه؟","محكمة"],["الأستاذ بيشرف على إيه؟","الرسائل"],["توصيف المقرر بيحدد إيه؟","الموضوعات والأهداف"],["طريقة جمع البيانات اسمها إيه؟","المنهجية"],["الباحثين بيتقابلوا في إيه؟","المؤتمرات"],["الترقية بتعتمد على الأبحاث وإيه؟","التدريس"],["نسب كلام غيرك لنفسك اسمه إيه؟","سرقة علمية"],["9 رسائل خلصت 4 يفضل كام؟","5"],["مين بيدرس في الجامعة؟","الأستاذ الجامعي"]]};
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
else root.AimioFilmdirector = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"filmdirector","name":"المخرج","trigger":"مهنة المخرج السينمائي","emoji":"🎬","intro":"المخرج بيقود العمل الفني وبيحول السيناريو لصورة وصوت وأداء، وبيختار زوايا الكاميرا وإيقاع المشاهد.","calcExample":"لو فيلم 90 دقيقة واتصور في 30 يوم، يبقى المعدل 90 ÷ 30 = 3 دقائق جاهزة في اليوم.","concepts":[["السيناريو","قراءة السيناريو","المخرج بيحلل السيناريو ويقسمه لمشاهد ولقطات قبل التصوير."],["اللقطة","اللقطة السينمائية","اللقطة تصوير متواصل من غير قطع، وحجمها بيختلف من قريبة لعامة."],["الميزانسين","ترتيب عناصر المشهد","الميزانسين ترتيب الممثلين والديكور والإضاءة جوه الكادر."],["الأداء","توجيه الممثلين","المخرج بيوجه أداء الممثلين عشان المشاعر توصل صح."],["الستوري بورد","لوحات القصة المصورة","الستوري بورد رسم تخطيطي للقطات قبل تنفيذها."],["المونتاج","المونتاج وترتيب اللقطات","المونتاج ترتيب اللقطات المصورة لبناء إيقاع وحكاية الفيلم."],["الإضاءة السينمائية","إضاءة المشهد","الإضاءة بتخلق جو المشهد وبتوجه عين المشاهد."],["الاستمرارية","استمرارية المشاهد","الاستمرارية ثبات الملابس والأشياء بين اللقطات المتتالية."]],"quiz":[["المخرج بيحول إيه لصورة؟","السيناريو"],["التصوير المتواصل من غير قطع اسمه إيه؟","اللقطة"],["ترتيب العناصر جوه الكادر اسمه إيه؟","الميزانسين"],["المخرج بيوجه أداء مين؟","الممثلين"],["رسم اللقطات قبل التنفيذ اسمه إيه؟","الستوري بورد"],["ترتيب اللقطات اسمه إيه؟","المونتاج"],["الإضاءة بتخلق إيه للمشهد؟","الجو"],["ثبات الملابس بين اللقطات اسمه إيه؟","الاستمرارية"],["90 دقيقة في 30 يوم المعدل كام؟","3"],["مين بيقود العمل الفني؟","المخرج"]]};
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
else root.AimioActor = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"actor","name":"الممثل","trigger":"مهنة التمثيل","emoji":"🎭","intro":"الممثل بيجسد شخصية في مسرح أو سينما أو تلفزيون بصوته وجسمه ومشاعره حسب النص وتوجيه المخرج.","calcExample":"لو مسرحية فيها 12 مشهد والممثل ظاهر في 9، يبقى غايب عن 12 − 9 = 3 مشاهد.","concepts":[["الشخصية","بناء الشخصية","الممثل بيدرس خلفية الشخصية ودوافعها قبل ما يجسدها."],["النص","حفظ النص وفهمه","حفظ الحوار خطوة، وفهم معناه وهدف كل جملة خطوة أهم."],["البروفة","البروفات قبل العرض","البروفة تدريب جماعي على المشاهد قبل العرض أو التصوير."],["لغة الجسم","لغة جسم الممثل","حركة الجسم وتعبير الوش بيوصلوا مشاعر من غير كلام."],["الصوت التمثيلي","صوت الممثل","التحكم في نبرة الصوت وسرعته بيغير إحساس المشهد."],["الارتجال","الارتجال في التمثيل","الارتجال أداء من غير نص محفوظ اعتمادا على الموقف."],["الكاستنج","اختيار الممثلين","الكاستنج اختيار الممثل المناسب لكل دور بتجارب أداء."],["التركيز","تركيز الممثل","الممثل بيحافظ على تركيزه في الشخصية رغم الكاميرات والجمهور."]],"quiz":[["الممثل بيدرس دوافع إيه؟","الشخصية"],["حفظ الحوار وفهم إيه؟","معناه"],["التدريب قبل العرض اسمه إيه؟","البروفة"],["حركة الجسم بتوصل إيه؟","مشاعر"],["التحكم في نبرة إيه بيغير الإحساس؟","الصوت"],["الأداء من غير نص اسمه إيه؟","الارتجال"],["اختيار الممثل للدور اسمه إيه؟","الكاستنج"],["الممثل بيحافظ على إيه؟","التركيز"],["12 مشهد ظهر في 9 غاب عن كام؟","3"],["مين بيجسد الشخصية؟","الممثل"]]};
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
else root.AimioScreenwriter = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"screenwriter","name":"كاتب السيناريو","trigger":"مهنة كاتب السيناريو","emoji":"✍️","intro":"كاتب السيناريو بيكتب قصة الفيلم أو المسلسل في مشاهد وحوار ووصف للصورة يقدر فريق التصوير ينفذه.","calcExample":"لو مسلسل 30 حلقة وكل حلقة 40 دقيقة، يبقى المجموع 30 × 40 = 1200 دقيقة.","concepts":[["الحبكة","حبكة القصة","الحبكة تسلسل الأحداث وعلاقة السبب بالنتيجة في القصة."],["الشخصيات الدرامية","بناء الشخصيات","الشخصية الدرامية لها هدف وعيب وصراع بيحرك الأحداث."],["الحوار","كتابة الحوار","الحوار الجيد بيكشف الشخصية وبيدفع القصة لقدام من غير شرح زايد."],["المشهد","المشهد في السيناريو","المشهد وحدة مكان وزمان واحدة، وبيتغير لما المكان أو الزمان يتغير."],["الصراع","الصراع الدرامي","الصراع تعارض رغبات أو قوى، وهو محرك الدراما الأساسي."],["المعالجة","معالجة القصة","المعالجة ملخص مفصل للقصة قبل كتابة السيناريو الكامل."],["الذروة","ذروة الأحداث","الذروة أعلى نقطة توتر قبل الحل والنهاية."],["النهاية","نهاية القصة","النهاية بتحل الصراع الرئيسي وبتقفل خطوط القصة المهمة."]],"quiz":[["تسلسل الأحداث اسمه إيه؟","الحبكة"],["الشخصية لها هدف وإيه؟","صراع"],["الحوار الجيد بيكشف إيه؟","الشخصية"],["وحدة المكان والزمان اسمها إيه؟","المشهد"],["محرك الدراما الأساسي إيه؟","الصراع"],["ملخص القصة قبل السيناريو اسمه إيه؟","المعالجة"],["أعلى نقطة توتر اسمها إيه؟","الذروة"],["النهاية بتحل إيه؟","الصراع الرئيسي"],["30 حلقة في 40 دقيقة يساوي كام؟","1200"],["مين بيكتب مشاهد الفيلم؟","كاتب السيناريو"]]};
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
else root.AimioAutomechanic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"automechanic","name":"ميكانيكي السيارات","trigger":"مهنة ميكانيكي السيارات","emoji":"🔧","intro":"ميكانيكي السيارات بيشخص أعطال المحرك والفرامل والتعليق وبيصلحها وبيعمل صيانة دورية للعربية.","calcExample":"لو عربية بتمشي 15000 كيلو في السنة والصيانة كل 5000، يبقى محتاجة 15000 ÷ 5000 = 3 صيانات في السنة.","concepts":[["المحرك","محرك العربية","المحرك بيحرق الوقود مع الهوا وبيحول الطاقة لحركة تدور العجل."],["زيت المحرك","زيت المحرك","زيت المحرك بيقلل الاحتكاك وبيبرد أجزاء المحرك، ولازم يتغير في ميعاده."],["الفرامل","فرامل العربية","الفرامل بتوقف العربية بالاحتكاك، وتيل الفرامل بيستهلك مع الوقت."],["البطارية","بطارية العربية","البطارية بتشغل المارش والأنظمة الكهربائية، والدينامو بيشحنها أثناء المشي."],["ناقل الحركة","الفتيس وناقل الحركة","ناقل الحركة بينقل قوة المحرك للعجل بسرعات مختلفة."],["التعليق","نظام التعليق","المساعدين والسوست بيمتصوا صدمات الطريق وبيثبتوا العربية."],["التشخيص بالكمبيوتر","جهاز كشف الأعطال","جهاز التشخيص بيقرأ أكواد أعطال حساسات العربية الإلكترونية."],["الإطارات","ضغط الإطارات","ضغط الهوا الصح في الكاوتش بيحسن الثبات وبيقلل استهلاك الوقود."]],"quiz":[["المحرك بيحرق الوقود مع إيه؟","الهوا"],["الزيت بيقلل إيه في المحرك؟","الاحتكاك"],["الفرامل بتوقف العربية بإيه؟","الاحتكاك"],["مين بيشحن البطارية أثناء المشي؟","الدينامو"],["الفتيس بينقل إيه للعجل؟","قوة المحرك"],["المساعدين بيمتصوا إيه؟","صدمات الطريق"],["جهاز التشخيص بيقرأ إيه؟","أكواد الأعطال"],["ضغط الكاوتش الصح بيقلل استهلاك إيه؟","الوقود"],["15000 على 5000 يساوي كام صيانة؟","3"],["مين بيصلح أعطال العربية؟","الميكانيكي"]]};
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
else root.AimioTailor = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"tailor","name":"الخياط","trigger":"مهنة الخياطة المهنية","emoji":"🧵","intro":"الخياط بياخد مقاسات الزبون وبيقص القماش وبيخيطه هدوم على المقاس أو بيصلح ويضيق الملابس الجاهزة.","calcExample":"لو قطعة قماش 3 متر والفستان محتاج مترين ونص، يبقى الباقي 3 − 2.5 = 0.5 متر.","concepts":[["المقاسات","أخذ المقاسات","المقاسات الدقيقة بمازورة الخياطة أساس الهدوم المظبوطة على الجسم."],["الباترون","باترون الخياطة","الباترون نموذج ورقي لقطع الهدوم بيترسم على القماش قبل القص."],["القص","قص القماش","قص القماش بيتم على خطوط الباترون مع ترك زيادة للخياطة."],["ماكينة الخياطة","ماكينة الخياطة","الماكينة بتخيط بخيطين، واحد من الإبرة وواحد من المكوك."],["الغرزة","أنواع الغرز","الغرزة المستقيمة للخياطة الأساسية، والزجزاج لتنضيف الحواف."],["القماش","أنواع القماش","القطن والكتان والصوف والحرير خامات بتختلف في الملمس والعناية."],["التضييق","تضييق وتوسيع الهدوم","التضييق بيقلل مقاس الهدوم، والتوسيع بيحتاج قماش زيادة في الخياطة."],["الكي","كي الهدوم بعد الخياطة","الكي بعد الخياطة بيثبت الغرز وبيدي شكل نضيف للقطعة."]],"quiz":[["المقاسات بتتاخد بإيه؟","المازورة"],["النموذج الورقي اسمه إيه؟","الباترون"],["القص بيترك زيادة لإيه؟","الخياطة"],["الماكينة بتخيط بكام خيط؟","خيطين"],["غرزة تنضيف الحواف اسمها إيه؟","الزجزاج"],["القطن والكتان من إيه؟","القماش"],["التضييق بيقلل إيه؟","المقاس"],["الكي بيثبت إيه؟","الغرز"],["3 متر ناقص 2.5 يبقى كام؟","0.5 متر"],["مين بيخيط الهدوم على المقاس؟","الخياط"]]};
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
else root.AimioBarber = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"barber","name":"الحلاق","trigger":"مهنة الحلاقة","emoji":"💈","intro":"الحلاق بيقص الشعر وبيهذب الدقن وبيظبط شكل الزبون بأدوات نضيفة ومعقمة.","calcExample":"لو حلاق بيخدم 20 زبون في اليوم وكل زبون نص ساعة، يبقى الشغل 20 × 0.5 = 10 ساعات.","concepts":[["المقص","مقص الحلاقة","مقص الحلاقة حاد ومخصص لقص الشعر بدقة، ومختلف عن مقص القماش."],["ماكينة الحلاقة","ماكينة قص الشعر","ماكينة الشعر ليها أمشاط بدرجات بتحدد طول الشعر الباقي."],["الموس","الموس والحلاقة الناعمة","الموس بيدي حلاقة ناعمة، ولازم شفرة جديدة لكل زبون."],["التعقيم","تعقيم أدوات الحلاقة","تعقيم الأدوات بين كل زبون بيمنع انتقال العدوى الجلدية."],["التدريج","تدريج الشعر","التدريج انتقال ناعم من الشعر القصير تحت للأطول فوق."],["الدقن","تهذيب الدقن","تهذيب الدقن بيحدد خطوطها وبيوازن طولها مع شكل الوش."],["فروة الراس","صحة فروة الراس","القشرة والحكة علامات ممكن تحتاج عناية أو مراجعة طبيب جلدية."],["الصبغة","صبغ الشعر","صبغة الشعر بتغير لونه، واختبار الحساسية قبلها مهم."]],"quiz":[["مقص الحلاقة مخصص لقص إيه؟","الشعر"],["أمشاط الماكينة بتحدد إيه؟","طول الشعر"],["الشفرة لازم تكون إيه لكل زبون؟","جديدة"],["التعقيم بيمنع إيه؟","العدوى"],["الانتقال الناعم في طول الشعر اسمه إيه؟","التدريج"],["تهذيب الدقن بيوازنها مع شكل إيه؟","الوش"],["القشرة علامة في إيه؟","فروة الراس"],["قبل الصبغة لازم اختبار إيه؟","الحساسية"],["20 زبون في نص ساعة يساوي كام ساعة؟","10"],["مين بيقص الشعر ويهذب الدقن؟","الحلاق"]]};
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
else root.AimioChef = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"chef","name":"الشيف","trigger":"مهنة الشيف","emoji":"👨‍🍳","intro":"الشيف بيقود المطبخ وبيصمم قائمة الأكل وبيشرف على الطباخين وجودة الأطباق وسلامة الغذاء.","calcExample":"لو مطعم بيقدم 120 طبق في 4 ساعات بالتساوي، يبقى المعدل 120 ÷ 4 = 30 طبق في الساعة.","concepts":[["المنيو","تصميم قائمة الأكل","المنيو بيجمع أطباق متوازنة في الطعم والتكلفة وسرعة التحضير."],["الميز ان بلاس","تحضير المكونات قبل الطبخ","تجهيز المكونات مقطعة وموزونة قبل الطبخ بيسرع الشغل وبيقلل الغلط."],["سلامة الغذاء","سلامة الغذاء في المطبخ","فصل اللحوم النية عن الخضار وغسل الإيدين بيمنع التلوث."],["درجة الحرارة","حرارة الطبخ الآمنة","طبخ اللحوم لدرجة حرارة داخلية آمنة بيقتل البكتيريا الضارة."],["التذوق","تذوق وضبط الطعم","الشيف بيدوق الأكل وبيظبط الملح والحموضة قبل التقديم."],["التقديم","تقديم الطبق","شكل الطبق وترتيب عناصره بيأثر في انطباع الزبون."],["فريق المطبخ","أقسام المطبخ","المطبخ الكبير متقسم أقسام زي المشويات والحلويات والسلطات."],["الهدر","تقليل هدر الأكل","حساب الكميات وتدوير المكونات بأمان بيقلل هدر المطبخ."]],"quiz":[["قائمة الأكل اسمها إيه؟","المنيو"],["تجهيز المكونات قبل الطبخ اسمه إيه؟","الميز ان بلاس"],["فصل اللحوم عن الخضار بيمنع إيه؟","التلوث"],["الحرارة الآمنة بتقتل إيه؟","البكتيريا"],["الشيف بيظبط الملح وإيه؟","الحموضة"],["شكل الطبق بيأثر في إيه؟","انطباع الزبون"],["المشويات والحلويات من أقسام إيه؟","المطبخ"],["حساب الكميات بيقلل إيه؟","الهدر"],["120 طبق في 4 ساعات المعدل كام؟","30"],["مين بيقود المطبخ؟","الشيف"]]};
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
else root.AimioWaiter = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"waiter","name":"النادل","trigger":"مهنة النادل","emoji":"🍽️","intro":"النادل بيستقبل زباين المطعم وبياخد طلباتهم وبيقدم الأكل والمشروبات وبيتابع رضاهم عن الخدمة.","calcExample":"لو نادل مسؤول عن 8 ترابيزات وكل ترابيزة 4 زباين، يبقى بيخدم 8 × 4 = 32 زبون.","concepts":[["الاستقبال","استقبال الزباين","الترحيب والابتسامة أول انطباع عن المطعم."],["أخذ الطلب","تسجيل الطلب بدقة","النادل بيكتب الطلب وبيعيده على الزبون للتأكد من غير غلط."],["تقديم الأكل","تقديم الأطباق","الأطباق بتتقدم سخنة ومرتبة، وبأدوات نضيفة."],["حساسية الأكل","تنبيه حساسية الطعام","النادل بينقل للمطبخ أي حساسية أكل عند الزبون بدقة."],["الفاتورة","تقديم الفاتورة","الفاتورة بتوضح الأصناف والأسعار والخدمة والضريبة."],["الشكوى","التعامل مع شكاوى الزباين","الاستماع بهدوء والاعتذار وحل المشكلة بيحافظ على الزبون."],["ترتيب الترابيزة","تجهيز الترابيزة","الترابيزة بتتجهز بأطباق وأدوات ومنديل قبل جلوس الزباين."],["الخدمة السريعة","سرعة الخدمة","متابعة الترابيزات من غير إزعاج بتخلي الخدمة سريعة ومريحة."]],"quiz":[["أول انطباع عن المطعم من إيه؟","الاستقبال"],["النادل بيعيد الطلب على مين؟","الزبون"],["الأطباق بتتقدم إزاي؟","سخنة ومرتبة"],["حساسية الأكل بتتنقل لمين؟","المطبخ"],["الفاتورة بتوضح الأصناف وإيه؟","الأسعار"],["الشكوى بتتحل بالاستماع و إيه؟","الاعتذار"],["الترابيزة بتتجهز قبل إيه؟","جلوس الزباين"],["الخدمة السريعة من غير إيه؟","إزعاج"],["8 ترابيزات في 4 يساوي كام زبون؟","32"],["مين بيقدم الأكل في المطعم؟","النادل"]]};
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
else root.AimioTaxidriver = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"taxidriver","name":"سائق التاكسي","trigger":"مهنة سائق التاكسي","emoji":"🚕","intro":"سائق التاكسي بينقل الركاب بأمان وبيعرف الطرق والمختصرات وبيحسب الأجرة بالعداد أو الاتفاق.","calcExample":"لو مشوار 14 كيلو والأجرة 10 جنيه للكيلو، يبقى الحساب 14 × 10 = 140 جنيه.","concepts":[["العداد","عداد التاكسي","العداد بيحسب الأجرة حسب المسافة والوقت في مدن كتير."],["الطرق المختصرة","معرفة الطرق","معرفة الشوارع الجانبية بتساعد وقت الزحمة من غير مخالفات."],["السلامة","سلامة الركاب","حزام الأمان والسرعة القانونية بيحموا السائق والركاب."],["الصيانة اليومية","فحص العربية اليومي","فحص الكاوتش والزيت والمية قبل الشغل بيقلل الأعطال."],["الزحمة","التعامل مع الزحمة","تخطيط الطريق حسب وقت الذروة بيوفر وقت الراكب."],["الأمتعة","مساعدة الركاب في الشنط","مساعدة الراكب في شنطه جزء من خدمة التاكسي."],["الترخيص","رخصة القيادة المهنية","سائق التاكسي بيحتاج رخصة مهنية وتصاريح حسب القانون."],["الملاحة","تطبيقات الملاحة","تطبيقات الخرائط بتوضح الزحمة وأسرع طريق لحظيا."]],"quiz":[["العداد بيحسب الأجرة حسب إيه؟","المسافة والوقت"],["الطرق الجانبية بتساعد وقت إيه؟","الزحمة"],["حزام إيه بيحمي الركاب؟","الأمان"],["فحص الكاوتش والزيت بيقلل إيه؟","الأعطال"],["تخطيط الطريق حسب وقت إيه؟","الذروة"],["مساعدة الراكب في إيه جزء من الخدمة؟","الشنط"],["السائق بيحتاج رخصة إيه؟","مهنية"],["تطبيقات الخرائط بتوضح إيه؟","الزحمة"],["14 كيلو في 10 جنيه يساوي كام؟","140"],["مين بينقل ركاب التاكسي؟","السائق"]]};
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
else root.AimioPilot = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"pilot","name":"الطيار","trigger":"مهنة الطيار","emoji":"✈️","intro":"الطيار بيقود الطيارة وبيتابع الطقس والملاحة وبيتواصل مع برج المراقبة لسلامة الرحلة والركاب.","calcExample":"لو طيارة سرعتها 800 كيلو في الساعة وطارت 3 ساعات، يبقى قطعت 800 × 3 = 2400 كيلو.","concepts":[["قمرة القيادة","قمرة قيادة الطيارة","قمرة القيادة فيها عدادات وشاشات للسرعة والارتفاع والاتجاه."],["برج المراقبة","التواصل مع برج المراقبة","برج المراقبة بينظم الإقلاع والهبوط وحركة الطيارات حوالين المطار."],["الإقلاع","إقلاع الطيارة","الإقلاع بيحتاج سرعة كافية على المدرج عشان الجناح يولد رفع."],["الرفع","قوة الرفع على الجناح","الهوا اللي بيعدي على الجناح بيولد قوة رفع بتشيل الطيارة."],["الطقس الجوي","طقس الطيران","الطيار بيدرس الرياح والسحب والعواصف قبل الرحلة وأثناءها."],["الطيار الآلي","نظام الطيار الآلي","الطيار الآلي بيساعد في الحفاظ على الارتفاع والاتجاه، والطيار بيراقبه."],["الهبوط","هبوط الطيارة","الهبوط نزول تدريجي محسوب لحد لمس المدرج بأمان."],["قائمة الفحص","قائمة فحص قبل الطيران","قائمة الفحص خطوات مكتوبة للتأكد من سلامة أنظمة الطيارة قبل الإقلاع."]],"quiz":[["عدادات الطيارة موجودة في إيه؟","قمرة القيادة"],["مين بينظم الإقلاع والهبوط؟","برج المراقبة"],["الإقلاع بيحتاج سرعة على إيه؟","المدرج"],["الجناح بيولد قوة إيه؟","الرفع"],["الطيار بيدرس الرياح وإيه؟","السحب والعواصف"],["الطيار الآلي بيحافظ على إيه؟","الارتفاع والاتجاه"],["الهبوط بيخلص بلمس إيه؟","المدرج"],["خطوات السلامة المكتوبة اسمها إيه؟","قائمة الفحص"],["800 في 3 ساعات يساوي كام كيلو؟","2400"],["مين بيقود الطيارة؟","الطيار"]]};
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
else root.AimioFlightattendant = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"flightattendant","name":"مضيف الطيران","trigger":"مهنة مضيف الطيران","emoji":"🛫","intro":"مضيف الطيران بيستقبل الركاب وبيشرح تعليمات السلامة وبيقدم الخدمة وبيساعد في الطوارئ على الطيارة.","calcExample":"لو طيارة فيها 180 راكب و6 مضيفين، يبقى كل مضيف مسؤول عن 180 ÷ 6 = 30 راكب تقريبا.","concepts":[["تعليمات السلامة","شرح السلامة للركاب","المضيف بيشرح حزام الأمان ومخارج الطوارئ وسترة النجاة قبل الإقلاع."],["مخارج الطوارئ","مخارج طوارئ الطيارة","مخارج الطوارئ أبواب مخصصة للإخلاء السريع وقت الخطر."],["الخدمة على الطيارة","تقديم الأكل والمشروبات","المضيف بيقدم الوجبات والمشروبات حسب درجة الرحلة وطلب الراكب."],["الإسعافات الجوية","مساعدة راكب تعبان","المضيف مدرب على إسعافات أولية وبيبلغ قائد الطيارة عند الحاجة."],["الأمتعة اليدوية","شنط المقصورة","الشنط اليدوية بتتحط في الخزائن العلوية أو تحت الكرسي."],["الإخلاء","إخلاء الطيارة","الإخلاء السريع بيتم بزلاقات قابلة للنفخ عند أبواب الطوارئ."],["اللغات","لغات مضيف الطيران","معرفة لغات أجنبية بتساعد المضيف يخدم ركاب من بلاد مختلفة."],["فحص المقصورة","فحص المقصورة قبل الرحلة","المضيف بيفحص معدات السلامة والمقاعد قبل صعود الركاب."]],"quiz":[["المضيف بيشرح حزام إيه؟","الأمان"],["أبواب الإخلاء اسمها إيه؟","مخارج الطوارئ"],["المضيف بيقدم إيه للركاب؟","الوجبات والمشروبات"],["المضيف مدرب على إيه؟","إسعافات أولية"],["الشنط اليدوية بتتحط فين؟","الخزائن العلوية"],["الإخلاء بيتم بإيه؟","زلاقات قابلة للنفخ"],["اللغات بتساعد في خدمة مين؟","ركاب أجانب"],["المضيف بيفحص معدات إيه؟","السلامة"],["180 راكب على 6 مضيفين يساوي كام؟","30"],["مين بيخدم الركاب على الطيارة؟","مضيف الطيران"]]};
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
else root.AimioSailor = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sailor","name":"البحار","trigger":"مهنة البحار","emoji":"⚓","intro":"البحار بيشتغل على السفن في الملاحة والصيانة وربط الحبال وتحميل البضائع ومراقبة البحر.","calcExample":"لو سفينة سرعتها 20 عقدة ومشيت 5 ساعات، يبقى قطعت 20 × 5 = 100 ميل بحري.","concepts":[["العقدة البحرية","العقدة وحدة سرعة السفن","العقدة ميل بحري واحد في الساعة، وهي وحدة سرعة السفن."],["البوصلة","بوصلة السفينة","البوصلة بتحدد اتجاه السفينة بالنسبة للشمال."],["الميناء","الميناء والرصيف","الميناء مكان رسو السفن وتحميل البضائع ونزول الركاب."],["الحبال البحرية","ربط الحبال والعقد","عقد الحبال البحرية بتربط السفينة بالرصيف وبترفع الأحمال."],["المرساة","مرساة السفينة","المرساة وزن تقيل بينزل في المية عشان يثبت السفينة في مكانها."],["المد والجزر","المد والجزر","المد والجزر ارتفاع وانخفاض مستوى البحر بفعل جاذبية القمر."],["سترة النجاة","سترة النجاة على السفينة","سترة النجاة بتخلي الشخص يطفو على المية وقت الطوارئ."],["المناوبة","مناوبات البحارة","البحارة بيشتغلوا مناوبات لمراقبة السفينة طول الليل والنهار."]],"quiz":[["وحدة سرعة السفن اسمها إيه؟","العقدة"],["البوصلة بتحدد إيه؟","الاتجاه"],["مكان رسو السفن اسمه إيه؟","الميناء"],["الحبال بتربط السفينة بإيه؟","الرصيف"],["اللي بيثبت السفينة في المية اسمه إيه؟","المرساة"],["المد والجزر بفعل جاذبية إيه؟","القمر"],["سترة النجاة بتخلي الشخص إيه؟","يطفو"],["البحارة بيشتغلوا إيه للمراقبة؟","مناوبات"],["20 عقدة في 5 ساعات يساوي كام؟","100 ميل بحري"],["مين بيشتغل على السفينة؟","البحار"]]};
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
else root.AimioFarmer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"farmer","name":"المزارع","trigger":"مهنة المزارع","emoji":"🌾","intro":"المزارع بيزرع الأرض وبيروي المحاصيل وبيتابع الآفات وبيحصد ويبيع المحصول في موسمه.","calcExample":"لو فدان بينتج 20 أردب قمح والمزارع عنده 5 فدادين، يبقى المحصول 20 × 5 = 100 أردب.","concepts":[["الري","ري المحاصيل","الري توصيل المية للنبات، وطرقه الغمر والتنقيط والرش."],["التنقيط","الري بالتنقيط","التنقيط بيوصل المية لنقطة جذر النبات وبيوفر مية كتير."],["السماد","تسميد الأرض","السماد بيعوض عناصر التربة زي النيتروجين والفوسفور والبوتاسيوم."],["البذور","اختيار البذور","البذور الجيدة المعتمدة بتدي محصول أعلى ومقاومة أفضل للأمراض."],["الآفات","آفات المحاصيل","الحشرات والأمراض الفطرية آفات بتقلل المحصول لو ما اتعالجتش."],["الدورة الزراعية","تناوب المحاصيل","تغيير المحصول كل موسم بيحافظ على خصوبة التربة."],["الحصاد","حصاد المحصول","الحصاد جمع المحصول الناضج في وقته قبل ما يبوظ أو يقع."],["التربة الزراعية","خصوبة التربة","التربة الخصبة فيها مادة عضوية وعناصر غذائية وتهوية كويسة للجذور."]],"quiz":[["توصيل المية للنبات اسمه إيه؟","الري"],["الري اللي بيوفر مية اسمه إيه؟","التنقيط"],["السماد بيعوض عناصر إيه؟","التربة"],["البذور الجيدة بتدي محصول إيه؟","أعلى"],["الحشرات والفطريات من إيه؟","الآفات"],["تغيير المحصول كل موسم اسمه إيه؟","الدورة الزراعية"],["جمع المحصول الناضج اسمه إيه؟","الحصاد"],["التربة الخصبة فيها مادة إيه؟","عضوية"],["20 أردب في 5 فدادين يساوي كام؟","100"],["مين بيزرع الأرض؟","المزارع"]]};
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
else root.AimioFisherman = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fisherman","name":"صياد السمك","trigger":"مهنة صياد السمك","emoji":"🎣","intro":"صياد السمك بيصطاد بالشبك أو الصنارة وبيعرف مواسم السمك وأماكن تجمعه وحالة البحر.","calcExample":"لو مركب اصطاد 90 كيلو سمك في 3 طلعات بالتساوي، يبقى المعدل 90 ÷ 3 = 30 كيلو في الطلعة.","concepts":[["الشبكة","شبكة الصيد","شبكة الصيد فتحاتها بمقاس معين عشان السمك الصغير يهرب ويكبر."],["الصنارة","صنارة الصيد","الصنارة خيط وخطاف وطعم لصيد سمكة واحدة في المرة غالبا."],["الطعم","طعم السمك","الطعم بيجذب السمك، وبيختلف حسب نوع السمك المستهدف."],["موسم الصيد","مواسم السمك","لكل نوع سمك موسم تكاثر بيتمنع صيده فيه لحمايته."],["حالة البحر","قراءة حالة البحر","الرياح والموج بيحددوا أمان طلعة الصيد."],["الثلج","حفظ السمك بالتلج","التلج بيحافظ على طزاجة السمك من المركب لحد السوق."],["المركب","مركب الصيد","مركب الصيد بيحتاج صيانة ومعدات سلامة وسترات نجاة."],["الصيد الجائر","خطر الصيد الجائر","الصيد الجائر بيقلل أعداد السمك وبيضر البحر على المدى الطويل."]],"quiz":[["فتحات الشبكة بتخلي السمك إيه يهرب؟","الصغير"],["الخيط والخطاف والطعم اسمه إيه؟","الصنارة"],["الطعم بيجذب إيه؟","السمك"],["صيد السمك بيتمنع وقت إيه؟","التكاثر"],["الرياح والموج بيحددوا إيه؟","أمان الطلعة"],["التلج بيحافظ على إيه؟","طزاجة السمك"],["المركب بيحتاج سترات إيه؟","نجاة"],["الصيد الجائر بيقلل أعداد إيه؟","السمك"],["90 كيلو في 3 طلعات المعدل كام؟","30"],["مين بيصطاد السمك؟","الصياد"]]};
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
else root.AimioLibrarian = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"librarian","name":"أمين المكتبة","trigger":"مهنة أمين المكتبة","emoji":"📖","intro":"أمين المكتبة بينظم الكتب وبيساعد القراء يوصلوا للي محتاجينه وبيتابع الاستعارة والإرجاع.","calcExample":"لو مكتبة فيها 5000 كتاب واستعير منها 350، يبقى الموجود 5000 − 350 = 4650 كتاب.","concepts":[["التصنيف","تصنيف الكتب","تصنيف ديوي العشري بيرتب الكتب بموضوعاتها في أرقام."],["الفهرس","فهرس المكتبة","الفهرس قائمة منظمة بكتب المكتبة للبحث بالعنوان أو المؤلف."],["الاستعارة","استعارة الكتب","الاستعارة أخذ كتاب لمدة محددة ببطاقة عضوية."],["المراجع","قسم المراجع","المراجع زي الموسوعات والقواميس بتتقرأ جوه المكتبة غالبا."],["الحفظ","حفظ الكتب من التلف","الرطوبة والشمس المباشرة بيضروا ورق الكتب وجلدها."],["الترميم","ترميم الكتب القديمة","ترميم الكتاب إصلاح صفحاته وغلافه للحفاظ عليه."],["القراءة","تشجيع القراءة","المكتبات بتعمل أنشطة ومسابقات لتشجيع القراءة عند الأطفال والكبار."],["المكتبة الرقمية","الكتب الإلكترونية","المكتبة الرقمية بتتيح كتب إلكترونية للقراءة عن بعد."]],"quiz":[["تصنيف ديوي بيرتب الكتب بإيه؟","الموضوعات"],["قائمة كتب المكتبة اسمها إيه؟","الفهرس"],["أخذ كتاب لمدة محددة اسمه إيه؟","الاستعارة"],["الموسوعات والقواميس من إيه؟","المراجع"],["الرطوبة بتضر إيه؟","ورق الكتب"],["إصلاح الكتاب القديم اسمه إيه؟","الترميم"],["المكتبات بتشجع إيه؟","القراءة"],["الكتب عن بعد في مكتبة إيه؟","رقمية"],["5000 ناقص 350 يساوي كام؟","4650"],["مين بينظم كتب المكتبة؟","أمين المكتبة"]]};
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
else root.AimioArchivist = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"archivist","name":"الأرشيفي","trigger":"مهنة الأرشيفي","emoji":"🗄️","intro":"الأرشيفي بيحفظ المستندات والسجلات التاريخية والإدارية وبينظمها وبيحميها من التلف والضياع.","calcExample":"لو أرشيف فيه 1200 ملف واترقمن منها 300، يبقى الباقي 1200 − 300 = 900 ملف.","concepts":[["الأرشيف","الأرشيف والسجلات","الأرشيف مجموعة مستندات محفوظة لقيمتها الإدارية أو التاريخية."],["الرقمنة","رقمنة المستندات","الرقمنة تحويل الورق لصور وملفات إلكترونية للبحث والحفظ."],["الفهرسة الأرشيفية","فهرسة الملفات","الفهرسة وصف منظم لكل ملف عشان يتلاقى بسرعة."],["الحرارة والرطوبة","بيئة حفظ الأرشيف","الحرارة والرطوبة العالية بيتلفوا الورق، والحفظ بيحتاج جو ثابت."],["السرية","سرية المستندات","بعض المستندات سرية، والاطلاع عليها بتصريح محدد."],["الترميم الأرشيفي","ترميم الوثائق","الوثائق القديمة بتترمم بمواد خاصة من غير ما تتغير ملامحها."],["مدة الحفظ","مدد حفظ السجلات","لكل نوع سجل مدة حفظ قانونية قبل الإعدام أو الحفظ الدائم."],["النسخ الاحتياطي","نسخ احتياطية للأرشيف","النسخ الاحتياطية بتحمي الأرشيف الرقمي من الضياع."]],"quiz":[["المستندات المحفوظة لقيمتها اسمها إيه؟","الأرشيف"],["تحويل الورق لملفات إلكترونية اسمه إيه؟","الرقمنة"],["وصف الملف للبحث السريع اسمه إيه؟","الفهرسة"],["الرطوبة العالية بتتلف إيه؟","الورق"],["المستندات السرية الاطلاع عليها بإيه؟","تصريح"],["إصلاح الوثيقة القديمة اسمه إيه؟","الترميم"],["مدة الحفظ بيحددها إيه؟","القانون"],["النسخ الاحتياطية بتحمي من إيه؟","الضياع"],["1200 ناقص 300 يساوي كام؟","900"],["مين بيحفظ السجلات التاريخية؟","الأرشيفي"]]};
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
else root.AimioTourguide = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"tourguide","name":"المرشد السياحي","trigger":"مهنة المرشد السياحي","emoji":"🗺️","intro":"المرشد السياحي بيشرح للزوار تاريخ الأماكن الأثرية والسياحية وبيقود جولاتهم بلغتهم.","calcExample":"لو جولة فيها 25 زائر واتقسموا مجموعتين 12 و13، يبقى المجموع 12 + 13 = 25 زائر.","concepts":[["الأثر","شرح الآثار","المرشد بيشرح تاريخ الأثر وبناه ووظيفته الأصلية."],["اللغة الأجنبية","لغات المرشد السياحي","إتقان لغة الزوار أساس شغل المرشد السياحي."],["برنامج الجولة","برنامج الزيارة","برنامج الجولة ترتيب الأماكن والمواعيد من غير إرهاق للزوار."],["السلامة السياحية","سلامة الزوار","المرشد بيتابع سلامة مجموعته في الزحمة والحر."],["الثقافة المحلية","عادات البلد","المرشد بيعرف الزوار بعادات البلد وآداب زيارة الأماكن الدينية."],["المتحف","جولة المتحف","في المتحف المرشد بيربط القطع المعروضة بحكاية عصرها."],["الترخيص السياحي","ترخيص الإرشاد","الإرشاد السياحي مهنة مرخصة في بلاد كتير منها مصر."],["الإسعاف البسيط","التعامل مع تعب زائر","المرشد بيعرف أقرب خدمة طبية لو زائر تعب أثناء الجولة."]],"quiz":[["المرشد بيشرح تاريخ إيه؟","الأثر"],["إتقان إيه أساس شغل المرشد؟","لغة الزوار"],["ترتيب الأماكن والمواعيد اسمه إيه؟","برنامج الجولة"],["المرشد بيتابع سلامة مين؟","المجموعة"],["المرشد بيعرف الزوار بعادات إيه؟","البلد"],["القطع المعروضة موجودة فين؟","المتحف"],["الإرشاد السياحي مهنة إيه؟","مرخصة"],["لو زائر تعب المرشد بيعرف أقرب إيه؟","خدمة طبية"],["12 زائد 13 يساوي كام؟","25"],["مين بيقود جولة الزوار؟","المرشد السياحي"]]};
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
else root.AimioSportscoach = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"sportscoach","name":"المدرب الرياضي","trigger":"مهنة المدرب الرياضي","emoji":"🏅","intro":"المدرب الرياضي بيحط خطط التدريب وبيطور مهارات اللاعبين ولياقتهم وبيقود الفريق في المباريات.","calcExample":"لو لاعب بيجري 5 كيلو في التمرين 4 مرات في الأسبوع، يبقى مجموع الجري 5 × 4 = 20 كيلو أسبوعيا.","concepts":[["خطة التدريب","خطة التدريب الرياضي","خطة التدريب بتوزع الحمل البدني والمهاري على أيام الأسبوع."],["الإحماء","الإحماء قبل التمرين","الإحماء بيسخن العضلات وبيقلل خطر الإصابات."],["اللياقة","عناصر اللياقة البدنية","اللياقة تشمل القوة والسرعة والتحمل والمرونة والتوازن."],["المهارة","تدريب المهارات","تكرار المهارة بتصحيح المدرب بيحولها لعادة دقيقة."],["التكتيك","تكتيك المباراة","التكتيك خطة اللعب حسب قوة الفريق والمنافس."],["الاستشفاء","الاستشفاء بعد المجهود","النوم والأكل والراحة جزء من التدريب عشان الجسم يبني نفسه."],["الإصابات الرياضية","الوقاية من الإصابات","زيادة الحمل بالتدريج بتمنع إصابات الإجهاد الزايد."],["الروح الرياضية","أخلاقيات الرياضة","المدرب بيزرع احترام المنافس والحكم في لاعبيه."]],"quiz":[["توزيع الحمل على الأسبوع اسمه إيه؟","خطة التدريب"],["تسخين العضلات اسمه إيه؟","الإحماء"],["القوة والسرعة والتحمل من إيه؟","اللياقة"],["تكرار المهارة بيحولها لإيه؟","عادة دقيقة"],["خطة اللعب اسمها إيه؟","التكتيك"],["النوم والراحة جزء من إيه؟","التدريب"],["زيادة الحمل بالتدريج بتمنع إيه؟","الإصابات"],["المدرب بيزرع احترام مين؟","المنافس والحكم"],["5 كيلو في 4 مرات يساوي كام؟","20"],["مين بيحط خطط التدريب؟","المدرب"]]};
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
else root.AimioReferee = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"referee","name":"الحكم الرياضي","trigger":"مهنة الحكم الرياضي","emoji":"🏁","intro":"الحكم الرياضي بيطبق قوانين اللعبة في المباراة وبيحسب النقاط والأخطاء وبيحافظ على سلامة اللاعبين.","calcExample":"لو مباراة 90 دقيقة واتلعب منها 65، يبقى الباقي 90 − 65 = 25 دقيقة.","concepts":[["القوانين","قوانين اللعبة","الحكم لازم يحفظ قوانين لعبته وتعديلاتها السنوية."],["الصفارة","صفارة الحكم","الصفارة إشارة الحكم لوقف اللعب أو بدئه."],["البطاقة","بطاقات الإنذار والطرد","في الكورة البطاقة الصفرا إنذار والحمرا طرد."],["الفار","حكم الفيديو المساعد","تقنية الفيديو بتساعد الحكم في قرارات مهمة محددة."],["الحياد الرياضي","حياد الحكم","الحكم محايد وما يشجعش أي فريق في المباراة."],["سلامة اللاعبين","إيقاف اللعب للإصابة","الحكم بيوقف اللعب لو لاعب اتصاب إصابة خطيرة."],["تقرير المباراة","تقرير الحكم","الحكم بيكتب تقرير بالمباراة والأخطاء والبطاقات بعد نهايتها."],["اللياقة التحكيمية","لياقة الحكم البدنية","الحكم بيجري مع اللعب وبيحتاج لياقة عالية وتركيز."]],"quiz":[["الحكم بيطبق إيه؟","قوانين اللعبة"],["إشارة وقف اللعب إيه؟","الصفارة"],["البطاقة الحمرا معناها إيه؟","طرد"],["تقنية الفيديو المساعد اسمها إيه؟","الفار"],["الحكم لازم يكون إيه؟","محايد"],["اللعب بيقف لو لاعب إيه؟","اتصاب"],["الحكم بيكتب إيه بعد المباراة؟","تقرير"],["الحكم بيحتاج لياقة وإيه؟","تركيز"],["90 ناقص 65 يساوي كام؟","25"],["مين بيحسب أخطاء المباراة؟","الحكم"]]};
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