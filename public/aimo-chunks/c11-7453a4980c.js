{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioScrewsbolts = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"screwsbolts","name":"المسامير والبراغي","trigger":"مسامير وبراغي","emoji":"🔩","intro":"أنا مساعد المسامير والبراغي 🔩 أساعدك تختار المقاس والطول والخامة، وتفرق بين مسمار الخشب والمعدن والفيشر. تنبيه سلامة: البس نضارة أمان مع المثقاب، وما تستخدمش برغي صدئ أو مفوت في حمل مهم، واتأكد مفيش أسلاك أو مواسير ورا مكان الحفر.","calcExample":"مثال محسوب: برغي M6 طوله 40 مم معناه قطر 6 مم وطول 40 مم، ولو هتثبت قطعة سمكها 15 مم في خشب هيدخل 25 مم في الخشب.","concepts":[["مقاس","قراءة مقاس البرغي","المقاس بيتكتب قطر في طول زي M6×40، والطول بيتحسب من تحت الراس غالبًا في البراغي العادية."],["رؤوس","رؤوس البراغي","الصليبة والنجمة والسداسي كل واحد له مفك أو مفتاح، والراس النجمة بتتحمل عزم أعلى وبتفوت أقل من الصليبة."],["خشب ومعدن","مسمار خشب ومعدن","مسمار الخشب سنه خشن ومدبب عشان يمسك في الألياف، ومسمار المعدن سنه ناعم وبيحتاج صامولة أو قلاووظ جاهز."],["فيشر","الفيشر أو الخابور","الفيشر بيوسع جوّه الحيطة لما البرغي يدخل فيمسك، ومقاسه لازم يناسب قطر البرغي وطبيعة الحيطة طوب أو خرسانة أو جبس."],["خامة","خامات البراغي","المجلفن ضد الصدأ للاستخدام العام، والستانلس للرطوبة والخارجي، والأسود المعالج للشغل الداخلي غالبًا."],["طول","اختيار الطول","البرغي القصير ما يمسكش، والطويل ممكن يطلع من الناحية التانية أو يخبط في سلك؛ قيس سمك القطعتين قبل الاختيار."],["فوت","برغي مفوت","لو الراس فوتت استخدم مفك مقاس صح وضغط ثابت أو أداة استخراج، وما تلفش بعشوائية فتوسع المشكلة."],["تخزين","تنظيم المسامير","علب مقسمة ومكتوب عليها المقاس بتوفر وقت، وافصل الصدئ والمتني عشان ما يبوّظش شغلك أو يعورك."]],"quiz":[["في موضوعنا، قراءة مقاس البرغي معناها إيه عمليًا؟","المقاس بيتكتب قطر في طول زي M6×40، والطول بيتحسب من تحت الراس غالبًا في البراغي العادية."],["لو سألتك عن رؤوس البراغي، هتقول إيه؟","الصليبة والنجمة والسداسي كل واحد له مفك أو مفتاح، والراس النجمة بتتحمل عزم أعلى وبتفوت أقل من الصليبة."],["إزاي تتعامل صح مع مسمار خشب ومعدن؟","مسمار الخشب سنه خشن ومدبب عشان يمسك في الألياف، ومسمار المعدن سنه ناعم وبيحتاج صامولة أو قلاووظ جاهز."],["إيه أهم حاجة تعرفها عن الفيشر أو الخابور؟","الفيشر بيوسع جوّه الحيطة لما البرغي يدخل فيمسك، ومقاسه لازم يناسب قطر البرغي وطبيعة الحيطة طوب أو خرسانة أو جبس."],["في موضوعنا، خامات البراغي معناها إيه عمليًا؟","المجلفن ضد الصدأ للاستخدام العام، والستانلس للرطوبة والخارجي، والأسود المعالج للشغل الداخلي غالبًا."],["لو سألتك عن اختيار الطول، هتقول إيه؟","البرغي القصير ما يمسكش، والطويل ممكن يطلع من الناحية التانية أو يخبط في سلك؛ قيس سمك القطعتين قبل الاختيار."],["إزاي تتعامل صح مع برغي مفوت؟","لو الراس فوتت استخدم مفك مقاس صح وضغط ثابت أو أداة استخراج، وما تلفش بعشوائية فتوسع المشكلة."],["إيه أهم حاجة تعرفها عن تنظيم المسامير؟","علب مقسمة ومكتوب عليها المقاس بتوفر وقت، وافصل الصدئ والمتني عشان ما يبوّظش شغلك أو يعورك."],["إيه أهم تنبيه سلامة في المسامير والبراغي؟","البس نضارة أمان مع المثقاب، وما تستخدمش برغي صدئ أو مفوت في حمل مهم، واتأكد مفيش أسلاك أو مواسير ورا مكان الحفر."],["اديني مثال محسوب يوضح فكرة عملية في المسامير والبراغي؟","مثال محسوب: برغي M6 طوله 40 مم معناه قطر 6 مم وطول 40 مم، ولو هتثبت قطعة سمكها 15 مم في خشب هيدخل 25 مم في الخشب."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioScrewdriver = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"screwdriver","name":"مفك البراغي","trigger":"مفك براغي","emoji":"🪛","intro":"أنا مساعد مفك البراغي 🪛 أساعدك تختار النوع والمقاس، وتفك البرغي العنيد من غير ما تفوّت راسه أو تعور إيدك. تنبيه سلامة: ما تستخدمش المفك كعتلة أو إزميل، والمفك المعزول للكهرباء لازم يكون سليم ومعتمد، وافصل الكهرباء قبل فك أي غطا كهربائي.","calcExample":"مثال محسوب: لو عندك 20 برغي صليبة مقاس PH2، مفك واحد صح المقاس هيخلصهم أسرع وأأمن من مفك PH1 صغير بيفوّت كل راس.","concepts":[["أنواع","أنواع المفكات","العادي للشق المستقيم، والصليبة PH، والنجمة توركس، والسداسي ألن، وكل راس محتاجة سن مطابق تمامًا."],["مقاس","مقاس السن","السن الصغير بيفوّت الراس والكبير ما يدخلش؛ جرّب السن يملأ التجويف من غير لقلقة قبل ما تلف."],["قبضة","القبضة والعزم","القبضة المريحة بتدي عزم وتحكم، والمفك القصير للأماكن الضيقة والطويل للوصول العميق من غير ما تخبط إيدك."],["برغي عنيد","البرغي العنيد","ضغط ثابت ولف بطيء أحسن من خبطات، ونقطة مزلق وانتظار ممكن يساعدوا في الصدأ، والحرارة آخر حل وبحذر شديد."],["مغناطيسي","السن المغناطيسي","المغناطيس بيمسك البرغي ويسهل التركيب في الأماكن الضيقة، لكنه مش مناسب جنب إلكترونيات حساسة أو بطاقات مغناطيسية."],["كهرباء","مفك اختبار الكهرباء","مفك التيست بيدي إشارة مبدئية بس، وما تعتمدش عليه وحده للتأكد من فصل الكهرباء؛ استخدم جهاز قياس مناسب وافصل القاطع."],["صيانة","صيانة المفك","سن متآكل أو متني بيفوّت البراغي، فغيّر المفك أو السن، ونضّف القبضة من الزيت عشان ما تزحلقش."],["طقم","اختيار طقم مفكات","طقم فيه المقاسات الشائعة وسنانه صلبة أحسن من طقم ضخم رخيص، وبص على راحة القبضة وضمان الخامة."]],"quiz":[["لو سألتك عن أنواع المفكات، هتقول إيه؟","العادي للشق المستقيم، والصليبة PH، والنجمة توركس، والسداسي ألن، وكل راس محتاجة سن مطابق تمامًا."],["إزاي تتعامل صح مع مقاس السن؟","السن الصغير بيفوّت الراس والكبير ما يدخلش؛ جرّب السن يملأ التجويف من غير لقلقة قبل ما تلف."],["إيه أهم حاجة تعرفها عن القبضة والعزم؟","القبضة المريحة بتدي عزم وتحكم، والمفك القصير للأماكن الضيقة والطويل للوصول العميق من غير ما تخبط إيدك."],["في موضوعنا، البرغي العنيد معناها إيه عمليًا؟","ضغط ثابت ولف بطيء أحسن من خبطات، ونقطة مزلق وانتظار ممكن يساعدوا في الصدأ، والحرارة آخر حل وبحذر شديد."],["لو سألتك عن السن المغناطيسي، هتقول إيه؟","المغناطيس بيمسك البرغي ويسهل التركيب في الأماكن الضيقة، لكنه مش مناسب جنب إلكترونيات حساسة أو بطاقات مغناطيسية."],["إزاي تتعامل صح مع مفك اختبار الكهرباء؟","مفك التيست بيدي إشارة مبدئية بس، وما تعتمدش عليه وحده للتأكد من فصل الكهرباء؛ استخدم جهاز قياس مناسب وافصل القاطع."],["إيه أهم حاجة تعرفها عن صيانة المفك؟","سن متآكل أو متني بيفوّت البراغي، فغيّر المفك أو السن، ونضّف القبضة من الزيت عشان ما تزحلقش."],["في موضوعنا، اختيار طقم مفكات معناها إيه عمليًا؟","طقم فيه المقاسات الشائعة وسنانه صلبة أحسن من طقم ضخم رخيص، وبص على راحة القبضة وضمان الخامة."],["إيه أهم تنبيه سلامة في مفك البراغي؟","ما تستخدمش المفك كعتلة أو إزميل، والمفك المعزول للكهرباء لازم يكون سليم ومعتمد، وافصل الكهرباء قبل فك أي غطا كهربائي."],["اديني مثال محسوب يوضح فكرة عملية في مفك البراغي؟","مثال محسوب: لو عندك 20 برغي صليبة مقاس PH2، مفك واحد صح المقاس هيخلصهم أسرع وأأمن من مفك PH1 صغير بيفوّت كل راس."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDrill = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"drill","name":"المثقاب الكهربائي","trigger":"مثقاب كهربائي","emoji":"🛠️","intro":"أنا مساعد المثقاب الكهربائي 🛠️ أساعدك تختار البنطة والسرعة، تحفر في خشب وحيطة ومعدن، وتثبت الفيشر صح. تنبيه سلامة: البس نضارة أمان، وثبّت القطعة قبل الحفر، واتأكد من عدم وجود أسلاك ومواسير مخفية، وافصل البطارية أو الفيشة قبل تغيير البنطة.","calcExample":"مثال محسوب: لو هتركب رف ببراغي قطر 5 مم في حيطة، هتحتاج فيشر 8 مم وبنطة 8 مم غالبًا حسب تعليمات الفيشر، وعمق الحفر أطول من الفيشر بحوالي 10 مم.","concepts":[["أنواع","أنواع المثاقب","المثقاب العادي للخشب والمعدن، والدقاق للطوب والخرسانة الخفيفة، والهيلتي للخرسانة التقيلة، والشاكوش الغلط بيبوّظ الشغل."],["بنط","أنواع البنط","بنطة الخشب مدببة، والمعدن صلب سريع، والحيطة براس كربيد، وكل بنطة في الخامة الغلط بتتلم وتسخن وتتكسر."],["سرعة","السرعة والعزم","البنطة الكبيرة والخامة الصلبة محتاجين سرعة أقل وعزم أعلى، والبنطة الصغيرة في خشب طري بتشتغل بسرعة أعلى."],["عمق","عمق الحفر","علّم العمق بشريط لاصق على البنطة أو استخدم مصد عمق، عشان ما تخترقش الناحية التانية أو تخبط في حاجة مخفية."],["حيطة","الحفر في الحيطة","ابدأ بسرعة قليلة عشان البنطة ما تزحلقش، واشفط التراب من الحفرة قبل الفيشر عشان يمسك بكامل طوله."],["خشب","الحفر في الخشب","حط قطعة خشب خردة تحت الشغل عشان الخروج ما يشرخش، وابدأ بحفرة دليل صغيرة للبرغي الكبير قرب الحافة."],["معدن","الحفر في المعدن","علّم بسنبك، وابدأ ببنطة صغيرة، واستخدم زيت قطع وسرعة هادية عشان البنطة ما تسخنش وتفقد حدها."],["بطارية","بطارية المثقاب","البطارية الأكبر أمبير ساعة بتشتغل أطول، وخزّنها مشحونة جزئيًا في مكان معتدل الحرارة بعيد عن الميه."]],"quiz":[["إزاي تتعامل صح مع أنواع المثاقب؟","المثقاب العادي للخشب والمعدن، والدقاق للطوب والخرسانة الخفيفة، والهيلتي للخرسانة التقيلة، والشاكوش الغلط بيبوّظ الشغل."],["إيه أهم حاجة تعرفها عن أنواع البنط؟","بنطة الخشب مدببة، والمعدن صلب سريع، والحيطة براس كربيد، وكل بنطة في الخامة الغلط بتتلم وتسخن وتتكسر."],["في موضوعنا، السرعة والعزم معناها إيه عمليًا؟","البنطة الكبيرة والخامة الصلبة محتاجين سرعة أقل وعزم أعلى، والبنطة الصغيرة في خشب طري بتشتغل بسرعة أعلى."],["لو سألتك عن عمق الحفر، هتقول إيه؟","علّم العمق بشريط لاصق على البنطة أو استخدم مصد عمق، عشان ما تخترقش الناحية التانية أو تخبط في حاجة مخفية."],["إزاي تتعامل صح مع الحفر في الحيطة؟","ابدأ بسرعة قليلة عشان البنطة ما تزحلقش، واشفط التراب من الحفرة قبل الفيشر عشان يمسك بكامل طوله."],["إيه أهم حاجة تعرفها عن الحفر في الخشب؟","حط قطعة خشب خردة تحت الشغل عشان الخروج ما يشرخش، وابدأ بحفرة دليل صغيرة للبرغي الكبير قرب الحافة."],["في موضوعنا، الحفر في المعدن معناها إيه عمليًا؟","علّم بسنبك، وابدأ ببنطة صغيرة، واستخدم زيت قطع وسرعة هادية عشان البنطة ما تسخنش وتفقد حدها."],["لو سألتك عن بطارية المثقاب، هتقول إيه؟","البطارية الأكبر أمبير ساعة بتشتغل أطول، وخزّنها مشحونة جزئيًا في مكان معتدل الحرارة بعيد عن الميه."],["إيه أهم تنبيه سلامة في المثقاب الكهربائي؟","البس نضارة أمان، وثبّت القطعة قبل الحفر، واتأكد من عدم وجود أسلاك ومواسير مخفية، وافصل البطارية أو الفيشة قبل تغيير البنطة."],["اديني مثال محسوب يوضح فكرة عملية في المثقاب الكهربائي؟","مثال محسوب: لو هتركب رف ببراغي قطر 5 مم في حيطة، هتحتاج فيشر 8 مم وبنطة 8 مم غالبًا حسب تعليمات الفيشر، وعمق الحفر أطول من الفيشر بحوالي 10 مم."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSaw = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"saw","name":"المنشار اليدوي","trigger":"منشار يدوي","emoji":"🪚","intro":"أنا مساعد المنشار اليدوي 🪚 أساعدك تختار نوع المنشار والأسنان، تقطع مستقيم، وتحافظ على النصل من الصدأ والانحناء. تنبيه سلامة: ثبّت الخشب بملزمة، وخلي إيدك بعيد عن خط القطع، وما تستخدمش منشار نصلُه متني أو أسنانه مكسورة، وخزّنه بغطا للنصل.","calcExample":"مثال محسوب: لو هتقطع لوح طوله 120 سم لقطعتين 59 سم، هيتبقى حوالي 2 سم لعرض القطع والتسوية، فحاسب عرض النصل في مقاساتك.","concepts":[["أنواع","أنواع المناشير","منشار القطع العرضي لقطع الخشب عكس الألياف، ومنشار الشق مع الألياف، ومنشار المعادن بنصل رفيع، ومنشار الجبس والبلاستيك له أسنان خاصة."],["أسنان","عدد الأسنان","الأسنان الكتيرة في البوصة بتدي قطع أنعم وأبطأ، والأسنان القليلة أسرع وأخشن، فاختار حسب نعومة الشغل المطلوبة."],["خط قطع","رسم خط القطع","علّم بخط واضح وزاوية قائمة، واقطع على ناحية الخردة من الخط عشان المقاس النهائي ما ينقصش."],["حركة","حركة المنشار","خلي النصل يشتغل بطوله بحركات هادية وضغط خفيف في اتجاه القطع، والضغط العنيف بيعوّج النصل ويخشن القطع."],["تثبيت","تثبيت الشغل","القطعة المهتزة بتطلع قطع معووج وخطر، فثبّتها على طاولة أو ملزمة وادعم الطرف اللي هيقع عشان ما يكسرش آخر حتة."],["معادن","منشار المعادن","نصل المعادن بيتركب أسنانه لقدام غالبًا، وحركات طويلة هادية من غير ضغط زيادة عشان الأسنان ما تتكسرش."],["صيانة","صيانة النصل","نشّف النصل بعد الاستخدام وحط طبقة زيت خفيفة ضد الصدأ، والأسنان المتلمة بتخلي القطع مجهد ومعووج."],["أمان","أمان المنشار","ابدأ القطع بزاوية خفيفة وسحبة قصيرة عشان تعمل مجرى، وبعّد صوابعك عن النصل وما تمسكش القطعة الصغيرة بإيدك جنب الخط."]],"quiz":[["إيه أهم حاجة تعرفها عن أنواع المناشير؟","منشار القطع العرضي لقطع الخشب عكس الألياف، ومنشار الشق مع الألياف، ومنشار المعادن بنصل رفيع، ومنشار الجبس والبلاستيك له أسنان خاصة."],["في موضوعنا، عدد الأسنان معناها إيه عمليًا؟","الأسنان الكتيرة في البوصة بتدي قطع أنعم وأبطأ، والأسنان القليلة أسرع وأخشن، فاختار حسب نعومة الشغل المطلوبة."],["لو سألتك عن رسم خط القطع، هتقول إيه؟","علّم بخط واضح وزاوية قائمة، واقطع على ناحية الخردة من الخط عشان المقاس النهائي ما ينقصش."],["إزاي تتعامل صح مع حركة المنشار؟","خلي النصل يشتغل بطوله بحركات هادية وضغط خفيف في اتجاه القطع، والضغط العنيف بيعوّج النصل ويخشن القطع."],["إيه أهم حاجة تعرفها عن تثبيت الشغل؟","القطعة المهتزة بتطلع قطع معووج وخطر، فثبّتها على طاولة أو ملزمة وادعم الطرف اللي هيقع عشان ما يكسرش آخر حتة."],["في موضوعنا، منشار المعادن معناها إيه عمليًا؟","نصل المعادن بيتركب أسنانه لقدام غالبًا، وحركات طويلة هادية من غير ضغط زيادة عشان الأسنان ما تتكسرش."],["لو سألتك عن صيانة النصل، هتقول إيه؟","نشّف النصل بعد الاستخدام وحط طبقة زيت خفيفة ضد الصدأ، والأسنان المتلمة بتخلي القطع مجهد ومعووج."],["إزاي تتعامل صح مع أمان المنشار؟","ابدأ القطع بزاوية خفيفة وسحبة قصيرة عشان تعمل مجرى، وبعّد صوابعك عن النصل وما تمسكش القطعة الصغيرة بإيدك جنب الخط."],["إيه أهم تنبيه سلامة في المنشار اليدوي؟","ثبّت الخشب بملزمة، وخلي إيدك بعيد عن خط القطع، وما تستخدمش منشار نصلُه متني أو أسنانه مكسورة، وخزّنه بغطا للنصل."],["اديني مثال محسوب يوضح فكرة عملية في المنشار اليدوي؟","مثال محسوب: لو هتقطع لوح طوله 120 سم لقطعتين 59 سم، هيتبقى حوالي 2 سم لعرض القطع والتسوية، فحاسب عرض النصل في مقاساتك."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHammer = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"hammer","name":"المطرقة","trigger":"مطرقة","emoji":"🔨","intro":"أنا مساعد المطرقة 🔨 أساعدك تختار الوزن والنوع، تدق المسمار مستقيم، وتخلع المسامير من غير ما تبوّظ الخشب. تنبيه سلامة: البس نضارة أمان، واتأكد راس المطرقة ثابتة في اليد، وما تدقش بمطرقة وشها مشقق أو يدها مرخية، وبعّد صوابعك بعد ما المسمار يثبت.","calcExample":"مثال محسوب: مطرقة 450 جرام مناسبة لشغل البيت العام، والأخف 300 جرام للمسامير الصغيرة والشغل الدقيق عشان التحكم يبقى أسهل.","concepts":[["أنواع","أنواع المطارق","مطرقة المخلب لخلع المسامير، والمطرقة الكروية لتشكيل المعدن، والمطاطية للتجميع من غير علامات، والشاكوش التقيل للهدم والتكسير."],["وزن","وزن المطرقة","الوزن التقيل بيدق أسرع لكنه بيتعب وبيقلل الدقة، فاختار وزن تقدر تتحكم فيه طول الشغل من غير ما إيدك ترتعش."],["مسكة","مسكة المطرقة","امسك من آخر اليد عشان قوة أكبر، وقرّب إيدك من الراس في الشغل الدقيق، وخلي معصمك ثابت والحركة من الدراع."],["دق مسمار","دق المسمار مستقيم","ابدأ بدقات خفيفة وانت ماسك المسمار، وبعد ما يثبت شيل إيدك وكمل بدقات واثقة وعينك على راس المسمار."],["خلع","خلع المسمار بالمخلب","حط قطعة خشب تحت المخلب عشان تزود الرفع وتحمي السطح، وحرّك ببطء عشان المسمار ما يتكسرش."],["يد","يد المطرقة","اليد الخشب بتمتص الاهتزاز، والفايبر جلاس بيتحمل أكتر، واليد المرخية خطر ولازم تتصلح أو المطرقة تتبدل."],["وش","وش المطرقة","الوش المستوي النضيف بيدق صح، والوش المدهون أو المشقق بيزحلق على المسمار وممكن يطيّره."],["تخزين","تخزين المطرقة","خزّنها في مكان ناشف، وما تسيبهاش على الأرض في طريق المشي، وراجع ثبات الراس قبل كل استخدام مهم."]],"quiz":[["في موضوعنا، أنواع المطارق معناها إيه عمليًا؟","مطرقة المخلب لخلع المسامير، والمطرقة الكروية لتشكيل المعدن، والمطاطية للتجميع من غير علامات، والشاكوش التقيل للهدم والتكسير."],["لو سألتك عن وزن المطرقة، هتقول إيه؟","الوزن التقيل بيدق أسرع لكنه بيتعب وبيقلل الدقة، فاختار وزن تقدر تتحكم فيه طول الشغل من غير ما إيدك ترتعش."],["إزاي تتعامل صح مع مسكة المطرقة؟","امسك من آخر اليد عشان قوة أكبر، وقرّب إيدك من الراس في الشغل الدقيق، وخلي معصمك ثابت والحركة من الدراع."],["إيه أهم حاجة تعرفها عن دق المسمار مستقيم؟","ابدأ بدقات خفيفة وانت ماسك المسمار، وبعد ما يثبت شيل إيدك وكمل بدقات واثقة وعينك على راس المسمار."],["في موضوعنا، خلع المسمار بالمخلب معناها إيه عمليًا؟","حط قطعة خشب تحت المخلب عشان تزود الرفع وتحمي السطح، وحرّك ببطء عشان المسمار ما يتكسرش."],["لو سألتك عن يد المطرقة، هتقول إيه؟","اليد الخشب بتمتص الاهتزاز، والفايبر جلاس بيتحمل أكتر، واليد المرخية خطر ولازم تتصلح أو المطرقة تتبدل."],["إزاي تتعامل صح مع وش المطرقة؟","الوش المستوي النضيف بيدق صح، والوش المدهون أو المشقق بيزحلق على المسمار وممكن يطيّره."],["إيه أهم حاجة تعرفها عن تخزين المطرقة؟","خزّنها في مكان ناشف، وما تسيبهاش على الأرض في طريق المشي، وراجع ثبات الراس قبل كل استخدام مهم."],["إيه أهم تنبيه سلامة في المطرقة؟","البس نضارة أمان، واتأكد راس المطرقة ثابتة في اليد، وما تدقش بمطرقة وشها مشقق أو يدها مرخية، وبعّد صوابعك بعد ما المسمار يثبت."],["اديني مثال محسوب يوضح فكرة عملية في المطرقة؟","مثال محسوب: مطرقة 450 جرام مناسبة لشغل البيت العام، والأخف 300 جرام للمسامير الصغيرة والشغل الدقيق عشان التحكم يبقى أسهل."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWrench = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"wrench","name":"مفتاح الربط","trigger":"مفتاح ربط","emoji":"🔧","intro":"أنا مساعد مفتاح الربط 🔧 أساعدك تختار المقاس والنوع، تربط الصامولة بعزم صح، وتفك الصدئ من غير ما تفوّت الحواف. تنبيه سلامة: اسحب المفتاح ناحيتك بدل ما تدفع بعيد عنك عشان لو فلت ما تعورش إيدك، وما تستخدمش ماسورة تطويل على مفتاح صغير إلا لو مصمم لكده.","calcExample":"مثال محسوب: صامولة مقاس 13 مم محتاجة مفتاح 13 مم بالظبط؛ مفتاح 14 هيبقى واسع ويفوّت حواف الصامولة مع الشد.","concepts":[["أنواع","أنواع مفاتيح الربط","المفتاح المفتوح للوصول السريع، والمغلق أو الرينج لمسك أقوى، واللقمة والسقاطة للسرعة، والمفتاح الإنجليزي القابل للضبط للطوارئ."],["مقاس","مقاس المفتاح","المقاس هو المسافة بين وشين الصامولة، والمفتاح المطابق بيوزع الحمل على الحواف وبيمنع التفويت."],["عزم","عزم الربط","الربط الزيادة بيكسر البرغي أو يبوّظ القلاووظ، والقليل بيفك مع الاهتزاز؛ مفتاح العزم مهم في العجل والمحركات والتجميعات الحساسة."],["صدأ","صامولة صدئة","مزلق مخترق ووقت انتظار وفرشة سلك بيساعدوا، والحرارة حل أخير بحذر وبعيد عن أي مواد قابلة للاشتعال."],["إنجليزي","المفتاح الإنجليزي","اضبط الفك على الصامولة تمامًا وخلي الفك الثابت في اتجاه الشد، لأنه لو واسع هيفوّت الحواف بسرعة."],["سقاطة","السقاطة واللقم","اللقمة السداسية بتمسك أحسن من الاثني عشرية في الصواميل التعبانة، وراجع اتجاه السقاطة قبل الشد."],["اتجاه","اتجاه الربط والفك","غالبًا الربط مع عقارب الساعة والفك عكسها، لكن فيه قلاووظ عكسي في أماكن معينة زي بعض الدواسات والمراوح."],["صيانة","صيانة المفاتيح","نضّف المفتاح من الزيت والتراب وخزّنه ناشف، والمفتاح المشقق أو الفك الموسع يتبدل عشان ما يفلتش فجأة."]],"quiz":[["لو سألتك عن أنواع مفاتيح الربط، هتقول إيه؟","المفتاح المفتوح للوصول السريع، والمغلق أو الرينج لمسك أقوى، واللقمة والسقاطة للسرعة، والمفتاح الإنجليزي القابل للضبط للطوارئ."],["إزاي تتعامل صح مع مقاس المفتاح؟","المقاس هو المسافة بين وشين الصامولة، والمفتاح المطابق بيوزع الحمل على الحواف وبيمنع التفويت."],["إيه أهم حاجة تعرفها عن عزم الربط؟","الربط الزيادة بيكسر البرغي أو يبوّظ القلاووظ، والقليل بيفك مع الاهتزاز؛ مفتاح العزم مهم في العجل والمحركات والتجميعات الحساسة."],["في موضوعنا، صامولة صدئة معناها إيه عمليًا؟","مزلق مخترق ووقت انتظار وفرشة سلك بيساعدوا، والحرارة حل أخير بحذر وبعيد عن أي مواد قابلة للاشتعال."],["لو سألتك عن المفتاح الإنجليزي، هتقول إيه؟","اضبط الفك على الصامولة تمامًا وخلي الفك الثابت في اتجاه الشد، لأنه لو واسع هيفوّت الحواف بسرعة."],["إزاي تتعامل صح مع السقاطة واللقم؟","اللقمة السداسية بتمسك أحسن من الاثني عشرية في الصواميل التعبانة، وراجع اتجاه السقاطة قبل الشد."],["إيه أهم حاجة تعرفها عن اتجاه الربط والفك؟","غالبًا الربط مع عقارب الساعة والفك عكسها، لكن فيه قلاووظ عكسي في أماكن معينة زي بعض الدواسات والمراوح."],["في موضوعنا، صيانة المفاتيح معناها إيه عمليًا؟","نضّف المفتاح من الزيت والتراب وخزّنه ناشف، والمفتاح المشقق أو الفك الموسع يتبدل عشان ما يفلتش فجأة."],["إيه أهم تنبيه سلامة في مفتاح الربط؟","اسحب المفتاح ناحيتك بدل ما تدفع بعيد عنك عشان لو فلت ما تعورش إيدك، وما تستخدمش ماسورة تطويل على مفتاح صغير إلا لو مصمم لكده."],["اديني مثال محسوب يوضح فكرة عملية في مفتاح الربط؟","مثال محسوب: صامولة مقاس 13 مم محتاجة مفتاح 13 مم بالظبط؛ مفتاح 14 هيبقى واسع ويفوّت حواف الصامولة مع الشد."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTapemeasure = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"tapemeasure","name":"شريط القياس","trigger":"شريط قياس","emoji":"📏","intro":"أنا مساعد شريط القياس 📏 أساعدك تقيس طول ومساحة وحجم، وتقرأ السنتيمتر والبوصة، وتتجنب أخطاء القياس الشائعة. تنبيه سلامة: خلي بالك من حافة الشريط المعدنية الحادة وارتداده السريع، وما تقيسش جنب كهرباء مكشوفة بشريط معدن، واقفل الشريط قبل ما يرجع بسرعة.","calcExample":"مثال محسوب: أوضة 4×3.5 متر مساحتها 14 متر مربع، ولو هتدهن حيطان ارتفاعها 2.7 متر فمحيطها 15 متر ومساحة الحيطان 40.5 متر مربع قبل خصم الأبواب والشبابيك.","concepts":[["قراءة","قراءة الشريط","العلامات الطويلة للسنتيمتر والقصيرة للملليمتر، واقرأ من فوق العلامة مباشرة عشان اختلاف زاوية النظر ما يغلطكش."],["خطاف","خطاف الشريط المتحرك","الخطاف بيتحرك ملليمترات مقصودة عشان يقيس صح من جوّه ومن برّه، فما تصلحوش أو تثبته بغراء."],["داخلي","قياس من جوّه","لو بتقيس بين حيطتين من جوّه، زوّد عرض جسم الشريط المكتوب عليه غالبًا على القراءة عشان المقاس يطلع صح."],["استقامة","الشريط المستقيم","الشريط المتني أو المائل بيطوّل القراءة، فشدّه مستقيم وادعمه في القياسات الطويلة أو خلي حد يساعدك."],["مساحة","حساب المساحة","مساحة المستطيل طول في عرض، والأوضة غير المنتظمة بتتقسم مستطيلات وتتجمع، وخصم الأبواب والشبابيك في الدهان."],["حجم","حساب الحجم","حجم الصندوق طول في عرض في ارتفاع، وحوّل كل المقاسات لنفس الوحدة قبل الضرب عشان النتيجة تبقى صح."],["بوصة","البوصة والسنتيمتر","البوصة 2.54 سم، والقدم 30.48 سم، فحوّل بدقة في الشغل اللي بيجمع مقاسات محلية ومستوردة."],["قفل","قفل الشريط وصيانته","استخدم القفل في القياس الطويل، ونضّف الشريط من التراب والرمل عشان ما يجرحش نفسه وهو راجع."]],"quiz":[["إزاي تتعامل صح مع قراءة الشريط؟","العلامات الطويلة للسنتيمتر والقصيرة للملليمتر، واقرأ من فوق العلامة مباشرة عشان اختلاف زاوية النظر ما يغلطكش."],["إيه أهم حاجة تعرفها عن خطاف الشريط المتحرك؟","الخطاف بيتحرك ملليمترات مقصودة عشان يقيس صح من جوّه ومن برّه، فما تصلحوش أو تثبته بغراء."],["في موضوعنا، قياس من جوّه معناها إيه عمليًا؟","لو بتقيس بين حيطتين من جوّه، زوّد عرض جسم الشريط المكتوب عليه غالبًا على القراءة عشان المقاس يطلع صح."],["لو سألتك عن الشريط المستقيم، هتقول إيه؟","الشريط المتني أو المائل بيطوّل القراءة، فشدّه مستقيم وادعمه في القياسات الطويلة أو خلي حد يساعدك."],["إزاي تتعامل صح مع حساب المساحة؟","مساحة المستطيل طول في عرض، والأوضة غير المنتظمة بتتقسم مستطيلات وتتجمع، وخصم الأبواب والشبابيك في الدهان."],["إيه أهم حاجة تعرفها عن حساب الحجم؟","حجم الصندوق طول في عرض في ارتفاع، وحوّل كل المقاسات لنفس الوحدة قبل الضرب عشان النتيجة تبقى صح."],["في موضوعنا، البوصة والسنتيمتر معناها إيه عمليًا؟","البوصة 2.54 سم، والقدم 30.48 سم، فحوّل بدقة في الشغل اللي بيجمع مقاسات محلية ومستوردة."],["لو سألتك عن قفل الشريط وصيانته، هتقول إيه؟","استخدم القفل في القياس الطويل، ونضّف الشريط من التراب والرمل عشان ما يجرحش نفسه وهو راجع."],["إيه أهم تنبيه سلامة في شريط القياس؟","خلي بالك من حافة الشريط المعدنية الحادة وارتداده السريع، وما تقيسش جنب كهرباء مكشوفة بشريط معدن، واقفل الشريط قبل ما يرجع بسرعة."],["اديني مثال محسوب يوضح فكرة عملية في شريط القياس؟","مثال محسوب: أوضة 4×3.5 متر مساحتها 14 متر مربع، ولو هتدهن حيطان ارتفاعها 2.7 متر فمحيطها 15 متر ومساحة الحيطان 40.5 متر مربع قبل خصم الأبواب والشبابيك."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioScale = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"scale","name":"الميزان المنزلي","trigger":"ميزان منزلي","emoji":"⚖️","intro":"أنا مساعد الميزان المنزلي ⚖️ أساعدك تفرق ميزان الجسم والمطبخ، تعاير القراءة، وتفهم تذبذب الوزن الطبيعي. تنبيه سلامة: حط الميزان على سطح ثابت، وما تقفش على ميزان جسم مبلول أو مكسور، وبطارية الليثيوم الصغيرة تبعد عن الأطفال لأن بلعها خطر جدًا.","calcExample":"مثال محسوب: لو وزن عجينة 850 جرام وعايز تقسمها 5 كور متساوية، كل كورة 170 جرام بالظبط على ميزان المطبخ.","concepts":[["أنواع","أنواع الموازين","ميزان جسم للوزن الكلي، وميزان مطبخ بالجرام للدقة، وميزان شنط للسفر، وكل واحد له حد أقصى ودقة مختلفة."],["معايرة","معايرة الميزان","حط وزن معلوم زي عبوة مقفولة مكتوب وزنها وقارن القراءة، وحط الميزان على أرض صلبة مستوية مش سجادة."],["تذبذب","تذبذب وزن الجسم","وزن الجسم بيتغير خلال اليوم بالميه والأكل والملح، فاوزن في نفس الوقت والظروف وركّز على الاتجاه الأسبوعي."],["طارح","زر الطرح أو التارة","حط الطبق الأول واضغط تارة عشان يصفر، وبعدين ضيف المكونات فتقرأ وزنها بس من غير وزن الطبق."],["وحدات","الجرام والكيلو والرطل","اتأكد من وحدة القياس قبل ما تقرأ، لأن الخلط بين الجرام والأونصة بيبوّظ الوصفة أو حساب الشحن."],["بطارية","بطارية الميزان","القراءة المهزوزة أو الاختفاء المفاجئ غالبًا بطارية ضعيفة، وغيّرها بنفس النوع واتخلص من القديمة بأمان."],["حد أقصى","الحد الأقصى للوزن","تحميل الميزان فوق حده ممكن يبوّظ الحساس، فقسّم الحمل أو استخدم ميزان أنسب للوزن التقيل."],["تنظيف","تنظيف الميزان","امسح السطح بفوطة مندّية ونشّف، وما تغمرش الميزان الإلكتروني في الميه عشان الحساسات ما تتلفش."]],"quiz":[["إيه أهم حاجة تعرفها عن أنواع الموازين؟","ميزان جسم للوزن الكلي، وميزان مطبخ بالجرام للدقة، وميزان شنط للسفر، وكل واحد له حد أقصى ودقة مختلفة."],["في موضوعنا، معايرة الميزان معناها إيه عمليًا؟","حط وزن معلوم زي عبوة مقفولة مكتوب وزنها وقارن القراءة، وحط الميزان على أرض صلبة مستوية مش سجادة."],["لو سألتك عن تذبذب وزن الجسم، هتقول إيه؟","وزن الجسم بيتغير خلال اليوم بالميه والأكل والملح، فاوزن في نفس الوقت والظروف وركّز على الاتجاه الأسبوعي."],["إزاي تتعامل صح مع زر الطرح أو التارة؟","حط الطبق الأول واضغط تارة عشان يصفر، وبعدين ضيف المكونات فتقرأ وزنها بس من غير وزن الطبق."],["إيه أهم حاجة تعرفها عن الجرام والكيلو والرطل؟","اتأكد من وحدة القياس قبل ما تقرأ، لأن الخلط بين الجرام والأونصة بيبوّظ الوصفة أو حساب الشحن."],["في موضوعنا، بطارية الميزان معناها إيه عمليًا؟","القراءة المهزوزة أو الاختفاء المفاجئ غالبًا بطارية ضعيفة، وغيّرها بنفس النوع واتخلص من القديمة بأمان."],["لو سألتك عن الحد الأقصى للوزن، هتقول إيه؟","تحميل الميزان فوق حده ممكن يبوّظ الحساس، فقسّم الحمل أو استخدم ميزان أنسب للوزن التقيل."],["إزاي تتعامل صح مع تنظيف الميزان؟","امسح السطح بفوطة مندّية ونشّف، وما تغمرش الميزان الإلكتروني في الميه عشان الحساسات ما تتلفش."],["إيه أهم تنبيه سلامة في الميزان المنزلي؟","حط الميزان على سطح ثابت، وما تقفش على ميزان جسم مبلول أو مكسور، وبطارية الليثيوم الصغيرة تبعد عن الأطفال لأن بلعها خطر جدًا."],["اديني مثال محسوب يوضح فكرة عملية في الميزان المنزلي؟","مثال محسوب: لو وزن عجينة 850 جرام وعايز تقسمها 5 كور متساوية، كل كورة 170 جرام بالظبط على ميزان المطبخ."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWallclock = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"wallclock","name":"ساعة الحائط","trigger":"ساعة حائط","emoji":"🕰️","intro":"أنا مساعد ساعة الحائط 🕰️ أساعدك تختار المقاس والمكان، تظبط العقارب والبطارية، وتفهم تأخير الساعة وصوت التكتكة. تنبيه سلامة: علّق الساعة على مسمار أو خطاف يتحمل وزنها، وبعّد بطارية الزر الصغيرة عن الأطفال، وما تعلقهاش فوق سرير أو كنبة لو تثبيتها ضعيف.","calcExample":"مثال محسوب: ساعة قطرها 30 سم على حيطة عرضها 3 متر هتبان متناسبة، ولو الحيطة 5 متر ساعة 40 سم هتتقرأ من بعيد أحسن.","concepts":[["مقاس","مقاس ساعة الحائط","الساعة الصغيرة في أوضة واسعة بتتوه، والكبيرة في مكان ضيق بتخنق؛ قيس الحيطة وبص على وضوح الأرقام من أبعد نقطة."],["مكان","مكان التعليق","علّقها في مستوى نظر مريح وبعيد عن الشمس المباشرة والرطوبة، ومركزها فوق قطعة أثاث بيخلي الشكل متوازن."],["بطارية","بطارية الساعة","الساعة اللي بتأخر أو عقرب الثواني بيقف ويرجع غالبًا بطاريتها ضعيفة، وغيّرها بنفس المقاس واتجاه القطبين صح."],["ضبط","ضبط الوقت","لف العقارب من عجلة الضبط الخلفية مش بإيدك على العقرب نفسه عشان ما تعوّجوش أو تبوّظ التروس."],["تكتكة","صوت التكتكة","الساعة الصامتة بحركة انسيابية مناسبة لغرف النوم والمكتب، والتكتكة العادية ممكن تزعج في الهدوء."],["أرقام","وضوح الأرقام","الأرقام الكبيرة والتباين العالي بين العقارب والخلفية أهم من الزخرفة، خصوصًا لكبار السن وضعاف النظر."],["ميكانيكا","الساعة الميكانيكية والبندول","ساعة البندول محتاجة تثبيت مستوي تمامًا وضبط طول البندول، وأي ميل بيوقفها أو يغير سرعتها."],["تنظيف","تنظيف ساعة الحائط","امسح الزجاج والإطار بفوطة ناعمة، وما ترشش منظف جوّه الماكينة، ونشّف أي رطوبة بسرعة."]],"quiz":[["في موضوعنا، مقاس ساعة الحائط معناها إيه عمليًا؟","الساعة الصغيرة في أوضة واسعة بتتوه، والكبيرة في مكان ضيق بتخنق؛ قيس الحيطة وبص على وضوح الأرقام من أبعد نقطة."],["لو سألتك عن مكان التعليق، هتقول إيه؟","علّقها في مستوى نظر مريح وبعيد عن الشمس المباشرة والرطوبة، ومركزها فوق قطعة أثاث بيخلي الشكل متوازن."],["إزاي تتعامل صح مع بطارية الساعة؟","الساعة اللي بتأخر أو عقرب الثواني بيقف ويرجع غالبًا بطاريتها ضعيفة، وغيّرها بنفس المقاس واتجاه القطبين صح."],["إيه أهم حاجة تعرفها عن ضبط الوقت؟","لف العقارب من عجلة الضبط الخلفية مش بإيدك على العقرب نفسه عشان ما تعوّجوش أو تبوّظ التروس."],["في موضوعنا، صوت التكتكة معناها إيه عمليًا؟","الساعة الصامتة بحركة انسيابية مناسبة لغرف النوم والمكتب، والتكتكة العادية ممكن تزعج في الهدوء."],["لو سألتك عن وضوح الأرقام، هتقول إيه؟","الأرقام الكبيرة والتباين العالي بين العقارب والخلفية أهم من الزخرفة، خصوصًا لكبار السن وضعاف النظر."],["إزاي تتعامل صح مع الساعة الميكانيكية والبندول؟","ساعة البندول محتاجة تثبيت مستوي تمامًا وضبط طول البندول، وأي ميل بيوقفها أو يغير سرعتها."],["إيه أهم حاجة تعرفها عن تنظيف ساعة الحائط؟","امسح الزجاج والإطار بفوطة ناعمة، وما ترشش منظف جوّه الماكينة، ونشّف أي رطوبة بسرعة."],["إيه أهم تنبيه سلامة في ساعة الحائط؟","علّق الساعة على مسمار أو خطاف يتحمل وزنها، وبعّد بطارية الزر الصغيرة عن الأطفال، وما تعلقهاش فوق سرير أو كنبة لو تثبيتها ضعيف."],["اديني مثال محسوب يوضح فكرة عملية في ساعة الحائط؟","مثال محسوب: ساعة قطرها 30 سم على حيطة عرضها 3 متر هتبان متناسبة، ولو الحيطة 5 متر ساعة 40 سم هتتقرأ من بعيد أحسن."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMirror = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mirror","name":"المرآة المنزلية","trigger":"مرآة منزلية","emoji":"🪞","intro":"أنا مساعد المرآة المنزلية 🪞 أساعدك تختار المقاس والمكان، تعلّقها بأمان، وتنضفها من غير خطوط أو تلف للطبقة العاكسة. تنبيه سلامة: المرآة التقيلة تتعلق بمسامير وخطافات تتحمل وزنها في حيطة سليمة، والمرآة المشروخة تتشال بحذر لأن حوافها حادة وممكن تقع.","calcExample":"مثال محسوب: مرآة حمام عرضها 80 سم فوق حوض 90 سم بتسيب 5 سم من كل جهة، وده شكل متوازن ومش مزنوق.","concepts":[["مقاس","مقاس المرآة","مرآة الحمام بعرض الحوض أو أقل شوية، ومرآة المدخل الطويلة بتدي إحساس وسع، ومرآة التسريحة على مستوى الوجه وانت قاعد."],["تعليق","تعليق المرآة","وزن المرآة بيحدد نوع التثبيت، والفيشر لازم يناسب الحيطة، وما تعتمدش على لاصق بس في مرآة تقيلة فوق مكان استخدام."],["إضاءة","إضاءة المرآة","نور على جانبي المرآة بيقلل الظل على الوجه أحسن من نور فوقها بس، وده مهم للحلاقة والمكياج."],["تكثيف","ضباب مرآة الحمام","الشفاط والتهوية بيقللوا الضباب، ومرآة بسخان ضد الضباب حل عملي، ومسحها بفوطة ناشفة ناعمة من غير عنف."],["تنظيف","تنظيف المرآة","رش المنظف على الفوطة مش على المرآة مباشرة عشان السائل ما يدخلش ورا الطبقة العاكسة ويعمل بقع سودا على الحواف."],["بقع سودا","البقع السودا على الحواف","دي غالبًا أكسدة الطبقة العاكسة من الرطوبة، وبتتأخر بالتهوية ومنع وصول الميه للحواف، وعلاجها الكامل إعادة فضة عند مختص."],["خداع بصري","المرآة وتوسيع المكان","مرآة قدام شباك بتعكس النور وبتوسع الإحساس، لكن مرآتين قصاد بعض بيعملوا انعكاسات مزعجة أحيانًا."],["إطار","إطار المرآة","الإطار بيحمي الحواف وبيحدد الشكل، وفي الحمام اختار خامة تتحمل الرطوبة وما تصديش أو تنتفخ."]],"quiz":[["لو سألتك عن مقاس المرآة، هتقول إيه؟","مرآة الحمام بعرض الحوض أو أقل شوية، ومرآة المدخل الطويلة بتدي إحساس وسع، ومرآة التسريحة على مستوى الوجه وانت قاعد."],["إزاي تتعامل صح مع تعليق المرآة؟","وزن المرآة بيحدد نوع التثبيت، والفيشر لازم يناسب الحيطة، وما تعتمدش على لاصق بس في مرآة تقيلة فوق مكان استخدام."],["إيه أهم حاجة تعرفها عن إضاءة المرآة؟","نور على جانبي المرآة بيقلل الظل على الوجه أحسن من نور فوقها بس، وده مهم للحلاقة والمكياج."],["في موضوعنا، ضباب مرآة الحمام معناها إيه عمليًا؟","الشفاط والتهوية بيقللوا الضباب، ومرآة بسخان ضد الضباب حل عملي، ومسحها بفوطة ناشفة ناعمة من غير عنف."],["لو سألتك عن تنظيف المرآة، هتقول إيه؟","رش المنظف على الفوطة مش على المرآة مباشرة عشان السائل ما يدخلش ورا الطبقة العاكسة ويعمل بقع سودا على الحواف."],["إزاي تتعامل صح مع البقع السودا على الحواف؟","دي غالبًا أكسدة الطبقة العاكسة من الرطوبة، وبتتأخر بالتهوية ومنع وصول الميه للحواف، وعلاجها الكامل إعادة فضة عند مختص."],["إيه أهم حاجة تعرفها عن المرآة وتوسيع المكان؟","مرآة قدام شباك بتعكس النور وبتوسع الإحساس، لكن مرآتين قصاد بعض بيعملوا انعكاسات مزعجة أحيانًا."],["في موضوعنا، إطار المرآة معناها إيه عمليًا؟","الإطار بيحمي الحواف وبيحدد الشكل، وفي الحمام اختار خامة تتحمل الرطوبة وما تصديش أو تنتفخ."],["إيه أهم تنبيه سلامة في المرآة المنزلية؟","المرآة التقيلة تتعلق بمسامير وخطافات تتحمل وزنها في حيطة سليمة، والمرآة المشروخة تتشال بحذر لأن حوافها حادة وممكن تقع."],["اديني مثال محسوب يوضح فكرة عملية في المرآة المنزلية؟","مثال محسوب: مرآة حمام عرضها 80 سم فوق حوض 90 سم بتسيب 5 سم من كل جهة، وده شكل متوازن ومش مزنوق."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHomeglass = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"homeglass","name":"الزجاج المنزلي","trigger":"زجاج منزلي","emoji":"🪟","intro":"أنا مساعد الزجاج المنزلي 🪟 أساعدك تفرق أنواع الزجاج، تختار سمك مناسب، وتتعامل مع الكسر والخدوش بأمان. تنبيه سلامة: الزجاج المكسور يتلّم بجوانتي سميك وكرتون ومكنسة، وما تمسكش شظية بإيدك العارية، والألواح الكبيرة تتنقل وتتركب بمختص.","calcExample":"مثال محسوب: لوح زجاج 100×50 سم سمكه 6 مم وزنه التقريبي 7.5 كيلو، لأن المتر المسطح من 6 مم حوالي 15 كيلو.","concepts":[["أنواع","أنواع الزجاج","العادي بيكسر شظايا حادة، والسيكوريت بيتحمل وبيتكسر حبيبات صغيرة، والمصفّح بيمسك في طبقة بلاستيك، وكل نوع له استخدام."],["سمك","سمك الزجاج","الرف الزجاجي الصغير سمك أقل، والباب أو الطاولة محتاجين سمك أكبر وسيكوريت، والسمك الغلط خطر حتى لو الشكل حلو."],["سيكوريت","الزجاج السيكوريت","بيتعالج بالحرارة عشان يقوى، وما ينفعش يتقطع أو يتخرم بعد التصنيع، فالمقاسات والفتحات بتتحدد قبل التنفيذ."],["خدوش","خدوش الزجاج","الخدش الخفيف ممكن يتحسن بتلميع مختص، والخدش العميق بيضعف اللوح وبيفضل باين، فاحمِ السطح بقواعد تحت الأواني."],["تنظيف","تنظيف الزجاج","فوطة مايكروفايبر ومنظف زجاج خفيف بيمنعوا الخطوط، والتنظيف في شمس قوية بيخلي المنظف ينشف بسرعة ويعلّم."],["عزل","زجاج عازل للحرارة والصوت","الزجاج المزدوج والمصفّح بيحسنوا العزل، لكن الإطار والجوان جزء أساسي من النتيجة مش اللوح بس."],["حواف","حواف الزجاج","الحافة المصقولة أو المشطوفة أأمن وأشيك من الحافة الحادة، خصوصًا في الطاولات والأرفف المكشوفة."],["تخزين","تخزين ألواح الزجاج","خزّن اللوح واقف بميل بسيط على سطح مستوٍ ومبطن، وما تحطش وزن على حرف واحد عشان ما يشرخش."]],"quiz":[["إزاي تتعامل صح مع أنواع الزجاج؟","العادي بيكسر شظايا حادة، والسيكوريت بيتحمل وبيتكسر حبيبات صغيرة، والمصفّح بيمسك في طبقة بلاستيك، وكل نوع له استخدام."],["إيه أهم حاجة تعرفها عن سمك الزجاج؟","الرف الزجاجي الصغير سمك أقل، والباب أو الطاولة محتاجين سمك أكبر وسيكوريت، والسمك الغلط خطر حتى لو الشكل حلو."],["في موضوعنا، الزجاج السيكوريت معناها إيه عمليًا؟","بيتعالج بالحرارة عشان يقوى، وما ينفعش يتقطع أو يتخرم بعد التصنيع، فالمقاسات والفتحات بتتحدد قبل التنفيذ."],["لو سألتك عن خدوش الزجاج، هتقول إيه؟","الخدش الخفيف ممكن يتحسن بتلميع مختص، والخدش العميق بيضعف اللوح وبيفضل باين، فاحمِ السطح بقواعد تحت الأواني."],["إزاي تتعامل صح مع تنظيف الزجاج؟","فوطة مايكروفايبر ومنظف زجاج خفيف بيمنعوا الخطوط، والتنظيف في شمس قوية بيخلي المنظف ينشف بسرعة ويعلّم."],["إيه أهم حاجة تعرفها عن زجاج عازل للحرارة والصوت؟","الزجاج المزدوج والمصفّح بيحسنوا العزل، لكن الإطار والجوان جزء أساسي من النتيجة مش اللوح بس."],["في موضوعنا، حواف الزجاج معناها إيه عمليًا؟","الحافة المصقولة أو المشطوفة أأمن وأشيك من الحافة الحادة، خصوصًا في الطاولات والأرفف المكشوفة."],["لو سألتك عن تخزين ألواح الزجاج، هتقول إيه؟","خزّن اللوح واقف بميل بسيط على سطح مستوٍ ومبطن، وما تحطش وزن على حرف واحد عشان ما يشرخش."],["إيه أهم تنبيه سلامة في الزجاج المنزلي؟","الزجاج المكسور يتلّم بجوانتي سميك وكرتون ومكنسة، وما تمسكش شظية بإيدك العارية، والألواح الكبيرة تتنقل وتتركب بمختص."],["اديني مثال محسوب يوضح فكرة عملية في الزجاج المنزلي؟","مثال محسوب: لوح زجاج 100×50 سم سمكه 6 مم وزنه التقريبي 7.5 كيلو، لأن المتر المسطح من 6 مم حوالي 15 كيلو."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWallpaper = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"wallpaper","name":"ورق الحائط","trigger":"ورق حائط","emoji":"🎨","intro":"أنا مساعد ورق الحائط 🎨 أساعدك تحسب اللفات، تختار النقشة، وتجهز الحيطة وتلزق من غير فقاعات أو فواصل باينة. تنبيه سلامة: اشتغل على سلم ثابت وما تقفش على كرسي دوّار، واقطع بسكين حاد بعيد عن صوابعك، وهوي الأوضة من ريحة اللاصق.","calcExample":"مثال محسوب: حيطة 4 متر عرض و2.7 ارتفاع مساحتها 10.8 متر مربع، ولفة بتغطي 5 متر مربع فعليًا هتحتاج 3 لفات مع هالك قص ونقشة.","concepts":[["أنواع","أنواع ورق الحائط","الفينيل بيتحمل المسح والرطوبة النسبية، وغير المنسوج أسهل في التركيب والشيل، والورقي العادي أضعف مع الميه."],["حساب","حساب اللفات","احسب مساحة الحيطان واقسم على تغطية اللفة، وزود هالك للنقشة المتكررة والقص، واشتري من نفس رقم التشغيلة عشان اللون يطابق."],["تجهيز","تجهيز الحيطة","الحيطة لازم تكون نضيفة وناشفة ومستوية، والشقوق تتعالج والدهان اللامع يتصنفر خفيف عشان اللاصق يمسك."],["نقشة","مطابقة النقشة","النقشة الكبيرة بتستهلك ورق أكتر في المطابقة، وابدأ من نقطة باينة ورتّب الشرائح قبل اللزق."],["فقاعات","فقاعات الهوا","مرّر أداة تنعيم من النص للحواف وانت بتلزق، والفقاعة الصغيرة بعد النشف ممكن تتعالج بحقنة لاصق بحذر."],["فواصل","الفواصل الباينة","الفاصل بيبان لو الشرائح اتمددت وهي مبلولة وبعدين انكمشت، فما تشدش الورق وحاذي الحواف من غير تراكب."],["رطوبة","ورق الحائط والرطوبة","ما تركبش ورق على حيطة فيها تسريب أو رطوبة طالعة، لأنه هيقشر ويعمل عفن وراه مهما كان اللاصق قوي."],["شيل","شيل ورق الحائط القديم","البخار أو محلول فك الورق بيطري اللاصق، واكشط بزاوية هادية عشان ما تجرحش المحارة."]],"quiz":[["إيه أهم حاجة تعرفها عن أنواع ورق الحائط؟","الفينيل بيتحمل المسح والرطوبة النسبية، وغير المنسوج أسهل في التركيب والشيل، والورقي العادي أضعف مع الميه."],["في موضوعنا، حساب اللفات معناها إيه عمليًا؟","احسب مساحة الحيطان واقسم على تغطية اللفة، وزود هالك للنقشة المتكررة والقص، واشتري من نفس رقم التشغيلة عشان اللون يطابق."],["لو سألتك عن تجهيز الحيطة، هتقول إيه؟","الحيطة لازم تكون نضيفة وناشفة ومستوية، والشقوق تتعالج والدهان اللامع يتصنفر خفيف عشان اللاصق يمسك."],["إزاي تتعامل صح مع مطابقة النقشة؟","النقشة الكبيرة بتستهلك ورق أكتر في المطابقة، وابدأ من نقطة باينة ورتّب الشرائح قبل اللزق."],["إيه أهم حاجة تعرفها عن فقاعات الهوا؟","مرّر أداة تنعيم من النص للحواف وانت بتلزق، والفقاعة الصغيرة بعد النشف ممكن تتعالج بحقنة لاصق بحذر."],["في موضوعنا، الفواصل الباينة معناها إيه عمليًا؟","الفاصل بيبان لو الشرائح اتمددت وهي مبلولة وبعدين انكمشت، فما تشدش الورق وحاذي الحواف من غير تراكب."],["لو سألتك عن ورق الحائط والرطوبة، هتقول إيه؟","ما تركبش ورق على حيطة فيها تسريب أو رطوبة طالعة، لأنه هيقشر ويعمل عفن وراه مهما كان اللاصق قوي."],["إزاي تتعامل صح مع شيل ورق الحائط القديم؟","البخار أو محلول فك الورق بيطري اللاصق، واكشط بزاوية هادية عشان ما تجرحش المحارة."],["إيه أهم تنبيه سلامة في ورق الحائط؟","اشتغل على سلم ثابت وما تقفش على كرسي دوّار، واقطع بسكين حاد بعيد عن صوابعك، وهوي الأوضة من ريحة اللاصق."],["اديني مثال محسوب يوضح فكرة عملية في ورق الحائط؟","مثال محسوب: حيطة 4 متر عرض و2.7 ارتفاع مساحتها 10.8 متر مربع، ولفة بتغطي 5 متر مربع فعليًا هتحتاج 3 لفات مع هالك قص ونقشة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioFlooring = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"flooring","name":"الأرضيات المنزلية","trigger":"أرضيات منزلية","emoji":"🧱","intro":"أنا مساعد الأرضيات المنزلية 🧱 أساعدك تقارن سيراميك وباركيه وفينيل ولامينيت، وتحسب المساحة والهالك والصيانة. تنبيه سلامة: الأرضية المبلولة أو الملمعة زيادة خطر انزلاق، وثبّت السجاد الصغير بلاصق مانع انزلاق، واشتغل بركب محمية في التركيب الطويل.","calcExample":"مثال محسوب: أوضة 5×4 متر مساحتها 20 متر مربع، ومع هالك قص 10٪ هتشتري خامة تغطي 22 متر مربع تقريبًا.","concepts":[["أنواع","أنواع الأرضيات","السيراميك والبورسلين للرطوبة، والباركيه للدفا والشكل، والفينيل عملي ومقاوم للميه، واللامينيت اقتصادي لكنه بيخاف من الميه الواقفة."],["هالك","هالك القص","زود نسبة هالك حسب شكل الأوضة واتجاه التركيب، والتركيب القطري أو النقشات بيستهلك أكتر من المستقيم."],["استواء","استواء الأرضية","الأرضية غير المستوية بتخلي اللامينيت يطقطق والسيراميك يفرقع، فالتسوية قبل التركيب أهم من شكل الخامة."],["تمدد","فاصل التمدد","الخشب واللامينيت بيتمددوا، فسيب فاصل حوالين الحيطان يتغطى بالوزرة، وإلا الأرضية هتقب وتترفع."],["ميه","الأرضيات والميه","امسح الانسكاب بسرعة خصوصًا على فواصل اللامينيت والباركيه، واستخدم ممسحة معصورة مش غرقانة."],["خدوش","حماية من الخدوش","حط لباد تحت رجلين الأثاث، وارفع القطع التقيلة بدل جرها، وحصيرة عند المدخل بتقلل الرمل اللي بيخربش."],["صوت","صوت الأرضية","طبقة عزل تحت اللامينيت والفينيل بتقلل صوت الخطوات، والسجاد في الممرات بيهدي الصدى."],["اختيار","اختيار حسب المكان","المطبخ والحمام محتاجين مقاومة ميه وانزلاق، وغرف النوم الدفا والصوت أهم، والمدخل التحمل وسهولة التنظيف."]],"quiz":[["في موضوعنا، أنواع الأرضيات معناها إيه عمليًا؟","السيراميك والبورسلين للرطوبة، والباركيه للدفا والشكل، والفينيل عملي ومقاوم للميه، واللامينيت اقتصادي لكنه بيخاف من الميه الواقفة."],["لو سألتك عن هالك القص، هتقول إيه؟","زود نسبة هالك حسب شكل الأوضة واتجاه التركيب، والتركيب القطري أو النقشات بيستهلك أكتر من المستقيم."],["إزاي تتعامل صح مع استواء الأرضية؟","الأرضية غير المستوية بتخلي اللامينيت يطقطق والسيراميك يفرقع، فالتسوية قبل التركيب أهم من شكل الخامة."],["إيه أهم حاجة تعرفها عن فاصل التمدد؟","الخشب واللامينيت بيتمددوا، فسيب فاصل حوالين الحيطان يتغطى بالوزرة، وإلا الأرضية هتقب وتترفع."],["في موضوعنا، الأرضيات والميه معناها إيه عمليًا؟","امسح الانسكاب بسرعة خصوصًا على فواصل اللامينيت والباركيه، واستخدم ممسحة معصورة مش غرقانة."],["لو سألتك عن حماية من الخدوش، هتقول إيه؟","حط لباد تحت رجلين الأثاث، وارفع القطع التقيلة بدل جرها، وحصيرة عند المدخل بتقلل الرمل اللي بيخربش."],["إزاي تتعامل صح مع صوت الأرضية؟","طبقة عزل تحت اللامينيت والفينيل بتقلل صوت الخطوات، والسجاد في الممرات بيهدي الصدى."],["إيه أهم حاجة تعرفها عن اختيار حسب المكان؟","المطبخ والحمام محتاجين مقاومة ميه وانزلاق، وغرف النوم الدفا والصوت أهم، والمدخل التحمل وسهولة التنظيف."],["إيه أهم تنبيه سلامة في الأرضيات المنزلية؟","الأرضية المبلولة أو الملمعة زيادة خطر انزلاق، وثبّت السجاد الصغير بلاصق مانع انزلاق، واشتغل بركب محمية في التركيب الطويل."],["اديني مثال محسوب يوضح فكرة عملية في الأرضيات المنزلية؟","مثال محسوب: أوضة 5×4 متر مساحتها 20 متر مربع، ومع هالك قص 10٪ هتشتري خامة تغطي 22 متر مربع تقريبًا."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCeramic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"ceramic","name":"السيراميك المنزلي","trigger":"سيراميك منزلي","emoji":"🔷","intro":"أنا مساعد السيراميك المنزلي 🔷 أساعدك تختار بلاط الأرضية والحيطة، تحسب الكمية، وتفهم الفواصل والترويبة والتطبيل. تنبيه سلامة: اقطع السيراميك بنضارة أمان وقفاز لأن الشظايا حادة، وما تمشيش حافي على بلاط مكسور أو أرضية لسه بتتركب.","calcExample":"مثال محسوب: حمام أرضيته 2×1.5 متر مساحته 3 متر مربع، ومع هالك 15٪ للقص حوالين الصرف هتشتري 3.45 متر مربع تقريبًا.","concepts":[["أرضية وحيطة","بلاط أرضية وحيطة","بلاط الأرضية أسمك وأقوى ضد الاحتكاك والانزلاق، وبلاط الحيطة أخف وأملس، وما ينفعش تبدلهم ببعض."],["مقاس","مقاس البلاطة","البلاط الكبير بيقلل الفواصل وبيوسع الشكل لكنه محتاج أرضية مستوية وتركيب أدق، والصغير أسهل في الحمامات المليانة قص."],["فواصل","فواصل البلاط","الفاصل بيسمح بحركة بسيطة وبيخفي فروق المقاس، وكل ما البلاط كبر احتاج فاصل مضبوط وصلبان تركيب."],["ترويبة","الترويبة أو الجراوت","الترويبة بتقفل الفواصل وبتحمي من الميه، ولونها بيغير شكل الأرضية كله، ونضفها بفرشة ومنظف مناسب مش حمض قوي."],["تطبيل","البلاط المطبّل","صوت أجوف عند الخبط معناه فراغ تحت البلاطة، وممكن تشرخ مع الحمل؛ علاجها فك وإعادة تركيب لو منتشرة."],["انزلاق","مقاومة الانزلاق","للحمام والمطبخ اختار سطح مطفي مصنف ضد الانزلاق، والبلاط اللامع وهو مبلول خطر خصوصًا لكبار السن."],["قص","قص البلاط","القص المستقيم بماكينة بلاط، والفتحات الدائرية ببنطة ماسية وميه للتبريد، وجرّب على بلاطة خردة الأول."],["احتياطي","بلاط احتياطي","احتفظ ببلاطات من نفس التشغيلة بعد التركيب، لأن نفس الموديل بعد سنين لونه ومقاسه ممكن يختلفوا."]],"quiz":[["لو سألتك عن بلاط أرضية وحيطة، هتقول إيه؟","بلاط الأرضية أسمك وأقوى ضد الاحتكاك والانزلاق، وبلاط الحيطة أخف وأملس، وما ينفعش تبدلهم ببعض."],["إزاي تتعامل صح مع مقاس البلاطة؟","البلاط الكبير بيقلل الفواصل وبيوسع الشكل لكنه محتاج أرضية مستوية وتركيب أدق، والصغير أسهل في الحمامات المليانة قص."],["إيه أهم حاجة تعرفها عن فواصل البلاط؟","الفاصل بيسمح بحركة بسيطة وبيخفي فروق المقاس، وكل ما البلاط كبر احتاج فاصل مضبوط وصلبان تركيب."],["في موضوعنا، الترويبة أو الجراوت معناها إيه عمليًا؟","الترويبة بتقفل الفواصل وبتحمي من الميه، ولونها بيغير شكل الأرضية كله، ونضفها بفرشة ومنظف مناسب مش حمض قوي."],["لو سألتك عن البلاط المطبّل، هتقول إيه؟","صوت أجوف عند الخبط معناه فراغ تحت البلاطة، وممكن تشرخ مع الحمل؛ علاجها فك وإعادة تركيب لو منتشرة."],["إزاي تتعامل صح مع مقاومة الانزلاق؟","للحمام والمطبخ اختار سطح مطفي مصنف ضد الانزلاق، والبلاط اللامع وهو مبلول خطر خصوصًا لكبار السن."],["إيه أهم حاجة تعرفها عن قص البلاط؟","القص المستقيم بماكينة بلاط، والفتحات الدائرية ببنطة ماسية وميه للتبريد، وجرّب على بلاطة خردة الأول."],["في موضوعنا، بلاط احتياطي معناها إيه عمليًا؟","احتفظ ببلاطات من نفس التشغيلة بعد التركيب، لأن نفس الموديل بعد سنين لونه ومقاسه ممكن يختلفوا."],["إيه أهم تنبيه سلامة في السيراميك المنزلي؟","اقطع السيراميك بنضارة أمان وقفاز لأن الشظايا حادة، وما تمشيش حافي على بلاط مكسور أو أرضية لسه بتتركب."],["اديني مثال محسوب يوضح فكرة عملية في السيراميك المنزلي؟","مثال محسوب: حمام أرضيته 2×1.5 متر مساحته 3 متر مربع، ومع هالك 15٪ للقص حوالين الصرف هتشتري 3.45 متر مربع تقريبًا."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMarble = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"marble","name":"الرخام المنزلي","trigger":"رخام منزلي","emoji":"🗿","intro":"أنا مساعد الرخام المنزلي 🗿 أساعدك تختار رخام أرضية وسلالم ومطبخ، وتحافظ عليه من البقع والخدش والحموضة. تنبيه سلامة: الرخام تقيل وزلق وهو مبلول، فالتركيب والرفع بمختصين ومعدات، وما تحطش أحماض قوية عليه لأنها بتاكل سطحه وتطفي لمعته.","calcExample":"مثال محسوب: سطح مطبخ طوله 3 متر وعمقه 0.65 متر مساحته 1.95 متر مربع، وزود هالك قص وفتحة حوض قبل ما تطلب اللوح.","concepts":[["طبيعي وصناعي","رخام طبيعي وصناعي","الطبيعي كل لوح له عروق مختلفة ومسامية أعلى، والصناعي أثبت لونًا وأسهل صيانة غالبًا لكنه بيتأثر بالحرارة العالية حسب نوعه."],["مسامية","مسامية الرخام","الرخام بيمتص السوائل الملونة لو مش معزول، فالعزل الدوري ومسح الانسكاب بسرعة بيحموه من البقع."],["حموضة","الحموضة والرخام","الليمون والخل والطماطم بيتركوا أثر باهت على الرخام الطبيعي، فاستخدم ألواح تقطيع وقواعد تحت الأواني الحمضية."],["لمعة","لمعة الرخام","التلميع بالكريستال عند مختص بيرجع اللمعة، والمنظفات الكاشطة في البيت بتخربش وتطفي السطح مع الوقت."],["سلالم","رخام السلالم","درجة السلم محتاجة حافة مانعة انزلاق أو تخشين بسيط، والرخام اللامع المبلول على سلم خطر حقيقي."],["خدوش","خدوش الرخام","الخدش الخفيف ممكن يتلمع، والعميق محتاج معالجة مختص، وحط لباد تحت الأثاث والأجهزة على الأرضية الرخام."],["تركيب","تركيب الرخام","الأرضية تحت الرخام لازم مستوية وجافة، والتركيب بمونة أو لاصق مناسب للوزن، والفواصل الضيقة المضبوطة بتدي شكل فخم."],["اختيار لون","اختيار لون الرخام","الفاتح بيبين البقع والشعر، والغامق بيبين التراب وبصمات الميه، فاختار حسب المكان وقدرتك على الصيانة."]],"quiz":[["إزاي تتعامل صح مع رخام طبيعي وصناعي؟","الطبيعي كل لوح له عروق مختلفة ومسامية أعلى، والصناعي أثبت لونًا وأسهل صيانة غالبًا لكنه بيتأثر بالحرارة العالية حسب نوعه."],["إيه أهم حاجة تعرفها عن مسامية الرخام؟","الرخام بيمتص السوائل الملونة لو مش معزول، فالعزل الدوري ومسح الانسكاب بسرعة بيحموه من البقع."],["في موضوعنا، الحموضة والرخام معناها إيه عمليًا؟","الليمون والخل والطماطم بيتركوا أثر باهت على الرخام الطبيعي، فاستخدم ألواح تقطيع وقواعد تحت الأواني الحمضية."],["لو سألتك عن لمعة الرخام، هتقول إيه؟","التلميع بالكريستال عند مختص بيرجع اللمعة، والمنظفات الكاشطة في البيت بتخربش وتطفي السطح مع الوقت."],["إزاي تتعامل صح مع رخام السلالم؟","درجة السلم محتاجة حافة مانعة انزلاق أو تخشين بسيط، والرخام اللامع المبلول على سلم خطر حقيقي."],["إيه أهم حاجة تعرفها عن خدوش الرخام؟","الخدش الخفيف ممكن يتلمع، والعميق محتاج معالجة مختص، وحط لباد تحت الأثاث والأجهزة على الأرضية الرخام."],["في موضوعنا، تركيب الرخام معناها إيه عمليًا؟","الأرضية تحت الرخام لازم مستوية وجافة، والتركيب بمونة أو لاصق مناسب للوزن، والفواصل الضيقة المضبوطة بتدي شكل فخم."],["لو سألتك عن اختيار لون الرخام، هتقول إيه؟","الفاتح بيبين البقع والشعر، والغامق بيبين التراب وبصمات الميه، فاختار حسب المكان وقدرتك على الصيانة."],["إيه أهم تنبيه سلامة في الرخام المنزلي؟","الرخام تقيل وزلق وهو مبلول، فالتركيب والرفع بمختصين ومعدات، وما تحطش أحماض قوية عليه لأنها بتاكل سطحه وتطفي لمعته."],["اديني مثال محسوب يوضح فكرة عملية في الرخام المنزلي؟","مثال محسوب: سطح مطبخ طوله 3 متر وعمقه 0.65 متر مساحته 1.95 متر مربع، وزود هالك قص وفتحة حوض قبل ما تطلب اللوح."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioKitchentools = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kitchentools","name":"أدوات المطبخ","trigger":"مطبخ","emoji":"🍳","intro":"أنا مساعد أدوات المطبخ 🍳 أساعدك تبني طقم عملي من غير زحمة، تختار خامات تتحمل، وتنظم الدرج والرخامة. تنبيه سلامة: خلي الأدوات الحادة والساخنة بعيد عن حافة الرخامة والأطفال، وما تستخدمش أداة بلاستيك في طاسة سخنة جدًا فتسيح.","calcExample":"مثال محسوب: لو ميزانية أدواتك 1000 جنيه، خصص النص للسكينة والحلة الأساسية والربع لأدوات قياس وتقليب والباقي لحاجات صغيرة بتستخدمها فعلًا.","concepts":[["أساسيات","أساسيات المطبخ","سكينة شيف، لوح تقطيع، حلة، طاسة، معلقة خشب، مغرفة، مصفاة، وميزان مطبخ بيغطوا أغلب الطبخ اليومي."],["خامات","خامات الأدوات","الستانلس بيتحمل ويتنضف بسهولة، والسيليكون للحرارة والأسطح غير اللاصقة، والخشب لطيف على الطاسات لكنه بيمتص ريحة وميه."],["قياس","أدوات القياس","أكواب ومعالق قياس وميزان بيخلوا الوصفة تتكرر بنفس النتيجة، خصوصًا في الحلويات والمخبوزات."],["تنظيم","تنظيم الدرج","قسم الدرج حسب الاستخدام اليومي، والحاجات النادرة فوق أو ورا، وكل أداة ما اتستخدمتش سنة غالبًا مش أساسية."],["مبشرة","المبشرة والمقشرة","المبشرة الحادة والمقشرة السريعة بيوفروا وقت، وامسك الخضار بثبات ووقف قبل ما صوابعك تقرب من النصل."],["فتاحة","فتاحات العلب والبرطمانات","الفتاحة النضيفة بتقطع من غير حواف حادة، وغسيلها بعد الاستخدام بيمنع صدأ وتلوث الأكل."],["حرارة","أدوات تتحمل الحرارة","راجع درجة تحمل السيليكون والبلاستيك قبل ما تسيبهم في حلة على النار، والمعلقة المعدن بتسخن بسرعة."],["شراء","شراء ذكي للأدوات","اشتري الجودة في اللي بتستخدمه كل يوم، ووفر في النادر، وتجنب الأطقم الضخمة اللي نصها بيتركن."]],"quiz":[["إيه أهم حاجة تعرفها عن أساسيات المطبخ؟","سكينة شيف، لوح تقطيع، حلة، طاسة، معلقة خشب، مغرفة، مصفاة، وميزان مطبخ بيغطوا أغلب الطبخ اليومي."],["في موضوعنا، خامات الأدوات معناها إيه عمليًا؟","الستانلس بيتحمل ويتنضف بسهولة، والسيليكون للحرارة والأسطح غير اللاصقة، والخشب لطيف على الطاسات لكنه بيمتص ريحة وميه."],["لو سألتك عن أدوات القياس، هتقول إيه؟","أكواب ومعالق قياس وميزان بيخلوا الوصفة تتكرر بنفس النتيجة، خصوصًا في الحلويات والمخبوزات."],["إزاي تتعامل صح مع تنظيم الدرج؟","قسم الدرج حسب الاستخدام اليومي، والحاجات النادرة فوق أو ورا، وكل أداة ما اتستخدمتش سنة غالبًا مش أساسية."],["إيه أهم حاجة تعرفها عن المبشرة والمقشرة؟","المبشرة الحادة والمقشرة السريعة بيوفروا وقت، وامسك الخضار بثبات ووقف قبل ما صوابعك تقرب من النصل."],["في موضوعنا، فتاحات العلب والبرطمانات معناها إيه عمليًا؟","الفتاحة النضيفة بتقطع من غير حواف حادة، وغسيلها بعد الاستخدام بيمنع صدأ وتلوث الأكل."],["لو سألتك عن أدوات تتحمل الحرارة، هتقول إيه؟","راجع درجة تحمل السيليكون والبلاستيك قبل ما تسيبهم في حلة على النار، والمعلقة المعدن بتسخن بسرعة."],["إزاي تتعامل صح مع شراء ذكي للأدوات؟","اشتري الجودة في اللي بتستخدمه كل يوم، ووفر في النادر، وتجنب الأطقم الضخمة اللي نصها بيتركن."],["إيه أهم تنبيه سلامة في أدوات المطبخ؟","خلي الأدوات الحادة والساخنة بعيد عن حافة الرخامة والأطفال، وما تستخدمش أداة بلاستيك في طاسة سخنة جدًا فتسيح."],["اديني مثال محسوب يوضح فكرة عملية في أدوات المطبخ؟","مثال محسوب: لو ميزانية أدواتك 1000 جنيه، خصص النص للسكينة والحلة الأساسية والربع لأدوات قياس وتقليب والباقي لحاجات صغيرة بتستخدمها فعلًا."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioKitchenknives = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kitchenknives","name":"سكاكين المطبخ","trigger":"سكاكين مطبخ","emoji":"🔪","intro":"أنا مساعد سكاكين المطبخ 🔪 أساعدك تختار سكينة شيف وسكينة خضار، تمسك وتقطع بأمان، وتسن وتحافظ على النصل. تنبيه سلامة: قطّع بعيد عن جسمك وخلي صوابع الإيد التانية مخلبة لجوه، وما تمسكش سكينة واقعة، وخزّن السكاكين بعيد عن متناول الأطفال.","calcExample":"مثال محسوب: سكينة شيف طول نصلها 20 سم مناسبة لمعظم التقطيع، وسكينة صغيرة 9 سم للتقشير والشغل الدقيق في الإيد.","concepts":[["أنواع","أنواع السكاكين","سكينة الشيف للعام، والخضار الصغيرة للدقيق، والمسننة للعيش والطماطم، وسكينة العظم أقوى وأسمك للفك حوالين العضم."],["مسكة","مسكة السكينة","امسك النصل من أوله بصابعين والمقبض بباقي الإيد للتحكم، والمسكة المريحة أهم من شكل المقبض."],["مخلب","وضعية المخلب","لف صوابع الإيد اللي ماسكة الأكل لجوه وخلي مفاصلك دليل للنصل، عشان السكينة تنزلق على المفصل مش الصباع."],["سن","سن السكينة","المسن بيعدل حد النصل، وحجر السن أو المبراة بيشيل معدن ويرجع الحد، والسكينة التلمة أخطر لأنها بتزحلق وتحتاج ضغط."],["لوح","لوح التقطيع","اللوح الخشب أو البلاستيك بيحافظ على الحد، والزجاج والرخام بيبوّظوا السكينة بسرعة وبيزحلقوا الأكل."],["غسيل","غسيل السكاكين","اغسلها بإيدك ونشّفها على طول، وغسالة الأطباق بتخبط النصل وبتبهت المقبض وبتعرضك لجرح وانت بتفضيها."],["تخزين","تخزين السكاكين","شريط مغناطيسي أو قالب أو غطا نصل بيحمي الحد والصوابع، والدرج السايب بيبوّظ النصل وبيخبي الخطر."],["نصل","خامة النصل","الستانلس عالي الكربون بيمسك حد كويس ومقاوم صدأ نسبيًا، والنصل السميك للشغل التقيل والرفيع للتقطيع الناعم."]],"quiz":[["في موضوعنا، أنواع السكاكين معناها إيه عمليًا؟","سكينة الشيف للعام، والخضار الصغيرة للدقيق، والمسننة للعيش والطماطم، وسكينة العظم أقوى وأسمك للفك حوالين العضم."],["لو سألتك عن مسكة السكينة، هتقول إيه؟","امسك النصل من أوله بصابعين والمقبض بباقي الإيد للتحكم، والمسكة المريحة أهم من شكل المقبض."],["إزاي تتعامل صح مع وضعية المخلب؟","لف صوابع الإيد اللي ماسكة الأكل لجوه وخلي مفاصلك دليل للنصل، عشان السكينة تنزلق على المفصل مش الصباع."],["إيه أهم حاجة تعرفها عن سن السكينة؟","المسن بيعدل حد النصل، وحجر السن أو المبراة بيشيل معدن ويرجع الحد، والسكينة التلمة أخطر لأنها بتزحلق وتحتاج ضغط."],["في موضوعنا، لوح التقطيع معناها إيه عمليًا؟","اللوح الخشب أو البلاستيك بيحافظ على الحد، والزجاج والرخام بيبوّظوا السكينة بسرعة وبيزحلقوا الأكل."],["لو سألتك عن غسيل السكاكين، هتقول إيه؟","اغسلها بإيدك ونشّفها على طول، وغسالة الأطباق بتخبط النصل وبتبهت المقبض وبتعرضك لجرح وانت بتفضيها."],["إزاي تتعامل صح مع تخزين السكاكين؟","شريط مغناطيسي أو قالب أو غطا نصل بيحمي الحد والصوابع، والدرج السايب بيبوّظ النصل وبيخبي الخطر."],["إيه أهم حاجة تعرفها عن خامة النصل؟","الستانلس عالي الكربون بيمسك حد كويس ومقاوم صدأ نسبيًا، والنصل السميك للشغل التقيل والرفيع للتقطيع الناعم."],["إيه أهم تنبيه سلامة في سكاكين المطبخ؟","قطّع بعيد عن جسمك وخلي صوابع الإيد التانية مخلبة لجوه، وما تمسكش سكينة واقعة، وخزّن السكاكين بعيد عن متناول الأطفال."],["اديني مثال محسوب يوضح فكرة عملية في سكاكين المطبخ؟","مثال محسوب: سكينة شيف طول نصلها 20 سم مناسبة لمعظم التقطيع، وسكينة صغيرة 9 سم للتقشير والشغل الدقيق في الإيد."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCookware = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cookware","name":"أواني الطبخ","trigger":"أواني طبخ","emoji":"🍲","intro":"أنا مساعد أواني الطبخ 🍲 أساعدك تختار حلة وطاسة بخامة مناسبة، تفهم غير اللاصق والستانلس والزهر، وتحافظ عليهم. تنبيه سلامة: ما تحطش حلة فاضية على نار عالية مدة طويلة، واستخدم ماسك ناشف للمقابض السخنة، وما تصبش ميه باردة في طاسة زهر سخنة فتشرخ.","calcExample":"مثال محسوب: حلة قطرها 24 سم وارتفاعها 12 سم حجمها التقريبي 5.4 لتر، وهي مناسبة لعيلة صغيرة في الشوربة والمكرونة.","concepts":[["ستانلس","الستانلس ستيل","بيتحمل وبيحمر الأكل كويس وبيتنضف بقوة، وقاعدته السميكة بتوزع الحرارة، لكنه بيلزق لو الطاسة مش سخنة كفاية قبل الزيت."],["غير لاصق","الطاسة غير اللاصقة","ممتازة للبيض والسمك والحرارة المتوسطة، لكن طلاءها بيتلف بالحرارة العالية والأدوات المعدن والغسيل الخشن."],["زهر","الحديد الزهر","بيحتفظ بالحرارة وبيعيش عمر طويل وبيعمل قشرة تحمير ممتازة، لكنه تقيل وبيحتاج تنشيف وتزييت ضد الصدأ."],["ألومنيوم","الألومنيوم","خفيف وسريع التسخين ورخيص، لكنه بيتفاعل مع الأكل الحمضي وبيتعوّج لو خفيف، والمؤنود أتحمل منه."],["قاعدة","قاعدة الحلة","القاعدة المسطحة السميكة بتقعد ثابتة على البوتاجاز وبتوزع الحرارة، والقاعدة المعووجة بتلف وبتسخن بشكل غير متساوي."],["غطا","الغطا الزجاج والمعدن","الزجاج بيخليك تراقب من غير ما تفتح وتفقد بخار، والمعدن أتحمل للفرن لو مقبضه يتحمل الحرارة."],["مقابض","المقابض","المقبض المثبت بمسامير أو لحام قوي وبيعزل الحرارة نسبيًا أهم من الشكل، وراجع رخاوة المقبض قبل ما ترفع حلة مليانة."],["تنظيف","تنظيف الأواني المحروقة","انقع بميه دافية وصابون، والستانلس يتحمل بيكربونات وفرك، وغير اللاصق يتعامل بنعومة عشان الطلاء ما يتقشرش."]],"quiz":[["لو سألتك عن الستانلس ستيل، هتقول إيه؟","بيتحمل وبيحمر الأكل كويس وبيتنضف بقوة، وقاعدته السميكة بتوزع الحرارة، لكنه بيلزق لو الطاسة مش سخنة كفاية قبل الزيت."],["إزاي تتعامل صح مع الطاسة غير اللاصقة؟","ممتازة للبيض والسمك والحرارة المتوسطة، لكن طلاءها بيتلف بالحرارة العالية والأدوات المعدن والغسيل الخشن."],["إيه أهم حاجة تعرفها عن الحديد الزهر؟","بيحتفظ بالحرارة وبيعيش عمر طويل وبيعمل قشرة تحمير ممتازة، لكنه تقيل وبيحتاج تنشيف وتزييت ضد الصدأ."],["في موضوعنا، الألومنيوم معناها إيه عمليًا؟","خفيف وسريع التسخين ورخيص، لكنه بيتفاعل مع الأكل الحمضي وبيتعوّج لو خفيف، والمؤنود أتحمل منه."],["لو سألتك عن قاعدة الحلة، هتقول إيه؟","القاعدة المسطحة السميكة بتقعد ثابتة على البوتاجاز وبتوزع الحرارة، والقاعدة المعووجة بتلف وبتسخن بشكل غير متساوي."],["إزاي تتعامل صح مع الغطا الزجاج والمعدن؟","الزجاج بيخليك تراقب من غير ما تفتح وتفقد بخار، والمعدن أتحمل للفرن لو مقبضه يتحمل الحرارة."],["إيه أهم حاجة تعرفها عن المقابض؟","المقبض المثبت بمسامير أو لحام قوي وبيعزل الحرارة نسبيًا أهم من الشكل، وراجع رخاوة المقبض قبل ما ترفع حلة مليانة."],["في موضوعنا، تنظيف الأواني المحروقة معناها إيه عمليًا؟","انقع بميه دافية وصابون، والستانلس يتحمل بيكربونات وفرك، وغير اللاصق يتعامل بنعومة عشان الطلاء ما يتقشرش."],["إيه أهم تنبيه سلامة في أواني الطبخ؟","ما تحطش حلة فاضية على نار عالية مدة طويلة، واستخدم ماسك ناشف للمقابض السخنة، وما تصبش ميه باردة في طاسة زهر سخنة فتشرخ."],["اديني مثال محسوب يوضح فكرة عملية في أواني الطبخ؟","مثال محسوب: حلة قطرها 24 سم وارتفاعها 12 سم حجمها التقريبي 5.4 لتر، وهي مناسبة لعيلة صغيرة في الشوربة والمكرونة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPlates = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"plates","name":"أطباق التقديم","trigger":"أطباق تقديم","emoji":"🍽️","intro":"أنا مساعد أطباق التقديم 🍽️ أساعدك تختار مقاس وخامة الأطباق، ترتب السفرة، وتحافظ عليها من الكسر والخدش. تنبيه سلامة: الأطباق المشروخة أو المدهّبة ما تدخلش ميكروويف، واحمل الطبق السخن بماسك، وما تكدسش أطباق تقيلة فوق بعض بشكل يوقعها.","calcExample":"مثال محسوب: لو عندك عزومة 8 أفراد، هتحتاج 8 أطباق رئيسية و8 شوربة و8 حلو، وزود طبقين احتياطي من كل نوع للكسر أو الضيف الزيادة.","concepts":[["خامات","خامات الأطباق","البورسلين أنيق ومتحمل، والسيراميك أتقل وأرخص، والميلامين خفيف للأطفال والخارجي لكنه مش للميكروويف والحرارة العالية."],["مقاسات","مقاسات الأطباق","الطبق الرئيسي حوالين 26 سم، وطبق الحلو أصغر، وطبق الشوربة عميق، والمقاس الكبير زيادة بيخلي الحصة تبان قليلة."],["ترتيب سفرة","ترتيب السفرة","الطبق الرئيسي قدام الكرسي، والشوكة شمال والسكينة يمين وحدها ناحية الطبق، وكباية الميه فوق السكينة تقريبًا."],["تقديم","أطباق التقديم الكبيرة","الصينية أو السرفيس الواسع بيبرز الأكل وبيسهل النقل، وسخّن طبق التقديم للأكل السخن عشان ما يبردش بسرعة."],["تخزين","تخزين الأطباق","حط فاصل قماش أو ورق بين الأطباق المزخرفة، وما تكدسش أكتر من قدرة الرف أو إيدك وانت بترفعهم."],["غسيل","غسيل الأطباق","اشطف بقايا الأكل قبل غسالة الأطباق، ورتب الأطباق بميل عشان الميه توصل، والدهبي والفضي يفضل غسيل يدوي."],["كسر","شرخ الطبق","الشرخ الشعري بيجمع بكتيريا وبيضعف الطبق، فاستخدمه للزينة أو ارميه بدل تقديم أكل سخن فيه."],["اختيار طقم","اختيار طقم أطباق","اختار لون سادة يليق على أكلات كتير وقطع قابلة للشراء منفردة، عشان كسر طبق ما يبوّظش الطقم كله."]],"quiz":[["إزاي تتعامل صح مع خامات الأطباق؟","البورسلين أنيق ومتحمل، والسيراميك أتقل وأرخص، والميلامين خفيف للأطفال والخارجي لكنه مش للميكروويف والحرارة العالية."],["إيه أهم حاجة تعرفها عن مقاسات الأطباق؟","الطبق الرئيسي حوالين 26 سم، وطبق الحلو أصغر، وطبق الشوربة عميق، والمقاس الكبير زيادة بيخلي الحصة تبان قليلة."],["في موضوعنا، ترتيب السفرة معناها إيه عمليًا؟","الطبق الرئيسي قدام الكرسي، والشوكة شمال والسكينة يمين وحدها ناحية الطبق، وكباية الميه فوق السكينة تقريبًا."],["لو سألتك عن أطباق التقديم الكبيرة، هتقول إيه؟","الصينية أو السرفيس الواسع بيبرز الأكل وبيسهل النقل، وسخّن طبق التقديم للأكل السخن عشان ما يبردش بسرعة."],["إزاي تتعامل صح مع تخزين الأطباق؟","حط فاصل قماش أو ورق بين الأطباق المزخرفة، وما تكدسش أكتر من قدرة الرف أو إيدك وانت بترفعهم."],["إيه أهم حاجة تعرفها عن غسيل الأطباق؟","اشطف بقايا الأكل قبل غسالة الأطباق، ورتب الأطباق بميل عشان الميه توصل، والدهبي والفضي يفضل غسيل يدوي."],["في موضوعنا، شرخ الطبق معناها إيه عمليًا؟","الشرخ الشعري بيجمع بكتيريا وبيضعف الطبق، فاستخدمه للزينة أو ارميه بدل تقديم أكل سخن فيه."],["لو سألتك عن اختيار طقم أطباق، هتقول إيه؟","اختار لون سادة يليق على أكلات كتير وقطع قابلة للشراء منفردة، عشان كسر طبق ما يبوّظش الطقم كله."],["إيه أهم تنبيه سلامة في أطباق التقديم؟","الأطباق المشروخة أو المدهّبة ما تدخلش ميكروويف، واحمل الطبق السخن بماسك، وما تكدسش أطباق تقيلة فوق بعض بشكل يوقعها."],["اديني مثال محسوب يوضح فكرة عملية في أطباق التقديم؟","مثال محسوب: لو عندك عزومة 8 أفراد، هتحتاج 8 أطباق رئيسية و8 شوربة و8 حلو، وزود طبقين احتياطي من كل نوع للكسر أو الضيف الزيادة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCups = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cups","name":"الأكواب المنزلية","trigger":"أكواب منزلية","emoji":"🥛","intro":"أنا مساعد الأكواب المنزلية 🥛 أساعدك تختار كباية ومج وفنجان لكل مشروب، وتحافظ على الزجاج من الكسر والترسبات. تنبيه سلامة: المشروب السخن في كباية زجاج رفيعة ممكن يشرخها من الصدمة الحرارية، وما تستخدمش كباية مشروخة الحافة عشان ما تعورش الشفايف.","calcExample":"مثال محسوب: لو هتقدم عصير لعشرة أفراد وكباية كل واحد 250 مللي، هتحتاج 2.5 لتر عصير على الأقل غير الزيادة.","concepts":[["أنواع","أنواع الأكواب","كباية الميه الطويلة، ومج الشاي والقهوة بمقبض، وفنجان الإسبريسو الصغير، وكاس العصير، وكل شكل بيأثر على الحرارة والرغوة."],["خامات","خامات الأكواب","الزجاج نقي الشكل، والبورسلين بيحتفظ بالحرارة، والستانلس المعزول للتنقل، والبلاستيك الخفيف للأطفال والرحلات."],["حرارة","الأكواب والمشروبات السخنة","المج السميك بيهدي حرارة المشروب أبطأ من الرفيع، والمقبض بيحمي صوابعك، والغطا بيقلل الفقد والانسكاب."],["ترسبات","ترسبات الشاي والقهوة","بيكربونات الصودا بميه دافية بتشيل اصفرار المج، والفرك الخشن بيخربش الزجاج وبيخليه يلم وسخ أسرع."],["كسر","كسر الكباية","لم الشظايا بكرتون مبلول ومكنسة وبعدين امسح، وما تمشيش حافي في مكان الكسر حتى بعد التنظيف الأول."],["تخزين","تخزين الأكواب","رتبها واقفة على قاعدتها أو مقلوبة على سطح نضيف، والتكديس جوّه بعضه بيحشر وبيكسر الحواف."],["قياس","الكباية كوحدة قياس","كباية الوصفات القياسية 240 مللي تقريبًا، وكباية البيت العادية بتختلف، فاستخدم أداة قياس في الحلويات."],["اختيار","اختيار أكواب عملية","قاعدة ثابتة وحافة ناعمة وحجم يناسب غسالة الأطباق والدولاب أهم من الزخرفة اللي بتتقشر."]],"quiz":[["إيه أهم حاجة تعرفها عن أنواع الأكواب؟","كباية الميه الطويلة، ومج الشاي والقهوة بمقبض، وفنجان الإسبريسو الصغير، وكاس العصير، وكل شكل بيأثر على الحرارة والرغوة."],["في موضوعنا، خامات الأكواب معناها إيه عمليًا؟","الزجاج نقي الشكل، والبورسلين بيحتفظ بالحرارة، والستانلس المعزول للتنقل، والبلاستيك الخفيف للأطفال والرحلات."],["لو سألتك عن الأكواب والمشروبات السخنة، هتقول إيه؟","المج السميك بيهدي حرارة المشروب أبطأ من الرفيع، والمقبض بيحمي صوابعك، والغطا بيقلل الفقد والانسكاب."],["إزاي تتعامل صح مع ترسبات الشاي والقهوة؟","بيكربونات الصودا بميه دافية بتشيل اصفرار المج، والفرك الخشن بيخربش الزجاج وبيخليه يلم وسخ أسرع."],["إيه أهم حاجة تعرفها عن كسر الكباية؟","لم الشظايا بكرتون مبلول ومكنسة وبعدين امسح، وما تمشيش حافي في مكان الكسر حتى بعد التنظيف الأول."],["في موضوعنا، تخزين الأكواب معناها إيه عمليًا؟","رتبها واقفة على قاعدتها أو مقلوبة على سطح نضيف، والتكديس جوّه بعضه بيحشر وبيكسر الحواف."],["لو سألتك عن الكباية كوحدة قياس، هتقول إيه؟","كباية الوصفات القياسية 240 مللي تقريبًا، وكباية البيت العادية بتختلف، فاستخدم أداة قياس في الحلويات."],["إزاي تتعامل صح مع اختيار أكواب عملية؟","قاعدة ثابتة وحافة ناعمة وحجم يناسب غسالة الأطباق والدولاب أهم من الزخرفة اللي بتتقشر."],["إيه أهم تنبيه سلامة في الأكواب المنزلية؟","المشروب السخن في كباية زجاج رفيعة ممكن يشرخها من الصدمة الحرارية، وما تستخدمش كباية مشروخة الحافة عشان ما تعورش الشفايف."],["اديني مثال محسوب يوضح فكرة عملية في الأكواب المنزلية؟","مثال محسوب: لو هتقدم عصير لعشرة أفراد وكباية كل واحد 250 مللي، هتحتاج 2.5 لتر عصير على الأقل غير الزيادة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHomegarden = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"homegarden","name":"الحديقة المنزلية","trigger":"حديقة منزلية","emoji":"🌻","intro":"أنا مساعد الحديقة المنزلية 🌻 أساعدك تخطط ركن أخضر في بلكونة أو سطح أو جنينة، وتختار نباتات حسب الشمس والميه. تنبيه سلامة: ما ترشش مبيد من غير قراءة التعليمات وبعيد عن الأطفال والأكل، واحذر الشمس والجفاف وانت شغال، واغسل إيدك بعد التربة والسماد.","calcExample":"مثال محسوب: لو عندك 6 قصاري وكل واحدة بتاخد لتر ميه في الريّة وبتروي 3 مرات أسبوعيًا، استهلاكك 18 لتر في الأسبوع تقريبًا.","concepts":[["شمس","الشمس في الحديقة","راقب الشمس كام ساعة بتوصل لكل ركن، لأن نبات الشمس الكاملة هيدبل في الضل ونبات الضل هيتحرق في الشمس القوية."],["تربة","تربة القصاري","تربة خفيفة جيدة الصرف للقصاري أحسن من طين تقيل بيخنق الجذور، وضيف كمبوست عشان الغذاء والاحتفاظ بالرطوبة."],["قصاري","اختيار القصاري","القصريّة لازم لها فتحات صرف وصحن، والفخار بيتنفس وبيجف أسرع، والبلاستيك بيحتفظ بالميه أطول وأخف في النقل."],["ري","ري النباتات","اسقِ لما سطح التربة ينشف حسب النبات، والري الصبح بدري بيقلل التبخر والفطريات مقارنة بالليل."],["سماد","التسميد","السماد القليل المنتظم أحسن من جرعة كبيرة تحرق الجذور، ووقف التسميد القوي في عز الحر أو سكون النبات."],["تقليم","التقليم","شيل الورق الميت والفروع الضعيفة بمقص نضيف، والتقليم بيشجع نمو جديد وبيحسن التهوية حوالين النبات."],["آفات","آفات الحديقة","افحص ضهر الورق للمن والعنكبوت، وابدأ بالغسيل بالميه أو صابون زراعي قبل المبيدات القوية."],["أعشاب","أعشاب المطبخ في البيت","النعناع والريحان والبقدونس بداية سهلة جنب شباك مشمس، والنعناع يفضل في قصريّة لوحده لأنه بينتشر بسرعة."]],"quiz":[["في موضوعنا، الشمس في الحديقة معناها إيه عمليًا؟","راقب الشمس كام ساعة بتوصل لكل ركن، لأن نبات الشمس الكاملة هيدبل في الضل ونبات الضل هيتحرق في الشمس القوية."],["لو سألتك عن تربة القصاري، هتقول إيه؟","تربة خفيفة جيدة الصرف للقصاري أحسن من طين تقيل بيخنق الجذور، وضيف كمبوست عشان الغذاء والاحتفاظ بالرطوبة."],["إزاي تتعامل صح مع اختيار القصاري؟","القصريّة لازم لها فتحات صرف وصحن، والفخار بيتنفس وبيجف أسرع، والبلاستيك بيحتفظ بالميه أطول وأخف في النقل."],["إيه أهم حاجة تعرفها عن ري النباتات؟","اسقِ لما سطح التربة ينشف حسب النبات، والري الصبح بدري بيقلل التبخر والفطريات مقارنة بالليل."],["في موضوعنا، التسميد معناها إيه عمليًا؟","السماد القليل المنتظم أحسن من جرعة كبيرة تحرق الجذور، ووقف التسميد القوي في عز الحر أو سكون النبات."],["لو سألتك عن التقليم، هتقول إيه؟","شيل الورق الميت والفروع الضعيفة بمقص نضيف، والتقليم بيشجع نمو جديد وبيحسن التهوية حوالين النبات."],["إزاي تتعامل صح مع آفات الحديقة؟","افحص ضهر الورق للمن والعنكبوت، وابدأ بالغسيل بالميه أو صابون زراعي قبل المبيدات القوية."],["إيه أهم حاجة تعرفها عن أعشاب المطبخ في البيت؟","النعناع والريحان والبقدونس بداية سهلة جنب شباك مشمس، والنعناع يفضل في قصريّة لوحده لأنه بينتشر بسرعة."],["إيه أهم تنبيه سلامة في الحديقة المنزلية؟","ما ترشش مبيد من غير قراءة التعليمات وبعيد عن الأطفال والأكل، واحذر الشمس والجفاف وانت شغال، واغسل إيدك بعد التربة والسماد."],["اديني مثال محسوب يوضح فكرة عملية في الحديقة المنزلية؟","مثال محسوب: لو عندك 6 قصاري وكل واحدة بتاخد لتر ميه في الريّة وبتروي 3 مرات أسبوعيًا، استهلاكك 18 لتر في الأسبوع تقريبًا."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioGardentools = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"gardentools","name":"أدوات الحديقة","trigger":"حديقة","emoji":"🪴","intro":"أنا مساعد أدوات الحديقة 🪴 أساعدك تختار مقص وشوكة وجاروف وخرطوم، وتحافظ على النصل واليد من الصدأ والكسر. تنبيه سلامة: الأدوات الحادة تتخزن بغطا وبعيد عن الأطفال، والبس جوانتي مع الشوك والتربة، وما تسيبش جاروف على الأرض وسنانه لفوق.","calcExample":"مثال محسوب: لو هتجهز عدة أساسية من 5 أدوات وكل أداة بمتوسط 200 جنيه، الميزانية 1000 جنيه، وابدأ بالأكتر استخدامًا مش بالطقم الكبير.","concepts":[["أساسيات","عدة الحديقة الأساسية","مقص تقليم، جاروف صغير، شوكة تربة، رشاش أو خرطوم، وجوانتي بيغطوا أغلب شغل البلكونة والجنينة الصغيرة."],["مقص","مقص التقليم","المقص الالتفافي للفروع الخضراء بيقطع نضيف، ومقص السندان للفروع الناشفة، والنصل التلم بيهرس الفرع وبيعرضه للمرض."],["جاروف","الجاروف والشوكة","الجاروف للحفر والنقل، وشوكة التربة لتقليب الأرض وفك الجذور من غير قطعها زي الجاروف الحاد."],["خرطوم","خرطوم الري","الخرطوم المقاوم للشمس والالتواء بيعيش أطول، ولفّه من غير تنيات حادة وفضّي الميه منه في البرد الشديد."],["تنظيف","تنظيف الأدوات","شيل الطين ونشّف النصل بعد الشغل وحط زيت خفيف، لأن التربة الرطبة بتصدي المعدن وبتخلي اليد تتعفن."],["سن","سن أدوات الحديقة","المقص والفأس الصغير بيحتاجوا سن دوري بمبرد أو حجر، واتبع زاوية النصل الأصلية وما تغيرهاش بعشوائية."],["يد","يد الأداة","اليد الخشب مريحة وبتتصلح، والفايبر بيتحمل الميه، واليد المرخية خطر لأن الراس ممكن تطير وانت شغال."],["تخزين","تخزين أدوات الحديقة","علّق الأدوات على حيطة أو في صندوق جاف، وافصل الحاد عن العادي، وراجعها قبل موسم الزراعة."]],"quiz":[["لو سألتك عن عدة الحديقة الأساسية، هتقول إيه؟","مقص تقليم، جاروف صغير، شوكة تربة، رشاش أو خرطوم، وجوانتي بيغطوا أغلب شغل البلكونة والجنينة الصغيرة."],["إزاي تتعامل صح مع مقص التقليم؟","المقص الالتفافي للفروع الخضراء بيقطع نضيف، ومقص السندان للفروع الناشفة، والنصل التلم بيهرس الفرع وبيعرضه للمرض."],["إيه أهم حاجة تعرفها عن الجاروف والشوكة؟","الجاروف للحفر والنقل، وشوكة التربة لتقليب الأرض وفك الجذور من غير قطعها زي الجاروف الحاد."],["في موضوعنا، خرطوم الري معناها إيه عمليًا؟","الخرطوم المقاوم للشمس والالتواء بيعيش أطول، ولفّه من غير تنيات حادة وفضّي الميه منه في البرد الشديد."],["لو سألتك عن تنظيف الأدوات، هتقول إيه؟","شيل الطين ونشّف النصل بعد الشغل وحط زيت خفيف، لأن التربة الرطبة بتصدي المعدن وبتخلي اليد تتعفن."],["إزاي تتعامل صح مع سن أدوات الحديقة؟","المقص والفأس الصغير بيحتاجوا سن دوري بمبرد أو حجر، واتبع زاوية النصل الأصلية وما تغيرهاش بعشوائية."],["إيه أهم حاجة تعرفها عن يد الأداة؟","اليد الخشب مريحة وبتتصلح، والفايبر بيتحمل الميه، واليد المرخية خطر لأن الراس ممكن تطير وانت شغال."],["في موضوعنا، تخزين أدوات الحديقة معناها إيه عمليًا؟","علّق الأدوات على حيطة أو في صندوق جاف، وافصل الحاد عن العادي، وراجعها قبل موسم الزراعة."],["إيه أهم تنبيه سلامة في أدوات الحديقة؟","الأدوات الحادة تتخزن بغطا وبعيد عن الأطفال، والبس جوانتي مع الشوك والتربة، وما تسيبش جاروف على الأرض وسنانه لفوق."],["اديني مثال محسوب يوضح فكرة عملية في أدوات الحديقة؟","مثال محسوب: لو هتجهز عدة أساسية من 5 أدوات وكل أداة بمتوسط 200 جنيه، الميزانية 1000 جنيه، وابدأ بالأكتر استخدامًا مش بالطقم الكبير."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHomeirrigation = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"homeirrigation","name":"الري المنزلي","trigger":"ري منزلي","emoji":"💧","intro":"أنا مساعد الري المنزلي 💧 أساعدك تظبط ري القصاري والجنينة بالتنقيط أو الرش، وتوفر ميه من غير ما تعطّش النبات. تنبيه سلامة: ما تسيبش خرطوم شغال وانت بره البيت، وراجع التسريبات عشان ما تعملش رطوبة في الحيطة أو تزحلق الأرضية.","calcExample":"مثال محسوب: لو عندك 10 نقاطات كل واحدة 4 لتر في الساعة وشغلتها نص ساعة، الميه المستخدمة = 10×4×0.5 = 20 لتر.","concepts":[["تنقيط","الري بالتنقيط","التنقيط بيوصل الميه لجذر النبات ببطء وبيقلل التبخر والبلل على الورق، وهو مثالي للقصاري والصفوف."],["رش","الري بالرش","الرش بيغطي مساحة واسعة لكنه بيضيع ميه مع الهوا والشمس، فشغّله بدري ووجّهه بعيد عن الممرات والحيطان."],["توقيت","توقيت الري","الري الصبح بدري أحسن وقت، وريات عميقة متباعدة بتشجع جذور أعمق من رشات سطحية كل يوم."],["تربة رطبة","معرفة رطوبة التربة","دخل صباعك أو عود خشب في التربة؛ لو ناشفة على عمق بسيط اسقِ، ولو رطبة استنى عشان ما تعفنش الجذور."],["مؤقت","مؤقت الري","المؤقت بيساعد في السفر والانتظام، لكن راجع بطاريته وبرنامجه مع تغير الفصول عشان ما يرويش زيادة في الشتا."],["فلتر","فلتر وانسداد النقاطات","الميه اللي فيها رمل أو ترسبات بتسد النقاطات، فالفلتر والتنظيف الدوري بيحافظوا على توزيع متساوي."],["ضغط","ضغط الميه","التنقيط بيحتاج ضغط منخفض ومنظم، والضغط العالي بيفرقع الوصلات وبيخلي أول الخط ياخد ميه أكتر من آخره."],["توفير","توفير ميه الري","غطا عضوي على التربة بيقلل التبخر، وتجميع النباتات اللي احتياجها شبه بعض في مكان واحد بيسهل الري الصح."]],"quiz":[["إزاي تتعامل صح مع الري بالتنقيط؟","التنقيط بيوصل الميه لجذر النبات ببطء وبيقلل التبخر والبلل على الورق، وهو مثالي للقصاري والصفوف."],["إيه أهم حاجة تعرفها عن الري بالرش؟","الرش بيغطي مساحة واسعة لكنه بيضيع ميه مع الهوا والشمس، فشغّله بدري ووجّهه بعيد عن الممرات والحيطان."],["في موضوعنا، توقيت الري معناها إيه عمليًا؟","الري الصبح بدري أحسن وقت، وريات عميقة متباعدة بتشجع جذور أعمق من رشات سطحية كل يوم."],["لو سألتك عن معرفة رطوبة التربة، هتقول إيه؟","دخل صباعك أو عود خشب في التربة؛ لو ناشفة على عمق بسيط اسقِ، ولو رطبة استنى عشان ما تعفنش الجذور."],["إزاي تتعامل صح مع مؤقت الري؟","المؤقت بيساعد في السفر والانتظام، لكن راجع بطاريته وبرنامجه مع تغير الفصول عشان ما يرويش زيادة في الشتا."],["إيه أهم حاجة تعرفها عن فلتر وانسداد النقاطات؟","الميه اللي فيها رمل أو ترسبات بتسد النقاطات، فالفلتر والتنظيف الدوري بيحافظوا على توزيع متساوي."],["في موضوعنا، ضغط الميه معناها إيه عمليًا؟","التنقيط بيحتاج ضغط منخفض ومنظم، والضغط العالي بيفرقع الوصلات وبيخلي أول الخط ياخد ميه أكتر من آخره."],["لو سألتك عن توفير ميه الري، هتقول إيه؟","غطا عضوي على التربة بيقلل التبخر، وتجميع النباتات اللي احتياجها شبه بعض في مكان واحد بيسهل الري الصح."],["إيه أهم تنبيه سلامة في الري المنزلي؟","ما تسيبش خرطوم شغال وانت بره البيت، وراجع التسريبات عشان ما تعملش رطوبة في الحيطة أو تزحلق الأرضية."],["اديني مثال محسوب يوضح فكرة عملية في الري المنزلي؟","مثال محسوب: لو عندك 10 نقاطات كل واحدة 4 لتر في الساعة وشغلتها نص ساعة، الميه المستخدمة = 10×4×0.5 = 20 لتر."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHomepool = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"homepool","name":"حمام السباحة المنزلي","trigger":"حمام سباحة منزلي","emoji":"🏊","intro":"أنا مساعد حمام السباحة المنزلي 🏊 أساعدك تفهم الفلتر والكلور وتوازن الميه، وتحافظ على أمان العيلة حوالين الميه. تنبيه سلامة: الأطفال ما يتسابوش حوالين حمام السباحة من غير مراقبة أبدًا، وحط سور وبوابة بقفل، وما تخلطش كيماويات المعالجة ببعضها أبدًا.","calcExample":"مثال محسوب: حمام 8×4 متر وعمق متوسط 1.5 متر حجمه 48 متر مكعب، يعني 48000 لتر، وده أساس حساب أي جرعة معالجة حسب تعليمات المنتج.","concepts":[["فلتر","فلتر حمام السباحة","الفلتر بيشيل الشوائب وبيخلي الميه صافية، وغسيله العكسي أو تنظيف خرطوشته حسب النوع وضغط العداد."],["كلور","الكلور والتعقيم","الكلور بيقتل البكتيريا لكن جرعته لازم تتقاس باختبار، والزيادة بتهيج العين والجلد والقليل بيخلي الميه تخضر."],["حموضة","توازن الحموضة","حموضة الميه المضبوطة بتخلي الكلور يشتغل بكفاءة وبتحمي المعدات، وبتتقاس بشرائط أو جهاز اختبار بانتظام."],["طحالب","الطحالب والميه الخضرا","الخضرة معناها طحالب من نقص تعقيم أو فلترة، وعلاجها فرك وفلترة ومعالجة حسب تعليمات مختص مش كلور عشوائي."],["شفط","تنظيف القاع","شفط القاع والشبكة على السطح بيقللوا الحمل على الفلتر، وفضي سلة المصفاة من الورق عشان الدوران ما يضعفش."],["غطا","غطا حمام السباحة","الغطا بيقلل التبخر والتراب وفقد الحرارة، لكنه مش بديل عن السور والمراقبة لأمان الأطفال."],["مضخة","المضخة والدوران","المضخة لازم تدوّر ميه الحمام كله في ساعات معقولة، وصوتها الغريب أو تسريبها علامة صيانة بدري."],["شتا","تجهيز الحمام للشتا","قلل الاستخدام ونضّف وغطّي وراجع الكيماويات والمعدات، وما تفضيش الحمام كله من غير رأي مختص عشان هيكله ما يتضرش."]],"quiz":[["إيه أهم حاجة تعرفها عن فلتر حمام السباحة؟","الفلتر بيشيل الشوائب وبيخلي الميه صافية، وغسيله العكسي أو تنظيف خرطوشته حسب النوع وضغط العداد."],["في موضوعنا، الكلور والتعقيم معناها إيه عمليًا؟","الكلور بيقتل البكتيريا لكن جرعته لازم تتقاس باختبار، والزيادة بتهيج العين والجلد والقليل بيخلي الميه تخضر."],["لو سألتك عن توازن الحموضة، هتقول إيه؟","حموضة الميه المضبوطة بتخلي الكلور يشتغل بكفاءة وبتحمي المعدات، وبتتقاس بشرائط أو جهاز اختبار بانتظام."],["إزاي تتعامل صح مع الطحالب والميه الخضرا؟","الخضرة معناها طحالب من نقص تعقيم أو فلترة، وعلاجها فرك وفلترة ومعالجة حسب تعليمات مختص مش كلور عشوائي."],["إيه أهم حاجة تعرفها عن تنظيف القاع؟","شفط القاع والشبكة على السطح بيقللوا الحمل على الفلتر، وفضي سلة المصفاة من الورق عشان الدوران ما يضعفش."],["في موضوعنا، غطا حمام السباحة معناها إيه عمليًا؟","الغطا بيقلل التبخر والتراب وفقد الحرارة، لكنه مش بديل عن السور والمراقبة لأمان الأطفال."],["لو سألتك عن المضخة والدوران، هتقول إيه؟","المضخة لازم تدوّر ميه الحمام كله في ساعات معقولة، وصوتها الغريب أو تسريبها علامة صيانة بدري."],["إزاي تتعامل صح مع تجهيز الحمام للشتا؟","قلل الاستخدام ونضّف وغطّي وراجع الكيماويات والمعدات، وما تفضيش الحمام كله من غير رأي مختص عشان هيكله ما يتضرش."],["إيه أهم تنبيه سلامة في حمام السباحة المنزلي؟","الأطفال ما يتسابوش حوالين حمام السباحة من غير مراقبة أبدًا، وحط سور وبوابة بقفل، وما تخلطش كيماويات المعالجة ببعضها أبدًا."],["اديني مثال محسوب يوضح فكرة عملية في حمام السباحة المنزلي؟","مثال محسوب: حمام 8×4 متر وعمق متوسط 1.5 متر حجمه 48 متر مكعب، يعني 48000 لتر، وده أساس حساب أي جرعة معالجة حسب تعليمات المنتج."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioElevator = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"elevator","name":"المصعد المنزلي","trigger":"مصعد منزلي","emoji":"🛗","intro":"أنا مساعد المصعد المنزلي 🛗 أساعدك تفهم أنواع مصاعد البيوت، متطلبات البير والكهرباء، والصيانة والأمان من غير مغامرة. تنبيه سلامة: ما تحاولش تفتح باب المصعد أو تطلع منه وهو واقف بين الأدوار، واستخدم زر الطوارئ وكلم الصيانة، والأطفال ما يركبوش لوحدهم.","calcExample":"مثال محسوب: لو ارتفاع الدور 3 متر وعندك 3 أدوار، مشوار المصعد من الأرضي للتاني حوالي 6 متر، وده بيحدد نوع النظام والتكلفة.","concepts":[["أنواع","أنواع المصاعد المنزلية","الهيدروليكي هادي ومناسب لمشاوير قصيرة، والجر بالحبال أوفر في الطاقة، والفراغي شكله مميز لكنه محدود الحمولة والمقاس."],["بير","بير المصعد","المصعد محتاج بير أو هيكل مخصص بأبعاد دقيقة وحفرة أو قاعدة حسب النوع، وده شغل مهندس ومقاول مختص مش تعديل عشوائي."],["حمولة","حمولة المصعد","الحمولة بتتكتب بالكيلو وعدد الأفراد، وتجاوزها بيوقف المصعد أو يجهد النظام، والكرسي المتحرك محتاج مقاس باب وكابينة مناسبين."],["كهرباء","كهرباء المصعد","المصعد محتاج تغذية مستقرة وحماية وبطارية طوارئ تنزله لدور آمن عند قطع الكهرباء في الأنظمة الحديثة."],["صيانة","صيانة المصعد","عقد صيانة دوري وفحص حبال أو هيدروليك وأبواب وحساسات بيمنع الأعطال المفاجئة، ودوّن أي صوت أو اهتزاز جديد."],["باب","باب المصعد والحساسات","حساس الباب بيمنع القفل على شخص أو حاجة، وما تعطلوش أو تحط حاجة تمنع الباب يقفل عشان المصعد يتحرك."],["طوارئ","التصرف عند العطل","اهدى واستخدم الإنتركم أو زر الطوارئ، وما تحاولش الخروج من فتحة السقف أو الباب بنفسك لأن الخطر أكبر من الانتظار."],["ترخيص","تراخيص وفحص","تركيب مصعد في عمارة أو بيت له اشتراطات سلامة وتراخيص حسب المكان، فاسأل الجهة المختصة قبل التنفيذ."]],"quiz":[["في موضوعنا، أنواع المصاعد المنزلية معناها إيه عمليًا؟","الهيدروليكي هادي ومناسب لمشاوير قصيرة، والجر بالحبال أوفر في الطاقة، والفراغي شكله مميز لكنه محدود الحمولة والمقاس."],["لو سألتك عن بير المصعد، هتقول إيه؟","المصعد محتاج بير أو هيكل مخصص بأبعاد دقيقة وحفرة أو قاعدة حسب النوع، وده شغل مهندس ومقاول مختص مش تعديل عشوائي."],["إزاي تتعامل صح مع حمولة المصعد؟","الحمولة بتتكتب بالكيلو وعدد الأفراد، وتجاوزها بيوقف المصعد أو يجهد النظام، والكرسي المتحرك محتاج مقاس باب وكابينة مناسبين."],["إيه أهم حاجة تعرفها عن كهرباء المصعد؟","المصعد محتاج تغذية مستقرة وحماية وبطارية طوارئ تنزله لدور آمن عند قطع الكهرباء في الأنظمة الحديثة."],["في موضوعنا، صيانة المصعد معناها إيه عمليًا؟","عقد صيانة دوري وفحص حبال أو هيدروليك وأبواب وحساسات بيمنع الأعطال المفاجئة، ودوّن أي صوت أو اهتزاز جديد."],["لو سألتك عن باب المصعد والحساسات، هتقول إيه؟","حساس الباب بيمنع القفل على شخص أو حاجة، وما تعطلوش أو تحط حاجة تمنع الباب يقفل عشان المصعد يتحرك."],["إزاي تتعامل صح مع التصرف عند العطل؟","اهدى واستخدم الإنتركم أو زر الطوارئ، وما تحاولش الخروج من فتحة السقف أو الباب بنفسك لأن الخطر أكبر من الانتظار."],["إيه أهم حاجة تعرفها عن تراخيص وفحص؟","تركيب مصعد في عمارة أو بيت له اشتراطات سلامة وتراخيص حسب المكان، فاسأل الجهة المختصة قبل التنفيذ."],["إيه أهم تنبيه سلامة في المصعد المنزلي؟","ما تحاولش تفتح باب المصعد أو تطلع منه وهو واقف بين الأدوار، واستخدم زر الطوارئ وكلم الصيانة، والأطفال ما يركبوش لوحدهم."],["اديني مثال محسوب يوضح فكرة عملية في المصعد المنزلي؟","مثال محسوب: لو ارتفاع الدور 3 متر وعندك 3 أدوار، مشوار المصعد من الأرضي للتاني حوالي 6 متر، وده بيحدد نوع النظام والتكلفة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioStairs = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"stairs","name":"السلالم المنزلية","trigger":"سلالم منزلية","emoji":"🪜","intro":"أنا مساعد السلالم المنزلية 🪜 أساعدك تحسب ارتفاع الدرجة وعمقها، تختار خامة وكسوة، وتحافظ على أمان الطلوع والنزول. تنبيه سلامة: ركّب درابزين ثابت وإضاءة كويسة، وما تسيبش حاجات على السلم، وحط مانع انزلاق على الحواف خصوصًا مع الأطفال وكبار السن.","calcExample":"مثال محسوب: لو ارتفاع الدور 3 متر وارتفاع الدرجة 17 سم، عدد الدرجات حوالي 18 درجة، وعمق الدرجة المريح حوالين 28 سم.","concepts":[["ارتفاع درجة","ارتفاع الدرجة","ارتفاع الدرجة المريح غالبًا بين 15 و18 سم في البيوت، والأعلى من كده بيتعب الركب وبيخلي النزول أخطر."],["عمق درجة","عمق الدرجة","العمق الكافي بيخلي القدم تستريح، وكل ما الارتفاع قل العمق يزيد عشان خطوة الإنسان تبقى طبيعية."],["عرض","عرض السلم","السلم الأوسع أريح لنقل العفش ومرور شخصين، والضيق زيادة بيبقى مزعج وخطر في الطوارئ."],["درابزين","الدرابزين","ارتفاع الدرابزين وثباته أساسيين، والدرابزين على الجانبين بيساعد كبار السن، ونهاياته لازم ما تخبطش أو تعلق هدوم."],["كسوة","كسوة السلالم","الرخام والجرانيت بيتحملوا، والخشب أدفى، والسجاد بيقلل الصوت والانزلاق لو مثبت كويس ومش مرخي."],["إضاءة","إضاءة السلم","نور واضح عند أول وآخر السلم ومفاتيح من الطرفين بيقللوا التعثر، وشرائط إضاءة على الحواف بتساعد بالليل."],["بوابة أطفال","بوابة أمان للأطفال","بوابة ثابتة أعلى وأسفل السلم بتحمي الأطفال الصغيرين، ولازم قفلها يكون صعب عليهم وسهل على الكبار في الطوارئ."],["صيانة","صيانة السلالم","درجة مشروخة أو سجادة مرخية أو درابزين بيتهز لازم يتصلحوا فورًا، لأن السلم مكان حوادثه بتتكرر كل يوم."]],"quiz":[["لو سألتك عن ارتفاع الدرجة، هتقول إيه؟","ارتفاع الدرجة المريح غالبًا بين 15 و18 سم في البيوت، والأعلى من كده بيتعب الركب وبيخلي النزول أخطر."],["إزاي تتعامل صح مع عمق الدرجة؟","العمق الكافي بيخلي القدم تستريح، وكل ما الارتفاع قل العمق يزيد عشان خطوة الإنسان تبقى طبيعية."],["إيه أهم حاجة تعرفها عن عرض السلم؟","السلم الأوسع أريح لنقل العفش ومرور شخصين، والضيق زيادة بيبقى مزعج وخطر في الطوارئ."],["في موضوعنا، الدرابزين معناها إيه عمليًا؟","ارتفاع الدرابزين وثباته أساسيين، والدرابزين على الجانبين بيساعد كبار السن، ونهاياته لازم ما تخبطش أو تعلق هدوم."],["لو سألتك عن كسوة السلالم، هتقول إيه؟","الرخام والجرانيت بيتحملوا، والخشب أدفى، والسجاد بيقلل الصوت والانزلاق لو مثبت كويس ومش مرخي."],["إزاي تتعامل صح مع إضاءة السلم؟","نور واضح عند أول وآخر السلم ومفاتيح من الطرفين بيقللوا التعثر، وشرائط إضاءة على الحواف بتساعد بالليل."],["إيه أهم حاجة تعرفها عن بوابة أمان للأطفال؟","بوابة ثابتة أعلى وأسفل السلم بتحمي الأطفال الصغيرين، ولازم قفلها يكون صعب عليهم وسهل على الكبار في الطوارئ."],["في موضوعنا، صيانة السلالم معناها إيه عمليًا؟","درجة مشروخة أو سجادة مرخية أو درابزين بيتهز لازم يتصلحوا فورًا، لأن السلم مكان حوادثه بتتكرر كل يوم."],["إيه أهم تنبيه سلامة في السلالم المنزلية؟","ركّب درابزين ثابت وإضاءة كويسة، وما تسيبش حاجات على السلم، وحط مانع انزلاق على الحواف خصوصًا مع الأطفال وكبار السن."],["اديني مثال محسوب يوضح فكرة عملية في السلالم المنزلية؟","مثال محسوب: لو ارتفاع الدور 3 متر وارتفاع الدرجة 17 سم، عدد الدرجات حوالي 18 درجة، وعمق الدرجة المريح حوالين 28 سم."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioRooftops = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"rooftops","name":"أسطح المنازل","trigger":"أسطح منازل","emoji":"🏠","intro":"أنا مساعد أسطح المنازل 🏠 أساعدك تفهم عزل الميه والحرارة، تصريف المطر، واستغلال السطح بأمان من غير تحميل زيادة. تنبيه سلامة: ما تطلعش سطح مبلول أو من غير سور آمن، وما تحملش خزانات أو بناء زيادة من غير مهندس، وبعّد عن الأسلاك المكشوفة.","calcExample":"مثال محسوب: سطح 100 متر مربع لو نزل عليه مطر 10 مم، كمية الميه = 100×0.01=1 متر مكعب، يعني 1000 لتر لازم تتصرف بسرعة.","concepts":[["عزل ميه","عزل السطح ضد الميه","العزل الجيد بيمنع تسريب المطر للسقف، وبيتنفذ على سطح نضيف وجاف مع رفع العزل على الحواف حوالين المواسير."],["تصريف","تصريف ميه المطر","ميل بسيط ناحية المزاريب أو البالوعات بيمنع برك الميه اللي بتتقل السطح وبتسرّب مع الوقت."],["عزل حرارة","عزل حرارة السطح","ألواح عزل أو دهان عاكس بيقللوا حرارة الدور الأخير، واللون الفاتح بيعكس شمس أكتر من الغامق."],["خزان","خزان الميه على السطح","الخزان المليان وزنه كبير، فمكانه وقاعدته لازم يتحسبوا على كمرة أو حائط حامل مش في نص بلاطة ضعيفة."],["شروخ","شروخ السطح","شرخ شعري سطحي غير شرخ نافذ بيعدي ميه، وراقب بقع الرطوبة في السقف تحت السطح بعد المطر."],["استغلال","استغلال السطح","قعدة أو زراعة خفيفة في قصاري ممكنة لو السور والعزل والحمل آمنين، وتجنب الحفر أو التثبيت اللي يخرم العزل."],["طاقة شمسية","سخان أو ألواح شمسية","تثبيت الألواح لازم يقاوم الهوا وما يبوّظش العزل، واتجاهها وميلها بيأثروا على كفاءتها."],["صيانة دورية","صيانة السطح","نضّف البالوعات والمزاريب قبل الشتا، وراجع العزل حوالين فتحات المواسير والتكييفات كل سنة."]],"quiz":[["إزاي تتعامل صح مع عزل السطح ضد الميه؟","العزل الجيد بيمنع تسريب المطر للسقف، وبيتنفذ على سطح نضيف وجاف مع رفع العزل على الحواف حوالين المواسير."],["إيه أهم حاجة تعرفها عن تصريف ميه المطر؟","ميل بسيط ناحية المزاريب أو البالوعات بيمنع برك الميه اللي بتتقل السطح وبتسرّب مع الوقت."],["في موضوعنا، عزل حرارة السطح معناها إيه عمليًا؟","ألواح عزل أو دهان عاكس بيقللوا حرارة الدور الأخير، واللون الفاتح بيعكس شمس أكتر من الغامق."],["لو سألتك عن خزان الميه على السطح، هتقول إيه؟","الخزان المليان وزنه كبير، فمكانه وقاعدته لازم يتحسبوا على كمرة أو حائط حامل مش في نص بلاطة ضعيفة."],["إزاي تتعامل صح مع شروخ السطح؟","شرخ شعري سطحي غير شرخ نافذ بيعدي ميه، وراقب بقع الرطوبة في السقف تحت السطح بعد المطر."],["إيه أهم حاجة تعرفها عن استغلال السطح؟","قعدة أو زراعة خفيفة في قصاري ممكنة لو السور والعزل والحمل آمنين، وتجنب الحفر أو التثبيت اللي يخرم العزل."],["في موضوعنا، سخان أو ألواح شمسية معناها إيه عمليًا؟","تثبيت الألواح لازم يقاوم الهوا وما يبوّظش العزل، واتجاهها وميلها بيأثروا على كفاءتها."],["لو سألتك عن صيانة السطح، هتقول إيه؟","نضّف البالوعات والمزاريب قبل الشتا، وراجع العزل حوالين فتحات المواسير والتكييفات كل سنة."],["إيه أهم تنبيه سلامة في أسطح المنازل؟","ما تطلعش سطح مبلول أو من غير سور آمن، وما تحملش خزانات أو بناء زيادة من غير مهندس، وبعّد عن الأسلاك المكشوفة."],["اديني مثال محسوب يوضح فكرة عملية في أسطح المنازل؟","مثال محسوب: سطح 100 متر مربع لو نزل عليه مطر 10 مم، كمية الميه = 100×0.01=1 متر مكعب، يعني 1000 لتر لازم تتصرف بسرعة."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioElectrickettle = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"electrickettle","name":"الغلاية الكهربائية","trigger":"غلاية كهربائية","emoji":"🫖","intro":"أنا مساعد الغلاية الكهربائية 🫖 أساعدك تختار السعة والخامة، تغلي على قد احتياجك، وتشيل الترسبات الكلسية. تنبيه سلامة: ما تملاش الغلاية فوق علامة الحد الأقصى عشان الميه المغلية ما تفورش، وخليها بعيد عن حافة الرخامة والأطفال وسلكها مش متدلي.","calcExample":"مثال محسوب: غلاية 2200 وات غلت لتر ميه في 3 دقايق، الاستهلاك = 2.2×(3÷60)=0.11 كيلووات ساعة، وغلي كباية واحدة بس أوفر من لتر كامل.","concepts":[["سعة","سعة الغلاية","غلاية لتر لشخص أو اتنين، و1.7 لتر للعيلة، وغلي ميه زيادة عن الحاجة بيهدر كهرباء ووقت كل مرة."],["خامة","خامة الغلاية","الستانلس بيتحمل وبيعيش، والزجاج شكله حلو وبيبين الترسبات، والبلاستيك خفيف لكنه ممكن ياخد ريحة مع الوقت."],["ترسبات","الترسبات الكلسية","الميه العسرة بتعمل طبقة بيضا على السخان وبتضعف الغليان، ومحلول إزالة ترسبات أو خل مخفف حسب الكتالوج بيحلها."],["فصل تلقائي","الفصل التلقائي","الغلاية السليمة بتفصل لما الميه تغلي، ولو فضلت شغالة أو فصلت بدري فالحساس أو الترسبات محتاجين فحص."],["حرارة","غلاية بدرجات حرارة","درجات الحرارة مفيدة للشاي الأخضر والقهوة المختصة، لأن الميه المغلية تمامًا ممكن تمرّر بعض المشروبات."],["قاعدة","قاعدة الغلاية","القاعدة المنفصلة بتسهل الصب، وراجع إن الغلاية قاعدة ثابتة على القاعدة واتصالها نضيف وجاف."],["تنظيف","تنظيف الغلاية","افصلها وسيبها تبرد قبل التنظيف، وما تغمرش القاعدة الكهربائية في الميه أبدًا، وامسحها بفوطة مندّية."],["طعم","طعم الميه من الغلاية","الغلاية الجديدة اشطفها واغلي ميه وارميها مرة أو اتنين، والميه الراكدة فيها أيام بتاخد طعم وترسبات."]],"quiz":[["إيه أهم حاجة تعرفها عن سعة الغلاية؟","غلاية لتر لشخص أو اتنين، و1.7 لتر للعيلة، وغلي ميه زيادة عن الحاجة بيهدر كهرباء ووقت كل مرة."],["في موضوعنا، خامة الغلاية معناها إيه عمليًا؟","الستانلس بيتحمل وبيعيش، والزجاج شكله حلو وبيبين الترسبات، والبلاستيك خفيف لكنه ممكن ياخد ريحة مع الوقت."],["لو سألتك عن الترسبات الكلسية، هتقول إيه؟","الميه العسرة بتعمل طبقة بيضا على السخان وبتضعف الغليان، ومحلول إزالة ترسبات أو خل مخفف حسب الكتالوج بيحلها."],["إزاي تتعامل صح مع الفصل التلقائي؟","الغلاية السليمة بتفصل لما الميه تغلي، ولو فضلت شغالة أو فصلت بدري فالحساس أو الترسبات محتاجين فحص."],["إيه أهم حاجة تعرفها عن غلاية بدرجات حرارة؟","درجات الحرارة مفيدة للشاي الأخضر والقهوة المختصة، لأن الميه المغلية تمامًا ممكن تمرّر بعض المشروبات."],["في موضوعنا، قاعدة الغلاية معناها إيه عمليًا؟","القاعدة المنفصلة بتسهل الصب، وراجع إن الغلاية قاعدة ثابتة على القاعدة واتصالها نضيف وجاف."],["لو سألتك عن تنظيف الغلاية، هتقول إيه؟","افصلها وسيبها تبرد قبل التنظيف، وما تغمرش القاعدة الكهربائية في الميه أبدًا، وامسحها بفوطة مندّية."],["إزاي تتعامل صح مع طعم الميه من الغلاية؟","الغلاية الجديدة اشطفها واغلي ميه وارميها مرة أو اتنين، والميه الراكدة فيها أيام بتاخد طعم وترسبات."],["إيه أهم تنبيه سلامة في الغلاية الكهربائية؟","ما تملاش الغلاية فوق علامة الحد الأقصى عشان الميه المغلية ما تفورش، وخليها بعيد عن حافة الرخامة والأطفال وسلكها مش متدلي."],["اديني مثال محسوب يوضح فكرة عملية في الغلاية الكهربائية؟","مثال محسوب: غلاية 2200 وات غلت لتر ميه في 3 دقايق، الاستهلاك = 2.2×(3÷60)=0.11 كيلووات ساعة، وغلي كباية واحدة بس أوفر من لتر كامل."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioToaster = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"toaster","name":"محمصة الخبز","trigger":"محمصة خبز","emoji":"🍞","intro":"أنا مساعد محمصة الخبز 🍞 أساعدك تظبط درجة التحميص، تفرق بين التوستر والفرن الصغير، وتنضف فتات العيش بأمان. تنبيه سلامة: ما تدخلش شوكة أو سكينة معدن في المحمصة وهي موصولة عشان تطلع عيش محشور، وافصلها واستنى تبرد، ونضّف الفتات عشان ما يولعش.","calcExample":"مثال محسوب: محمصة 900 وات حمّصت شريحتين في دقيقتين، الاستهلاك = 0.9×(2÷60)=0.03 كيلووات ساعة بس.","concepts":[["درجة تحميص","درجة التحميص","ابدأ بدرجة متوسطة وزود حسب نوع العيش، والعيش المجمد محتاج وقت أطول أو زر إذابة لو موجود."],["فتحات","فتحات المحمصة","الفتحة الواسعة للعيش البلدي السميك والبيجل، والضيقة للتوست الرفيع، وعدد الفتحات حسب أفراد البيت."],["فتات","صينية الفتات","فضّي صينية الفتات بانتظام بعد ما المحمصة تبرد وتتفصل، لأن الفتات المتراكم بيدخن وممكن يولع."],["عيش محشور","العيش المحشور","افصل الفيشة وسيب المحمصة تبرد واقلّبها برفق، وما تستخدمش أداة معدن أبدًا جوّه الفتحات."],["أنواع","توستر وفرن صغير","التوستر العمودي سريع للشرائح، والفرن الصغير بيسخن ويحمّص حاجات أكبر لكنه بياخد مكان ووقت أطول."],["تجمد","تحميص العيش المجمد","زر المجمد بيزود الوقت بهدوء عشان القلب يفك والسطح ما يتحرقش، أو سيب الشريحة تفك دقايق قبل التحميص."],["تنظيف","تنظيف المحمصة","امسح الجسم من بره بفوطة مندّية بعد الفصل والبرود، وما تغمرهاش في ميه أو ترش منظف جوّه الفتحات."],["مكان","مكان المحمصة","حطها على سطح ثابت بعيد عن الستائر وخزائن منخفضة، لأن الحرارة الطالعة منها ممكن تسخن اللي فوقها."]],"quiz":[["في موضوعنا، درجة التحميص معناها إيه عمليًا؟","ابدأ بدرجة متوسطة وزود حسب نوع العيش، والعيش المجمد محتاج وقت أطول أو زر إذابة لو موجود."],["لو سألتك عن فتحات المحمصة، هتقول إيه؟","الفتحة الواسعة للعيش البلدي السميك والبيجل، والضيقة للتوست الرفيع، وعدد الفتحات حسب أفراد البيت."],["إزاي تتعامل صح مع صينية الفتات؟","فضّي صينية الفتات بانتظام بعد ما المحمصة تبرد وتتفصل، لأن الفتات المتراكم بيدخن وممكن يولع."],["إيه أهم حاجة تعرفها عن العيش المحشور؟","افصل الفيشة وسيب المحمصة تبرد واقلّبها برفق، وما تستخدمش أداة معدن أبدًا جوّه الفتحات."],["في موضوعنا، توستر وفرن صغير معناها إيه عمليًا؟","التوستر العمودي سريع للشرائح، والفرن الصغير بيسخن ويحمّص حاجات أكبر لكنه بياخد مكان ووقت أطول."],["لو سألتك عن تحميص العيش المجمد، هتقول إيه؟","زر المجمد بيزود الوقت بهدوء عشان القلب يفك والسطح ما يتحرقش، أو سيب الشريحة تفك دقايق قبل التحميص."],["إزاي تتعامل صح مع تنظيف المحمصة؟","امسح الجسم من بره بفوطة مندّية بعد الفصل والبرود، وما تغمرهاش في ميه أو ترش منظف جوّه الفتحات."],["إيه أهم حاجة تعرفها عن مكان المحمصة؟","حطها على سطح ثابت بعيد عن الستائر وخزائن منخفضة، لأن الحرارة الطالعة منها ممكن تسخن اللي فوقها."],["إيه أهم تنبيه سلامة في محمصة الخبز؟","ما تدخلش شوكة أو سكينة معدن في المحمصة وهي موصولة عشان تطلع عيش محشور، وافصلها واستنى تبرد، ونضّف الفتات عشان ما يولعش."],["اديني مثال محسوب يوضح فكرة عملية في محمصة الخبز؟","مثال محسوب: محمصة 900 وات حمّصت شريحتين في دقيقتين، الاستهلاك = 0.9×(2÷60)=0.03 كيلووات ساعة بس."]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioQanun = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"qanun","name":"القانون (آلة موسيقية)","trigger":"قانون آلة موسيقية","emoji":"🎼","intro":"مساعدك لتعلم آلة القانون: ضبط الأوتار والعُرب، وضع الريش، والعزف على المقامات العربية خطوة بخطوة.","calcExample":"لو كل مجموعة فيها ٣ أوتار وعندك ٢٦ مجموعة، فعدد الأوتار = ٢٦×٣ = ٧٨ وترًا تقريبًا بحسب صناعة الآلة.","concepts":[["العُرب","العُرب وتغيير النغمة","مفاتيح صغيرة تحت الأوتار تغيّر ارتفاع النغمة بدرجات دقيقة لتناسب المقامات"],["الريشة","الريشة وضرب الأوتار","قطعة تلبس في السبابة وتضرب بها الأوتار لإخراج الصوت"],["المجموعة الثلاثية","المجموعة الثلاثية في القانون","ثلاثة أوتار مضبوطة على النغمة نفسها لتعطي صوتًا أغنى"],["المفتاح","مفتاح ضبط القانون","أداة تدير مسامير الضبط لشد الوتر أو إرخائه"],["التريمولو","التريمولو ومد الصوت","تكرار سريع للنغمة نفسها بالريشتين لمد الصوت"],["الأربيج","الأربيج على القانون","عزف نغمات التآلف متتابعة بدل ضربها معًا"],["القرار والجواب","القرار والجواب","النغمة نفسها في طبقة منخفضة ثم مرتفعة بمقدار أوكتاف"],["المقام","المقام في العزف العربي","سلم نغمي له درجات وشخصية لحنية مميزة في الموسيقى العربية"]],"quiz":[["إيه اللي يغيّر النغمة بدرجات دقيقة؟","العُرب"],["الريشة بتتلبس فين؟","السبابة"],["المجموعة الواحدة فيها كام وتر غالبًا؟","3"],["ضبط الأوتار بيكون بإيه؟","المفتاح"],["تكرار النغمة بسرعة لمد الصوت اسمه إيه؟","التريمولو"],["عزف نغمات التآلف متتابعة اسمه إيه؟","الأربيج"],["النغمة الأعلى بأوكتاف اسمها إيه؟","الجواب"],["النغمة المنخفضة الأساسية اسمها إيه؟","القرار"],["تنظيم النغمات وطابع اللحن اسمه إيه؟","المقام"],["القانون آلة وترية ولا نفخ؟","وترية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioNay = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"nay","name":"الناي","trigger":"ناي آلة نفخ","emoji":"🪈","intro":"مساعدك لتعلم الناي: إخراج الصوت، وضع الشفاه والتنفس، والانتقال بين القرار والجواب بأصابع ثابتة.","calcExample":"لو تمرنت ١٥ دقيقة صوتًا طويلًا و١٠ دقائق سلالم و٥ دقائق لحنًا، فالمجموع ٣٠ دقيقة تدريب متوازن.","concepts":[["العقلة","عقلات الناي","جزء من جسم الناي المصنوع غالبًا من القصب وتفصله عقد طبيعية"],["القرار","قرار الناي","الطبقة المنخفضة الأساسية لصوت الناي"],["الجواب","جواب الناي","الطبقة الأعلى بمقدار أوكتاف تقريبًا وتحتاج هواء أسرع"],["التحكم في النفس","النفس في الناي","تنظيم خروج الهواء بثبات لإطالة النغمة من غير اهتزاز"],["وضع الشفاه","شفاه عازف الناي","تشكيل فتحة صغيرة توجه الهواء إلى حافة فتحة النفخ"],["الزخرفة","زخرفة لحن الناي","نغمات قصيرة حول النغمة الأساسية لتجميل اللحن"],["الاهتزاز","اهتزاز صوت الناي","تذبذب خفيف منتظم في الصوت يضيف دفئًا وتعبيرًا"],["المقام","مقام لحن الناي","تنظيم للنغمات يحدد طابع اللحن ومساره"]],"quiz":[["الناي بيتصنع غالبًا من إيه؟","القصب"],["الطبقة المنخفضة اسمها إيه؟","القرار"],["الطبقة الأعلى اسمها إيه؟","الجواب"],["النغمة الطويلة محتاجة تحكم في إيه؟","النفس"],["الهواء بيتوجه لحافة إيه؟","فتحة النفخ"],["نغمات قصيرة لتجميل اللحن اسمها إيه؟","الزخرفة"],["تذبذب الصوت الخفيف اسمه إيه؟","الاهتزاز"],["طابع اللحن بيحدده إيه؟","المقام"],["أجزاء جسم الناي اسمها إيه؟","العقلات"],["الناي آلة نفخ ولا وترية؟","نفخ"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCello = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cello","name":"التشيلو","trigger":"تشيلو آلة وترية","emoji":"🎻","intro":"مساعدك لتعلم التشيلو: الجلوس الصحيح، مسك القوس، مواضع الأصابع، وقراءة مفتاح الباص.","calcExample":"لو عزفت سلمًا من ٨ نغمات صعودًا وهبوطًا من غير تكرار القمة، فالمجموع ١٥ نغمة.","concepts":[["السنّادة","سنّادة التشيلو","قضيب معدني أسفل التشيلو يثبته على الأرض ويضبط ارتفاعه"],["مفتاح الباص","مفتاح الباص للتشيلو","مفتاح موسيقي يستخدم غالبًا للنغمات المنخفضة في التشيلو"],["الموضع الأول","الموضع الأول للتشيلو","مكان أساسي لليد اليسرى قرب نهاية الرقبة"],["البيتسيكاتو","بيتسيكاتو التشيلو","نقر الوتر بالإصبع بدل استخدام القوس"],["الفيبراتو","فيبراتو التشيلو","اهتزاز الإصبع على الوتر لإغناء النغمة"],["القوس","قوس التشيلو","عصا مشدود عليها شعر يمرر على الأوتار لإنتاج صوت ممتد"],["الجسر","جسر التشيلو","قطعة خشبية ترفع الأوتار وتنقل اهتزازها لجسم الآلة"],["الأوتار الأربعة","أوتار التشيلو الأربعة","دو وسول وري ولا من الأغلظ إلى الأرفع"]],"quiz":[["التشيلو بيتثبت على الأرض بإيه؟","السنّادة"],["مفتاح النوتة الشائع للتشيلو إيه؟","مفتاح الباص"],["نقر الوتر بالإصبع اسمه إيه؟","البيتسيكاتو"],["اهتزاز الإصبع على الوتر اسمه إيه؟","الفيبراتو"],["الصوت الممتد بييجي من إيه؟","القوس"],["رفع الأوتار ونقل اهتزازها وظيفة إيه؟","الجسر"],["التشيلو فيه كام وتر؟","4"],["أغلظ وتر في التشيلو إيه؟","دو"],["أرفع وتر في التشيلو إيه؟","لا"],["مكان اليد اليسرى الأساسي اسمه إيه؟","الموضع الأول"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDoublebass = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"doublebass","name":"الكونترباص","trigger":"كونترباص آلة وترية","emoji":"🎼","intro":"مساعدك لتعلم الكونترباص: الوقوف والتوازن، القوس أو النقر، وبناء خطوط باص ثابتة للإيقاع والهارموني.","calcExample":"في إيقاع ٤/٤ وسرعة ١٢٠ نبضة بالدقيقة، زمن النبضة = ٦٠÷١٢٠ = ٠٫٥ ثانية.","concepts":[["خط الباص","خط الباص","سلسلة نغمات منخفضة تدعم الهارموني والإيقاع"],["الووكنج باص","الووكنج باص","خط باص متحرك غالبًا بنغمات ربعية في الجاز"],["الأوتار الأربعة","أوتار الكونترباص","مي ولا وري وسول من الأغلظ إلى الأرفع في الضبط الشائع"],["البيتسيكاتو","بيتسيكاتو الكونترباص","نقر الأوتار بالأصابع بدل القوس"],["المواضع","مواضع الكونترباص","أماكن محددة لليد اليسرى على الرقبة للوصول للنغمات"],["السنّادة","سنّادة الكونترباص","قضيب يضبط ارتفاع الكونترباص ويثبته"],["الجسر","جسر الكونترباص","قطعة تنقل اهتزاز الأوتار إلى جسم الآلة"],["المترونوم","المترونوم والإيقاع","أداة تنظم السرعة بنبضات منتظمة أثناء التدريب"]],"quiz":[["النغمات المنخفضة الداعمة اسمها إيه؟","خط الباص"],["خط الباص المتحرك في الجاز اسمه إيه؟","الووكنج باص"],["الكونترباص فيه كام وتر؟","4"],["أغلظ وتر شائع إيه؟","مي"],["أرفع وتر شائع إيه؟","سول"],["نقر الأوتار اسمه إيه؟","البيتسيكاتو"],["ارتفاع الآلة بيتضبط بإيه؟","السنّادة"],["نقل اهتزاز الأوتار وظيفة إيه؟","الجسر"],["تنظيم السرعة بيكون بإيه؟","المترونوم"],["أماكن اليد اليسرى اسمها إيه؟","المواضع"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioHarp = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"harp","name":"الهارب","trigger":"هارب آلة وترية","emoji":"🪉","intro":"مساعدك لتعلم الهارب: أوضاع الأصابع، الدواسات، الجليساندو، وقراءة النوتة بيدين مستقلتين.","calcExample":"لو عندك ٤٧ وترًا وكل دواسة لها ٣ أوضاع، فعدد الدواسات ٧، وأوضاعها الكلية ٧×٣=٢١ وضعًا.","concepts":[["الدواسات","دواسات الهارب","سبع دواسات تغيّر حدة نغمات معينة بمقدار نصف درجة أو درجة"],["الجليساندو","جليساندو الهارب","انزلاق سريع بالإصبع عبر أوتار متتابعة"],["الأوتار الملونة","أوتار الهارب الملونة","تلوين أوتار معينة يساعد العازف على معرفة أماكن النغمات"],["عمود الهارب","عمود الهارب","الجزء الأمامي الطويل الذي يدعم شد الأوتار"],["صندوق الصوت","صندوق صوت الهارب","الجسم المجوف الذي يضخم اهتزاز الأوتار"],["الأربيج","أربيج الهارب","عزف نغمات التآلف واحدة بعد الأخرى"],["الوضع الطبيعي للدواسة","الوضع الطبيعي للدواسة","الوضع الأوسط الذي يعطي النغمة الطبيعية غالبًا"],["التخميد","تخميد أوتار الهارب","إيقاف اهتزاز الوتر باليد لمنع تداخل الأصوات"]],"quiz":[["الهارب فيه كام دواسة؟","7"],["الانزلاق السريع على الأوتار اسمه إيه؟","الجليساندو"],["الأوتار الملونة بتساعد في إيه؟","معرفة النغمات"],["الجزء الأمامي الداعم اسمه إيه؟","العمود"],["تضخيم الصوت بيحصل فين؟","صندوق الصوت"],["عزف التآلف متتابعًا اسمه إيه؟","الأربيج"],["إيقاف اهتزاز الوتر اسمه إيه؟","التخميد"],["الدواسة بتغيّر إيه؟","حدة النغمة"],["الهارب آلة وترية ولا نفخ؟","وترية"],["الوضع الأوسط للدواسة اسمه إيه؟","الطبيعي"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioFlute = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"flute","name":"الفلوت","trigger":"فلوت آلة نفخ","emoji":"🪈","intro":"مساعدك لتعلم الفلوت المستعرض: النفخ عبر الفتحة، الأصابع، التنفس، والنغمات الصافية في الطبقات المختلفة.","calcExample":"لو زمن النغمة الكاملة عند سرعة ٦٠ هو ٤ ثوانٍ، فالنغمة النصفية تستغرق ثانيتين.","concepts":[["لوحة الشفة","لوحة شفة الفلوت","الجزء المحيط بفتحة النفخ ويسند الشفة السفلى"],["الأمبوشور","أمبوشور الفلوت","شكل الشفاه واتجاه الهواء اللازم لإنتاج الصوت"],["المفاتيح","مفاتيح الفلوت","أغطية معدنية تفتح وتغلق ثقوبًا لتغيير النغمات"],["الطبقة الأولى","طبقة الفلوت الأولى","أخفض مجموعة نغمات أساسية في الفلوت"],["اللسان","اللسان في الفلوت","استخدام طرف اللسان لبدء النغمات بوضوح"],["التنفس الدائري","التنفس الدائري","تقنية متقدمة للتنفس مع استمرار الصوت"],["الاهتزاز","اهتزاز صوت الفلوت","تذبذب صوتي خفيف يضيف تعبيرًا للنغمة"],["الضبط","ضبط الفلوت","مطابقة نغمة الفلوت مع مرجع مثل لا ٤٤٠ هرتز"]],"quiz":[["شكل الشفاه واتجاه الهواء اسمه إيه؟","الأمبوشور"],["الهواء بيعدي عبر إيه؟","حافة فتحة النفخ"],["فتح وغلق الثقوب بيكون بإيه؟","المفاتيح"],["بدء النغمات بوضوح بيكون بإيه؟","اللسان"],["استمرار الصوت مع التنفس اسمه إيه؟","التنفس الدائري"],["تذبذب الصوت التعبيري اسمه إيه؟","الاهتزاز"],["نغمة الضبط الشائعة لا كام هرتز؟","440"],["أخفض طبقة أساسية اسمها إيه؟","الطبقة الأولى"],["الجزء حوالين فتحة النفخ اسمه إيه؟","لوحة الشفة"],["الفلوت المستعرض آلة إيه؟","نفخ"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioClarinet = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"clarinet","name":"الكلارينيت","trigger":"كلارينيت آلة نفخ","emoji":"🎶","intro":"مساعدك لتعلم الكلارينيت: الريشة والمبسم، تغطية الثقوب، والانتقال السلس عبر مفتاح الريجستر.","calcExample":"لو تدربت على ٥ نغمات وكل نغمة ٤ مرات، فالمجموع ٢٠ محاولة مركزة.","concepts":[["الريشة","ريشة الكلارينيت","قطعة رفيعة تهتز مع الهواء لإنتاج الصوت"],["المبسم","مبسم الكلارينيت","الجزء الذي تثبت عليه الريشة ويدخل الفم"],["الرباط","رباط الريشة","قطعة تثبت الريشة على المبسم"],["مفتاح الريجستر","مفتاح الريجستر","مفتاح يساعد الانتقال للطبقة الأعلى"],["الشالومو","شالومو الكلارينيت","الطبقة المنخفضة الدافئة في الكلارينيت"],["الكلاريون","كلاريون الكلارينيت","الطبقة الأعلى الأكثر إشراقًا بعد عبور الريجستر"],["الجرس","جرس الكلارينيت","الفتحة المتسعة أسفل الآلة وتساعد خروج الصوت"],["آلة سي بيمول","كلارينيت سي بيمول","أشهر أنواع الكلارينيت وصوتها أقل من النغمة المكتوبة بدرجة"]],"quiz":[["الجزء المهتز في الكلارينيت إيه؟","الريشة"],["الريشة بتثبت على إيه؟","المبسم"],["تثبيت الريشة بيكون بإيه؟","الرباط"],["الانتقال للطبقة الأعلى بيساعد فيه إيه؟","مفتاح الريجستر"],["الطبقة المنخفضة الدافئة اسمها إيه؟","الشالومو"],["الطبقة الأعلى المشرقة اسمها إيه؟","الكلاريون"],["الفتحة المتسعة تحت اسمها إيه؟","الجرس"],["أشهر نوع كلارينيت إيه؟","سي بيمول"],["الكلارينيت آلة نفخ ولا وترية؟","نفخ"],["الريشة بتهتز بسبب إيه؟","الهواء"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSaxophone = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"saxophone","name":"الساكسفون","trigger":"ساكسفون آلة نفخ","emoji":"🎷","intro":"مساعدك لتعلم الساكسفون: المبسم والريشة، وضع الأصابع، الصوت الجازي، والارتجال على سلالم بسيطة.","calcExample":"لو ارتجلت ٨ موازير وكل مازورة ٤ نبضات، فالمجموع ٣٢ نبضة.","concepts":[["الألتو","ساكسفون ألتو","نوع شائع من الساكسفون مضبوط في مي بيمول"],["التينور","ساكسفون تينور","ساكسفون أكبر وأخفض من الألتو ومضبوط في سي بيمول"],["الريشة","ريشة الساكسفون","قطعة تهتز على المبسم لإنتاج الصوت"],["العنق","عنق الساكسفون","الجزء المنحني الذي يصل المبسم بجسم الآلة"],["الجرس","جرس الساكسفون","الفتحة الواسعة التي يخرج منها الصوت"],["الارتجال","ارتجال الساكسفون","ابتكار لحن فوري داخل إطار هارموني وإيقاعي"],["السلّم الخماسي","السلم الخماسي للارتجال","سلم من خمس نغمات مفيد لبدء الارتجال"],["السبتون","سبتون الساكسفون","صوت ناعم منخفض ينتج بتحكم خاص في الهواء والشفاه"]],"quiz":[["الألتو مضبوط في إيه؟","مي بيمول"],["التينور مضبوط في إيه؟","سي بيمول"],["الجزء المهتز على المبسم إيه؟","الريشة"],["المبسم بيتصل بالجسم عن طريق إيه؟","العنق"],["الفتحة الواسعة اسمها إيه؟","الجرس"],["ابتكار لحن فوري اسمه إيه؟","الارتجال"],["سلم الارتجال البسيط فيه كام نغمة؟","5"],["الصوت الناعم المنخفض اسمه إيه؟","السبتون"],["التينور أكبر ولا أصغر من الألتو؟","أكبر"],["الساكسفون آلة نفخ ولا وترية؟","نفخ"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTrumpet = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"trumpet","name":"الترومبيت","trigger":"ترومبيت آلة نحاسية","emoji":"🎺","intro":"مساعدك لتعلم الترومبيت: اهتزاز الشفاه، الصمامات، التنفس، وبناء مدى صوتي من غير إجهاد.","calcExample":"ثلاثة صمامات لكل منها وضعان يعطيان ٢×٢×٢=٨ تركيبات أساسية.","concepts":[["المبسم","مبسم الترومبيت","الجزء المعدني الذي توضع عليه الشفاه"],["الصمامات","صمامات الترومبيت","ثلاثة مكابس تغيّر طول أنبوب الهواء والنغمة"],["الاهتزاز الشفوي","الاهتزاز الشفوي","اهتزاز الشفاه داخل المبسم لبدء الصوت"],["الجرس","جرس الترومبيت","الفتحة الواسعة الأمامية التي توجه الصوت"],["الكتم","كتم الترومبيت","قطعة توضع في الجرس لتغيير لون الصوت وخفضه"],["اللسان","اللسان في الترومبيت","بدء النغمات بحركة لسان واضحة"],["المدى","مدى الترومبيت","المسافة بين أخفض وأعلى نغمة يستطيع العازف أداءها"],["التنفس العميق","التنفس لعزف الترومبيت","أخذ هواء كافٍ بهدوء لدعم النغمة من غير توتر"]],"quiz":[["الشفاه بتتحط على إيه؟","المبسم"],["الترومبيت فيه كام صمام؟","3"],["الصوت بيبدأ باهتزاز إيه؟","الشفاه"],["الفتحة الأمامية الواسعة اسمها إيه؟","الجرس"],["تغيير لون الصوت وخفضه بيكون بإيه؟","الكتم"],["بدء النغمات بوضوح بيكون بإيه؟","اللسان"],["المسافة بين أخفض وأعلى نغمة اسمها إيه؟","المدى"],["دعم النغمة محتاج إيه؟","تنفس عميق"],["الصمامات بتغيّر طول إيه؟","أنبوب الهواء"],["الترومبيت آلة نحاسية ولا وترية؟","نحاسية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioAccordion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"accordion","name":"الأكورديون","trigger":"أكورديون آلة موسيقية","emoji":"🪗","intro":"مساعدك لتعلم الأكورديون: حركة المنفاخ، لوحة المفاتيح، أزرار الباص، وتنسيق اليدين مع الإيقاع.","calcExample":"لو عزفت ٤ موازير وكل مازورة فيها ٣ نبضات فالس، فالمجموع ١٢ نبضة.","concepts":[["المنفاخ","منفاخ الأكورديون","جزء قابل للتمدد يدفع الهواء عبر القصبات الصوتية"],["القصبات","قصبات الأكورديون","ألسنة معدنية تهتز بمرور الهواء لإنتاج النغمات"],["أزرار الباص","أزرار باص الأكورديون","أزرار باليد اليسرى للنغمات المنخفضة والتآلفات"],["لوحة المفاتيح","مفاتيح الأكورديون","مفاتيح باليد اليمنى تشبه مفاتيح البيانو في النوع الشائع"],["حزام الكتف","حزام كتف الأكورديون","حزام يثبت الآلة ويوزع وزنها على الجسم"],["صمام الهواء","صمام هواء الأكورديون","زر يفرغ الهواء من المنفاخ من غير صوت"],["الستراتو","نظام الستراتو","نظام أزرار باص يعطي تآلفات جاهزة"],["التحكم في المنفاخ","التحكم في المنفاخ","تغيير اتجاه الهواء بسلاسة للحفاظ على قوة الصوت"]],"quiz":[["الهواء بيتحرك بإيه؟","المنفاخ"],["النغمات بتطلع من اهتزاز إيه؟","القصبات"],["أزرار اليد اليسرى للنغمات إيه؟","الباص"],["اليد اليمنى بتعزف على إيه؟","لوحة المفاتيح"],["توزيع وزن الآلة بيكون بإيه؟","حزام الكتف"],["تفريغ الهواء من غير صوت بإيه؟","صمام الهواء"],["نظام التآلفات الجاهزة اسمه إيه؟","الستراتو"],["قوة الصوت بتتأثر بحركة إيه؟","المنفاخ"],["الأكورديون آلة نفخ حر ولا وترية؟","نفخ حر"],["القصبات مصنوعة غالبًا من إيه؟","المعدن"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioOrgan = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"organ","name":"الأورغ","trigger":"أورغ آلة موسيقية","emoji":"🎹","intro":"الأورغ آلة مفاتيح بتعتمد على الهواء أو الإلكترونيات، وفيه أصوات متعددة ودواسات للباص في الأنواع الكبيرة.","calcExample":"لو عزفت ١٦ مازورة وكل مازورة ٤ نبضات، يبقى المجموع ١٦×٤=٦٤ نبضة.","concepts":[["السجلات","سجلات الأورغ والأصوات","السجلات بتختار عائلات صوتية مختلفة، وخلطها بيغيّر لون الصوت وقوته."],["الدواسات","دواسات الباص في الأورغ","دواسات القدم بتعزف النغمات المنخفضة في الأورغ الكبير."],["المنفاخ","الهواء في الأورغ الأنبوبي","الهواء المضغوط بيمر في الأنابيب لما المفتاح يتضغط."],["الأنابيب","أنابيب الأورغ وأطوالها","طول الأنبوبة بيأثر في حدة النغمة؛ الأنبوبة الأطول صوتها أخفض غالبًا."],["لوحتا المفاتيح","لوحتا مفاتيح الأورغ","بعض أنواع الأورغ فيها أكثر من لوحة مفاتيح بأصوات مختلفة."],["الإيقاع المصاحب","الإيقاع في الأورغ الإلكتروني","الأورغ الإلكتروني ممكن يقدم إيقاعات ومصاحبة جاهزة للعزف."],["التقسيم","تقسيم لوحة الأورغ","التقسيم بيخلي جزء من المفاتيح للباص وجزء للحن."],["الترانسبوز","نقل طبقة الأورغ","الترانسبوز بينقل الصوت لطبقة أعلى أو أخفض من غير تغيير أماكن الأصابع."]],"quiz":[["اختيار عائلات الصوت بيكون بإيه؟","السجلات"],["النغمات المنخفضة بالقدم اسمها إيه؟","الدواسات"],["الأورغ الأنبوبي بيشتغل بإيه؟","الهواء"],["الأنبوبة الأطول صوتها إيه؟","أخفض"],["تقسيم المفاتيح للباص واللحن اسمه إيه؟","التقسيم"],["نقل الطبقة من غير تغيير الأصابع اسمه إيه؟","الترانسبوز"],["الأورغ الإلكتروني ممكن يقدم إيه؟","إيقاع مصاحب"],["خلط السجلات بيغيّر إيه؟","لون الصوت"],["الأورغ آلة مفاتيح ولا نفخ بالفم؟","مفاتيح"],["لوحات المفاتيح ممكن تكون أكتر من إيه؟","واحدة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMizmar = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mizmar","name":"المزمار","trigger":"مزمار بلدي آلة نفخ","emoji":"🎶","intro":"المزمار آلة نفخ شعبية حادة الصوت، وبيعتمد على قصبة مزدوجة وتنفس متحكم فيه للعزف المتواصل.","calcExample":"لو لحن اتكرر ٦ مرات وكل مرة ٨ نبضات، يبقى المجموع ٦×٨=٤٨ نبضة.","concepts":[["القصبة المزدوجة","قصبة المزمار المزدوجة","قصبتان رفيعتان بيهتزوا مع الهواء وينتجوا صوت المزمار الحاد."],["ثقوب الأصابع","ثقوب المزمار وتغيير النغمة","فتح الثقوب وغلقها بالأصابع بيغيّر النغمات."],["التنفس الدائري","التنفس الدائري في المزمار","تقنية بتخلي العازف ياخد نفس من الأنف مع دفع هواء مخزن في الفم لاستمرار الصوت."],["الجرس","جرس المزمار وانتشار الصوت","النهاية المتسعة بتساعد الصوت ينتشر بقوة."],["الزخرفة","زخرفة لحن المزمار","نغمات سريعة واهتزازات حوالين اللحن الأساسي بتدي طابعًا شعبيًا."],["الطبل البلدي","المزمار مع الطبل البلدي","المزمار غالبًا بيصاحبه طبل بلدي في الأفراح والمناسبات الشعبية."],["ضبط القصبة","ضبط قصبة المزمار","ترطيب القصبة وموضعها بيأثروا في سهولة النفخ وحدة الصوت."],["النفس الطويل","النفس الطويل للعازف","التحكم الهادئ في الهواء بيمنع تقطع اللحن وبيقلل الإجهاد."]],"quiz":[["المزمار بيشتغل بقصبة إيه؟","مزدوجة"],["النغمات بتتغير بفتح وغلق إيه؟","الثقوب"],["استمرار الصوت مع أخذ النفس اسمه إيه؟","التنفس الدائري"],["النهاية المتسعة اسمها إيه؟","الجرس"],["المزمار بيصاحبه غالبًا إيه؟","الطبل البلدي"],["صوت المزمار غالبًا إيه؟","حاد"],["ترطيب القصبة بيأثر في إيه؟","سهولة النفخ"],["النغمات السريعة حوالين اللحن اسمها إيه؟","الزخرفة"],["المزمار آلة نفخ ولا وترية؟","نفخ"],["التحكم في الهواء بيمنع إيه؟","تقطع اللحن"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioRiq = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"riq","name":"الرق","trigger":"رق آلة إيقاعية","emoji":"🥁","intro":"الرق آلة إيقاعية شرقية بإطار وجلد وصاجات معدنية، وبيعطي ضربات دوم وتك ورشات مميزة.","calcExample":"إيقاع الوحدة ٤ نبضات، وتكراره ٨ مرات يساوي ٤×٨=٣٢ نبضة.","concepts":[["الدوم","ضربة الدوم في الرق","الدوم ضربة منخفضة قوية بتتعمل غالبًا في وسط الجلد."],["التك","ضربة التك في الرق","التك ضربة حادة على طرف الجلد أو الإطار."],["الصاجات","صاجات الرق المعدنية","قطع معدنية صغيرة بتهتز مع الضرب وتدي صوتًا رنانًا."],["الرشة","رشة الرق السريعة","اهتزاز سريع للصاجات بحركة من اليد أو الأصابع."],["الإطار","إطار الرق ومسكته","إطار خشبي أو معدني بيشد الجلد ويمسكه العازف بيد."],["الجلد","جلد الرق وشدّه","شد الجلد بيأثر في حدة الصوت ووضوح الضربات."],["الوحدة","إيقاع الوحدة","إيقاع شرقي من أربع نبضات شائع في الأغاني."],["المقسوم","إيقاع المقسوم","إيقاع شرقي من أربع نبضات بترتيب ضربات مختلف عن الوحدة."]],"quiz":[["الضربة المنخفضة اسمها إيه؟","الدوم"],["الضربة الحادة اسمها إيه؟","التك"],["القطع المعدنية اسمها إيه؟","الصاجات"],["اهتزاز الصاجات السريع اسمه إيه؟","الرشة"],["إيقاع الوحدة كام نبضة؟","4"],["المقسوم كام نبضة؟","4"],["شد الجلد بيأثر في إيه؟","حدة الصوت"],["الرق آلة إيقاعية ولا وترية؟","إيقاعية"],["الدوم بييجي غالبًا فين؟","وسط الجلد"],["التك بييجي غالبًا فين؟","طرف الجلد"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDaf = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"daf","name":"الدف","trigger":"دف آلة إيقاعية","emoji":"🪘","intro":"الدف آلة إيقاعية بإطار واسع وجلد، وبيستخدم في الإنشاد والموسيقى الشعبية والصوفية بإيقاعات هادئة وقوية.","calcExample":"لو ضربت نمطًا من ٦ نبضات وكررته ٥ مرات، يبقى المجموع ٦×٥=٣٠ نبضة.","concepts":[["الإطار الواسع","إطار الدف الواسع","إطار الدف أكبر من الرق غالبًا وبيسمح بصوت أعمق."],["الجلد","جلد الدف وصوته","سطح الجلد هو مكان الضربات الأساسية."],["الحلقات الداخلية","حلقات الدف الداخلية","حلقات معدنية داخل بعض أنواع الدف بتضيف خشخشة."],["الدوم","دوم الدف المنخفض","ضربة وسط الجلد وبتدي صوتًا عميقًا."],["التك","تك الدف الحاد","ضربة قرب الطرف وبتدي صوتًا أرفع."],["الاهتزاز","اهتزاز الدف","هز الدف بيحرك الحلقات ويعمل طبقة صوتية مستمرة."],["الإنشاد","الدف في الإنشاد","الدف شائع في الإنشاد الديني والموشحات."],["المسك","مسك الدف باليدين","المسك المتوازن بيخلي الضربات واضحة من غير إجهاد للمعصم."]],"quiz":[["الدف إطاره غالبًا إيه؟","واسع"],["الضربة العميقة اسمها إيه؟","الدوم"],["الضربة الحادة اسمها إيه؟","التك"],["الحلقات الداخلية بتعمل إيه؟","خشخشة"],["الدف شائع في إيه؟","الإنشاد"],["سطح الضرب الأساسي إيه؟","الجلد"],["هز الدف بيحرك إيه؟","الحلقات"],["المسك المتوازن بيقلل إجهاد إيه؟","المعصم"],["الدف آلة إيقاعية ولا نفخ؟","إيقاعية"],["دوم الدف بييجي فين؟","وسط الجلد"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTabla = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"tabla","name":"الطبلة","trigger":"طبلة شرقية إيقاع","emoji":"🥁","intro":"الطبلة الشرقية آلة إيقاع بجلد واحد وجسم مجوف، وبتعتمد على الدوم والتك والرول لقيادة الإيقاع.","calcExample":"لو سرعة الإيقاع ١٢٠ نبضة في الدقيقة، فكل نبضة تستغرق ٦٠÷١٢٠=٠٫٥ ثانية.","concepts":[["الدوم","دوم الطبلة","ضربة منخفضة في وسط الجلد."],["التك","تك الطبلة","ضربة حادة على الطرف بأصابع اليد."],["الرول","رول الطبلة السريع","ضربات متتابعة سريعة بالأصابع تعمل صوتًا متدفقًا."],["الجلد","جلد الطبلة وشدّه","شد الجلد يحدد حدة الصوت واستجابته."],["الجسم","جسم الطبلة المجوف","الجسم المعدني أو الفخاري بيضخم الصوت."],["المقسوم","المقسوم على الطبلة","إيقاع رباعي شائع في الأغاني الشرقية."],["البلدي","الإيقاع البلدي","إيقاع رباعي بطابع شعبي راقص."],["الملفوف","إيقاع الملفوف","إيقاع ثنائي سريع شائع في الدخلات والأغاني."]],"quiz":[["الضربة المنخفضة اسمها إيه؟","الدوم"],["الضربة الحادة اسمها إيه؟","التك"],["الضربات السريعة المتدفقة اسمها إيه؟","الرول"],["شد الجلد بيحدد إيه؟","حدة الصوت"],["المقسوم إيقاع كام نبضة؟","4"],["الملفوف إيقاع كام نبضة؟","2"],["جسم الطبلة بيضخم إيه؟","الصوت"],["الطبلة فيها كام جلد أساسي؟","1"],["الدوم بييجي فين؟","وسط الجلد"],["التك بييجي فين؟","الطرف"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMazhar = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mazhar","name":"المزهر","trigger":"مزهر آلة إيقاعية","emoji":"🪘","intro":"المزهر آلة إيقاعية شرقية كبيرة نسبيًا بإطار وجلد وصاجات، وصوته أعمق وأقوى من الرق.","calcExample":"نمط من ٨ نبضات يتكرر ٤ مرات يساوي ٨×٤=٣٢ نبضة.","concepts":[["الحجم الكبير","حجم المزهر وصوته","كبر الإطار والجلد بيدي صوتًا أعمق من الرق."],["الصاجات","صاجات المزهر","صاجات معدنية بتضيف رنينًا مع الضربات."],["الدوم","دوم المزهر","ضربة منخفضة قوية في وسط الجلد."],["التك","تك المزهر","ضربة حادة قرب الطرف."],["الرشة","رشة المزهر","اهتزاز سريع للصاجات لملء الفراغات الإيقاعية."],["الفرقة الشرقية","المزهر في الفرقة الشرقية","بيستخدم لدعم الإيقاع مع الرق والطبلة."],["المسك","مسك المزهر","مسكه بثبات بيتحكم في الرنين وقوة الضربة."],["الجلد","جلد المزهر","شد الجلد بيأثر في العمق والحدة."]],"quiz":[["المزهر صوته أعمق من إيه؟","الرق"],["القطع المعدنية اسمها إيه؟","الصاجات"],["الضربة المنخفضة اسمها إيه؟","الدوم"],["الضربة الحادة اسمها إيه؟","التك"],["اهتزاز الصاجات اسمه إيه؟","الرشة"],["المزهر بيشتغل مع الرق وإيه؟","الطبلة"],["شد الجلد بيأثر في إيه؟","العمق والحدة"],["المزهر آلة إيقاعية ولا وترية؟","إيقاعية"],["كبر الجلد بيدي صوت إيه؟","أعمق"],["المسك الثابت بيتحكم في إيه؟","الرنين"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioOilpainting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"oilpainting","name":"الرسم الزيتي","trigger":"رسم زيتي ألوان زيت","emoji":"🎨","intro":"الرسم الزيتي بيستخدم ألوانًا بزيت بطيء الجفاف، وده يسمح بالمزج والطبقات والتعديل لفترة أطول.","calcExample":"لو لوحة ٥٠×٧٠ سم، فمساحتها ٥٠×٧٠=٣٥٠٠ سم².","concepts":[["التأسيس","تأسيس سطح اللوحة الزيتية","طبقة تحضيرية بتجهز القماش وتمنع امتصاص الزيت الزائد."],["المزج على اللوحة","مزج الألوان الزيتية","بطء الجفاف بيسمح بدمج الدرجات مباشرة على السطح."],["الطبقات","طبقات الرسم الزيتي","بناء اللوحة بطبقات رقيقة فوق طبقات أسمك تدريجيًا."],["الزيت مقابل الدهين","قاعدة الزيت مقابل الدهين","كل طبقة جديدة تكون أكثر زيتًا ومرونة من اللي تحتها لتقليل التشقق."],["الوسيط","وسيط الألوان الزيتية","مادة بتعدل قوام اللون ولمعانه وسرعة جفافه."],["الفرشاة","فرش الرسم الزيتي","فرش خشنة للمساحات وناعمة للتفاصيل والمزج."],["السكين","سكين الرسم الزيتي","أداة لوضع لون سميك وعمل ملمس بارز."],["التهوية","تهوية مرسم الزيت","المذيبات محتاجة تهوية وحفظ آمن بعيدًا عن النار والأطفال."]],"quiz":[["ألوان الزيت جفافها إيه؟","بطيء"],["تجهيز القماش اسمه إيه؟","التأسيس"],["دمج الدرجات على السطح اسمه إيه؟","المزج"],["الطبقة الجديدة تكون أكثر إيه؟","زيتًا"],["تعديل قوام اللون بيكون بإيه؟","الوسيط"],["الملمس السميك بييجي بإيه؟","سكين الرسم"],["المذيبات محتاجة إيه؟","تهوية"],["بطء الجفاف بيسمح بإيه؟","التعديل والمزج"],["الفرشاة الناعمة مناسبة لإيه؟","التفاصيل"],["بناء اللوحة بطبقات اسمه إيه؟","الطبقات"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCharcoal = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"charcoal","name":"الرسم بالفحم","trigger":"رسم فحم ظل ونور","emoji":"✏️","intro":"الرسم بالفحم بيركز على الظل والنور والملمس، وفحمه سهل المسح والتدرج لكنه محتاج تثبيت.","calcExample":"لو رسمت ٤ درجات ظل وكل درجة ٣ مربعات تدريب، يبقى المجموع ١٢ مربعًا.","concepts":[["فحم الصفصاف","فحم الصفصاف الخفيف","عصي فحم ناعمة مناسبة للتخطيط والمساحات الخفيفة."],["الفحم المضغوط","الفحم المضغوط الغامق","فحم أكثف بيدي سوادًا أقوى ودرجات أعمق."],["الدمج","دمج الفحم","تنعيم الدرجات بأداة دمج أو منديل بحذر."],["الممحاة العجينة","الممحاة العجينة للفحم","ممحاة طرية بترفع الفحم لعمل إضاءات من غير تمزيق الورق."],["القيم الضوئية","قيم الظل والنور","ترتيب الدرجات من الأبيض للأسود لبناء الحجم."],["ورق محبب","ورق الفحم المحبب","سطح له ملمس بيمسك جزيئات الفحم أفضل."],["التثبيت","مثبت رسم الفحم","رذاذ بيقلل مسح الفحم بعد الانتهاء ويستخدم بتهوية."],["الكونتور","خط الكونتور","الخط الخارجي اللي بيحدد شكل العنصر."]],"quiz":[["الفحم الخفيف للتخطيط اسمه إيه؟","فحم الصفصاف"],["الفحم الأكثف اسمه إيه؟","المضغوط"],["تنعيم الدرجات اسمه إيه؟","الدمج"],["رفع الفحم لعمل إضاءة بإيه؟","الممحاة العجينة"],["درجات الأبيض والأسود اسمها إيه؟","القيم الضوئية"],["الورق المناسب للفحم سطحه إيه؟","محبب"],["منع مسح الرسمة بيكون بإيه؟","التثبيت"],["الخط الخارجي اسمه إيه؟","الكونتور"],["الفحم بيركز على الظل وإيه؟","النور"],["المثبت بيستخدم مع إيه؟","تهوية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPastel = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"pastel","name":"الرسم بالباستيل","trigger":"رسم باستيل ألوان","emoji":"🖍️","intro":"الباستيل ألوان بودرة مضغوطة بتدي ملمسًا مخمليًا ودرجات غنية، وبيحتاج ورقًا محببًا وتثبيتًا خفيفًا.","calcExample":"لو عندك ٣٦ لونًا وقسمتهم ٤ مجموعات متساوية، فكل مجموعة ٩ ألوان.","concepts":[["الباستيل الناعم","الباستيل الناعم وغناه","بودرة لونية عالية بتدي لونًا قويًا وملمسًا مخمليًا."],["الباستيل الزيتي","الباستيل الزيتي","أعواد دهنية أثبت على الورق وأقل غبارًا من الناعم."],["أقلام الباستيل","أقلام الباستيل للتفاصيل","أقلام رفيعة مناسبة للخطوط والتفاصيل الدقيقة."],["الورق المحبب","ورق الباستيل","سطح خشن بيمسك بودرة اللون وبيسمح بطبقات."],["الطبقات","طبقات الباستيل","وضع درجات فوق بعضها من غير دمج زائد للحفاظ على الحيوية."],["الدمج","دمج الباستيل","تنعيم اللون بالإصبع أو أداة، والإفراط فيه بيطفي الدرجات."],["التثبيت","تثبيت الباستيل","رذاذ خفيف بيحمي العمل لكنه ممكن يغمق الألوان."],["الغبار اللوني","غبار الباستيل والسلامة","يفضل تهوية المكان وعدم نفخ الغبار وغسل اليدين بعد العمل."]],"quiz":[["الباستيل الناعم ملمسه إيه؟","مخملي"],["الباستيل الأقل غبارًا إيه؟","الزيتي"],["التفاصيل الدقيقة بأقلام إيه؟","الباستيل"],["الورق المناسب سطحه إيه؟","محبب"],["الإفراط في الدمج بيطفي إيه؟","الدرجات"],["حماية العمل بتكون بإيه؟","التثبيت"],["التثبيت ممكن يغمق إيه؟","الألوان"],["بعد العمل لازم تغسل إيه؟","اليدين"],["وضع درجات فوق بعضها اسمه إيه؟","الطبقات"],["غبار الباستيل محتاج إيه؟","تهوية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDigitalart = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"digitalart","name":"الرسم الرقمي","trigger":"رسم رقمي ديجيتال","emoji":"🖥️","intro":"الرسم الرقمي بيستخدم قلمًا ولوحة أو شاشة وبرنامج رسم، مع طبقات وفرش قابلة للتعديل والتراجع.","calcExample":"لوحة ٢٠٠٠×٢٠٠٠ بكسل فيها ٤ ملايين بكسل لأن ٢٠٠٠×٢٠٠٠=٤٠٠٠٠٠٠.","concepts":[["الطبقات","طبقات الرسم الرقمي","فصل العناصر في طبقات بيسهل التعديل من غير إفساد الباقي."],["حساسية الضغط","حساسية ضغط القلم","ضغط القلم بيتحكم في سمك الخط أو شفافية الفرشاة."],["الفرشاة الرقمية","فرش الرسم الرقمي","أدوات تحاكي القلم والفحم والزيت أو تعمل ملامس خاصة."],["الدقة","دقة اللوحة الرقمية","عدد البكسلات بيحدد وضوح العمل وحجم الطباعة."],["أوضاع الدمج","أوضاع دمج الطبقات","طرق حسابية بتغيّر تفاعل ألوان الطبقات مثل الضرب والإضاءة."],["قناع الطبقة","قناع الطبقة الرقمي","إخفاء أجزاء من طبقة من غير حذفها نهائيًا."],["العجلة اللونية","اختيار الألوان رقميًا","اختيار الدرجة والتشبع والقيمة بدقة من منتقي الألوان."],["الحفظ والنسخ","حفظ ملف الرسم الرقمي","حفظ نسخة قابلة للتعديل ونسخة نهائية للنشر بيحمي الشغل."]],"quiz":[["فصل العناصر بيكون في إيه؟","الطبقات"],["ضغط القلم بيتحكم في إيه؟","سمك الخط"],["عدد البكسلات اسمه إيه؟","الدقة"],["إخفاء جزء من غير حذف بإيه؟","قناع الطبقة"],["تفاعل ألوان الطبقات اسمه إيه؟","أوضاع الدمج"],["الفرشاة الرقمية ممكن تحاكي إيه؟","الفحم والزيت"],["اختيار الدرجة والتشبع من إيه؟","منتقي الألوان"],["النسخة القابلة للتعديل بتحفظ إيه؟","الطبقات"],["الرسم الرقمي محتاج قلم وإيه؟","برنامج رسم"],["التراجع عن خطوة ميزة في إيه؟","الرسم الرقمي"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioAnimedrawing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"animedrawing","name":"رسم الأنمي","trigger":"رسم أنمي شخصيات","emoji":"🌸","intro":"رسم الأنمي بيعتمد على تبسيط الملامح وتعبيرات واضحة وشعر وملابس مميزة مع أساسيات تشريح ونسب.","calcExample":"لو طول الشخصية ٧ رؤوس وطول الرأس ٣ سم، فطولها الكلي ٧×٣=٢١ سم.","concepts":[["نسب الجسم","نسب جسم شخصية الأنمي","قياس الجسم بوحدة الرأس بيساعد على ثبات الطول والنسب."],["العيون","عيون الأنمي وتعبيرها","حجم العين واللمعة واتجاه النظر بيعبروا عن المشاعر."],["الشعر","شعر شخصية الأنمي","خصلات كبيرة واضحة الاتجاه بتميز الشخصية."],["خطوط الحركة","خطوط حركة الأنمي","خطوط حول الجسم بتوحي بالسرعة والطاقة."],["التعبيرات","تعبيرات وش الأنمي","الحواجب والفم والعيون بيتغيروا مع الفرح والغضب والدهشة."],["الظل الخلوي","تظليل الأنمي الخلوي","ظل بدرجة أو درجتين بحدود واضحة."],["الملابس","ملابس شخصية الأنمي","طيات بسيطة واتجاه قماش مناسب لوضع الجسم."],["ورقة الشخصية","ورقة تصميم الشخصية","رسوم للشخصية من زوايا وتعبيرات مختلفة لثبات شكلها."]],"quiz":[["قياس الجسم بيكون بوحدة إيه؟","الرأس"],["المشاعر بتظهر بقوة في إيه؟","العيون"],["خصلات الشعر بتكون إيه؟","كبيرة وواضحة"],["السرعة بتتوحى بإيه؟","خطوط الحركة"],["الظل بحدود واضحة اسمه إيه؟","الظل الخلوي"],["ثبات شكل الشخصية بيحتاج إيه؟","ورقة الشخصية"],["الحواجب والفم بيعبروا عن إيه؟","المشاعر"],["طيات الملابس تتبع إيه؟","وضع الجسم"],["رسم الأنمي بيبسط إيه؟","الملامح"],["لمعة العين بتدي إحساس إيه؟","الحيوية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioManga = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"manga","name":"المانغا","trigger":"مانغا قصص مصورة","emoji":"📚","intro":"المانغا قصص مصورة يابانية بتتقري غالبًا من اليمين لليسار، وبتعتمد على الكادرات وخطوط الحركة والحوار.","calcExample":"صفحة فيها ٦ كادرات و١٠ صفحات يبقى مجموع الكادرات ٦×١٠=٦٠ كادرًا.","concepts":[["اتجاه القراءة","اتجاه قراءة المانغا","المانغا اليابانية الأصلية بتتقري من اليمين لليسار."],["الكادر","كادرات صفحة المانغا","إطارات بتقسم الصفحة لمشاهد ولحظات متتابعة."],["فقاعة الحوار","فقاعات حوار المانغا","مساحة للنص وشكلها بيدل على الكلام أو الصراخ أو التفكير."],["خطوط السرعة","خطوط سرعة المانغا","خطوط متوازية بتوحي بالحركة السريعة."],["السكرين تون","سكرين تون المانغا","نقاط أو أنماط للتظليل والملمس في الأبيض والأسود."],["إيقاع الصفحة","إيقاع صفحة المانغا","حجم الكادرات وترتيبها بيتحكموا في سرعة القراءة والتوتر."],["المؤثرات الصوتية","مؤثرات المانغا المكتوبة","كلمات مرسومة بتحاكي صوت الضربة أو الانفجار أو الحركة."],["الستوري بورد","تخطيط فصل المانغا","رسم أولي سريع لترتيب الصفحات والمشاهد قبل التنفيذ."]],"quiz":[["المانغا اليابانية بتتقري منين؟","اليمين لليسار"],["تقسيم الصفحة لمشاهد اسمه إيه؟","الكادرات"],["نص الشخصيات بيكون فين؟","فقاعة الحوار"],["الحركة السريعة بتتوحى بإيه؟","خطوط السرعة"],["التظليل بالنقاط اسمه إيه؟","السكرين تون"],["سرعة القراءة بيتحكم فيها إيه؟","حجم الكادرات"],["محاكاة صوت الضربة اسمها إيه؟","المؤثرات الصوتية"],["الرسم الأولي للفصل اسمه إيه؟","الستوري بورد"],["المانغا أصلها منين؟","اليابان"],["شكل فقاعة الحوار بيدل على إيه؟","طريقة الكلام"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCaricature = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"caricature","name":"الكاريكاتير","trigger":"كاريكاتير رسم ساخر","emoji":"😄","intro":"الكاريكاتير بيبالغ في ملامح أو موقف لتوصيل فكرة ساخرة أو نقدية بسرعة، مع الحفاظ على شبه الشخص أو وضوح الرسالة.","calcExample":"لو رسمت ٣ اسكتشات في ١٠ دقائق لكل واحد، فالمجموع ٣٠ دقيقة.","concepts":[["المبالغة","المبالغة في الكاريكاتير","تكبير صفة مميزة أو تصغيرها لإبراز الفكرة."],["الشبه","شبه الشخص في الكاريكاتير","الحفاظ على علامات الوجه الأساسية رغم التشويه المقصود."],["الفكرة","فكرة الكاريكاتير","رسالة واحدة واضحة بتتفهم من أول نظرة غالبًا."],["التعليق","تعليق الكاريكاتير","نص قصير ممكن يكمل الصورة من غير شرح زائد."],["لغة الجسد","جسد شخصية الكاريكاتير","وضع الجسم والإيماءات بيزودوا الكوميديا والمعنى."],["الرمز","رموز الكاريكاتير","عنصر معروف بيمثل قضية أو مهنة أو مكان."],["الخط البسيط","بساطة خط الكاريكاتير","خطوط قليلة واضحة بتخلي الرسمة سريعة الفهم."],["النقد المسؤول","نقد الكاريكاتير المسؤول","السخرية من الأفعال والسياسات من غير إهانة شخصية أو تنميط مؤذٍ."]],"quiz":[["تكبير صفة مميزة اسمه إيه؟","المبالغة"],["الحفاظ على علامات الوجه اسمه إيه؟","الشبه"],["الرسالة الواضحة اسمها إيه؟","الفكرة"],["النص القصير المكمل اسمه إيه؟","التعليق"],["الإيماءات جزء من إيه؟","لغة الجسد"],["عنصر بيمثل قضية اسمه إيه؟","الرمز"],["خطوط الكاريكاتير غالبًا إيه؟","بسيطة وواضحة"],["النقد يكون على الأفعال ولا الإهانة؟","الأفعال"],["الكاريكاتير بيوصل الفكرة إزاي؟","بسرعة"],["تشويه الملامح في الكاريكاتير إيه؟","مقصود"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioKuficalligraphy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"kuficalligraphy","name":"الخط الكوفي","trigger":"خط كوفي عربي","emoji":"🖋️","intro":"الخط الكوفي خط عربي هندسي بزوايا واضحة وخطوط مستقيمة، وبيستخدم في العمارة والزخرفة والمصاحف القديمة.","calcExample":"لو كلمة من ٥ حروف وكل حرف عرضه وحدتان، فالعرض التقريبي ٥×٢=١٠ وحدات قبل المسافات.","concepts":[["الزوايا القائمة","زوايا الخط الكوفي","الحروف بتتبني غالبًا على خطوط أفقية ورأسية وزوايا واضحة."],["الشبكة","شبكة تصميم الكوفي","شبكة مربعات بتساعد على ضبط نسب الحروف وانتظامها."],["الكوفي المزخرف","الكوفي المزخرف","إضافة أوراق وعناصر نباتية لنهايات الحروف."],["الكوفي المضفر","الكوفي المضفر","تشابك سيقان الحروف في تكوين زخرفي معقد."],["خط الأساس","خط أساس الكوفي","خط وهمي بتستقر عليه أجزاء كثيرة من الحروف."],["الفراغات","فراغات التكوين الكوفي","توزيع الفراغ حوالين الحروف جزء من جمال التصميم."],["العمارة","الكوفي في العمارة","النقوش الكوفية شائعة على المساجد والمباني التاريخية."],["النقط والإعجام","نقط الحروف الكوفية","النقط بتميز الحروف المتشابهة وبتتوزع بما لا يخل بالتكوين."]],"quiz":[["الخط الكوفي طابعه إيه؟","هندسي"],["ضبط النسب بيكون بشبكة إيه؟","مربعات"],["تشابك السيقان اسمه إيه؟","الكوفي المضفر"],["إضافة أوراق للحروف اسمه إيه؟","الكوفي المزخرف"],["الحروف بتستقر على إيه؟","خط الأساس"],["الكوفي شائع فين؟","العمارة"],["تمييز الحروف المتشابهة بإيه؟","النقط"],["الفراغ حوالين الحروف جزء من إيه؟","التصميم"],["خطوط الكوفي غالبًا إيه؟","مستقيمة"],["الزوايا في الكوفي غالبًا إيه؟","قائمة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDiwanicalligraphy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"diwanicalligraphy","name":"الخط الديواني","trigger":"خط ديواني عربي","emoji":"✒️","intro":"الخط الديواني خط عربي منحني ومتشابك، نشأ في الدواوين وبيتميز بالليونة وتداخل الحروف والنقط المزخرفة.","calcExample":"لو كتبت سطرًا في ٤ دقائق و٥ أسطر بنفس الإيقاع، فالوقت ٥×٤=٢٠ دقيقة.","concepts":[["الانحناء","انحناء حروف الديواني","الحروف منحنية ومستديرة أكثر من الخطوط الهندسية."],["التشابك","تشابك الخط الديواني","الحروف بتتداخل في تكوين متماسك يشبه النسيج."],["النقط الزخرفية","نقط الديواني الزخرفية","النقط والعلامات بتملأ الفراغات وتزين التكوين."],["الديواني الجلي","الديواني الجلي","صورة أكثر زخرفة وتشابكًا من الديواني العادي."],["القلم","قلم الخط الديواني","قلم قصبي أو معدني بعرض مناسب لسمك الحروف."],["الميل","ميل حروف الديواني","الحروف غالبًا مائلة ومتدفقة في اتجاه الكتابة."],["التركيب","تركيب لوحة الديواني","ترتيب الكلمات فوق بعضها في شكل متوازن."],["التدريب البطيء","تدريب الخط الديواني","تكرار الحروف ببطء بيبني التحكم قبل السرعة."]],"quiz":[["حروف الديواني شكلها إيه؟","منحنية"],["تداخل الحروف اسمه إيه؟","التشابك"],["ملء الفراغات بيكون بإيه؟","النقط الزخرفية"],["الصورة الأكثر زخرفة اسمها إيه؟","الديواني الجلي"],["الخط الديواني نشأ فين؟","الدواوين"],["ترتيب الكلمات في شكل متوازن اسمه إيه؟","التركيب"],["التدريب يبدأ إزاي؟","ببطء"],["حروف الديواني غالبًا إيه؟","مائلة ومتدفقة"],["أداة الكتابة اسمها إيه؟","القلم"],["التكوين الديواني يشبه إيه؟","النسيج"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMosaic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"mosaic","name":"الفسيفساء","trigger":"فسيفساء قطع ملونة","emoji":"🧩","intro":"الفسيفساء فن تركيب قطع صغيرة من الحجر أو الزجاج أو السيراميك لتكوين صورة أو زخرفة ثابتة.","calcExample":"لوحة ٤٠×٤٠ سم وقطعة ٢×٢ سم تحتاج تقريبًا (٤٠÷٢)×(٤٠÷٢)=٤٠٠ قطعة من غير فواصل.","concepts":[["التيسيرا","قطع الفسيفساء الصغيرة","قطع صغيرة ملونة بتتركب جنب بعضها لتكوين التصميم."],["الملاط","ملاط تثبيت الفسيفساء","مادة لاصقة أو إسمنتية بتثبت القطع على السطح."],["الفواصل","فواصل الفسيفساء","مسافات صغيرة بين القطع بتحدد الرسم وبتتملى لاحقًا."],["الحشو","حشو فواصل الفسيفساء","مادة بتملأ الفواصل بعد تثبيت القطع."],["الطريقة المباشرة","الفسيفساء المباشرة","لصق القطع مباشرة على السطح النهائي."],["الطريقة غير المباشرة","الفسيفساء غير المباشرة","تركيب القطع على ورق أو شبك ثم نقلها للسطح."],["القصاصة","قص قطع الفسيفساء","قصاصة خاصة بتكسر القطع لأشكال مناسبة مع نظارة حماية."],["اتجاه القطع","اتجاه قطع الفسيفساء","ترتيب القطع في اتجاه الشكل بيدي حركة وملمسًا."]],"quiz":[["القطع الصغيرة اسمها إيه؟","التيسيرا"],["تثبيت القطع بيكون بإيه؟","الملاط"],["المسافات بين القطع اسمها إيه؟","الفواصل"],["ملء الفواصل اسمه إيه؟","الحشو"],["اللصق على السطح النهائي اسمه إيه؟","الطريقة المباشرة"],["النقل من شبك اسمه إيه؟","الطريقة غير المباشرة"],["قص القطع محتاج إيه؟","نظارة حماية"],["اتجاه القطع بيدي إيه؟","حركة وملمس"],["الفسيفساء بتتكون من إيه؟","قطع صغيرة"],["مواد الفسيفساء ممكن تكون حجر وإيه؟","زجاج"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWoodornament = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"woodornament","name":"الزخرفة الخشبية","trigger":"زخرفة خشبية حفر","emoji":"🪵","intro":"الزخرفة الخشبية بتزين الأسطح الخشبية بالحفر أو التطعيم أو الخرط، مع مراعاة اتجاه ألياف الخشب.","calcExample":"لو زخرفة وحدة تتكرر ١٢ مرة وعرضها ٥ سم، فالطول الكلي ١٢×٥=٦٠ سم.","concepts":[["ألياف الخشب","اتجاه ألياف الخشب","الحفر مع الألياف أسهل وأقل تشققًا من عكسها غالبًا."],["الحفر الغائر","الحفر الغائر في الخشب","إزالة أجزاء من السطح لعمل نقش أعمق من الخلفية."],["الحفر البارز","الحفر البارز في الخشب","ترك الزخرفة مرتفعة وخفض ما حولها."],["التطعيم","تطعيم الخشب","إدخال خشب أو صدف أو معدن مختلف اللون داخل السطح."],["الأرابيسك","الأرابيسك الخشبي","زخارف نباتية وهندسية متشابكة شائعة في الخشب العربي."],["الإزميل","إزميل حفر الخشب","أداة حادة لتشكيل النقوش وتحتاج اتجاهًا آمنًا بعيدًا عن اليد."],["الصنفرة","صنفرة الزخرفة الخشبية","تنعيم السطح تدريجيًا من خشن لناعم قبل التشطيب."],["التشطيب","تشطيب الخشب المزخرف","زيت أو ورنيش بيحمي الخشب ويبرز لونه."]],"quiz":[["الحفر الأسهل يكون مع إيه؟","ألياف الخشب"],["النقش الأعمق من الخلفية اسمه إيه؟","الحفر الغائر"],["الزخرفة المرتفعة اسمها إيه؟","الحفر البارز"],["إدخال صدف في الخشب اسمه إيه؟","التطعيم"],["الزخارف المتشابكة اسمها إيه؟","الأرابيسك"],["أداة الحفر الحادة اسمها إيه؟","الإزميل"],["تنعيم السطح اسمه إيه؟","الصنفرة"],["حماية الخشب بتكون بإيه؟","التشطيب"],["الإزميل يتحرك بعيدًا عن إيه؟","اليد"],["الصنفرة بتتدرج من خشن لإيه؟","ناعم"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWoodcarving = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"woodcarving","name":"نحت الخشب","trigger":"نحت خشب مجسمات","emoji":"🗿","intro":"نحت الخشب تشكيل مجسمات وأشكال من كتلة خشبية بالإزالة التدريجية، مع اختيار خشب مناسب وأدوات حادة وآمنة.","calcExample":"لو مجسم طوله ٣٠ سم ونسبته لتصميم ١٥ سم، فهو ضعف الحجم لأن ٣٠÷١٥=٢.","concepts":[["اختيار الخشب","خشب مناسب للنحت","الأخشاب اللينة مثل الزيزفون أسهل للمبتدئين من الصلبة."],["التشكيل الخشن","التشكيل الأولي للنحت","إزالة الأجزاء الكبيرة الزائدة قبل التفاصيل."],["اتجاه الألياف","ألياف الخشب في النحت","القطع مع الألياف بيقلل التمزق والتشقق."],["الإزميل","أزاميل نحت الخشب","أدوات بأشكال مختلفة للقطع والتجويف والتفاصيل."],["السكين","سكين نحت الخشب","سكين قصيرة للتشكيل الدقيق وتمسك بتحكم."],["التثبيت","تثبيت قطعة النحت","ملزمة أو قاعدة ثابتة بتمنع الحركة وتحمي اليدين."],["التفاصيل","تفاصيل منحوتة الخشب","الملامح والملمس بييجوا بعد ضبط الكتلة والنسب."],["الصنفرة والتشطيب","تشطيب منحوتة الخشب","صنفرة ناعمة ثم زيت أو شمع لحماية السطح."]],"quiz":[["خشب سهل للمبتدئين مثل إيه؟","الزيزفون"],["إزالة الزوائد الكبيرة اسمها إيه؟","التشكيل الخشن"],["القطع مع الألياف بيقلل إيه؟","التشقق"],["أدوات التجويف والتفاصيل اسمها إيه؟","الأزاميل"],["تثبيت القطعة بيكون بإيه؟","الملزمة"],["التفاصيل بتيجي بعد ضبط إيه؟","النسب"],["حماية السطح بتكون بزيت أو إيه؟","شمع"],["نحت الخشب بيعتمد على إيه؟","الإزالة التدريجية"],["السكين القصيرة مناسبة لإيه؟","التشكيل الدقيق"],["الصنفرة قبل التشطيب تكون إيه؟","ناعمة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioOrigami = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"origami","name":"الأوريغامي","trigger":"أوريغامي طي ورق","emoji":"🦢","intro":"الأوريغامي فن طي الورق لعمل أشكال من غير قص أو لصق غالبًا، وبيعتمد على طيات دقيقة وتسلسل واضح.","calcExample":"ورقة مربعة ١٥×١٥ سم مساحتها ١٥×١٥=٢٢٥ سم².","concepts":[["الطية الجبلية","طية الجبل في الأوريغامي","طي الورق بحيث الحافة ترتفع مثل قمة الجبل."],["طية الوادي","طية الوادي في الأوريغامي","طي الورق بحيث الحافة تنخفض مثل الوادي."],["القاعدة","قاعدة شكل الأوريغامي","شكل أولي بتتبني عليه خطوات كثيرة."],["الرافعة الورقية","رافعة الأوريغامي","شكل مشهور للسلام وبيحتاج طيات متناظرة."],["الدقة","دقة طيات الأوريغامي","محاذاة الحواف من البداية بتمنع انحراف الشكل النهائي."],["ورق الأوريغامي","ورق طي الأوريغامي","ورق مربع خفيف وملون من جهة غالبًا."],["المخطط","مخطط خطوات الأوريغامي","رسوم متتابعة بتوضح كل طية واتجاهها."],["التناظر","تناظر شكل الأوريغامي","تساوي الجانبين بيخلي الشكل متوازنًا."]],"quiz":[["الطية المرتفعة اسمها إيه؟","طية الجبل"],["الطية المنخفضة اسمها إيه؟","طية الوادي"],["الشكل الأولي اسمه إيه؟","القاعدة"],["شكل السلام المشهور إيه؟","الرافعة الورقية"],["محاذاة الحواف بتمنع إيه؟","انحراف الشكل"],["ورق الأوريغامي شكله غالبًا إيه؟","مربع"],["رسوم الخطوات اسمها إيه؟","المخطط"],["تساوي الجانبين اسمه إيه؟","التناظر"],["الأوريغامي غالبًا من غير قص وإيه؟","لصق"],["أصل الأوريغامي منين؟","اليابان"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPapercutting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"papercutting","name":"قص الورق","trigger":"قص ورق زخرفة","emoji":"✂️","intro":"قص الورق فن عمل زخارف وصور بقص أجزاء من الورق، وبيعتمد على التخطيط والتناظر والمقص أو المشرط الآمن.","calcExample":"لو طويت ورقة مرتين وقصيت شكلًا واحدًا، ممكن يظهر الشكل ٤ مرات عند الفتح.","concepts":[["الطي والقص","الطي قبل قص الورق","طي الورق بيكرر القص بشكل متناظر."],["التناظر","تناظر قص الورق","تساوي الجانبين بعد فتح الورقة."],["المشرط الحرفي","مشرط قص الورق","أداة دقيقة للقص الداخلي وتستخدم على سطح قص وبعيدًا عن الأصابع."],["سطح القص","سطح قص الورق","لوح بيحمي الطاولة وبيساعد على قص نظيف."],["الجسور الورقية","جسور قص الورق","أجزاء متصلة بتمنع تفكك التصميم."],["الظل والفراغ","ظل وفراغ قص الورق","التباين بين الورق الباقي والأجزاء المقصوصة بيكوّن الصورة."],["القالب","قالب قص الورق","رسم أو نموذج بيتنقل للورق قبل القص."],["الورق الملون","طبقات الورق الملون","تراكب ألوان مقصوصة بيعمل عمقًا وتفاصيل."]],"quiz":[["طي الورق بيكرر إيه؟","القص"],["تساوي الجانبين اسمه إيه؟","التناظر"],["القص الداخلي الدقيق بإيه؟","المشرط الحرفي"],["حماية الطاولة بتكون بإيه؟","سطح القص"],["الأجزاء المتصلة اسمها إيه؟","الجسور الورقية"],["الصورة بتتكون من الظل وإيه؟","الفراغ"],["النموذج قبل القص اسمه إيه؟","القالب"],["تراكب الألوان بيعمل إيه؟","عمقًا"],["المشرط يبعد عن إيه؟","الأصابع"],["قص الورق فن إيه؟","زخرفة وصور"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCandlemaking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"candlemaking","name":"صناعة الشموع","trigger":"صناعة شموع منزلية","emoji":"🕯️","intro":"صناعة الشموع بتعتمد على شمع مناسب وفتيل بحجم صحيح وحرارة مضبوطة، مع حذر كامل من النار والشمع الساخن.","calcExample":"لو ٥ شموع وكل واحدة ١٠٠ غرام شمع، فالمجموع ٥×١٠٠=٥٠٠ غرام.","concepts":[["شمع الصويا","شمع الصويا للشموع","شمع نباتي شائع لشموع العلب وبيذوب بحرارة أقل نسبيًا."],["الفتيل","فتيل الشمعة وحجمه","قطر الفتيل لازم يناسب قطر الشمعة عشان لهب ثابت."],["حمام مائي","إذابة الشمع بحمام مائي","تسخين غير مباشر بيقلل خطر احتراق الشمع."],["حرارة الصب","حرارة صب الشمع","صب الشمع في حرارة مناسبة بيقلل الفقاعات والانكماش."],["العطر","عطر الشمعة ونسبته","إضافة العطر بنسبة الشركة المصنعة وبحرارة مناسبة."],["المعالجة","معالجة الشمعة بعد الصب","ترك الشمعة أيامًا قبل الإشعال بيحسن انتشار الرائحة."],["بركة الذوبان","بركة ذوبان الشمعة","سطح شمع سائل حوالين الفتيل واتساعه بيدل على أداء الفتيل."],["سلامة الإشعال","سلامة إشعال الشموع","الشمعة على سطح ثابت بعيد عن الستائر والأطفال ولا تترك مشتعلة دون مراقبة."]],"quiz":[["شمع شائع لشموع العلب إيه؟","شمع الصويا"],["حجم الفتيل يناسب إيه؟","قطر الشمعة"],["إذابة الشمع الآمنة بإيه؟","حمام مائي"],["حرارة الصب بتقلل إيه؟","الفقاعات"],["نسبة العطر حسب إيه؟","الشركة المصنعة"],["ترك الشمعة قبل الإشعال اسمه إيه؟","المعالجة"],["الشمع السائل حوالين الفتيل اسمه إيه؟","بركة الذوبان"],["الشمعة تبعد عن إيه؟","الستائر"],["ترك الشمعة مشتعلة لوحدها حكمه إيه؟","ممنوع"],["الشمع الساخن محتاج حذر من إيه؟","الحروق"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSoapmaking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"soapmaking","name":"صناعة الصابون","trigger":"صناعة صابون منزلي","emoji":"🧼","intro":"صناعة الصابون بتحول الزيوت بمادة قلوية إلى صابون، وهي عملية محتاجة حسابات دقيقة ومعدات حماية وخبرة.","calcExample":"لو وصفة فيها ٥٠٠ غرام زيوت ونسبة ماء ٣٠٪، فالماء ٥٠٠×٠٫٣٠=١٥٠ غرامًا تقريبًا بحسب الطريقة.","concepts":[["التصبن","تصبن الزيوت","تفاعل الزيوت مع القلوي لتكوين الصابون والجلسرين."],["القلوي","قلوي صناعة الصابون","مادة كاوية خطيرة لازم تتعامل بنظارة وقفازات وتهوية."],["حاسبة الصابون","حاسبة وصفات الصابون","أداة لحساب القلوي والماء بحسب أنواع الزيوت وكمياتها."],["الزيوت","زيوت الصابون وخصائصها","كل زيت بيأثر في الرغوة والصلابة والترطيب."],["الأثر","أثر خليط الصابون","سمك الخليط لما يسيب علامة على السطح قبل الصب."],["القالب","قالب الصابون","وعاء بيتشكل فيه الصابون حتى يتماسك."],["المعالجة","معالجة الصابون","ترك الصابون أسابيع ليجف ويكتمل ويصبح ألطف."],["قياس الحموضة","فحص الصابون قبل الاستعمال","التأكد من اكتمال التصبن وعدم وجود قلوي زائد قبل الاستعمال."]],"quiz":[["تحويل الزيوت لصابون اسمه إيه؟","التصبن"],["المادة الكاوية اسمها إيه؟","القلوي"],["حساب القلوي بيكون بإيه؟","حاسبة الصابون"],["الزيوت بتأثر في الرغوة وإيه؟","الصلابة"],["علامة سمك الخليط اسمها إيه؟","الأثر"],["تشكيل الصابون بيكون فين؟","القالب"],["ترك الصابون أسابيع اسمه إيه؟","المعالجة"],["الحماية تشمل نظارة وإيه؟","قفازات"],["القلوي الزائد خطره إيه؟","تهيج الجلد"],["التصبن بينتج صابون وإيه؟","جلسرين"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWeaving = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"weaving","name":"الغزل والنسيج","trigger":"غزل ونسيج قماش","emoji":"🧶","intro":"الغزل بيحوّل الألياف لخيوط، والنسيج بيتشابك فيه السدى واللحمة على نول لعمل قماش.","calcExample":"قماش عرضه ١٠٠ سم وكثافة السدى ٥ خيوط بالسم يحتاج ١٠٠×٥=٥٠٠ خيط سدى.","concepts":[["الألياف","ألياف الغزل","مواد مثل القطن والصوف والكتان بتتغزل لخيوط."],["المغزل","مغزل الغزل","أداة بتلف الألياف وتشدها لتكوين خيط."],["السدى","خيوط السدى","خيوط طولية مشدودة على النول."],["اللحمة","خيوط اللحمة","خيوط عرضية بتعدي بين خيوط السدى."],["النول","نول النسيج","إطار أو آلة بتشد السدى وتنظم مرور اللحمة."],["النسيج السادة","النسيج السادة","تشابك بسيط فوق خيط وتحت خيط بالتناوب."],["الكثافة","كثافة خيوط النسيج","عدد الخيوط في وحدة الطول وبيأثر في سمك القماش."],["الصباغة","صباغة الخيوط والقماش","تلوين الألياف أو الخيوط أو القماش قبل النسيج أو بعده."]],"quiz":[["الغزل بيحوّل الألياف لإيه؟","خيوط"],["أداة لف الألياف اسمها إيه؟","المغزل"],["الخيوط الطولية اسمها إيه؟","السدى"],["الخيوط العرضية اسمها إيه؟","اللحمة"],["شد السدى بيكون على إيه؟","النول"],["التشابك فوق وتحت اسمه إيه؟","النسيج السادة"],["عدد الخيوط بالوحدة اسمه إيه؟","الكثافة"],["تلوين الخيوط اسمه إيه؟","الصباغة"],["القطن والصوف أمثلة لإيه؟","الألياف"],["النسيج بيتشابك فيه السدى وإيه؟","اللحمة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioFabricdyeing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fabricdyeing","name":"صباغة الأقمشة","trigger":"صباغة أقمشة ألوان","emoji":"👕","intro":"صباغة الأقمشة بتلون النسيج بصبغة مناسبة لنوع الألياف، مع تثبيت وغسيل وحذر من البقع والمواد.","calcExample":"لو صبغة تحتاج ١٠ غرامات لكل ٢٥٠ غرام قماش، فلكيلو قماش تحتاج ٤٠ غرامًا.","concepts":[["نوع الألياف","ألياف القماش والصبغة","القطن والحرير والبوليستر بيحتاجوا صبغات وطرق مختلفة."],["الصبغة التفاعلية","صبغة القطن التفاعلية","صبغة شائعة للألياف السليلوزية مثل القطن."],["المثبت","مثبت صباغة القماش","مادة بتساعد الصبغة ترتبط بالألياف بحسب نوعها."],["الربط والصبغ","الربط والصبغ","ربط أجزاء من القماش قبل الصبغ لعمل أنماط."],["حرارة الحمام","حرارة حمام الصبغة","الحرارة والوقت بيأثروا في امتصاص اللون وثباته."],["الغسيل بعد الصبغ","غسيل القماش المصبوغ","شطف الصبغة الزائدة حتى يصفو الماء تقريبًا."],["ثبات اللون","ثبات لون القماش","قدرة اللون على مقاومة الغسيل والضوء والاحتكاك."],["اختبار قطعة","اختبار صباغة صغير","تجربة على قطعة صغيرة قبل صبغ القطعة الأساسية."]],"quiz":[["اختيار الصبغة يعتمد على إيه؟","نوع الألياف"],["صبغة القطن الشائعة اسمها إيه؟","التفاعلية"],["ربط القماش قبل الصبغ اسمه إيه؟","الربط والصبغ"],["الحرارة والوقت بيأثروا في إيه؟","امتصاص اللون"],["شطف الصبغة الزائدة اسمه إيه؟","الغسيل بعد الصبغ"],["مقاومة اللون للغسيل اسمها إيه؟","ثبات اللون"],["قبل الصبغ الأساسي تعمل إيه؟","اختبار قطعة"],["المثبت بيساعد الصبغة على إيه؟","الارتباط بالألياف"],["البوليستر محتاج صبغة إيه؟","مناسبة للألياف الصناعية"],["الصباغة محتاجة حذر من إيه؟","البقع والمواد"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioFabricprinting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"fabricprinting","name":"الطباعة على القماش","trigger":"طباعة على قماش","emoji":"🖨️","intro":"الطباعة على القماش بتنقل تصميمًا بالحبر أو الصبغة باستخدام قالب أو شاشة أو طباعة رقمية، ثم تثبيت اللون.","calcExample":"تصميم يتكرر كل ٢٠ سم على قماش طوله ٢٠٠ سم يتكرر ٢٠٠÷٢٠=١٠ مرات.","concepts":[["الطباعة بالشاشة","طباعة الشاشة على القماش","دفع الحبر عبر شبكة فيها التصميم مفتوح في مناطق معينة."],["القالب","قالب الطباعة على القماش","أداة محفورة أو بارزة بتنقل الشكل بالضغط."],["الاستنسل","استنسل طباعة القماش","ورقة أو بلاستيك مقصوص بيمرر اللون من الفتحات."],["حبر القماش","حبر طباعة القماش","حبر مصمم ليثبت على الألياف بعد الجفاف أو الحرارة."],["التكرار","تكرار تصميم القماش","إعادة الوحدة الزخرفية بانتظام على السطح."],["المحاذاة","محاذاة طباعة القماش","ضبط موضع كل طبعة حتى لا يختل النمط."],["التثبيت الحراري","تثبيت طباعة القماش","حرارة مناسبة بتثبت بعض أحبار القماش بحسب تعليماتها."],["الطباعة الرقمية","طباعة قماش رقمية","طابعة خاصة بترش الحبر مباشرة على القماش."]],"quiz":[["دفع الحبر عبر شبكة اسمه إيه؟","الطباعة بالشاشة"],["نقل الشكل بالضغط بيكون بإيه؟","القالب"],["الفتحات المقصوصة اسمها إيه؟","الاستنسل"],["إعادة الوحدة الزخرفية اسمها إيه؟","التكرار"],["ضبط موضع الطبعة اسمه إيه؟","المحاذاة"],["تثبيت الحبر ممكن يكون بإيه؟","الحرارة"],["رش الحبر مباشرة اسمه إيه؟","الطباعة الرقمية"],["حبر القماش مصمم يثبت على إيه؟","الألياف"],["اختلال النمط سببه ضعف إيه؟","المحاذاة"],["الطباعة بتنقل إيه للقماش؟","تصميمًا"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTheatre = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"theatre","name":"المسرح","trigger":"مسرح عرض حي","emoji":"🎭","intro":"المسرح فن عرض حي قدام جمهور، بيجمع النص والتمثيل والإخراج والديكور والإضاءة والصوت في لحظة واحدة.","calcExample":"مسرحية ٩٠ دقيقة واستراحة ١٥ دقيقة يبقى زمن الحضور ١٠٥ دقائق.","concepts":[["النص المسرحي","نص المسرحية","حوار وإرشادات حركية بيتبني عليها العرض."],["الخشبة","خشبة المسرح","مساحة الأداء اللي بيتحرك عليها الممثلون."],["الجمهور الحي","جمهور المسرح الحي","حضور الجمهور بيأثر في طاقة الأداء وتوقيته."],["الديكور","ديكور المسرح","عناصر بصرية بتحدد مكان وزمان الأحداث."],["الإضاءة المسرحية","إضاءة المسرح","نور بيبرز الممثلين ويعمل مزاجًا وتركيزًا بصريًا."],["الكواليس","كواليس المسرح","مناطق مخفية عن الجمهور للتحضير والدخول والخروج."],["البروفة","بروفات المسرحية","تدريبات متكررة لضبط الأداء والحركة والتقنية."],["الستارة","ستارة المسرح","حاجز بيفتح ويقفل ليعلن بداية المشاهد ونهايتها."]],"quiz":[["حوار العرض مكتوب فين؟","النص المسرحي"],["مساحة الأداء اسمها إيه؟","الخشبة"],["المسرح بيقدم قدام إيه؟","جمهور حي"],["تحديد المكان والزمان بصريًا بإيه؟","الديكور"],["التركيز البصري بييجي من إيه؟","الإضاءة"],["التحضير المخفي بيكون فين؟","الكواليس"],["التدريبات المتكررة اسمها إيه؟","البروفات"],["فتح وقفل المشاهد بإيه؟","الستارة"],["المسرح فن عرض إيه؟","حي"],["طاقة الأداء بتتأثر بحضور إيه؟","الجمهور"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioActing = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"acting","name":"التمثيل","trigger":"تمثيل أداء شخصية","emoji":"🎭","intro":"التمثيل تجسيد شخصية وموقف بصدق، باستخدام الصوت والجسد والانتباه للشريك وهدف واضح في كل مشهد.","calcExample":"مشهد ٤ دقائق و٣ بروفات كاملة يساوي ١٢ دقيقة أداء من غير التوقفات.","concepts":[["هدف الشخصية","هدف الشخصية في المشهد","ما تريده الشخصية ويدفع أفعالها."],["العقبة","عقبة الشخصية","ما يمنع الشخصية من تحقيق هدفها ويخلق الصراع."],["الفعل","فعل الممثل","اختيار عملي مثل الإقناع أو التهديد بدل مجرد شعور."],["الاستماع","استماع الممثل لشريكه","الانتباه الحقيقي لردود الشريك بيخلي الأداء حيًا."],["الصوت","صوت الممثل","وضوح ونبرة وسرعة مناسبة للمكان والشخصية."],["لغة الجسد","جسد الممثل","وضعية وحركة وإيماءات بتعبر عن الحالة."],["الارتجال","ارتجال التمثيل","ابتكار رد فعل فوري داخل حدود المشهد."],["تحليل النص","تحليل نص التمثيل","فهم العلاقات والدوافع والتغيرات قبل الأداء."]],"quiz":[["ما تريده الشخصية اسمه إيه؟","الهدف"],["ما يمنع الهدف اسمه إيه؟","العقبة"],["الإقناع مثال على إيه؟","الفعل"],["الانتباه للشريك اسمه إيه؟","الاستماع"],["وضوح النطق جزء من إيه؟","الصوت"],["الوضعية والإيماءات اسمها إيه؟","لغة الجسد"],["رد الفعل الفوري اسمه إيه؟","الارتجال"],["فهم الدوافع قبل الأداء اسمه إيه؟","تحليل النص"],["التمثيل بيجسد إيه؟","شخصية وموقف"],["الصراع بييجي من الهدف وإيه؟","العقبة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTheatredirecting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"theatredirecting","name":"الإخراج المسرحي","trigger":"إخراج مسرحي عرض","emoji":"🎬","intro":"الإخراج المسرحي بيحوّل النص لرؤية عرض متماسكة، وينسق الممثلين والحركة والديكور والإضاءة والإيقاع.","calcExample":"لو ٥ مشاهد وكل مشهد ١٢ دقيقة، فزمن العرض ٥×١٢=٦٠ دقيقة من غير انتقالات.","concepts":[["الرؤية الإخراجية","رؤية المخرج المسرحي","فكرة موحدة بتفسر النص وتوجه كل عناصر العرض."],["الميزانسين","حركة الممثلين على الخشبة","ترتيب أماكن الممثلين وحركتهم داخل المشهد."],["الإيقاع","إيقاع العرض المسرحي","سرعة المشاهد والانتقالات وتصاعد التوتر."],["الكاستنج","اختيار ممثلي المسرحية","اختيار ممثلين مناسبين للشخصيات والرؤية."],["البروفة التقنية","البروفة التقنية للمسرح","تجربة الإضاءة والصوت والديكور مع الأداء."],["الانتقالات","انتقالات المشاهد المسرحية","تغيير الديكور أو الإضاءة بين المشاهد بسلاسة."],["التكوين","تكوين الصورة المسرحية","توزيع الممثلين والعناصر بصريًا على الخشبة."],["ملاحظات المخرج","ملاحظات بعد البروفة","توجيهات محددة لتحسين الأداء والحركة والتوقيت."]],"quiz":[["الفكرة الموحدة للعرض اسمها إيه؟","الرؤية الإخراجية"],["ترتيب حركة الممثلين اسمه إيه؟","الميزانسين"],["سرعة المشاهد اسمها إيه؟","الإيقاع"],["اختيار الممثلين اسمه إيه؟","الكاستنج"],["تجربة الإضاءة والصوت اسمها إيه؟","البروفة التقنية"],["تغيير المشاهد بسلاسة اسمه إيه؟","الانتقالات"],["توزيع العناصر بصريًا اسمه إيه؟","التكوين"],["توجيهات بعد البروفة اسمها إيه؟","ملاحظات المخرج"],["المخرج بيحوّل النص لإيه؟","رؤية عرض"],["تنسيق الديكور والإضاءة مسؤولية مين؟","المخرج"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCinematography = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"cinematography","name":"التصوير السينمائي","trigger":"تصوير سينمائي كاميرا","emoji":"🎥","intro":"التصوير السينمائي بيستخدم الكاميرا والعدسات والإضاءة والحركة لسرد القصة بصريًا وبناء مزاج المشهد.","calcExample":"تصوير ٢٤ إطارًا بالثانية لمدة ١٠ ثوانٍ يساوي ٢٤٠ إطارًا.","concepts":[["حجم اللقطة","أحجام اللقطات السينمائية","لقطة واسعة أو متوسطة أو قريبة بحسب ما يظهر من الشخص والمكان."],["زاوية الكاميرا","زوايا الكاميرا السينمائية","ارتفاع الكاميرا واتجاهها بيغيروا إحساس القوة والضعف."],["العدسة","عدسات التصوير السينمائي","البعد البؤري بيأثر في زاوية الرؤية وضغط المسافات."],["عمق الميدان","عمق ميدان اللقطة","مدى وضوح العناصر قدام وخلف نقطة التركيز."],["الإضاءة","إضاءة المشهد السينمائي","اتجاه النور وشدته ولونه بيبنوا المزاج والعمق."],["حركة الكاميرا","حركات الكاميرا","بان وتتبع ودوللي وحركات تانية بتخدم السرد."],["التكوين","تكوين اللقطة السينمائية","ترتيب العناصر داخل الإطار لتوجيه عين المشاهد."],["الاستمرارية","استمرارية التصوير","ثبات الاتجاه والملابس والإضاءة بين اللقطات."]],"quiz":[["واسعة ومتوسطة وقريبة دي إيه؟","أحجام اللقطة"],["ارتفاع الكاميرا اسمه إيه؟","زاوية الكاميرا"],["البعد البؤري خاص بإيه؟","العدسة"],["وضوح قدام وخلف التركيز اسمه إيه؟","عمق الميدان"],["المزاج البصري بيتبني بإيه؟","الإضاءة"],["التتبع والدوللي من إيه؟","حركة الكاميرا"],["ترتيب العناصر داخل الإطار اسمه إيه؟","التكوين"],["ثبات الملابس بين اللقطات اسمه إيه؟","الاستمرارية"],["التصوير السينمائي بيسرد بإيه؟","الصورة"],["اللقطة القريبة بتركز غالبًا على إيه؟","الوجه"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioStorywriting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"storywriting","name":"كتابة القصص","trigger":"كتابة قصص قصيرة","emoji":"📝","intro":"كتابة القصص بتبني حدثًا وشخصية وصراعًا في مساحة مركزة، وكل مشهد لازم يدفع القصة أو يكشف الشخصية.","calcExample":"قصة ٣٠٠٠ كلمة على ٥ جلسات متساوية تعني ٦٠٠ كلمة في الجلسة.","concepts":[["الفكرة","فكرة القصة القصيرة","موقف أو سؤال مركزي بتدور حوله الأحداث."],["الشخصية","شخصية القصة","شخص له رغبة وصفات وطريقة كلام مميزة."],["الصراع","صراع القصة","تعارض بين رغبة الشخصية وعقبة أو شخص آخر."],["البداية الجاذبة","بداية القصة الجاذبة","افتتاح بيقدم موقفًا أو سؤالًا يشد القارئ."],["المشهد","مشهد القصة","وحدة مكان وزمان بيحصل فيها فعل وحوار."],["الحوار","حوار القصة","كلام بيكشف الشخصية ويدفع الحدث من غير شرح زائد."],["الذروة","ذروة القصة","أعلى نقطة توتر ومواجهة قبل الحل."],["النهاية","نهاية القصة القصيرة","خاتمة بتحسم الصراع أو تترك أثرًا مقصودًا."]],"quiz":[["الموقف المركزي اسمه إيه؟","الفكرة"],["رغبة وصفات البطل خاصة بإيه؟","الشخصية"],["تعارض الرغبة والعقبة اسمه إيه؟","الصراع"],["الافتتاح المشوق اسمه إيه؟","البداية الجاذبة"],["وحدة المكان والزمان اسمها إيه؟","المشهد"],["كلام الشخصيات اسمه إيه؟","الحوار"],["أعلى توتر اسمه إيه؟","الذروة"],["حسم الصراع بيكون فين؟","النهاية"],["كل مشهد لازم يدفع إيه؟","القصة"],["الحوار الجيد بيكشف إيه؟","الشخصية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioNovelwriting = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"novelwriting","name":"كتابة الرواية","trigger":"كتابة رواية طويلة","emoji":"📖","intro":"كتابة الرواية مشروع طويل بيحتاج عالمًا وشخصيات تتغير وخطوطًا متشابكة وخطة مرنة للفصول والنهاية.","calcExample":"رواية ٨٠٠٠٠ كلمة بكتابة ٥٠٠ كلمة يوميًا تحتاج ٨٠٠٠٠÷٥٠٠=١٦٠ يوم كتابة.","concepts":[["المخطط","مخطط الرواية","خريطة للأحداث والفصول ونقاط التحول قبل الكتابة أو أثناءها."],["قوس الشخصية","قوس شخصية الرواية","تغير البطل الداخلي من البداية للنهاية."],["الحبكة الرئيسية","حبكة الرواية الرئيسية","الصراع الأساسي اللي بيربط الأحداث الكبيرة."],["الحبكة الفرعية","حبكة الرواية الفرعية","خط جانبي بيدعم الشخصيات أو الموضوع."],["العالم الروائي","عالم الرواية","مكان وزمان وقواعد اجتماعية أو خيالية بتحكم الأحداث."],["نقطة التحول","نقاط تحول الرواية","أحداث بتغير اتجاه القصة وترفع الرهان."],["وجهة النظر","وجهة نظر الرواية","من يحكي الأحداث وبأي ضمير وحدود معرفة."],["المراجعة","مراجعة مسودة الرواية","إعادة بناء المشاهد واللغة بعد إنهاء المسودة الأولى."]],"quiz":[["خريطة الفصول اسمها إيه؟","المخطط"],["تغير البطل الداخلي اسمه إيه؟","قوس الشخصية"],["الصراع الأساسي اسمه إيه؟","الحبكة الرئيسية"],["الخط الجانبي اسمه إيه؟","الحبكة الفرعية"],["قواعد مكان الرواية اسمها إيه؟","العالم الروائي"],["حدث بيغير اتجاه القصة اسمه إيه؟","نقطة التحول"],["من يحكي الأحداث اسمه إيه؟","وجهة النظر"],["تحسين المسودة اسمه إيه؟","المراجعة"],["الرواية أطول من إيه؟","القصة القصيرة"],["نقاط التحول بترفع إيه؟","الرهان"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioColloquialpoetry = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"colloquialpoetry","name":"الشعر العامي","trigger":"شعر عامي مصري","emoji":"🗣️","intro":"الشعر العامي بيكتب بلغة الناس اليومية وإيقاعها، وبيعتمد على صورة قريبة ومفردات حية من غير تكلف.","calcExample":"قصيدة ٢٤ بيتًا على ٣ مقاطع متساوية يبقى كل مقطع ٨ أبيات.","concepts":[["اللهجة","لهجة الشعر العامي","مفردات ونطق منطقة معينة بيدوا النص هويته."],["الإيقاع","إيقاع الشعر العامي","موسيقى الكلام من الوزن أو التكرار وتوزيع المقاطع."],["القافية","قافية الشعر العامي","تكرار صوتي في نهايات الأبيات أو المقاطع."],["الصورة الشعبية","صورة الشعر العامي","تشبيه من الحياة اليومية بيوصل الإحساس بسرعة."],["اللازمة","لازمة القصيدة العامية","سطر أو مقطع بيتكرر ويربط أجزاء القصيدة."],["الموال","الموال الشعبي","شكل غنائي عامي بيعتمد على الارتجال والزخرفة الصوتية."],["الإلقاء","إلقاء الشعر العامي","نطق ووقفات ونبرة بتبرز الإيقاع والمعنى."],["الصدق اللغوي","صدق لغة الشعر العامي","استخدام كلمات طبيعية لبيئة الشاعر من غير افتعال."]],"quiz":[["مفردات المنطقة اسمها إيه؟","اللهجة"],["موسيقى الكلام اسمها إيه؟","الإيقاع"],["تكرار نهايات الأبيات اسمه إيه؟","القافية"],["تشبيه من الحياة اليومية اسمه إيه؟","الصورة الشعبية"],["السطر المتكرر اسمه إيه؟","اللازمة"],["الشكل الغنائي المرتجل اسمه إيه؟","الموال"],["النطق والوقفات اسمها إيه؟","الإلقاء"],["الكلمات الطبيعية اسمها إيه؟","الصدق اللغوي"],["الشعر العامي لغته إيه؟","يومية"],["اللازمة بتربط إيه؟","أجزاء القصيدة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioRababa = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"rababa","name":"الربابة","trigger":"ربابة آلة وترية","emoji":"🎻","intro":"الربابة آلة وترية شعبية بقوس، وبتستخدم في السير والحكايات الشعبية وصوتها قريب من صوت الإنسان.","calcExample":"لو عزفت لحنًا من ١٦ نبضة وكررته ٣ مرات، فالمجموع ٤٨ نبضة.","concepts":[["الوتر الواحد","وتر الربابة","ربابات كثيرة لها وتر واحد أو وتران بحسب النوع والمنطقة."],["القوس","قوس الربابة","قوس بشعر بيمر على الوتر لإنتاج صوت ممتد."],["جسم الربابة","جسم الربابة المجوف","جسم خشبي أو معدني بيضخم اهتزاز الوتر."],["الجلد","جلد وجه الربابة","سطح جلدي على الجسم بيساعد في رنين الصوت."],["الانزلاق","انزلاق أصابع الربابة","تحريك الإصبع على الوتر بسلاسة بين النغمات."],["السيرة الشعبية","الربابة والسير الشعبية","مصاحبة الحكايات والسير الغنائية في المجالس."],["الزخرفة","زخرفة لحن الربابة","اهتزازات ونغمات قصيرة حوالين اللحن."],["الضبط","ضبط وتر الربابة","شد الوتر أو إرخاؤه ليناسب صوت المغني."]],"quiz":[["الربابة بتتعزف بإيه؟","القوس"],["ربابات كثيرة لها كام وتر؟","واحد أو اثنان"],["تضخيم الصوت بيكون فين؟","الجسم المجوف"],["وجه الربابة ممكن يكون إيه؟","جلد"],["التحرك بسلاسة بين النغمات اسمه إيه؟","الانزلاق"],["الربابة بتصاحب إيه؟","السير الشعبية"],["النغمات القصيرة حوالين اللحن اسمها إيه؟","الزخرفة"],["ضبط الوتر بيناسب صوت مين؟","المغني"],["صوت الربابة قريب من صوت إيه؟","الإنسان"],["الربابة آلة وترية ولا نفخ؟","وترية"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioBuzuq = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"buzuq","name":"البزق","trigger":"بزق آلة وترية","emoji":"🎸","intro":"البزق آلة وترية برقبة طويلة وريشة، منتشرة في الشام وبتتميز بصوت لامع وزخارف سريعة.","calcExample":"لو البزق فيه ٣ مجموعات أوتار وكل مجموعة وتران، فالمجموع ٦ أوتار.","concepts":[["الرقبة الطويلة","رقبة البزق الطويلة","رقبة طويلة بتسمح بمدى نغمي واسع."],["الريشة","ريشة عزف البزق","ريشة رفيعة بتضرب الأوتار صعودًا وهبوطًا."],["مجموعات الأوتار","أوتار البزق","أوتار مرتبة في مجموعات مزدوجة غالبًا."],["التريمولو","تريمولو البزق","ضربات سريعة متتابعة لمد النغمة."],["الزخرفة","زخارف البزق","نغمات سريعة حوالين اللحن الأساسي."],["الطاسة","جسم البزق","جسم صغير مجوف بيضخم الصوت."],["الدساتين","دساتين رقبة البزق","علامات أو أربطة بتحدد أماكن النغمات."],["المقام","مقامات البزق","العزف على مقامات شرقية بدرجات دقيقة."]],"quiz":[["رقبة البزق شكلها إيه؟","طويلة"],["العزف بيكون بإيه؟","الريشة"],["الأوتار مرتبة في إيه؟","مجموعات مزدوجة"],["الضربات السريعة لمد النغمة اسمها إيه؟","التريمولو"],["النغمات حوالين اللحن اسمها إيه؟","الزخرفة"],["أماكن النغمات بتتحدد بإيه؟","الدساتين"],["البزق منتشر فين؟","الشام"],["صوت البزق غالبًا إيه؟","لامع"],["البزق آلة وترية ولا نفخ؟","وترية"],["جسم البزق بيضخم إيه؟","الصوت"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioArghul = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"arghul","name":"الأرغول","trigger":"أرغول آلة نفخ","emoji":"🎶","intro":"الأرغول آلة نفخ مصرية بأنبوبين: واحد للحن وواحد لصوت ثابت مصاحب، وبيعتمد على قصبات مفردة وتنفس متواصل.","calcExample":"لو صوت مصاحب استمر ٣٠ ثانية ولحن فوقه ٢٥ ثانية، فالفرق ٥ ثوانٍ.","concepts":[["الأنبوبان","أنبوبا الأرغول","أنبوب للحن وآخر أطول غالبًا للصوت المصاحب."],["القصبة المفردة","قصبة الأرغول","قصبة واحدة في كل أنبوب بتهتز مع الهواء."],["الدرون","صوت الأرغول المصاحب","نغمة ثابتة مستمرة تحت اللحن."],["ثقوب اللحن","ثقوب أنبوب اللحن","ثقوب بالأصابع بتغير نغمات اللحن."],["التنفس الدائري","تنفس عازف الأرغول","تقنية لاستمرار الصوت أثناء أخذ النفس."],["الطول","طول أنبوب الأرغول","طول الأنبوب بيأثر في انخفاض النغمة."],["الموسيقى الريفية","الأرغول في الريف المصري","آلة شعبية مرتبطة بالأفراح والموسيقى الريفية."],["الزخرفة","زخرفة لحن الأرغول","اهتزازات ونغمات سريعة بطابع شعبي."]],"quiz":[["الأرغول فيه كام أنبوب؟","2"],["أنبوب اللحن وظيفته إيه؟","عزف اللحن"],["النغمة الثابتة اسمها إيه؟","الدرون"],["كل أنبوب فيه قصبة إيه؟","مفردة"],["استمرار الصوت مع التنفس اسمه إيه؟","التنفس الدائري"],["الأنبوب الأطول نغمته إيه؟","أخفض"],["الأرغول آلة مصرية إيه؟","شعبية"],["نغمات اللحن بتتغير بإيه؟","الثقوب"],["الأرغول آلة نفخ ولا وترية؟","نفخ"],["الزخرفة طابعها إيه؟","شعبي"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioTrombone = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"trombone","name":"الترومبون","trigger":"ترومبون آلة نحاسية","emoji":"🎺","intro":"الترومبون آلة نحاسية بزلاقة متحركة بتغير طول الأنبوب والنغمة، وصوته قوي ومناسب للفرق والجاز.","calcExample":"سبعة مواضع للزلاقة و٤ نغمات في كل موضع تعطي ٧×٤=٢٨ اختيارًا تقريبيًا قبل التكرارات.","concepts":[["الزلاقة","زلاقة الترومبون","أنبوب متحرك بيطول ويقصر لتغيير النغمة."],["المواضع السبعة","مواضع زلاقة الترومبون","سبعة مواضع أساسية لدرجات السلم الكروماتي."],["المبسم","مبسم الترومبون","جزء معدني تهتز الشفاه داخله."],["الجرس","جرس الترومبون","فتحة واسعة توجه الصوت للأمام."],["الجليساندو","جليساندو الترومبون","انزلاق صوتي مستمر بتحريك الزلاقة أثناء العزف."],["الكتم","كتم الترومبون","قطعة في الجرس بتغير لون الصوت."],["التنفس","تنفس عازف الترومبون","هواء عميق وثابت لدعم نغمات طويلة."],["مفتاح الإبهام","ترومبون بمفتاح إضافي","مفتاح بيضيف أنبوبًا وبيسهل بعض النغمات المنخفضة."]],"quiz":[["تغيير النغمة بيكون بإيه؟","الزلاقة"],["مواضع الزلاقة الأساسية كام؟","7"],["الشفاه بتهتز داخل إيه؟","المبسم"],["الفتحة الواسعة اسمها إيه؟","الجرس"],["الانزلاق الصوتي اسمه إيه؟","الجليساندو"],["تغيير لون الصوت بيكون بإيه؟","الكتم"],["النغمات الطويلة محتاجة إيه؟","تنفس عميق"],["المفتاح الإضافي بيسهل النغمات إيه؟","المنخفضة"],["الترومبون آلة نحاسية ولا وترية؟","نحاسية"],["الزلاقة بتغير طول إيه؟","الأنبوب"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioBassoon = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"bassoon","name":"الباسون","trigger":"باسون آلة نفخ خشبية","emoji":"🎼","intro":"الباسون آلة نفخ خشبية منخفضة بقصبة مزدوجة وأنبوب طويل مطوي، وصوته غني في الأوركسترا وفرق النفخ.","calcExample":"لو تمرنت ٥ سلالم وكل سلم ٨ نغمات صعودًا، فالمجموع ٤٠ نغمة.","concepts":[["القصبة المزدوجة","قصبة الباسون المزدوجة","قصبتان بتهتزوا مع الهواء لإنتاج الصوت."],["الأنبوب المطوي","أنبوب الباسون الطويل","أنبوب طويل مطوي بيخلي الآلة عملية رغم انخفاض صوتها."],["الوصلة المعدنية","وصلة قصبة الباسون","أنبوب معدني منحني بيركب عليه المبسم القصبي."],["المفاتيح","مفاتيح الباسون","مفاتيح كثيرة بتساعد الأصابع على الوصول للثقوب."],["مفتاح الباص","نوتة الباسون","بيقرأ غالبًا مفتاح الباص وأحيانًا التينور."],["الطبقة المنخفضة","صوت الباسون المنخفض","صوت عميق بيدعم الهارموني في الفرقة."],["الإبهامان","إبهاما عازف الباسون","الإبهامان بيشتغلوا على مفاتيح كثيرة في الخلف."],["حزام الرقبة","حمل الباسون","حزام أو مقعد بيساعد على حمل وزن الآلة."]],"quiz":[["الباسون بيشتغل بقصبة إيه؟","مزدوجة"],["أنبوبه الطويل شكله إيه؟","مطوي"],["القصبة بتركب على إيه؟","وصلة معدنية"],["الوصول للثقوب بيساعد فيه إيه؟","المفاتيح"],["مفتاح النوتة الغالب إيه؟","الباص"],["صوت الباسون غالبًا إيه؟","منخفض"],["مفاتيح الخلف بيشتغل عليها إيه؟","الإبهامان"],["حمل الآلة بيساعد فيه إيه؟","حزام الرقبة"],["الباسون آلة نفخ خشبية ولا وترية؟","نفخ خشبية"],["الباسون بيدعم إيه في الفرقة؟","الهارموني"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLeatherwork = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"leatherwork","name":"صناعة الجلود","trigger":"صناعة جلود يدوية","emoji":"👜","intro":"صناعة الجلود اليدوية بتشكل الجلد الطبيعي أو الصناعي بالقص والخياطة والصبغ لعمل محافظ وحقائب وإكسسوارات.","calcExample":"محفظة تحتاج قطعتين ١٠×٢٠ سم، فمساحة الجلد ٢×٢٠٠=٤٠٠ سم² قبل الهالك.","concepts":[["الجلد المدبوغ نباتيًا","جلد قابل للنقش والصبغ","جلد بيقبل النقش والتشكيل والصبغ اليدوي."],["قص الجلد","قص قطع الجلد","قص بمسطرة وسكين حاد على سطح مناسب."],["تخريم الخياطة","ثقوب خياطة الجلد","عمل ثقوب منتظمة قبل الخياطة اليدوية."],["خياطة السرج","خياطة جلد يدوية","إبرتان وخيط واحد بيعدوا من الثقب نفسه لقوة ومتانة."],["صبغ الجلد","صبغ الجلود اليدوية","تلوين الجلد بصبغة مناسبة ثم تثبيت وحماية."],["حواف الجلد","تشطيب حواف الجلد","صنفرة وتلميع الحواف لمظهر ناعم ومتين."],["النقش","نقش الجلد اليدوي","ضغط أدوات على جلد رطب لعمل زخارف."],["البطانة","بطانة منتجات الجلد","طبقة داخلية بتحمي المنتج وتحسن شكله."]],"quiz":[["الجلد القابل للنقش اسمه إيه؟","المدبوغ نباتيًا"],["قص الجلد محتاج مسطرة وإيه؟","سكين حاد"],["الثقوب المنتظمة قبل إيه؟","الخياطة"],["خياطة الإبرتين اسمها إيه؟","خياطة السرج"],["تلوين الجلد اسمه إيه؟","الصبغ"],["تلميع الحواف اسمه إيه؟","تشطيب الحواف"],["النقش بيكون على جلد إيه؟","رطب"],["الطبقة الداخلية اسمها إيه؟","البطانة"],["منتجات الجلد ممكن تكون محافظ وإيه؟","حقائب"],["خياطة السرج بتدي إيه؟","متانة"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCollage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"collage","name":"فن الكولاج","trigger":"كولاج قص ولصق","emoji":"🖼️","intro":"الكولاج فن تركيب قصاصات ورق وصور وخامات مختلفة على سطح واحد لعمل صورة أو فكرة بصرية.","calcExample":"لوحة فيها ٣ طبقات وكل طبقة ٨ قصاصات، فالمجموع ٢٤ قصاصة.","concepts":[["القصاصات","قصاصات الكولاج","أجزاء صور أو ورق ملون بتتركب في عمل واحد."],["التكوين","تكوين الكولاج","ترتيب العناصر لتوازن بصري وحركة للعين."],["الطبقات","طبقات الكولاج","تراكب القصاصات بيعمل عمقًا وملمسًا."],["اللاصق","لاصق الكولاج","غراء مناسب للورق من غير تجعيد زائد."],["الخامات المختلطة","خامات الكولاج المختلفة","قماش وورق وصور وخيوط في عمل واحد."],["التباين","تباين الكولاج","اختلاف اللون والحجم والملمس بيبرز العناصر."],["النقطة المحورية","محور عمل الكولاج","عنصر رئيسي بيجذب عين المشاهد أولًا."],["حقوق الصور","صور الكولاج وحقوقها","استخدام صور الغير للنشر محتاج إذن أو مصدر مسموح."]],"quiz":[["أجزاء الصور والورق اسمها إيه؟","القصاصات"],["ترتيب العناصر اسمه إيه؟","التكوين"],["تراكب القصاصات بيعمل إيه؟","عمقًا"],["تثبيت الورق بيكون بإيه؟","اللاصق"],["اختلاف اللون والملمس اسمه إيه؟","التباين"],["العنصر الجاذب للعين اسمه إيه؟","النقطة المحورية"],["صور الغير للنشر محتاجة إيه؟","إذن"],["الكولاج ممكن يجمع ورق وإيه؟","قماش"],["التكوين الجيد بيوجه إيه؟","عين المشاهد"],["الكولاج فن قص وإيه؟","لصق"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPuppetry = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"puppetry","name":"فن العرائس","trigger":"عرائس مسرح تحريك","emoji":"🧸","intro":"فن العرائس بيحرك دمى بخيوط أو يد أو عصي لتقديم حكاية، وبيجمع التمثيل الصوتي والحركة والديكور المصغر.","calcExample":"عرض ٢٠ دقيقة فيه ٥ مشاهد متساوية يبقى كل مشهد ٤ دقائق.","concepts":[["عرائس الخيوط","عرائس الماريونيت","دمى بتتحرك بخيوط من أعلى."],["عرائس اليد","عرائس اليد القفازية","دمية بتلبس في اليد وبتتحرك بالأصابع."],["عرائس العصي","عرائس العصي","دمى بتتحرك بعصي من أسفل أو الجوانب."],["مسرح العرائس","مسرح عرائس مصغر","إطار أو صندوق بيخفي المحرك ويبرز الدمى."],["الصوت","أصوات شخصيات العرائس","تغيير النبرة والسرعة بيميز كل شخصية."],["الحركة","حركة العروسة","إيماءات بسيطة وواضحة بتفهم من بعيد."],["الديكور المصغر","ديكور مسرح العرائس","خلفيات صغيرة بتحدد مكان الحكاية."],["التزامن","تزامن الصوت والحركة","تحريك فم العروسة أو رأسها مع الكلام."]],"quiz":[["الدمى بالخيوط اسمها إيه؟","الماريونيت"],["دمية اليد اسمها إيه؟","القفازية"],["التحريك من أسفل بيكون بإيه؟","العصي"],["إخفاء المحرك بيكون ورا إيه؟","مسرح العرائس"],["تمييز الشخصيات بيكون بإيه؟","الصوت"],["الإيماءات لازم تكون إيه؟","بسيطة وواضحة"],["تحديد مكان الحكاية بإيه؟","الديكور المصغر"],["تحريك الفم مع الكلام اسمه إيه؟","التزامن"],["فن العرائس بيقدم إيه؟","حكاية"],["الخيوط بتحرك الدمية منين؟","أعلى"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSkinawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"skinawareness","name":"الجلد توعية","trigger":"صحة الجلد","emoji":"🧴","intro":"أنا مساعد الجلد توعية 🧴 أقدّم توعية عامة عن وظيفة الجلد كحاجز وحمايته من الشمس والتهيّج، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتتعرض للشمس ٢٠ دقيقة يوميًا في مشاويرك، فده ١٤٠ دقيقة أسبوعيًا؛ تسجيل الوقت ده بيساعدك تلاحظ تعرّضك وتناقش حماية جلدك مع مختص عند الحاجة.","concepts":[["حاجز الجلد","حاجز الجلد","الجلد حاجز بيحمي الجسم من الجفاف وكتير من المؤثرات الخارجية، والحفاظ على ترطيبه ولطفه في التعامل بيدعم الحاجز ده."],["الشمس","الشمس","التعرّض المفرط للشمس ممكن يضر الجلد مع الوقت؛ الظل والملابس الواقية وتقليل وقت الذروة عادات وقاية عامة مهمة."],["التهيّج","التهيّج","العطور القوية والمنظفات القاسية والفرك العنيف ممكن يهيّجوا الجلد عند بعض الناس، وملاحظة المحفّزات بتساعد في تجنّبها."],["تغيّر الشامات","تغيّر الشامات","أي بقعة أو شامة بتتغيّر في الحجم أو اللون أو الشكل أو بتنزف تستحق تقييم طبيب جلدية، ومش صح تشخيصها من صورة أو وصف."],["الحكة المستمرة","الحكة المستمرة","الحكة الشديدة أو المستمرة أو المصحوبة بطفح منتشر أو تورّم علامة تستدعي مراجعة مختص بدل تجربة وصفات عشوائية."],["النظافة اللطيفة","النظافة اللطيفة","غسل الجلد بماء فاتر ومنظف لطيف وتجفيفه برفق ألطف من الماء الساخن جدًا والفرك الشديد المتكرر."],["الترطيب","الترطيب","الترطيب المنتظم بعد الغسل ممكن يدعم راحة الجلد الجاف، لكن الالتهاب أو التشقق المؤلم أو النازف يحتاج تقييمًا طبيًا."],["علامات الخطر","علامات الخطر","احمرار سريع الانتشار مع ألم أو حرارة أو صديد أو تورّم في الوجه والشفتين علامات تستدعي رعاية طبية عاجلة."]],"quiz":[["إيه الفكرة الأساسية عن حاجز الجلد؟","الجلد حاجز واقٍ يحتاج تعاملًا لطيفًا"],["ليه الشمس مهم في التوعية الصحية؟","تقليل التعرض المفرط للشمس يحمي الجلد"],["إيه اللي لازم نفتكره بخصوص التهيّج؟","المحفّزات القاسية قد تهيّج الجلد"],["ازاي نفهم تغيّر الشامات بشكل صحيح؟","تغيّر الشامة يستدعي تقييم طبيب جلدية"],["إيه الفكرة الأساسية عن الحكة المستمرة؟","الحكة المستمرة تستدعي مختصًا"],["ليه النظافة اللطيفة مهم في التوعية الصحية؟","الغسل اللطيف أرفق بالجلد"],["إيه اللي لازم نفتكره بخصوص الترطيب؟","الترطيب يدعم الجلد الجاف"],["ازاي نفهم علامات الخطر بشكل صحيح؟","الانتشار السريع والألم والحرارة علامات خطر"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioNailsawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"nailsawareness","name":"الأظافر توعية","trigger":"صحة الأظافر","emoji":"💅","intro":"أنا مساعد الأظافر توعية 💅 أقدّم توعية عامة عن شكل الأظافر والعناية اللطيفة بها وملاحظة تغيّراتها، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو قصّيت أظافرك كل ١٠ أيام تقريبًا، فده حوالي ٣ مرات في الشهر؛ انتظام العناية اللطيفة أسهل من تركها تطول وتتكسر.","concepts":[["وظيفة الظفر","وظيفة الظفر","الأظافر بتحمي أطراف الأصابع وبتساعد في الإمساك الدقيق، والعناية اللطيفة بتحافظ عليها من الكسر والتشقق."],["القص الآمن","القص الآمن","قص الأظافر بشكل مستقيم تقريبًا وتجنّب قص الجوانب بعمق بيقلل فرصة الألم والالتهاب حول الظفر عند كثير من الناس."],["الجلد حول الظفر","الجلد حول الظفر","قطع الجلد حول الظفر بعنف أو قضم الأظافر ممكن يفتح بابًا للالتهاب، والأفضل ترك الحاجز الطبيعي سليمًا."],["تغيّر اللون","تغيّر اللون","تغيّر لون الظفر أو سمكه أو شكله بشكل مستمر مش تشخيص لوحده، لكنه سبب لمراجعة مختص خصوصًا لو مصحوب بألم."],["الكسر المتكرر","الكسر المتكرر","تكسر الأظافر المتكرر ممكن يرتبط بالجفاف أو كثرة الماء والمنظفات أو عادات يومية، وملاحظة النمط بتساعد المختص."],["أدوات نظيفة","أدوات نظيفة","استخدام أدوات أظافر شخصية ونظيفة وعدم مشاركتها عادة وقاية بسيطة ضد انتقال العدوى."],["ألم وتورّم","ألم وتورّم","ألم نابض أو تورّم أو احمرار حول الظفر مع صديد أو حرارة علامات تستدعي تقييمًا طبيًا وعدم عصر المكان."],["مرضى السكري","مرضى السكري","من لديهم سكري أو ضعف في الدورة الدموية يحتاجون حذرًا خاصًا مع أظافر القدم ومراجعة مختص عند أي جرح أو تغيّر."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة الظفر؟","الأظافر تحمي أطراف الأصابع"],["ليه القص الآمن مهم في التوعية الصحية؟","القص المستقيم اللطيف أكثر أمانًا"],["إيه اللي لازم نفتكره بخصوص الجلد حول الظفر؟","سلامة الجلد حول الظفر تحمي من الالتهاب"],["ازاي نفهم تغيّر اللون بشكل صحيح؟","تغيّر الظفر المستمر يستدعي مختصًا"],["إيه الفكرة الأساسية عن الكسر المتكرر؟","ملاحظة نمط الكسر تساعد المختص"],["ليه أدوات نظيفة مهم في التوعية الصحية؟","الأدوات الشخصية النظيفة وقاية"],["إيه اللي لازم نفتكره بخصوص ألم وتورّم؟","التورّم والصديد حول الظفر يستدعيان طبيبًا"],["ازاي نفهم مرضى السكري بشكل صحيح؟","الحذر الخاص مهم مع السكري وضعف الدورة"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioEarawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"earawareness","name":"الأذن توعية","trigger":"صحة الأذن","emoji":"👂","intro":"أنا مساعد الأذن توعية 👂 أقدّم توعية عامة عن السمع وتوازن الأذن والتعامل الآمن مع الشمع والضوضاء، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو بتسمع بسماعات ساعتين يوميًا، فده ١٤ ساعة أسبوعيًا؛ تقليل الصوت وأخذ فواصل عادة تحمي سمعك على المدى الطويل.","concepts":[["أجزاء الأذن","أجزاء الأذن","الأذن الخارجية بتجمع الصوت، والوسطى بتنقله، والداخلية بتحوّله لإشارات عصبية وبتساعد أيضًا في التوازن."],["شمع الأذن","شمع الأذن","شمع الأذن مادة طبيعية واقية وغالبًا بيخرج لوحده؛ إدخال أعواد أو أدوات جوه الأذن ممكن يدفعه للداخل أو يجرح القناة."],["الضوضاء","الضوضاء","الأصوات العالية المتكررة ممكن تضر السمع تدريجيًا، وخفض صوت السماعات والابتعاد عن مصادر الضجيج وقاية أساسية."],["طنين الأذن","طنين الأذن","الطنين المستمر أو في أذن واحدة أو المصحوب بدوخة أو ضعف سمع يستحق تقييم طبيب أنف وأذن وحنجرة."],["ألم الأذن","ألم الأذن","ألم الأذن الشديد أو المصحوب بحرارة أو إفرازات أو تورّم خلف الأذن علامة لمراجعة الطبيب وعدم وضع وصفات داخلها."],["الماء والسباحة","الماء والسباحة","تجفيف الأذن من الخارج بعد السباحة عادة بسيطة، والألم أو الحكة المستمرة بعد الماء تستدعي مختصًا."],["ضعف السمع المفاجئ","ضعف السمع المفاجئ","فقدان أو ضعف السمع المفاجئ في أذن واحدة حالة تستدعي رعاية طبية عاجلة في نفس اليوم قدر الإمكان."],["فحص السمع","فحص السمع","فحص السمع عند مختص بيقيس السمع بدقة، وهو الطريق الصحيح بدل التخمين عند ملاحظة صعوبة في فهم الكلام."]],"quiz":[["إيه الفكرة الأساسية عن أجزاء الأذن؟","الأذن للسمع والتوازن معًا"],["ليه شمع الأذن مهم في التوعية الصحية؟","لا تُدخل أدوات داخل الأذن"],["إيه اللي لازم نفتكره بخصوص الضوضاء؟","خفض الصوت يحمي السمع"],["ازاي نفهم طنين الأذن بشكل صحيح؟","الطنين المستمر يستدعي تقييمًا"],["إيه الفكرة الأساسية عن ألم الأذن؟","ألم الأذن مع حرارة أو إفراز يستدعي طبيبًا"],["ليه الماء والسباحة مهم في التوعية الصحية؟","جفّف الأذن من الخارج فقط"],["إيه اللي لازم نفتكره بخصوص ضعف السمع المفاجئ؟","ضعف السمع المفاجئ عاجل"],["ازاي نفهم فحص السمع بشكل صحيح؟","فحص السمع عند مختص هو القياس الدقيق"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioNoseawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"noseawareness","name":"الأنف توعية","trigger":"صحة الأنف","emoji":"👃","intro":"أنا مساعد الأنف توعية 👃 أقدّم توعية عامة عن التنفس والشم وترطيب الهواء وملاحظة أعراض الأنف، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو سجّلت أيام انسداد الأنف ولقيتها ٥ أيام من أسبوع، فالنسبة حوالي ٧١٪ من الأسبوع؛ السجل ده مفيد تعرضه على الطبيب.","concepts":[["وظيفة الأنف","وظيفة الأنف","الأنف بيرطّب الهواء ويدفّيه وينقّيه جزئيًا قبل وصوله للرئة، وده جزء مهم من التنفس المريح."],["حاسة الشم","حاسة الشم","فقدان الشم المفاجئ أو المستمر ممكن يكون له أسباب متعددة ويستحق تقييم مختص، خصوصًا لو من غير زكام واضح."],["انسداد الأنف","انسداد الأنف","الانسداد المستمر أو في جهة واحدة أو المصحوب بألم وجه أو إفراز دموي يستدعي مراجعة طبيب أنف وأذن وحنجرة."],["نزيف الأنف","نزيف الأنف","نزيف الأنف المتكرر أو الغزير أو اللي مش بيقف يستدعي رعاية طبية، ومش صح إرجاع الرأس للخلف أثناء النزيف."],["الهواء الجاف","الهواء الجاف","الهواء الجاف جدًا ممكن يهيّج بطانة الأنف عند بعض الناس، وترطيب جو الغرفة باعتدال قد يكون أريح."],["العبث بالأنف","العبث بالأنف","حكّ الأنف من الداخل بعنف ممكن يجرح البطانة ويسبب نزيفًا أو التهابًا، والتعامل اللطيف أكثر أمانًا."],["الروائح المهيّجة","الروائح المهيّجة","الدخان والعطور النفاذة والغبار ممكن يهيّجوا الأنف، وتقليل التعرض وتهوية المكان عادات وقاية عامة."],["جسم غريب","جسم غريب","دخول جسم غريب في أنف طفل يستدعي رعاية طبية وعدم محاولة إخراجه بأدوات في البيت."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة الأنف؟","الأنف يرطّب ويدفّي وينقّي الهواء"],["ليه حاسة الشم مهم في التوعية الصحية؟","فقدان الشم المستمر يستدعي مختصًا"],["إيه اللي لازم نفتكره بخصوص انسداد الأنف؟","الانسداد المستمر أو الأحادي يستدعي طبيبًا"],["ازاي نفهم نزيف الأنف بشكل صحيح؟","النزيف المتكرر أو الغزير يستدعي رعاية"],["إيه الفكرة الأساسية عن الهواء الجاف؟","الهواء الجاف قد يهيّج الأنف"],["ليه العبث بالأنف مهم في التوعية الصحية؟","التعامل العنيف يجرح بطانة الأنف"],["إيه اللي لازم نفتكره بخصوص الروائح المهيّجة؟","تقليل المهيّجات وتهوية المكان وقاية"],["ازاي نفهم جسم غريب بشكل صحيح؟","الجسم الغريب في أنف طفل يستدعي رعاية"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioThroatawareness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var DATA = {"slug":"throatawareness","name":"الحلق توعية","trigger":"صحة الحلق","emoji":"🗣️","intro":"أنا مساعد الحلق توعية 🗣️ أقدّم توعية عامة عن البلع والصوت وملاحظة ألم الحلق وبحة الصوت، وعادات الوقاية، وعلامات تستدعي مراجعة مختص. أنا مش بديل عن الطبيب، ومش بشخّص ولا بوصف علاج أو جرعات؛ لو عندك أعراض مقلقة أو مستمرة راجع طبيبًا مختصًا.","calcExample":"مثال محسوب: لو صوتك بيبحّ بعد ٣ أيام شغل صوتي من كل أسبوع، فده نمط متكرر يستحق تسجيله ومناقشته مع مختص صوت أو طبيب.","concepts":[["وظيفة الحلق","وظيفة الحلق","الحلق ممر مشترك للهواء والطعام وبيشارك في البلع والصوت، وأي صعوبة مستمرة في البلع تستحق تقييمًا طبيًا."],["بحة الصوت","بحة الصوت","بحة الصوت اللي بتستمر أكثر من أسبوعين تقريبًا أو بتتكرر تستدعي فحص طبيب أنف وأذن وحنجرة."],["إجهاد الصوت","إجهاد الصوت","الصراخ والكلام الطويل بصوت عالٍ بيجهدوا الأحبال الصوتية، والفواصل وشرب الماء بانتظام عادات داعمة للصوت."],["ألم الحلق","ألم الحلق","ألم الحلق الشديد أو المصحوب بصعوبة تنفس أو بلع أو فتح الفم أو حرارة عالية يستدعي رعاية طبية عاجلة."],["اللوزتان","اللوزتان","تكرار التهاب اللوزتين أو تضخمهما مع شخير أو صعوبة بلع موضوع يناقشه الطبيب بالفحص، مش بالوصف وحده."],["الارتجاع والحلق","الارتجاع والحلق","حرقة المعدة المتكررة ممكن ترتبط بتهيّج الحلق عند بعض الناس، وتقييم السبب عند الطبيب أفضل من التخمين."],["الدخان","الدخان","التدخين والدخان بيهيّجوا الحلق والأحبال الصوتية، والإقلاع أو تقليل التعرض خطوة وقاية كبيرة."],["كتلة الرقبة","كتلة الرقبة","ظهور كتلة في الرقبة بتكبر أو تستمر يستدعي تقييم طبيب وعدم الاكتفاء بالملاحظة الطويلة."]],"quiz":[["إيه الفكرة الأساسية عن وظيفة الحلق؟","الحلق للبلع والصوت والتنفس"],["ليه بحة الصوت مهم في التوعية الصحية؟","البحة المستمرة تستدعي فحصًا"],["إيه اللي لازم نفتكره بخصوص إجهاد الصوت؟","الفواصل والماء يدعمان الصوت"],["ازاي نفهم ألم الحلق بشكل صحيح؟","ألم الحلق مع صعوبة تنفس عاجل"],["إيه الفكرة الأساسية عن اللوزتان؟","مشاكل اللوزتين تُقيَّم بالفحص"],["ليه الارتجاع والحلق مهم في التوعية الصحية؟","حرقة المعدة المتكررة تُقيَّم طبيًا"],["إيه اللي لازم نفتكره بخصوص الدخان؟","الدخان يهيّج الحلق والصوت"],["ازاي نفهم كتلة الرقبة بشكل صحيح؟","كتلة الرقبة المستمرة تستدعي طبيبًا"],["إمتى لازم تراجع طبيب أو مختص؟","لو الأعراض شديدة أو مستمرة أو بتتكرر أو مصحوبة بعلامات مقلقة"],["هل المساعد ده بيشخّص أو بيوصف علاج؟","لا، دي توعية عامة فقط والتشخيص والعلاج عند الطبيب المختص"]]};
function digits(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
function norm(s) {
return digits(s).replace(/(٬|,)(?=\d{3}\b)/g, '').replace(/(٫)/g, '.')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function int(x) { return Math.round(x).toLocaleString('ar-EG'); }
function num(x) { var r = Math.round(x * 100) / 100; return r.toLocaleString('ar-EG', { maximumFractionDigits: 2 }); }
var TRIG = norm(DATA.trigger), NAME = norm(DATA.name), EM = DATA.emoji;
function hasPhrase(t, phrase) {
var toks = t.split(' '), pt = phrase.split(' ');
for (var i = 0; i + pt.length <= toks.length; i++) {
var ok = true;
for (var k = 0; k < pt.length; k++) {
var tok = toks[i + k];
if (tok !== pt[k] && tok !== 'ال' + pt[k] && tok !== 'و' + pt[k] && tok !== 'وال' + pt[k]) { ok = false; break; }
}
if (ok) return true;
}
return false;
}
var CONCEPTS = DATA.concepts.slice().sort(function (a, b) { return norm(b[0]).length - norm(a[0]).length; });
var QUIZ = DATA.quiz;
function menu() {
var lines = CONCEPTS.map(function (c) { return '• ' + c[1]; }).join('\n');
return EM + ' أدوات ' + DATA.name + ' (محلية تعليمية):\n' + DATA.intro + '\n' +
'اسألني عن أي مفهوم، زي: «يعني إيه ' + CONCEPTS[0][0] + ' في ' + DATA.trigger + '؟»\nالمفاهيم:\n' + lines + '\n' +
'حسابات: «نسبة 14 من 20 كام في ' + DATA.trigger + '» و«احسب مجموع 6 في 7 في ' + DATA.trigger + '» و«متوسط 10 و20 و30 في ' + DATA.trigger + '»\n' +
(DATA.calcExample ? 'مثال: ' + DATA.calcExample + '\n' : '') +
'• «اختبار ' + DATA.trigger + '» لعشر أسئلة\nمفيش هنا أسعار ولا نتائج حية، الحسابات من أرقامك انت وبافتراضات معلنة.';
}
function detect(raw, session) {
var t = norm(raw);
if (!t) return null;
var qkey = DATA.slug + 'Quiz';
if (session && session[qkey]) {
var quiz = session[qkey];
var curQ = QUIZ[quiz.index];
var isAnswer = curQ && String(curQ[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
if (!isAnswer && /(^|\s)(الغاء|وقف|كفايه|خلاص)(\s|$)/.test(t)) {
session[qkey] = null;
return EM + ' وقفنا الاختبار. نتيجتك لحد دلوقتي ' + int(quiz.score) + ' من ' + int(quiz.index) + '. قول «اختبار ' + DATA.trigger + '» لو عايز تبدأ من جديد.';
}
var cur = QUIZ[quiz.index];
var ok = String(cur[1]).split('/').some(function (a) { return norm(a) && t.indexOf(norm(a)) !== -1; });
var feedback = ok ? '✅ صح!' : '❌ مش بالظبط، الإجابة: ' + cur[1] + '.';
if (ok) quiz.score++;
quiz.index++;
if (quiz.index >= QUIZ.length) {
var fs = quiz.score; session[qkey] = null;
return feedback + '\n🏁 خلص الاختبار! نتيجتك ' + int(fs) + ' من ' + int(QUIZ.length) + '.' +
(fs >= 8 ? ' مستوى نجم 🏆' : fs >= 5 ? ' كويس، كمل 💪' : ' بداية حلوة، اسألني عن أي مفهوم ونشرحه سوا ' + EM);
}
return feedback + '\nالسؤال ' + int(quiz.index + 1) + ' من ' + int(QUIZ.length) + ': ' + QUIZ[quiz.index][0];
}
if (t.indexOf('ادوات ' + TRIG) !== -1 || t.indexOf('مساعد ' + TRIG) !== -1 ||
t.indexOf('ادوات ' + NAME) !== -1 || t.indexOf('مساعد ' + NAME) !== -1) return menu();
if (t.indexOf('اختبار ' + TRIG) !== -1 || t.indexOf('اختبرني في ' + TRIG) !== -1) {
if (session) session[qkey] = { index: 0, score: 0 };
return EM + ' يلا بينا! اختبار ' + DATA.name + ' من ' + int(QUIZ.length) + ' أسئلة، جاوب برقم أو كلمة، وقول «إلغاء» لو عايز توقف.\nالسؤال ١ من ' + int(QUIZ.length) + ': ' + QUIZ[0][0];
}
if (!hasPhrase(t, TRIG) && !hasPhrase(t, NAME)) return null;
if (/(اعمل|اصنع|انشئ|ارسم|صمم).*(صوره|فيديو)/.test(t)) return null;
if (/(سعر|بكام|اشتري|احجز|تذكره|تذاكر)/.test(t) && !/(يعني ايه|اشرح)/.test(t)) return null;
if (/(اخبار).*(النهارده|دلوقتي)/.test(t)) return null;
if (/(النهارده|امبارح|بكره|مباشر|لايف)/.test(t) && /(نتيجه|ماتش|مباراه|طقس)/.test(t)) return null;
if (/(مراهن|راهن|توقع.*نتيجه|مين هيكسب)/.test(t)) return null;
if (/(ابعت|ارسل).*(رساله|واتساب|ايميل)/.test(t)) return null;
var pm = t.match(/(\d+(?:\.\d+)?)\s*(?:من|على|\/)\s*(\d+(?:\.\d+)?)/);
if (pm && /(نسبه|كام في الميه|٪|%)/.test(t)) {
var pa = parseFloat(pm[1]), pb = parseFloat(pm[2]);
if (pb === 0) return EM + ' ما ينفعش نقسم على صفر، اتأكد من الأرقام.';
return EM + ' النسبة = ' + num(pa) + ' ÷ ' + num(pb) + ' = ' + num(pa / pb * 100) + '٪ (حساب من أرقامك انت).';
}
if (/متوسط/.test(t) && !/(يعني ايه|اشرح|ما هو|ما هي)/.test(t)) {
var nums = (t.match(/\d+(?:\.\d+)?/g) || []).map(parseFloat);
if (nums.length >= 2) {
var sum = nums.reduce(function (s, x) { return s + x; }, 0);
return EM + ' المتوسط = (' + nums.map(num).join(' + ') + ') ÷ ' + int(nums.length) + ' = ' + num(sum / nums.length) + ' (حساب من أرقامك انت).';
}
if (/(احسب|كام|حساب)/.test(t)) return EM + ' قولي الأرقام، زي: «متوسط 10 و20 و30 في ' + DATA.trigger + '».';
}
var mm = t.match(/(\d+(?:\.\d+)?)\s*(?:في|×|x|\*)\s*(\d+(?:\.\d+)?)/);
if (mm && /(مجموع|احسب|حاصل|تكلفه|اجمالي)/.test(t)) {
var ma = parseFloat(mm[1]), mb = parseFloat(mm[2]);
return EM + ' المجموع = ' + num(ma) + ' × ' + num(mb) + ' = ' + num(ma * mb) + ' (حساب من أرقامك انت، مش سعر حي).';
}
var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:و|-)\s*(\d+(?:\.\d+)?)/);
if (dm && /الفرق/.test(t)) {
var da = parseFloat(dm[1]), db = parseFloat(dm[2]);
return EM + ' الفرق بين ' + num(da) + ' و' + num(db) + ' = ' + num(Math.abs(da - db)) + '.';
}
if (!/(يعني ايه|اشرح|ما هو|ما هي|ايه هو|ايه هي|كلمني عن|علمني|عرفني|مفهوم)/.test(t) &&
t.indexOf('في ' + TRIG) === -1 && t.indexOf('في ' + NAME) === -1) return null;
var tc = t.split('في ' + TRIG).join(' ').split('في ' + NAME).join(' ');
for (var j = 0; j < CONCEPTS.length; j++) {
if (tc.indexOf(norm(CONCEPTS[j][0])) !== -1) {
return EM + ' ' + CONCEPTS[j][1] + '\n' + CONCEPTS[j][2];
}
}
if (t.indexOf('يعني ايه ' + TRIG) !== -1 || t.indexOf('يعني ايه ال' + TRIG) !== -1 ||
t.indexOf('اشرح ' + TRIG) !== -1 || t.indexOf('اشرح ال' + TRIG) !== -1 ||
t.indexOf('في ' + TRIG) !== -1 || t.indexOf('كلمني عن ' + TRIG) !== -1) return menu();
return null;
}
return { detect: detect, menu: menu, CONCEPTS: DATA.concepts, QUIZ: QUIZ, DATA: DATA };
});
}