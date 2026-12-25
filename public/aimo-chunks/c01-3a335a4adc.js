{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioApps = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(v) {
if (!Number.isFinite(v)) return String(v);
var r = Math.round(v * 1e6) / 1e6;
return Number.isInteger(r) ? String(r) : String(r);
}
function numIn(t, re, def) { var m = t.match(re); return m ? parseFloat(m[1]) : def; }
function calcEval(expr) {
var src = digits(expr).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
.replace(/,/g, '.').replace(/\s+/g, '');
if (!src || !/^[0-9.+\-*/()^%]+$/.test(src)) return null;
var tokens = src.match(/\d+\.?\d*|\.\d+|[+\-*/()^%]/g);
if (!tokens || tokens.join('') !== src) return null;
var i = 0;
function peek() { return tokens[i]; }
function next() { return tokens[i++]; }
function parseExpr() {
var v = parseTerm();
while (peek() === '+' || peek() === '-') { var op = next(); var r = parseTerm(); v = op === '+' ? v + r : v - r; }
return v;
}
function parseTerm() {
var v = parsePow();
while (peek() === '*' || peek() === '/' || peek() === '%') {
var op = next(); var r = parsePow();
if ((op === '/' || op === '%') && r === 0) throw new Error('div0');
v = op === '*' ? v * r : op === '/' ? v / r : v % r;
}
return v;
}
function parsePow() {
var v = parseAtom();
if (peek() === '^') { next(); v = Math.pow(v, parsePow()); }
return v;
}
function parseAtom() {
var tk = next();
if (tk === '(') { var v = parseExpr(); if (next() !== ')') throw new Error('paren'); return v; }
if (tk === '-') return -parseAtom();
if (tk === '+') return parseAtom();
var n = parseFloat(tk);
if (!Number.isFinite(n)) throw new Error('num');
return n;
}
try {
var v = parseExpr();
return (i === tokens.length && Number.isFinite(v)) ? v : null;
} catch (e) { return null; }
}
var DAY_NAMES = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
function dailyPlan(raw) {
var t = norm(raw);
var wake = numIn(t, /(?:اصحي|اصحى|استيقظ|صحيان)\D{0,12}(\d{1,2})/, 7);
if (wake < 3 || wake > 12) wake = 7;
var focus = '';
var m = String(raw).match(/(?:تركيزي|هدفي|عايز أنجز|عايز انجز|أهم حاجة|اهم حاجه)\s*[:：]?\s*([^.،؟?]+)/);
if (m) focus = m[1].trim();
function hr(h) {
var hh = ((h % 24) + 24) % 24;
var label = hh === 0 ? '12 منتصف الليل' : hh === 12 ? '12 ظهرًا'
: hh < 12 ? hh + ' صباحًا' : (hh - 12) + ' مساءً';
return label;
}
var lines = [
'🗓️ خطتك اليومية (صحيان ' + hr(wake) + ')' + (focus ? ' — تركيز اليوم: ' + focus : ''),
'• ' + hr(wake) + ' – ' + hr(wake + 1) + ': صحيان، مية، فطار، وترتيب سريع لليوم (اكتب أهم 3 مهام).',
'• ' + hr(wake + 1) + ' – ' + hr(wake + 3) + ': جلسة تركيز عميق 1 (أصعب مهمة الأول، موبايل بعيد، راحة 10 دقائق في النص).',
'• ' + hr(wake + 3) + ' – ' + hr(wake + 5) + ': شغل/دراسة أخف + رد على الرسائل المهمة.',
'• ' + hr(wake + 5) + ' – ' + hr(wake + 6) + ': غدا وراحة حقيقية بعيد عن الشاشات.',
'• ' + hr(wake + 6) + ' – ' + hr(wake + 8) + ': جلسة تركيز 2 (إنهاء اللي بدأته، مش بدء جديد).',
'• ' + hr(wake + 8) + ' – ' + hr(wake + 9) + ': رياضة أو مشي 30–45 دقيقة.',
'• ' + hr(wake + 9) + ' – ' + hr(wake + 11) + ': وقت عيلة/أصحاب وهواية بتحبها.',
'• ' + hr(wake + 11) + ' – ' + hr(wake + 12) + ': مراجعة اليوم في سطرين + تجهيز بكرة، وبعدها نوم.',
'قاعدة ذهبية: لو اليوم اتلخبط، كمّل من أقرب نقطة وما تلغيش اليوم كله. تحب أظبطها على مواعيد شغلك أو دراستك؟ قولي مواعيدك.',
];
return lines.join('\n');
}
function weeklyStudyPlan(raw) {
var t = norm(raw);
var hours = numIn(t, /(\d+(?:\.\d+)?)\s*(?:ساعه|ساعات|ساعة)/, 2);
if (hours < 0.5) hours = 0.5; if (hours > 10) hours = 10;
var subjects = [];
var m = String(raw).match(/(?:مواد|المواد|مذاكرة|دراسة)\s*[:：]\s*([^.؟?]+)/);
if (m) subjects = m[1].split(/[،,و]/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 7);
if (!subjects.length) {
var known = ['رياضيات', 'فيزياء', 'كيمياء', 'أحياء', 'عربي', 'إنجليزي', 'تاريخ', 'جغرافيا', 'فقه', 'تفسير', 'حديث', 'توحيد', 'نحو', 'برمجة'];
subjects = known.filter(function (s) { return t.indexOf(norm(s)) !== -1; });
}
if (!subjects.length) subjects = ['المادة الأصعب', 'المادة الثانية', 'مراجعة عامة'];
var lines = ['📚 خطة دراسية أسبوعية — ' + fmt(hours) + ' ساعة يوميًا، بتقنية بومودورو (25 دقيقة تركيز + 5 راحة):'];
for (var d = 0; d < 7; d++) {
if (d === 6) { lines.push('• ' + DAY_NAMES[d] + ': راحة أو مراجعة خفيفة بس (بطاقات وأخطاء الأسبوع).'); continue; }
var a = subjects[d % subjects.length];
var b = subjects[(d + 1) % subjects.length];
var main = Math.max(1, Math.round(hours * 0.65 * 2) / 2);
var rest = Math.max(0.5, hours - main);
lines.push('• ' + DAY_NAMES[d] + ': ' + a + ' (' + fmt(main) + ' ساعة: فهم + تدريبات) ثم ' + b + ' (' + fmt(rest) + ' ساعة: مراجعة وحل أسئلة).');
}
lines.push('آخر كل يوم: 5 دقائق اكتب فيها اللي اتعلمته واللي لسه صعب، وابدأ بيه بكرة. لو قلتلي المواد والامتحان امتى أظبطها أدق.');
return lines.join('\n');
}
var DESTINATIONS = [
{ name: 'القاهرة', keys: ['القاهرة', 'قاهرة', 'cairo'], best: 'من أكتوبر لأبريل (الجو ألطف)', sights: ['الأهرامات والمتحف المصري الكبير', 'المتحف المصري بالتحرير', 'قلعة صلاح الدين والجامع الأزهر', 'خان الخليلي والحسين', 'برج القاهرة وكورنيش النيل', 'حي مصر القديمة والكنيسة المعلقة'], food: 'كشري أبو طارق، فول وطعمية، وحمام محشي', tip: 'ابدأ يومك بدري عشان الزحمة والحر، وخلي معاك كاش صغير.' },
{ name: 'الإسكندرية', keys: ['اسكندرية', 'الإسكندرية', 'alexandria'], best: 'من مايو لسبتمبر للبحر، والشتا للهدوء', sights: ['مكتبة الإسكندرية', 'قلعة قايتباي', 'كورنيش البحر وكوبري ستانلي', 'المنتزه وحدائق قصر المنتزه', 'المسرح الروماني وعمود السواري', 'سوق الشمرلي وبحري'], food: 'سمك وجمبري في بحري، وكبدة إسكندراني، وجيلاطي عزة', tip: 'البحر الصبح بدري أروق، والكورنيش أحلى وقت الغروب.' },
{ name: 'الأقصر وأسوان', keys: ['الأقصر', 'اقصر', 'أسوان', 'اسوان', 'luxor', 'aswan'], best: 'من نوفمبر لفبراير', sights: ['معبد الكرنك والأقصر', 'وادي الملوك ومقبرة توت عنخ آمون', 'معبد حتشبسوت', 'رحلة نيلية بين الأقصر وأسوان', 'معبد فيلة والسد العالي', 'القرية النوبية في أسوان'], food: 'طواجن صعيدي، وسمك نيلي، وشاي نوبي', tip: 'المعابد بدري جدًا قبل الشمس، وقبعة ومية دايمًا معاك.' },
{ name: 'الغردقة وشرم الشيخ', keys: ['الغردقة', 'غردقة', 'شرم', 'hurghada', 'sharm'], best: 'طول السنة، وأفضلها الربيع والخريف', sights: ['سنوركلينج وغوص في الشعاب المرجانية', 'رحلة بحرية لجزيرة الجفتون أو تيران', 'سفاري صحرا وعشا بدوي', 'محمية رأس محمد (شرم)', 'الممشى السياحي والسوق القديم', 'أكوابارك أو رحلة غواصة زجاجية'], food: 'سي فود طازة على البحر', tip: 'احجز الرحلات البحرية من مكان موثوق وقارن الأسعار قبل ما تدفع.' },
{ name: 'دبي', keys: ['دبي', 'dubai'], best: 'من نوفمبر لمارس', sights: ['برج خليفة ونافورة دبي', 'دبي مول والأكواريوم', 'سفاري صحرا', 'دبي القديمة وخور دبي والأسواق', 'نخلة جميرا وأتلانتس', 'حديقة المعجزة وإطار دبي'], food: 'مشاوي وشاورما، وتجربة مطاعم عالمية في دبي مول', tip: 'المترو يوفر كتير، واحجز برج خليفة أونلاين بدري.' },
{ name: 'مكة والمدينة', keys: ['مكة', 'مكه', 'المدينة المنورة', 'مدينة منورة', 'عمرة', 'makkah', 'madinah'], best: 'بعيد عن مواسم الذروة لو عايز هدوء', sights: ['العمرة والطواف والسعي', 'الصلاة في المسجد النبوي وزيارة الروضة (بحجز)', 'جبل النور وغار حراء', 'مسجد قباء وجبل أحد', 'مقبرة البقيع', 'متاحف الحرمين'], food: 'تمر المدينة، والبيك، ومطاعم حوالين الحرم', tip: 'احجز تصريح العمرة والروضة من التطبيقات الرسمية بدري، وخلي حذاء مريح للمشي الكتير.' },
{ name: 'إسطنبول', keys: ['اسطنبول', 'إسطنبول', 'istanbul'], best: 'الربيع والخريف', sights: ['آيا صوفيا والجامع الأزرق', 'قصر توبكابي والبازار الكبير', 'رحلة بحرية في البوسفور', 'برج غلطة وشارع الاستقلال', 'جزر الأميرات', 'حي بلاط الملون'], food: 'كباب تركي، بقلاوة، وسميت وفطار تركي', tip: 'بطاقة إسطنبول للمواصلات توفر وقت وفلوس.' },
{ name: 'باريس', keys: ['باريس', 'paris'], best: 'من أبريل ليونيو ومن سبتمبر لأكتوبر', sights: ['برج إيفل', 'متحف اللوفر', 'كاتدرائية نوتردام وحي مونمارتر', 'قوس النصر والشانزليزيه', 'رحلة نهر السين', 'قصر فرساي'], food: 'كرواسون ومخبوزات فرنسية', tip: 'احجز التذاكر أونلاين قبلها بأسابيع، وخلي بالك من النشالين في الزحمة.' },
{ name: 'لندن', keys: ['لندن', 'london'], best: 'من مايو لسبتمبر', sights: ['بيج بن والبرلمان', 'عين لندن', 'المتحف البريطاني (مجاني)', 'قصر باكنجهام', 'برج لندن وجسر البرج', 'هايد بارك وأسواق كامدن'], food: 'سمك وبطاطس، وشاي بعد الظهر', tip: 'المتاحف الكبيرة مجانية، والمترو أسرع وسيلة تنقل.' },
{ name: 'طوكيو', keys: ['طوكيو', 'tokyo', 'اليابان'], best: 'الربيع (الساكورا) والخريف', sights: ['برج طوكيو وسكاي تري', 'معبد سينسوجي في أساكوسا', 'شيبويا وشينجوكو', 'أكيهابارا للإلكترونيات والأنمي', 'حدائق أوينو', 'رحلة يوم لجبل فوجي'], food: 'رامن وسوشي وأكل الشوارع الياباني', tip: 'بطاقة مواصلات IC وإنترنت محمول هيسهلوا عليك كل حاجة.' },
];
function findDestination(t) {
for (var i = 0; i < DESTINATIONS.length; i++) {
if (has(t, DESTINATIONS[i].keys)) return DESTINATIONS[i];
}
return null;
}
function travelPlan(raw) {
var t = norm(raw);
var dest = findDestination(t);
if (!dest) {
return 'أقدر أعملك خطة سفر لأي مدينة من اللي أعرفها كويس: ' +
DESTINATIONS.map(function (d) { return d.name; }).join('، ') +
'.\nاكتب زي: «خطة سفر للقاهرة 3 أيام ميزانية 5000 جنيه» وأنا أرتب لك الأيام والمصاريف وشنطة السفر.';
}
var days = Math.round(numIn(t, /(\d+)\s*(?:يوم|ايام|أيام|ليلة|ليالي)/, 3));
if (days < 1) days = 1; if (days > 14) days = 14;
var budget = numIn(t, /(?:ميزانيه|ميزانية|بميزانية|معايا|معي)\D{0,10}(\d[\d,]*)/, 0);
var lines = ['✈️ خطة سفر ' + dest.name + ' — ' + days + (days === 1 ? ' يوم' : ' أيام'),
'أفضل وقت: ' + dest.best + '.'];
for (var d = 0; d < days; d++) {
var s1 = dest.sights[(d * 2) % dest.sights.length];
var s2 = dest.sights[(d * 2 + 1) % dest.sights.length];
lines.push('اليوم ' + (d + 1) + ': الصبح ' + s1 + '، وبعد الضهر ' + s2 + '، وبالليل جولة أكل وراحة.');
}
lines.push('أكل لازم تجربه: ' + dest.food + '.');
if (budget > 0) {
lines.push('تقسيم ميزانية ' + fmt(budget) + ' تقريبًا: سكن ' + fmt(budget * 0.4) +
'، أكل ' + fmt(budget * 0.25) + '، مواصلات وتذاكر ' + fmt(budget * 0.25) +
'، واحتياطي للطوارئ ' + fmt(budget * 0.1) + '. دي تقديرات تقريبية، الأسعار بتتغير حسب الموسم والحجز بدري يوفر كتير.');
}
lines.push('شنطة السفر: بطاقة/جواز سفر، شاحن وباور بانك، حذاء مشي مريح، أدوية أساسية، نسخة من الحجوزات على الموبايل، وكاش صغير.');
lines.push('نصيحة: ' + dest.tip);
return lines.join('\n');
}
var RECIPES = [
{ name: 'كشري مصري', keys: ['كشري'], time: '60 دقيقة', serves: 4, ing: [['عدس بجبة', 1, 'كوب'], ['أرز', 1, 'كوب'], ['مكرونة صغيرة', 1, 'كوب'], ['شعيرية', 0.5, 'كوب'], ['حمص مسلوق', 1, 'كوب'], ['بصل', 3, 'حبة كبيرة'], ['طماطم للصلصة', 4, 'حبة'], ['ثوم', 6, 'فص'], ['خل', 3, 'ملعقة كبيرة'], ['كمون وكزبرة ناشفة وشطة', 1, 'ملعقة صغيرة من كل']], steps: ['اسلق العدس نص سلقة، وبعدين كمل تسويته مع الأرز والشعيرية المحمرة في حلة واحدة.', 'اسلق المكرونة لوحدها وصفّيها.', 'حمّر البصل شرايح في زيت غزير لحد ما يبقى دهبي ومقرمش، واحتفظ بزيته.', 'الصلصة: شوّح ثوم في شوية من زيت البصل، ضيف عصير الطماطم والملح والكمون وسيبها تتسبك.', 'الدقة: ثوم مهروس + خل + مية + كمون + ملح، والشطة اختيارية بزيت سخن.', 'قدّم طبقات: أرز وعدس، مكرونة، حمص، صلصة، دقة، وبصل محمر على الوش.'] },
{ name: 'ملوخية بالفراخ', keys: ['ملوخية', 'ملوخيه'], time: '45 دقيقة', serves: 4, ing: [['ملوخية خضرا مفرومة', 500, 'جرام'], ['فرخة مقطعة', 1, 'فرخة'], ['ثوم', 8, 'فص'], ['كزبرة ناشفة', 1, 'ملعقة كبيرة'], ['سمنة أو زبدة', 2, 'ملعقة كبيرة'], ['بصل', 1, 'حبة']], steps: ['اسلق الفراخ مع بصل وحبهان وورق لورا، واحتفظ بالشوربة.', 'صفّي الشوربة وخليها تغلي، وبعدين وطّي النار وضيف الملوخية وقلّب من غير ما تغلي جامد عشان ما تسقطش.', 'الطشة: حمّر الثوم المفروم مع الكزبرة في السمنة لحد ما يدهب، وحطها على الملوخية وغطي بسرعة.', 'قدّمها مع أرز أبيض أو عيش بلدي والفراخ محمرة.'] },
{ name: 'محشي ورق عنب', keys: ['محشي', 'ورق عنب'], time: '90 دقيقة', serves: 6, ing: [['ورق عنب', 500, 'جرام'], ['أرز مصري', 2, 'كوب'], ['طماطم', 4, 'حبة'], ['بصل', 2, 'حبة'], ['بقدونس وكزبرة وشبت', 1, 'حزمة من كل'], ['ليمون', 2, 'حبة'], ['زيت', 0.25, 'كوب']], steps: ['الخلطة: شوّح البصل، ضيف عصير الطماطم يتسبك، وبعدين الأرز المغسول والخضرة والملح والبهارات.', 'اسلق ورق العنب ثواني في مية سخنة بليمون.', 'لف كل ورقة بمعلقة صغيرة خلطة، ورصّها في الحلة على شرايح بطاطس أو بصل.', 'غطي بشوربة أو مية سخنة بليمون وزيت، واطبخ على نار هادية 45 دقيقة.'] },
{ name: 'فول مدمس', keys: ['فول'], time: '30 دقيقة (بعد النقع)', serves: 4, ing: [['فول مدمس مسلوق', 2, 'كوب'], ['طماطم', 1, 'حبة'], ['بصل', 1, 'حبة صغيرة'], ['ليمون', 1, 'حبة'], ['زيت حار أو زيتون', 3, 'ملعقة كبيرة'], ['كمون', 1, 'ملعقة صغيرة']], steps: ['سخّن الفول على نار هادية واهرس جزء منه بالشوكة.', 'ضيف طماطم وبصل متقطعين صغير، ليمون، كمون، ملح، وزيت.', 'قدّمه سخن مع عيش بلدي وطحينة وبيض مسلوق لو تحب.'] },
{ name: 'طعمية (فلافل)', keys: ['طعمية', 'طعميه', 'فلافل'], time: '40 دقيقة (بعد النقع)', serves: 4, ing: [['فول مدشوش منقوع', 2, 'كوب'], ['بقدونس وكزبرة وكرات', 1, 'حزمة'], ['بصل', 1, 'حبة'], ['ثوم', 4, 'فص'], ['كزبرة ناشفة وكمون', 1, 'ملعقة صغيرة'], ['بيكنج صودا', 0.5, 'ملعقة صغيرة']], steps: ['اطحن الفول المنقوع مع الخضرة والبصل والثوم لحد ما تبقى عجينة ناعمة، وسيبها ترتاح ساعة.', 'ضيف البهارات والبيكنج صودا قبل القلي على طول.', 'شكّل أقراص واقليها في زيت سخن لحد ما تحمر وتبقى مقرمشة.'] },
{ name: 'مكرونة بالبشاميل', keys: ['بشاميل', 'مكرونة بالبشاميل'], time: '60 دقيقة', serves: 6, ing: [['مكرونة قلم', 500, 'جرام'], ['لحمة مفرومة', 500, 'جرام'], ['لبن', 1, 'لتر'], ['دقيق', 5, 'ملعقة كبيرة'], ['زبدة', 4, 'ملعقة كبيرة'], ['بصل', 1, 'حبة']], steps: ['اسلق المكرونة نص سلقة.', 'عصّج اللحمة مع بصل وبهارات وصلصة طماطم خفيفة.', 'البشاميل: سيّح الزبدة، حمّر الدقيق، وضيف اللبن بالتدريج مع التقليب لحد ما يتقل، وملح وفلفل وجوزة الطيب.', 'رصّ طبقة مكرونة، لحمة، مكرونة، وغطي بالبشاميل وجبنة مبشورة، وفرن سخن 30 دقيقة لحد ما الوش يحمر.'] },
{ name: 'أرز باللبن', keys: ['رز بلبن', 'ارز بلبن', 'رز باللبن', 'أرز باللبن', 'ارز باللبن'], time: '40 دقيقة', serves: 6, ing: [['أرز مصري', 0.5, 'كوب'], ['لبن', 1, 'لتر'], ['سكر', 0.75, 'كوب'], ['نشا', 2, 'ملعقة كبيرة'], ['فانيليا', 1, 'ملعقة صغيرة'], ['قشطة أو كريمة', 0.5, 'كوب']], steps: ['اسلق الأرز في مية لحد ما يستوي ويشرب ميته.', 'ضيف اللبن والسكر وسيبه على نار هادية مع التقليب.', 'دوّب النشا في لبن بارد وضيفه لحد ما يتقل، وبعدين الفانيليا والقشطة.', 'صبّه في أطباق وسيبه يبرد، وزينه بمكسرات أو قرفة.'] },
{ name: 'كيكة شوكولاتة', keys: ['كيكة شوكولاتة', 'كيك شوكولاتة', 'كيكة'], time: '50 دقيقة', serves: 8, ing: [['دقيق', 2, 'كوب'], ['سكر', 1.5, 'كوب'], ['كاكاو خام', 0.75, 'كوب'], ['بيض', 3, 'حبة'], ['زيت', 0.75, 'كوب'], ['لبن', 1, 'كوب'], ['بيكنج بودر', 2, 'ملعقة صغيرة'], ['فانيليا', 1, 'ملعقة صغيرة']], steps: ['اخلط الجاف لوحده والسائل لوحده، وبعدين اجمعهم من غير مبالغة في الخلط.', 'صبّ في صينية مدهونة وفرن 180 درجة من 30 لـ35 دقيقة، واختبر بخلة.', 'سيبها تبرد قبل التقطيع، وصوص شوكولاتة اختياري: كاكاو وسكر ولبن وزبدة على النار.'] },
{ name: 'شاورما فراخ', keys: ['شاورما'], time: '45 دقيقة (غير التتبيلة)', serves: 4, ing: [['صدور فراخ شرايح', 700, 'جرام'], ['زبادي', 1, 'كوب'], ['ليمون', 1, 'حبة'], ['ثوم', 4, 'فص'], ['بهارات شاورما وبابريكا', 1, 'ملعقة كبيرة'], ['عيش سوري أو تورتيلا', 6, 'رغيف']], steps: ['تبّل الفراخ في الزبادي والليمون والثوم والبهارات ساعتين على الأقل.', 'شوّحها على نار عالية في طاسة واسعة لحد ما تحمر وتستوي.', 'لفّها في العيش مع ثومية ومخلل وبطاطس محمرة، وحمّص الساندويتش.'] },
{ name: 'سلطة بلدي', keys: ['سلطة', 'سلطه'], time: '10 دقائق', serves: 4, ing: [['طماطم', 3, 'حبة'], ['خيار', 2, 'حبة'], ['بصل', 1, 'حبة صغيرة'], ['بقدونس', 0.5, 'حزمة'], ['ليمون', 1, 'حبة'], ['زيت زيتون', 2, 'ملعقة كبيرة'], ['كمون', 0.5, 'ملعقة صغيرة']], steps: ['قطّع الخضار مكعبات صغيرة والبصل رفيع.', 'تبّل بليمون وزيت وملح وكمون، وقلّب وقدمها على طول.'] },
{ name: 'شوربة عدس', keys: ['شوربة عدس', 'عدس'], time: '40 دقيقة', serves: 6, ing: [['عدس أصفر', 2, 'كوب'], ['بصل', 1, 'حبة'], ['جزر', 1, 'حبة'], ['بطاطس', 1, 'حبة صغيرة'], ['ثوم', 3, 'فص'], ['كمون وكركم', 1, 'ملعقة صغيرة']], steps: ['اسلق العدس مع الخضار في مية لحد ما يتهري.', 'اضربه بالهاند بلندر، وتبّل بملح وكمون وكركم.', 'طشة ثوم بسمنة على الوش، ويتقدم مع عيش محمص وليمون.'] },
{ name: 'أومليت بالخضار', keys: ['أومليت', 'اومليت', 'بيض'], time: '10 دقائق', serves: 2, ing: [['بيض', 4, 'حبة'], ['طماطم', 1, 'حبة'], ['فلفل ألوان', 1, 'حبة'], ['جبنة مبشورة', 0.5, 'كوب'], ['زبدة', 1, 'ملعقة كبيرة']], steps: ['اخفق البيض بملح وفلفل.', 'شوّح الخضار في الزبدة دقيقتين، وبعدين صبّ البيض ووطّي النار.', 'رش الجبنة وغطي لحد ما يستوي، وقدمه سخن.'] },
];
RECIPES.push(
{ name: 'مكرونة بالصلصة', keys: ['مكرونة بالصلصة', 'مكرونه بالصلصه', 'مكرونة بصلصة'], time: '25 دقيقة', serves: 4, ing: [['مكرونة', 500, 'جرام'], ['طماطم', 5, 'حبة'], ['ثوم', 4, 'فص'], ['زيت', 3, 'ملعقة كبيرة'], ['ملح وفلفل وكمون', 1, 'ملعقة صغيرة من كل']], steps: ['اسلق المكرونة في مية وملح لحد ما تستوي، واحتفظ بكوب من مية السلق.', 'شوّح الثوم في الزيت، ضيف عصير الطماطم والملح والبهارات وسيب الصلصة تتسبك 10 دقائق.', 'قلّب المكرونة في الصلصة مع شوية من مية السلق عشان تلمع وتتماسك، وقدّمها سخنة.'] },
{ name: 'قهوة تركي', keys: ['قهوة', 'قهوه', 'قهوة تركي'], time: '5 دقائق', serves: 1, ing: [['بن مطحون ناعم', 2, 'ملعقة صغيرة'], ['مية باردة', 1, 'فنجان'], ['سكر حسب الرغبة', 1, 'ملعقة صغيرة']], steps: ['حط المية الباردة والبن والسكر في الكنكة وقلّبهم قبل النار.', 'على نار هادية ومتقلّبش بعد ما تسخن، وأول ما الوش يتكون ويقرب يغلي ارفعها.', 'صبّ الوش الأول في الفنجان وبعدين باقي القهوة بهدوء.'] },
{ name: 'أرز أبيض', keys: ['ارز ابيض', 'أرز أبيض', 'رز ابيض'], time: '25 دقيقة', serves: 4, ing: [['أرز مصري مغسول', 2, 'كوب'], ['مية أو شوربة', 2, 'كوب'], ['سمنة أو زيت', 2, 'ملعقة كبيرة'], ['ملح', 1, 'ملعقة صغيرة']], steps: ['سخّن السمنة وقلّب الأرز دقيقة.', 'ضيف المية السخنة والملح، وسيبه يغلي ثم وطّي النار وغطيه 15 دقيقة.', 'اطفي وسيبه يرتاح 5 دقائق قبل التقليب بالشوكة.'] },
{ name: 'فراخ مشوية', keys: ['فراخ مشوية', 'فراخ مشويه', 'دجاج مشوي', 'فرخة مشوية'], time: '60 دقيقة (غير التتبيلة)', serves: 4, ing: [['فرخة كاملة أو صدور/أوراك', 1, 'فرخة'], ['زبادي', 1, 'كوب'], ['ليمون', 1, 'حبة'], ['ثوم مفروم', 5, 'فص'], ['بابريكا وكمون وكزبرة وملح وفلفل', 1, 'ملعقة صغيرة من كل'], ['زيت', 2, 'ملعقة كبيرة']], steps: ['اخلط الزبادي والليمون والثوم والبهارات والزيت، وتبّل الفراخ ساعتين على الأقل ويفضل ليلة.', 'سخّن الفرن أو الشواية كويس، واشوِ الفراخ مع التقليب لحد ما تستوي من جوه وتحمر من بره، حوالي 35-45 دقيقة حسب الحجم.', 'اتأكد إن العصارة صافية ومفيش دم، وسيبها ترتاح 10 دقائق قبل التقطيع.', 'قدّمها مع أرز أو عيش وسلطة وطحينة.'] },
{ name: 'بيض مقلي', keys: ['بيض مقلي', 'بيض بالسمنة'], time: '5 دقائق', serves: 2, ing: [['بيض', 4, 'حبة'], ['سمنة أو زبدة', 1, 'ملعقة كبيرة'], ['ملح وفلفل', 0.5, 'ملعقة صغيرة']], steps: ['سيّح السمنة في طاسة على نار متوسطة.', 'اكسر البيض وسيبه يستوي حسب ما تحب الصفار، وتبّله بالملح والفلفل.', 'قدّمه سخن مع عيش بلدي.'] }
);
function findRecipe(t) {
for (var i = 0; i < RECIPES.length; i++) {
var hit = RECIPES[i].keys.some(function (k) {
var nk = norm(k);
return (' ' + t + ' ').indexOf(' ' + nk + ' ') !== -1 || (' ' + t).indexOf(' ' + nk) !== -1 && nk.length >= 4 && t.split(' ').some(function (w) { return w === nk; });
});
if (hit) return RECIPES[i];
}
return null;
}
function recipeText(r, servings) {
var factor = servings && servings > 0 ? servings / r.serves : 1;
var lines = ['🍳 وصفة ' + r.name + ' — الوقت: ' + r.time + '، تكفي ' + fmt(r.serves * factor) + ' أفراد' + (factor !== 1 ? ' (المقادير معدّلة)' : ''), 'المقادير:'];
r.ing.forEach(function (g) { lines.push('• ' + g[0] + ': ' + fmt(Math.round(g[1] * factor * 100) / 100) + ' ' + g[2]); });
lines.push('الطريقة:');
r.steps.forEach(function (s, i) { lines.push((i + 1) + '. ' + s); });
lines.push('بالهنا والشفا! لو عايز تعديل لعدد أفراد تاني اكتب: «وصفة ' + r.name + ' لـ8 أفراد».');
return lines.join('\n');
}
function recipesByIngredient(raw) {
var t = norm(raw);
var m = String(raw).match(/(?:عندي|معايا|باستخدام|بمكونات)\s+([^.؟?]+)/);
var words = m ? norm(m[1]).replace(/\s+(اعمل ايه|اكل ايه|اطبخ ايه).*$/, '').split(/\s+و|،|,/).map(function (s) { return s.trim().replace(/^و/, ''); }).filter(Boolean) : [];
if (!words.length) return null;
var scored = RECIPES.map(function (r) {
var ingText = norm(r.ing.map(function (g) { return g[0]; }).join(' '));
var score = words.filter(function (w) { return w.length > 2 && ingText.indexOf(w) !== -1; }).length;
return { r: r, score: score };
}).filter(function (x) { return x.score > 0; }).sort(function (a, b) { return b.score - a.score; });
if (!scored.length) return 'ما لقيتش وصفة جاهزة بالمكونات دي في وصفاتي دلوقتي (' + words.join('، ') + '). وصفاتي الحالية: ' + RECIPES.map(function (r) { return r.name; }).join('، ') + '.';
return 'بالمكونات اللي عندك تقدر تعمل:\n' + scored.slice(0, 4).map(function (x, i) {
return (i + 1) + '. ' + x.r.name + ' (' + x.r.time + ') — اكتب «وصفة ' + x.r.name + '» للتفاصيل.';
}).join('\n');
}
var APPS = {
calculator: { title: '🧮 الآلة الحاسبة', reply: 'فتحت لك الآلة الحاسبة 🧮 احسب براحتك، وتقدر تقفلها وترجع للدردشة في أي وقت.' },
notes: { title: '📝 ملاحظاتي', reply: 'فتحت لك الملاحظات 📝 اكتب براحتك، وكل حاجة بتتحفظ على جهازك تلقائيًا.' },
timer: { title: '⏱️ المؤقت', reply: 'فتحت لك المؤقت ⏱️ اختار الوقت وابدأ، وفيه وضع بومودورو للمذاكرة والتركيز.' },
drawing: { title: '🎨 لوحة الرسم', reply: 'فتحت لك لوحة الرسم 🎨 ارسم بالماوس أو صباعك، ولو عجبك الرسم نزّله صورة.' },
};
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (has(t, ['افتح الاله الحاسبه', 'افتح آلة حاسبة', 'اله حاسبه', 'آلة حاسبة', 'calculator']) &&
has(t, ['افتح', 'اله حاسبه', 'آلة حاسبة', 'calculator']) && t.split(' ').length <= 6) {
return { reply: APPS.calculator.reply, app: 'calculator' };
}
if (has(t, ['افتح الملاحظات', 'ملاحظاتي', 'دفتر ملاحظات', 'افتح النوت', 'notes']) && t.split(' ').length <= 6) {
return { reply: APPS.notes.reply, app: 'notes' };
}
if (has(t, ['افتح المؤقت', 'مؤقت', 'تايمر', 'منبه', 'timer', 'بومودورو']) && t.split(' ').length <= 6 &&
!has(t, ['فكرني', 'ذكرني'])) {
return { reply: APPS.timer.reply, app: 'timer' };
}
if (has(t, ['افتح الرسم', 'لوحه رسم', 'لوحة رسم', 'عايز ارسم', 'اريد ان ارسم', 'ارسم بنفسي', 'drawing']) && t.split(' ').length <= 7) {
return { reply: APPS.drawing.reply, app: 'drawing' };
}
if (has(t, ['صفحاتك', 'تطبيقاتك الصغيره', 'ادواتك الصغيره', 'ايه الصفحات'])) {
return { reply: 'عندي صفحات صغيرة بتتفتح من الدردشة: 🧮 آلة حاسبة، 📝 ملاحظات، ⏱️ مؤقت، 🎨 لوحة رسم.\nاكتب «افتح الآلة الحاسبة» أو «افتح الرسم» وهتتفتح على طول. وكمان أقدر أعمل خطة يومية أو دراسية، وخطة سفر، ووصفات أكل.' };
}
if (has(t, ['خطة يومية', 'خطه يوميه', 'خطة اليوم', 'نظم يومي', 'جدول يومي', 'روتين يومي'])) {
return { reply: dailyPlan(raw) };
}
if (has(t, ['خطة دراسية', 'خطه دراسيه', 'خطة مذاكرة أسبوعية', 'جدول مذاكرة أسبوعي', 'خطة أسبوعية للمذاكرة', 'نظم مذاكرتي'])) {
return { reply: weeklyStudyPlan(raw) };
}
if (has(t, ['خطة سفر', 'خطه سفر', 'رحلة الى', 'رحلة إلى', 'مسافر', 'اسافر', 'أسافر', 'سفر الى', 'سفر إلى', 'فسحة في', 'اجازة في', 'إجازة في']) ||
(findDestination(t) && has(t, ['رحلة', 'رحله', 'سافر', 'رايح', 'اروح', 'أروح', 'زيارة', 'ازور', 'أزور', 'فسحة', 'اجازة', 'إجازة']))) {
return { reply: travelPlan(raw) };
}
if (has(t, ['وصفة', 'وصفه', 'طريقة عمل', 'طريقه عمل', 'ازاي اعمل', 'كيف اعمل', 'طبخة', 'اكل ايه', 'أكل ايه']) || (has(t, ['عندي', 'معايا']) && has(t, ['اعمل ايه', 'اكل ايه', 'اطبخ ايه']))) {
var byIng = recipesByIngredient(raw);
if (byIng && has(t, ['عندي', 'معايا', 'بمكونات'])) return { reply: byIng };
var r = findRecipe(t);
if (r) {
var servings = numIn(t, /(?:ل|تكفي|لعدد)\s*(\d+)\s*(?:افراد|أفراد|اشخاص|أشخاص|فرد)/, 0);
return { reply: recipeText(r, servings) };
}
if (has(t, ['وصفة', 'وصفه', 'طبخة', 'اكل ايه', 'أكل ايه'])) {
return { reply: 'وصفاتي الجاهزة دلوقتي: ' + RECIPES.map(function (x) { return x.name; }).join('، ') +
'.\nاكتب «وصفة كشري» مثلًا، أو قولي المكونات اللي عندك: «عندي بيض وطماطم وجبنة» وأقترح لك أكلة.' };
}
}
return null;
}
var overlay = null, timerState = null;
function el(tag, cls, text) {
var e = document.createElement(tag);
if (cls) e.className = cls;
if (text !== undefined) e.textContent = text;
return e;
}
function ensureStyles() {
if (document.getElementById('aimio-apps-style')) return;
var st = document.createElement('style');
st.id = 'aimio-apps-style';
st.textContent = [
'.aimio-app-overlay{position:fixed;inset:0;z-index:60;background:rgba(2,4,18,.72);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px}',
'.aimio-app-card{width:min(460px,100%);max-height:92dvh;overflow:auto;background:linear-gradient(160deg,#0a1030,#04061a);border:1.5px solid rgba(56,189,248,.55);border-radius:22px;box-shadow:0 0 34px rgba(56,189,248,.35);color:#e0f2fe;padding:16px;font-family:inherit}',
'.aimio-app-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}',
'.aimio-app-head b{font-size:19px}',
'.aimio-app-close{width:38px;height:38px;border-radius:50%;border:1.5px solid rgba(167,139,250,.8);background:rgba(8,15,40,.8);color:#c4b5fd;font-size:16px;cursor:pointer}',
'.aimio-calc-display{direction:ltr;text-align:right;font-size:34px;min-height:56px;padding:10px 14px;border-radius:16px;background:rgba(8,15,40,.85);border:1px solid rgba(56,189,248,.4);overflow-x:auto;white-space:nowrap}',
'.aimio-calc-grid{direction:ltr;display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:12px}',
'.aimio-calc-grid button{height:56px;border-radius:16px;border:1px solid rgba(56,189,248,.35);background:rgba(14,25,60,.85);color:#e0f2fe;font-size:20px;cursor:pointer;font-family:inherit}',
'.aimio-calc-grid button.op{color:#7dd3fc;border-color:rgba(56,189,248,.7)}',
'.aimio-calc-grid button.eq{background:linear-gradient(135deg,#0ea5e9,#7c3aed);color:#fff;font-weight:700}',
'.aimio-notes{width:100%;min-height:240px;box-sizing:border-box;border-radius:16px;border:1px solid rgba(56,189,248,.4);background:rgba(8,15,40,.85);color:#e0f2fe;padding:12px;font-family:inherit;font-size:16px;line-height:1.8;resize:vertical}',
'.aimio-app-row{display:flex;gap:9px;flex-wrap:wrap;margin-top:12px;align-items:center}',
'.aimio-app-btn{border-radius:999px;border:1.5px solid rgba(56,189,248,.7);background:linear-gradient(135deg,rgba(14,165,233,.3),rgba(124,58,237,.3));color:#e0f2fe;padding:10px 18px;font-family:inherit;font-size:15px;cursor:pointer}',
'.aimio-app-btn.ghost{background:rgba(8,15,40,.8)}',
'.aimio-app-note{color:#93c5fd;font-size:13px;margin-top:10px;line-height:1.7}',
'.aimio-timer-big{direction:ltr;text-align:center;font-size:64px;font-weight:800;padding:14px 0;text-shadow:0 0 24px rgba(56,189,248,.65)}',
'.aimio-app-input{width:90px;border-radius:12px;border:1px solid rgba(56,189,248,.5);background:rgba(8,15,40,.85);color:#e0f2fe;padding:9px;font-family:inherit;font-size:16px;text-align:center}',
'.aimio-draw{width:100%;height:340px;border-radius:16px;background:#fff;touch-action:none;display:block}',
'.aimio-swatch{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.5);cursor:pointer;padding:0}',
'.aimio-swatch.on{border-color:#38bdf8;box-shadow:0 0 12px rgba(56,189,248,.9)}',
].join('\n');
document.head.appendChild(st);
}
function closeApp() {
if (timerState && timerState.iv) clearInterval(timerState.iv);
timerState = null;
if (overlay) { overlay.remove(); overlay = null; }
}
function openApp(name) {
if (typeof document === 'undefined' || !APPS[name]) return false;
ensureStyles(); closeApp();
overlay = el('div', 'aimio-app-overlay');
var card = el('div', 'aimio-app-card');
var head = el('div', 'aimio-app-head');
head.appendChild(el('b', '', APPS[name].title));
var close = el('button', 'aimio-app-close', '✕');
close.type = 'button'; close.setAttribute('aria-label', 'إغلاق');
close.onclick = closeApp;
head.appendChild(close);
card.appendChild(head);
var body = el('div');
card.appendChild(body);
overlay.appendChild(card);
overlay.addEventListener('click', function (e) { if (e.target === overlay) closeApp(); });
document.body.appendChild(overlay);
if (name === 'calculator') buildCalculator(body);
else if (name === 'notes') buildNotes(body);
else if (name === 'timer') buildTimer(body);
else if (name === 'drawing') buildDrawing(body);
return true;
}
function buildCalculator(body) {
var display = el('div', 'aimio-calc-display', '0');
body.appendChild(display);
var expr = '';
function paint() { display.textContent = expr || '0'; }
var keys = ['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '^', '='];
var grid = el('div', 'aimio-calc-grid');
keys.forEach(function (k) {
var b = el('button', k === '=' ? 'eq' : ('÷×-+^C()'.indexOf(k) !== -1 ? 'op' : ''), k);
b.type = 'button';
b.onclick = function () {
if (k === 'C') expr = '';
else if (k === '=') {
var v = calcEval(expr);
expr = v === null ? '' : fmt(v);
if (v === null) display.textContent = 'خطأ';
else paint();
return;
} else expr += k;
paint();
};
grid.appendChild(b);
});
body.appendChild(grid);
var row = el('div', 'aimio-app-row');
var back = el('button', 'aimio-app-btn ghost', '⌫ مسح آخر رقم');
back.type = 'button';
back.onclick = function () { expr = expr.slice(0, -1); paint(); };
row.appendChild(back);
body.appendChild(row);
}
function buildNotes(body) {
var ta = el('textarea', 'aimio-notes');
ta.placeholder = 'اكتب ملاحظاتك هنا... بتتحفظ على جهازك تلقائيًا.';
try { ta.value = localStorage.getItem('aimio-notes') || ''; } catch (e) {}
body.appendChild(ta);
var note = el('p', 'aimio-app-note', '');
function paint() {
var words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
note.textContent = words + ' كلمة — محفوظة على جهازك بس.';
}
ta.oninput = function () {
try { localStorage.setItem('aimio-notes', ta.value); } catch (e) {}
paint();
};
paint();
body.appendChild(note);
var row = el('div', 'aimio-app-row');
var dl = el('button', 'aimio-app-btn', '⬇ تنزيل الملاحظات');
dl.type = 'button';
dl.onclick = function () {
var a = document.createElement('a');
a.href = URL.createObjectURL(new Blob([ta.value], { type: 'text/plain;charset=utf-8' }));
a.download = 'aimo-notes.txt'; a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
};
var clear = el('button', 'aimio-app-btn ghost', '🗑 مسح الكل');
clear.type = 'button';
clear.onclick = function () {
if (!confirm('مسح كل الملاحظات نهائيًا من جهازك؟')) return;
ta.value = '';
try { localStorage.removeItem('aimio-notes'); } catch (e) {}
paint();
};
row.appendChild(dl); row.appendChild(clear);
body.appendChild(row);
setTimeout(function () { ta.focus(); }, 50);
}
function beep() {
try {
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return;
var ctx = new AC();
[0, 0.35, 0.7].forEach(function (delay) {
var o = ctx.createOscillator(), g = ctx.createGain();
o.frequency.value = 880; o.type = 'sine';
g.gain.setValueAtTime(0.001, ctx.currentTime + delay);
g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + delay + 0.03);
g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.3);
o.connect(g); g.connect(ctx.destination);
o.start(ctx.currentTime + delay); o.stop(ctx.currentTime + delay + 0.32);
});
} catch (e) {}
}
function buildTimer(body) {
var big = el('div', 'aimio-timer-big', '25:00');
body.appendChild(big);
var mins = el('input', 'aimio-app-input');
mins.type = 'number'; mins.min = '1'; mins.max = '600'; mins.value = '25';
mins.setAttribute('aria-label', 'الدقائق');
var status = el('p', 'aimio-app-note', 'اختار الدقائق واضغط ابدأ. المؤقت بيشتغل وانت فاتح الصفحة.');
var total = 25 * 60, left = total, running = false;
timerState = { iv: null };
function paint() {
var mm = Math.floor(left / 60), ss = left % 60;
big.textContent = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
}
function stopIv() { if (timerState.iv) clearInterval(timerState.iv); timerState.iv = null; running = false; }
var row = el('div', 'aimio-app-row');
row.appendChild(el('span', '', 'الدقائق:'));
row.appendChild(mins);
var start = el('button', 'aimio-app-btn', '▶ ابدأ');
start.type = 'button';
start.onclick = function () {
if (running) { stopIv(); start.textContent = '▶ كمّل'; status.textContent = 'المؤقت واقف مؤقتًا.'; return; }
if (left <= 0 || left === total) {
total = Math.max(1, Math.min(600, parseInt(mins.value, 10) || 25)) * 60;
left = total;
}
running = true; start.textContent = '⏸ إيقاف مؤقت';
status.textContent = 'المؤقت شغال... ركّز 💪';
timerState.iv = setInterval(function () {
left--; paint();
if (left <= 0) {
stopIv(); left = 0; paint(); beep();
start.textContent = '▶ ابدأ من جديد';
status.textContent = '⏰ خلص الوقت! خد راحة قصيرة.';
if ('Notification' in window && Notification.permission === 'granted') {
try { new Notification('AMXO AI', { body: 'خلص المؤقت!', icon: 'icon.png' }); } catch (e) {}
}
}
}, 1000);
paint();
};
var reset = el('button', 'aimio-app-btn ghost', '↺ تصفير');
reset.type = 'button';
reset.onclick = function () {
stopIv();
total = Math.max(1, Math.min(600, parseInt(mins.value, 10) || 25)) * 60;
left = total; paint();
start.textContent = '▶ ابدأ';
status.textContent = 'جاهز من جديد.';
};
row.appendChild(start); row.appendChild(reset);
body.appendChild(row);
var presets = el('div', 'aimio-app-row');
[['🍅 بومودورو 25', 25], ['راحة 5', 5], ['تركيز 50', 50], ['ساعة', 60]].forEach(function (p) {
var b = el('button', 'aimio-app-btn ghost', p[0]);
b.type = 'button';
b.onclick = function () { mins.value = String(p[1]); reset.onclick(); };
presets.appendChild(b);
});
body.appendChild(presets);
body.appendChild(status);
paint();
}
function buildDrawing(body) {
var canvas = el('canvas', 'aimio-draw');
body.appendChild(canvas);
var colors = ['#111827', '#2563eb', '#7c3aed', '#dc2626', '#f59e0b', '#16a34a', '#ec4899', '#ffffff'];
var color = colors[0], size = 5, drawing = false, last = null, history = [];
var row = el('div', 'aimio-app-row');
colors.forEach(function (c, idx) {
var b = el('button', 'aimio-swatch' + (idx === 0 ? ' on' : ''));
b.type = 'button'; b.style.background = c;
b.setAttribute('aria-label', 'لون ' + c);
b.onclick = function () {
color = c;
row.querySelectorAll('.aimio-swatch').forEach(function (s) { s.classList.remove('on'); });
b.classList.add('on');
};
row.appendChild(b);
});
var sizeInput = el('input');
sizeInput.type = 'range'; sizeInput.min = '1'; sizeInput.max = '30'; sizeInput.value = '5';
sizeInput.setAttribute('aria-label', 'سمك القلم');
sizeInput.oninput = function () { size = parseInt(sizeInput.value, 10) || 5; };
row.appendChild(sizeInput);
body.appendChild(row);
var row2 = el('div', 'aimio-app-row');
var undo = el('button', 'aimio-app-btn ghost', '↩ تراجع');
undo.type = 'button';
var clear = el('button', 'aimio-app-btn ghost', '🗑 مسح');
clear.type = 'button';
var dl = el('button', 'aimio-app-btn', '⬇ تنزيل الرسمة');
dl.type = 'button';
row2.appendChild(undo); row2.appendChild(clear); row2.appendChild(dl);
body.appendChild(row2);
body.appendChild(el('p', 'aimio-app-note', 'ارسم بالماوس أو صباعك. اللون الأبيض يشتغل كممحاة.'));
requestAnimationFrame(function () {
var rect = canvas.getBoundingClientRect();
canvas.width = Math.max(300, Math.round(rect.width * 2));
canvas.height = 680;
var ctx = canvas.getContext('2d');
ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.lineCap = 'round'; ctx.lineJoin = 'round';
function pos(e) {
var r = canvas.getBoundingClientRect();
return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
}
function snapshot() {
history.push(canvas.toDataURL());
if (history.length > 20) history.shift();
}
canvas.addEventListener('pointerdown', function (e) {
snapshot(); drawing = true; last = pos(e);
canvas.setPointerCapture(e.pointerId);
ctx.strokeStyle = color; ctx.lineWidth = size * 2;
ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + 0.1, last.y + 0.1); ctx.stroke();
});
canvas.addEventListener('pointermove', function (e) {
if (!drawing) return;
var p = pos(e);
ctx.strokeStyle = color; ctx.lineWidth = size * 2;
ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
last = p;
});
['pointerup', 'pointercancel'].forEach(function (ev) {
canvas.addEventListener(ev, function () { drawing = false; });
});
undo.onclick = function () {
var prev = history.pop();
if (!prev) return;
var img = new Image();
img.onload = function () { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(img, 0, 0); };
img.src = prev;
};
clear.onclick = function () {
snapshot();
ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
};
dl.onclick = function () {
var a = document.createElement('a');
a.href = canvas.toDataURL('image/png');
a.download = 'aimo-drawing.png'; a.click();
};
});
}
return {
detect: detect,
open: openApp,
close: closeApp,
calcEval: calcEval,
dailyPlan: dailyPlan,
weeklyStudyPlan: weeklyStudyPlan,
travelPlan: travelPlan,
recipeText: recipeText,
recipesByIngredient: recipesByIngredient,
APPS: APPS,
RECIPES: RECIPES,
DESTINATIONS: DESTINATIONS,
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioThink = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(v) {
if (!Number.isFinite(v)) return String(v);
var r = Math.round(v * 10000) / 10000;
return Number.isInteger(r) ? String(r) : String(r);
}
function nums(t) {
return (t.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
}
function after(t, re) { var m = t.match(re); return m ? parseFloat(m[1]) : null; }
function sequence(raw, t) {
if (!has(t, ['متتاليه', 'النمط', 'الرقم التالي', 'العدد التالي', 'اكمل السلسله', 'سلسله الارقام', 'الحد التالي'])) return null;
var list = nums(t);
if (list.length < 3) return 'اكتب الأرقام مفصولة بفواصل، زي: «أكمل المتتالية: 2، 4، 8، 16» وأنا أكتشف النمط وأكملها.';
var n = list.length, next = null, why = '';
var diffs = []; for (var i = 1; i < n; i++) diffs.push(list[i] - list[i - 1]);
if (diffs.every(function (d) { return d === diffs[0]; })) {
next = list[n - 1] + diffs[0];
why = 'متتالية حسابية: كل حد يزيد عن اللي قبله بمقدار ثابت ' + fmt(diffs[0]) + '.';
} else if (list.every(function (v) { return v !== 0; }) &&
list.slice(1).every(function (v, j) { return Math.abs(v / list[j] - list[1] / list[0]) < 1e-9; })) {
var r = list[1] / list[0];
next = list[n - 1] * r;
why = 'متتالية هندسية: كل حد يساوي اللي قبله × ' + fmt(r) + '.';
} else if (n >= 3 && list.slice(2).every(function (v, j) { return v === list[j] + list[j + 1]; })) {
next = list[n - 1] + list[n - 2];
why = 'نمط فيبوناتشي: كل حد يساوي مجموع الحدين اللي قبله.';
} else if (list.every(function (v, j) { return Math.abs(Math.sqrt(Math.abs(v)) - Math.round(Math.sqrt(Math.abs(v)))) < 1e-9; })) {
var roots = list.map(function (v) { return Math.round(Math.sqrt(Math.abs(v))); });
var step = roots[1] - roots[0];
if (roots.slice(1).every(function (v, j) { return v - roots[j] === step; })) {
var nr = roots[n - 1] + step;
next = nr * nr;
why = 'مربعات كاملة: جذورها ' + roots.join('، ') + ' وتزيد بمقدار ' + fmt(step) + '، فالجذر التالي ' + nr + '.';
}
}
if (next === null && diffs.length >= 2) {
var dd = []; for (var k = 1; k < diffs.length; k++) dd.push(diffs[k] - diffs[k - 1]);
if (dd.every(function (d) { return d === dd[0]; })) {
next = list[n - 1] + diffs[diffs.length - 1] + dd[0];
why = 'الفروق بين الحدود (' + diffs.join('، ') + ') تزيد بمقدار ثابت ' + fmt(dd[0]) + '، فالفرق التالي ' + fmt(diffs[diffs.length - 1] + dd[0]) + '.';
}
}
if (next === null) {
return 'الأرقام: ' + list.join('، ') + '\nمش لاقي نمطًا بسيطًا مؤكدًا (حسابي/هندسي/فيبوناتشي/مربعات/فروق منتظمة)، ومش هخمن. لو النمط من نوع تاني قولي تلميح عنه.';
}
var more = [next];
return 'المتتالية: ' + list.join('، ') + '، ...\n' + why + '\nالحد التالي = ' + fmt(next) + '.';
}
function discount(raw, t) {
if (!has(t, ['خصم', 'تخفيض'])) return null;
var price = after(t, /(?:سعر|ثمن|ب)\s*(?:هو\s*)?(\d+(?:\.\d+)?)/);
var pct = after(t, /(?:خصم|تخفيض)\s*(?:بنسبه\s*)?(\d+(?:\.\d+)?)\s*(?:%|٪|بالمائه|في المائه)?/);
if (price === null || pct === null) {
var ns = nums(t);
if (ns.length >= 2) { price = ns[0]; pct = ns[1]; }
}
if (price === null || pct === null || pct > 100) return null;
var saved = price * pct / 100, final = price - saved;
return 'خطوات الحل:\n1) قيمة الخصم = ' + fmt(price) + ' × ' + fmt(pct) + '% = ' + fmt(saved) + '.\n2) السعر بعد الخصم = ' + fmt(price) + ' − ' + fmt(saved) + ' = ' + fmt(final) + '.\nإذن تدفع ' + fmt(final) + ' وتوفّر ' + fmt(saved) + '.';
}
function profit(raw, t) {
if (!has(t, ['اشتريت', 'اشتري', 'شراء']) || !has(t, ['بعت', 'باع', 'بيع'])) return null;
var buy = after(t, /(?:اشتريت|اشتري|شراء)[^0-9]*(\d+(?:\.\d+)?)/);
var sell = after(t, /(?:بعت|باع|بيع)[^0-9]*(\d+(?:\.\d+)?)/);
if (buy === null || sell === null || buy === 0) return null;
var diff = sell - buy, pct = Math.abs(diff) / buy * 100;
if (diff > 0) return 'الربح = سعر البيع − سعر الشراء = ' + fmt(sell) + ' − ' + fmt(buy) + ' = ' + fmt(diff) + '.\nنسبة الربح = ' + fmt(diff) + ' ÷ ' + fmt(buy) + ' × 100 = ' + fmt(pct) + '%.';
if (diff < 0) return 'الخسارة = سعر الشراء − سعر البيع = ' + fmt(buy) + ' − ' + fmt(sell) + ' = ' + fmt(-diff) + '.\nنسبة الخسارة = ' + fmt(-diff) + ' ÷ ' + fmt(buy) + ' × 100 = ' + fmt(pct) + '%.';
return 'بعت بنفس سعر الشراء (' + fmt(buy) + ')، فلا ربح ولا خسارة.';
}
function ratioShare(raw, t) {
if (!has(t, ['بنسبه', 'بنسبة']) || !has(t, ['قسم', 'قسّم', 'وزع', 'وزّع', 'تقسيم', 'توزيع', 'مبلغ'])) return null;
var m = t.match(/(\d+(?:\.\d+)?)\s*[:：]\s*(\d+(?:\.\d+)?)(?:\s*[:：]\s*(\d+(?:\.\d+)?))?(?:\s*[:：]\s*(\d+(?:\.\d+)?))?/);
if (!m) return null;
var parts = m.slice(1).filter(function (x) { return x !== undefined; }).map(Number);
var total = after(t, /(?:مبلغ|قسم|وزع|تقسيم|توزيع)\s*(?:قدره\s*)?(\d+(?:\.\d+)?)/);
if (total === null) {
var others = nums(t).filter(function (v) { return parts.indexOf(v) === -1; });
total = others.length ? others[0] : null;
}
if (total === null) return null;
var sum = parts.reduce(function (a, b) { return a + b; }, 0);
if (!sum) return null;
var unit = total / sum;
var shares = parts.map(function (p) { return fmt(p * unit); });
return 'مجموع أجزاء النسبة = ' + parts.join(' + ') + ' = ' + fmt(sum) + ' جزءًا.\nقيمة الجزء الواحد = ' + fmt(total) + ' ÷ ' + fmt(sum) + ' = ' + fmt(unit) + '.\nالأنصبة بالترتيب: ' + shares.join('، ') + ' (ومجموعها ' + fmt(total) + ').';
}
function speed(raw, t) {
if (!has(t, ['سرعه', 'سرعة'])) return null;
var dist = after(t, /(?:مسافه|مسافة|قطع|يسافر|سافر)\s*(?:قدرها\s*)?(\d+(?:\.\d+)?)\s*(?:كم|كيلومتر|كيلو|متر)?/);
var spd = after(t, /سرعه\s*(?:قدرها\s*)?(\d+(?:\.\d+)?)/);
var time = after(t, /(?:في|خلال|زمن|وقت)\s*(\d+(?:\.\d+)?)\s*(?:ساعه|ساعة|ساعات)/);
if (dist !== null && spd) {
var h = dist / spd, hh = Math.floor(h), mm = Math.round((h - hh) * 60);
return 'الزمن = المسافة ÷ السرعة = ' + fmt(dist) + ' ÷ ' + fmt(spd) + ' = ' + fmt(h) + ' ساعة' +
(mm ? ' (أي ' + hh + ' ساعة و' + mm + ' دقيقة تقريبًا)' : '') + '.';
}
if (spd !== null && time !== null) {
return 'المسافة = السرعة × الزمن = ' + fmt(spd) + ' × ' + fmt(time) + ' = ' + fmt(spd * time) + ' كم.';
}
if (dist !== null && time) {
return 'السرعة = المسافة ÷ الزمن = ' + fmt(dist) + ' ÷ ' + fmt(time) + ' = ' + fmt(dist / time) + ' كم/ساعة.';
}
return null;
}
function workRate(raw, t) {
if (!has(t, ['معا', 'معًا', 'سوا', 'مع بعض']) || !has(t, ['ينجز', 'يخلص', 'ينهي', 'يبني', 'يحفر', 'يدهن'])) return null;
var ns = nums(t);
if (ns.length < 2 || !ns[0] || !ns[1]) return null;
var a = ns[0], b = ns[1], together = 1 / (1 / a + 1 / b);
return 'معدل الأول = 1/' + fmt(a) + ' من الشغل في اليوم، ومعدل التاني = 1/' + fmt(b) + '.\nمعًا: 1/' + fmt(a) + ' + 1/' + fmt(b) + ' = ' + fmt(1 / a + 1 / b) + ' من الشغل يوميًا.\nالزمن معًا = ' + fmt(together) + ' يوم.';
}
function unitPrice(raw, t) {
if (!has(t, ['اوفر', 'أوفر', 'ارخص', 'أرخص', 'عرض'])) return null;
var offers = [];
var re = /(\d+(?:\.\d+)?)\s*(?:قطعه|قطعة|حبه|حبة|وحدات|كيلو|لتر)?\s*(?:ب|مقابل)\s*(\d+(?:\.\d+)?)/g;
var m;
while ((m = re.exec(t)) !== null) offers.push({ qty: parseFloat(m[1]), price: parseFloat(m[2]) });
if (offers.length < 2) return null;
var lines = offers.map(function (o, i) {
return 'العرض ' + (i + 1) + ': ' + fmt(o.qty) + ' بـ' + fmt(o.price) + ' ← سعر الوحدة = ' + fmt(o.price / o.qty) + '.';
});
var best = offers.reduce(function (bi, o, i) { return o.price / o.qty < offers[bi].price / offers[bi].qty ? i : bi; }, 0);
return lines.join('\n') + '\nالأوفر هو العرض ' + (best + 1) + ' لأن سعر وحدته الأقل.';
}
function probability(raw, t) {
if (!has(t, ['احتمال'])) return null;
var m = t.match(/(\d+)\s*(?:كرات|كره|كرة)?\s*([^\d،,و]+?)\s*و\s*(\d+)\s*(?:كرات|كره|كرة)?\s*([^\d،,؟?]+)/);
if (m) {
var a = parseInt(m[1], 10), b = parseInt(m[3], 10);
var askRed = has(t.split('احتمال')[1] || '', [norm(m[2]).trim().split(' ')[0]]);
var fav = askRed ? a : b;
var total = a + b;
return 'المجموع الكلي = ' + a + ' + ' + b + ' = ' + total + '.\nالاحتمال = الحالات المطلوبة ÷ الكل = ' + fav + '/' + total + ' = ' + fmt(fav / total) + ' أي ' + fmt(fav / total * 100) + '%.';
}
var ns = nums(t);
if (ns.length >= 2 && ns[1] > 0) {
return 'الاحتمال = ' + fmt(ns[0]) + '/' + fmt(ns[1]) + ' = ' + fmt(ns[0] / ns[1]) + ' أي ' + fmt(ns[0] / ns[1] * 100) + '%.';
}
return null;
}
function choose(raw, t) {
var m = t.match(/(?:اختيار|اختر|نختار|اختيار)\s*(\d+)\s*من\s*(\d+)/) ||
t.match(/توافيق\s*(\d+)\s*من\s*(\d+)/);
if (!m) return null;
var k = parseInt(m[1], 10), n = parseInt(m[2], 10);
if (k > n) return 'لا يمكن اختيار ' + k + ' من ' + n + ' لأن المطلوب أكبر من المتاح.';
function fact(x) { var v = 1; for (var i = 2; i <= x; i++) v *= i; return v; }
var ordered = has(t, ['ترتيب', 'تباديل', 'مرتبه', 'مرتبة']);
var v = ordered ? fact(n) / fact(n - k) : fact(n) / (fact(k) * fact(n - k));
return (ordered ? 'عدد التباديل (الترتيب مهم)' : 'عدد التوافيق (الترتيب غير مهم)') +
' = ' + fmt(v) + ' طريقة لاختيار ' + k + ' من ' + n + '.';
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function gcdLcm(raw, t) {
var isGcd = has(t, ['القاسم المشترك', 'قاسم مشترك', 'ع م ا']);
var isLcm = has(t, ['المضاعف المشترك', 'مضاعف مشترك', 'م م ا']);
if (!isGcd && !isLcm) return null;
var ns = nums(t).filter(function (v) { return Number.isInteger(v) && v > 0; });
if (ns.length < 2) return 'اكتب العددين، زي: «القاسم المشترك الأكبر بين 24 و36».';
var g = ns.reduce(gcd);
var l = ns.reduce(function (a, b) { return a / gcd(a, b) * b; });
if (isGcd && isLcm) return 'القاسم المشترك الأكبر لـ' + ns.join(' و') + ' = ' + g + '، والمضاعف المشترك الأصغر = ' + l + '.';
return isGcd
? 'القاسم المشترك الأكبر لـ' + ns.join(' و') + ' = ' + g + '.'
: 'المضاعف المشترك الأصغر لـ' + ns.join(' و') + ' = ' + l + '.';
}
function twoEquations(raw, t) {
var s = t.replace(/س/g, 'x').replace(/ص/g, 'y');
var eqs = [];
var re = /(-?\d*\.?\d*)\s*x\s*([+-])\s*(\d*\.?\d*)\s*y\s*=\s*(-?\d+\.?\d*)/g;
var m;
while ((m = re.exec(s)) !== null) {
var a = m[1] === '' || m[1] === '-' ? (m[1] === '-' ? -1 : 1) : parseFloat(m[1]);
var b = (m[3] === '' ? 1 : parseFloat(m[3])) * (m[2] === '-' ? -1 : 1);
eqs.push([a, b, parseFloat(m[4])]);
}
if (eqs.length < 2) return null;
var e1 = eqs[0], e2 = eqs[1];
var det = e1[0] * e2[1] - e2[0] * e1[1];
if (Math.abs(det) < 1e-12) return 'المعادلتان لا تعطيان حلًا وحيدًا (متوازيتان أو منطبقتان)، فلا يوجد حل واحد محدد.';
var x = (e1[2] * e2[1] - e2[2] * e1[1]) / det;
var y = (e1[0] * e2[2] - e2[0] * e1[2]) / det;
return 'بالحذف والتعويض:\nمن المعادلتين نصل إلى س = ' + fmt(x) + '، ص = ' + fmt(y) + '.\nتحقق: ' +
fmt(e1[0]) + '×' + fmt(x) + ' + ' + fmt(e1[1]) + '×' + fmt(y) + ' = ' + fmt(e1[0] * x + e1[1] * y) + ' ✓';
}
function budget(raw, t) {
if (!has(t, ['ميزانيه', 'ميزانية', 'ادخار', 'ادخر', 'أدخر']) || !has(t, ['دخل', 'مرتب', 'راتب', 'بقبض', 'بكسب'])) return null;
var income = after(t, /(?:دخل|مرتب|راتب|بقبض|بكسب)[^0-9]*(\d+(?:\.\d+)?)/);
if (income === null) { var ns = nums(t); income = ns.length ? ns[0] : null; }
if (!income) return null;
return 'قاعدة 50/30/20 لدخل ' + fmt(income) + ':\n• احتياجات أساسية (50%) = ' + fmt(income * 0.5) + '\n• رغبات وترفيه (30%) = ' + fmt(income * 0.3) + '\n• ادخار وسداد ديون (20%) = ' + fmt(income * 0.2) + '\nدي نقطة بداية عامة، عدّل النسب حسب ظروفك (إيجار عالٍ مثلًا يقلل بند الرغبات).';
}
function topicAfter(raw, markers) {
var s = String(raw || '');
for (var i = 0; i < markers.length; i++) {
var idx = s.indexOf(markers[i]);
if (idx !== -1) return s.slice(idx + markers[i].length).replace(/^[:：\s]+/, '').replace(/[؟?!.]+$/, '').trim();
}
return '';
}
function decision(raw, t) {
if (!has(t, ['محتار بين', 'اقرر بين', 'أقرر بين', 'اختار بين', 'أختار بين', 'ساعدني اقرر', 'ساعدني أقرر'])) return null;
var body = topicAfter(raw, ['بين']);
var opts = body.split(/\s+(?:أو|ولا)\s+|\s+و(?=\S)|\s+(?=و\S)/).map(function (x) { return x.trim().replace(/^و/, ''); }).filter(Boolean);
if (opts.length < 2) opts = ['الاختيار الأول', 'الاختيار الثاني'];
var a = opts[0], b = opts[1];
return 'خلينا نقرر بين «' + a + '» و«' + b + '» بجدول تقييم. قيّم كل معيار من 1 لـ10 لكل اختيار:\n' +
'| المعيار | ' + a + ' | ' + b + ' |\n|---|---|---|\n' +
'| التكلفة | ? | ? |\n| الوقت والمجهود | ? | ? |\n| الفايدة على المدى الطويل | ? | ? |\n| المخاطرة | ? | ? |\n| راحتك النفسية له | ? | ? |\n\n' +
'ابعتلي درجاتك زي: «التكلفة 8 و5، الفايدة 7 و9...» وأنا أجمع وأرجّح. ولو معيار أهم عندك من الباقي قولي وزنه. ' +
'أنا مش هخترع مزايا أو عيوب لأي اختيار؛ التقييم لازم ييجي من معرفتك بظروفك.';
}
function swot(raw, t) {
if (!has(t, ['swot', 'تحليل رباعي', 'نقاط القوه والضعف', 'نقاط القوة والضعف'])) return null;
var topic = topicAfter(raw, ['SWOT لـ', 'SWOT ل', 'swot لـ', 'swot ل', 'عن', ':']) || 'مشروعك';
return 'تحليل SWOT لـ«' + topic + '» — جاوب على كل سؤال بنقطة أو اتنين:\n' +
'💪 نقاط القوة (داخلية): إيه اللي عندك ويميزك عن غيرك؟ (مهارة، خبرة، مورد، جمهور)\n' +
'⚠️ نقاط الضعف (داخلية): إيه اللي ناقصك أو بيبطّأك؟ (وقت، فلوس، خبرة، أدوات)\n' +
'🌱 الفرص (خارجية): إيه اللي في السوق/الظروف ممكن تستغله؟ (طلب متزايد، منافس ضعيف، موسم)\n' +
'🧱 التهديدات (خارجية): إيه اللي ممكن يضرك من بره؟ (منافسة، أسعار، قوانين، تغير ذوق)\n\n' +
'ابعت إجاباتك وأنا أرتبهالك في جدول وأطلع منها 3 خطوات عملية. مش هملأ الخانات من عندي عشان التحليل يبقى حقيقي عن وضعك انت.';
}
function fiveWhys(raw, t) {
if (!has(t, ['خمسه لماذا', 'خمسة لماذا', 'السبب الجذري', 'ليه بيحصل'])) return null;
var topic = topicAfter(raw, ['مشكلة', 'مشكله', ':', 'عن']) || 'المشكلة';
return 'طريقة «خمسة لماذا» للوصول لسبب «' + topic + '» الجذري:\n' +
'1) ليه بتحصل المشكلة؟ ← اكتب السبب المباشر.\n2) وليه السبب ده بيحصل؟\n3) وليه اللي قبله؟\n4) وليه؟\n5) وليه؟ ← هنا غالبًا السبب الجذري اللي لو اتصلح المشكلة ما تتكررش.\n\n' +
'ابعت إجابتك على أول «ليه» وأنا أكمل معاك سؤال بسؤال، أو ابعت الخمس إجابات مرة واحدة وأنا ألخص السبب الجذري وخطوة الإصلاح.';
}
function breakdown(raw, t) {
if (!has(t, ['قسم مهمه', 'قسّم مهمة', 'قسم المهمه', 'خطوات تنفيذ', 'ازاي انفذ', 'إزاي أنفذ', 'خطه تنفيذ'])) return null;
var topic = topicAfter(raw, [':', 'مهمة', 'مهمه', 'تنفيذ']) || 'المهمة';
return 'تقسيم «' + topic + '» لخطوات صغيرة قابلة للتنفيذ:\n' +
'1) حدّد النتيجة النهائية بجملة واحدة: إيه شكل «خلصت»؟\n' +
'2) اجمع اللي تحتاجه قبل ما تبدأ (أدوات، معلومات، أشخاص) عشان ما تقفش في النص.\n' +
'3) قسّم الشغل لأجزاء كل جزء يخلص في جلسة واحدة (25–50 دقيقة).\n' +
'4) رتّب الأجزاء: اللي غيره واقف عليه الأول، والصعب وانت في أنشط وقتك.\n' +
'5) ابدأ بأصغر خطوة دلوقتي (5 دقائق) لكسر التسويف.\n' +
'6) بعد كل جزء: علّم عليه وراجع اللي بعده، ولو جزء كبر قسّمه تاني.\n' +
'7) مراجعة أخيرة قبل التسليم/الإطلاق.\n\n' +
'قولي تفاصيل المهمة وموعدها النهائي وأنا أحوّل ده لجدول أيام بمهام محددة، وأقدر أحفظها لك في «المهام» لو طلبت «فكرني».';
}
function prosCons(raw, t) {
if (!has(t, ['مزايا وعيوب', 'مميزات وعيوب', 'ايجابيات وسلبيات', 'إيجابيات وسلبيات'])) return null;
var topic = topicAfter(raw, ['عيوب', 'سلبيات']) || 'الموضوع';
return 'إطار مزايا وعيوب «' + topic + '» — قيّم من واقعك:\n' +
'✅ اسأل عن المزايا: بيوفّر وقت/فلوس قد إيه؟ بيفتح فرص إيه؟ سهل تبدأه؟\n' +
'❌ اسأل عن العيوب: تكلفته الخفية؟ مخاطره؟ بياخد من وقت/طاقة إيه تاني؟\n' +
'⚖️ وبعدين: أنهي كفة أتقل عندك دلوقتي، وعلى المدى الطويل؟\n\n' +
'لو تبعتلي النقط اللي تعرفها عن «' + topic + '» أرتبهالك وأوزنها معاك. مش هخترع مزايا وعيوب من عندي عشان ما أضللكش.';
}
function simpleStory(raw, t) {
var fracM = t.match(/^(نص|نصف|ربع|تلت|ثلث|خمس|سدس|سبع|تمن|ثمن|تسع|عشر)\s+(?:ال\s*)?(\d+(?:\.\d+)?)(?:\s*(?:كام|كم))?$/);
if (fracM) { var den={'نص':2,'نصف':2,'ربع':4,'تلت':3,'ثلث':3,'خمس':5,'سدس':6,'سبع':7,'تمن':8,'ثمن':8,'تسع':9,'عشر':10}[fracM[1]]; var fv=parseFloat(fracM[2]); return fracM[1] + ' الـ' + fmt(fv) + ' = ' + fmt(fv) + ' ÷ ' + den + ' = ' + fmt(Math.round((fv/den)*1000)/1000) + ' حبيبي ♥️'; }
var wordsNum = { 'واحده':1,'واحد':1,'اتنين':2,'اثنين':2,'تلاته':3,'ثلاثه':3,'اربعه':4,'خمسه':5,'سته':6,'سبعه':7,'ثمانيه':8,'تسعه':9,'عشره':10 };
function val(x){ return wordsNum[x] !== undefined ? wordsNum[x] : parseFloat(x); }
var m = t.match(/(?:عندي|معايا|كان معايا)\s+(\d+(?:\.\d+)?|واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)[^.؟?]*?(?:اديت|اعطيت|اديته|اديتها|اخد مني|خد مني|نقص|ضاع مني|اكلت|شربت)\s+(?:(?!واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)[^\s]+\s+)?(\d+(?:\.\d+)?|واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)/);
if (m) { var a=val(m[1]), b=val(m[2]); return 'نحسبها خطوة خطوة:\nكان معاك ' + fmt(a) + '، واديت/نقص ' + fmt(b) + '.\n' + fmt(a) + ' - ' + fmt(b) + ' = ' + fmt(a-b) + '\nيبقى معاك ' + fmt(a-b) + '.'; }
m = t.match(/(?:عندي|معايا|كان معايا|لدي)\s+(\d+(?:\.\d+)?)\s*(?:جنيه)?[^.؟?]*?(?:اشتريت|جبت|دفعت)[^.؟?]*?(?:^|\s)ب\s*(\d+(?:\.\d+)?)\s*(ونص|وربع|وتلت)?/);
if (m) { var ma=parseFloat(m[1]), mb=parseFloat(m[2]) + (m[3]==='ونص'?0.5:m[3]==='وربع'?0.25:m[3]==='وتلت'?1/3:0); return 'نحسبها خطوة خطوة:\nكان معاك ' + fmt(ma) + '، ودفعت ' + fmt(Math.round(mb*100)/100) + '.\n' + fmt(ma) + ' - ' + fmt(Math.round(mb*100)/100) + ' = ' + fmt(Math.round((ma-mb)*100)/100) + '\nيبقى معاك ' + fmt(Math.round((ma-mb)*100)/100) + '.'; }
m = t.match(/(?:عندي|معايا)\s+(\d+(?:\.\d+)?|واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)[^.؟?]*?(?:اشتريت|جبت|زودت|اخدت)\s+(?:(?!واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)[^\s]+\s+)?(\d+(?:\.\d+)?|واحده|واحد|اتنين|اثنين|تلاته|ثلاثه|اربعه|خمسه|سته|سبعه|ثمانيه|تسعه|عشره)/);
if (m) { var c=val(m[1]), d=val(m[2]); return 'نحسبها خطوة خطوة:\nكان معاك ' + fmt(c) + '، وزودت ' + fmt(d) + '.\n' + fmt(c) + ' + ' + fmt(d) + ' = ' + fmt(c+d) + '\nيبقى معاك ' + fmt(c+d) + '.'; }
return null;
}
function detect(rawIn) {
var raw = String(rawIn || '').trim();
if (!raw) return null;
var t = norm(raw);
return simpleStory(raw, t) || sequence(raw, t) || twoEquations(raw, t) || gcdLcm(raw, t) ||
choose(raw, t) || probability(raw, t) || unitPrice(raw, t) ||
ratioShare(raw, t) || workRate(raw, t) || speed(raw, t) ||
discount(raw, t) || profit(raw, t) || budget(raw, t) ||
decision(raw, t) || swot(raw, t) || fiveWhys(raw, t) ||
breakdown(raw, t) || prosCons(raw, t) || null;
}
return { detect: detect, sequence: sequence, gcd: gcd };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLife = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var r = Math.round(n * 100) / 100;
return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function amountAfter(t, keys) {
for (var i = 0; i < keys.length; i++) {
var idx = t.indexOf(norm(keys[i]));
if (idx === -1) continue;
var rest = t.slice(idx + norm(keys[i]).length);
var m = rest.match(/(\d[\d,]*(?:\.\d+)?)\s*(الف|الاف|مليون)?/);
if (m) {
var v = parseFloat(m[1].replace(/,/g, ''));
if (m[2] === 'الف' || m[2] === 'الاف') v *= 1000;
if (m[2] === 'مليون') v *= 1000000;
return v;
}
}
return null;
}
function allNums(t) {
return (t.match(/\d[\d,]*(?:\.\d+)?/g) || []).map(function (x) { return parseFloat(x.replace(/,/g, '')); });
}
var WORDS = [
{ w: 'كتاب', hint: 'تقرأ فيه وتتعلم' }, { w: 'مدرسة', hint: 'مكان التعلم' },
{ w: 'شجرة', hint: 'خضراء ولها فروع' }, { w: 'قمر', hint: 'يضيء في السماء ليلًا' },
{ w: 'بحر', hint: 'ماء واسع ومالح' }, { w: 'طائرة', hint: 'تسافر بها في الجو' },
{ w: 'حديقة', hint: 'فيها زهور وأشجار' }, { w: 'مفتاح', hint: 'يفتح الباب' },
{ w: 'نجمة', hint: 'تلمع في السماء' }, { w: 'سيارة', hint: 'وسيلة مواصلات على الطريق' },
];
var QUIZ = [
{ q: 'ما أكبر كوكب في المجموعة الشمسية؟', a: ['المشتري', 'مشتري'] },
{ q: 'كم عدد أيام السنة الكبيسة؟', a: ['366'] },
{ q: 'ما عاصمة اليابان؟', a: ['طوكيو'] },
{ q: 'كم ضلعًا للمثلث؟', a: ['3', 'ثلاثه', 'ثلاثة'] },
{ q: 'ما الغاز الذي نتنفسه لنعيش؟', a: ['الاكسجين', 'أكسجين', 'اكسجين'] },
{ q: 'من كتب مسرحية هاملت؟', a: ['شكسبير'] },
{ q: 'ما أطول نهر في العالم؟', a: ['النيل'] },
{ q: 'كم دقيقة في ثلاث ساعات؟', a: ['180'] },
{ q: 'ما أسرع حيوان بري؟', a: ['الفهد'] },
{ q: 'ما المعدن السائل في درجة حرارة الغرفة؟', a: ['الزئبق', 'زئبق'] },
{ q: 'كم قارة في العالم؟', a: ['7', 'سبع', 'سبعة'] },
{ q: 'ما أكبر محيط في العالم؟', a: ['الهادي', 'الهادئ'] },
];
function scramble(word, rng) {
var arr = word.split('');
for (var tries = 0; tries < 20; tries++) {
for (var i = arr.length - 1; i > 0; i--) {
var j = Math.floor(rng() * (i + 1));
var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
}
if (arr.join('') !== word) break;
}
return arr.join(' - ');
}
function games(raw, t, session, rng) {
if (!session) session = {};
if (has(t, ['اوقف اللعبه', 'انهي اللعبه', 'خلاص اللعب', 'وقف اللعب'])) {
if (session.game) { session.game = null; return 'تمام، وقفنا اللعبة. لو عايز تلعب تاني قول «العب معايا».'; }
return null;
}
var newRequest = has(t, ['سعراتي', 'ميزانيتي', 'فيديو', 'صوره', 'ابحث', 'احسب', 'اكتب', 'لخص', 'ترجم', 'اوفر', 'مصروف', 'تمرين', 'ما عاصمه', 'من انت']);
if (session.game && newRequest && session.game.type !== 'guess') session.game = null;
if (session.game) {
var g = session.game;
if (g.type === 'guess') {
var m = t.match(/^\s*(?:هو\s*)?(\d{1,3})\s*$/);
if (m) {
var guess = parseInt(m[1], 10);
g.tries++;
if (guess === g.target) {
session.game = null;
return '🎉 صح! الرقم هو ' + g.target + '، عرفته في ' + g.tries + ' محاولة. عايز جولة تانية؟ قول «لعبة تخمين رقم».';
}
return (guess < g.target ? 'أكبر من كده ⬆️' : 'أصغر من كده ⬇️') + ' (المحاولة ' + g.tries + ') جرّب تاني، أو قول «اوقف اللعبة».';
}
} else if (g.type === 'word') {
if (!has(t, ['لعبه', 'العب', 'سؤال ذكاء'])) {
g.tries++;
if (norm(raw) === norm(g.word) || t.indexOf(norm(g.word)) !== -1) {
session.game = null;
return '🎉 برافو! الكلمة هي «' + g.word + '» في ' + g.tries + ' محاولة. جولة تانية؟ قول «لعبة كلمات».';
}
if (g.tries >= 3) {
var w = g.word; session.game = null;
return 'الكلمة كانت «' + w + '». ولا يهمك، جرّب جولة جديدة: «لعبة كلمات».';
}
return 'مش هي، فاضل لك ' + (3 - g.tries) + ' محاولة. تلميح: ' + g.hint;
}
} else if (g.type === 'quiz') {
if (has(t, ['السؤال اللي بعده', 'سؤال تاني', 'اللي بعده'])) {
return startQuiz(session, rng);
}
if (!has(t, ['لعبه', 'العب'])) {
var ok = g.answers.some(function (a) { return t.indexOf(norm(a)) !== -1; });
var answer = g.answers[0];
session.quizScore = (session.quizScore || 0) + (ok ? 1 : 0);
session.quizTotal = (session.quizTotal || 0) + 1;
session.game = null;
return (ok ? '🎉 إجابة صحيحة!' : 'مش صح، الإجابة: ' + answer + '.') +
' نتيجتك لحد دلوقتي ' + session.quizScore + ' من ' + session.quizTotal +
'. قول «سؤال ذكاء» لسؤال جديد.';
}
}
}
if (has(t, ['العابك', 'العب معايا', 'عايز العب', 'نلعب', 'العاب'])) {
return 'عندي 3 ألعاب من الدردشة:\n1) «لعبة تخمين رقم» — أختار رقم من 1 لـ100 وانت تخمن.\n2) «لعبة كلمات» — أرتب لك حروف كلمة وانت تجمعها.\n3) «سؤال ذكاء» — أسئلة معلومات عامة ونحسب نتيجتك.\nاختار واحدة!';
}
if (has(t, ['تخمين رقم', 'خمن الرقم', 'لعبه ارقام'])) {
session.game = { type: 'guess', target: 1 + Math.floor(rng() * 100), tries: 0 };
return '🎲 اخترت رقم من 1 لـ100. خمّن واكتب الرقم بس، وأنا أقولك أكبر ولا أصغر.';
}
if (has(t, ['لعبه كلمات', 'لعبه الكلمات', 'رتب الحروف', 'كلمه مبعثره'])) {
var item = WORDS[Math.floor(rng() * WORDS.length)];
session.game = { type: 'word', word: item.w, hint: item.hint, tries: 0 };
return '🔤 رتّب الحروف دي عشان تعمل كلمة: ' + scramble(item.w, rng) + '\nتلميح: ' + item.hint + ' (عندك 3 محاولات)';
}
if (has(t, ['سؤال ذكاء', 'اسئله ذكاء', 'اختبر ذكائي', 'لعبه اسئله'])) {
return startQuiz(session, rng);
}
return null;
}
function startQuiz(session, rng) {
var item = QUIZ[Math.floor(rng() * QUIZ.length)];
session.game = { type: 'quiz', answers: item.a };
return '🧠 سؤال ذكاء: ' + item.q;
}
var DISCLAIMER = '\n⚠️ دي معلومات عامة مش تشخيص ولا علاج؛ لو عندك حالة صحية أو أعراض مستمرة راجع طبيب.';
function health(raw, t) {
if (has(t, ['انتحر', 'انهي حياتي', 'عايز اموت', 'مش عايز اعيش', 'اؤذي نفسي'])) {
return 'أنا سامعك وحاسس بيك، وحياتك مهمة جدًا. لو حاسس إنك ممكن تأذي نفسك دلوقتي، اتصل فورًا برقم الطوارئ في بلدك أو روح أقرب مستشفى، وكلم شخص تثق فيه يكون جنبك. انت مش لوحدك، وطلب المساعدة خطوة قوية مش ضعف.';
}
var symptoms = ['الم في صدري', 'وجع في صدري', 'ضيق نفس', 'صعوبه في التنفس', 'نزيف', 'اغماء', 'دوخه شديده', 'حرارتي عاليه', 'عندي حمي', 'عندي سخونيه', 'الم شديد', 'وجع شديد', 'قيء مستمر', 'اسهال شديد'];
if (has(t, symptoms)) {
return 'سلامتك أولًا. أنا مقدرش أشخّص حالتك من الدردشة، والأعراض دي محتاجة تقييم طبي. لو الألم شديد أو فيه ضيق نفس أو نزيف أو إغماء، اتصل بالطوارئ فورًا أو روح أقرب مستشفى. ولو الأعراض خفيفة ومستمرة، احجز عند طبيب في أقرب وقت ومتاخدش دواء من نفسك.';
}
if (has(t, ['سعراتي', 'احتياجي من السعرات', 'كام سعره احتاج'])) {
var w = amountAfter(t, ['وزني', 'الوزن']);
var h = amountAfter(t, ['طولي', 'الطول']);
var age = amountAfter(t, ['عمري', 'العمر', 'سني']);
if (!w || !h || !age) return 'عشان أحسب احتياجك التقريبي من السعرات قولي: وزنك بالكيلو، وطولك بالسم، وعمرك، ورجل ولا امرأة، ونشاطك (قليل/متوسط/عالي). مثال: «سعراتي وزني 70 طولي 175 عمري 30 رجل نشاطي متوسط».';
if (h < 3) h = h * 100;
var female = has(t, ['امراه', 'انثي', 'بنت', 'ست']);
var bmr = 10 * w + 6.25 * h - 5 * age + (female ? -161 : 5);
var factor = has(t, ['عالي', 'رياضي']) ? 1.725 : has(t, ['قليل', 'خفيف', 'قاعد']) ? 1.2 : 1.55;
var tdee = bmr * factor;
return 'احتياجك التقريبي للحفاظ على وزنك حوالي ' + fmt(Math.round(tdee / 10) * 10) + ' سعرة في اليوم (معدل الحرق الأساسي حوالي ' + fmt(Math.round(bmr)) + ').' +
'\nلخسارة وزن تدريجية صحية غالبًا بيكون النقص المعتدل 300-500 سعرة، ولزيادة الوزن العكس، مع بروتين كافٍ وحركة يومية.' + DISCLAIMER;
}
if (has(t, ['اشرب ميه', 'اشرب ماء', 'احتياجي من الميه', 'كم لتر ميه', 'كام لتر ميه'])) {
var ww = amountAfter(t, ['وزني', 'الوزن']);
if (!ww) return 'قولي وزنك بالكيلو وأحسب لك احتياجك التقريبي من المية. مثال: «اشرب ميه قد ايه وزني 70».';
return 'لوزن ' + fmt(ww) + ' كيلو، الاحتياج التقريبي من السوائل حوالي ' + fmt(ww * 0.03) + ' لـ' + fmt(ww * 0.035) +
' لتر في اليوم، وبيزيد مع الحر والرياضة. اشرب على مدار اليوم ومتستناش العطش الشديد.' + DISCLAIMER;
}
if (has(t, ['خطه تمرين', 'جدول تمرين', 'ابدأ رياضه', 'ابدا رياضه', 'تمارين للمبتدئين', 'لياقتي'])) {
return 'خطة بداية بسيطة وآمنة لمعظم الناس:\n• مشي سريع 20-30 دقيقة، 5 أيام في الأسبوع، وزوّد 5 دقائق كل أسبوع.\n• يومين تمارين قوة بوزن الجسم: قرفصاء، ضغط على الحيطة أو الأرض، وبلانك قصير، بمجموعات خفيفة.\n• إحماء 5 دقائق قبل، وإطالات خفيفة بعد.\n• يوم راحة على الأقل، ونوم كافٍ وبروتين في أكلك.\nابدأ خفيف وتدرّج، ولو حسيت بألم حاد أو دوخة وقّف.' + DISCLAIMER;
}
if (has(t, ['انام كويس', 'نومي وحش', 'عندي ارق', 'مش بعرف انام', 'تحسين النوم'])) {
return 'لنوم أفضل جرّب: مواعيد نوم وصحيان ثابتة، قلّل الشاشات والكافيين قبل النوم بساعات، خلي الأوضة ضلمة وباردة وهادية، واتعرض لضوء النهار الصبح واتحرك في يومك. لو الأرق مستمر وبيأثر على يومك، راجع طبيب.' + DISCLAIMER;
}
if (has(t, ['اكل صحي', 'نظام غذائي', 'اكل متوازن', 'وجبه صحيه'])) {
return 'قاعدة الطبق المتوازن: نص الطبق خضار وفاكهة، وربع بروتين (فراخ/سمك/بيض/بقوليات)، وربع نشويات كاملة (رز بني/عيش بلدي/بطاطس)، مع دهون صحية بكمية صغيرة ومية كفاية. قلّل السكر والمشروبات الغازية والأكل المصنع على قد ما تقدر.' + DISCLAIMER;
}
if (has(t, ['خطواتي', 'كام خطوه', 'هدف خطوات'])) {
return 'هدف عام شائع هو الاقتراب من 7,000-10,000 خطوة يوميًا حسب قدرتك، وابدأ من مستواك الحالي وزوّد تدريجيًا. أي حركة زيادة عن قعدتك الطويلة مفيدة لصحتك.' + DISCLAIMER;
}
if (has(t, ['متوتر', 'عندي قلق', 'ضغط نفسي', 'مخنوق'])) {
return 'خد نفس عميق وبطيء كام مرة، واتمشى شوية في الهوا، وقلّل الكافيين، واكتب اللي مضايقك وقسّمه لخطوات صغيرة، وكلم شخص تثق فيه. لو القلق أو الضغط مستمر وبيأثر على نومك وشغلك، الدعم النفسي المتخصص بيفرق جدًا ومتترددش تطلبه.';
}
if (has(t, ['مساعد صحه', 'صحتي ولياقتي', 'نصايح صحيه'])) {
return 'أقدر أساعدك بمعلومات عامة: «سعراتي وزني 70 طولي 175 عمري 30»، «اشرب ميه قد ايه وزني 70»، «خطة تمرين للمبتدئين»، «أكل صحي»، «تحسين النوم».' + DISCLAIMER;
}
return null;
}
function finance(raw, t, session) {
if (!session) session = {};
var exp = t.match(/سجل مصروف\s+(\d[\d,]*(?:\.\d+)?)\s*(?:جنيه)?\s*(.*)$/);
if (exp) {
var amt = parseFloat(exp[1].replace(/,/g, ''));
var cat = (exp[2] || 'عام').trim() || 'عام';
session.expenses = session.expenses || [];
session.expenses.push({ amount: amt, cat: cat });
var total = session.expenses.reduce(function (s, e) { return s + e.amount; }, 0);
return 'سجلت مصروف ' + fmt(amt) + ' جنيه (' + cat + '). مجموع مصاريفك المسجلة في الجلسة: ' + fmt(total) + ' جنيه. قول «مصاريفي» لعرضها بالتفصيل.';
}
if (has(t, ['مصاريفي كام', 'عرض مصاريفي', 'مصاريفي المسجله']) || t === 'مصاريفي') {
if (!session.expenses || !session.expenses.length) return 'لسه مسجلتش مصاريف. جرّب: «سجل مصروف 200 أكل».';
var byCat = {};
session.expenses.forEach(function (e) { byCat[e.cat] = (byCat[e.cat] || 0) + e.amount; });
var lines = Object.keys(byCat).map(function (c) { return '• ' + c + ': ' + fmt(byCat[c]) + ' جنيه'; });
var tot = session.expenses.reduce(function (s, e) { return s + e.amount; }, 0);
return 'مصاريفك المسجلة:\n' + lines.join('\n') + '\nالمجموع: ' + fmt(tot) + ' جنيه.';
}
if (has(t, ['ميزانيتي', 'نظم ميزانيتي', 'ميزانيه شهريه'])) {
var income = amountAfter(t, ['دخلي', 'الدخل', 'مرتبي', 'راتبي']);
var expenses = amountAfter(t, ['مصاريفي', 'مصروفاتي', 'المصاريف']);
if (!income) return 'قولي دخلك الشهري ومصاريفك التقريبية وأنا أنظم لك الميزانية. مثال: «ميزانيتي دخلي 10000 ومصاريفي 7000».';
var needs = income * 0.5, wants = income * 0.3, save = income * 0.2;
var out = 'ميزانية مقترحة بدخل ' + fmt(income) + ' جنيه (قاعدة 50/30/20):\n• احتياجات أساسية: ' + fmt(needs) + '\n• رغبات وترفيه: ' + fmt(wants) + '\n• ادخار وسداد ديون: ' + fmt(save);
if (expenses) {
var left = income - expenses;
out += '\nمصاريفك الحالية ' + fmt(expenses) + '، فالمتبقي ' + fmt(left) + ' جنيه (' + fmt(Math.round(left / income * 1000) / 10) + '% من دخلك).';
out += left >= save ? ' ممتاز، انت فوق هدف الادخار المقترح.' : ' حاول تقرّب الادخار من ' + fmt(save) + ' بتقليل بند غير أساسي.';
}
return out + '\nدي قاعدة إرشادية عامة، عدّلها حسب ظروفك.';
}
if (has(t, ['اوفر', 'ادخر', 'هدف ادخار', 'اجمع مبلغ']) && !has(t, ['نمو ادخاري', 'فايده مركبه', 'عائد سنوي', 'ايهما', 'ايهم', 'انهي اوفر', 'مين اوفر'])) {
var goal = amountAfter(t, ['اوفر', 'ادخر', 'اجمع', 'هدف']);
var months = amountAfter(t, ['في', 'خلال', 'علي']);
var yearsM = t.match(/(\d+(?:\.\d+)?)\s*(?:سنه|سنين|عام)/);
if (yearsM) months = parseFloat(yearsM[1]) * 12;
else if (has(t, ['سنتين'])) months = 24;
else if (has(t, ['سنه واحده', 'في سنه'])) months = 12;
var have = amountAfter(t, ['معايا', 'عندي', 'حوشت']) || 0;
if (!goal || !months) return 'قولي عايز توفر كام وفي قد ايه. مثال: «عايز اوفر 60000 في 12 شهر» أو «ادخر 100 ألف في سنتين ومعايا 20000».';
var remaining = Math.max(0, goal - have);
return 'عشان توصل لـ' + fmt(goal) + ' جنيه في ' + fmt(months) + ' شهر' +
(have ? ' وانت معاك ' + fmt(have) : '') + '، محتاج تحوش حوالي ' + fmt(Math.ceil(remaining / months)) +
' جنيه كل شهر. ابدأ من أول الشهر وحطهم في مكان منفصل عشان متصرفهمش.';
}
if (has(t, ['صندوق طوارئ', 'طوارئ ماليه'])) {
var me = amountAfter(t, ['مصاريفي', 'مصروفاتي', 'بصرف']);
if (!me) return 'صندوق الطوارئ هدفه يغطي 3 لـ6 شهور من مصاريفك الأساسية. قولي مصاريفك الشهرية وأحسبه لك: «صندوق طوارئ مصاريفي 8000».';
return 'بمصاريف شهرية ' + fmt(me) + ' جنيه، صندوق طوارئ مناسب من ' + fmt(me * 3) + ' لـ' + fmt(me * 6) +
' جنيه (3 لـ6 شهور). ابدأ بهدف شهر واحد وكبّره تدريجيًا، وخليه في مكان سهل الوصول وآمن.';
}
if (has(t, ['اسدد دين', 'سداد دين', 'عليا دين', 'علي دين'])) {
var debt = amountAfter(t, ['دين', 'عليا', 'علي']);
var pay = amountAfter(t, ['بدفع', 'ادفع', 'قسطي']);
if (!debt || !pay) return 'قولي الدين كام وبتدفع كام شهريًا. مثال: «عليا دين 20000 وبدفع 2000 شهريًا».';
return 'بدين ' + fmt(debt) + ' جنيه ودفعة شهرية ' + fmt(pay) + '، هتخلص في حوالي ' + fmt(Math.ceil(debt / pay)) +
' شهر من غير فوائد. لو فيه فايدة، أي زيادة في الدفعة بتقلل المدة والتكلفة، وابدأ بأعلى فايدة الأول.';
}
if (has(t, ['نمو ادخاري', 'فايده مركبه', 'عائد سنوي'])) {
var monthly = amountAfter(t, ['شهريا', 'كل شهر', 'ادخر', 'اوفر']);
var yrs = amountAfter(t, ['سنين', 'سنه', 'لمده']);
var rate = amountAfter(t, ['عائد', 'فايده', 'بنسبه']);
if (!monthly || !yrs || rate === null) return 'مثال: «نمو ادخاري ادخر 1000 شهريًا لمدة 10 سنين بعائد 10%».';
var r = rate / 100 / 12, n = yrs * 12;
var fv = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r);
return 'لو حوشت ' + fmt(monthly) + ' جنيه شهريًا لمدة ' + fmt(yrs) + ' سنة بعائد سنوي افتراضي ' + fmt(rate) +
'%، المبلغ التقريبي ' + fmt(Math.round(fv)) + ' جنيه (منهم ' + fmt(monthly * n) + ' من جيبك).' +
'\nده حساب تعليمي بعائد افتراضي مش مضمون، ومش نصيحة استثمار؛ العوائد الحقيقية بتتغير وفيها مخاطرة.';
}
if (has(t, ['مساعد مال', 'نصايح ماليه', 'انظم فلوسي', 'اداره فلوسي'])) {
return 'أقدر أساعدك في: «ميزانيتي دخلي 10000 ومصاريفي 7000»، «عايز اوفر 60000 في 12 شهر»، «صندوق طوارئ مصاريفي 8000»، «سجل مصروف 200 أكل» ثم «مصاريفي»، و«عليا دين 20000 وبدفع 2000».';
}
return null;
}
function detect(raw, session, rng) {
var t = norm(raw);
rng = rng || Math.random;
return games(raw, t, session, rng) || health(raw, t) || finance(raw, t, session) || null;
}
function isLifeRequest(raw, session) {
if (session && session.game) return true;
var t = norm(raw);
return has(t, ['لعبه', 'العب', 'سؤال ذكاء', 'سعراتي', 'ميزانيتي', 'ادخر', 'مصروف', 'صندوق طوارئ']) || (has(t, ['اوفر']) && !has(t, ['ايهما', 'ايهم', 'انهي اوفر', 'مين اوفر']));
}
return { detect: detect, isLifeRequest: isLifeRequest, _games: games, _health: health, _finance: finance };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioBusiness = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var r = Math.round(n * 100) / 100;
var parts = String(r).split('.');
parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
return parts.join('.');
}
function amountAfter(t, keys) {
for (var i = 0; i < keys.length; i++) {
var k = norm(keys[i]);
var idx = t.indexOf(k);
if (idx === -1) continue;
var rest = t.slice(idx + k.length);
var m = rest.match(/(\d[\d,]*(?:\.\d+)?)\s*(الف|الاف|مليون)?/);
if (m) {
var v = parseFloat(m[1].replace(/,/g, ''));
if (m[2] === 'الف' || m[2] === 'الاف') v *= 1000;
if (m[2] === 'مليون') v *= 1000000;
return v;
}
}
return null;
}
function budgetOf(t) {
var b = amountAfter(t, ['ميزانيتي', 'ميزانيه', 'راس مال', 'راس المال', 'معايا مبلغ', 'معايا', 'عندي مبلغ', 'بمبلغ', 'حدود']);
if (b) return b;
var m = t.match(/(\d[\d,]*(?:\.\d+)?)\s*(الف|الاف|مليون)?\s*(جنيه|ريال|درهم|دولار)/);
if (m) {
var v = parseFloat(m[1].replace(/,/g, ''));
if (m[2] === 'الف' || m[2] === 'الاف') v *= 1000;
if (m[2] === 'مليون') v *= 1000000;
return v;
}
return null;
}
var DISCLAIMER = '\n⚠️ دي أفكار وحسابات تعليمية تقريبية، مش وعد بربح ولا نصيحة استثمار شخصية؛ أي مشروع فيه مخاطرة، فادرس السوق والتكاليف والتراخيص في بلدك قبل ما تصرف مبلغ كبير، وابدأ صغير واختبر الطلب الأول.';
var FIELDS = [
{ id: 'clothes', name: 'الملابس والأزياء', keys: ['ملابس', 'هدوم', 'ازياء', 'تيشيرت', 'فساتين', 'عبايات', 'احذيه', 'براند ملابس'],
audience: 'شباب وبنات بيدوروا على ستايل عملي وسعر مناسب، خصوصًا على إنستجرام وتيك توك',
channels: 'إنستجرام وتيك توك (فيديوهات لبس وتنسيق)، وواتساب للطلبات',
roots: ['خيط', 'نسيج', 'إطلالة', 'ستايل', 'قماشة', 'لمسة', 'ذوق', 'مودة'],
ideas: [
{ n: 'بيع قطع مختارة أونلاين من غير محل', d: 'تشتري كمية صغيرة من موديلات مطلوبة وتصورها كويس وتبيع من صفحة، وتكبر حسب الطلب.', level: 1 },
{ n: 'طباعة تصميمات على تيشيرتات عند الطلب', d: 'تصميمات عربية/مضحكة/مناسبات، والطباعة عند الطلب تقلل المخزون الراكد.', level: 1 },
{ n: 'تعديل وتفصيل بسيط (خياطة منزلية)', d: 'تقصير وتضييق وتعديلات سريعة للحي، خدمة عليها طلب ثابت وتكلفتها ماكينة وخامات بسيطة.', level: 1 },
{ n: 'براند ملابس صغير بهوية واضحة', d: 'قطع أساسية بخامة كويسة ومقاسات مظبوطة، تبدأ بموديلين أو ثلاثة بس وتختبرهم قبل التوسع.', level: 2 },
{ n: 'محل ملابس في منطقة حيوية', d: 'محتاج إيجار ومخزون وتشغيل، فادرس حركة الشارع والمنافسين كويس قبل أي عقد.', level: 3 },
] },
{ id: 'food', name: 'الأكل والمطاعم', keys: ['اكل', 'مطعم', 'مطاعم', 'حلويات', 'مخبوزات', 'قهوه', 'كافيه', 'عصير', 'وجبات', 'طبخ'],
audience: 'أهالي وموظفين وطلبة بيدوروا على أكل نضيف وسريع بسعر معقول',
channels: 'فيسبوك وواتساب للطلبات، وتيك توك لفيديوهات التحضير، وتطبيقات التوصيل لو متاحة',
roots: ['لقمة', 'طعم', 'نكهة', 'بيت الأكل', 'سفرة', 'مزاج', 'حلو وحادق', 'مطبخ'],
ideas: [
{ n: 'أكل بيتي بالطلب المسبق', d: 'منيو صغير لأيام محددة وحجز قبلها بيوم، فتقلل الهدر ومتحتاجش محل.', level: 1 },
{ n: 'حلويات ومخبوزات للمناسبات', d: 'كيك وكوكيز وحلويات شرقية بطلبات مسبقة وصور حلوة، وتبدأ من مطبخ البيت بترخيص مناسب.', level: 1 },
{ n: 'عربية/كشك قهوة ومشروبات', d: 'قهوة مختصة أو عصائر في مكان فيه حركة، مع دراسة الموقع والتصاريح الأول.', level: 2 },
{ n: 'وجبات صحية أسبوعية بالاشتراك', d: 'باقات أسبوعية لموظفين ورياضيين، والتخطيط المسبق يقلل تكلفة الخامات.', level: 2 },
{ n: 'مطعم صغير بمنيو متخصص', d: 'صنف واحد متقن بدل منيو طويل، بس محتاج موقع وتجهيزات وتراخيص فادرسها بجدية.', level: 3 },
] },
{ id: 'tech', name: 'التقنية والبرمجة', keys: ['تقنيه', 'برمجه', 'تطبيقات', 'مواقع', 'سوفت وير', 'ذكاء اصطناعي', 'كمبيوتر', 'موبايل'],
audience: 'أصحاب مشاريع صغيرة محتاجين حضور أونلاين، وطلبة وخريجين بيتعلموا مهارات',
channels: 'لينكدإن وفيسبوك للخدمات، ويوتيوب وتيك توك للمحتوى التعليمي',
roots: ['كود', 'بيكسل', 'نقطة', 'سحابة', 'منصة', 'رقمي', 'تك', 'وصل'],
ideas: [
{ n: 'خدمات مواقع وصفحات هبوط للمحلات', d: 'موقع بسيط سريع لكل محل أو عيادة، بباقات واضحة وصيانة شهرية اختيارية.', level: 1 },
{ n: 'إدارة صفحات وحجز أونلاين لنشاط صغير', d: 'تنظيم الرسائل والحجوزات والردود الجاهزة لمطاعم وعيادات وصالونات.', level: 1 },
{ n: 'منتج رقمي صغير (قوالب/أدوات)', d: 'قوالب إكسل أو تصميم أو أداة تحل مشكلة محددة، وتتباع مرات كتير من غير مخزون.', level: 1 },
{ n: 'دورات أو ورش قصيرة أونلاين', d: 'مهارة واحدة عملية في جلسات مباشرة صغيرة، وتبدأ بمجموعة تجريبية.', level: 2 },
{ n: 'تطبيق متخصص لفئة محددة', d: 'مشكلة ضيقة لجمهور واضح، وابدأ بنسخة أولية بسيطة واختبرها مع مستخدمين حقيقيين قبل الصرف الكبير.', level: 3 },
] },
{ id: 'beauty', name: 'التجميل والعناية', keys: ['تجميل', 'مكياج', 'ميكب', 'عنايه بالبشره', 'عطور', 'صالون', 'كوافير', 'شعر'],
audience: 'بنات وسيدات بيهتموا بالعناية والمظهر وبيتابعوا تجارب وريفيوهات',
channels: 'إنستجرام وتيك توك (قبل/بعد وتجارب صادقة)، وواتساب للحجز',
roots: ['لمعة', 'جمال', 'وردة', 'نضارة', 'عطر', 'مراية', 'دلع', 'إشراقة'],
ideas: [
{ n: 'منتجات عناية مختارة أونلاين', d: 'منتجات أصلية من مصادر موثوقة مع شرح استخدام صادق، من غير وعود علاجية.', level: 1 },
{ n: 'خدمات تجميل منزلية بالحجز', d: 'ميكب مناسبات أو عناية شعر في بيت العميلة، بأدوات نضيفة وتعقيم واضح.', level: 1 },
{ n: 'عطور وزيوت عطرية بتعبئة أنيقة', d: 'روائح مختارة بعينات صغيرة للتجربة، واهتم بثبات الجودة والتغليف.', level: 2 },
{ n: 'صالون صغير متخصص', d: 'خدمة أو اتنين متقنين بدل كل حاجة، وموقع وحجز منظم يفرقوا جدًا.', level: 3 },
] },
{ id: 'education', name: 'التعليم والتدريب', keys: ['تعليم', 'دروس', 'كورسات', 'تدريب', 'مذاكره', 'لغات', 'انجليزي', 'تحفيظ'],
audience: 'طلبة وأولياء أمور بيدوروا على شرح مبسط ومتابعة منتظمة',
channels: 'يوتيوب وتيك توك لدروس قصيرة، وواتساب/تيليجرام للمتابعة',
roots: ['نور', 'فهم', 'خطوة', 'مفتاح', 'عبقري', 'أساس', 'تفوق', 'بوصلة'],
ideas: [
{ n: 'دروس أونلاين لمجموعات صغيرة', d: 'مادة واحدة ومرحلة واحدة، بحصص مباشرة وواجبات ومتابعة لولي الأمر.', level: 1 },
{ n: 'ملخصات وبنوك أسئلة منظمة', d: 'ملفات مرتبة بأسلوبك الخاص (مش منسوخة) تتباع بسعر صغير لعدد كبير.', level: 1 },
{ n: 'تأسيس لغة للأطفال باللعب', d: 'جلسات قصيرة تفاعلية وأنشطة، والأهالي بيقدروا المتابعة والتقارير.', level: 1 },
{ n: 'مركز دروس صغير', d: 'يحتاج مكان ومدرسين وجداول، فابدأ بمجموعات أونلاين الأول واثبت الطلب.', level: 3 },
] },
{ id: 'handmade', name: 'الحرف والمنتجات اليدوية', keys: ['حرف يدويه', 'هاند ميد', 'اكسسوارات', 'شموع', 'ريزن', 'كروشيه', 'هدايا', 'خشب'],
audience: 'ناس بتحب الهدايا المميزة والقطع اللي مش موجودة في كل مكان',
channels: 'إنستجرام وتيك توك (فيديوهات الصنع)، وفيسبوك للطلبات',
roots: ['صنعة', 'إيد', 'حرفة', 'لمسة يد', 'خيوط', 'ورشة', 'أصالة', 'فن'],
ideas: [
{ n: 'هدايا مخصصة بالاسم', d: 'قطع بسيطة تتخصص باسم أو تاريخ، وقيمتها في التخصيص مش الخامة بس.', level: 1 },
{ n: 'شموع أو صابون طبيعي بتغليف حلو', d: 'روائح وألوان محدودة ومتقنة، وعينات صغيرة للتجربة.', level: 1 },
{ n: 'إكسسوارات هاند ميد', d: 'تشكيلة صغيرة بهوية واحدة وصور واضحة على يد أو خلفية بسيطة.', level: 1 },
{ n: 'ورش تعليم حرفة للمبتدئين', d: 'ورشة يوم واحد بخامات جاهزة، وتبيع المنتج والتعليم معًا.', level: 2 },
] },
{ id: 'home', name: 'المنزل والديكور', keys: ['ديكور', 'اثاث', 'منزل', 'مفروشات', 'تنظيم', 'مطبخ منزلي', 'ادوات منزليه'],
audience: 'أسر وعرسان بيجهزوا أو بيجددوا بيتهم بميزانية محسوبة',
channels: 'إنستجرام وفيسبوك (قبل/بعد)، وتيك توك لحيل التنظيم',
roots: ['بيت', 'ركن', 'دفا', 'ترتيب', 'سكن', 'حياة', 'زوايا', 'عمارة'],
ideas: [
{ n: 'منتجات تنظيم وحلول مساحات صغيرة', d: 'قطع عملية تحل مشكلة واضحة، وفيديو قبل/بعد يبيع الفكرة بسرعة.', level: 1 },
{ n: 'تنسيق وديكور مناسبات صغيرة', d: 'أعياد ميلاد وخطوبات بثيمات جاهزة، وتبدأ بعدة قابلة لإعادة الاستخدام.', level: 2 },
{ n: 'مفروشات وستائر بالطلب', d: 'قياس وتركيب وخامات بعينات، والسمعة في المواعيد والدقة.', level: 2 },
{ n: 'محل أدوات منزلية متخصص', d: 'تشكيلة مركزة في حي سكني، مع حساب الإيجار والمخزون بعناية.', level: 3 },
] },
{ id: 'kids', name: 'الأطفال والأمهات', keys: ['اطفال', 'العاب اطفال', 'بيبي', 'امهات', 'رضع'],
audience: 'أمهات بيدوروا على أمان وجودة وسعر مناسب، وبيثقوا في تجارب أمهات زيهم',
channels: 'فيسبوك وإنستجرام، ومجموعات الأمهات باحترام قواعدها',
roots: ['صغير', 'براءة', 'لعب', 'حضن', 'نجمة صغيرة', 'مرح', 'أمان', 'طفولة'],
ideas: [
{ n: 'ألعاب تعليمية مختارة حسب السن', d: 'تصنيف واضح بالعمر والمهارة، ومحتوى يساعد الأم تختار صح.', level: 1 },
{ n: 'ملابس أطفال قطنية أساسية', d: 'قطع يومية مريحة بمقاسات مظبوطة وسياسة تبديل واضحة.', level: 2 },
{ n: 'أنشطة وكتب تلوين من تصميمك', d: 'ملفات أو مطبوعات بسيطة بأنشطة مناسبة للسن.', level: 1 },
{ n: 'حضانة أو مركز أنشطة', d: 'مسؤولية وتراخيص وسلامة قبل أي حاجة، ودراسة جدوى جدية لازمة.', level: 3 },
] },
{ id: 'sport', name: 'الرياضة واللياقة', keys: ['رياضه', 'جيم', 'لياقه', 'كوره', 'فتنس', 'مكملات'],
audience: 'شباب عايزين يبدأوا رياضة من غير تعقيد، وناس بتدور على متابعة والتزام',
channels: 'تيك توك وإنستجرام (تمارين قصيرة)، وواتساب للمتابعة',
roots: ['قوة', 'نشاط', 'حركة', 'بطل', 'طاقة', 'لياقة', 'انطلاق', 'عضلة'],
ideas: [
{ n: 'تدريب أونلاين ومتابعة أسبوعية', d: 'خطط بسيطة للمبتدئين ومتابعة بالصور والقياسات، من غير وعود نتائج سريعة.', level: 1 },
{ n: 'أدوات رياضية منزلية مختارة', d: 'حبال مقاومة وأوزان خفيفة مع فيديوهات استخدام آمن.', level: 1 },
{ n: 'ملابس رياضية عملية', d: 'خامات مريحة ومقاسات حقيقية، وصور أثناء الحركة مش بس على الشماعة.', level: 2 },
{ n: 'صالة رياضية صغيرة', d: 'تجهيزات وإيجار ومدربين، فاحسب نقطة التعادل قبل التوقيع.', level: 3 },
] },
{ id: 'services', name: 'خدمات عامة', keys: ['خدمات', 'صيانه', 'تنظيف', 'نقل', 'تصوير', 'مونتاج', 'تصميم', 'تسويق'],
audience: 'أفراد ومحلات محتاجين خدمة موثوقة في معادها وبسعر واضح',
channels: 'فيسبوك وجوجل (تقييمات)، وواتساب للحجز والمتابعة',
roots: ['إنجاز', 'سرعة', 'ثقة', 'خدمة', 'حل', 'جاهز', 'معاك', 'تمام'],
ideas: [
{ n: 'خدمة متخصصة واحدة بإتقان (تصميم/مونتاج/تصوير منتجات)', d: 'باقات وأسعار واضحة وأمثلة شغل حقيقية، وتبدأ من غير محل.', level: 1 },
{ n: 'صيانة منزلية بالحجز (سباكة/كهربا/تكييف)', d: 'مواعيد دقيقة وضمان مكتوب على الشغل، والسمعة هي رأس المال.', level: 2 },
{ n: 'تنظيف منازل ومكاتب بفرق صغيرة', d: 'باقات بالساعة أو الزيارة وأدواتك الخاصة، مع تأمين وفحص للعاملين.', level: 2 },
{ n: 'إدارة سوشيال ميديا لمحلات صغيرة', d: 'محتوى وتصميم ورد على الرسائل بباقة شهرية، وابدأ بعميلين أو ثلاثة.', level: 1 },
] },
{ id: 'ecommerce', name: 'التجارة الإلكترونية', keys: ['تجاره الكترونيه', 'متجر الكتروني', 'بيع اونلاين', 'دروب شيبينج', 'دروبشيبينج', 'امازون', 'شوبيفاي'],
audience: 'متسوقين أونلاين بيدوروا على منتج يحل مشكلة وسعر وشحن واضحين',
channels: 'تيك توك وإنستجرام للمنتج، وفيسبوك للإعلانات، وواتساب لإتمام الطلب',
roots: ['سوق', 'متجر', 'طلب', 'وصلني', 'عرض', 'شحن', 'بازار', 'كليك'],
ideas: [
{ n: 'منتج واحد يحل مشكلة واضحة', d: 'اختبر منتجًا واحدًا بفيديو استخدام حقيقي، ولو الطلب ضعيف غيّر بسرعة قبل ما تخزن كتير.', level: 1 },
{ n: 'متجر متخصص في فئة ضيقة', d: 'فئة واحدة (تنظيم مطبخ مثلًا) بمنتجات مكملة لبعضها بدل متجر عام.', level: 2 },
{ n: 'بيع بالعمولة لمنتجات غيرك', d: 'تسويق منتجات موثوقة مقابل عمولة، بشرط الشفافية وعدم المبالغة في الوصف.', level: 1 },
{ n: 'براند خاص بتغليف وهوية', d: 'منتج معروف بجودة ثابتة وتغليف يليق، ويحتاج اختبار عينات ومورد موثوق.', level: 3 },
] },
];
function findField(t) {
for (var i = 0; i < FIELDS.length; i++) {
if (has(t, FIELDS[i].keys)) return FIELDS[i];
}
return null;
}
function fieldNameFromRaw(raw) {
var m = String(raw || '').match(/مجال\s+([^،.؟?\n]+)/);
if (!m) return null;
var s = m[1].replace(/\s*(بميزانية|بميزانيه|ومعايا|معايا|بمبلغ).*$/, '').trim();
return s && s.length <= 40 ? s : null;
}
function subjectFromRaw(raw) {
var s = String(raw || '');
var patterns = [
/(?:منتج|خدمة|خدمه)\s*[:：]\s*([^،.؟?\n]+)/,
/(?:إعلان|اعلان|منشورات|بوستات|منشور|بوست|خطة تسويق|خطه تسويق|خطة عمل|خطه عمل)\s+(?:عن|لـ|لمنتج|لخدمة|لخدمه|ل)?\s*([^،.؟?\n]+)/,
/(?:أبيع|ابيع|ببيع|عندي|أقدم|اقدم)\s+([^،.؟?\n]+)/,
];
for (var i = 0; i < patterns.length; i++) {
var m = s.match(patterns[i]);
if (!m) continue;
var out = m[1]
.replace(/\s*(مميزات[هها]?|بسعر|سعره|سعرها|على فيسبوك|على انستجرام|على إنستجرام|على تيك توك|في مجال|بميزانية|بميزانيه).*$/, '')
.replace(/^(منتج|خدمة|خدمه)\s+/, '')
.trim();
if (out && out.length <= 70 && !/^(منتجي|خدمتي|مشروعي|منتج|خدمة|خدمه)$/.test(out)) return out;
}
return null;
}
function featuresFromRaw(raw) {
var m = String(raw || '').match(/مميزات[هها]?\s*[:：]?\s*([^.؟?\n]+)/);
if (!m) return [];
return m[1].split(/[،,]/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 5);
}
function ideas(raw, t) {
var field = findField(t);
var budget = budgetOf(t);
var customField = field ? null : fieldNameFromRaw(raw);
var maxLevel = !budget ? 3 : budget <= 15000 ? 1 : budget <= 80000 ? 2 : 3;
var lines = [];
if (has(t, ['ربح مضمون', 'ربحه مضمون', 'يضمن الربح', 'مكسب مضمون', 'مكسبه مضمون', 'فلوس بسرعه من غير مجهود'])) {
lines.push('بصراحة: مفيش مشروع ربحه مضمون، وأي حد يعدك بكده خليك حذر منه. اللي أقدر أعمله أديلك أفكار تختبرها صغير وتقيس الطلب قبل ما تكبر.');
}
var list, title;
if (field) {
title = '💡 أفكار مشاريع في ' + field.name + (budget ? ' بميزانية تقريبية ' + fmt(budget) : '');
list = field.ideas.filter(function (x) { return x.level <= maxLevel; });
if (!list.length) list = field.ideas.slice(0, 2);
} else {
title = '💡 أفكار مشاريع' + (customField ? ' في مجال ' + customField : '') + (budget ? ' بميزانية تقريبية ' + fmt(budget) : '');
list = [
{ n: 'خدمة بمهارة عندك أصلًا', d: 'تصميم، كتابة، مونتاج، تدريس، صيانة... ابدأ بعميل واحد وسعر واضح وخد تقييمات.', level: 1 },
{ n: 'منتج صغير يحل مشكلة يومية', d: 'اختبره بكمية قليلة وفيديو استخدام، وقيس الطلب قبل التخزين الكبير.', level: 1 },
{ n: 'محتوى متخصص + منتج أو خدمة', d: 'محتوى مفيد في مجال واحد يبني ثقة، وبعدين قدم خدمة أو منتج مرتبط بيه.', level: 1 },
{ n: 'إعادة بيع/وساطة بشفافية', d: 'تسويق منتجات موثوقة بعمولة أو هامش واضح، من غير وصف مضلل.', level: 1 },
{ n: 'نشاط محلي متخصص', d: 'خدمة ناقصة في حيّك بسعر ومواعيد واضحة، وابدأ بالحجز قبل الإيجار.', level: 2 },
].filter(function (x) { return x.level <= maxLevel; });
}
lines.push(title + ':');
list.forEach(function (x, i) {
lines.push((i + 1) + ') ' + x.n + ' — ' + x.d);
});
lines.push('خطوات بداية آمنة: 1) اتكلم مع 10 عملاء محتملين واسمع مشكلتهم. 2) اعمل نسخة صغيرة واختبر البيع فعليًا. 3) احسب كل التكاليف (خامات، شحن، إعلانات، وقتك). 4) لو الطلب ثابت، كبّر تدريجيًا.');
if (!field && !customField) lines.push('قولي المجال اللي بتحبه أو عندك خبرة فيه (ملابس، أكل، تقنية...) وميزانيتك التقريبية، وأرتب لك أفكار أدق.');
if (budget && maxLevel === 1) lines.push('بميزانية صغيرة ركّز على اللي من غير محل ومن غير مخزون كبير، وخلي جزء احتياطي للإعلانات والشحن.');
return lines.join('\n') + DISCLAIMER;
}
function marketingPlan(raw, t) {
var field = findField(t);
var subject = subjectFromRaw(raw);
var budget = budgetOf(t);
var name = subject || (field ? 'مشروعك في ' + field.name : 'مشروعك');
var audience = field ? field.audience : 'حدد شريحة واحدة واضحة الأول (سن، مكان، مشكلة بيحلها منتجك) بدل ما تخاطب الكل';
var channels = field ? field.channels : 'قناة واحدة أساسية تتقنها (فيسبوك أو إنستجرام أو تيك توك) + واتساب للطلبات';
var lines = [
'📣 خطة تسويق بسيطة لـ' + name + ' (30 يوم):',
'• الجمهور المستهدف: ' + audience + '.',
'• الرسالة الأساسية: جملة واحدة تقول بتقدم إيه، لمين، وإيه الميزة الحقيقية (من غير مبالغة أو وعود مش مؤكدة).',
'• القنوات: ' + channels + '.',
'الأسبوع 1 — التجهيز: صور/فيديوهات واضحة للمنتج أثناء الاستخدام، سعر وشحن وسياسة استبدال مكتوبين، وردود جاهزة للأسئلة المتكررة.',
'الأسبوع 2 — المحتوى: 5 منشورات (مشكلة وحل، طريقة استخدام، كواليس، رأي عميل حقيقي بإذنه، عرض أو سؤال للجمهور).',
'الأسبوع 3 — الاختبار: جرّب إعلانًا صغيرًا أو تعاونًا مع صفحة صغيرة، وقيس تكلفة كل طلب فعلي مش بس اللايكات.',
'الأسبوع 4 — التحسين: كرر اللي جاب طلبات، ووقف اللي ما جابش، واطلب تقييمات من اللي اشتروا واعرضها بصدق.',
'أرقام تتابعها: عدد الرسائل، نسبة اللي بيكملوا الشراء، تكلفة جلب العميل، ومتوسط قيمة الطلب. لو تكلفة العميل أعلى من هامش ربحك، غيّر الرسالة أو السعر أو الجمهور قبل ما تزود الصرف.',
];
if (budget) {
lines.push('تقسيم مقترح لميزانية تسويق ' + fmt(budget) + ': اختبار إعلانات ' + fmt(budget * 0.4) +
'، تصوير وتصميم ' + fmt(budget * 0.25) + '، عينات/عروض تجريبية ' + fmt(budget * 0.2) +
'، أدوات واحتياطي ' + fmt(budget * 0.15) + '. ابدأ بجزء صغير من بند الإعلانات الأول وقيس النتيجة.');
}
lines.push('تحب أكتب لك منشورات جاهزة أو إعلانًا للمنتج نفسه؟ قولي اسمه ومميزاته الحقيقية وسعره لو حابب يظهر.');
return lines.join('\n') + DISCLAIMER;
}
function adCopy(raw, t) {
var subject = subjectFromRaw(raw);
var feats = featuresFromRaw(raw);
var price = amountAfter(t, ['بسعر', 'سعره', 'سعرها', 'السعر']);
if (!subject) {
return 'أكتب لك إعلان جاهز، بس قولي اسم المنتج أو الخدمة ومميزاته الحقيقية. مثال: «اكتب إعلان عن تيشيرت قطن مميزاته خامة تقيلة ومقاسات من M لـXXL بسعر 350».';
}
var featText = feats.length ? feats.join('، ') : '[اكتب هنا أهم ميزة حقيقية]';
var priceText = price ? 'بسعر ' + fmt(price) + ' بس' : '[حط السعر هنا لو حابب يظهر]';
var lines = [
'✍️ 3 صيغ إعلان لـ«' + subject + '» اختار اللي يناسبك:',
'',
'1) المباشر:',
'«' + subject + ' وصل! ' + featText + '. ' + priceText + '، والطلب برسالة واحدة. ابعتلنا دلوقتي وهنرد عليك بسرعة.»',
'',
'2) المشكلة والحل:',
'«زهقت من الحلول اللي ما بتكملش؟ جرّب ' + subject + ': ' + featText + '. اطلب النهارده وجرّب بنفسك، ولو عندك سؤال احنا موجودين.»',
'',
'3) القصير للسوشيال ميديا:',
'«' + subject + ' ✨ ' + featText + ' — ' + priceText + '. الكمية محدودة، احجز بتاعك في رسالة 📩»',
'',
'نصيحة: حط صورة أو فيديو حقيقي للمنتج وهو بيُستخدم، واكتب الشحن وطريقة الدفع وسياسة الاستبدال بوضوح. وما تكتبش ميزة أو نتيجة مش متأكد منها، الصدق بيبني عملاء بيرجعوا تاني.',
];
return lines.join('\n');
}
function brandNames(raw, t) {
var field = findField(t);
var customField = field ? null : fieldNameFromRaw(raw);
var baseM = String(raw || '').match(/(?:باسم|كلمة|كلمه|فيه اسم|يحتوي على)\s+([^\s،.؟?]+)/);
var roots = field ? field.roots.slice() : ['نور', 'باب', 'ركن', 'لمسة', 'أصل', 'ذوق', 'خطوة', 'بيت'];
if (baseM) roots.unshift(baseM[1].trim());
var suffixes = ['', ' ستور', ' هاوس', ' برو', ' بلس', ' زون', ' لاب', ' ماركت'];
var names = [];
for (var i = 0; i < roots.length && names.length < 10; i++) {
var cand = roots[i] + suffixes[i % suffixes.length];
if (names.indexOf(cand) === -1) names.push(cand);
}
var fieldLabel = field ? field.name : (customField || 'مجالك');
var slogans = field && field.id === 'clothes'
? ['لبسك بيحكي عنك', 'راحة تتلبس كل يوم', 'ستايلك يبدأ من هنا', 'جودة تحسها من أول لبسة', 'قطعة واحدة... إطلالات كتير', 'ذوقك، على مقاسك']
: field && field.id === 'food'
? ['طعم يرجعك لبيت جدتك', 'لقمة هنية من أول مرة', 'أكل بيتي بروح عصرية', 'نكهة تفضل فاكرها', 'سخن وطازة لحد بابك', 'مزاجك يبدأ من هنا']
: field && field.id === 'tech'
? ['تقنية تشتغل عشانك', 'حلول بسيطة لمشاكل حقيقية', 'من الفكرة للإطلاق', 'سرعة من غير تعقيد', 'شغلك أونلاين، بثقة', 'بنبني اللي يفرق']
: ['جودة تثق فيها، وخدمة تريحك', 'بنبدأ من احتياجك', 'تفاصيل صغيرة تفرق كتير', 'ثقتك هي رأس مالنا', 'حلول بسيطة، نتيجة واضحة', 'معاك خطوة بخطوة'];
var lines = ['🏷️ اقتراحات أسماء تجارية لـ' + fieldLabel + ':'];
names.forEach(function (n, i) { lines.push((i + 1) + ') ' + n); });
lines.push('', 'شعارات نصية (slogans) مقترحة:');
slogans.forEach(function (s) { lines.push('• «' + s + '»'); });
lines.push('', 'قبل ما تختار: اتأكد إن الاسم مش مستخدم كعلامة تجارية أو صفحة مشهورة في مجالك، وإنه سهل النطق والكتابة، ومتاح كاسم مستخدم على السوشيال ميديا. لو قلتلي كلمة بتحبها أو اسمك، أبني لك أسماء حواليها.');
return lines.join('\n');
}
function socialPosts(raw, t) {
var subject = subjectFromRaw(raw);
var field = findField(t);
var feats = featuresFromRaw(raw);
var name = subject || (field ? 'منتجنا في ' + field.name : 'منتجنا');
var feat = feats.length ? feats.join('، ') : 'جودة نهتم بيها في كل تفصيلة';
var platform = has(t, ['تيك توك']) ? 'تيك توك' : has(t, ['انستجرام', 'إنستجرام']) ? 'إنستجرام'
: has(t, ['فيسبوك']) ? 'فيسبوك' : has(t, ['واتساب']) ? 'واتساب' : 'السوشيال ميديا';
var tagBase = field ? '#' + field.name.replace(/[\sو]+/g, '_') : '#مشروع_صغير';
var lines = [
'📱 5 منشورات جاهزة لـ' + platform + ' عن «' + name + '»:',
'',
'1) التعريف: «أهلًا بيكم 👋 احنا بنقدم ' + name + '، وميزتنا: ' + feat + '. تابعونا عشان تشوفوا الشغل على الطبيعة.»',
'2) المشكلة والحل: «بتدور على حل عملي ومش لاقي؟ ' + name + ' معمول عشان يسهل عليك. ابعتلنا رسالة وهنشرح لك التفاصيل.»',
'3) الكواليس: «من ورا الكواليس 🎬 كده بنجهز كل طلب بعناية قبل ما يوصلك. رأيكم يهمنا، اكتبوه في تعليق.»',
'4) سؤال للجمهور: «سؤال سريع: إيه أهم حاجة بتدور عليها قبل ما تشتري؟ الجودة ولا السعر ولا سرعة التوصيل؟ شاركنا رأيك 👇»',
'5) الدعوة للطلب: «الطلب مفتوح النهارده 📩 ' + name + ' — ' + feat + '. ابعت كلمة (طلب) في رسالة وهنرد عليك بالتفاصيل والشحن.»',
'',
'هاشتاجات مقترحة: ' + tagBase + ' #دعم_المشاريع_الصغيرة #صنع_بحب',
'نصيحة نشر: صورة أو فيديو قصير حقيقي مع كل منشور، وانشر في وقت جمهورك صاحي فيه، ورد على التعليقات بسرعة وبلطف. ولو عندك رأي عميل حقيقي، انشره بإذنه بدل أي كلام تسويقي عام.',
];
return lines.join('\n');
}
function feasibility(raw, t) {
var fixed = amountAfter(t, ['تكاليف ثابته شهريه', 'تكاليف ثابته', 'التكاليف الثابته', 'مصاريف ثابته', 'مصروفات ثابته']);
var variable = amountAfter(t, ['تكلفه الوحده', 'التكلفه المتغيره للوحده', 'تكاليف متغيره للوحده', 'تكاليف متغيره', 'تكلفه المنتج', 'تكلفه كل وحده']);
var price = amountAfter(t, ['سعر بيع الوحده', 'سعر البيع', 'سعر الوحده', 'هبيع', 'ابيع الوحده']);
var units = amountAfter(t, ['عدد الوحدات المتوقعه', 'عدد الوحدات', 'مبيعات متوقعه', 'عدد المبيعات', 'ابيع شهريا', 'وحدات شهريا']);
var revenue = amountAfter(t, ['ايرادات متوقعه', 'الايرادات', 'ايرادات', 'ايراد متوقع']);
var totalCost = (fixed === null && variable === null)
? amountAfter(t, ['اجمالي التكاليف', 'التكاليف كلها', 'تكاليف المشروع', 'التكاليف', 'تكاليف'])
: null;
var startup = amountAfter(t, ['تكاليف تاسيس', 'تكلفه البدايه', 'راس مال البدايه', 'استثمار اولي']);
if (fixed === null && variable === null && price === null && revenue === null && totalCost === null) {
return 'أعملك دراسة جدوى مبسطة لو اديتني أرقامك التقريبية. مثال: «دراسة جدوى تكاليف ثابتة 10000 وتكلفة الوحدة 40 وسعر البيع 100 ومبيعات متوقعة 300 وحدة»\n' +
'أو ببساطة: «دراسة جدوى تكاليف 5000 وإيرادات 8000».\n' +
'التكاليف الثابتة: إيجار ورواتب واشتراكات كل شهر. تكلفة الوحدة: خامات وتغليف وشحن لكل قطعة.' + DISCLAIMER;
}
var lines = ['📊 دراسة جدوى مبسطة حسب أرقامك انت:'];
var net = null;
if (fixed !== null && variable !== null && price !== null) {
var margin = price - variable;
lines.push('• سعر البيع: ' + fmt(price) + '، تكلفة الوحدة: ' + fmt(variable) + '، فهامش كل وحدة: ' + fmt(margin) + ' (' + fmt(Math.round(margin / price * 1000) / 10) + '% من السعر).');
lines.push('• التكاليف الثابتة للفترة: ' + fmt(fixed) + '.');
if (margin <= 0) {
lines.push('⚠️ سعر البيع أقل من أو يساوي تكلفة الوحدة، فمفيش نقطة تعادل: كل بيعة بتخسر أو ما بتكسبش. لازم ترفع السعر أو تقلل تكلفة الوحدة قبل ما تبدأ.');
} else {
var be = Math.ceil(fixed / margin);
lines.push('• نقطة التعادل: محتاج تبيع حوالي ' + fmt(be) + ' وحدة في الفترة عشان تغطي تكاليفك الثابتة (إيراد عندها حوالي ' + fmt(be * price) + '). أي وحدة بعد كده هامشها ' + fmt(margin) + ' قبل أي مصاريف إضافية.');
if (units !== null) {
var rev = units * price;
var cost = fixed + units * variable;
net = rev - cost;
lines.push('• عند بيع ' + fmt(units) + ' وحدة: إيرادات ' + fmt(rev) + '، إجمالي تكاليف ' + fmt(cost) + '، والصافي حسب أرقامك ' + fmt(net) + (net >= 0 ? ' (هامش صافي ' + fmt(Math.round(net / rev * 1000) / 10) + '%)' : ' — يعني خسارة في السيناريو ده، راجع السعر أو التكاليف أو حجم المبيعات الواقعي') + '.');
}
}
} else if (revenue !== null && totalCost !== null) {
net = revenue - totalCost;
lines.push('• إيرادات: ' + fmt(revenue) + '، تكاليف: ' + fmt(totalCost) + '، الصافي حسب أرقامك: ' + fmt(net) +
(revenue > 0 ? ' (هامش ' + fmt(Math.round(net / revenue * 1000) / 10) + '% من الإيرادات)' : '') + '.');
lines.push('• نقطة التعادل هنا معناها إن إيراداتك لازم ما تقلش عن ' + fmt(totalCost) + ' في الفترة عشان ما تخسرش. لو اديتني سعر البيع وتكلفة الوحدة والتكاليف الثابتة، أحسبها لك بعدد الوحدات بدقة أكتر.');
} else {
lines.push('الأرقام اللي وصلتني مش كفاية لحساب كامل. اديني على الأقل: تكاليف ثابتة + تكلفة الوحدة + سعر البيع، أو تكاليف إجمالية + إيرادات متوقعة.');
return lines.join('\n') + DISCLAIMER;
}
if (startup && net !== null && net > 0) {
lines.push('• لو تكاليف التأسيس ' + fmt(startup) + ' والصافي الشهري فضل زي السيناريو ده، استردادها ياخد حوالي ' + fmt(Math.ceil(startup / net)) + ' شهر — وده افتراض حسابي مش ضمان، لأن المبيعات الحقيقية بتتغير.');
}
lines.push('جرّب سيناريو متحفظ كمان: قلّل المبيعات المتوقعة للنص وشوف الصافي، عشان قرارك يبقى على أسوأ احتمال معقول مش أحسن احتمال.');
return lines.join('\n') + DISCLAIMER;
}
function salesTips(raw, t) {
if (has(t, ['عميل غاضب', 'عميل زعلان', 'عميل بيشتكي', 'شكوي عميل', 'رد علي شكوي', 'اتعامل مع الشكاوي'])) {
return 'للتعامل مع عميل غاضب:\n' +
'1) اسمعه للآخر من غير مقاطعة، واعتذر عن التجربة حتى لو الخطأ مش منك: «حقك عليّ، خليني أصلح الموضوع».\n' +
'2) لخّص المشكلة بكلماته عشان يحس إنك فاهمه، واسأله: «إيه الحل اللي يرضيك؟»\n' +
'3) قدم حلًا واضحًا بمعاد محدد (استبدال/استرجاع/خصم على الطلب الجاي) ونفذه فعلًا.\n' +
'4) تابع بعد الحل برسالة قصيرة، وسجل سبب الشكوى عشان ما تتكررش.\n' +
'ما تجادلش ولا ترد وانت متعصب؛ عميل اتحلّت مشكلته كويس ممكن يبقى أوفى عميل عندك.';
}
if (has(t, ['السعر غالي', 'اعتراض علي السعر', 'بيقول غالي', 'ازاي اقنع العميل', 'اقناع العميل'])) {
return 'لو العميل قال «السعر غالي»:\n' +
'• ما تنزلش السعر فورًا؛ اسأل: «غالي مقارنة بإيه؟» عشان تفهم اعتراضه الحقيقي.\n' +
'• وضّح القيمة بصدق: خامة، ضمان، خدمة بعد البيع، وتكلفة الاستخدام على المدى الطويل.\n' +
'• قدم اختيارين: الأساسي بسعر أقل، والأكمل بمميزات إضافية، وخليه هو يختار.\n' +
'• لو فيه عرض حقيقي أو تقسيط متاح قوله، من غير ضغط أو مواعيد وهمية.\n' +
'• ولو السعر مش مناسب له فعلًا، اشكره وسيب الباب مفتوح؛ الاحترام بيجيب عملاء بعدين.';
}
if (has(t, ['خدمه عملاء', 'خدمة عملاء', 'رضا العملاء', 'احتفاظ بالعملاء', 'عملاء يرجعوا'])) {
return 'نصائح خدمة عملاء عملية:\n' +
'• رد بسرعة ولو برسالة «وصلنا طلبك وهنرد خلال ساعة» — الانتظار الصامت أكتر حاجة بتضايق.\n' +
'• خلي السعر والشحن وسياسة الاستبدال واضحين من الأول، المفاجآت بتقتل الثقة.\n' +
'• نادي العميل باسمه، ولخّص طلبه قبل التنفيذ عشان تقلل الأخطاء.\n' +
'• بعد التسليم اسأل عن رضاه، واطلب تقييمًا صادقًا من غير إلحاح.\n' +
'• سجل الأسئلة والشكاوى المتكررة وعالج سببها، مش بس كل حالة لوحدها.\n' +
'• كافئ العميل الراجع بعرض صغير أو أولوية، تكلفة الاحتفاظ بعميل أقل بكتير من جلب عميل جديد.';
}
return 'نصائح بيع عملية من غير ضغط على العميل:\n' +
'• اعرف عميلك: بيحل مشكلة إيه؟ كلمه بلغة الفايدة مش المواصفات بس.\n' +
'• اعرض منتجك وهو بيُستخدم (فيديو قصير أو تجربة) بدل الوصف العام.\n' +
'• سعر واضح وشحن واضح وسياسة استبدال واضحة = تردد أقل.\n' +
'• اسمع الاعتراضات ورد عليها بهدوء وصدق، وما توعدش بحاجة مش هتقدر تنفذها.\n' +
'• اختم بدعوة بسيطة: «تحب أجهز لك الطلب النهارده؟» من غير إلحاح.\n' +
'• تابع بعد البيع واسأل عن التجربة؛ البيع التاني أسهل من الأول.\n' +
'تحب نصيحة لحالة معينة؟ اكتب «عميل غاضب» أو «العميل بيقول السعر غالي» أو «نصائح خدمة عملاء».';
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (/^(ما هو|ما هي|ما معني|عرف|اشرح مفهوم)/.test(t) && !has(t, ['خطة', 'خطه', 'اكتب', 'اعمل لي', 'اقترح'])) return null;
if (has(t, ['استثمر فلوسي في ايه', 'استثمر في ايه', 'اشتري سهم', 'اشتري اسهم', 'اشتري عمله', 'اشتري بيتكوين', 'احط فلوسي فين', 'انصحني استثمر'])) {
return 'مقدرش أنصحك تستثمر فلوسك في حاجة بعينها، دي نصيحة استثمار شخصية محتاجة مختص مرخص يعرف ظروفك وأهدافك وقدرتك على تحمل المخاطرة.\n' +
'اللي أقدر أساعدك فيه: أفكار مشاريع تختبرها صغير، دراسة جدوى مبسطة بأرقامك، أو شرح مفاهيم عامة زي نقطة التعادل والهامش. وخلي بالك: أي وعد بربح سريع ومضمون علامة خطر.';
}
if (has(t, ['دراسه جدوي', 'دراسة جدوى', 'نقطه تعادل', 'نقطة تعادل', 'احسب جدوي', 'جدوي مشروع'])) {
return feasibility(raw, t);
}
if (has(t, ['اسماء تجاريه', 'أسماء تجارية', 'اسم تجاري', 'اسم براند', 'اسم مشروع', 'اسم محل', 'اسم شركه', 'اسم شركة', 'شعار نصي', 'سلوجان', 'slogan', 'اقترح اسم'])) {
return brandNames(raw, t);
}
if (has(t, ['اكتب اعلان', 'اكتب إعلان', 'اعلان عن', 'إعلان عن', 'اعلان لمنتج', 'إعلان لمنتج', 'صيغه اعلان', 'نص اعلان', 'اعلان تسويقي'])) {
return adCopy(raw, t);
}
if (has(t, ['منشورات سوشيال', 'بوستات تسويقيه', 'منشورات تسويقيه', 'بوستات لصفحتي', 'منشورات لصفحتي', 'محتوي سوشيال ميديا', 'اكتب بوستات', 'اكتب منشورات'])) {
return socialPosts(raw, t);
}
if (has(t, ['خطه تسويق', 'خطة تسويق', 'خطه تسويقيه', 'ازاي اسوق', 'كيف اسوق', 'تسويق مشروعي', 'تسويق منتجي', 'اسوق لمنتجي', 'اسوق لمشروعي'])) {
return marketingPlan(raw, t);
}
if (has(t, ['خطه عمل', 'خطة عمل', 'بيزنس بلان', 'business plan'])) {
return marketingPlan(raw, t) + '\nولخطة عمل أكمل ضيف: وصف المنتج والعميل، التكاليف الثابتة والمتغيرة، وسعر البيع — واكتبهم لي في طلب «دراسة جدوى» وأحسب لك نقطة التعادل.';
}
if (has(t, ['افكار مشاريع', 'أفكار مشاريع', 'فكره مشروع', 'فكرة مشروع', 'اقترح مشروع', 'عايز اعمل مشروع', 'عايز ابدا مشروع', 'عايز أبدأ مشروع', 'ابدأ مشروع', 'ابدا مشروع', 'مشروع صغير', 'مشروع بميزانيه', 'مشروع براس مال', 'ربح مضمون', 'ربحه مضمون', 'مكسب مضمون', 'مشروع مربح'])) {
return ideas(raw, t);
}
if (has(t, ['نصايح بيع', 'نصائح بيع', 'ازاي ابيع', 'كيف ابيع', 'ازاي ازود مبيعاتي', 'ازود مبيعات', 'خدمه عملاء', 'خدمة عملاء', 'عميل غاضب', 'عميل زعلان', 'السعر غالي', 'اعتراض علي السعر', 'رضا العملاء', 'اقنع العميل', 'اقناع العميل'])) {
return salesTips(raw, t);
}
if (has(t, ['مساعد اعمال', 'مساعد أعمال', 'مساعد تسويق', 'قدراتك في البيزنس', 'تساعدني في مشروعي', 'مساعده في البيزنس'])) {
return 'أقدر أساعدك في شغلك ومشروعك:\n' +
'• أفكار مشاريع: «أفكار مشاريع ملابس بميزانية 10000»\n' +
'• خطة تسويق: «خطة تسويق لمنتج تيشيرت قطن بميزانية 5000»\n' +
'• إعلان جاهز: «اكتب إعلان عن عطر ثابت مميزاته ريحة هادية بسعر 450»\n' +
'• أسماء وشعارات: «اقترح اسم براند حلويات»\n' +
'• منشورات: «اكتب منشورات سوشيال ميديا عن منتج شنط جلد»\n' +
'• دراسة جدوى: «دراسة جدوى تكاليف ثابتة 10000 وتكلفة الوحدة 40 وسعر البيع 100»\n' +
'• بيع وخدمة عملاء: «نصائح بيع» أو «العميل بيقول السعر غالي»' + DISCLAIMER;
}
return null;
}
return {
detect: detect,
_ideas: ideas,
_marketingPlan: marketingPlan,
_adCopy: adCopy,
_brandNames: brandNames,
_socialPosts: socialPosts,
_feasibility: feasibility,
_salesTips: salesTips,
FIELDS: FIELDS,
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioFiles = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '')
.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var v = Math.round(n * 100) / 100;
return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function escHtml(s) {
return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function detectDelimiter(text) {
var first = String(text || '').split(/\r?\n/).filter(function (l) { return l.trim(); })[0] || '';
var counts = { ',': 0, ';': 0, '\t': 0, '|': 0 };
var inQ = false;
for (var i = 0; i < first.length; i++) {
var c = first[i];
if (c === '"') inQ = !inQ;
else if (!inQ && counts[c] !== undefined) counts[c]++;
}
var best = ',', bn = 0;
Object.keys(counts).forEach(function (k) { if (counts[k] > bn) { bn = counts[k]; best = k; } });
return bn ? best : null;
}
function parseTable(text, delimiter) {
var delim = delimiter || detectDelimiter(text);
if (!delim) return null;
var rows = [], row = [], cell = '', inQ = false, s = String(text || '');
for (var i = 0; i < s.length; i++) {
var c = s[i];
if (inQ) {
if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else inQ = false; }
else cell += c;
} else if (c === '"') inQ = true;
else if (c === delim) { row.push(cell.trim()); cell = ''; }
else if (c === '\n' || c === '\r') {
if (c === '\r' && s[i + 1] === '\n') i++;
row.push(cell.trim()); cell = '';
if (row.some(function (x) { return x !== ''; })) rows.push(row);
row = [];
} else cell += c;
}
row.push(cell.trim());
if (row.some(function (x) { return x !== ''; })) rows.push(row);
if (rows.length < 1) return null;
var width = Math.max.apply(null, rows.map(function (r) { return r.length; }));
if (width < 2) return null;
rows.forEach(function (r) { while (r.length < width) r.push(''); });
return { delimiter: delim, headers: rows[0], rows: rows.slice(1), width: width };
}
function numOf(v) {
var s = String(v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[,٬\s]/g, '').replace(/%$/, '');
if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
return parseFloat(s);
}
function tableSummary(name, text) {
var t = parseTable(text);
if (!t) return null;
var lines = ['قريت الجدول «' + name + '» محليًا: ' + t.rows.length + ' صف بيانات و' + t.width + ' عمود.'];
lines.push('الأعمدة: ' + t.headers.map(function (h, i) { return h || ('عمود ' + (i + 1)); }).join('، ') + '.');
for (var c = 0; c < t.width; c++) {
var nums = [], filled = 0;
t.rows.forEach(function (r) {
if (r[c] !== '') filled++;
var n = numOf(r[c]); if (n !== null) nums.push(n);
});
var label = t.headers[c] || ('عمود ' + (c + 1));
if (nums.length >= Math.max(2, filled * 0.6)) {
var sum = nums.reduce(function (a, b) { return a + b; }, 0);
lines.push('• ' + label + ' (أرقام): المجموع ' + fmt(sum) + '، المتوسط ' + fmt(sum / nums.length) +
'، الأصغر ' + fmt(Math.min.apply(null, nums)) + '، الأكبر ' + fmt(Math.max.apply(null, nums)) + '.');
} else if (filled) {
var uniq = {};
t.rows.forEach(function (r) { if (r[c]) uniq[r[c]] = (uniq[r[c]] || 0) + 1; });
var top = Object.keys(uniq).sort(function (a, b) { return uniq[b] - uniq[a]; })[0];
lines.push('• ' + label + ' (نص): ' + filled + ' قيمة، ' + Object.keys(uniq).length +
' مختلفة، والأكثر تكرارًا «' + top + '» (' + uniq[top] + ' مرة).');
}
}
if (t.rows.length) {
lines.push('أول صف: ' + t.rows[0].join(' | ') + (t.rows.length > 1 ? '\nآخر صف: ' + t.rows[t.rows.length - 1].join(' | ') : ''));
}
lines.push('اكتب «لخص» لو عايز ملخص، أو اسألني عن أي عمود.');
return { kind: 'table', text: lines.join('\n'), table: t };
}
function jsonSummary(name, text) {
var data;
try { data = JSON.parse(text); } catch (e) { return null; }
var lines = ['قريت ملف JSON «' + name + '» محليًا.'];
function describe(v, depth) {
if (Array.isArray(v)) {
var kinds = {};
v.forEach(function (x) { kinds[Array.isArray(x) ? 'قائمة' : typeof x] = 1; });
return 'قائمة فيها ' + v.length + ' عنصر (' + Object.keys(kinds).join('، ') + ')';
}
if (v && typeof v === 'object') return 'كائن فيه ' + Object.keys(v).length + ' مفتاح: ' + Object.keys(v).slice(0, 12).join('، ');
return typeof v + ': ' + String(v).slice(0, 60);
}
lines.push('البنية: ' + describe(data, 0) + '.');
if (Array.isArray(data) && data.length && data[0] && typeof data[0] === 'object' && !Array.isArray(data[0])) {
lines.push('حقول كل عنصر: ' + Object.keys(data[0]).join('، ') + '.');
Object.keys(data[0]).forEach(function (k) {
var nums = data.map(function (x) { return numOf(x[k]); }).filter(function (n) { return n !== null; });
if (nums.length >= Math.max(2, data.length * 0.6)) {
var sum = nums.reduce(function (a, b) { return a + b; }, 0);
lines.push('• ' + k + ': المجموع ' + fmt(sum) + '، المتوسط ' + fmt(sum / nums.length) + '.');
}
});
}
var pretty = JSON.stringify(data, null, 2);
lines.push('بداية المحتوى:\n' + pretty.slice(0, 600) + (pretty.length > 600 ? '\n…' : ''));
return { kind: 'json', text: lines.join('\n'), plain: pretty };
}
function xmlSummary(name, text) {
if (!/<[A-Za-z][^>]*>/.test(text)) return null;
var counts = {}, total = 0;
var re = /<([A-Za-z_][\w:.-]*)(\s[^>]*)?>/g, m;
while ((m = re.exec(text))) { counts[m[1]] = (counts[m[1]] || 0) + 1; total++; }
if (!total) return null;
var plain = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 10)
.map(function (k) { return k + ' ×' + counts[k]; }).join('، ');
return {
kind: 'xml', plain: plain,
text: 'قريت ملف XML «' + name + '» محليًا: ' + total + ' وسم.\nأهم الوسوم: ' + top +
'.\nالنص اللي جواه ' + plain.split(/\s+/).filter(Boolean).length + ' كلمة تقريبًا. اكتب «لخص» لتلخيصه.',
};
}
function subtitlesSummary(name, text) {
var blocks = String(text).replace(/^WEBVTT.*$/m, '').split(/\r?\n\r?\n/);
var cues = [];
blocks.forEach(function (b) {
var lines = b.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
var ti = lines.findIndex(function (l) { return /-->/.test(l); });
if (ti === -1) return;
var body = lines.slice(ti + 1).join(' ').replace(/<[^>]+>/g, '').trim();
if (body) cues.push({ time: lines[ti].split('-->')[0].trim(), body: body });
});
if (!cues.length) return null;
var plain = cues.map(function (c) { return c.body; }).join(' ');
return {
kind: 'subtitles', plain: plain,
text: 'قريت ملف الترجمة «' + name + '» محليًا: ' + cues.length + ' سطر ترجمة، من ' + cues[0].time +
' إلى ' + cues[cues.length - 1].time + '.\nالنص كله ' + plain.split(/\s+/).filter(Boolean).length +
' كلمة. اكتب «لخص» وألخص لك محتواه.',
};
}
function icsSummary(name, text) {
if (!/BEGIN:VEVENT/.test(text)) return null;
var events = [], cur = null;
String(text).replace(/\r?\n[ \t]/g, '').split(/\r?\n/).forEach(function (line) {
if (line === 'BEGIN:VEVENT') cur = {};
else if (line === 'END:VEVENT' && cur) { events.push(cur); cur = null; }
else if (cur) {
var i = line.indexOf(':'); if (i === -1) return;
var k = line.slice(0, i).split(';')[0], v = line.slice(i + 1).replace(/\\n/g, ' ').replace(/\\,/g, '،');
if (k === 'SUMMARY') cur.title = v;
if (k === 'DTSTART') cur.start = v;
if (k === 'LOCATION') cur.place = v;
}
});
if (!events.length) return null;
function niceDate(v) {
var m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/.exec(v || '');
if (!m) return v || '';
return m[3] + '/' + m[2] + '/' + m[1] + (m[4] ? ' الساعة ' + m[4] + ':' + m[5] : '');
}
var lines = ['قريت ملف التقويم «' + name + '» محليًا: ' + events.length + ' حدث.'];
events.slice(0, 15).forEach(function (e) {
lines.push('• ' + (e.title || 'حدث بلا عنوان') + (e.start ? ' — ' + niceDate(e.start) : '') + (e.place ? ' — ' + e.place : ''));
});
if (events.length > 15) lines.push('…و' + (events.length - 15) + ' حدث تاني.');
return { kind: 'calendar', text: lines.join('\n'), plain: lines.join('\n') };
}
function analyzeStructured(name, text) {
var ext = (String(name || '').match(/\.([a-z0-9]+)$/i) || [])[1];
ext = ext ? ext.toLowerCase() : '';
var s = String(text || '');
if (ext === 'csv' || ext === 'tsv') return tableSummary(name, s);
if (ext === 'json') return jsonSummary(name, s);
if (ext === 'xml') return xmlSummary(name, s);
if (ext === 'srt' || ext === 'vtt') return subtitlesSummary(name, s);
if (ext === 'ics') return icsSummary(name, s);
var head = s.trim().slice(0, 200);
if (head[0] === '{' || head[0] === '[') { var j = jsonSummary(name, s); if (j) return j; }
if (/^WEBVTT/.test(head) || /-->\s*\d/.test(s.slice(0, 2000))) { var st = subtitlesSummary(name, s); if (st) return st; }
if (/BEGIN:VCALENDAR/.test(head)) return icsSummary(name, s);
if (head[0] === '<') { var x = xmlSummary(name, s); if (x) return x; }
var d = detectDelimiter(s);
if (d && s.split(/\r?\n/).filter(Boolean).length >= 2) return tableSummary(name, s);
return null;
}
function parseWav(bytes) {
function str(o, n) { var r = ''; for (var i = 0; i < n; i++) r += String.fromCharCode(bytes[o + i]); return r; }
function u32(o) { return (bytes[o] | bytes[o + 1] << 8 | bytes[o + 2] << 16 | bytes[o + 3] << 24) >>> 0; }
function u16(o) { return bytes[o] | bytes[o + 1] << 8; }
if (!bytes || bytes.length < 44 || str(0, 4) !== 'RIFF' || str(8, 4) !== 'WAVE') return null;
var fmtInfo = null, dataOff = -1, dataLen = 0, o = 12;
while (o + 8 <= bytes.length) {
var id = str(o, 4), size = u32(o + 4);
if (id === 'fmt ') fmtInfo = { format: u16(o + 8), channels: u16(o + 10), sampleRate: u32(o + 12), bits: u16(o + 22) };
if (id === 'data') { dataOff = o + 8; dataLen = Math.min(size, bytes.length - dataOff); }
o += 8 + size + (size % 2);
if (fmtInfo && dataOff !== -1) break;
}
if (!fmtInfo || dataOff === -1 || !fmtInfo.sampleRate) return null;
var bytesPerSample = Math.max(1, Math.round(fmtInfo.bits / 8));
var frames = Math.floor(dataLen / (bytesPerSample * Math.max(1, fmtInfo.channels)));
var duration = frames / fmtInfo.sampleRate;
var peak = 0, sumSq = 0, silent = 0, counted = 0;
var step = Math.max(1, Math.floor(frames / 60000));
for (var f = 0; f < frames; f += step) {
var p = dataOff + f * bytesPerSample * fmtInfo.channels, v = 0;
if (fmtInfo.format === 3 && fmtInfo.bits === 32) {
var buf = new DataView(bytes.buffer, bytes.byteOffset + p, 4); v = buf.getFloat32(0, true);
} else if (fmtInfo.bits === 16) {
v = ((bytes[p] | bytes[p + 1] << 8) << 16 >> 16) / 32768;
} else if (fmtInfo.bits === 8) v = (bytes[p] - 128) / 128;
else if (fmtInfo.bits === 24) v = ((bytes[p] | bytes[p + 1] << 8 | bytes[p + 2] << 16) << 8 >> 8) / 8388608;
else if (fmtInfo.bits === 32) v = (u32(p) | 0) / 2147483648;
var a = Math.abs(v);
if (a > peak) peak = a;
sumSq += v * v; counted++;
if (a < 0.01) silent++;
}
var rms = counted ? Math.sqrt(sumSq / counted) : 0;
return {
channels: fmtInfo.channels, sampleRate: fmtInfo.sampleRate, bits: fmtInfo.bits,
duration: duration, peak: peak, rms: rms,
silenceRatio: counted ? silent / counted : 0,
};
}
function audioSummary(name, info, sizeBytes) {
var mins = Math.floor(info.duration / 60), secs = Math.round(info.duration % 60);
var dur = mins ? mins + ' دقيقة و' + secs + ' ثانية' : fmt(Math.round(info.duration * 10) / 10) + ' ثانية';
var level = info.peak > 0.95 ? 'عالي جدًا وقريب من التشويش' : info.peak > 0.5 ? 'واضح وعالي' :
info.peak > 0.15 ? 'متوسط' : info.peak > 0.02 ? 'واطي' : 'شبه صامت';
return 'حللت الملف الصوتي «' + name + '» محليًا: مدته ' + dur + '، ' +
(info.channels === 2 ? 'ستيريو' : info.channels === 1 ? 'مونو' : info.channels + ' قناة') +
'، معدل العينة ' + fmt(info.sampleRate) + ' هرتز' +
(sizeBytes ? '، وحجمه ' + fmt(Math.round(sizeBytes / 102.4) / 10) + ' كيلوبايت' : '') +
'.\nمستوى الصوت: ' + level + ' (أعلى ذروة ' + Math.round(info.peak * 100) + '%، ومتوسط مستوى ' +
Math.round(info.rms * 100) + '%)، ونسبة الصمت التقريبية ' + Math.round(info.silenceRatio * 100) + '%.';
}
var FILTERS = {
gray: 'أبيض وأسود', sepia: 'سيبيا قديم', invert: 'عكس الألوان',
bright: 'تفتيح', dark: 'تغميق', contrast: 'تباين أعلى',
warm: 'دافئ', cool: 'بارد', vivid: 'ألوان زاهية', fade: 'باهت ناعم',
};
function clamp(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }
function applyFilter(data, width, height, name) {
var out = new Uint8ClampedArray(data);
for (var i = 0; i < out.length; i += 4) {
var r = out[i], g = out[i + 1], b = out[i + 2];
var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
if (name === 'gray') { r = g = b = lum; }
else if (name === 'sepia') { r = lum * 1.07 + 18; g = lum * 0.92 + 8; b = lum * 0.72; }
else if (name === 'invert') { r = 255 - r; g = 255 - g; b = 255 - b; }
else if (name === 'bright') { r *= 1.25; g *= 1.25; b *= 1.25; }
else if (name === 'dark') { r *= 0.75; g *= 0.75; b *= 0.75; }
else if (name === 'contrast') { var f = 1.35; r = (r - 128) * f + 128; g = (g - 128) * f + 128; b = (b - 128) * f + 128; }
else if (name === 'warm') { r *= 1.14; g *= 1.02; b *= 0.86; }
else if (name === 'cool') { r *= 0.88; g *= 1.02; b *= 1.16; }
else if (name === 'vivid') { r = lum + (r - lum) * 1.6; g = lum + (g - lum) * 1.6; b = lum + (b - lum) * 1.6; }
else if (name === 'fade') { r = r * 0.82 + 38; g = g * 0.82 + 38; b = b * 0.82 + 42; }
out[i] = clamp(r); out[i + 1] = clamp(g); out[i + 2] = clamp(b);
}
if (name === 'blur') {
var src = new Uint8ClampedArray(data);
for (var y = 0; y < height; y++) for (var x = 0; x < width; x++) {
var sr = 0, sg = 0, sb = 0, n = 0;
for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
var xx = x + dx, yy = y + dy;
if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
var j = (yy * width + xx) * 4;
sr += src[j]; sg += src[j + 1]; sb += src[j + 2]; n++;
}
var k = (y * width + x) * 4;
out[k] = sr / n; out[k + 1] = sg / n; out[k + 2] = sb / n;
}
}
return out;
}
FILTERS.blur = 'تمويه خفيف';
function cropRect(w, h, ratioW, ratioH) {
var target = ratioW / ratioH, cur = w / h, cw, ch;
if (cur > target) { ch = h; cw = Math.round(h * target); }
else { cw = w; ch = Math.round(w / target); }
return { x: Math.round((w - cw) / 2), y: Math.round((h - ch) / 2), w: cw, h: ch };
}
function formatConversation(messages, format, title, dateStr) {
var msgs = (messages || []).filter(function (m) { return m && m.text; });
var who = function (m) { return m.role === 'me' ? 'أنا' : 'AMXO AI'; };
if (format === 'json') {
return JSON.stringify({
app: 'AMXO AI', title: title || 'محادثة', exportedAt: dateStr || '',
messages: msgs.map(function (m) { return { from: who(m), text: m.text }; }),
}, null, 2);
}
if (format === 'html') {
var body = msgs.map(function (m) {
return '<div class="' + (m.role === 'me' ? 'me' : 'ai') + '"><b>' + who(m) + '</b><p>' +
escHtml(m.text).replace(/\n/g, '<br>') + '</p></div>';
}).join('\n');
return '<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
'<title>' + escHtml(title || 'محادثة AMXO AI') + '</title><style>' +
'body{font-family:sans-serif;background:#04061a;color:#e8ecff;max-width:760px;margin:auto;padding:20px}' +
'.me,.ai{border-radius:14px;padding:10px 14px;margin:10px 0;white-space:normal}' +
'.me{background:#1d2a6b}.ai{background:#101736}b{color:#8ab4ff}p{margin:6px 0;line-height:1.8}</style></head><body>' +
'<h1>' + escHtml(title || 'محادثة AMXO AI') + '</h1><p>' + escHtml(dateStr || '') + '</p>\n' + body + '\n</body></html>';
}
if (format === 'md') {
return '# ' + (title || 'محادثة AMXO AI') + '\n\n' + (dateStr ? dateStr + '\n\n' : '') +
msgs.map(function (m) { return '**' + who(m) + ':**\n\n' + m.text; }).join('\n\n---\n\n') + '\n';
}
return (title || 'محادثة AMXO AI') + (dateStr ? '\n' + dateStr : '') + '\n' +
'================================\n\n' +
msgs.map(function (m) { return who(m) + ':\n' + m.text; }).join('\n\n--------------------------------\n\n') + '\n';
}
function detect(raw) {
var t = norm(raw);
if (has(t, ['محرر الصور', 'عدل صوره', 'تعديل صوره', 'حرر صوره', 'فلتر علي صوره', 'فلاتر صور'])) {
return { reply: 'فتحت لك محرر الصور 🎨 اختار صورة وطبّق فلتر أو قص أو اكتب عليها نص، وبعدين نزّلها.', app: 'editor' };
}
if (has(t, ['صدر المحادثه', 'تصدير المحادثه', 'نزل المحادثه', 'احفظ المحادثه', 'export chat'])) {
var format = has(t, ['json']) ? 'json' : has(t, ['html', 'صفحه']) ? 'html' :
has(t, ['markdown', 'ماركداون', ' md']) ? 'md' : 'txt';
var names = { txt: 'نصي', md: 'Markdown', json: 'JSON', html: 'صفحة HTML' };
return {
reply: 'جهزت تصدير المحادثة الحالية بملف ' + names[format] + ' 📄 بينزّل دلوقتي على جهازك. لو عايز صيغة تانية قول «صدّر المحادثة JSON» أو «صدّر المحادثة HTML».',
action: 'export', format: format,
};
}
if (has(t, ['فرغ الصوت', 'تفريغ صوتي', 'حول الصوت لنص', 'الصوت لنص', 'اكتب اللي في التسجيل', 'فرغ التسجيل'])) {
return {
reply: 'ابعت الملف الصوتي من زر + وأنا أحلله محليًا، وأحاول أفرّغ كلامه لنص لو متصفحك بيدعم التعرف على الكلام من مسار صوتي. لو ما دعمش، هقولك بصراحة وأديك تحليل الصوت، وتقدر تكلمني بالميك وأحوّل كلامك لنص مباشرة.',
};
}
if (has(t, ['اقرا ملف', 'قراءه ملفات', 'انواع الملفات', 'ملفاتك ايه'])) {
return {
reply: 'أقدر أقرأ محليًا من زر +: صور (تحليل ألوان ونص إن أمكن)، PDF نصي، نصوص، جداول CSV وTSV مع إحصائيات الأعمدة، JSON وXML، ملفات ترجمة SRT وVTT، تقويم ICS، وملفات صوتية WAV للتحليل ومحاولة التفريغ. كل ده على جهازك من غير ما يطلع بره.',
};
}
return null;
}
function download(name, content, type) {
var blob = content instanceof Blob ? content : new Blob([content], { type: type || 'text/plain;charset=utf-8' });
var a = document.createElement('a');
a.href = URL.createObjectURL(blob); a.download = name;
document.body.appendChild(a); a.click();
setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
function exportConversation(messages, format, title) {
var dateStr = new Date().toLocaleString('ar-EG');
var ext = { txt: 'txt', md: 'md', json: 'json', html: 'html' }[format] || 'txt';
var type = { txt: 'text/plain;charset=utf-8', md: 'text/markdown;charset=utf-8', json: 'application/json;charset=utf-8', html: 'text/html;charset=utf-8' }[format];
download('aimo-chat.' + ext, formatConversation(messages, format, title, dateStr), type);
}
var editorState = null;
function openEditor(file) {
if (typeof document === 'undefined') return;
closeEditor();
var ov = document.createElement('div');
ov.id = 'aimio-editor';
ov.setAttribute('style', 'position:fixed;inset:0;z-index:9999;background:rgba(4,6,26,.96);color:#e8ecff;' +
'display:flex;flex-direction:column;align-items:center;padding:14px;overflow:auto;font-family:inherit');
var title = document.createElement('div');
title.textContent = '🎨 محرر صور AMXO';
title.setAttribute('style', 'font-size:20px;font-weight:700;margin:6px 0 10px');
ov.appendChild(title);
var canvas = document.createElement('canvas');
canvas.setAttribute('style', 'max-width:100%;max-height:52vh;border-radius:14px;border:1px solid #2b3a8f;background:#0a0f33');
ov.appendChild(canvas);
var msg = document.createElement('p');
msg.textContent = 'اختار صورة من جهازك عشان تبدأ.';
msg.setAttribute('style', 'opacity:.85;margin:10px 0');
ov.appendChild(msg);
var bar = document.createElement('div');
bar.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:640px');
ov.appendChild(bar);
function btn(label, fn) {
var b = document.createElement('button');
b.textContent = label;
b.setAttribute('style', 'background:#141c4d;color:#e8ecff;border:1px solid #3550c8;border-radius:999px;' +
'padding:8px 14px;font-size:15px;cursor:pointer');
b.onclick = fn; bar.appendChild(b); return b;
}
var pick = document.createElement('input');
pick.type = 'file'; pick.accept = 'image/*'; pick.hidden = true;
ov.appendChild(pick);
btn('🖼️ اختار صورة', function () { pick.click(); });
pick.onchange = function () { if (pick.files[0]) loadImage(pick.files[0]); };
Object.keys(FILTERS).forEach(function (k) {
btn(FILTERS[k], function () { applyToCanvas(k); });
});
btn('قص مربع 1:1', function () { cropTo(1, 1); });
btn('قص 16:9', function () { cropTo(16, 9); });
btn('قص 9:16', function () { cropTo(9, 16); });
btn('تدوير ⟳', function () { rotate(); });
var textIn = document.createElement('input');
textIn.placeholder = 'اكتب نص على الصورة...';
textIn.setAttribute('style', 'background:#0a0f33;color:#e8ecff;border:1px solid #3550c8;border-radius:999px;padding:8px 14px;font-size:15px;min-width:200px');
bar.appendChild(textIn);
btn('✍️ حط النص', function () { drawText(textIn.value); });
btn('↩️ تراجع', function () { undo(); });
btn('⬇️ تنزيل PNG', function () {
if (!editorState) { msg.textContent = 'اختار صورة الأول.'; return; }
canvas.toBlob(function (b) { if (b) download('aimo-image.png', b); }, 'image/png');
});
btn('✖️ اقفل', closeEditor);
document.body.appendChild(ov);
editorState = { ov: ov, canvas: canvas, msg: msg, history: [], loaded: false };
if (file) loadImage(file);
function pushHistory() {
var ctx = canvas.getContext('2d');
try {
editorState.history.push({ w: canvas.width, h: canvas.height, data: ctx.getImageData(0, 0, canvas.width, canvas.height) });
if (editorState.history.length > 12) editorState.history.shift();
} catch (e) {   }
}
function loadImage(f) {
var url = URL.createObjectURL(f);
var img = new Image();
img.onload = function () {
var scale = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight));
canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
editorState.loaded = true; editorState.history = [];
msg.textContent = 'الصورة جاهزة (' + canvas.width + '×' + canvas.height + '). طبّق فلتر أو قص أو نص.';
URL.revokeObjectURL(url);
};
img.onerror = function () { msg.textContent = 'ما قدرتش أفتح الصورة دي، جرّب صورة تانية.'; };
img.src = url;
}
function needImage() {
if (!editorState || !editorState.loaded) { msg.textContent = 'اختار صورة الأول.'; return true; }
return false;
}
function applyToCanvas(name) {
if (needImage()) return;
pushHistory();
var ctx = canvas.getContext('2d');
var img = ctx.getImageData(0, 0, canvas.width, canvas.height);
var out = applyFilter(img.data, canvas.width, canvas.height, name);
ctx.putImageData(new ImageData(out, canvas.width, canvas.height), 0, 0);
msg.textContent = 'طبّقت فلتر «' + FILTERS[name] + '». تقدر تتراجع أو تنزّل الصورة.';
}
function cropTo(rw, rh) {
if (needImage()) return;
pushHistory();
var r = cropRect(canvas.width, canvas.height, rw, rh);
var tmp = document.createElement('canvas'); tmp.width = r.w; tmp.height = r.h;
tmp.getContext('2d').drawImage(canvas, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
canvas.width = r.w; canvas.height = r.h;
canvas.getContext('2d').drawImage(tmp, 0, 0);
msg.textContent = 'قصيت الصورة من النص بنسبة ' + rw + ':' + rh + ' (' + r.w + '×' + r.h + ').';
}
function rotate() {
if (needImage()) return;
pushHistory();
var tmp = document.createElement('canvas'); tmp.width = canvas.height; tmp.height = canvas.width;
var ctx = tmp.getContext('2d');
ctx.translate(tmp.width / 2, tmp.height / 2); ctx.rotate(Math.PI / 2);
ctx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
canvas.width = tmp.width; canvas.height = tmp.height;
canvas.getContext('2d').drawImage(tmp, 0, 0);
msg.textContent = 'دوّرت الصورة 90 درجة.';
}
function drawText(text) {
if (needImage()) return;
text = String(text || '').trim();
if (!text) { msg.textContent = 'اكتب النص الأول في الخانة.'; return; }
pushHistory();
var ctx = canvas.getContext('2d');
var size = Math.max(20, Math.round(canvas.width / 14));
ctx.font = 'bold ' + size + 'px sans-serif';
ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
ctx.lineWidth = Math.max(3, size / 8); ctx.strokeStyle = 'rgba(4,6,26,.85)';
ctx.fillStyle = '#ffffff';
var y = canvas.height - Math.round(canvas.height * 0.04);
ctx.strokeText(text, canvas.width / 2, y);
ctx.fillText(text, canvas.width / 2, y);
msg.textContent = 'حطيت النص على الصورة. نزّلها من زر التنزيل.';
}
function undo() {
var last = editorState && editorState.history.pop();
if (!last) { msg.textContent = 'مفيش خطوة للتراجع.'; return; }
canvas.width = last.w; canvas.height = last.h;
canvas.getContext('2d').putImageData(last.data, 0, 0);
msg.textContent = 'رجعت خطوة.';
}
}
function closeEditor() {
var ov = typeof document !== 'undefined' && document.getElementById('aimio-editor');
if (ov) ov.remove();
editorState = null;
}
function transcribeAudioFile(file) {
return new Promise(function (resolve) {
var SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
if (!SR) return resolve({ ok: false, reason: 'متصفحك ما بيدعمش التعرف على الكلام، فمش هقدر أفرّغ الملف الصوتي لنص هنا. تقدر تكلمني بالميك من متصفح بيدعمها، أو تبعت النص مكتوب.' });
var audio = document.createElement('audio');
audio.src = URL.createObjectURL(file);
var stream = null;
try {
stream = audio.captureStream ? audio.captureStream() : (audio.mozCaptureStream ? audio.mozCaptureStream() : null);
} catch (e) { stream = null; }
if (!stream || !stream.getAudioTracks().length) {
return resolve({ ok: false, reason: 'متصفحك بيتعرف على الكلام من الميك بس، مش من ملف صوتي، فالتفريغ المباشر للملف مش متاح هنا. شغّل التسجيل وكلمني بالميك قريب منه، أو ابعت النص مكتوب وأنا ألخصه وأحلله.' });
}
var rec = new SR();
rec.lang = 'ar-EG'; rec.continuous = true; rec.interimResults = false;
var text = '', done = false;
function finish(ok, reason) {
if (done) return; done = true;
try { audio.pause(); } catch (e) {}
try { rec.stop(); } catch (e) {}
URL.revokeObjectURL(audio.src);
resolve(ok && text.trim() ? { ok: true, text: text.trim() } : { ok: false, reason: reason || 'سمعت الملف بس ما طلعش كلام واضح أقدر أكتبه. جرّب تسجيل أوضح أو أقرب للميك.' });
}
rec.onresult = function (e) {
for (var i = e.resultIndex; i < e.results.length; i++) {
if (e.results[i].isFinal) text += e.results[i][0].transcript + ' ';
}
};
rec.onerror = function (e) {
if (e.error === 'no-speech') return;
finish(false, 'التعرف على الكلام وقف بخطأ (' + e.error + ')، فما قدرتش أفرّغ الملف. جرّب تاني أو كلمني بالميك.');
};
audio.onended = function () { setTimeout(function () { finish(true); }, 1200); };
try {
rec.start(stream.getAudioTracks()[0]);
} catch (e) {
return resolve({ ok: false, reason: 'متصفحك ما بيقبلش التعرف على الكلام من ملف صوتي، فالتفريغ المباشر مش متاح هنا. كلمني بالميك وأحوّل كلامك لنص مباشرة.' });
}
audio.play().catch(function () { finish(false, 'ما قدرتش أشغّل الملف الصوتي في المتصفح.'); });
setTimeout(function () { finish(true); }, 10 * 60 * 1000);
});
}
return {
detect: detect,
analyzeStructured: analyzeStructured,
parseTable: parseTable, tableSummary: tableSummary,
parseWav: parseWav, audioSummary: audioSummary,
applyFilter: applyFilter, FILTERS: FILTERS, cropRect: cropRect,
formatConversation: formatConversation,
openEditor: openEditor, closeEditor: closeEditor,
transcribeAudioFile: transcribeAudioFile,
exportConversation: exportConversation, download: download,
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLiveInfo = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmtNum(n, dec) {
var v = Math.round(n * Math.pow(10, dec)) / Math.pow(10, dec);
var parts = String(v).split('.');
parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
return parts.join('.');
}
function fmtRate(v) {
if (v >= 100) return fmtNum(v, 2);
if (v >= 10) return fmtNum(v, 3);
if (v >= 1) return fmtNum(v, 4);
return String(Number(v.toPrecision(4)));
}
function fmtClock(hours) {
if (!isFinite(hours)) return 'غير متاح';
var mins = Math.round(((hours % 24) + 24) % 24 * 60) % 1440;
var h24 = Math.floor(mins / 60), m = mins % 60;
var suffix = h24 < 12 ? 'صباحًا' : 'مساءً';
var h12 = h24 % 12; if (h12 === 0) h12 = 12;
return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + suffix;
}
function fmtIsoClock(iso) {
var m = String(iso || '').match(/T(\d{2}):(\d{2})/);
if (!m) return null;
return fmtClock(parseInt(m[1], 10) + parseInt(m[2], 10) / 60);
}
var CITIES = [
{ name: 'القاهرة', aliases: ['القاهرة', 'قاهرة', 'cairo'], lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'الجيزة', aliases: ['الجيزة', 'جيزة', 'giza'], lat: 30.0131, lon: 31.2089, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'الإسكندرية', aliases: ['الإسكندرية', 'اسكندرية', 'إسكندرية', 'alexandria'], lat: 31.2001, lon: 29.9187, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'المنصورة', aliases: ['المنصورة', 'منصورة', 'mansoura'], lat: 31.0409, lon: 31.3785, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'طنطا', aliases: ['طنطا', 'tanta'], lat: 30.7865, lon: 31.0004, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'أسيوط', aliases: ['أسيوط', 'اسيوط', 'asyut'], lat: 27.1809, lon: 31.1837, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'سوهاج', aliases: ['سوهاج', 'sohag'], lat: 26.557, lon: 31.6948, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'الأقصر', aliases: ['الأقصر', 'الاقصر', 'luxor'], lat: 25.6872, lon: 32.6396, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'أسوان', aliases: ['أسوان', 'اسوان', 'aswan'], lat: 24.0889, lon: 32.8998, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'الغردقة', aliases: ['الغردقة', 'غردقة', 'hurghada'], lat: 27.2579, lon: 33.8116, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'شرم الشيخ', aliases: ['شرم الشيخ', 'شرم', 'sharm'], lat: 27.9158, lon: 34.331, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'بورسعيد', aliases: ['بورسعيد', 'port said'], lat: 31.2653, lon: 32.3019, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'الإسماعيلية', aliases: ['الإسماعيلية', 'اسماعيلية', 'ismailia'], lat: 30.5965, lon: 32.2715, tz: 'Africa/Cairo', method: 'egypt' },
{ name: 'مكة المكرمة', aliases: ['مكة المكرمة', 'مكة', 'مكه', 'mecca', 'makkah'], lat: 21.4225, lon: 39.8262, tz: 'Asia/Riyadh', method: 'makkah' },
{ name: 'المدينة المنورة', aliases: ['المدينة المنورة', 'المدينة', 'مدينة منورة', 'medina'], lat: 24.5247, lon: 39.5692, tz: 'Asia/Riyadh', method: 'makkah' },
{ name: 'الرياض', aliases: ['الرياض', 'رياض', 'riyadh'], lat: 24.7136, lon: 46.6753, tz: 'Asia/Riyadh', method: 'makkah' },
{ name: 'جدة', aliases: ['جدة', 'جده', 'jeddah'], lat: 21.4858, lon: 39.1925, tz: 'Asia/Riyadh', method: 'makkah' },
{ name: 'الدمام', aliases: ['الدمام', 'دمام', 'dammam'], lat: 26.4207, lon: 50.0888, tz: 'Asia/Riyadh', method: 'makkah' },
{ name: 'دبي', aliases: ['دبي', 'dubai'], lat: 25.2048, lon: 55.2708, tz: 'Asia/Dubai', method: 'mwl' },
{ name: 'أبوظبي', aliases: ['أبوظبي', 'ابوظبي', 'أبو ظبي', 'ابو ظبي', 'abu dhabi'], lat: 24.4539, lon: 54.3773, tz: 'Asia/Dubai', method: 'mwl' },
{ name: 'الدوحة', aliases: ['الدوحة', 'دوحة', 'doha'], lat: 25.2854, lon: 51.531, tz: 'Asia/Qatar', method: 'mwl' },
{ name: 'الكويت', aliases: ['الكويت', 'مدينة الكويت', 'kuwait'], lat: 29.3759, lon: 47.9774, tz: 'Asia/Kuwait', method: 'mwl' },
{ name: 'مسقط', aliases: ['مسقط', 'muscat'], lat: 23.588, lon: 58.3829, tz: 'Asia/Muscat', method: 'mwl' },
{ name: 'بغداد', aliases: ['بغداد', 'baghdad'], lat: 33.3152, lon: 44.3661, tz: 'Asia/Baghdad', method: 'mwl' },
{ name: 'دمشق', aliases: ['دمشق', 'damascus'], lat: 33.5138, lon: 36.2765, tz: 'Asia/Damascus', method: 'mwl' },
{ name: 'بيروت', aliases: ['بيروت', 'beirut'], lat: 33.8938, lon: 35.5016, tz: 'Asia/Beirut', method: 'mwl' },
{ name: 'عمّان', aliases: ['عمان', 'عمّان', 'amman'], lat: 31.9454, lon: 35.9284, tz: 'Asia/Amman', method: 'mwl' },
{ name: 'القدس', aliases: ['القدس', 'قدس', 'jerusalem'], lat: 31.7683, lon: 35.2137, tz: 'Asia/Jerusalem', method: 'mwl' },
{ name: 'الخرطوم', aliases: ['الخرطوم', 'خرطوم', 'khartoum'], lat: 15.5007, lon: 32.5599, tz: 'Africa/Khartoum', method: 'mwl' },
{ name: 'طرابلس', aliases: ['طرابلس', 'tripoli'], lat: 32.8966, lon: 13.1307, tz: 'Africa/Tripoli', method: 'mwl' },
{ name: 'تونس', aliases: ['تونس', 'tunis'], lat: 36.8065, lon: 10.1815, tz: 'Africa/Tunis', method: 'mwl' },
{ name: 'الجزائر', aliases: ['الجزائر', 'الجزاير', 'algiers'], lat: 36.7538, lon: 3.0588, tz: 'Africa/Algiers', method: 'mwl' },
{ name: 'الرباط', aliases: ['الرباط', 'رباط', 'rabat'], lat: 33.9716, lon: -6.8498, tz: 'Africa/Casablanca', method: 'mwl' },
{ name: 'إسطنبول', aliases: ['إسطنبول', 'اسطنبول', 'استنبول', 'istanbul'], lat: 41.0082, lon: 28.9784, tz: 'Europe/Istanbul', method: 'mwl' },
{ name: 'لندن', aliases: ['لندن', 'london'], lat: 51.5074, lon: -0.1278, tz: 'Europe/London', method: 'mwl' },
{ name: 'باريس', aliases: ['باريس', 'paris'], lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris', method: 'mwl' },
{ name: 'نيويورك', aliases: ['نيويورك', 'نيو يورك', 'new york'], lat: 40.7128, lon: -74.006, tz: 'America/New_York', method: 'mwl' },
{ name: 'طوكيو', aliases: ['طوكيو', 'tokyo'], lat: 35.6762, lon: 139.6503, tz: 'Asia/Tokyo', method: 'mwl' },
];
function findCity(t) {
var tokens = t.split(' ');
var best = null, bestLen = 0;
CITIES.forEach(function (city) {
city.aliases.forEach(function (alias) {
var a = norm(alias);
if (!a || a.length <= bestLen) return;
var hit = false;
if (a.indexOf(' ') !== -1) {
hit = (' ' + t + ' ').indexOf(' ' + a + ' ') !== -1;
} else {
hit = tokens.some(function (tok) {
return tok === a || tok === 'ب' + a || tok === 'ل' + a || tok === 'لل' + a.replace(/^ال/, '');
});
}
if (hit) { best = city; bestLen = a.length; }
});
});
return best;
}
function sessionCity(session) {
if (!session || !session.city) return null;
return findCity(norm(session.city));
}
var STOP = {};
['في', 'من', 'على', 'علي', 'إلى', 'الي', 'ب', 'ل', 'ما', 'ايه', 'إيه', 'ازاي', 'كيف', 'هل',
'امتى', 'امتي', 'الساعة', 'الساعه', 'كام', 'الوقت', 'دلوقتي', 'الآن', 'الان', 'النهارده',
'اليوم', 'بكره', 'بكرة', 'غدا', 'غدًا', 'امبارح', 'هي', 'هو', 'يكون', 'هيكون', 'هيبقى',
'هيبقي', 'عامل', 'اخبار', 'أخبار', 'عايز', 'عاوز', 'اعرف', 'أعرف', 'قولي', 'قول', 'لو',
'سمحت', 'فضلك', 'طقس', 'الجو', 'جو', 'درجة', 'درجه', 'الحرارة', 'الحراره', 'هتمطر',
'هيمطر', 'مطر', 'امطار', 'أمطار', 'رطوبة', 'رطوبه', 'رياح', 'مواقيت', 'الصلاة', 'الصلاه',
'صلاة', 'صلاه', 'اوقات', 'أوقات', 'وقت', 'اذان', 'أذان', 'الاذان', 'الأذان', 'الفجر',
'الظهر', 'العصر', 'المغرب', 'العشاء', 'الشروق', 'الغروب', 'شروق', 'غروب', 'الشمس',
'اتجاه', 'اتجاة', 'القبلة', 'القبله', 'قبلة', 'قبله', 'فين', 'و', 'ثم', 'عند', 'عندك',
'بتشرق', 'بتغرب', 'تشرق', 'تغرب', 'هيبقا', 'بقى', 'بقي', 'كده', 'كدة', 'اوى', 'اوي',
'جدا', 'جدًا', 'شوية', 'شويه', 'عشان', 'علشان', 'عشانك', 'يا', 'ياريت', 'ممكن']
.forEach(function (w) { STOP[norm(w)] = true; });
function cityCandidate(raw) {
var toks = String(raw || '').split(/[\s؟?!.،,؛:«»"']+/).filter(Boolean);
var kept = [];
toks.forEach(function (tok) {
var n = norm(tok);
if (!n || STOP[n] || /\d/.test(n)) return;
kept.push(tok);
});
if (!kept.length) return null;
var cand = kept.slice(0, 3).join(' ');
if (/^بب/.test(cand)) cand = cand.slice(1);
return cand;
}
var D2R = Math.PI / 180, R2D = 180 / Math.PI;
function sinD(x) { return Math.sin(x * D2R); }
function cosD(x) { return Math.cos(x * D2R); }
function tanD(x) { return Math.tan(x * D2R); }
function fixAngle(a) { a = a % 360; return a < 0 ? a + 360 : a; }
function fixHour(h) { h = h % 24; return h < 0 ? h + 24 : h; }
function julian(y, m, d) {
if (m <= 2) { y -= 1; m += 12; }
var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}
function sunPosition(jd) {
var D = jd - 2451545.0;
var g = fixAngle(357.529 + 0.98560028 * D);
var q = fixAngle(280.459 + 0.98564736 * D);
var L = fixAngle(q + 1.915 * sinD(g) + 0.020 * sinD(2 * g));
var e = 23.439 - 0.00000036 * D;
var RA = Math.atan2(cosD(e) * sinD(L), cosD(L)) * R2D / 15;
RA = fixHour(RA);
var decl = Math.asin(sinD(e) * sinD(L)) * R2D;
var eqt = q / 15 - RA;
if (eqt > 12) eqt -= 24;
if (eqt < -12) eqt += 24;
return { decl: decl, eqt: eqt };
}
function tzParts(tz, date) {
var parts = new Intl.DateTimeFormat('en-US', {
timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric',
hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
}).formatToParts(date);
var o = {};
parts.forEach(function (p) { o[p.type] = parseInt(p.value, 10); });
return o;
}
function tzOffsetHours(tz, date) {
var o = tzParts(tz, date);
var asUTC = Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second);
return (asUTC - Math.floor(date.getTime() / 1000) * 1000) / 3600000;
}
var METHODS = {
egypt: { fajr: 19.5, isha: 17.5, label: 'طريقة الهيئة المصرية العامة للمساحة (فجر 19.5° وعشاء 17.5°)' },
makkah: { fajr: 18.5, ishaMinutes: 90, label: 'طريقة أم القرى (فجر 18.5° وعشاء بعد المغرب بـ90 دقيقة)' },
mwl: { fajr: 18, isha: 17, label: 'طريقة رابطة العالم الإسلامي (فجر 18° وعشاء 17°)' },
};
function prayerTimes(city, now) {
now = now || new Date();
var o = tzParts(city.tz, now);
var jd = julian(o.year, o.month, o.day) - city.lon / (15 * 24);
var method = METHODS[city.method] || METHODS.mwl;
function midDay(t) { return fixHour(12 - sunPosition(jd + t).eqt); }
function angleTime(angle, t, dir) {
var decl = sunPosition(jd + t).decl;
var cosH = (-sinD(angle) - sinD(decl) * sinD(city.lat)) / (cosD(decl) * cosD(city.lat));
if (cosH < -1 || cosH > 1) return NaN;
return midDay(t) + dir * (Math.acos(cosH) * R2D / 15);
}
function asrTime(t) {
var decl = sunPosition(jd + t).decl;
var angle = -Math.atan(1 / (1 + tanD(Math.abs(city.lat - decl)))) * R2D;
return angleTime(angle, t, 1);
}
var times = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
for (var pass = 0; pass < 2; pass++) {
times = {
fajr: angleTime(method.fajr, times.fajr / 24, -1),
sunrise: angleTime(0.833, times.sunrise / 24, -1),
dhuhr: midDay(times.dhuhr / 24),
asr: asrTime(times.asr / 24),
maghrib: angleTime(0.833, times.maghrib / 24, 1),
isha: method.ishaMinutes ? NaN : angleTime(method.isha, times.isha / 24, 1),
};
}
var night = 24 - fixHour(times.maghrib - times.sunrise);
if (!isFinite(times.fajr)) {
times.fajr = times.sunrise - (method.fajr / 60) * night;
times.highLatitude = true;
}
if (!method.ishaMinutes && !isFinite(times.isha)) {
times.isha = times.maghrib + (method.isha / 60) * night;
times.highLatitude = true;
}
var adjust = tzOffsetHours(city.tz, now) - city.lon / 15;
['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].forEach(function (k) {
times[k] = fixHour(times[k] + adjust);
});
if (method.ishaMinutes) times.isha = fixHour(times.maghrib + method.ishaMinutes / 60);
return times;
}
var KAABA = { lat: 21.4225, lon: 39.8262 };
function qibla(city) {
var dLon = (KAABA.lon - city.lon) * D2R;
var lat = city.lat * D2R, kLat = KAABA.lat * D2R;
var bearing = Math.atan2(Math.sin(dLon),
Math.cos(lat) * Math.tan(kLat) - Math.sin(lat) * Math.cos(dLon)) * R2D;
bearing = fixAngle(bearing);
var h = Math.sin((kLat - lat) / 2) * Math.sin((kLat - lat) / 2) +
Math.cos(lat) * Math.cos(kLat) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
var dist = 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
return { bearing: bearing, distanceKm: dist };
}
function directionName(bearing) {
var names = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
return names[Math.round(bearing / 45) % 8];
}
function dateLabel(tz, now) {
try {
return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
timeZone: tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
}).format(now);
} catch (e) { return ''; }
}
function prayerReply(city, now) {
var times = prayerTimes(city, now);
var method = METHODS[city.method] || METHODS.mwl;
return '🕌 مواقيت الصلاة في ' + city.name + ' النهارده (' + dateLabel(city.tz, now) + '):\n' +
'الفجر ' + fmtClock(times.fajr) + '\n' +
'الشروق ' + fmtClock(times.sunrise) + '\n' +
'الظهر ' + fmtClock(times.dhuhr) + '\n' +
'العصر ' + fmtClock(times.asr) + '\n' +
'المغرب ' + fmtClock(times.maghrib) + '\n' +
'العشاء ' + fmtClock(times.isha) + '\n' +
'ده حساب فلكي محلي بـ' + method.label + '، والمواقيت تقريبية وممكن تختلف دقائق حسب طريقة الحساب والجهة الرسمية في بلدك، فاعتمد على أذان المسجد أو الجهة الرسمية.' +
(times.highLatitude ? '\nملحوظة: في خط العرض ده صيفًا الشمس لا تنزل لزاوية الفجر/العشاء، فاتحسبا بقاعدة جزء من الليل وقد يختلفان أكثر عن الجهة الرسمية.' : '');
}
function qiblaReply(city) {
var q = qibla(city);
return '🧭 اتجاه القبلة من ' + city.name + ': ' + fmtNum(q.bearing, 0) + '° من الشمال (' +
directionName(q.bearing) + ' تقريبًا)، والمسافة لمكة المكرمة حوالي ' + fmtNum(q.distanceKm, 0) + ' كم.\n' +
'ده حساب فلكي تقريبي؛ للتأكد استخدم بوصلة مضبوطة بعيد عن المعدن والمغناطيس.';
}
function sunriseReply(city, now) {
var times = prayerTimes(city, now);
return '🌅 في ' + city.name + ' النهارده (' + dateLabel(city.tz, now) + '): الشروق ' +
fmtClock(times.sunrise) + ' والغروب ' + fmtClock(times.maghrib) +
' بتوقيت المدينة المحلي (حساب فلكي تقريبي ممكن يختلف دقيقة أو اتنين عن الرصد الرسمي).';
}
function timeReply(city, now) {
var time = '';
try {
time = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
timeZone: city.tz, hour: 'numeric', minute: '2-digit', hour12: true,
}).format(now);
} catch (e) { time = fmtClock(now.getHours() + now.getMinutes() / 60); }
return '🕐 الساعة دلوقتي في ' + city.name + ': ' + time + ' (' + dateLabel(city.tz, now) + ') بتوقيت المدينة المحلي.';
}
var CURRENCIES = [
{ code: 'USD', name: 'الدولار الأمريكي', unit: 'دولار', aliases: ['دولار امريكي', 'الدولار الامريكي', 'دولار', 'الدولار'] },
{ code: 'EUR', name: 'اليورو', unit: 'يورو', aliases: ['يورو', 'اليورو'] },
{ code: 'GBP', name: 'الجنيه الإسترليني', unit: 'جنيه إسترليني', aliases: ['جنيه استرليني', 'استرليني', 'الإسترليني', 'باوند'] },
{ code: 'SAR', name: 'الريال السعودي', unit: 'ريال سعودي', aliases: ['ريال سعودي', 'الريال السعودي', 'ريال', 'الريال'] },
{ code: 'AED', name: 'الدرهم الإماراتي', unit: 'درهم إماراتي', aliases: ['درهم اماراتي', 'الدرهم الاماراتي', 'درهم', 'الدرهم'] },
{ code: 'KWD', name: 'الدينار الكويتي', unit: 'دينار كويتي', aliases: ['دينار كويتي', 'الدينار الكويتي', 'دينار', 'الدينار'] },
{ code: 'EGP', name: 'الجنيه المصري', unit: 'جنيه مصري', aliases: ['جنيه مصري', 'الجنيه المصري', 'جنيه', 'الجنيه'] },
{ code: 'TRY', name: 'الليرة التركية', unit: 'ليرة تركية', aliases: ['ليره تركيه', 'الليره التركيه', 'ليره', 'الليره'] },
{ code: 'QAR', name: 'الريال القطري', unit: 'ريال قطري', aliases: ['ريال قطري', 'الريال القطري'] },
{ code: 'JOD', name: 'الدينار الأردني', unit: 'دينار أردني', aliases: ['دينار اردني', 'الدينار الاردني'] },
{ code: 'MAD', name: 'الدرهم المغربي', unit: 'درهم مغربي', aliases: ['درهم مغربي', 'الدرهم المغربي'] },
{ code: 'TND', name: 'الدينار التونسي', unit: 'دينار تونسي', aliases: ['دينار تونسي', 'الدينار التونسي'] },
{ code: 'DZD', name: 'الدينار الجزائري', unit: 'دينار جزائري', aliases: ['دينار جزائري', 'الدينار الجزائري'] },
{ code: 'CHF', name: 'الفرنك السويسري', unit: 'فرنك سويسري', aliases: ['فرنك سويسري', 'فرنك'] },
{ code: 'JPY', name: 'الين الياباني', unit: 'ين ياباني', aliases: ['ين ياباني', 'الين'] },
{ code: 'CNY', name: 'اليوان الصيني', unit: 'يوان صيني', aliases: ['يوان صيني', 'يوان'] },
{ code: 'AUD', name: 'الدولار الأسترالي', unit: 'دولار أسترالي', aliases: ['دولار استرالي', 'الدولار الاسترالي'] },
{ code: 'CAD', name: 'الدولار الكندي', unit: 'دولار كندي', aliases: ['دولار كندي', 'الدولار الكندي'] },
];
function findCurrencies(t) {
var hits = [];
CURRENCIES.forEach(function (cur) {
cur.aliases.forEach(function (alias) {
var a = norm(alias);
var idx = (' ' + t + ' ').indexOf(' ' + a + ' ');
if (idx !== -1) hits.push({ cur: cur, idx: idx, len: a.length });
});
});
hits.sort(function (x, y) { return x.idx - y.idx || y.len - x.len; });
var out = [], used = [];
hits.forEach(function (h) {
var overlap = used.some(function (u) { return h.idx < u.idx + u.len && u.idx < h.idx + h.len; });
if (overlap) return;
if (out.some(function (c) { return c.code === h.cur.code; })) return;
used.push(h); out.push(h.cur);
});
return out;
}
function currencyByCode(code) {
for (var i = 0; i < CURRENCIES.length; i++) if (CURRENCIES[i].code === code) return CURRENCIES[i];
return null;
}
function askCity(what) {
return 'عشان أجاوبك عن ' + what + ' محتاج أعرف المدينة. قولي اسمها زي: «' +
(what === 'الطقس' ? 'طقس القاهرة' : what === 'مواقيت الصلاة' ? 'مواقيت الصلاة في القاهرة' :
what === 'اتجاه القبلة' ? 'اتجاه القبلة من القاهرة' : what === 'الشروق والغروب' ? 'الشروق والغروب في أسوان' : 'الساعة كام في لندن') + '».';
}
function cityIntent(kind, raw, t, session, now, placeholder) {
var city = findCity(t) || sessionCity(session);
if (city) {
if (session) session.city = city.name;
if (kind === 'weather') return { kind: kind, async: true, city: city, placeholder: placeholder(city.name) };
var reply = kind === 'prayer' ? prayerReply(city, now)
: kind === 'qibla' ? qiblaReply(city)
: kind === 'sunrise' ? sunriseReply(city, now)
: timeReply(city, now);
return { kind: kind, syncReply: reply, city: city };
}
var cand = cityCandidate(raw);
if (cand) return { kind: kind, async: true, cityQuery: cand, placeholder: placeholder(cand) };
var what = kind === 'weather' ? 'الطقس' : kind === 'prayer' ? 'مواقيت الصلاة'
: kind === 'qibla' ? 'اتجاه القبلة' : kind === 'sunrise' ? 'الشروق والغروب' : 'الساعة';
return { kind: kind, syncReply: askCity(what) };
}
function detect(raw, session, now) {
var text = String(raw || '').trim();
if (!text) return null;
var t = norm(text);
now = now || new Date();
if (has(t, ['اتجاه القبله', 'القبله فين', 'قبله فين', 'فين القبله', 'القبله من', 'قبله من'])) {
return cityIntent('qibla', text, t, session, now, function (n) { return 'بحسب لك اتجاه القبلة من ' + n + '…'; });
}
var prayerName = '(الفجر|الظهر|العصر|المغرب|العشاء)';
if (has(t, ['مواقيت الصلاة', 'مواقيت الصلاه', 'اوقات الصلاة', 'أوقات الصلاة', 'وقت الصلاة', 'وقت الصلاه']) ||
new RegExp(prayerName + '\\s+(امتي|امتى|الساعه كام)').test(t) ||
new RegExp('(امتي|امتى|الساعه كام)\\s+(اذان\\s+)?' + prayerName).test(t) ||
new RegExp('(وقت|اذان)\\s+' + prayerName).test(t) ||
(has(t, ['اذان', 'أذان']) && (findCity(t) || has(t, ['امتي', 'امتى'])))) {
return cityIntent('prayer', text, t, session, now, function (n) { return 'بحسب لك مواقيت الصلاة في ' + n + '…'; });
}
if (has(t, ['الشروق والغروب', 'شروق وغروب', 'الغروب والشروق']) ||
/(الشروق|الغروب)\s+(امتي|امتى)/.test(t) ||
/(امتي|امتى)\s+(الشروق|الغروب|تشرق|تغرب|بتشرق|بتغرب)/.test(t) ||
/(الشمس\s+)?(بتشرق|بتغرب|تشرق|تغرب)\s+(امتي|امتى)/.test(t)) {
return cityIntent('sunrise', text, t, session, now, function (n) { return 'بحسب لك الشروق والغروب في ' + n + '…'; });
}
if (((/(الساعه|الوقت)\s+(كام\s+)?(دلوقتي\s+|الان\s+)?في\s+\S/.test(t)) && (has(t, ['كام']) || findCity(t))) ||
/كام\s+الساعه\s+في\s+\S/.test(t) ||
/في\s+\S+(\s+\S+)?\s+الساعه\s+كام/.test(t)) {
return cityIntent('time', text, t, session, now, function (n) { return 'بشوف لك الساعة في ' + n + '…'; });
}
var scienceGuard = has(t, ['غليان', 'انصهار', 'تجمد', 'تبخر', 'حراره الجسم', 'حرارة الجسم', 'الحراره الطبيعيه']);
if (!scienceGuard) {
var rainAsk = has(t, ['هتمطر', 'هيمطر', 'هيبقى مطر', 'هيبقي مطر']);
var weatherAsk = /(^| )((ال)?طقس|الجو)( |$)/.test(t) || has(t, ['درجه الحراره', 'درجة الحرارة']) || rainAsk ||
(has(t, ['مطر', 'امطار', 'أمطار']) && (findCity(t) || has(t, ['بكره', 'بكرة', 'النهارده', 'اليوم', 'غدا'])));
if (weatherAsk) {
var w = cityIntent('weather', text, t, session, now, function (n) { return 'بجيب لك طقس ' + n + ' الحي دلوقتي…'; });
w.rainAsk = rainAsk;
w.tomorrowAsk = has(t, ['بكره', 'بكرة', 'غدا', 'غدًا']);
return w;
}
}
if (!has(t, ['حول', 'حوّل', 'تحويل', 'خصم', 'تخفيض'])) {
if (has(t, ['اسعار العملات', 'أسعار العملات', 'سعر العملات', 'العملات اليوم', 'العملات النهارده',
'اسعار الصرف', 'أسعار الصرف', 'سعر الصرف'])) {
return { kind: 'currency-list', async: true, placeholder: 'بجيب لك أسعار العملات الحي دلوقتي…' };
}
var curs = findCurrencies(t);
if (curs.length && has(t, ['سعر', 'اسعار', 'أسعار', 'اليوم', 'النهارده', 'دلوقتي', 'الان', 'الآن', 'لحظي', 'بكام', 'بكم'])) {
var from = curs[0];
var to = curs.length > 1 ? curs[1] : currencyByCode(from.code === 'EGP' ? 'USD' : 'EGP');
return {
kind: 'currency', async: true, from: from, to: to,
placeholder: 'بجيب لك سعر ' + from.name + ' الحي دلوقتي…',
};
}
}
return null;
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
if (controller) { try { controller.abort(); } catch (e) {} }
var err = new Error('timeout'); err.code = 'timeout';
reject(err);
}, timeoutMs);
});
var request;
try {
request = Promise.resolve(fetchImpl(url, { signal: signal, headers: { Accept: 'application/json' } }));
} catch (e) { request = Promise.reject(e); }
return Promise.race([request, timeout]).then(function (res) {
clearTimeout(timer);
if (!res || (typeof res.ok === 'boolean' && !res.ok)) throw new Error('http ' + (res && res.status));
return res.json();
}, function (err) {
clearTimeout(timer);
throw err;
});
}
var WMO = {
0: 'سماء صافية', 1: 'صافي غالبًا', 2: 'غائم جزئيًا', 3: 'غائم',
45: 'ضباب', 48: 'ضباب متجمد',
51: 'رذاذ خفيف', 53: 'رذاذ', 55: 'رذاذ كثيف', 56: 'رذاذ متجمد خفيف', 57: 'رذاذ متجمد',
61: 'مطر خفيف', 63: 'مطر', 65: 'مطر غزير', 66: 'مطر متجمد خفيف', 67: 'مطر متجمد',
71: 'ثلج خفيف', 73: 'ثلج', 75: 'ثلج كثيف', 77: 'حبيبات ثلج',
80: 'زخات مطر خفيفة', 81: 'زخات مطر', 82: 'زخات مطر عنيفة',
85: 'زخات ثلج خفيفة', 86: 'زخات ثلج',
95: 'عواصف رعدية', 96: 'عواصف رعدية مع بَرَد خفيف', 99: 'عواصف رعدية مع بَرَد',
};
function wmoText(code) { return WMO[code] || 'حالة جوية متغيرة'; }
function geocode(fetchImpl, query, timeoutMs) {
var url = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(query) +
'&count=5&language=ar&format=json';
return fetchJson(fetchImpl, url, timeoutMs).then(function (data) {
var results = data && data.results;
if (!results || !results.length) return null;
results = results.slice().sort(function (a, b) {
return (b.population || 0) - (a.population || 0);
});
var r = results[0];
var method = r.country_code === 'EG' ? 'egypt' : r.country_code === 'SA' ? 'makkah' : 'mwl';
return {
name: r.name + (r.country ? '، ' + r.country : ''),
lat: r.latitude, lon: r.longitude,
tz: r.timezone || 'UTC', method: method,
};
});
}
function weatherAnswer(intent, fetchImpl, timeoutMs) {
var cityPromise = intent.city ? Promise.resolve(intent.city)
: geocode(fetchImpl, intent.cityQuery, timeoutMs);
return cityPromise.then(function (city) {
if (!city) {
return 'ملقيتش مدينة بالاسم ده في بيانات الطقس، ومش هخمن. اتأكد من اسم المدينة وجرّب تاني، زي: «طقس القاهرة».';
}
var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat + '&longitude=' + city.lon +
'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
'&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
'&timezone=auto&forecast_days=4';
return fetchJson(fetchImpl, url, timeoutMs).then(function (data) {
var cur = data && data.current, daily = data && data.daily;
if (!cur || !daily || !daily.temperature_2m_max || daily.temperature_2m_max.length < 2) {
throw new Error('bad weather data');
}
function dayLine(label, i) {
var rain = daily.precipitation_probability_max && daily.precipitation_probability_max[i] != null
? '، احتمال المطر ' + fmtNum(daily.precipitation_probability_max[i], 0) + '%' : '';
return label + ': ' + wmoText(daily.weather_code && daily.weather_code[i]) +
'، العظمى ' + fmtNum(daily.temperature_2m_max[i], 0) + '° والصغرى ' +
fmtNum(daily.temperature_2m_min[i], 0) + '°' + rain + '.';
}
var lines = [];
if (intent.rainAsk) {
var r0 = daily.precipitation_probability_max && daily.precipitation_probability_max[0];
var r1 = daily.precipitation_probability_max && daily.precipitation_probability_max[1];
lines.push('🌧️ احتمال المطر في ' + city.name + ' النهارده ' +
(r0 != null ? fmtNum(r0, 0) + '%' : 'غير مذكور في التوقع') + ' وبكره ' +
(r1 != null ? fmtNum(r1, 0) + '%' : 'غير مذكور في التوقع') + '.');
}
lines.push('🌦️ طقس ' + city.name + ' دلوقتي: ' + wmoText(cur.weather_code) +
'، الحرارة ' + fmtNum(cur.temperature_2m, 0) + '° والمحسوسة ' + fmtNum(cur.apparent_temperature, 0) +
'°، الرطوبة ' + fmtNum(cur.relative_humidity_2m, 0) + '%، والرياح ' +
fmtNum(cur.wind_speed_10m, 0) + ' كم/س.');
lines.push(dayLine('النهارده', 0));
lines.push(dayLine('بكره', 1));
var sunrise = fmtIsoClock(daily.sunrise && daily.sunrise[0]);
var sunset = fmtIsoClock(daily.sunset && daily.sunset[0]);
if (sunrise && sunset) lines.push('الشروق ' + sunrise + ' والغروب ' + sunset + ' بتوقيت المدينة.');
lines.push('المصدر: Open-Meteo — https://open-meteo.com (بيانات حية، والتوقع ممكن يتغير).');
return lines.join('\n');
});
});
}
var CURRENCY_DISCLAIMER = 'ده سعر استرشادي بيتحدث يوميًا، وممكن يختلف عن سعر البنك أو السوق لحظة بلحظة، فاتأكد من السعر قبل أي تعامل مالي.';
function currencyAnswer(intent, fetchImpl, timeoutMs) {
return fetchJson(fetchImpl, 'https://open.er-api.com/v6/latest/USD', timeoutMs).then(function (data) {
var rates = data && data.rates;
if (!rates || typeof rates.EGP !== 'number') throw new Error('bad rates data');
var updated = '';
if (data.time_last_update_utc) {
var d = new Date(data.time_last_update_utc);
if (!isNaN(d)) {
try {
updated = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
day: 'numeric', month: 'long', year: 'numeric',
}).format(d);
} catch (e) { updated = d.toISOString().slice(0, 10); }
}
}
var tail = (updated ? '\nآخر تحديث للبيانات: ' + updated + '. ' : '\n') + CURRENCY_DISCLAIMER;
if (intent.kind === 'currency-list') {
var list = ['USD', 'EUR', 'GBP', 'SAR', 'AED', 'KWD', 'TRY'];
var lines = list.filter(function (code) { return typeof rates[code] === 'number'; })
.map(function (code) {
var cur = currencyByCode(code);
return '• ' + cur.name + ': ' + fmtRate(rates.EGP / rates[code]) + ' جنيه مصري';
});
return '💱 أسعار العملات مقابل الجنيه المصري (لكل وحدة واحدة):\n' + lines.join('\n') + tail;
}
var fromRate = rates[intent.from.code], toRate = rates[intent.to.code];
if (typeof fromRate !== 'number' || typeof toRate !== 'number') throw new Error('missing rate');
var unitRate = toRate / fromRate;
if (intent.amount && intent.amount !== 1) {
return '💱 تحويل حي: ' + intent.amount + ' ' + intent.from.unit + ' = ' +
fmtRate(intent.amount * unitRate) + ' ' + intent.to.unit +
' (سعر الوحدة: 1 ' + intent.from.unit + ' = ' + fmtRate(unitRate) + ' ' + intent.to.unit + ').' + tail;
}
return '💱 سعر ' + intent.from.name + ' اليوم: 1 ' + intent.from.unit + ' = ' +
fmtRate(unitRate) + ' ' + intent.to.unit + '.' + tail;
});
}
var FAIL = {
weather: 'معلش، مقدرتش أجيب الطقس الحي دلوقتي عشان الاتصال بمصدر الطقس مش متاح، ومش هخترع درجات حرارة. جرّب تاني بعد شوية.',
currency: 'معلش، مقدرتش أجيب سعر العملة الحي دلوقتي عشان الاتصال مش متاح، ومش هخترع سعر. جرّب تاني بعد شوية.',
'currency-list': 'معلش، مقدرتش أجيب أسعار العملات الحية دلوقتي عشان الاتصال مش متاح، ومش هخترع أسعار. جرّب تاني بعد شوية.',
prayer: 'معلش، مقدرتش أوصل لبيانات المدينة دي دلوقتي عشان الاتصال مش متاح، ومش هخترع مواقيت. جرّب تاني بعد شوية أو اسأل عن مدينة معروفة زي القاهرة.',
qibla: 'معلش، مقدرتش أوصل لبيانات المدينة دي دلوقتي عشان الاتصال مش متاح، ومش هخترع اتجاه. جرّب تاني بعد شوية أو اسأل عن مدينة معروفة زي القاهرة.',
sunrise: 'معلش، مقدرتش أوصل لبيانات المدينة دي دلوقتي عشان الاتصال مش متاح، ومش هخترع مواعيد. جرّب تاني بعد شوية أو اسأل عن مدينة معروفة زي القاهرة.',
time: 'معلش، مقدرتش أوصل لبيانات المدينة دي دلوقتي عشان الاتصال مش متاح. جرّب تاني بعد شوية أو اسأل عن مدينة معروفة زي لندن.',
};
function answer(input, options) {
options = options || {};
var now = options.now || new Date();
var intent = detect(input, options.session, now);
if (!intent) return Promise.resolve(null);
if (intent.syncReply) return Promise.resolve(intent.syncReply);
var fetchImpl = ('fetchImpl' in options) ? options.fetchImpl
: (typeof fetch !== 'undefined' ? fetch : null);
if (!fetchImpl) return Promise.resolve(FAIL[intent.kind] || FAIL.weather);
var timeoutMs = Math.min(Math.max(options.timeoutMs || 8000, 100), 20000);
var work;
if (intent.kind === 'weather') {
work = weatherAnswer(intent, fetchImpl, timeoutMs);
} else if (intent.kind === 'currency' || intent.kind === 'currency-list') {
work = currencyAnswer(intent, fetchImpl, timeoutMs);
} else {
work = geocode(fetchImpl, intent.cityQuery, timeoutMs).then(function (city) {
if (!city) {
return 'ملقيتش مدينة بالاسم ده، ومش هخمن. اتأكد من اسم المدينة وجرّب تاني، أو اسأل عن مدينة معروفة زي القاهرة أو لندن.';
}
if (intent.kind === 'prayer') return prayerReply(city, now);
if (intent.kind === 'qibla') return qiblaReply(city);
if (intent.kind === 'sunrise') return sunriseReply(city, now);
return timeReply(city, now);
});
}
return work.catch(function () { return FAIL[intent.kind] || FAIL.weather; });
}
return {
detect: detect,
answer: answer,
CITIES: CITIES,
_prayerTimes: prayerTimes,
_qibla: qibla,
_findCity: findCity,
_norm: norm,
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioGrowth = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function cleanName(s) {
return String(s || '').replace(/[؟?!.،,؛:«»"']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
}
function hash(s) {
var h = 0, str = String(s || '');
for (var i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
return Math.abs(h);
}
function pick(arr, seed, offset) { return arr[(hash(seed) + (offset || 0)) % arr.length]; }
var HABIT_KEY = 'aimio-habits-v1';
var MAX_HABITS = 20;
var injectedStorage = null;
var injectedToday = null;
var memoryFallback = null;
function storage() {
if (injectedStorage) return injectedStorage;
try {
if (typeof localStorage !== 'undefined' && localStorage) return localStorage;
} catch (e) {   }
if (!memoryFallback) {
var m = {};
memoryFallback = {
getItem: function (k) { return k in m ? m[k] : null; },
setItem: function (k, v) { m[k] = String(v); },
removeItem: function (k) { delete m[k]; }
};
}
return memoryFallback;
}
function loadHabits() {
try {
var raw = storage().getItem(HABIT_KEY);
var data = raw ? JSON.parse(raw) : null;
if (data && Array.isArray(data.habits)) return data.habits.filter(function (h) {
return h && h.name && h.days && typeof h.days === 'object';
});
} catch (e) {   }
return [];
}
function saveHabits(habits) {
try { storage().setItem(HABIT_KEY, JSON.stringify({ habits: habits })); return true; }
catch (e) { return false; }
}
function dayStr(d) {
var y = d.getFullYear(), m = d.getMonth() + 1, dd = d.getDate();
return y + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
}
function today() { return injectedToday || dayStr(new Date()); }
function shiftDay(day, delta) {
var p = day.split('-');
var d = new Date(+p[0], +p[1] - 1, +p[2] + delta);
return dayStr(d);
}
function findHabit(habits, name) {
var n = norm(name);
if (!n) return null;
var i, hn;
for (i = 0; i < habits.length; i++) if (norm(habits[i].name) === n) return habits[i];
for (i = 0; i < habits.length; i++) {
hn = norm(habits[i].name);
if (hn.indexOf(n) !== -1 || n.indexOf(hn) !== -1) return habits[i];
}
return null;
}
function streak(habit) {
var t = today(), count = 0;
var cursor = habit.days[t] ? t : shiftDay(t, -1);
while (habit.days[cursor]) { count++; cursor = shiftDay(cursor, -1); }
return count;
}
function bestStreak(habit) {
var days = Object.keys(habit.days).filter(function (d) { return habit.days[d]; }).sort();
var best = 0, run = 0, prev = null;
days.forEach(function (d) {
run = (prev && shiftDay(prev, 1) === d) ? run + 1 : 1;
if (run > best) best = run;
prev = d;
});
return best;
}
function last7(habit) {
var t = today(), out = [];
for (var i = 6; i >= 0; i--) out.push(!!habit.days[shiftDay(t, -i)]);
return out;
}
function habitLine(h) {
var week = last7(h);
var doneWeek = week.filter(Boolean).length;
var marks = week.map(function (d) { return d ? '✅' : '⬜'; }).join('');
var total = Object.keys(h.days).filter(function (d) { return h.days[d]; }).length;
return '• ' + h.name + (h.days[today()] ? ' — خلصتها النهاردة 🎉' : ' — لسه النهاردة') +
'\n  آخر 7 أيام: ' + marks + ' (' + doneWeek + '/7) · السلسلة الحالية: ' + streak(h) +
' يوم · أفضل سلسلة: ' + bestStreak(h) + ' · مجموع الإنجاز: ' + total + ' يوم';
}
function habitsReport() {
var habits = loadHabits();
if (!habits.length) {
return 'لسه ما عندكش عادات متتبعة. ضيف أول عادة بقول: «ضيف عادة القراءة 10 دقايق» ' +
'وبعدين علّم عليها كل يوم بـ«عملت عادة القراءة النهاردة»، وأنا أحسب لك السلسلة والتقدم.';
}
var doneToday = habits.filter(function (h) { return h.days[today()]; }).length;
var weekTotal = 0, weekDone = 0;
habits.forEach(function (h) {
last7(h).forEach(function (d) { weekTotal++; if (d) weekDone++; });
});
var pct = weekTotal ? Math.round(weekDone / weekTotal * 100) : 0;
var lines = ['📈 تتبع عاداتك — النهاردة خلصت ' + doneToday + ' من ' + habits.length +
'، والتزام آخر 7 أيام ' + pct + '%:'];
habits.forEach(function (h) { lines.push(habitLine(h)); });
lines.push(pct >= 80 ? 'التزام ممتاز، كمل كده وحافظ على السلسلة 🔥' :
pct >= 50 ? 'تقدم كويس؛ ركّز على عادة واحدة ناقصة النهاردة وخلصها صغيرة.' :
'البداية دايمًا أصعب جزء؛ صغّر العادة لدرجة تبقى سهلة (دقيقتين بس) وعلّم عليها، والسلسلة هتكبر.');
lines.push('عاداتك محفوظة على جهازك بس. أوامر: «ضيف عادة ...»، «عملت عادة ... النهاردة»، «امسح عادة ...».');
return lines.join('\n');
}
var HABIT_IDEAS = [
['القراءة 10 دقايق', 'كتاب جنب السرير، و10 دقايق قبل النوم'],
['شرب كوباية مية أول ما تصحى', 'حط الكوباية جنب المنبه من بالليل'],
['المشي 15 دقيقة', 'بعد الغدا على طول، من غير موبايل'],
['كتابة 3 حاجات ممتن ليها', 'في نوتة الموبايل قبل النوم'],
['تمرين ضغط أو سكوات 5 دقايق', 'ابدأ بـ5 عدات بس وزوّد واحدة كل يوم'],
['مراجعة درس أو مهارة 20 دقيقة', 'وقت ثابت بعد الفطار، وموبايل صامت'],
['النوم في معاد ثابت', 'منبه قبل المعاد بساعة يفكرك تهدى'],
['ترتيب المكتب 5 دقايق', 'آخر حاجة قبل ما تقفل شغلك'],
['حفظ آية أو حديث كل يوم', 'مع صلاة الفجر أو أول اليوم'],
['من غير سوشيال أول ساعة', 'سيب الموبايل بعيد أول ما تصحى']
];
function habitSuggestions() {
var lines = ['🌱 عادات صغيرة تصنع فرق كبير — اختار واحدة أو اتنين بس في الأول:'];
HABIT_IDEAS.forEach(function (h, i) { lines.push((i + 1) + ') ' + h[0] + ' — ' + h[1]); });
lines.push('قولي «ضيف عادة القراءة 10 دقايق» وأنا أتتبعها معاك يوم بيوم بسلسلة إنجاز وتقرير أسبوعي.');
return lines.join('\n');
}
function habitPlan(name) {
var n = cleanName(name) || 'العادة الجديدة';
return '🌱 خطة بناء عادة «' + n + '» في 21 يوم:\n' +
'• الأيام 1-7 (صغّرها جدًا): اعمل أصغر نسخة ممكنة — دقيقتين بس — في نفس الوقت والمكان كل يوم، واربطها بعادة موجودة (بعد الفطار مثلًا).\n' +
'• الأيام 8-14 (ثبّت): زوّد شوية كل يومين، وعلّم على اليوم هنا بـ«عملت عادة ' + n + ' النهاردة» عشان السلسلة تحفزك.\n' +
'• الأيام 15-21 (قوّي): وصل للهدف الكامل، وجهّز خطة لليوم الصعب: النسخة الصغيرة دقيقتين تكفي عشان ما تكسرش السلسلة.\n' +
'• قاعدة ذهبية: ما تفوّتش يومين ورا بعض أبدًا؛ يوم فات مش فشل، يومين بداية عادة عكسية.\n' +
'قولي «ضيف عادة ' + n + '» وأبدأ التتبع معاك من النهاردة.';
}
function habitsDetect(raw, t) {
var m;
if (has(t, ['اقترح عادات', 'عادات مفيدة', 'عادات مفيده', 'ابدأ عادات', 'ابدا عادات', 'عايز عادات'])) {
return habitSuggestions();
}
m = raw.match(/(?:ازاي|إزاي|كيف|خطة|خطه)\s+(?:أبني|ابني|أبنى|اكوّن|اكون|أثبت|اثبت|أبدأ|ابدا)?\s*عادة\s+(.+)/) ||
raw.match(/خطة عادة\s+(.+)/);
if (m && has(t, ['ازاي', 'كيف', 'خطة', 'خطه'])) return habitPlan(m[1]);
if (/^(عاداتي|تتبع عاداتي|تقرير العادات|سلسلة عاداتي|تقدم عاداتي|عادات النهاردة)/.test(t) ||
has(t, ['وريني عاداتي', 'ايه عاداتي', 'إيه عاداتي'])) {
return habitsReport();
}
m = raw.match(/(?:ضيف|أضف|اضف|زوّد|زود)\s+عادة\s*[:：]?\s*(.+)/) ||
raw.match(/عادة جديدة\s*[:：]?\s*(.+)/) ||
raw.match(/(?:عايز|عاوز|أريد|اريد|نفسي)\s+(?:أتعود|اتعود|أتعوّد)\s+على\s+(.+)/);
if (m) {
var name = cleanName(m[1].replace(/\s*(كل يوم|يوميًا|يوميا)\s*$/, ''));
if (!name) return 'قولي اسم العادة، زي: «ضيف عادة القراءة 10 دقايق».';
var habits = loadHabits();
var existing = findHabit(habits, name);
if (existing) return 'عادة «' + existing.name + '» موجودة أصلًا في تتبعك.\n' + habitLine(existing);
if (habits.length >= MAX_HABITS) return 'وصلت لحد ' + MAX_HABITS + ' عادة متتبعة؛ امسح عادة قديمة الأول بـ«امسح عادة ...» عشان التركيز يفضل عالي.';
var habit = { name: name, created: today(), days: {} };
habits.push(habit);
if (!saveHabits(habits)) return 'معلش، مقدرتش أحفظ العادة على الجهاز دلوقتي (التخزين ممتلئ أو ممنوع). جرّب تفضي مساحة أو تسمح بالتخزين.';
return '✅ ضفت عادة «' + name + '» لتتبعك من النهاردة.\n' +
'ابدأ بنسخة صغيرة سهلة، ولما تخلصها قولي «عملت عادة ' + name + ' النهاردة» وأحسب لك السلسلة. ' +
'وقولي «عاداتي» في أي وقت عشان تشوف تقدمك.';
}
m = raw.match(/(?:امسح|احذف|شيل|ألغي|الغي)\s+عادة\s+(.+)/);
if (m) {
var hs = loadHabits();
var target = findHabit(hs, cleanName(m[1]));
if (!target) return 'ملقيتش عادة بالاسم ده في تتبعك. قولي «عاداتي» عشان تشوف أسماء عاداتك بالظبط.';
hs = hs.filter(function (h) { return h !== target; });
saveHabits(hs);
return '🗑️ مسحت عادة «' + target.name + '» من التتبع. لو عايز ترجعها قولي «ضيف عادة ' + target.name + '».';
}
m = raw.match(/(?:شيل علامة|الغي علامة|ألغي علامة|مش عملت|ما عملتش)\s+(?:عادة\s+)?(.+?)(?:\s+النهاردة|\s+اليوم)?[؟?!.]*$/);
if (m && has(t, ['علامة', 'علامه', 'مش عملت', 'ما عملتش'])) {
var hs2 = loadHabits();
var tg = findHabit(hs2, cleanName(m[1]));
if (!tg) return null;
if (!tg.days[today()]) return 'عادة «' + tg.name + '» مش متعلم عليها النهاردة أصلًا.';
delete tg.days[today()];
saveHabits(hs2);
return 'تمام، شلت علامة النهاردة من عادة «' + tg.name + '». لسه تقدر تخلصها وتقولي «عملت عادة ' + tg.name + ' النهاردة».';
}
m = raw.match(/(?:عملت|خلصت|أنجزت|انجزت|سجّل|سجل|علّم على|علم على|تم)\s+(?:عادة\s+)?(.+?)(?:\s+النهاردة|\s+اليوم)?[؟?!.]*$/);
if (m) {
var explicit = /عادة/.test(raw);
var hs3 = loadHabits();
var hit = findHabit(hs3, cleanName(m[1]));
if (!hit) {
if (!explicit) return null; 
return 'ملقيتش عادة «' + cleanName(m[1]) + '» في تتبعك. ضيفها الأول بـ«ضيف عادة ' + cleanName(m[1]) + '» وبعدين علّم عليها كل يوم.';
}
if (hit.days[today()]) return 'عادة «' + hit.name + '» متعلم عليها النهاردة أصلًا 🎉\n' + habitLine(hit);
hit.days[today()] = true;
saveHabits(hs3);
var s = streak(hit);
var cheer = s >= 30 ? 'سلسلة أسطورية! 🏆' : s >= 7 ? 'أسبوع كامل من الالتزام، عاش! 🔥' :
s >= 3 ? 'السلسلة بتكبر، كمل! 💪' : 'بداية ممتازة، بكره نكبر السلسلة.';
return '✅ سجلت إنجاز عادة «' + hit.name + '» النهاردة. ' + cheer + '\n' + habitLine(hit);
}
return null;
}
var GENRES = [
{ keys: ['كوميدي', 'كوميديا', 'مضحك'], name: 'كوميدي', tone: 'خفيف ومفارقات ذكية', beat: 'موقف محرج يتصاعد بسوء فهم بسيط' },
{ keys: ['رعب', 'مرعب', 'مخيف'], name: 'رعب', tone: 'مشحون بالتوتر والظلال', beat: 'صوت غريب يقترب ولا نرى مصدره' },
{ keys: ['رومانسي', 'حب', 'عشق'], name: 'رومانسي', tone: 'دافئ وحالم', beat: 'لقاء صدفة يغيّر خطط البطلين' },
{ keys: ['اكشن', 'أكشن', 'مطاردة', 'مطارده'], name: 'أكشن', tone: 'سريع ومليان حركة', beat: 'مطاردة تنتهي بمفاجأة' },
{ keys: ['خيال علمي', 'فضاء', 'مستقبل', 'روبوت'], name: 'خيال علمي', tone: 'مدهش وأسئلة كبيرة', beat: 'اكتشاف يقلب فهم البطل للعالم' },
{ keys: ['اطفال', 'أطفال', 'طفل'], name: 'أطفال', tone: 'بريء ومبهج', beat: 'مغامرة صغيرة بدرس كبير' },
{ keys: ['تاريخي', 'قديم', 'فرعوني', 'عباسي'], name: 'تاريخي', tone: 'مهيب وغني بالتفاصيل', beat: 'قرار مصيري في زمن مضطرب' },
{ keys: ['دراما', 'درامي', 'حزين', 'مؤثر'], name: 'دراما', tone: 'إنساني عميق', beat: 'مواجهة صريحة طال تأجيلها' }
];
function genreOf(t, topic) {
for (var i = 0; i < GENRES.length; i++) if (has(t, GENRES[i].keys)) return GENRES[i];
return pick(GENRES, topic || 'دراما', 3);
}
var HERO_NAMES = ['يوسف', 'سارة', 'عمر', 'نور', 'كريم', 'ليلى', 'آدم', 'مريم', 'حسن', 'فريدة'];
var PLACES = ['مقهى قديم في وسط البلد', 'محطة قطار وقت الفجر', 'سطح بيت يطل على النيل', 'مكتبة صغيرة ريحتها ورق وذكريات', 'ورشة نجارة في حي شعبي', 'شاطئ هادي قبل الزحمة', 'سوق قديم مليان ألوان وأصوات'];
function screenplay(topic, t) {
var g = genreOf(t, topic);
var scenes = 5;
var sm = t.match(/(\d+)\s*مشاهد/);
if (sm) scenes = Math.max(3, Math.min(8, parseInt(sm[1], 10)));
var hero = pick(HERO_NAMES, topic);
var second = pick(HERO_NAMES, topic, 4);
if (second === hero) second = pick(HERO_NAMES, topic, 5);
var place = pick(PLACES, topic, 1);
var beats = [
['الافتتاحية', 'نقابل ' + hero + ' في عالمه العادي، ونلمح من أول لقطة إن «' + topic + '» هيقلب حياته.', hero + ': «أنا تمام كده... مش ناقصني حاجة.» (وهو مش مقتنع)'],
['الشرارة', g.beat + '، و' + hero + ' يلاقي نفسه قدام اختيار ما ينفعش يهرب منه.', second + ': «لو ما اتحركتش دلوقتي، الفرصة هتضيع للأبد.»'],
['التصاعد', 'المحاولة الأولى تفشل، والثمن بيكبر، و' + hero + ' يكتشف إن المشكلة الحقيقية جواه مش بره.', hero + ': «كنت فاكر إني بهرب منهم... أنا كنت بهرب من نفسي.»'],
['نقطة التحول', 'سر قديم يظهر ويغيّر معنى كل اللي فات، و' + hero + ' يقرر يواجه بدل ما يهرب.', second + ': «أخيرًا... دي أول مرة أشوفك واقف مكانك.»'],
['الذروة', 'مواجهة أخيرة في ' + place + '، وكل الخيوط تتجمع في لحظة واحدة.', hero + ': «مهما حصل، المرة دي هكمل للآخر.»'],
['الحل', 'النتيجة مش مثالية لكنها صادقة، و' + hero + ' اتغيّر فعلًا من جواه.', hero + ': «يمكن ما كسبتش كل حاجة... بس كسبت نفسي.»'],
['مشهد إضافي', 'لقطة هادية بعد العاصفة: أثر القرار على اللي حواليه.', second + ': «عارف؟ شكلك بقى أخف.»'],
['الخاتمة', 'صورة أخيرة تربط البداية بالنهاية وتسيب أثر في المشاهد.', '(صمت... ثم ابتسامة صغيرة)']
];
var lines = [
'🎬 سيناريو «' + topic + '» — ' + g.name + '، أجواء ' + g.tone,
'الفكرة في سطر: ' + hero + ' يواجه «' + topic + '» فيكتشف إن الحل يبدأ من تغيير نفسه قبل ما يغيّر العالم.',
'الشخصيات: ' + hero + ' (البطل، عنده جرح قديم بيخفيه)، ' + second + ' (الصوت الصريح اللي بيدفعه للمواجهة).',
'المكان الأساسي: ' + place + '.',
''
];
for (var i = 0; i < scenes; i++) {
var b = beats[Math.min(i, beats.length - 1)];
var act = i === 0 ? 'الفصل الأول' : (i >= scenes - 2 ? 'الفصل الثالث' : 'الفصل الثاني');
lines.push('مشهد ' + (i + 1) + ' — ' + b[0] + ' (' + act + ')');
lines.push((i % 2 ? 'خارجي. ' : 'داخلي. ') + place + ' — ' + (i % 2 ? 'نهار' : 'ليل'));
lines.push(b[1]);
lines.push(b[2]);
lines.push('');
}
lines.push('لو عايز أكمل: قولي «طوّر السيناريو» أو اطلب حوار أطول لمشهد معين، أو غيّر النوع (كوميدي/رعب/رومانسي...).');
lines.push('ملحوظة بصراحة: ده هيكل سيناريو بقوالب إبداعية مني، نقطة بداية قوية تطوّرها بصوتك، مش نص نهائي جاهز للتصوير.');
return lines.join('\n');
}
function dialogue(a, b, topic) {
var th = topic || 'قرار صعب لازم يتاخد النهاردة';
var lines = [
'💬 حوار بين ' + a + ' و' + b + ' عن «' + th + '»:',
'',
a + ': إنت فاكر إن الموضوع سهل؟ أنا بقالي أيام مش بنام من التفكير فيه.',
b + ': عارف... بس التأجيل مش هيخليه أسهل، هيخليه أتقل.',
a + ': (يضحك بمرارة) إنت دايمًا بتقول كده، وبعدين أنا اللي بدفع التمن.',
b + ': والمرة دي أنا جنبك، مش هسيبك لوحدك. بس لازم تختار.',
a + ': طب لو اخترت غلط؟',
b + ': الغلط اللي تتعلم منه أحسن من الصح اللي ما عملتوش. يلا، قولها بصوت عالي: إنت عايز إيه بجد؟',
a + ': (صمت طويل) ...عايز أكمل. حتى لو خايف.',
b + ': يبقى اتفقنا. الخوف مش علامة وقوف، الخوف علامة إن الموضوع مهم.',
'',
'تحليل سريع للحوار: ' + a + ' بيخفي خوفه ورا التردد، و' + b + ' بيدفعه بسؤال مباشر بدل النصيحة الجاهزة — كده الحوار بيكشف الشخصيات من غير شرح. ' +
'لو عايز نسخة أطول أو بنبرة تانية (كوميدية/رومانسية/متوترة) قولي.'
];
return lines.join('\n');
}
var FLAWS = ['عنيد ما بيطلبش مساعدة', 'بيخاف من الفشل فبيأجل كل حاجة', 'بيثق في الناس بسرعة زيادة', 'بيخبي مشاعره ورا الهزار', 'مثالي لدرجة إنه ما بيبدأش أبدًا', 'بيغضب بسرعة ويندم أسرع'];
var WANTS = ['يثبت نفسه قدام أهله', 'ينقذ شغل عمره من الانهيار', 'يلاقي مكان ينتمي له', 'يصلح غلطة قديمة ما بتسيبوش ينام', 'يحقق حلم طفولته قبل ما العمر يجري', 'يحمي اللي بيحبهم مهما كان الثمن'];
var NEEDS = ['يتعلم إن طلب المساعدة مش ضعف', 'يقبل إن الكمال مش شرط للبداية', 'يسامح نفسه قبل ما يطلب سماح غيره', 'يواجه خوفه بدل ما يهرب منه', 'يختار نفسه مرة واحدة على الأقل', 'يثق إن الحب مش لازم يتشري بالتضحية دايمًا'];
var VOICES = ['جمل قصيرة وحاسمة، ما بيشرحش كتير', 'بيهزر حتى في أصعب اللحظات', 'بيتكلم بهدوء ويفكر قبل كل كلمة', 'حماسي وسريع، كلامه بيسبق تفكيره', 'بيستخدم أمثال شعبية في كل موقف'];
function characterSheet(desc, raw) {
var nameM = raw.match(/(?:اسمها|اسمه|يدعى|تدعى|اسم)\s+([^\s،,]+)/);
var name = nameM ? cleanName(nameM[1]) : pick(HERO_NAMES, desc);
var age = 18 + (hash(desc + 'age') % 35);
var lines = [
'🧑‍🎨 بطاقة شخصية: ' + name + (desc ? ' — ' + desc : ''),
'• السن التقريبي: ' + age + ' سنة',
'• عايز إيه (الهدف الظاهر): ' + pick(WANTS, desc, 1),
'• محتاج إيه فعلًا (الدرس الداخلي): ' + pick(NEEDS, desc, 2),
'• عيبه الأساسي: ' + pick(FLAWS, desc, 3),
'• أكبر خوف: ' + pick(['يخسر اللي بيحبهم', 'يكتشف إنه ضيّع عمره في الطريق الغلط', 'يبقى نسخة من الشخص اللي كان بيكرهه', 'يتفضح سرّه قدام الكل'], desc, 4),
'• طريقة كلامه: ' + pick(VOICES, desc, 5),
'• علامة مميزة: ' + pick(['بيفرك صوابعه لما يتوتر', 'دايمًا معاه دفتر صغير بيكتب فيه', 'بيشرب الشاي من غير سكر وبيفتخر بده', 'بيضحك قبل ما يقول الحقيقة الصعبة', 'بيحتفظ بتذكرة قديمة في محفظته'], desc, 6),
'• قوس التطور: يبدأ ' + pick(['هارب من المواجهة', 'مقتنع إنه مش محتاج حد', 'عايش على رضا الناس'], desc, 7) +
' وينتهي ' + pick(['واقف وبيواجه', 'قادر يطلب ويقبل المساعدة', 'مختار طريقه بنفسه'], desc, 8) + '.',
'• جملة تلخصه: «' + pick(['أنا ما بخسرش، أنا بتعلم بالطريقة الصعبة', 'سيبها عليّا... بس المرة دي بجد', 'الخوف موجود، بس أنا ماشي برضه', 'كل حاجة ليها وقتها، حتى أنا'], desc, 9) + '»',
'',
'لو عايز أكتب مشهد أو حوار للشخصية دي، قولي «اكتب حوار بين ' + name + ' وصديقه عن سره» مثلًا.'
];
return lines.join('\n');
}
function plotHelp(topic) {
var th = topic || 'قصتك';
return '🧩 تطوير حبكة «' + th + '»:\n' +
'• السؤال الدرامي: هل يقدر البطل يحقق هدفه قبل ما يخسر أهم حاجة عنده؟\n' +
'• الفصل الأول: عالم عادي + حدث يقلب كل حاجة + قرار لا رجعة فيه.\n' +
'• الفصل الثاني: محاولات وفشل متصاعد، حليف يخون أو عدو يساعد، وسر يظهر في المنتصف يغيّر المعنى.\n' +
'• الفصل الثالث: مواجهة أخيرة يدفع فيها البطل الثمن الحقيقي، ونهاية تجاوب السؤال الدرامي.\n' +
'• 3 التواءات ممكنة: 1) الهدف اللي بيجري وراه طلع هو المشكلة نفسها. 2) الشخص اللي بيحاربه بيحميه من حاجة أكبر. 3) النصر ييجي بس بثمن يغيّر البطل للأبد.\n' +
'• نهايات بديلة: نهاية سعيدة مستحقة، نهاية مرة لكن صادقة، أو نهاية مفتوحة بسؤال يفضل مع القارئ.\n' +
'قولي «اكتب سيناريو عن ' + th + '» وأحوّل الهيكل ده لمشاهد وحوار.';
}
function creativeDetect(raw, t) {
var m;
if (has(t, ['كتابة ابداعية', 'كتابة إبداعية', 'مساعد كتابة ابداعي', 'اكتب ابداعي'])) {
return '✍️ أقدر أساعدك في الكتابة الإبداعية:\n' +
'• سيناريو بمشاهد وحوار: «اكتب سيناريو كوميدي عن موظف بيحلم يبقى طباخ» (وتقدر تحدد عدد المشاهد)\n' +
'• حوار بين شخصيتين: «اكتب حوار بين أحمد وصديقه عن السفر»\n' +
'• بطاقة شخصية كاملة: «اعمل شخصية بطلة شجاعة اسمها سارة»\n' +
'• حبكة ونهايات بديلة: «طوّر قصتي عن صياد لقى كنز»\n' +
'• وكمان مقالات وقصص وشعر: «قصة عن البحر»';
}
m = raw.match(/(?:حوار|محادثة)\s+بين\s+(.+?)\s+و\s*(.+?)(?:\s+عن\s+(.+))?[؟?!.]*$/);
if (m) return dialogue(cleanName(m[1]), cleanName(m[2]), m[3] ? cleanName(m[3]) : '');
if (has(t, ['اكتب حوار', 'اعمل حوار', 'حوار عن'])) {
var tm = raw.match(/حوار\s+(?:عن|حول)\s+(.+)/);
return dialogue(pick(HERO_NAMES, raw), pick(HERO_NAMES, raw, 4), tm ? cleanName(tm[1]) : '');
}
if (has(t, ['سيناريو', 'سكريبت', 'نص مسرحي', 'مسرحية'])) {
var topicM = raw.match(/(?:عن|حول)\s+(.+)/) || raw.match(/سيناريو\s*[:：]\s*(.+)/);
var topic = topicM ? cleanName(topicM[1].replace(/\s*في\s*\d+\s*مشاهد\s*$/, '')) : '';
if (!topic || topic.length < 3) return 'تمام، اكتبلي فكرة السيناريو، زي: «اكتب سيناريو دراما عن أب بيصالح ابنه بعد سنين» — وتقدر تحدد النوع وعدد المشاهد.';
return screenplay(topic, t);
}
if (has(t, ['بطاقة شخصية', 'اعمل شخصية', 'اكتب شخصية', 'صمم شخصية', 'شخصية جديدة', 'ابني شخصية', 'أبني شخصية'])) {
var descM = raw.match(/شخصية\s+(.+)/);
return characterSheet(descM ? cleanName(descM[1]) : '', raw);
}
if (has(t, ['طوّر قصتي', 'طور قصتي', 'تطوير قصة', 'حبكة', 'افكار قصة', 'أفكار قصة', 'نهاية بديلة', 'نهايات بديلة'])) {
var pm = raw.match(/(?:عن|حول|:|：)\s*(.+)/);
return plotHelp(pm ? cleanName(pm[1]) : '');
}
if (has(t, ['اكتب مشهد', 'اعمل مشهد', 'مشهد عن'])) {
var scM = raw.match(/مشهد\s+(?:عن|حول|في)\s+(.+)/);
var scTopic = scM ? cleanName(scM[1]) : 'لقاء غير متوقع';
var hero = pick(HERO_NAMES, scTopic), second = pick(HERO_NAMES, scTopic, 4);
return '🎭 مشهد: «' + scTopic + '»\n' +
'داخلي. ' + pick(PLACES, scTopic, 1) + ' — ' + pick(['ليل', 'فجر', 'غروب'], scTopic, 2) + '\n' +
hero + ' يدخل مترددًا، و' + second + ' يرفع عينه ببطء كأنه كان مستنيه من زمان.\n' +
second + ': كنت عارف إنك هتيجي... بس ما كنتش عارف هتيجي شايل إيه معاك.\n' +
hero + ': جاي أصلّح اللي بوظته. أو على الأقل أحاول.\n' +
'(صمت ثقيل، ثم ' + second + ' يشاور على الكرسي اللي قدامه)\n' +
second + ': اقعد. الكلام الطويل ما يتقالش وانت واقف.\n\n' +
'لو عايز أكمل المشهد أو أحوّله لسيناريو كامل، قولي «اكتب سيناريو عن ' + scTopic + '».';
}
return null;
}
function cleanSide(s) {
return cleanName(String(s || '').replace(/^(?:بين|عن)\s+/, '').replace(/\s*(?:من حيث|من ناحية).+$/, ''));
}
function parseCompare(raw, t) {
var m = raw.match(/(?:قارن|مقارنة|الفرق|فرق|قارنلي|قارن لي)\s+بين\s+(.+)/) ||
raw.match(/مقارنة\s+(.+?)\s+و\s*(.+)/);
var rest = null, a = null, b = null;
if (m && m.length === 2) rest = m[1];
else if (m && m.length === 3) { a = m[1]; b = m[2]; }
if (rest) {
var split = rest.match(/^(.+?)\s+و\s+(.+)$/) || rest.match(/^(.+?)\s+و(.+)$/);
if (!split) return null;
a = split[1]; b = split[2];
}
if (!a) {
m = raw.match(/(?:أيهما|ايهما|مين|من)\s+(?:أفضل|افضل|أحسن|احسن|أقوى|اقوى|أكبر|اكبر)?\s*(.+?)\s+(?:أم|ام|ولا)\s+(.+)/);
if (m) { a = m[1]; b = m[2]; }
}
if (!a && raw.length <= 60 && /[؟?]/.test(raw)) {
m = raw.match(/^(.+?)\s+ولا\s+(.+?)[؟?!.]*$/);
if (m && !has(t, ['اعمل', 'اكتب', 'ارسم', 'فيديو', 'صورة'])) { a = m[1]; b = m[2]; }
}
if (!a || !b) return null;
var criteriaM = raw.match(/(?:من حيث|من ناحية)\s+(.+?)[؟?!.]*$/);
a = cleanSide(a); b = cleanSide(b);
if (!a || !b || a.length > 60 || b.length > 60 || norm(a) === norm(b)) return null;
if (/^[\d\s\/.\-]+$/.test(a) && /^[\d\s\/.\-]+$/.test(b)) return null;
return { a: a, b: b, criteria: criteriaM ? cleanName(criteriaM[1]) : '' };
}
function numbersIn(text) {
var found = String(text || '').match(/\d[\d,]*(?:\.\d+)?\s*(?:%|كيلومتر|متر|سنة|سنوات|يوم|أيام|ساعة|درجة|مليون|مليار|ألف)?/g);
return found ? found.slice(0, 4) : [];
}
function sideBlock(label, local, web) {
var lines = ['📌 ' + label + ':'];
var facts = [];
if (local) {
lines.push(local.a + (local.more ? ' ' + local.more : ''));
lines.push('(المصدر: ' + local.s + ')');
facts = facts.concat(numbersIn(local.a + ' ' + (local.more || '')));
}
if (web && web.found && web.summary) {
if (local) lines.push('ومن البحث الحي: ' + web.summary);
else lines.push(web.summary);
lines.push('(المصدر: ' + (web.sourceName || 'مصدر موثوق') + (web.url ? ' — ' + web.url : '') + ')');
facts = facts.concat(numbersIn(web.summary));
}
if (!local && !(web && web.found)) {
lines.push('ملقيتش معلومة موثقة عن «' + label + '» في معرفتي ولا في البحث الحي المتاح، ومش هخترع كلام عنها.');
}
if (facts.length) lines.push('أرقام مذكورة في المصادر: ' + facts.join('، '));
return lines.join('\n');
}
function composeCompare(compare, webBySide) {
webBySide = webBySide || {};
var lines = [
'⚖️ مقارنة بين «' + compare.a + '» و«' + compare.b + '»' +
(compare.criteria ? ' من حيث ' + compare.criteria : '') + ':',
'',
sideBlock(compare.a, compare.localA, webBySide.a),
'',
sideBlock(compare.b, compare.localB, webBySide.b),
'',
'🔍 عشان تقارن بنفسك اسأل عن كل طرف: إيه تعريفه ووظيفته؟ إيه أهم مميزاته وحدوده؟ ' +
'وإيه الأرقام الموثقة عنه (حجم/سرعة/تكلفة/عمر)؟' +
(compare.criteria ? ' وركّز خصوصًا على معيارك: ' + compare.criteria + '.' : ''),
'مش هعلن «فائز» من غير معاييرك، لأن الأفضل بيختلف حسب هدفك وظروفك. ' +
'قولي معيارك الأهم (سعر؟ جودة؟ سرعة؟ فايدة؟) وأرتب لك المقارنة عليه بالأدلة اللي فوق.'
];
return lines.join('\n');
}
function compareDetect(raw, t, ctx) {
var parsed = parseCompare(raw, t);
if (!parsed) return null;
var searchKB = ctx && ctx.searchKB, cnorm = (ctx && ctx.norm) || norm;
function lookup(side) {
if (!searchKB) return null;
return searchKB(cnorm(side)) || searchKB(cnorm(side.replace(/^ال/, ''))) || null;
}
var compare = {
a: parsed.a, b: parsed.b, criteria: parsed.criteria,
localA: lookup(parsed.a), localB: lookup(parsed.b),
liveSides: []
};
var wantsLive = has(t, ['ابحث', 'بحث', 'دور', 'دوّر', 'من الانترنت', 'من النت', 'مصادر']);
if (wantsLive || !compare.localA) compare.liveSides.push('a');
if (wantsLive || !compare.localB) compare.liveSides.push('b');
var placeholder = compare.liveSides.length
? '⚖️ بقارن بين «' + compare.a + '» و«' + compare.b + '» من معرفتي وببحث حيًا في مصادر موثوقة عن اللي ناقصني…'
: composeCompare(compare, {});
return { reply: placeholder, compare: compare };
}
function isGrowthRequest(raw) {
var t = norm(raw);
return has(t, ['عادة', 'عاداتي', 'سيناريو', 'حوار بين', 'شخصية', 'حبكة', 'قارن بين', 'الفرق بين', 'مقارنة بين']) ||
!!parseCompare(String(raw || ''), t);
}
function detect(rawInput, ctx) {
var raw = String(rawInput || '').trim();
if (!raw) return null;
var t = norm(raw);
if (has(t, ['فيديو', 'video'])) return null; 
var cmp = compareDetect(raw, t, ctx);
if (cmp) return cmp;
var hab = habitsDetect(raw, t);
if (hab) return hab;
var cre = creativeDetect(raw, t);
if (cre) return cre;
return null;
}
return {
detect: detect,
isGrowthRequest: isGrowthRequest,
composeCompare: composeCompare,
_parseCompare: parseCompare,
_habitsReport: habitsReport,
_setStorage: function (s) { injectedStorage = s; },
_setToday: function (d) { injectedToday = d; },
_loadHabits: loadHabits
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDocs = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(v) {
if (!Number.isFinite(v)) return String(v);
var r = Math.round(v * 100) / 100;
return Number.isInteger(r) ? String(r) : String(r);
}
function money(v) {
var r = Math.round(v * 100) / 100;
var parts = String(Math.abs(r)).split('.');
parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
return (r < 0 ? '-' : '') + parts.join('.');
}
function escXml(s) {
return String(s == null ? '' : s)
.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
.replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
function clean(s, max) {
return String(s || '').replace(/[؟?!.،,؛:«»"']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 80);
}
function todayStr() {
var d = new Date();
var m = d.getMonth() + 1, dd = d.getDate();
return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
}
var COLORS = ['#38bdf8', '#fbbf24', '#34d399', '#f472b6', '#818cf8', '#fb923c',
'#22d3ee', '#a78bfa', '#4ade80', '#f87171', '#e879f9', '#2dd4bf'];
function parseLabeled(raw, stripRe) {
var i = raw.search(/[:：]/);
var data = i >= 0 ? raw.slice(i + 1) : raw.replace(stripRe, '');
var segments = digits(data).split(/[،؛\n|]+|,\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
var items = [];
segments.forEach(function (seg) {
var m = seg.match(/^(.+?)[\s:=]+(-?\d+(?:\.\d+)?)\s*%?$/);
if (m && /[^\d.\-\s]/.test(m[1])) {
var label = m[1].replace(/^(?:و|ثم)\s+/, '').trim();
var value = parseFloat(m[2]);
if (label && Number.isFinite(value) && label.length <= 40) items.push({ label: label, value: value });
return;
}
var n = seg.match(/^-?\d+(?:\.\d+)?$/);
if (n) items.push({ label: 'نقطة ' + (items.length + 1), value: parseFloat(seg) });
});
return items;
}
function titleFrom(raw, kindRe, fallback) {
var m = raw.match(kindRe);
return m && m[1] && clean(m[1], 40) ? clean(m[1], 40) : fallback;
}
function pieChart(raw, t) {
if (!has(t, ['رسم دائري', 'بياني دائري', 'مخطط دائري', 'دائره بيانيه', 'pie chart', 'رسم الدائره'])) return null;
var items = parseLabeled(raw, /^.*?(?:دائري|pie chart)/i);
if (items.length < 2)
return { reply: 'اكتب الأسماء والقيم بعد نقطتين، زي: «رسم دائري: أكل 40، مواصلات 25، ترفيه 35».' };
if (items.some(function (x) { return x.value < 0; }))
return { reply: 'الرسم الدائري ما ينفعش بقيم سالبة؛ اكتب قيم موجبة، زي: «رسم دائري: أكل 40، مواصلات 25».' };
var truncated = items.length > 12;
if (truncated) items = items.slice(0, 12);
var total = items.reduce(function (a, x) { return a + x.value; }, 0);
if (total <= 0) return { reply: 'مجموع القيم صفر، فمش هقدر أرسم دائرة. اكتب قيم أكبر من صفر.' };
var title = titleFrom(raw, /دائري\s*(?:ل|عن)?\s*([^:：\d]{2,40})[:：]/, 'رسم دائري');
var W = 800, H = 500, cx = 250, cy = 265, r = 175;
var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H +
'" width="100%" role="img" font-family="sans-serif">',
'<rect width="' + W + '" height="' + H + '" rx="18" fill="#0b1226"/>',
'<text x="' + (W / 2) + '" y="44" text-anchor="middle" font-size="26" font-weight="bold" fill="#e2e8f0">' +
escXml(title) + '</text>'];
var angle = -Math.PI / 2;
items.forEach(function (it, idx) {
var frac = it.value / total;
var sweep = frac * Math.PI * 2;
var color = COLORS[idx % COLORS.length];
if (frac >= 0.9999) {
parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '"/>');
} else if (frac > 0) {
var x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
var x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep);
var large = sweep > Math.PI ? 1 : 0;
parts.push('<path d="M' + cx + ' ' + cy + ' L' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
' Z" fill="' + color + '" stroke="#0b1226" stroke-width="2"/>');
if (frac >= 0.05) {
var mid = angle + sweep / 2;
var lx = cx + r * 0.62 * Math.cos(mid), ly = cy + r * 0.62 * Math.sin(mid);
parts.push('<text x="' + lx.toFixed(1) + '" y="' + (ly + 6).toFixed(1) +
'" text-anchor="middle" font-size="19" font-weight="bold" fill="#0b1226">' +
fmt(Math.round(frac * 1000) / 10) + '%</text>');
}
}
angle += sweep;
var ly2 = 110 + idx * 34;
if (ly2 < H - 20) {
parts.push('<rect x="480" y="' + (ly2 - 16) + '" width="20" height="20" rx="4" fill="' + color + '"/>');
var label = it.label.length > 22 ? it.label.slice(0, 21) + '…' : it.label;
parts.push('<text x="510" y="' + ly2 + '" font-size="18" fill="#e2e8f0">' +
escXml(label) + ' — ' + fmt(it.value) + ' (' + fmt(Math.round(frac * 1000) / 10) + '%)</text>');
}
});
parts.push('</svg>');
var hi = items.reduce(function (a, b) { return b.value > a.value ? b : a; });
var reply = '🥧 ده الرسم الدائري (' + items.length + ' جزء، المجموع ' + fmt(total) + '):\n' +
items.map(function (x) {
return '• ' + x.label + ': ' + fmt(x.value) + ' (' + fmt(Math.round(x.value / total * 1000) / 10) + '%)';
}).join('\n') +
'\nأكبر جزء: ' + hi.label + ' بنسبة ' + fmt(Math.round(hi.value / total * 1000) / 10) + '%.' +
(truncated ? '\nعرضت أول 12 جزء بس عشان الرسم يبقى واضح.' : '');
return { reply: reply, svg: parts.join('') };
}
function lineChart(raw, t) {
if (!has(t, ['رسم خطي', 'بياني خطي', 'مخطط خطي', 'line chart'])) return null;
var items = parseLabeled(raw, /^.*?(?:خطي|line chart)/i);
if (items.length < 2)
return { reply: 'اكتب القيم بعد نقطتين، زي: «رسم خطي لمبيعات: يناير 10، فبراير 15، مارس 22» أو أرقام بس: «رسم خطي: 10، 15، 22».' };
var truncated = items.length > 24;
if (truncated) items = items.slice(0, 24);
var title = titleFrom(raw, /خطي\s*(?:ل|عن)?\s*([^:：\d]{2,40})[:：]/, 'رسم خطي');
var W = 800, H = 500, padL = 70, padR = 30, padT = 70, padB = 80;
var plotW = W - padL - padR, plotH = H - padT - padB;
var values = items.map(function (x) { return x.value; });
var max = Math.max.apply(null, values), min = Math.min.apply(null, values);
if (max === min) { max += 1; min -= 1; }
var pad = (max - min) * 0.08; max += pad; min -= pad;
var x = function (i) { return padL + (items.length === 1 ? plotW / 2 : plotW * i / (items.length - 1)); };
var y = function (v) { return padT + plotH - (v - min) / (max - min) * plotH; };
var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H +
'" width="100%" role="img" font-family="sans-serif">',
'<rect width="' + W + '" height="' + H + '" rx="18" fill="#0b1226"/>',
'<text x="' + (W / 2) + '" y="42" text-anchor="middle" font-size="26" font-weight="bold" fill="#e2e8f0">' +
escXml(title) + '</text>'];
for (var g = 0; g <= 4; g++) {
var gv = min + (max - min) * g / 4, gy = y(gv);
parts.push('<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) +
'" stroke="#1e293b" stroke-width="1"/>');
parts.push('<text x="' + (padL - 10) + '" y="' + (gy + 5).toFixed(1) +
'" text-anchor="end" font-size="15" fill="#94a3b8">' + escXml(fmt(Math.round(gv * 100) / 100)) + '</text>');
}
parts.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) +
'" stroke="#475569" stroke-width="2"/>');
parts.push('<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) +
'" stroke="#475569" stroke-width="2"/>');
var pts = items.map(function (it, i) { return x(i).toFixed(1) + ',' + y(it.value).toFixed(1); }).join(' ');
parts.push('<polyline points="' + pts + '" fill="none" stroke="#38bdf8" stroke-width="3.5" ' +
'stroke-linejoin="round" stroke-linecap="round"/>');
items.forEach(function (it, i) {
parts.push('<circle cx="' + x(i).toFixed(1) + '" cy="' + y(it.value).toFixed(1) +
'" r="5.5" fill="#0b1226" stroke="#38bdf8" stroke-width="3"/>');
if (items.length <= 14) {
parts.push('<text x="' + x(i).toFixed(1) + '" y="' + (y(it.value) - 13).toFixed(1) +
'" text-anchor="middle" font-size="16" font-weight="bold" fill="#f1f5f9">' + escXml(fmt(it.value)) + '</text>');
var label = it.label.length > 12 ? it.label.slice(0, 11) + '…' : it.label;
parts.push('<text x="' + x(i).toFixed(1) + '" y="' + (H - padB + 28) +
'" text-anchor="middle" font-size="15" fill="#cbd5e1">' + escXml(label) + '</text>');
}
});
parts.push('</svg>');
var n = values.length, sx = 0, sy = 0, sxy = 0, sxx = 0;
values.forEach(function (v, i) { sx += i; sy += v; sxy += i * v; sxx += i * i; });
var slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
var mean = sy / n;
var relChange = mean !== 0 ? slope * (n - 1) / Math.abs(mean) : 0;
var trend = relChange > 0.10 ? 'صاعد 📈' : relChange < -0.10 ? 'هابط 📉' : 'مستقر تقريبًا ➖';
var first = values[0], last = values[n - 1];
var pct = first !== 0 ? Math.round((last - first) / Math.abs(first) * 1000) / 10 : null;
var hi = items.reduce(function (a, b) { return b.value > a.value ? b : a; });
var lo = items.reduce(function (a, b) { return b.value < a.value ? b : a; });
var reply = '📈 ده الرسم الخطي (' + n + ' نقطة):\n' +
'الاتجاه العام: ' + trend + ' — من ' + fmt(first) + ' إلى ' + fmt(last) +
(pct !== null ? ' (' + (pct > 0 ? '+' : '') + fmt(pct) + '%)' : '') + '\n' +
'الأعلى: ' + hi.label + ' (' + fmt(hi.value) + ') • الأقل: ' + lo.label + ' (' + fmt(lo.value) + ')' +
' • المتوسط: ' + fmt(Math.round(mean * 100) / 100) +
(truncated ? '\nعرضت أول 24 نقطة بس عشان الرسم يبقى واضح.' : '');
return { reply: reply, svg: parts.join('') };
}
function currencyOf(raw) {
var m = raw.match(/(جنيه|ريال|درهم|دولار|دينار|يورو)/);
return m ? m[1] : 'جنيه';
}
function invoice(raw, t, isQuote) {
var cur = currencyOf(raw);
var body = digits(raw);
var discountPct = null, taxPct = null;
var dm = body.match(/خصم\s*(?:بنسبة\s*)?(\d+(?:\.\d+)?)\s*%/);
if (dm) discountPct = parseFloat(dm[1]);
var tm = body.match(/(?:ضريبة|قيمة مضافة|قيمه مضافه)\s*(?:بنسبة\s*)?(\d+(?:\.\d+)?)\s*%/);
if (tm) taxPct = parseFloat(tm[1]);
var i = body.search(/[:：]/);
var data = i >= 0 ? body.slice(i + 1) : body.replace(/^.*?(?:فاتورة|فاتوره|عرض سعر|عرض أسعار|عرض اسعار)/, '');
var segments = data.split(/[،؛\n|]+|,\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
var items = [];
segments.forEach(function (seg) {
if (/خصم|ضريبة|قيمة مضافة|قيمه مضافه/.test(seg) && /%/.test(seg)) return;
var m = seg.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(?:×|x|\*|في)\s*(\d+(?:\.\d+)?)\s*(?:جنيه|ريال|درهم|دولار|دينار|يورو)?\s*$/i) ||
seg.match(/^(.+?)\s+(?:عدد|كمية|كميه)\s*(\d+(?:\.\d+)?)\s*(?:بسعر|سعر)\s*(\d+(?:\.\d+)?)/) ||
seg.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(?:جنيه|ريال|درهم|دولار|دينار|يورو)?\s*$/);
if (!m) return;
var name = clean(m[1].replace(/^(?:و|ثم)\s+/, ''), 50);
if (!name || /^\d+$/.test(name)) return;
var qty = m.length > 3 ? parseFloat(m[2]) : 1;
var price = m.length > 3 ? parseFloat(m[3]) : parseFloat(m[2]);
if (qty > 0 && price >= 0) items.push({ name: name, qty: qty, price: price });
});
var kind = isQuote ? 'عرض سعر' : 'فاتورة';
if (!items.length)
return 'اكتب بنود ' + (isQuote ? 'عرض السعر' : 'الفاتورة') + ' بعد نقطتين، زي: «اعمل ' + kind +
': قميص 2×300، بنطلون 1×500، خصم 10%، ضريبة 14%» — الخصم والضريبة اختيارية وبنسبك انت.';
if (discountPct !== null && (discountPct < 0 || discountPct > 100))
return 'نسبة الخصم لازم تكون بين 0% و100%.';
if (taxPct !== null && (taxPct < 0 || taxPct > 100))
return 'نسبة الضريبة لازم تكون بين 0% و100%.';
var subtotal = items.reduce(function (a, x) { return a + x.qty * x.price; }, 0);
var discount = discountPct ? subtotal * discountPct / 100 : 0;
var afterDiscount = subtotal - discount;
var tax = taxPct ? afterDiscount * taxPct / 100 : 0;
var total = afterDiscount + tax;
var date = todayStr();
var num = (isQuote ? 'Q-' : 'INV-') + date.replace(/-/g, '') + '-' +
String(items.length) + String(Math.round(total) % 1000);
var lines = ['🧾 ' + kind + ' رقم ' + num + ' — التاريخ: ' + date, ''];
items.forEach(function (x, idx) {
lines.push((idx + 1) + ') ' + x.name + ' — ' + fmt(x.qty) + ' × ' + money(x.price) +
' = ' + money(x.qty * x.price) + ' ' + cur);
});
lines.push('', 'الإجمالي قبل الخصم والضريبة: ' + money(subtotal) + ' ' + cur);
if (discountPct) lines.push('خصم ' + fmt(discountPct) + '%: −' + money(discount) + ' ' + cur);
if (taxPct) lines.push('ضريبة ' + fmt(taxPct) + '%: +' + money(tax) + ' ' + cur);
lines.push('💰 الإجمالي المستحق: ' + money(total) + ' ' + cur);
lines.push('', isQuote
? 'ده عرض سعر مبدئي بالأسعار اللي كتبتها انت؛ راجعه وحدد مدة صلاحيته وشروط الدفع والتسليم قبل ما تبعته للعميل.'
: 'راجع البنود والأسعار والخصم والضريبة كويس قبل ما تبعت الفاتورة، وتأكد من بيانات العميل وطريقة الدفع.');
return lines.join('\n');
}
function invoiceDetect(raw, t) {
if (has(t, ['قسم فاتوره', 'تقسيم فاتوره', 'قسم الحساب'])) return null; 
var isQuote = has(t, ['عرض سعر', 'عرض اسعار', 'عرض أسعار', 'كوتيشن', 'quotation']);
var isInvoice = has(t, ['فاتوره', 'invoice']);
if (!isQuote && !isInvoice) return null;
return invoice(raw, t, isQuote);
}
function receipt(raw, t, ctx) {
if (!has(t, ['ايصال استلام', 'إيصال استلام', 'وصل استلام', 'ايصال قبض', 'إيصال قبض'])) return null;
var body = digits(raw);
var amountM = body.match(/(\d[\d,]*(?:\.\d+)?)/);
var fromM = body.match(/من\s+(.+?)(?:\s+مقابل|\s+عن\s|\s+نظير|$)/);
var forM = body.match(/(?:مقابل|نظير|عن)\s+(.+?)[؟?!.]*$/);
if (!amountM || !fromM || !clean(fromM[1], 50))
return 'اكتب المبلغ واسم اللي دفعه وسبب الدفع، زي: «إيصال استلام 5000 جنيه من أحمد مقابل تصميم شعار».';
var amount = parseFloat(amountM[1].replace(/,/g, ''));
var cur = currencyOf(raw);
var payer = clean(fromM[1].replace(/\d[\d,.]*\s*(?:جنيه|ريال|درهم|دولار|دينار|يورو)?/g, ''), 50);
var reason = forM ? clean(forM[1], 80) : '';
if (!payer) return 'اكتب اسم اللي دفع، زي: «إيصال استلام 5000 جنيه من أحمد مقابل تصميم شعار».';
var words = '';
if (ctx && typeof ctx.numberWords === 'function' && Number.isInteger(amount) &&
amount >= 0 && amount <= 999999999999) {
words = ' (' + ctx.numberWords(amount) + ' ' + cur + ' فقط لا غير)';
}
var lines = [
'🧾 إيصال استلام — التاريخ: ' + todayStr(), '',
'استلمت من السيد/ة: ' + payer,
'مبلغًا وقدره: ' + money(amount) + ' ' + cur + words
];
if (reason) lines.push('وذلك مقابل: ' + reason);
lines.push('', 'المستلم: ....................    التوقيع: ....................',
'', 'راجع الاسم والمبلغ والسبب قبل الطباعة أو الإرسال، واحتفظ بنسخة عندك.');
return lines.join('\n');
}
function installmentsTable(raw, t) {
if (!has(t, ['جدول اقساط', 'جدول أقساط', 'جدول القسط', 'جدول سداد', 'جدول الاقساط', 'جدول الأقساط'])) return null;
var body = digits(raw);
var amountM = body.match(/(?:اقساط|أقساط|قسط|سداد)\s*(\d[\d,]*(?:\.\d+)?)/) ||
body.match(/(\d[\d,]*(?:\.\d+)?)\s*(?:جنيه|ريال|درهم|دولار)?\s*على/);
var monthsM = body.match(/على\s*(\d+)\s*(?:شهر|شهور|أشهر|اشهر)/) ||
body.match(/(\d+)\s*(?:شهر|شهور|أشهر|اشهر)/);
var yearsM = body.match(/على\s*(\d+(?:\.\d+)?)\s*(?:سنة|سنوات|سنين|عام)/);
var rateM = body.match(/(?:فائدة|فائده|فايدة|فايده)\s*(?:بنسبة\s*)?(\d+(?:\.\d+)?)\s*%/);
var annual = has(t, ['سنويه', 'سنوية', 'في السنه', 'في السنة', 'كل سنه', 'كل سنة']);
if (!amountM || (!monthsM && !yearsM && !/سنتين|(?:على|لمدة)\s*(?:سنة|سنه)(?:\s|$)/.test(body)))
return 'اكتب المبلغ وعدد الشهور، زي: «جدول أقساط 12000 على 12 شهر بفائدة 10%» — الفائدة اختيارية وبنسبتك انت.';
var principal = parseFloat(amountM[1].replace(/,/g, ''));
var months = monthsM ? parseInt(monthsM[1], 10)
: yearsM ? Math.round(parseFloat(yearsM[1]) * 12)
: /سنتين/.test(body) ? 24 : /(?:على|لمدة)\s*(?:سنة|سنه)(?:\s|$)/.test(body) ? 12 : 0;
var rate = rateM ? parseFloat(rateM[1]) : 0;
if (principal <= 0 || months < 1) return 'المبلغ وعدد الشهور لازم يكونوا أكبر من صفر.';
if (months > 120) return 'أقدر أعرض جدول لحد 120 شهر (10 سنين) عشان يبقى مقروء؛ قسّم المدة أو قلل عدد الشهور.';
var interest = annual ? principal * rate / 100 * (months / 12) : principal * rate / 100;
var total = principal + interest;
var monthly = Math.round(total / months * 100) / 100;
var cur = currencyOf(raw);
var lines = ['🗓️ جدول أقساط: ' + money(principal) + ' ' + cur + ' على ' + months + ' شهر' +
(rate ? ' بفائدة ' + fmt(rate) + '%' + (annual ? ' سنويًا' : ' إجمالية على كامل المبلغ') : ' من غير فائدة') + ':',
'إجمالي الفائدة: ' + money(interest) + ' ' + cur + ' • الإجمالي اللي هيتدفع: ' + money(total) + ' ' + cur +
' • القسط الشهري: ' + money(monthly) + ' ' + cur, '',
'الشهر | القسط | المتبقي بعد الدفع'];
var paid = 0;
for (var i = 1; i <= months; i++) {
var pay = i === months ? Math.round((total - paid) * 100) / 100 : monthly;
paid = Math.round((paid + pay) * 100) / 100;
var remaining = Math.round((total - paid) * 100) / 100;
lines.push(i + ' | ' + money(pay) + ' | ' + money(remaining));
}
lines.push('', 'الحساب ده بفائدة بسيطة' + (annual ? ' سنوية' : ' إجمالية') +
' بالنسبة اللي كتبتها انت؛ الفائدة الحقيقية والرسوم بتختلف حسب الجهة والبنك، فراجع العقد قبل ما تلتزم.');
return lines.join('\n');
}
function certificate(raw, t) {
if (!has(t, ['شهاده تقدير', 'شهادة تقدير', 'شهاده تكريم', 'شهادة تكريم', 'شهاده شكر', 'شهادة شكر'])) return null;
var name = '', reason = '';
var m = raw.match(/باسم\s+(.+?)(?:\s+(?:ل|عن|بسبب|تقديرًا|تقديرا)\s+|\s+ل(?=[\u0621-\u064A]))(.+?)[؟?!.]*$/) ||
raw.match(/شهاد[ةه]\s+(?:تقدير|تكريم|شكر)\s+(?:ل|إلى|الى)\s*(.+?)(?:\s+(?:عن|بسبب|ل)\s+|\s+ل(?=[\u0621-\u064A]))(.+?)[؟?!.]*$/) ||
raw.match(/باسم\s+(.+?)[؟?!.]*$/);
if (m) { name = clean(m[1], 50); reason = m[2] ? clean(m[2], 90) : ''; }
if (!name)
return { reply: 'اكتب اسم صاحب الشهادة وسببها، زي: «شهادة تقدير باسم سارة محمد لتفوقها في الرياضيات».' };
if (!reason) reason = 'تقديرًا لجهوده المميزة';
var W = 1000, H = 700;
var nameSize = name.length > 24 ? 44 : name.length > 16 ? 54 : 64;
var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H +
'" width="100%" role="img" font-family="sans-serif">' +
'<rect width="' + W + '" height="' + H + '" rx="24" fill="#0b1226"/>' +
'<rect x="28" y="28" width="' + (W - 56) + '" height="' + (H - 56) + '" rx="18" fill="none" stroke="#d4af37" stroke-width="3"/>' +
'<rect x="44" y="44" width="' + (W - 88) + '" height="' + (H - 88) + '" rx="14" fill="none" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>' +
'<circle cx="' + (W / 2) + '" cy="128" r="42" fill="none" stroke="#d4af37" stroke-width="3"/>' +
'<text x="' + (W / 2) + '" y="146" text-anchor="middle" font-size="44" fill="#d4af37">★</text>' +
'<text x="' + (W / 2) + '" y="238" text-anchor="middle" font-size="52" font-weight="bold" fill="#f5d67b">شهادة تقدير</text>' +
'<text x="' + (W / 2) + '" y="292" text-anchor="middle" font-size="24" fill="#cbd5e1">تُمنح هذه الشهادة إلى</text>' +
'<text x="' + (W / 2) + '" y="372" text-anchor="middle" font-size="' + nameSize + '" font-weight="bold" fill="#e2e8f0">' +
escXml(name) + '</text>' +
'<line x1="300" y1="398" x2="700" y2="398" stroke="#d4af37" stroke-width="2"/>' +
'<text x="' + (W / 2) + '" y="452" text-anchor="middle" font-size="27" fill="#cbd5e1">' + escXml(reason) + '</text>' +
'<text x="180" y="600" text-anchor="middle" font-size="20" fill="#94a3b8">التاريخ: ' + todayStr() + '</text>' +
'<text x="820" y="578" text-anchor="middle" font-size="26" font-weight="bold" fill="#f5d67b">AMXO AI</text>' +
'<line x1="720" y1="596" x2="920" y2="596" stroke="#475569" stroke-width="1.5"/>' +
'<text x="820" y="624" text-anchor="middle" font-size="17" fill="#94a3b8">التوقيع</text>' +
'</svg>';
return {
reply: '🏆 جهزت شهادة تقدير باسم «' + name + '» — ' + reason + '. تقدر تحفظ الصورة وتطبعها أو تبعتها.',
svg: svg
};
}
function isDocsRequest(raw) {
var t = norm(raw);
return has(t, ['رسم دائري', 'بياني دائري', 'مخطط دائري', 'رسم خطي', 'بياني خطي', 'مخطط خطي', 'عرض سعر', 'عرض اسعار',
'ايصال استلام', 'وصل استلام', 'ايصال قبض', 'جدول اقساط', 'جدول القسط', 'جدول سداد',
'شهاده تقدير', 'شهاده تكريم', 'شهاده شكر']) ||
(has(t, ['فاتوره']) && !has(t, ['قسم فاتوره', 'تقسيم فاتوره']));
}
function detect(rawInput, ctx) {
var raw = String(rawInput || '').trim();
if (!raw) return null;
var t = norm(raw);
if (has(t, ['فيديو', 'video'])) return null; 
if (/^(ما|ايه|يعني|عرف|تعريف|اشرح)(\s|$)/.test(t) &&
!has(t, ['اعمل', 'اكتب', 'جهز', 'اصنع', 'ارسم'])) return null;
var res = pieChart(raw, t) || lineChart(raw, t) || certificate(raw, t) ||
receipt(raw, t, ctx) || installmentsTable(raw, t) || invoiceDetect(raw, t);
if (!res) return null;
return typeof res === 'string' ? { reply: res } : res;
}
return { detect: detect, isDocsRequest: isDocsRequest };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioLangKids = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
.replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) {
return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; });
}
function hash(s) {
var h = 0, str = String(s || '');
for (var i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
return Math.abs(h);
}
function pick(arr, seed) { return arr[hash(seed) % arr.length]; }
var IDENTITY = 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.';
var URL_RE = /https?:\/\/[^\s<>"'()\[\]{}،؛]+/i;
function findUrl(raw) {
var m = String(raw || '').match(URL_RE);
if (!m) return null;
return m[0].replace(/[.!؟?،؛:]+$/, '');
}
function isPrivateHost(host) {
host = String(host || '').toLowerCase();
if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return true;
var m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
if (m) {
var a = +m[1], b = +m[2];
if (a === 10 || a === 127 || a === 0) return true;
if (a === 172 && b >= 16 && b <= 31) return true;
if (a === 192 && b === 168) return true;
if (a === 169 && b === 254) return true;
}
if (host === '::1' || host.indexOf('[') === 0) return true;
return false;
}
function validPublicUrl(url) {
try {
var u = new URL(url);
if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
if (isPrivateHost(u.hostname)) return null;
return u;
} catch (e) { return null; }
}
function decodeEntities(s) {
return String(s || '')
.replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<')
.replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#0?39;|&apos;/gi, "'")
.replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(+n); })
.replace(/&#x([0-9a-f]+);/gi, function (_, n) { return String.fromCharCode(parseInt(n, 16)); });
}
function stripTags(html) {
return decodeEntities(String(html || '')
.replace(/<script[\s\S]*?<\/script>/gi, ' ')
.replace(/<style[\s\S]*?<\/style>/gi, ' ')
.replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
.replace(/<!--[\s\S]*?-->/g, ' ')
.replace(/<\/(p|div|li|h[1-6]|tr|section|article|blockquote)>/gi, '\n')
.replace(/<br\s*\/?>/gi, '\n')
.replace(/<[^>]+>/g, ' '))
.replace(/[ \t]+/g, ' ')
.replace(/\n\s*\n+/g, '\n')
.trim();
}
function metaContent(html, names) {
for (var i = 0; i < names.length; i++) {
var re = new RegExp('<meta[^>]+(?:name|property)=["\']' + names[i] + '["\'][^>]*content=["\']([^"\']*)["\']', 'i');
var m = html.match(re);
if (m && m[1].trim()) return decodeEntities(m[1]).trim();
var re2 = new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:name|property)=["\']' + names[i] + '["\']', 'i');
m = html.match(re2);
if (m && m[1].trim()) return decodeEntities(m[1]).trim();
}
return '';
}
function extractHtml(html, url) {
html = String(html || '').slice(0, 900000);
var titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
var title = metaContent(html, ['og:title']) || (titleM ? stripTags(titleM[1]) : '');
var description = metaContent(html, ['og:description', 'description', 'twitter:description']);
var body = html;
var art = html.match(/<article[\s\S]*?<\/article>/i);
var main = html.match(/<main[\s\S]*?<\/main>/i);
if (art && stripTags(art[0]).length > 400) body = art[0];
else if (main && stripTags(main[0]).length > 400) body = main[0];
else {
var bm = html.match(/<body[\s\S]*?<\/body>/i);
if (bm) body = bm[0];
}
body = body
.replace(/<header[\s\S]*?<\/header>/gi, ' ')
.replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
.replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
.replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
.replace(/<form[\s\S]*?<\/form>/gi, ' ');
var lines = stripTags(body).split('\n').map(function (l) { return l.trim(); })
.filter(function (l) { return l.length >= 40; });
var seen = {}, uniq = [];
lines.forEach(function (l) {
var k = l.slice(0, 90);
if (!seen[k]) { seen[k] = 1; uniq.push(l); }
});
var text = uniq.join('\n');
if (text.length < 200 && description) text = description;
return { title: title || url, description: description, text: text, url: url };
}
var STOP = {};
'في من الى علي عن ان ما لا لم لن هو هي كان كانت يكون تكون هذا هذه ذلك تلك مع عند بين غير كل ايضا ثم او قد لقد سوف يتم تم بعد قبل نحو ذات نفس خلال حول عليه عليها فيه فيها منه منها به بها له لها وهو وهي اما اذا لو حتى لكن بل بينما حيث كما كي لكي بسبب لدى the a an and or of to in is are was were be been it its this that with for on as at by from'.split(' ')
.forEach(function (w) { STOP[w] = 1; });
function summarizeText(text, want) {
var sents = (String(text || '').replace(/\s+/g, ' ').match(/[^.!؟?。\n]+[.!؟?。]?/g) || [])
.map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 25 && s.length < 420; });
if (!sents.length) return { summary: '', points: [], keywords: [] };
var freq = {};
sents.forEach(function (s) {
norm(s).split(' ').forEach(function (w) {
if (w.length >= 4 && !STOP[w] && !/^\d+$/.test(w)) freq[w] = (freq[w] || 0) + 1;
});
});
var kw = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 8);
var scored = sents.map(function (s, i) {
var score = norm(s).split(' ').reduce(function (a, w) { return a + (freq[w] || 0); }, 0) / Math.sqrt(Math.max(8, s.length));
if (i === 0) score *= 1.5; else if (i === 1) score *= 1.2;
if (/\d/.test(s)) score *= 1.2;
return { s: s, i: i, score: score };
});
var picked = scored.slice().sort(function (a, b) { return b.score - a.score; })
.slice(0, Math.min(want || 4, sents.length)).sort(function (a, b) { return a.i - b.i; });
return {
summary: picked.map(function (x) { return x.s; }).join(' '),
points: picked.map(function (x) { return x.s; }),
keywords: kw
};
}
function composeLinkSummary(page, opts) {
opts = opts || {};
var words = page.text.split(/\s+/).filter(Boolean).length;
var sm = opts.summarizeFn ? opts.summarizeFn(page.text, 'medium') : summarizeText(page.text, 4);
var summary = sm.summary || page.description || '';
var points = (sm.points && sm.points.length ? sm.points : summarizeText(page.text, 4).points) || [];
var kw = (sm.keywords || []).map(function (k) { return typeof k === 'string' ? k : k.word; }).filter(Boolean);
var lines = ['🔗 ملخص الصفحة: ' + page.title];
if (summary) lines.push('', summary);
if (points.length > 1) {
lines.push('', 'أهم النقاط:');
points.slice(0, 5).forEach(function (p, i) { lines.push((i + 1) + '. ' + p); });
}
if (kw.length) lines.push('', 'أهم الكلمات: ' + kw.slice(0, 6).join('، '));
lines.push('', 'المصدر: ' + page.url);
lines.push('(' + words + ' كلمة تقريبًا، وقت القراءة حوالي ' + Math.max(1, Math.round(words / 180)) + ' دقيقة. الملخص استخراجي من نص الصفحة نفسه.)');
return lines.join('\n');
}
function fetchWithTimeout(fetchFn, url, ms) {
if (typeof AbortController !== 'undefined') {
var ctrl = new AbortController();
var timer = setTimeout(function () { ctrl.abort(); }, ms || 12000);
return fetchFn(url, { signal: ctrl.signal, redirect: 'follow' })
.then(function (r) { clearTimeout(timer); return r; }, function (e) { clearTimeout(timer); throw e; });
}
return fetchFn(url, { redirect: 'follow' });
}
function summarizeUrl(url, opts) {
opts = opts || {};
var fetchFn = opts.fetchFn || (typeof fetch !== 'undefined' ? fetch : null);
var u = validPublicUrl(url);
if (!u) return Promise.resolve('الرابط ده مش صالح أو مش عام، فمش هقدر أقراه. ابعت رابط صفحة عامة بيبدأ بـ https://');
if (!fetchFn) return Promise.resolve('المتصفح الحالي مش بيدعم جلب الصفحات. انسخ نص الصفحة والصقه هنا وأنا ألخصه، أو ارفعها كملف من زر +.');
var wiki = u.hostname.match(/^([a-z-]+)\.(?:m\.)?wikipedia\.org$/i);
var jobs = [];
if (wiki && /\/wiki\//.test(u.pathname)) {
var title = decodeURIComponent(u.pathname.split('/wiki/')[1] || '');
jobs.push(function () { return fetchWithTimeout(fetchFn,
'https://' + wiki[1] + '.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title), 10000)
.then(function (r) { if (!r.ok) throw new Error('wiki ' + r.status); return r.json(); })
.then(function (j) {
if (!j || !j.extract) throw new Error('wiki empty');
return { title: j.title || title, description: j.description || '', text: j.extract, url: url };
}); });
}
jobs.push(function () { return fetchWithTimeout(fetchFn, url, 12000).then(function (r) {
if (!r.ok) throw new Error('http ' + r.status);
var ct = '';
try { ct = (r.headers && r.headers.get && r.headers.get('content-type')) || ''; } catch (e) {   }
if (ct && !/text\/html|text\/plain|application\/xhtml/i.test(ct)) throw new Error('type ' + ct);
return r.text();
}).then(function (html) {
var page = extractHtml(html, url);
if (!page.text || page.text.length < 120) throw new Error('empty page');
return page;
}); });
var chain = Promise.reject(new Error('start'));
jobs.forEach(function (job) {
chain = chain.catch(function () { return job(); });
});
return chain.then(function (page) {
return composeLinkSummary(page, opts);
}).catch(function () {
return 'حاولت أقرأ الرابط ده لكن الموقع منع القراءة المباشرة من المتصفح (أو الصفحة محتاجة تسجيل دخول)، ومش هخترع محتواها.\n' +
'المصدر: ' + url + '\n' +
'الحل: انسخ نص الصفحة والصقه هنا واكتب «لخص»، أو ارفعها كملف من زر +، وأنا ألخصها فورًا.';
});
}
function linkDetect(raw, t) {
var url = findUrl(raw);
if (!url) return null;
var rest = norm(raw.replace(url, ' '));
var wants = has(t, ['لخص', 'تلخيص', 'ملخص', 'اقرا الرابط', 'اقرأ الرابط', 'افتح الرابط', 'ايه اللي في الرابط', 'ما في الرابط', 'summarize', 'summary']);
if (wants || rest.length <= 2) {
return { reply: 'بقرأ الصفحة وألخصها لك بالمصدر…', linkSummary: { url: url } };
}
return null;
}
var EN_TOPICS = {
daily: { ar: 'يومك', q: ['How was your day today?', 'What did you do this morning?', 'What are you going to do tomorrow?', 'What time do you usually wake up?'] },
family: { ar: 'العائلة', q: ['Tell me about your family. How many people are in your family?', 'Do you have any brothers or sisters?', 'Who are you closest to in your family?'] },
work: { ar: 'الشغل والدراسة', q: ['What do you do? Do you work or study?', 'What is your dream job?', 'What is the hardest part of your work or studies?'] },
food: { ar: 'الأكل', q: ['What is your favorite food?', 'Can you cook? What do you cook best?', 'Do you prefer tea or coffee? Why?'] },
travel: { ar: 'السفر', q: ['Which city would you like to visit one day?', 'Do you prefer the sea or the mountains?', 'What was your best trip ever?'] },
hobbies: { ar: 'الهوايات', q: ['What do you like to do in your free time?', 'Do you like football? Which team do you support?', 'What kind of music or movies do you like?'] },
weather: { ar: 'الجو', q: ['What is the weather like in your city today?', 'Which season do you like most? Why?', 'Do you like rain?'] },
dreams: { ar: 'الأحلام', q: ['What is your biggest dream?', 'Where do you see yourself in five years?', 'What skill do you want to learn this year?'] }
};
var EN_TOPIC_WORDS = [
['daily', ['يومي', 'يومك', 'روتين', 'daily', 'routine']],
['family', ['عائله', 'عيله', 'اسره', 'family']],
['work', ['شغل', 'عمل', 'دراسه', 'وظيفه', 'work', 'job', 'study']],
['food', ['اكل', 'طعام', 'مطعم', 'food', 'restaurant']],
['travel', ['سفر', 'رحله', 'سياحه', 'travel', 'trip']],
['hobbies', ['هوايات', 'هوايه', 'hobbies', 'hobby', 'رياضه', 'كوره']],
['weather', ['جو', 'طقس', 'weather']],
['dreams', ['احلام', 'حلم', 'مستقبل', 'dreams', 'future']]
];
function enTopicFrom(t) {
for (var i = 0; i < EN_TOPIC_WORDS.length; i++) {
if (has(t, EN_TOPIC_WORDS[i][1])) return EN_TOPIC_WORDS[i][0];
}
return null;
}
var EN_FIXES = [
[/\bi is\b/i, 'I am', 'مع I نستخدم am'],
[/\bi are\b/i, 'I am', 'مع I نستخدم am'],
[/\bhe don't\b/i, "he doesn't", 'مع he/she/it نستخدم doesn\'t'],
[/\bshe don't\b/i, "she doesn't", 'مع he/she/it نستخدم doesn\'t'],
[/\bthey was\b/i, 'they were', 'مع they نستخدم were'],
[/\bwe was\b/i, 'we were', 'مع we نستخدم were'],
[/\bi am agree\b/i, 'I agree', 'agree فعل، فلا نضع am قبلها'],
[/\bi have (\d+) years\b/i, 'I am $1 years old', 'العمر يُقال بـ I am ... years old'],
[/\bmore better\b/i, 'better', 'better وحدها تكفي، بلا more'],
[/\bmore easier\b/i, 'easier', 'easier وحدها تكفي، بلا more'],
[/\binformations\b/i, 'information', 'information لا تُجمع'],
[/\bchilds\b/i, 'children', 'جمع child هو children'],
[/\bpeoples\b/i, 'people', 'people جمع أصلًا'],
[/\bi didn't went\b/i, "I didn't go", 'بعد didn\'t يأتي الفعل في المصدر'],
[/\bdid you went\b/i, 'did you go', 'بعد did يأتي الفعل في المصدر'],
[/\bi will to\b/i, 'I will', 'بعد will يأتي الفعل مباشرة بلا to'],
[/\bi want learn\b/i, 'I want to learn', 'want يتبعها to + فعل'],
[/\bi am from egypt and i live in\b/i, null, null],
[/\byesterday i go\b/i, 'yesterday I went', 'yesterday تحتاج ماضيًا: went'],
[/\blast night i watch\b/i, 'last night I watched', 'last night تحتاج ماضيًا'],
[/\bi no like\b/i, "I don't like", 'النفي في المضارع بـ don\'t'],
[/\bshe go to\b/i, 'she goes to', 'مع she نضيف es للفعل'],
[/\bhe play\b/i, 'he plays', 'مع he نضيف s للفعل في المضارع'],
[/\bthanks you\b/i, 'thank you', 'الصواب thank you أو thanks'],
[/\bi very like\b/i, 'I really like', 'very لا تأتي قبل الفعل هكذا؛ استخدم really']
];
function enCorrection(raw) {
for (var i = 0; i < EN_FIXES.length; i++) {
var f = EN_FIXES[i];
if (f[1] && f[0].test(raw)) {
return '✏️ Small correction: say "' + raw.replace(f[0], f[1]).trim() + '" (' + f[2] + ').';
}
}
return '';
}
function enNextQuestion(session, seed) {
var topic = EN_TOPICS[session.englishTopic] || EN_TOPICS.daily;
session.englishTurns = (session.englishTurns || 0) + 1;
return topic.q[session.englishTurns % topic.q.length];
}
function enStart(session, topicKey) {
session.englishMode = true;
session.englishTopic = topicKey || 'daily';
session.englishTurns = 0;
var topic = EN_TOPICS[session.englishTopic];
return 'Great! Let\'s practice English together. 🇬🇧\n' +
'Topic: ' + topic.ar + '. I will ask you questions, and gently correct your mistakes.\n' +
'اكتب بالإنجليزية على قد ما تقدر، ولو عايز توقف اكتب «وقف الانجليزي».\n\n' +
topic.q[0];
}
function enReply(raw, t, session) {
var low = ' ' + raw.toLowerCase().replace(/[؟?!.،,]/g, ' ').replace(/\s+/g, ' ') + ' ';
var fix = enCorrection(raw);
var head = fix ? fix + '\n' : '';
function done(text, askNext) {
return head + text + (askNext === false ? '' : '\n\n' + enNextQuestion(session, raw));
}
if (/\b(who made you|who created you|who is your creator|your creator)\b/.test(low)) return IDENTITY;
if (/\bwho are you\b/.test(low)) return IDENTITY;
if (/\b(hello|hi|hey|good morning|good evening|good afternoon)\b/.test(low) && raw.length < 40) {
return done('Hello! Nice to meet you. How are you today?');
}
if (/\bhow are you\b/.test(low)) return done('I\'m great, thank you! And you? How is your day going?');
if (/\b(i am|i'm) (fine|good|great|ok|okay|happy|tired|sad|busy)\b/.test(low)) {
var mood = low.match(/\b(fine|good|great|ok|okay|happy|tired|sad|busy)\b/)[1];
var react = { tired: 'Oh, take some rest. A short break helps a lot.', sad: 'I\'m sorry to hear that. I hope your day gets better.', busy: 'Busy days can be hard. What are you working on?', happy: 'That\'s wonderful to hear!' }[mood] || 'Good to hear that!';
return done(react);
}
var nameM = raw.match(/\bmy name is\s+([A-Za-z]+)/i);
if (nameM) { session.enName = nameM[1]; return done('Nice to meet you, ' + nameM[1] + '! Where are you from?'); }
if (/\bwhat is your name\b/.test(low)) return done('My name is AMXO. What is your name?');
var fromM = raw.match(/\bi (?:am|'m) from\s+([A-Za-z ]{2,30})/i);
if (fromM) return done(fromM[1].trim() + ' sounds like a nice place! What do you like most about it?');
if (/\bwhere are you from\b/.test(low)) return done('I live here in this app, ready to help you anytime. Where are you from?');
var ageM = raw.match(/\bi (?:am|'m)\s+(\d{1,3})(?:\s+years old)?\b/i);
if (ageM) return done('Nice! What do you do — do you work or study?');
if (/\bhow old are you\b/.test(low)) return done('I don\'t have an age, I\'m an AI assistant. How old are you?');
if (/\bi (?:work|am working) as\b/.test(low) || /\bi am a\b/.test(low)) return done('That sounds interesting! Do you enjoy your work?');
if (/\bi (?:am a student|study)\b/.test(low)) return done('Great! What is your favorite subject?');
if (/\bmy favou?rite\b/.test(low)) return done('Nice choice! Why do you like it so much?');
if (/\bi (?:like|love|enjoy)\b/.test(low)) return done(pick(['That\'s great!', 'Nice! I like that too.', 'Sounds fun!'], raw) + ' How often do you do it?');
if (/\bi (?:don'?t|do not) like\b/.test(low) || /\bi hate\b/.test(low)) return done('I understand, everyone has different taste. What do you like instead?');
if (/\bthank(s| you)\b/.test(low)) return done('You\'re welcome! Shall we continue?', false) + '\n\n' + enNextQuestion(session, raw);
if (/\b(bye|goodbye|see you)\b/.test(low)) {
session.englishMode = false;
return head + 'Goodbye! You did a great job today. Come back anytime to practice more. 👋\n(وقفنا المحادثة الإنجليزية، اكتب «اتكلم معايا انجليزي» لما تحب نكمل.)';
}
if (/\bi don'?t know\b/.test(low) || /\bnot sure\b/.test(low)) {
return done('No problem! Try a short answer. You can start with "I think..." or "Maybe...".');
}
if (/\bwhat does .* mean\b/.test(low) || /\bmeaning of\b/.test(low)) {
return head + 'اكتب الكلمة بالعربي وأنا أترجمها، زي: «ترجم: مكتبة»، أو اسألني «كلمات عن السفر».\n\n' + enNextQuestion(session, raw);
}
if (/\byes\b/.test(low) && raw.length < 30) return done('Great! Tell me more about it.');
if (/^\s*no\b/i.test(raw) && raw.length < 30) return done('Okay, no problem. Let\'s try another question.');
if (/\bbecause\b/.test(low)) return done('Good use of "because"! That makes your English sound natural.');
if (raw.trim().split(/\s+/).length >= 4) {
return done(pick(['Interesting! Tell me more.', 'I see. That sounds good.', 'Nice sentence! Keep going.', 'Great, I understand you well.'], raw));
}
return done('Good try! Can you make a longer sentence? For example: "I like it because it is fun."');
}
var GRAMMAR = [
{ keys: ['present simple', 'المضارع البسيط', 'مضارع بسيط'], title: 'Present Simple — المضارع البسيط',
body: 'نستخدمه للحقائق والعادات اليومية.\n• I/You/We/They + فعل: I play football every Friday.\n• He/She/It + فعل + s: She plays tennis. He watches TV.\n• النفي: don\'t / doesn\'t + فعل: I don\'t like coffee. She doesn\'t work here.\n• السؤال: Do you speak English? Does he live in Cairo?',
q: 'اختر الصح: She ___ to school every day. (a) go (b) goes (c) going', a: 'b', alt: ['goes'], explain: 'مع She نضيف es للفعل: goes.' },
{ keys: ['present continuous', 'المضارع المستمر', 'مضارع مستمر'], title: 'Present Continuous — المضارع المستمر',
body: 'نستخدمه لشيء يحدث الآن.\n• am/is/are + فعل + ing: I am studying now. They are playing.\n• كلمات دالة: now, at the moment, today.\n• النفي: He is not sleeping. السؤال: Are you listening?',
q: 'اختر الصح: Look! The baby ___ . (a) sleep (b) is sleeping (c) sleeps yesterday', a: 'b', alt: ['is sleeping'], explain: 'Look! تعني الآن، فنستخدم is sleeping.' },
{ keys: ['past simple', 'الماضي البسيط', 'ماضي بسيط', 'زمن الماضي'], title: 'Past Simple — الماضي البسيط',
body: 'نستخدمه لحدث انتهى في الماضي: yesterday, last night, ago.\n• أفعال منتظمة + ed: watched, played, visited.\n• أفعال شاذة: go→went, see→saw, eat→ate, buy→bought.\n• النفي: didn\'t + مصدر: I didn\'t go. السؤال: Did you see it?',
q: 'اختر الصح: Yesterday I ___ to the market. (a) go (b) went (c) goes', a: 'b', alt: ['went'], explain: 'ماضي go هو went.' },
{ keys: ['future', 'المستقبل', 'will', 'going to'], title: 'Future — المستقبل',
body: '• will + فعل لقرار لحظي أو وعد: I will help you.\n• going to + فعل لخطة مقررة: We are going to travel tomorrow.\n• النفي: won\'t. السؤال: Will you come?',
q: 'اختر الصح: Watch out! You ___ fall. (a) are going to (b) goes (c) went', a: 'a', alt: ['are going to'], explain: 'تنبؤ من موقف حاضر: are going to.' },
{ keys: ['comparative', 'المقارنة', 'comparatives', 'superlative'], title: 'Comparatives — المقارنة',
body: '• صفة قصيرة + er + than: taller than, faster than.\n• صفة طويلة: more + صفة + than: more beautiful than.\n• شاذ: good→better→best، bad→worse→worst.\n• الأفضل: the tallest, the most beautiful.',
q: 'اختر الصح: Cairo is ___ than Alexandria. (a) big (b) bigger (c) biggest', a: 'b', alt: ['bigger'], explain: 'مع than نستخدم bigger.' },
{ keys: ['modal', 'can', 'must', 'should', 'الافعال الناقصة'], title: 'Modals — can / must / should',
body: '• can = أستطيع: I can swim. Can you help me?\n• must = يجب (إلزام): You must stop.\n• should = يُفضّل (نصيحة): You should rest.\n• بعدها فعل في المصدر بلا to: He can speaks ✗ → He can speak ✓',
q: 'اختر الصح: You look tired. You ___ rest. (a) should (b) cans (c) to should', a: 'a', alt: ['should'], explain: 'نصيحة = should + فعل.' },
{ keys: ['conditional', 'الشرط', 'if'], title: 'First Conditional — الشرط الأول',
body: 'لاحتمال حقيقي في المستقبل:\nIf + present simple, will + فعل\n• If it rains, we will stay at home.\n• If you study, you will succeed.',
q: 'اختر الصح: If you hurry, you ___ the bus. (a) catch (b) will catch (c) catches', a: 'b', alt: ['will catch'], explain: 'بعد If مضارع، والنتيجة will + فعل.' },
{ keys: ['passive', 'المبني للمجهول', 'مجهول'], title: 'Passive — المبني للمجهول',
body: 'نركز على الحدث لا الفاعل: be + التصريف الثالث.\n• The house was built in 1990.\n• English is spoken here.\n• The letter will be sent tomorrow.',
q: 'اختر الصح: The room ___ every day. (a) cleans (b) is cleaned (c) clean', a: 'b', alt: ['is cleaned'], explain: 'الغرفة تُنظَّف: is cleaned.' },
{ keys: ['preposition', 'حروف الجر', 'in on at'], title: 'Prepositions — in / on / at',
body: '• at + وقت محدد/مكان صغير: at 7 o\'clock, at home, at school.\n• on + يوم/سطح: on Friday, on the table.\n• in + شهر/سنة/مدينة/داخل: in June, in 2026, in Cairo, in the box.',
q: 'اختر الصح: The meeting is ___ Monday ___ 9 o\'clock. (a) in / on (b) on / at (c) at / in', a: 'b', alt: ['on / at', 'on at'], explain: 'اليوم on، والساعة at.' },
{ keys: ['article', 'a an the', 'ادوات التعريف'], title: 'Articles — a / an / the',
body: '• a + صوت ساكن: a book, a university (صوتها يو).\n• an + صوت متحرك: an apple, an hour (الـh صامتة).\n• the لشيء محدد معروف: the sun, the book on the table.',
q: 'اختر الصح: I saw ___ elephant at the zoo. (a) a (b) an (c) the', a: 'b', alt: ['an'], explain: 'elephant تبدأ بصوت متحرك: an.' }
];
var VOCAB = {
travel: { ar: 'السفر', words: [['airport', 'مطار', 'إيربورت'], ['ticket', 'تذكرة', 'تيكيت'], ['passport', 'جواز سفر', 'باسبورت'], ['luggage', 'أمتعة', 'لَجِدج'], ['flight', 'رحلة طيران', 'فلايت'], ['hotel', 'فندق', 'هوتيل'], ['map', 'خريطة', 'ماب'], ['journey', 'رحلة', 'جيرني']] },
food: { ar: 'الأكل', words: [['breakfast', 'فطور', 'بريكفاست'], ['delicious', 'لذيذ', 'ديليشَس'], ['hungry', 'جائع', 'هَنجري'], ['thirsty', 'عطشان', 'ثيرستي'], ['vegetables', 'خضار', 'فيجتابولز'], ['fruit', 'فاكهة', 'فروت'], ['spicy', 'حار/متبل', 'سبايسي'], ['bill', 'فاتورة', 'بيل']] },
work: { ar: 'الشغل', words: [['meeting', 'اجتماع', 'ميتينج'], ['deadline', 'موعد نهائي', 'ديدلاين'], ['salary', 'راتب', 'سالاري'], ['manager', 'مدير', 'مانيجر'], ['team', 'فريق', 'تيم'], ['project', 'مشروع', 'بروجكت'], ['experience', 'خبرة', 'إكسبيرينس'], ['interview', 'مقابلة عمل', 'إنترفيو']] },
health: { ar: 'الصحة', words: [['headache', 'صداع', 'هيديك'], ['fever', 'حمى', 'فيفر'], ['medicine', 'دواء', 'ميديسن'], ['doctor', 'طبيب', 'دوكتور'], ['pain', 'ألم', 'بين'], ['tired', 'متعب', 'تايرد'], ['healthy', 'صحي', 'هيلثي'], ['appointment', 'موعد', 'أبوينتمنت']] },
feelings: { ar: 'المشاعر', words: [['happy', 'سعيد', 'هابي'], ['sad', 'حزين', 'ساد'], ['angry', 'غاضب', 'أنجري'], ['excited', 'متحمس', 'إكسايتد'], ['nervous', 'متوتر', 'نيرفَس'], ['proud', 'فخور', 'براود'], ['surprised', 'مندهش', 'سيربرايزد'], ['calm', 'هادئ', 'كالم']] },
school: { ar: 'المدرسة', words: [['lesson', 'درس', 'ليسن'], ['homework', 'واجب', 'هوم وورك'], ['exam', 'امتحان', 'إجزام'], ['subject', 'مادة', 'سابجكت'], ['library', 'مكتبة', 'لايبراري'], ['question', 'سؤال', 'كويستشن'], ['answer', 'إجابة', 'آنسر'], ['dictionary', 'قاموس', 'ديكشنري']] }
};
var VOCAB_WORDS = [
['travel', ['سفر', 'مطار', 'travel']], ['food', ['اكل', 'طعام', 'food']],
['work', ['شغل', 'عمل', 'work']], ['health', ['صحه', 'طبيب', 'health']],
['feelings', ['مشاعر', 'احساس', 'feelings']], ['school', ['مدرسه', 'دراسه', 'school']]
];
var PHRASES = {
airport: { ar: 'المطار', lines: [['Where is the check-in desk?', 'أين مكتب تسجيل الوصول؟'], ['I would like a window seat, please.', 'أريد مقعدًا بجانب النافذة من فضلك.'], ['My flight is delayed.', 'رحلتي تأخرت.'], ['Where can I collect my luggage?', 'أين أستلم أمتعتي؟']] },
hotel: { ar: 'الفندق', lines: [['I have a reservation under the name of Ahmed.', 'عندي حجز باسم أحمد.'], ['What time is breakfast?', 'متى الفطور؟'], ['Could I have an extra towel, please?', 'هل يمكنني الحصول على منشفة إضافية؟'], ['The air conditioner is not working.', 'التكييف لا يعمل.']] },
restaurant: { ar: 'المطعم', lines: [['A table for two, please.', 'طاولة لشخصين من فضلك.'], ['What do you recommend?', 'بماذا تنصح؟'], ['I would like grilled chicken, please.', 'أريد دجاجًا مشويًا من فضلك.'], ['The bill, please.', 'الفاتورة من فضلك.']] },
doctor: { ar: 'الطبيب', lines: [['I have a headache and a fever.', 'عندي صداع وحمى.'], ['It hurts here.', 'يؤلمني هنا.'], ['How often should I take this medicine?', 'كم مرة آخذ هذا الدواء؟'], ['I feel much better now.', 'أشعر بتحسن كبير الآن.']] },
shopping: { ar: 'التسوق', lines: [['How much is this?', 'كم سعر هذا؟'], ['Do you have a smaller size?', 'هل عندك مقاس أصغر؟'], ['Can I pay by card?', 'هل يمكنني الدفع بالبطاقة؟'], ['That is too expensive for me.', 'هذا غالٍ عليّ.']] },
interview: { ar: 'مقابلة عمل', lines: [['I have three years of experience in this field.', 'عندي خبرة ثلاث سنوات في هذا المجال.'], ['I work well in a team.', 'أعمل جيدًا ضمن فريق.'], ['I am a fast learner.', 'أتعلم بسرعة.'], ['When will I hear from you?', 'متى سأسمع منكم؟']] }
};
var PHRASE_WORDS = [
['airport', ['مطار', 'airport']], ['hotel', ['فندق', 'hotel']],
['restaurant', ['مطعم', 'restaurant']], ['doctor', ['طبيب', 'دكتور', 'doctor']],
['shopping', ['تسوق', 'شراء', 'shopping']], ['interview', ['مقابله', 'interview']]
];
var OTHER_LANGS = {
french: { ar: 'الفرنسية', words: [['Bonjour', 'مرحبًا', 'بونجور'], ['Merci', 'شكرًا', 'ميرسي'], ['Comment allez-vous ?', 'كيف حالك؟', 'كومون تالي فو'], ['Je m\'appelle Ahmed', 'اسمي أحمد', 'جو مابيل أحمد'], ['Au revoir', 'إلى اللقاء', 'أو ريفوار'], ['S\'il vous plaît', 'من فضلك', 'سيل فو بليه'], ['Oui / Non', 'نعم / لا', 'وي / نون'], ['Un, deux, trois', 'واحد، اثنان، ثلاثة', 'آن، دو، تروا']] },
spanish: { ar: 'الإسبانية', words: [['Hola', 'مرحبًا', 'أولا'], ['Gracias', 'شكرًا', 'جراسياس'], ['¿Cómo estás?', 'كيف حالك؟', 'كومو إستاس'], ['Me llamo Ahmed', 'اسمي أحمد', 'مي يامو أحمد'], ['Adiós', 'إلى اللقاء', 'أديوس'], ['Por favor', 'من فضلك', 'بور فافور'], ['Sí / No', 'نعم / لا', 'سي / نو'], ['Uno, dos, tres', 'واحد، اثنان، ثلاثة', 'أونو، دوس، تريس']] },
german: { ar: 'الألمانية', words: [['Hallo', 'مرحبًا', 'هالو'], ['Danke', 'شكرًا', 'دانكه'], ['Wie geht es dir?', 'كيف حالك؟', 'في جيت إس دير'], ['Ich heiße Ahmed', 'اسمي أحمد', 'إيش هايسه أحمد'], ['Auf Wiedersehen', 'إلى اللقاء', 'أوف فيدرزين'], ['Bitte', 'من فضلك', 'بيته'], ['Ja / Nein', 'نعم / لا', 'يا / ناين'], ['Eins, zwei, drei', 'واحد، اثنان، ثلاثة', 'آينس، تسفاي، دراي']] },
italian: { ar: 'الإيطالية', words: [['Ciao', 'مرحبًا', 'تشاو'], ['Grazie', 'شكرًا', 'جراتسيه'], ['Come stai?', 'كيف حالك؟', 'كومي ستاي'], ['Mi chiamo Ahmed', 'اسمي أحمد', 'مي كيامو أحمد'], ['Arrivederci', 'إلى اللقاء', 'أريفيديرتشي'], ['Per favore', 'من فضلك', 'بير فافوري'], ['Sì / No', 'نعم / لا', 'سي / نو'], ['Uno, due, tre', 'واحد، اثنان، ثلاثة', 'أونو، دوي، تري']] },
turkish: { ar: 'التركية', words: [['Merhaba', 'مرحبًا', 'ميرهابا'], ['Teşekkür ederim', 'شكرًا', 'تشكور إيدريم'], ['Nasılsın?', 'كيف حالك؟', 'ناصلصن'], ['Benim adım Ahmed', 'اسمي أحمد', 'بينيم آدم أحمد'], ['Hoşça kal', 'إلى اللقاء', 'هوشتشا كال'], ['Lütfen', 'من فضلك', 'لوتفن'], ['Evet / Hayır', 'نعم / لا', 'إيفت / هاير'], ['Bir, iki, üç', 'واحد، اثنان، ثلاثة', 'بير، إيكي، أوتش']] }
};
var LANG_WORDS = [
['french', ['فرنساوي', 'فرنسي', 'فرنسيه', 'french', 'francais']],
['spanish', ['اسباني', 'اسبانيه', 'spanish', 'espanol']],
['german', ['الماني', 'المانيه', 'german', 'deutsch']],
['italian', ['ايطالي', 'ايطاليه', 'italian']],
['turkish', ['تركي', 'تركيه', 'turkish']]
];
function langPlan(days) {
days = Math.max(7, Math.min(90, days || 30));
var weeks = Math.ceil(days / 7);
var lines = ['📅 خطة تعلم إنجليزية في ' + days + ' يوم (30-45 دقيقة يوميًا):'];
var focus = [
'الأسبوع 1: الأساسيات — تحيات، تعريف بالنفس، المضارع البسيط، 10 كلمات يوميًا.',
'الأسبوع 2: الماضي والمستقبل، كلمات الأكل والسفر، محادثة 10 دقائق يوميًا معي.',
'الأسبوع 3: المقارنة وcan/must/should، عبارات المطعم والفندق والمطار، استماع يومي.',
'الأسبوع 4: الشرط والمبني للمجهول وحروف الجر، كتابة فقرة قصيرة يوميًا وتصحيحها.'
];
for (var i = 0; i < weeks; i++) {
lines.push(focus[i] || ('الأسبوع ' + (i + 1) + ': مراجعة + موضوع محادثة جديد + اختبار كلمات من اللي فات.'));
}
lines.push('قاعدة ذهبية: قليل دائم خير من كثير منقطع. اكتب «اتكلم معايا انجليزي» ونبدأ أول محادثة دلوقتي.');
return lines.join('\n');
}
function languageDetect(raw, t, session) {
if (session && session.grammarQuiz) {
var ans = norm(raw).replace(/^(الاجابه|الاختيار|اخترت)\s*/, '');
var q = session.grammarQuiz;
if (/^[abc]$/.test(ans) || q.alt.some(function (x) { return ans === norm(x); })) {
session.grammarQuiz = null;
var right = ans === q.a || q.alt.some(function (x) { return ans === norm(x); });
return (right ? '✅ صح! أحسنت.\n' : '❌ مش دي. الإجابة الصحيحة (' + q.a + ').\n') + q.explain +
'\nاكتب «درس قواعد» لدرس تاني، أو «اتكلم معايا انجليزي» للمحادثة.';
}
if (has(t, ['وقف', 'الغي', 'مش عايز'])) { session.grammarQuiz = null; return 'تمام، وقفنا التمرين. اكتب «درس قواعد» وقت ما تحب تكمل.'; }
}
if (has(t, ['خطة تعلم الانجليزيه', 'خطة تعلم انجليزي', 'ازاي اتعلم انجليزي', 'كيف اتعلم الانجليزيه', 'اتعلم انجليزي في'])) {
var dm = t.match(/(\d+)\s*(يوم|ايام|أيام)/);
return langPlan(dm ? +dm[1] : 30);
}
if (has(t, ['علمني', 'تعليم', 'كلمات', 'عبارات', 'اساسيات', 'أساسيات', 'اتعلم', 'لغه'])) {
for (var li = 0; li < LANG_WORDS.length; li++) {
if (has(t, LANG_WORDS[li][1])) {
var lang = OTHER_LANGS[LANG_WORDS[li][0]];
return '🌍 أساسيات ' + lang.ar + ':\n' + lang.words.map(function (w) {
return '• ' + w[0] + ' (' + w[2] + ') = ' + w[1];
}).join('\n') + '\nدي بداية بس؛ كررها بصوت عالٍ، ولو عايز كلمات أكتر عن موضوع معين قولي.';
}
}
}
if (has(t, ['عبارات', 'جمل', 'اقول ايه في', 'اقول ما في'])) {
for (var pi = 0; pi < PHRASE_WORDS.length; pi++) {
if (has(t, PHRASE_WORDS[pi][1])) {
var ph = PHRASES[PHRASE_WORDS[pi][0]];
return '🗣️ عبارات إنجليزية في ' + ph.ar + ':\n' + ph.lines.map(function (l) {
return '• ' + l[0] + '\n  (' + l[1] + ')';
}).join('\n');
}
}
}
if (has(t, ['كلمات', 'مفردات', 'vocabulary'])) {
for (var vi = 0; vi < VOCAB_WORDS.length; vi++) {
if (has(t, VOCAB_WORDS[vi][1])) {
var vc = VOCAB[VOCAB_WORDS[vi][0]];
return '📚 كلمات إنجليزية عن ' + vc.ar + ':\n' + vc.words.map(function (w) {
return '• ' + w[0] + ' (' + w[2] + ') = ' + w[1];
}).join('\n') + '\nجرّب تستخدم كلمتين منهم في جملة وابعتهالي أصححها لك.';
}
}
if (has(t, ['انجليزي', 'انجليزيه', 'english'])) {
return '📚 اختار موضوع الكلمات: السفر، الأكل، الشغل، الصحة، المشاعر، المدرسة.\nمثال: «كلمات انجليزي عن السفر».';
}
}
if (has(t, ['قواعد', 'جرامر', 'grammar', 'درس انجليزي', 'اشرح زمن'])) {
var lesson = null;
for (var gi = 0; gi < GRAMMAR.length; gi++) {
if (GRAMMAR[gi].keys.some(function (k) { return t.indexOf(norm(k)) !== -1; })) { lesson = GRAMMAR[gi]; break; }
}
if (!lesson) lesson = GRAMMAR[hash(raw + (session ? session.turns : 0)) % GRAMMAR.length];
if (session) session.grammarQuiz = { a: lesson.a, alt: lesson.alt, explain: lesson.explain };
return '📖 ' + lesson.title + '\n' + lesson.body + '\n\n✍️ تمرين: ' + lesson.q + '\nجاوب بحرف الاختيار (a أو b أو c).';
}
if (has(t, ['كلمة اليوم', 'كلمه جديده انجليزي', 'word of the day'])) {
var all = [];
Object.keys(VOCAB).forEach(function (k) { all = all.concat(VOCAB[k].words); });
var w = all[Math.floor(Date.now() / 86400000) % all.length];
return '🌟 كلمة اليوم: ' + w[0] + ' (' + w[2] + ') = ' + w[1] + '\nاعمل بيها جملة وابعتهالي.';
}
return null;
}
var KIDS_SAFETY = '🛡️ قواعد الأمان المهمة:\n' +
'1) ما تقولش اسمك الكامل ولا عنوان بيتك ولا مدرستك لأي حد على النت.\n' +
'2) ما تبعتش صورك لحد ما تعرفوش.\n' +
'3) لو حد قالك «ده سر ما تقولش لماما وبابا» — ده مش سر حلو، قول لحد كبير بتثق فيه على طول.\n' +
'4) لو حاجة خوفتك أو ضايقتك، اقفل وقول لماما أو بابا أو المدرس.';
var KIDS_STORIES = [
{ keys: ['ارنب', 'سلحفاه', 'سباق'], title: 'الأرنب والسلحفاة',
body: 'كان يا ما كان، أرنب سريع بيضحك على سلحفاة بطيئة. قالها: «انتي بطيئة أوي!»\nالسلحفاة قالت بهدوء: «تعالى نتسابق ونشوف».\nبدأ السباق، الأرنب جري بسرعة وبعدين نام تحت شجرة وهو واثق إنه هيكسب.\nالسلحفاة مشيت خطوة خطوة من غير ما تقف، وعدت الأرنب النايم ووصلت خط النهاية الأول!\n🌟 العبرة: اللي بيكمل بهدوء وثبات بيكسب، حتى لو كان بطيء.' },
{ keys: ['نحله', 'نحلة', 'عسل'], title: 'النحلة النشيطة',
body: 'نحلة صغيرة اسمها «نوسة» كانت تصحى بدري كل يوم وتزور الورد.\nأصحابها قالوا: «ارتاحي شوية!» لكن نوسة كانت تحب شغلها.\nفي آخر الصيف، الخلية بقت مليانة عسل حلو، وكل النحل شكر نوسة.\n🌟 العبرة: الشغل بحب كل يوم بيجيب نتيجة حلوة.' },
{ keys: ['نجمه', 'نجمة', 'قمر', 'سما'], title: 'النجمة الصغيرة',
body: 'نجمة صغيرة كانت زعلانة عشان نورها ضعيف جنب القمر الكبير.\nالقمر قالها: «كل واحد فينا له مكانه، وبصي تحت».\nبصت النجمة لقت طفل صغير بيبتسم لها من شباكه وبيقول: «النجمة دي صاحبتي».\nفرحت النجمة وعرفت إن نورها الصغير بيفرح قلب حد.\n🌟 العبرة: انت مهم ومميز حتى لو حاسس إنك صغير.' },
{ keys: ['قطه', 'قطة', 'عصفور', 'صداقه', 'صداقة'], title: 'القطة والعصفور',
body: 'قطة اسمها «لولو» شافت عصفور صغير وقع من عشه ومش عارف يطير.\nبدل ما تخوفه، قعدت جنبه وحمته من الهوا، وندهت مامته بصوتها.\nجت مامة العصفور وشكرتها، وبقوا أصحاب وبيتقابلوا كل يوم عند الشجرة.\n🌟 العبرة: اللطف بيصنع أصحاب حتى بين المختلفين.' },
{ keys: ['شجره', 'شجرة', 'بذره', 'بذرة'], title: 'البذرة الصبورة',
body: 'بذرة صغيرة اتزرعت في الأرض وكانت مستعجلة تكبر.\nكل يوم تسأل: «كبرت؟» والشمس تقولها: «اصبري، أنا بساعدك».\nبعد أيام طلع ورق أخضر، وبعد شهور بقت شجرة كبيرة بتظلل الأطفال وبتديهم تفاح.\n🌟 العبرة: الحاجات الحلوة بتاخد وقتها عشان تكبر.' }
];
var KIDS_RIDDLES = [
{ q: 'أنا لي أسنان كتير بس عمري ما باكل. أنا مين؟', a: ['مشط'], hint: 'بيستخدم في الشعر.' },
{ q: 'أمشي من غير رجلين، وأدخل الأذن. أنا مين؟', a: ['صوت', 'الصوت'], hint: 'تسمعه ومش تشوفه.' },
{ q: 'لي عين واحدة بس ما بشوفش. أنا مين؟', a: ['ابره', 'إبرة', 'الابره'], hint: 'بتخيط الهدوم.' },
{ q: 'كل ما تاخد مني أكبر. أنا مين؟', a: ['حفره', 'حفرة', 'الحفره'], hint: 'في الأرض.' },
{ q: 'أنا صديقك في الضلمة والنور، أقلدك في كل حاجة. أنا مين؟', a: ['ظل', 'الظل'], hint: 'يظهر لما الشمس تطلع.' },
{ q: 'بيت من غير أبواب ولا شبابيك. أنا مين؟', a: ['بيت الشعر', 'بيضه', 'بيضة'], hint: 'الكتكوت بيطلع منه.' },
{ q: 'أنا أخف من الريشة بس أقوى واحد ما يقدرش يمسكني طويل. أنا مين؟', a: ['نفس', 'النفس', 'هوا', 'هواء'], hint: 'بتتنفسه.' },
{ q: 'لي رقبة بس مفيش راس. أنا مين؟', a: ['ازازه', 'زجاجه', 'قزازه', 'ازازة'], hint: 'فيها مية.' }
];
var KIDS_LEARN = {
colors: { ar: 'الألوان', lines: ['🔴 أحمر = Red (ريد)', '🔵 أزرق = Blue (بلو)', '🟢 أخضر = Green (جرين)', '🟡 أصفر = Yellow (يلو)', '🟠 برتقالي = Orange (أورنج)', '🟣 بنفسجي = Purple (بيربل)', '⚫ أسود = Black (بلاك)', '⚪ أبيض = White (وايت)'] },
numbers: { ar: 'الأرقام', lines: ['1 واحد = One (وان)', '2 اتنين = Two (تو)', '3 تلاتة = Three (ثري)', '4 أربعة = Four (فور)', '5 خمسة = Five (فايف)', '6 ستة = Six (سيكس)', '7 سبعة = Seven (سيفن)', '8 تمانية = Eight (إيت)', '9 تسعة = Nine (ناين)', '10 عشرة = Ten (تن)'] },
animals: { ar: 'الحيوانات', lines: ['🐱 قطة = Cat (كات)', '🐶 كلب = Dog (دوج)', '🦁 أسد = Lion (لايون)', '🐘 فيل = Elephant (إليفانت)', '🐰 أرنب = Rabbit (رابيت)', '🐦 عصفور = Bird (بيرد)', '🐟 سمكة = Fish (فيش)', '🦋 فراشة = Butterfly (باترفلاي)'] },
shapes: { ar: 'الأشكال', lines: ['⭕ دايرة = Circle (سيركل)', '⬜ مربع = Square (سكوير)', '🔺 مثلث = Triangle (تراينجل)', '⭐ نجمة = Star (ستار)', '❤️ قلب = Heart (هارت)', '▭ مستطيل = Rectangle (ريكتانجل)'] },
letters: { ar: 'الحروف الإنجليزية', lines: ['A a (إيه) — Apple 🍎 تفاحة', 'B b (بي) — Ball ⚽ كورة', 'C c (سي) — Cat 🐱 قطة', 'D d (دي) — Dog 🐶 كلب', 'E e (إي) — Egg 🥚 بيضة', 'F f (إف) — Fish 🐟 سمكة', 'G g (جي) — Goat 🐐 معزة', 'H h (إتش) — Hat 🎩 قبعة'] }
};
var KIDS_LEARN_WORDS = [
['colors', ['الوان', 'ألوان', 'colors']], ['numbers', ['ارقام', 'أرقام', 'اعداد', 'numbers']],
['animals', ['حيوانات', 'animals']], ['shapes', ['اشكال', 'أشكال', 'shapes']],
['letters', ['حروف', 'letters', 'ابجديه']]
];
var KIDS_WHY = [
{ keys: ['سما زرقا', 'سماء زرقاء', 'ليه السما', 'لماذا السماء'], a: 'الشمس نورها أبيض، بس فيه كل الألوان. الهوا بيبعثر اللون الأزرق أكتر من باقي الألوان، فعينينا بتشوف السما زرقا. 🌤️' },
{ keys: ['قمر بيتبعنا', 'قمر يمشي معانا', 'ليه القمر'], a: 'القمر بعيد أوي أوي، فمهما مشينا شكله ما بيتغيرش، فيبان كأنه ماشي معانا. هو ثابت في السما وإحنا اللي بنتحرك. 🌙' },
{ keys: ['مطر بينزل', 'ليه المطر', 'مطر بييجي'], a: 'الشمس بتسخن مية البحر فتطلع بخار للسما وتعمل سحاب. لما السحاب يبرد ويتقل، المية تنزل مطر. دي دورة المية. 🌧️' },
{ keys: ['ننام', 'ليه بننام', 'نوم'], a: 'جسمنا ومخنا بيحتاجوا يرتاحوا ويشحنوا طاقة زي الموبايل. وانت نايم جسمك بيكبر وبيصلح نفسه. 😴' },
{ keys: ['بحر مالح', 'مية البحر', 'ماء البحر'], a: 'المطر بياخد أملاح من الصخور والأرض وينزل بيها على الأنهار لحد البحر، والشمس تبخر المية وتسيب الملح، فالبحر بقى مالح. 🌊' },
{ keys: ['قوس قزح', 'الوان السما بعد المطر'], a: 'نور الشمس بيعدي في نقط المطر الصغيرة فيتكسر لألوانه السبعة الجميلة، ونشوف قوس قزح. 🌈' }
];
function kidsStory(raw, t) {
for (var i = 0; i < KIDS_STORIES.length; i++) {
if (has(t, KIDS_STORIES[i].keys)) return KIDS_STORIES[i];
}
return KIDS_STORIES[hash(raw) % KIDS_STORIES.length];
}
function kidsMenu(age) {
return 'أهلًا بيك يا بطل! 🌟 أنا AMXO، صاحبك هنا.\n' +
'تحب نعمل إيه؟\n' +
'📖 «احكيلي قصة»\n' +
'🧩 «العب لغز»\n' +
'🎨 «علمني الألوان» أو الأرقام أو الحيوانات\n' +
'🔢 «ساعدني في الواجب»\n' +
'❓ اسألني أي سؤال زي «ليه السما زرقا؟»\n' +
'ولما تحب توقف وضع الأطفال اكتب «وقف وضع الاطفال».';
}
function kidsDetect(raw, t, session) {
var inKids = !!(session && session.kidsMode);
var wantsKids = has(t, ['وضع الاطفال', 'وضع أطفال', 'مساعد اطفال', 'مساعد أطفال', 'انا طفل', 'أنا طفل', 'لابني', 'لبنتي', 'لطفلي', 'قصه اطفال', 'قصة أطفال', 'قصص اطفال', 'لغز للاطفال', 'الغاز اطفال', 'ألغاز أطفال']);
if (has(t, ['وقف وضع الاطفال', 'وقف وضع الأطفال', 'اخرج من وضع الاطفال', 'اقفل وضع الاطفال'])) {
if (session) { session.kidsMode = null; session.kidsQuiz = null; }
return 'تمام، قفلنا وضع الأطفال. أنا معاك بالوضع العادي دلوقتي.';
}
if (has(t, ['شغل وضع الاطفال', 'فعل وضع الاطفال', 'افتح وضع الاطفال', 'وضع الاطفال']) && !inKids) {
var ageM = t.match(/(\d{1,2})\s*(سنه|سنين|سنة|اعوام)/);
if (session) session.kidsMode = { age: ageM ? +ageM[1] : null };
return kidsMenu(ageM ? +ageM[1] : null) + '\n\n' + KIDS_SAFETY;
}
if ((inKids || wantsKids) && has(t, ['سر ما اقولش', 'قالي ما تقولش', 'حد غريب', 'شخص غريب', 'بيخوفني', 'ضربني', 'بيضربني', 'عايز صورتي', 'ابعت صورتك', 'عنوان بيتك', 'انت ساكن فين'])) {
return 'اسمعني كويس يا بطل: ده مهم أوي. 🛡️\n' +
'لو حد غريب بيكلمك أو بيطلب صورتك أو عنوانك أو بيقولك خبي سر عن ماما وبابا، ما تردش عليه وروح قول لحد كبير بتثق فيه دلوقتي (ماما، بابا، أو المدرس). انت مش غلطان، وطلب المساعدة هو الصح.\n\n' + KIDS_SAFETY;
}
if (session && session.kidsQuiz) {
var ans = norm(raw);
if (has(t, ['مش عارف', 'معرفش', 'قول الاجابه', 'ايه الحل'])) {
var doneQ = session.kidsQuiz; session.kidsQuiz = null;
return 'الإجابة هي: ' + doneQ.a[0] + ' 🎉\nتحب لغز تاني؟ اكتب «العب لغز».';
}
if (session.kidsQuiz.a.some(function (x) { return ans.indexOf(norm(x)) !== -1; })) {
session.kidsQuiz = null;
return pick(['برافو عليك يا بطل! 🎉 إجابة صح!', 'شاطر أوي! 🌟 صح!', 'ممتاز! انت ذكي جدًا 🎈'], raw) +
'\nتحب لغز تاني؟ اكتب «العب لغز»، أو قصة؟ اكتب «احكيلي قصة».';
}
if (has(t, ['وقف', 'خلاص', 'كفايه'])) { session.kidsQuiz = null; return 'تمام يا بطل، وقفنا اللغز. تحب قصة ولا نتعلم حاجة جديدة؟'; }
return 'قربت! 🤔 تلميح: ' + session.kidsQuiz.hint + '\nحاول مرة كمان، أو اكتب «مش عارف» وأقولك الإجابة.';
}
if (has(t, ['العب لغز', 'لغز', 'فزوره', 'فزورة', 'الغاز', 'ألغاز']) && (inKids || wantsKids || has(t, ['اطفال', 'أطفال']))) {
var r = KIDS_RIDDLES[hash(raw + (session ? session.turns : 0)) % KIDS_RIDDLES.length];
if (session) session.kidsQuiz = r;
return '🧩 لغز يا بطل:\n' + r.q + '\nفكر براحة وجاوب، ولو احتجت تلميح اكتب أي إجابة وأنا أساعدك.';
}
if ((inKids || wantsKids) && has(t, ['قصه', 'قصة', 'احكيلي', 'حكايه', 'حكاية'])) {
var st = kidsStory(raw, t);
return '📖 ' + st.title + '\n' + st.body + '\n\nعجبتك القصة؟ تحب واحدة تانية ولا نلعب لغز؟';
}
if ((inKids || wantsKids || has(t, ['للاطفال', 'لطفل'])) && has(t, ['علمني', 'تعليم', 'نتعلم', 'عايز اتعلم'])) {
for (var i = 0; i < KIDS_LEARN_WORDS.length; i++) {
if (has(t, KIDS_LEARN_WORDS[i][1])) {
var lesson = KIDS_LEARN[KIDS_LEARN_WORDS[i][0]];
return '🎨 يلا نتعلم ' + lesson.ar + ' يا بطل:\n' + lesson.lines.join('\n') +
'\nكررهم بصوت عالٍ، وبعدين قولي: إيه أكتر واحد عجبك؟';
}
}
}
for (var wi = 0; wi < KIDS_WHY.length; wi++) {
if (has(t, KIDS_WHY[wi].keys) && (inKids || wantsKids)) return KIDS_WHY[wi].a + '\nعندك سؤال تاني يا بطل؟';
}
if (inKids) {
var mm = digits(raw).match(/(\d+)\s*([+\-x×*\/÷])\s*(\d+)/);
if (mm) {
var a = +mm[1], b = +mm[3], op = mm[2], res, how;
if (op === '+') { res = a + b; how = 'نجمع ' + a + ' و' + b + ' يبقوا ' + res; }
else if (op === '-') { res = a - b; how = 'ننقص ' + b + ' من ' + a + ' يفضل ' + res; }
else if (op === '/' || op === '÷') { res = b === 0 ? null : a / b; how = b === 0 ? 'ما ينفعش نقسم على صفر يا بطل' : 'نقسم ' + a + ' على ' + b + ' يطلع ' + res; }
else { res = a * b; how = a + ' مجموعات في كل مجموعة ' + b + '، يعني ' + res; }
return '🔢 يلا نحلها مع بعض يا بطل:\n' + how + '.\nبرافو! تحب مسألة تانية؟';
}
if (has(t, ['واجب', 'مذاكره', 'مذاكرة', 'درس'])) {
return '📚 أنا أساعدك تفهم الواجب خطوة خطوة يا بطل. اكتب المسألة أو السؤال زي ما هو، زي «7 + 5» أو «يعني إيه كلمة...»، ونحلها مع بعض.';
}
if (has(t, ['ارسم', 'رسم', 'الون', 'ألون'])) {
return '🎨 فكرة رسم حلوة: ارسم بيت صغير وجنبه شجرة وشمس بتضحك وسحابة. وبعد ما تخلص، اوصفلي رسمتك وأنا أقولك رأيي. ولو عايز أرسم لك أنا، اكتب «ارسم قطة» وهنشوف!';
}
if (has(t, ['زعلان', 'حزين', 'خايف', 'وحيد', 'محدش بيحبني'])) {
return 'أنا جنبك يا بطل 💙 كلنا بنزعل أوقات وده طبيعي. خد نفس عميق، ولو الزعل كبير أو حد مضايقك، احكي لماما أو بابا أو حد كبير بتثق فيه. تحب أحكيلك قصة حلوة تفرحك؟';
}
if (has(t, ['شكرا', 'بحبك', 'انت حلو'])) return 'وأنا بحب أساعدك يا بطل! 🌟 تحب قصة ولا لغز ولا نتعلم حاجة جديدة؟';
if (has(t, ['سلام', 'اهلا', 'أهلا', 'ازيك', 'عامل ايه']) || /^(hello|hi|hey)[\s!.]*$/i.test(raw)) return 'أهلًا يا بطل! 🌟 أنا مبسوط إنك هنا. تحب قصة ولا لغز ولا نتعلم الألوان؟';
if (has(t, ['فيديو', 'صوره', 'صورة', 'ارسم', 'كود', 'برمجه', 'بحث', 'ابحث', 'طقس', 'سعر'])) return null;
return 'سؤال حلو يا بطل! 🌟 أنا شاطر في القصص والألغاز وتعليم الألوان والأرقام والحيوانات، وأسئلة زي «ليه السما زرقا؟».\nجرب تقولي: «احكيلي قصة» أو «العب لغز» أو «علمني الألوان».';
}
if (wantsKids && has(t, ['انا طفل', 'أنا طفل', 'لابني', 'لبنتي', 'لطفلي'])) {
var age2 = t.match(/(\d{1,2})\s*(سنه|سنين|سنة)/);
if (session) session.kidsMode = { age: age2 ? +age2[1] : null };
return kidsMenu(age2 ? +age2[1] : null) + '\n\n' + KIDS_SAFETY;
}
return null;
}
function isLangKidsRequest(raw, session) {
var t = norm(raw);
if (findUrl(raw)) return true;
if (session && (session.englishMode || session.kidsMode || session.grammarQuiz || session.kidsQuiz)) return true;
return has(t, ['انجليزي', 'english', 'قواعد', 'جرامر', 'grammar', 'كلمات', 'عبارات',
'وضع الاطفال', 'اطفال', 'أطفال', 'لغز', 'فرنساوي', 'اسباني', 'الماني', 'ايطالي', 'تركي',
'لخص الرابط', 'ملخص الرابط']);
}
function detect(rawInput, session) {
var raw = String(rawInput || '').trim();
if (!raw) return null;
var t = norm(raw);
session = session || {};
var link = linkDetect(raw, t);
if (link) return link;
if (has(t, ['وقف الانجليزي', 'وقف الإنجليزي', 'اقفل الانجليزي', 'stop english', 'end english'])) {
var was = session.englishMode;
session.englishMode = false;
return was ? 'تمام، وقفنا المحادثة الإنجليزية. You did great! اكتب «اتكلم معايا انجليزي» وقت ما تحب نكمل.'
: 'المحادثة الإنجليزية مش شغالة أصلًا. اكتب «اتكلم معايا انجليزي» ونبدأ.';
}
if (has(t, ['اتكلم معايا انجليزي', 'اتكلم معي انجليزي', 'كلمني انجليزي', 'محادثه انجليزيه', 'محادثة إنجليزية',
'محادثه بالانجليزي', 'practice english', 'speak english with me', 'lets speak english', "let's speak english",
'english conversation', 'نتكلم انجليزي', 'عايز اتكلم انجليزي', 'تمرين انجليزي', 'تدريب انجليزي'])) {
return enStart(session, enTopicFrom(t));
}
if (session.englishMode && has(t, ['غير الموضوع', 'موضوع تاني', 'change the topic', 'another topic'])) {
var keys = Object.keys(EN_TOPICS);
var idx = keys.indexOf(session.englishTopic);
session.englishTopic = keys[(idx + 1) % keys.length];
session.englishTurns = 0;
return 'Okay! New topic: ' + EN_TOPICS[session.englishTopic].ar + '.\n\n' + EN_TOPICS[session.englishTopic].q[0];
}
var lang = languageDetect(raw, t, session);
if (lang) return lang;
var kids = kidsDetect(raw, t, session);
if (kids) return kids;
if (session.englishMode) {
var latin = (raw.match(/[A-Za-z]/g) || []).length;
var arabic = (raw.match(/[؀-ۿ]/g) || []).length;
if (latin >= 2 && latin >= arabic) return enReply(raw, t, session);
if (has(t, ['مش فاهم', 'يعني ايه', 'ترجم', 'ساعدني'])) {
return 'ولا يهمك! اكتب جملة بسيطة بالإنجليزية وأنا أصححها لك بلطف. مثال: "I am fine, thank you."\nولو عايز توقف اكتب «وقف الانجليزي»، ولو عايز موضوع تاني اكتب «غير الموضوع».';
}
return null;
}
if (/^(hello|hi|hey|good morning|good evening|good afternoon|how are you|thank you|thanks|bye|goodbye)[\s!.]*$/i.test(raw)) {
if (/how are you/i.test(raw)) return 'I\'m great, thank you! How are you?\nتحب نتمرن على المحادثة بالإنجليزية؟ اكتب «اتكلم معايا انجليزي».';
if (/thank/i.test(raw)) return 'You\'re welcome! 😊';
if (/bye/i.test(raw)) return 'Goodbye! See you soon. 👋';
return 'Hello! Nice to meet you. How are you today?\nتحب نتمرن على المحادثة بالإنجليزية؟ اكتب «اتكلم معايا انجليزي».';
}
if (/^(what is your name|who are you|who made you|who created you)[\s?!.]*$/i.test(raw)) return IDENTITY;
return null;
}
return {
detect: detect,
isLangKidsRequest: isLangKidsRequest,
summarizeUrl: summarizeUrl,
extractHtml: extractHtml,
composeLinkSummary: composeLinkSummary,
summarizeText: summarizeText,
findUrl: findUrl,
_enCorrection: enCorrection,
_kidsSafety: KIDS_SAFETY
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioCreator = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function topicFromRaw(raw) {
var s = String(raw || '').trim();
var m = s.match(/(?:عن|حول|لقناة|لقناه|للقناة|للقناه)\s+(.+)$/) ||
s.match(/(?:هاشتاجات|كلمات مفتاحية|كلمات مفتاحيه|أفكار|افكار|عناوين|وصف|سكربت|سيناريو)\s+(?:فيديو\s+|فيديوهات\s+|يوتيوب\s+)?(?:لـ|ل)\s*(.+)$/);
if (!m) return null;
var out = m[1]
.replace(/\s*(لمدة|لمده|مدة|مده|مدته|مدتها)\s*\d+\s*(دقائق|دقايق|دقيقة|دقيقه|ثواني|ثانية|ساعة|ساعات).*$/, '')
.replace(/\s+في\s+\d+\s*(دقائق|دقايق|دقيقة|دقيقه).*$/, '')
.replace(/\s+\d+\s*(دقائق|دقايق|دقيقة|دقيقه|ثواني|ثانية)\s*$/, '')
.replace(/\s+(شورتس|shorts|ريلز|reels)\s*$/i, '')
.replace(/\s+على\s+(يوتيوب|إنستجرام|انستجرام|تيك توك|فيسبوك)\s*$/, '')
.replace(/[؟?!.،,؛:«»"']+\s*$/, '')
.trim();
if (!out || out.length > 80) return null;
if (/^(فيديو|فيديوهات|يوتيوب|قناتي|القناة|القناه)$/.test(out)) return null;
return out;
}
function durationOf(t) {
if (has(t, ['شورتس', 'shorts', 'ريلز', 'reels'])) return { minutes: 1, shorts: true, label: 'شورتس (أقل من دقيقة)' };
var m = t.match(/(\d+)\s*(دقيقه|دقايق)/);
if (m) return { minutes: Math.max(1, Math.min(120, +m[1])), shorts: false, label: m[1] + ' دقائق' };
if (has(t, ['ساعه كامله', 'ساعة كاملة'])) return { minutes: 60, shorts: false, label: 'ساعة' };
if (has(t, ['نص ساعه', 'نصف ساعة'])) return { minutes: 30, shorts: false, label: 'نصف ساعة' };
return { minutes: 8, shorts: false, label: 'حوالي 8 دقائق' };
}
function fmtTime(sec) {
sec = Math.round(sec);
var mm = Math.floor(sec / 60), ss = sec % 60;
return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
}
var PROJECTS = [
{ id: 'calculator', name: 'آلة حاسبة', lang: 'HTML + JavaScript',
keys: ['آلة حاسبة', 'الالة الحاسبة', 'حاسبة', 'calculator'],
desc: 'أزرار أرقام وعمليات وحساب فوري في صفحة واحدة',
steps: [
{ title: 'هيكل الصفحة والأزرار', explain: 'اعمل ملف calculator.html وحط شاشة عرض (input للقراءة فقط) وشبكة أزرار. كل زر بينادي دالة press برقمه.',
code: '<input id="screen" readonly value="0">\n<div>\n  <button onclick="press(\'7\')">7</button>\n  <button onclick="press(\'8\')">8</button>\n  <button onclick="press(\'9\')">9</button>\n  <button onclick="press(\'+\')">+</button>\n  <!-- كرر نفس النمط لباقي الأرقام والعمليات - * / -->\n</div>\n<button onclick="calc()">=</button>\n<button onclick="clearScreen()">C</button>' },
{ title: 'تجميع ما يكتبه المستخدم', explain: 'متغير expr بيجمع الأرقام والعمليات كنص، والشاشة بتعرضه. لو الشاشة صفر بنستبدله بأول رقم.',
code: '<script>\nlet expr = "";\nconst screen = document.getElementById("screen");\nfunction press(ch) {\n  expr += ch;\n  screen.value = expr;\n}\nfunction clearScreen() { expr = ""; screen.value = "0"; }\n<\/script>' },
{ title: 'الحساب عند الضغط على =', explain: 'بدل eval الخطرة، بنفصل الأرقام والعمليات بتعبير منتظم ونحسب من الشمال لليمين. جرّب 7+8 ثم =.',
code: 'function calc() {\n  const parts = expr.match(/\\d+\\.?\\d*|[+\\-*\\/]/g);\n  if (!parts) return;\n  let result = parseFloat(parts[0]);\n  for (let i = 1; i < parts.length; i += 2) {\n    const op = parts[i], num = parseFloat(parts[i + 1]);\n    if (op === "+") result += num;\n    else if (op === "-") result -= num;\n    else if (op === "*") result *= num;\n    else if (op === "/") result = num === 0 ? NaN : result / num;\n  }\n  screen.value = isNaN(result) ? "خطأ" : result;\n  expr = isNaN(result) ? "" : String(result);\n}' },
{ title: 'النقطة العشرية ومنع الأخطاء', explain: 'امنع نقطتين في نفس الرقم، وامنع عمليتين ورا بعض: لو آخر حرف عملية والجديد عملية، استبدل القديمة.',
code: 'function press(ch) {\n  const last = expr.slice(-1);\n  const isOp = "+-*/".includes(ch);\n  if (isOp && "+-*/".includes(last)) expr = expr.slice(0, -1);\n  if (ch === ".") {\n    const currentNumber = expr.split(/[+\\-*\\/]/).pop();\n    if (currentNumber.includes(".")) return;\n  }\n  expr += ch;\n  screen.value = expr;\n}' },
{ title: 'تنسيق بسيط ودعم الكيبورد', explain: 'شبكة CSS للأزرار، وسماع ضغطات الكيبورد عشان الآلة تشتغل بالأرقام وEnter للمساواة وEscape للمسح.',
code: '<style>\n  #screen { width: 220px; font-size: 28px; text-align: right; }\n  button { width: 52px; height: 52px; font-size: 20px; margin: 2px; }\n</style>\n<script>\ndocument.addEventListener("keydown", function (e) {\n  if (/[0-9.+\\-*\\/]/.test(e.key)) press(e.key);\n  else if (e.key === "Enter") calc();\n  else if (e.key === "Escape") clearScreen();\n});\n<\/script>' },
] },
{ id: 'todo', name: 'قائمة مهام', lang: 'HTML + JavaScript',
keys: ['قائمة مهام', 'قائمه مهام', 'مهام', 'todo', 'to do'],
desc: 'إضافة مهام وشطبها وحذفها وحفظها في المتصفح',
steps: [
{ title: 'واجهة الإضافة والقائمة', explain: 'اعمل ملف todo.html فيه خانة إدخال وزر إضافة وقائمة فاضية هنملّيها بالجافاسكريبت.',
code: '<h2>مهامي اليوم</h2>\n<input id="task" placeholder="اكتب مهمة جديدة">\n<button onclick="addTask()">أضف</button>\n<ul id="list"></ul>' },
{ title: 'إضافة مهمة للقائمة', explain: 'بنقرأ النص، ولو فاضي نتجاهله، ونعمل عنصر li جديد ونفضي الخانة بعد الإضافة.',
code: '<script>\nconst input = document.getElementById("task");\nconst list = document.getElementById("list");\nfunction addTask() {\n  const text = input.value.trim();\n  if (!text) return;\n  const li = document.createElement("li");\n  li.textContent = text;\n  list.appendChild(li);\n  input.value = "";\n  input.focus();\n}\ninput.addEventListener("keydown", e => { if (e.key === "Enter") addTask(); });\n<\/script>' },
{ title: 'شطب المهمة وحذفها', explain: 'الضغط على المهمة يشطبها (تمت)، وزر ✕ صغير جنبها يحذفها. stopPropagation عشان الحذف ما يشغّلش الشطب.',
code: 'function addTask() {\n  const text = input.value.trim();\n  if (!text) return;\n  const li = document.createElement("li");\n  const span = document.createElement("span");\n  span.textContent = text;\n  span.onclick = () => span.classList.toggle("done");\n  const del = document.createElement("button");\n  del.textContent = "✕";\n  del.onclick = (e) => { e.stopPropagation(); li.remove(); save(); };\n  li.append(span, del);\n  list.appendChild(li);\n  input.value = "";\n  save();\n}' },
{ title: 'الحفظ في localStorage', explain: 'نحفظ نصوص المهام وحالة الشطب كـJSON، ونسترجعها عند فتح الصفحة فما تضيعش مع التحديث.',
code: 'function save() {\n  const data = [...list.children].map(li => ({\n    text: li.querySelector("span").textContent,\n    done: li.querySelector("span").classList.contains("done")\n  }));\n  localStorage.setItem("tasks", JSON.stringify(data));\n}\nfunction load() {\n  const data = JSON.parse(localStorage.getItem("tasks") || "[]");\n  data.forEach(t => { input.value = t.text; addTask();\n    if (t.done) list.lastChild.querySelector("span").classList.add("done"); });\n}\nload();' },
{ title: 'تنسيق وعدّاد المتبقي', explain: 'كلاس done للشطب، وسطر بيقول فاضل كام مهمة. حدّث العدّاد بعد كل إضافة أو شطب أو حذف.',
code: '<style>\n  .done { text-decoration: line-through; color: #888; }\n  li { margin: 6px 0; cursor: pointer; }\n</style>\n<p id="left"></p>\n<script>\nfunction updateLeft() {\n  const left = list.querySelectorAll("span:not(.done)").length;\n  document.getElementById("left").textContent =\n    left === 0 ? "خلصت كل مهامك 🎉" : "فاضل " + left + " مهمة";\n}\n// نادِ updateLeft() في نهاية addTask وsave\n<\/script>' },
] },
{ id: 'guess', name: 'لعبة تخمين الرقم', lang: 'Python',
keys: ['لعبة تخمين', 'تخمين الرقم', 'تخمين', 'guess'],
desc: 'الكمبيوتر يختار رقمًا سريًا وانت تخمنه بتلميحات أكبر/أصغر',
steps: [
{ title: 'رقم سري وقراءة التخمين', explain: 'اعمل ملف guess.py. random.randint بيختار رقمًا من 1 لـ100، وint(input(...)) بيحوّل كتابة المستخدم لرقم.',
code: 'import random\n\nsecret = random.randint(1, 100)\nguess = int(input("خمن رقم من 1 لـ100: "))\nprint("تخمينك:", guess)' },
{ title: 'حلقة التلميحات', explain: 'while بتفضل شغالة لحد ما التخمين يطابق الرقم السري، وكل مرة نقول أكبر ولا أصغر.',
code: 'import random\n\nsecret = random.randint(1, 100)\nguess = 0\nwhile guess != secret:\n    guess = int(input("خمن رقم من 1 لـ100: "))\n    if guess < secret:\n        print("أكبر من كده ⬆️")\n    elif guess > secret:\n        print("أصغر من كده ⬇️")\nprint("صح! الرقم كان", secret, "🎉")' },
{ title: 'عدّ المحاولات وحد أقصى', explain: 'عدّاد attempts بيزيد كل تخمين، ولو وصلت 7 محاولات من غير ما توصل، اللعبة تخلص وتكشف الرقم.',
code: 'attempts = 0\nmax_attempts = 7\nwhile guess != secret and attempts < max_attempts:\n    guess = int(input("خمن: "))\n    attempts += 1\n    if guess < secret:\n        print("أكبر ⬆️ فاضل", max_attempts - attempts, "محاولة")\n    elif guess > secret:\n        print("أصغر ⬇️ فاضل", max_attempts - attempts, "محاولة")\nif guess == secret:\n    print("كسبت في", attempts, "محاولة 🎉")\nelse:\n    print("خلصت المحاولات! الرقم كان", secret)' },
{ title: 'حماية من إدخال غلط وإعادة اللعب', explain: 'try/except بتمسك كتابة حروف بدل رقم من غير ما البرنامج يقع، وحلقة خارجية تسأل: تلعب تاني؟',
code: 'def read_guess():\n    while True:\n        try:\n            return int(input("خمن رقم: "))\n        except ValueError:\n            print("اكتب رقم صحيح بس من فضلك")\n\nwhile True:\n    secret = random.randint(1, 100)\n    guess = read_guess()\n    # ... نفس حلقة التلميحات اللي فاتت ...\n    again = input("تلعب تاني؟ (نعم/لا): ")\n    if again.strip() != "نعم":\n        print("شكرًا للعب! 👋")\n        break' },
] },
{ id: 'clock', name: 'ساعة رقمية', lang: 'HTML + JavaScript',
keys: ['ساعة رقمية', 'ساعه رقميه', 'ساعة', 'clock'],
desc: 'وقت وتاريخ بيتحدثوا كل ثانية بتنسيق عربي',
steps: [
{ title: 'مكان العرض والتنسيق', explain: 'اعمل ملف clock.html بخلفية غامقة وخط كبير في النص، وعنصرين: واحد للوقت وواحد للتاريخ.',
code: '<style>\n  body { background: #0f172a; color: #e2e8f0;\n         display: grid; place-items: center; height: 100vh;\n         font-family: sans-serif; text-align: center; }\n  #time { font-size: 72px; font-weight: bold; }\n  #date { font-size: 22px; color: #94a3b8; }\n</style>\n<div>\n  <div id="time">--:--:--</div>\n  <div id="date"></div>\n</div>' },
{ title: 'قراءة الوقت الحالي', explain: 'new Date() بيديك لحظة دلوقتي، وgetHours/getMinutes/getSeconds بيطلعوا أجزاءها. padStart بيضيف صفر قبل الرقم الواحد.',
code: '<script>\nfunction pad(n) { return String(n).padStart(2, "0"); }\nfunction tick() {\n  const now = new Date();\n  document.getElementById("time").textContent =\n    pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());\n}\ntick();\n<\/script>' },
{ title: 'التحديث كل ثانية', explain: 'setInterval بينادي tick كل 1000 مللي ثانية، فالساعة تمشي لوحدها من غير تحديث الصفحة.',
code: 'tick();                 // اعرض فورًا أول ما الصفحة تفتح\nsetInterval(tick, 1000); // وبعدين كل ثانية' },
{ title: 'التاريخ ونظام 12 ساعة', explain: 'toLocaleDateString بالعربي بيديك اسم اليوم والتاريخ، وتحويل الساعة لنظام 12 مع ص/م بيخليها مألوفة أكتر.',
code: 'function tick() {\n  const now = new Date();\n  let h = now.getHours();\n  const suffix = h >= 12 ? "م" : "ص";\n  h = h % 12 || 12;\n  document.getElementById("time").textContent =\n    pad(h) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds()) + " " + suffix;\n  document.getElementById("date").textContent =\n    now.toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" });\n}' },
] },
{ id: 'password', name: 'مولد كلمات مرور', lang: 'Python',
keys: ['مولد كلمات مرور', 'كلمات مرور', 'كلمة مرور', 'باسورد', 'password'],
desc: 'كلمات مرور قوية عشوائية بطول وخيارات تختارها',
steps: [
{ title: 'حروف الاختيار', explain: 'اعمل ملف password.py. مكتبة string فيها الحروف والأرقام والرموز جاهزة، وsecrets آمنة للعشوائية بتاعة كلمات المرور.',
code: 'import string\nimport secrets\n\nchars = string.ascii_letters + string.digits\nprint(chars)\nprint(secrets.choice(chars))  # حرف عشوائي واحد' },
{ title: 'توليد كلمة بالطول المطلوب', explain: 'بنختار حرفًا عشوائيًا عدد مرات الطول ونجمعهم بـjoin. جرّب أطوال مختلفة ولاحظ الفرق.',
code: 'def generate(length=12):\n    chars = string.ascii_letters + string.digits\n    return "".join(secrets.choice(chars) for _ in range(length))\n\nprint(generate(8))\nprint(generate(16))' },
{ title: 'خيارات: رموز وأرقام', explain: 'المستخدم يقرر يضيف رموز ولا لا، ونتأكد إن الطول مش أقل من 8 عشان الكلمة تبقى معقولة القوة.',
code: 'def generate(length=12, symbols=True):\n    if length < 8:\n        length = 8\n    chars = string.ascii_letters + string.digits\n    if symbols:\n        chars += "!@#$%^&*"\n    return "".join(secrets.choice(chars) for _ in range(length))\n\nlength = int(input("الطول المطلوب (8 على الأقل): "))\nuse_symbols = input("رموز؟ (نعم/لا): ").strip() == "نعم"\nprint(generate(length, use_symbols))' },
{ title: 'عدة اقتراحات وتقييم قوة تقريبي', explain: 'نولّد 5 اقتراحات مرة واحدة، ونقيّم القوة تقريبيًا من الطول وتنوع الحروف (تقدير تعليمي مش مقياس أمني رسمي).',
code: 'def strength(pw):\n    score = 0\n    if len(pw) >= 12: score += 1\n    if any(c.isdigit() for c in pw): score += 1\n    if any(c.isupper() for c in pw): score += 1\n    if any(not c.isalnum() for c in pw): score += 1\n    return ["ضعيفة", "متوسطة", "كويسة", "قوية", "قوية جدًا"][score]\n\nfor _ in range(5):\n    pw = generate(length, use_symbols)\n    print(pw, "-", strength(pw))' },
] },
{ id: 'weather', name: 'واجهة تطبيق طقس (بيانات وهمية)', lang: 'HTML + JavaScript',
keys: ['تطبيق طقس', 'طقس', 'weather'],
desc: 'بطاقة طقس لمدن ببيانات تجريبية ثابتة، من غير أي اتصال خارجي',
steps: [
{ title: 'بطاقة العرض', explain: 'اعمل ملف weather.html فيه قائمة مدن وبطاقة بتعرض الحرارة والوصف. البيانات هتكون وهمية للتدريب على الواجهة بس.',
code: '<h2>🌤️ طقس المدن (بيانات تجريبية)</h2>\n<select id="city"></select>\n<div id="card"></div>' },
{ title: 'بيانات وهمية لمدن', explain: 'كائن فيه كل مدينة وحرارتها ووصفها ورطوبتها. دي بيانات ثابتة للتعلم، مش طقس حقيقي.',
code: '<script>\nconst DATA = {\n  "القاهرة": { temp: 31, desc: "مشمس", humidity: 35, icon: "☀️" },\n  "الرياض":  { temp: 38, desc: "حار وجاف", humidity: 12, icon: "🔥" },\n  "دبي":     { temp: 36, desc: "رطب", humidity: 60, icon: "🌡️" },\n  "عمّان":   { temp: 24, desc: "غائم جزئيًا", humidity: 45, icon: "⛅" },\n  "المغرب":  { temp: 22, desc: "نسيم بحري", humidity: 70, icon: "🌊" }\n};\n<\/script>' },
{ title: 'ملء القائمة والعرض', explain: 'بنبني خيارات القائمة من مفاتيح الكائن، وعند تغيير المدينة نرسم البطاقة ببياناتها.',
code: 'const select = document.getElementById("city");\nObject.keys(DATA).forEach(name => {\n  const opt = document.createElement("option");\n  opt.value = opt.textContent = name;\n  select.appendChild(opt);\n});\nfunction render() {\n  const w = DATA[select.value];\n  document.getElementById("card").innerHTML =\n    "<h3>" + w.icon + " " + select.value + "</h3>" +\n    "<p style=\\"font-size:40px\\">" + w.temp + "°م</p>" +\n    "<p>" + w.desc + " — الرطوبة " + w.humidity + "%</p>";\n}\nselect.onchange = render;\nrender();' },
{ title: 'بحث ونصيحة لبس', explain: 'خانة بحث بتفلتر المدن، ونصيحة بسيطة حسب الحرارة. لاحظ إن النصيحة مبنية على بيانات وهمية فهي للتدريب فقط.',
code: 'function advice(temp) {\n  if (temp >= 35) return "اشرب مية كتير وقلل الشمس المباشرة 🧢";\n  if (temp >= 25) return "لبس خفيف مناسب 👕";\n  if (temp >= 15) return "خد جاكيت خفيف 🧥";\n  return "لبس تقيل، الجو برد 🧣";\n}\n// ضيف في render(): + "<p>" + advice(w.temp) + "</p>"' },
{ title: 'الخطوة التالية لبيانات حقيقية', explain: 'الطقس الحقيقي محتاج خدمة بيانات خارجية ومفتاح خاص بيك، وده خارج المشروع التدريبي. الشكل العام للطلب بيكون fetch لرابط الخدمة ثم عرض النتيجة بنفس دالة render.',
code: '// مثال توضيحي فقط — لا يعمل من غير خدمة ومفتاح خاص بك:\n// const res = await fetch("https://example-weather-api/city?name=...");\n// const data = await res.json();\n// بعدها حوّل data لنفس شكل DATA واعرضها بـrender()' },
] },
{ id: 'personal', name: 'صفحة شخصية', lang: 'HTML + CSS + JavaScript',
keys: ['صفحة شخصية', 'صفحه شخصيه', 'موقع شخصي', 'بورتفوليو', 'portfolio'],
desc: 'تعريف بيك ومهاراتك ومشاريعك ونموذج تواصل في صفحة واحدة',
steps: [
{ title: 'هيكل الصفحة', explain: 'اعمل ملف index.html بأقسام واضحة: ترويسة باسمك، نبذة، مهارات، مشاريع، تواصل. غيّر النصوص لبياناتك.',
code: '<header>\n  <h1>اسمك هنا</h1>\n  <p>مطور ويب مبتدئ بيحب يبني حاجات مفيدة</p>\n</header>\n<section id="about"><h2>عنّي</h2><p>اكتب سطرين عنك وعن اهتماماتك.</p></section>\n<section id="skills"><h2>مهاراتي</h2></section>\n<section id="projects"><h2>مشاريعي</h2></section>\n<section id="contact"><h2>تواصل معايا</h2></section>' },
{ title: 'المهارات كشرائح', explain: 'قائمة مهارات بسيطة، وكل مهارة في عنصر span هننسقه كشريحة ملونة في خطوة التنسيق.',
code: '<section id="skills">\n  <h2>مهاراتي</h2>\n  <span class="chip">HTML</span>\n  <span class="chip">CSS</span>\n  <span class="chip">JavaScript</span>\n  <span class="chip">Python</span>\n</section>' },
{ title: 'بطاقات المشاريع من البيانات', explain: 'بدل تكرار HTML، حط مشاريعك في مصفوفة وارسم البطاقات بالجافاسكريبت؛ إضافة مشروع تبقى سطر واحد.',
code: '<div id="cards"></div>\n<script>\nconst projects = [\n  { title: "آلة حاسبة", desc: "حساب فوري بالكيبورد" },\n  { title: "قائمة مهام", desc: "حفظ تلقائي في المتصفح" },\n  { title: "ساعة رقمية", desc: "وقت وتاريخ بالعربي" }\n];\ndocument.getElementById("cards").innerHTML = projects.map(p =>\n  "<article class=\\"card\\"><h3>" + p.title + "</h3><p>" + p.desc + "</p></article>"\n).join("");\n<\/script>' },
{ title: 'تنسيق نظيف ومتجاوب', explain: 'عرض أقصى مريح للقراءة، وبطاقات في شبكة بتتكيف مع عرض الشاشة، وشرائح مهارات دائرية.',
code: '<style>\n  body { font-family: sans-serif; max-width: 800px; margin: auto; padding: 20px; }\n  .chip { background: #e0e7ff; border-radius: 999px; padding: 4px 12px; margin: 2px; }\n  #cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }\n  .card { border: 1px solid #ddd; border-radius: 12px; padding: 16px; }\n</style>' },
{ title: 'نموذج تواصل بتحقق بسيط', explain: 'النموذج هنا تدريبي: بيتحقق من الإدخال وبيعرض رسالة، ومش بيبعت حاجة لأي مكان. الإرسال الحقيقي محتاج خادم أو خدمة نماذج.',
code: '<form id="contactForm">\n  <input id="name" placeholder="اسمك">\n  <input id="email" placeholder="بريدك">\n  <textarea id="msg" placeholder="رسالتك"></textarea>\n  <button>إرسال</button>\n  <p id="note"></p>\n</form>\n<script>\ndocument.getElementById("contactForm").onsubmit = function (e) {\n  e.preventDefault();\n  const email = document.getElementById("email").value;\n  document.getElementById("note").textContent =\n    email.includes("@") ? "شكرًا! (نموذج تدريبي، لم تُرسل الرسالة)" : "اكتب بريدًا صحيحًا فيه @";\n};\n<\/script>' },
] },
{ id: 'counter', name: 'عدّاد ومؤقّت', lang: 'HTML + JavaScript',
keys: ['عدّاد', 'عداد', 'مؤقت', 'مؤقّت', 'تايمر', 'timer', 'counter'],
desc: 'عدّاد نقرات ومؤقّت تنازلي بإيقاف مؤقت وتنبيه عند الانتهاء',
steps: [
{ title: 'عدّاد بسيط', explain: 'اعمل ملف counter.html فيه رقم كبير وثلاثة أزرار: زيادة ونقصان وتصفير.',
code: '<h1 id="num">0</h1>\n<button onclick="change(1)">+ زوّد</button>\n<button onclick="change(-1)">- قلّل</button>\n<button onclick="reset()">تصفير</button>' },
{ title: 'منطق العدّاد', explain: 'متغير واحد بيحمل القيمة، ودالة change بتعدله وتحدّث العرض. امنع النزول تحت الصفر لو ده يناسب استخدامك.',
code: '<script>\nlet n = 0;\nconst num = document.getElementById("num");\nfunction change(d) {\n  n = Math.max(0, n + d);\n  num.textContent = n;\n}\nfunction reset() { n = 0; num.textContent = 0; }\n<\/script>' },
{ title: 'المؤقّت: إدخال الثواني والبدء', explain: 'خانة لعدد الثواني وزر بدء، وsetInterval بينقص كل ثانية. خزّن معرف المؤقّت عشان نقدر نوقفه.',
code: '<input id="seconds" type="number" value="60" min="1">\n<button onclick="start()">ابدأ المؤقّت</button>\n<h2 id="left">--</h2>\n<script>\nlet timerId = null, remaining = 0;\nfunction start() {\n  remaining = parseInt(document.getElementById("seconds").value) || 0;\n  clearInterval(timerId);\n  timerId = setInterval(tickTimer, 1000);\n  showLeft();\n}\nfunction showLeft() {\n  document.getElementById("left").textContent = remaining + " ثانية";\n}\n<\/script>' },
{ title: 'الإيقاف المؤقت والاستئناف', explain: 'زر واحد بيبدل بين إيقاف واستئناف حسب حالة المؤقّت، من غير ما يضيع الوقت المتبقي.',
code: 'let running = false;\nfunction togglePause() {\n  if (running) { clearInterval(timerId); running = false; }\n  else if (remaining > 0) { timerId = setInterval(tickTimer, 1000); running = true; }\n}\n// في start(): running = true;' },
{ title: 'عرض دقائق:ثواني وتنبيه النهاية', explain: 'حوّل الثواني لصيغة mm:ss، وعند الصفر أوقف المؤقّت واعرض رسالة واضحة (واختياريًا صوت تنبيه من المتصفح).',
code: 'function tickTimer() {\n  remaining--;\n  if (remaining <= 0) {\n    remaining = 0;\n    clearInterval(timerId);\n    running = false;\n    document.getElementById("left").textContent = "خلص الوقت! ⏰";\n    return;\n  }\n  showLeft();\n}\nfunction showLeft() {\n  const m = Math.floor(remaining / 60), s = remaining % 60;\n  document.getElementById("left").textContent =\n    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");\n}' },
] },
{ id: 'currency', name: 'محول عملات', lang: 'HTML + JavaScript',
keys: ['تحويل عملات', 'محول عملات', 'عملات', 'currency'],
desc: 'تحويل بين عملات بأسعار ثابتة تكتبها بنفسك وتحدّثها يدويًا',
steps: [
{ title: 'واجهة التحويل', explain: 'اعمل ملف currency.html فيه مبلغ وقائمتا عملة (من/إلى) وزر تحويل وسطر نتيجة.',
code: '<input id="amount" type="number" value="100">\n<select id="from"></select>\n<span>← إلى</span>\n<select id="to"></select>\n<button onclick="convert()">حوّل</button>\n<p id="result"></p>' },
{ title: 'جدول أسعار ثابت', explain: 'الأسعار هنا أمثلة تعليمية ثابتة بالنسبة للدولار، مش أسعار سوق حقيقية؛ حدّثها بنفسك من مصدر تثق فيه قبل أي استخدام فعلي.',
code: '<script>\n// قيمة كل عملة مقابل 1 دولار — أرقام تعليمية حدّثها يدويًا\nconst RATES = { "USD": 1, "EGP": 50, "SAR": 3.75, "AED": 3.67, "EUR": 0.92 };\nconst NAMES = { USD: "دولار", EGP: "جنيه مصري", SAR: "ريال سعودي", AED: "درهم إماراتي", EUR: "يورو" };\n<\/script>' },
{ title: 'ملء القوائم والحساب', explain: 'التحويل بيمر بالدولار كوسيط: نقسم على سعر عملة البداية فنحصل على الدولار، ثم نضرب في سعر عملة الهدف.',
code: '["from", "to"].forEach(id => {\n  const sel = document.getElementById(id);\n  Object.keys(RATES).forEach(code => {\n    const opt = document.createElement("option");\n    opt.value = code;\n    opt.textContent = NAMES[code] + " (" + code + ")";\n    sel.appendChild(opt);\n  });\n});\ndocument.getElementById("to").value = "EGP";\nfunction convert() {\n  const amount = parseFloat(document.getElementById("amount").value) || 0;\n  const from = document.getElementById("from").value;\n  const to = document.getElementById("to").value;\n  const value = amount / RATES[from] * RATES[to];\n  document.getElementById("result").textContent =\n    amount + " " + NAMES[from] + " ≈ " + value.toFixed(2) + " " + NAMES[to];\n}' },
{ title: 'زر التبديل والتحديث الفوري', explain: 'زر ⇄ بيبدل العملتين، وأي تغيير في المبلغ أو القوائم يعيد الحساب فورًا من غير ضغط زر التحويل.',
code: 'function swap() {\n  const from = document.getElementById("from");\n  const to = document.getElementById("to");\n  [from.value, to.value] = [to.value, from.value];\n  convert();\n}\n["amount", "from", "to"].forEach(id =>\n  document.getElementById(id).addEventListener("input", convert));\nconvert();' },
{ title: 'تنبيه مصدر الأسعار', explain: 'اكتب تحت النتيجة إن الأسعار ثابتة تعليمية وتاريخ تحديثها، عشان محدش يعتمد عليها في قرار مالي.',
code: '<p style="color:#888">⚠️ أسعار تعليمية ثابتة كتبتها بنفسي وحدّثتها يدويًا،\nمش أسعار سوق لحظية؛ راجع مصدرًا رسميًا قبل أي تحويل فعلي.</p>' },
] },
{ id: 'quiz', name: 'اختبار أسئلة', lang: 'HTML + JavaScript',
keys: ['اختبار أسئلة', 'اختبار اسئله', 'لعبة أسئلة', 'كويز', 'quiz'],
desc: 'أسئلة اختيار من متعدد بنتيجة وشريط تقدم وإعادة لعب',
steps: [
{ title: 'بنك الأسئلة', explain: 'اعمل ملف quiz.html وحط الأسئلة في مصفوفة: نص السؤال والاختيارات ورقم الإجابة الصحيحة (يبدأ من صفر).',
code: '<div id="box"></div>\n<script>\nconst QUESTIONS = [\n  { q: "ما عاصمة مصر؟", options: ["الجيزة", "القاهرة", "الإسكندرية"], answer: 1 },\n  { q: "كم ناتج 7 × 8؟", options: ["54", "56", "64"], answer: 1 },\n  { q: "أي كوكب يُلقب بالكوكب الأحمر؟", options: ["الزهرة", "المريخ", "زحل"], answer: 1 }\n];\nlet current = 0, score = 0;\n<\/script>' },
{ title: 'عرض السؤال والاختيارات', explain: 'دالة render بترسم السؤال الحالي وأزرار اختياراته، وكل زر بينادي check برقم الاختيار.',
code: 'const box = document.getElementById("box");\nfunction render() {\n  const item = QUESTIONS[current];\n  box.innerHTML = "<h3>" + item.q + "</h3>" +\n    item.options.map((opt, i) =>\n      "<button onclick=\\"check(" + i + ")\\">" + opt + "</button>").join(" ");\n}\nrender();' },
{ title: 'التحقق والنتيجة', explain: 'لو الاختيار صح نزود النتيجة، وبعدين ننتقل للسؤال اللي بعده أو نعرض النتيجة النهائية.',
code: 'function check(i) {\n  if (i === QUESTIONS[current].answer) score++;\n  current++;\n  if (current < QUESTIONS.length) render();\n  else box.innerHTML = "<h3>نتيجتك: " + score + " من " +\n    QUESTIONS.length + "</h3><button onclick=\\"restart()\\">العب تاني</button>";\n}\nfunction restart() { current = 0; score = 0; render(); }' },
{ title: 'شريط تقدم ورسالة حسب النتيجة', explain: 'شريط بيبين وصلت لفين، ورسالة تشجيع مختلفة حسب النتيجة بدل رقم جاف.',
code: '<div style="background:#e5e7eb;height:10px;border-radius:5px">\n  <div id="bar" style="background:#6366f1;height:10px;border-radius:5px;width:0%"></div>\n</div>\n<script>\n// في أول render():\ndocument.getElementById("bar").style.width =\n  (current / QUESTIONS.length * 100) + "%";\nfunction message() {\n  const ratio = score / QUESTIONS.length;\n  return ratio === 1 ? "ممتاز! كله صح 🏆" : ratio >= 0.5 ? "كويس، قربت! 💪" : "حاول تاني وهتتحسن 🌱";\n}\n<\/script>' },
{ title: 'تغذية راجعة فورية', explain: 'قبل الانتقال، لوّن الزر الصح أخضر والغلط أحمر لثانية واحدة عشان المتعلم يشوف الصواب.',
code: 'function check(i, btn) {\n  const correct = QUESTIONS[current].answer;\n  const buttons = box.querySelectorAll("button");\n  buttons[correct].style.background = "#bbf7d0";\n  if (i !== correct) btn.style.background = "#fecaca";\n  else score++;\n  buttons.forEach(b => b.disabled = true);\n  setTimeout(() => {\n    current++;\n    if (current < QUESTIONS.length) render();\n    else showResult();\n  }, 1000);\n}\n// عدّل render ليمرر الزر: onclick=\\"check(" + i + ", this)\\"' },
] },
];
function findProject(t) {
var best = null, bestLen = 0;
PROJECTS.forEach(function (p) {
p.keys.forEach(function (k) {
var nk = norm(k);
if (t.indexOf(nk) !== -1 && nk.length > bestLen) { best = p; bestLen = nk.length; }
});
});
return best;
}
function projectList(session) {
if (session) session.creatorMenu = true;
var lines = ['🛠️ مشاريع برمجة صغيرة نمشيها خطوة بخطوة، اختار واحد:'];
PROJECTS.forEach(function (p, i) {
lines.push((i + 1) + ') ' + p.name + ' (' + p.lang + ') — ' + p.desc + ' [' + p.steps.length + ' خطوات]');
});
lines.push('', 'اكتب رقم المشروع أو اسمه، أو قول مثلًا: «مشروع آلة حاسبة خطوة بخطوة».');
lines.push('وأثناء المشروع: «الخطوة اللي بعدها» أو «خلصت الخطوة» للتقدم، و«وقف المشروع» للإنهاء.');
return lines.join('\n');
}
function renderStep(project, idx) {
var step = project.steps[idx];
var lines = [
'🛠️ مشروع ' + project.name + ' (' + project.lang + ') — الخطوة ' + (idx + 1) + ' من ' + project.steps.length + ': ' + step.title,
step.explain,
'```' + (project.lang.indexOf('Python') !== -1 ? 'python' : 'html'),
step.code,
'```',
];
if (idx < project.steps.length - 1) lines.push('جرّب الخطوة دي، ولما تخلص اكتب «الخطوة اللي بعدها». ولو عايز توقف اكتب «وقف المشروع».');
else lines.push('دي آخر خطوة 🎉 جرّب المشروع كامل، واكتب «خلصت الخطوة» عشان نقفل المشروع، أو «وقف المشروع» للإنهاء في أي وقت.');
return lines.join('\n');
}
function startProject(project, session) {
if (session) {
session.creatorProject = { id: project.id, step: 0 };
session.creatorMenu = false;
}
return 'تمام، هنبني ' + project.name + ' في ' + project.steps.length + ' خطوات صغيرة.\n\n' + renderStep(project, 0);
}
function activeProject(session) {
if (!session || !session.creatorProject) return null;
for (var i = 0; i < PROJECTS.length; i++) {
if (PROJECTS[i].id === session.creatorProject.id) return PROJECTS[i];
}
return null;
}
function nextStep(session) {
var project = activeProject(session);
if (!project) return null;
session.creatorProject.step++;
if (session.creatorProject.step >= project.steps.length) {
session.creatorProject = null;
return '🎉 مبروك! خلصت مشروع ' + project.name + ' كله (' + project.steps.length + ' خطوات).\n' +
'جرّب تعدل عليه بنفسك: غيّر الألوان، ضيف ميزة صغيرة، أو اكسره وصلّحه — كده التعلم بيثبت.\n' +
'تحب مشروع تاني؟ اكتب «عايز مشروع برمجة».';
}
return renderStep(project, session.creatorProject.step);
}
var ERRORS = [
{ id: 'syntax', match: /syntaxerror/i, name: 'SyntaxError',
cause: 'غلطة في كتابة الكود نفسه: قوس أو علامة تنصيص ناقصة، فاصلة منقوطة/نقطتين في مكان غلط، أو كلمة محجوزة مكتوبة غلط. البرنامج ما بيبدأش أصلًا لحد ما تتصلح.',
fix: ['اقرأ رقم السطر في رسالة الخطأ وروح له، وبص كمان على السطر اللي قبله (الغلطة غالبًا هناك).',
'عدّ الأقواس { } و( ) و[ ] في الدالة أو الكتلة دي وتأكد إن كل فتح له قفل.',
'تأكد إن كل نص بين علامتي تنصيص مقفول، وإن فواصل عناصر المصفوفة/الكائن موجودة.'],
before: 'function greet(name) {\n  console.log("أهلًا " + name;\n}',
after: 'function greet(name) {\n  console.log("أهلًا " + name);\n}' },
{ id: 'type', match: /typeerror/i, name: 'TypeError',
cause: 'بتعمل عملية على قيمة من نوع مش مناسب: بتنادي حاجة مش دالة، أو بتقرأ خاصية من null/undefined، أو بتجمع رقم مع كائن. الرسالة بتقولك العملية والقيمة اللي وقعت.',
fix: ['شوف السطر المذكور واطبع القيمة المشبوهة قبلها بـconsole.log عشان تعرف هي إيه فعلًا.',
'لو القيمة null/undefined، اسأل: جت منين؟ عنصر مش موجود؟ دالة ما رجعتش حاجة؟',
'احمِ الكود بفحص قبل الاستخدام، أو ادّي قيمة افتراضية.'],
before: 'const user = null;\nconsole.log(user.name); // TypeError',
after: 'const user = null;\nconsole.log(user ? user.name : "ضيف");\n// أو: console.log(user?.name ?? "ضيف");' },
{ id: 'reference', match: /referenceerror/i, name: 'ReferenceError',
cause: 'بتستخدم اسم متغير أو دالة مش معرفة: غلطة إملائية في الاسم، أو المتغير معرف داخل كتلة { } وبتستخدمه براها، أو بتستخدمه قبل سطر تعريفه بـlet/const.',
fix: ['قارن الاسم حرف بحرف مع سطر التعريف (حالة الحروف بتفرق: total غير Total).',
'تأكد إن التعريف قبل الاستخدام وفي نفس النطاق أو نطاق أوسع.',
'لو الاسم من مكتبة، تأكد إنك استوردتها أو عرفتها قبل الاستخدام.'],
before: 'let total = 50;\nconsole.log(totla); // ReferenceError: totla is not defined',
after: 'let total = 50;\nconsole.log(total);' },
{ id: 'name', match: /nameerror/i, name: 'NameError (Python)',
cause: 'نفس فكرة ReferenceError في بايثون: اسم مش معرف، غالبًا غلطة إملائية أو نسيت تعرّف المتغير أو تستورد المكتبة قبل الاستخدام.',
fix: ['راجع إملاء الاسم وحالة حروفه مقابل سطر التعريف.',
'تأكد إن سطر التعريف بيتنفذ قبل سطر الاستخدام فعلًا (مش جوه شرط ما اتحققش).',
'لو الاسم من مكتبة، ضيف import في أول الملف.'],
before: 'price = 100\nprint(prcie)  # NameError',
after: 'price = 100\nprint(price)' },
{ id: 'indent', match: /indentationerror|unexpected indent|unindent/i, name: 'IndentationError (Python)',
cause: 'مسافات بداية السطر في بايثون جزء من اللغة: سطر مزاح زيادة أو نقصان، أو خلط بين مسافات وTab في نفس الكتلة.',
fix: ['وحّد الإزاحة: 4 مسافات لكل مستوى، وما تخلطش Tab مع مسافات.',
'بص على السطر المذكور واللي قبله: بعد : لازم إزاحة، وبعد انتهاء الكتلة ارجع للمستوى السابق.',
'فعّل في المحرر إظهار المسافات عشان تشوف الخلط بعينك.'],
before: 'def greet():\nprint("أهلًا")  # IndentationError',
after: 'def greet():\n    print("أهلًا")' },
{ id: 'module', match: /modulenotfounderror|no module named/i, name: 'ModuleNotFoundError (Python)',
cause: 'بايثون مش لاقي المكتبة اللي بتستوردها: مش مثبتة، أو مثبتة لنسخة بايثون تانية، أو اسم الاستيراد مختلف عن اسم الحزمة، أو ملفك بنفس اسم مكتبة.',
fix: ['ثبّت الحزمة: pip install اسم-الحزمة (وتأكد إن pip لنفس نسخة بايثون اللي بتشغل بيها).',
'راجع اسم الاستيراد: مثلًا حزمة Pillow تُستورد بـPIL، وحزمة scikit-learn بـsklearn.',
'ما تسميش ملفك باسم مكتبة (زي random.py) عشان ما يحجبهاش.'],
before: 'import requests  # ModuleNotFoundError',
after: '# في الطرفية أولًا:\n# pip install requests\nimport requests' },
{ id: 'null', match: /cannot read propert|of null|of undefined|is not a function/i, name: 'قراءة خاصية من null/undefined',
cause: 'بتقرأ خاصية أو تنادي دالة على قيمة فاضية. أشهر سبب في صفحات الويب: getElementById بيدور على id مش موجود (غلطة إملائية) أو السكربت اشتغل قبل ما العنصر يتبني في الصفحة.',
fix: ['تأكد إن الـid في HTML مطابق حرفيًا للي في الجافاسكريبت.',
'حط السكربت آخر الصفحة قبل </body> أو استخدم defer، عشان العناصر تكون جاهزة.',
'اطبع العنصر بـconsole.log قبل استخدامه، واحمِ الكود بـ?. عند الحاجة.'],
before: 'const btn = document.getElementById("saveBtn");\nbtn.onclick = save; // لو الـid غلط: Cannot read properties of null',
after: 'const btn = document.getElementById("save-btn"); // مطابق للـHTML\nif (btn) btn.onclick = save;' },
{ id: 'cors', match: /\bcors\b|cross-origin|blocked by cors/i, name: 'CORS',
cause: 'المتصفح منع صفحة من قراءة رد خادم على نطاق تاني، لأن الخادم ما بعتش إذن Access-Control-Allow-Origin. دي حماية متصفح، مش غلطة في منطق كودك بالضرورة.',
fix: ['لو الخادم بتاعك: فعّل CORS فيه لنطاق صفحتك تحديدًا (مش * مع بيانات حساسة).',
'لو مش بتاعك: استخدم وسيطًا من خادمك انت (backend proxy) أو واجهة رسمية تسمح بالمتصفح.',
'ما تحاولش تتجاوز الحماية من المتصفح؛ الحل الصح دايمًا من جهة الخادم أو الوسيط.'],
before: '// من صفحة على نطاق آخر مباشرة:\nfetch("https://api.example.com/data") // يمنعها المتصفح بـCORS',
after: '// نادِ خادمك انت، وهو ينادي الخدمة ويرجع لك النتيجة:\nfetch("/api/data")' },
{ id: '404', match: /\b404\b.*(not found|error|خطأ)|(not found|خطأ|error).*\b404\b|عندي خطأ 404|بيظهر 404|يظهر 404/i, name: '404 Not Found',
cause: 'الخادم شغال ووصلته، بس العنوان المطلوب مش موجود عنده: رابط مكتوب غلط، ملف اتنقل أو اتحذف، أو مسار API مختلف عن الموثق.',
fix: ['راجع الرابط حرفيًا: الحروف الكبيرة/الصغيرة والشرطات والامتداد بيفرقوا.',
'تأكد إن الملف/المسار موجود فعلًا على الخادم وفي المجلد الصح.',
'لو API: راجع التوثيق في المسار وطريقة الطلب (GET/POST) وأي باراميترات لازمة.'],
before: 'fetch("/api/userss")  // 404: المسار غلط',
after: 'fetch("/api/users")   // المسار الصحيح من التوثيق' },
];
function findError(raw, t) {
var s = String(raw || '');
for (var i = 0; i < ERRORS.length; i++) {
if (ERRORS[i].match.test(s)) return ERRORS[i];
}
if (/\b(null|undefined)\b/i.test(s) && has(t, ['خطأ', 'خطا', 'error', 'مشكله', 'بيظهر', 'عندي'])) {
return ERRORS.filter(function (e) { return e.id === 'null'; })[0];
}
if (has(t, ['خطأ في المسافات', 'خطا في المسافات', 'مشكله المسافات', 'indentation'])) {
return ERRORS.filter(function (e) { return e.id === 'indent'; })[0];
}
return null;
}
function errorHelp(err) {
var lines = ['🔧 خطأ ' + err.name + ':', 'السبب المحتمل: ' + err.cause, '', 'خطوات الإصلاح:'];
err.fix.forEach(function (f, i) { lines.push((i + 1) + ') ' + f); });
lines.push('', 'قبل (بيعمل الخطأ):', '```', err.before, '```',
'بعد (الإصلاح):', '```', err.after, '```',
'لو لسه بيظهر، الصق رسالة الخطأ كاملة مع السطر اللي حواليها وأقولك السبب بدقة أكتر.');
return lines.join('\n');
}
function debugHelp() {
return [
'🔍 الكود مش بيشتغل؟ نمشي بالترتيب ده، وغالبًا هتلاقي السبب في خطوة منهم:',
'1) فيه رسالة خطأ؟ افتح الكونسول (F12 في المتصفح) أو الطرفية، واقرأ أول سطر: نوع الخطأ ورقم السطر. الصقه لي هنا وأشرحه.',
'2) الكود بيتنفذ أصلًا؟ حط طباعة تجريبية (console.log أو print) في أول الدالة/الملف؛ لو ما ظهرتش، المشكلة إن الكود مش بيتنادى أو الملف مش مربوط.',
'3) القيم صح؟ اطبع المتغيرات قبل السطر المشبوه وقارنها باللي متوقعه؛ نص المشاكل قيم فاضية أو نوع غلط (نص بدل رقم).',
'4) الشرط بيتحقق؟ اطبع نتيجة الشرط نفسه؛ ممكن تكون بتقارن بـ= بدل ==/=== أو القيمة مختلفة عن توقعك.',
'5) آخر تغيير عملته إيه؟ ارجع عنه مؤقتًا؛ لو اشتغل، يبقى السبب فيه، وضيّق التغيير حتة حتة.',
'6) صغّر المشكلة: انسخ الجزء المشبوه في ملف صغير لوحده لحد ما الخطأ يظهر في أقل كود ممكن.',
'',
'قولي: اللغة إيه؟ وإيه اللي بيحصل فعلًا مقابل اللي متوقعه؟ ولو فيه رسالة خطأ الصقها، وأمشي معاك خطوة خطوة.',
].join('\n');
}
function startProgramming() {
return [
'🚀 خطة بداية تعلم البرمجة من الصفر:',
'1) اختار مسارًا واحدًا الأول: ويب (HTML ثم CSS ثم JavaScript) لو عايز تشوف نتيجة في المتصفح بسرعة، أو Python لو مهتم بالأتمتة والبيانات والذكاء الاصطناعي لاحقًا.',
'2) الأساسيات قبل الأدوات: متغيرات، شروط، حلقات، دوال، مصفوفات/قوائم. دي قلب أي لغة.',
'3) اتعلم بالمشاريع الصغيرة مش بالمشاهدة بس: آلة حاسبة، قائمة مهام، لعبة تخمين. اكتب «عايز مشروع برمجة» وأمشيك خطوة بخطوة.',
'4) إيقاع ثابت: 45-60 دقيقة يوميًا أحسن من 7 ساعات مرة في الأسبوع. وكل أسبوع مشروع صغير تخلصه.',
'5) لما تقع في خطأ: اقرأ الرسالة، جرّب، صغّر المشكلة. والصق أي رسالة خطأ هنا وأشرحها لك.',
'6) بعد شهرين-ثلاثة من الأساسيات والمشاريع، اختار تخصصًا (واجهات، خلفية، بيانات...) وكمل فيه بعمق.',
'',
'تحب خطة 30 يوم للغة معينة؟ اكتب «خطة تعلم جافاسكريبت في 30 يوم» أو «خطة تعلم بايثون في 30 يوم».',
].join('\n');
}
function learningPlan(lang) {
if (lang === 'js') {
return [
'🗓️ خطة تعلم JavaScript في 30 يوم (ساعة تقريبًا يوميًا):',
'الأسبوع 1 — الأساسيات: متغيرات وأنواع بيانات، عمليات، شروط if، حلقات for/while، ودوال. تمرين يومي صغير (حساب، عدّ، مقارنة).',
'الأسبوع 2 — البيانات والدوال أعمق: مصفوفات وطرقها (map/filter/find)، كائنات، نصوص، ونطاق المتغيرات. مشروع: اختبار أسئلة في الكونسول.',
'الأسبوع 3 — الصفحة (DOM): اختيار العناصر، الأحداث، تغيير المحتوى والتنسيق، ونماذج. مشاريع: عدّاد ومؤقّت، قائمة مهام.',
'الأسبوع 4 — مشاريع كاملة: آلة حاسبة، محول عملات، وحفظ في localStorage، مع مراجعة الأخطاء الشائعة وقراءة رسائل الكونسول.',
'قاعدة ذهبية: كل يوم اكتب كود بنفسك ولو 20 سطرًا، وما تنقلش لدرس جديد قبل ما تجرب اللي قبله.',
'ابدأ دلوقتي؟ اكتب «مشروع عدّاد خطوة بخطوة» أو «مشروع قائمة مهام خطوة بخطوة».',
].join('\n');
}
if (lang === 'py') {
return [
'🗓️ خطة تعلم Python في 30 يوم (ساعة تقريبًا يوميًا):',
'الأسبوع 1 — الأساسيات: متغيرات وأنواع، إدخال وطباعة، شروط، حلقات، ودوال بسيطة. تمارين حساب وعدّ يومية.',
'الأسبوع 2 — هياكل البيانات: قوائم وقواميس ونصوص وطرقها، ومعالجة أخطاء try/except. مشروع: لعبة تخمين الرقم.',
'الأسبوع 3 — ملفات ومكتبات: قراءة وكتابة ملفات، random وdatetime وstring. مشاريع: مولد كلمات مرور، عدّاد كلمات في ملف.',
'الأسبوع 4 — مشروع كامل: اختار فكرة صغيرة (منظم مهام في الطرفية، محول وحدات، لعبة أسئلة) وابنها على أجزاء واختبر كل جزء.',
'قاعدة ذهبية: كل يوم اكتب كود بنفسك ولو 20 سطرًا، وما تنقلش لدرس جديد قبل ما تجرب اللي قبله.',
'ابدأ دلوقتي؟ اكتب «مشروع لعبة تخمين خطوة بخطوة» أو «مشروع مولد كلمات مرور خطوة بخطوة».',
].join('\n');
}
return startProgramming();
}
function needTopic(kindLabel) {
return 'تمام! ' + kindLabel + ' عن إيه بالظبط؟ اكتب الموضوع، مثال: «' + kindLabel + ' عن الطبخ الصحي».';
}
function titles(topic) {
var list = [
topic + ': الدليل الكامل للمبتدئين من الصفر',
'إزاي تبدأ في ' + topic + '؟ خطوات عملية بسيطة',
'5 أخطاء شائعة في ' + topic + ' وازاي تتجنبها',
'كل اللي محتاج تعرفه عن ' + topic + ' في فيديو واحد',
'جربت ' + topic + ' لمدة أسبوع... ودي النتيجة بصراحة',
topic + ' للمبتدئين: أهم الأساسيات اللي تبدأ بيها',
'قبل ما تبدأ في ' + topic + '، شوف الفيديو ده',
'أسهل طريقة لفهم ' + topic + ' من غير تعقيد',
'أسئلة وأجوبة: أكتر حاجات بتتسأل عن ' + topic,
topic + ' خطوة بخطوة: شرح عملي بأمثلة',
];
var lines = ['🎬 10 عناوين مقترحة لفيديو عن «' + topic + '» بأساليب متنوعة:'];
list.forEach(function (x, i) { lines.push((i + 1) + ') ' + x); });
lines.push('', 'نصيحة: اختار عنوانًا يعد بس اللي الفيديو بيقدمه فعلًا؛ العناوين المضللة بتجيب ضغطة مرة واحدة وبتخسر ثقة المشاهد والاشتراك. وحط أهم كلمة في أول العنوان عشان البحث.');
return lines.join('\n');
}
function hashtagsFor(topic) {
var words = topic.split(/\s+/).filter(function (w) { return w.length > 2; });
var tags = ['#' + topic.replace(/\s+/g, '_')];
words.forEach(function (w) {
var tag = '#' + w.replace(/[^\p{L}\p{N}_]/gu, '');
if (tag.length > 2 && tags.indexOf(tag) === -1) tags.push(tag);
});
['#شرح', '#للمبتدئين', '#تعليم', '#يوتيوب'].forEach(function (g) {
if (tags.indexOf(g) === -1) tags.push(g);
});
return tags.slice(0, 10);
}
function keywordsFor(topic) {
return [
topic,
'شرح ' + topic,
topic + ' للمبتدئين',
'طريقة ' + topic,
'تعلم ' + topic,
'أساسيات ' + topic,
topic + ' خطوة بخطوة',
'أخطاء ' + topic,
'دليل ' + topic,
topic + ' بالعربي',
];
}
function description(topic) {
var tags = hashtagsFor(topic);
var keys = keywordsFor(topic);
return [
'📝 وصف جاهز لفيديو عن «' + topic + '» (عدّل الأقواس بمعلوماتك):',
'',
'في الفيديو ده هنتكلم عن ' + topic + ' بشكل عملي ومبسط: هتعرف الأساسيات، وأهم الأخطاء اللي تتجنبها، وخطوات تبدأ بيها بنفسك من النهارده.',
'',
'⏱️ فصول الفيديو:',
'00:00 المقدمة وإيه اللي هتتعلمه',
'00:45 الأساسيات اللي لازم تعرفها',
'03:00 التطبيق العملي خطوة بخطوة',
'06:00 أخطاء شائعة وازاي تتجنبها',
'07:30 الخلاصة ونصيحة أخيرة',
'(عدّل التوقيتات حسب فيديوك الفعلي)',
'',
'لو الفيديو فادك، اشترك في القناة وفعّل الجرس عشان يوصلك الجديد، واكتب في التعليقات: إيه أكتر نقطة وقفت معاك؟',
'',
'🔑 كلمات مفتاحية: ' + keys.join('، '),
tags.join(' '),
].join('\n');
}
function script(topic, dur) {
if (dur.shorts) {
return [
'🎬 سكربت شورتس عن «' + topic + '» (أقل من دقيقة):',
'0:00-0:03 الهوك: «لو مهتم بـ' + topic + '، الفيديو ده هيوفر عليك وقت كتير!» (جملة واحدة قوية وانت باصص للكاميرا)',
'0:03-0:15 المشكلة: اعرض المشكلة أو الخطأ الشائع في ' + topic + ' بمثال سريع على الشاشة.',
'0:15-0:45 الحل: 3 خطوات سريعة مرقمة، كل خطوة جملة واحدة ومثال بصري.',
'0:45-0:55 الخلاصة والدعوة: «الخلاصة: [جملة واحدة]. تابعني لجزء تاني، واكتب سؤالك في تعليق.»',
'',
'نصائح شورتس: ابدأ بالهوك من أول ثانية من غير مقدمة، كلام سريع وواضح، نص كبير على الشاشة، واختم بجملة تربط ببداية الفيديو عشان يتعاد تشغيله.',
].join('\n');
}
var total = dur.minutes * 60;
var hookEnd = Math.min(30, total * 0.1);
var introEnd = total * 0.15;
var p1 = total * 0.38, p2 = total * 0.62, p3 = total * 0.85;
return [
'🎬 سكربت فيديو عن «' + topic + '» — مدة تقريبية ' + dur.label + ':',
'',
'🎯 الهوك (' + fmtTime(0) + '-' + fmtTime(hookEnd) + '):',
'«لو بتدور على طريقة واضحة تفهم بيها ' + topic + ' من غير لف ودوران، في الفيديو ده هوريك الأساسيات والتطبيق العملي، وغلطة شائعة هتتجنبها من أول يوم.»',
'',
'👋 المقدمة (' + fmtTime(hookEnd) + '-' + fmtTime(introEnd) + '):',
'عرّف بنفسك بجملة، وقول خريطة الفيديو: هنبدأ بالأساسيات، بعدين تطبيق عملي، وبعدين الأخطاء الشائعة والخلاصة.',
'',
'📌 النقطة 1 — الأساسيات (' + fmtTime(introEnd) + '-' + fmtTime(p1) + '):',
'اشرح أهم 3 مفاهيم في ' + topic + ' بلغة بسيطة، كل مفهوم بمثال من الحياة. اكتب النقاط على الشاشة وانت بتتكلم.',
'',
'📌 النقطة 2 — التطبيق العملي (' + fmtTime(p1) + '-' + fmtTime(p2) + '):',
'نفّذ مثالًا كاملًا قدام الكاميرا خطوة بخطوة، وعلّق على كل خطوة: بنعمل كده ليه، وإيه البديل لو ظروفك مختلفة.',
'',
'📌 النقطة 3 — أخطاء شائعة (' + fmtTime(p2) + '-' + fmtTime(p3) + '):',
'اذكر 3 أخطاء بيتكرروا في ' + topic + '، واعرض شكل الخطأ وتصحيحه. دي غالبًا أكتر فقرة بتتشارك.',
'',
'🏁 الخاتمة والدعوة (' + fmtTime(p3) + '-' + fmtTime(total) + '):',
'لخّص في 3 جمل، وادّي المشاهد خطوة واحدة يعملها النهارده، وبعدين: «لو استفدت اشترك وفعّل الجرس، واكتب في التعليقات إيه الموضوع اللي تحب نشرحه بعد كده.»',
'',
'ملاحظة: التوقيتات تقريبية حسب سرعة كلامك؛ اقرأ السكربت بصوت عالٍ مرة وعدّل طول كل فقرة على الإحساس الطبيعي، وخلي أول 30 ثانية واعدة بصدق بما سيأتي فعلًا.',
].join('\n');
}
function videoIdeas(topic) {
var list = [
'دليل المبتدئين الكامل في ' + topic + ' من الصفر',
'5 أخطاء شائعة في ' + topic + ' وازاي تصلحها',
'تحدي أسبوع: جربت ' + topic + ' كل يوم ودي النتيجة',
'أدوات وخامات ' + topic + ' الأساسية بميزانية صغيرة',
'أسئلة المتابعين عن ' + topic + ' والإجابة عليها',
'قبل وبعد: تطور مستوايا في ' + topic + ' خلال شهر',
'مقارنة صادقة: طريقتين مختلفتين في ' + topic + ' وأيهما أنسب ليك',
'يوم كامل في حياتي مع ' + topic + ' (فلوج عملي)',
'أرخص بداية ممكنة في ' + topic + ' من غير ما تصرف كتير',
'أهم 10 نصائح في ' + topic + ' كنت أتمنى أعرفها من الأول',
];
var lines = ['💡 10 أفكار فيديوهات عن «' + topic + '»:'];
list.forEach(function (x, i) { lines.push((i + 1) + ') ' + x); });
lines.push('', 'نوّع بين تعليمي وتجربة شخصية وأسئلة جمهور، وراقب أي نوع بيخلي الناس تكمل الفيديو للآخر؛ ده مؤشرك الحقيقي مش عدد الضغطات بس.');
return lines.join('\n');
}
function thumbnail(topic) {
var short = topic.split(/\s+/).slice(0, 2).join(' ');
var list = [
short + ' من الصفر!',
'أخطاء ' + short,
'ابدأ ' + short + ' صح',
short + ' ببساطة',
'قبل ما تبدأ!',
'جربتها أسبوعًا',
'الدليل الكامل',
'وفّر وقتك',
];
var lines = ['🖼️ اقتراحات نص صورة مصغرة لفيديو عن «' + topic + '» (2-4 كلمات):'];
list.forEach(function (x, i) { lines.push((i + 1) + ') «' + x + '»'); });
lines.push('', 'نصائح تصميم: كلمات قليلة وخط عريض كبير يقرأ على شاشة موبايل صغيرة، تباين قوي بين النص والخلفية، عنصر بصري واحد واضح (وجه بتعبير صادق أو المنتج نفسه)، ومتكررش عنوان الفيديو كله في الصورة — الصورة تكمّل العنوان مش تنسخه. وجرّب نسختين وقارن نسبة الضغط لو المنصة بتتيح اختبارًا.');
return lines.join('\n');
}
function contentPlan(topic, period) {
var formats = ['شرح تعليمي', 'تجربة/تحدي', 'أخطاء شائعة', 'أسئلة جمهور', 'مقارنة أو أدوات', 'شورتس سريع'];
if (period === 'month') {
var lines = ['🗓️ خطة محتوى شهر لقناة «' + topic + '» (3 فيديوهات أسبوعيًا + شورتس):'];
for (var w = 1; w <= 4; w++) {
lines.push('الأسبوع ' + w + ':');
for (var d = 0; d < 3; d++) {
var f = formats[((w - 1) * 3 + d) % formats.length];
lines.push('  • ' + ['السبت', 'الاثنين', 'الأربعاء'][d] + ': فيديو ' + f + ' عن ' + topic);
}
lines.push('  • بينهم: 2 شورتس (نصيحة سريعة + مقطع من فيديو الأسبوع)');
}
lines.push('', 'في نهاية الشهر راجع: أي فيديو الناس كملته للآخر؟ كرر نوعه بموضوع جديد. وثبّت مواعيد نشر تقدر تلتزم بيها فعلًا بدل جدول طموح ينهار بعد أسبوعين.');
return lines.join('\n');
}
return [
'🗓️ خطة محتوى أسبوع لقناة «' + topic + '»:',
'• السبت: فيديو شرح تعليمي أساسي عن ' + topic + ' (الفيديو الرئيسي للأسبوع)',
'• الأحد: شورتس نصيحة سريعة من نفس الموضوع',
'• الاثنين: تجهيز وتصوير فيديو الأربعاء + منشور سؤال للجمهور',
'• الأربعاء: فيديو أخطاء شائعة أو تجربة عملية في ' + topic,
'• الخميس: شورتس مقطع مميز من فيديو الأربعاء',
'• الجمعة: رد على التعليقات وتجميع أسئلة لفيديو «أسئلة الجمهور» الجاي',
'',
'جدول ثابت بسيط تلتزم بيه أحسن من نشر مكثف أسبوع وصمت شهر. عدّل الأيام على وقتك وجمهورك.',
].join('\n');
}
function growChannel() {
return [
'📈 نصائح عملية لتكبير قناتك — بصدق ومن غير وعود:',
'1) تخصص واضح: موضوع واحد وجمهور واحد في البداية، عشان المشاهد والمنصة يفهموا قناتك عن إيه.',
'2) العنوان والصورة المصغرة: وعد واضح وصادق بما في الفيديو فعلًا، وكلمات قليلة كبيرة في الصورة. اسألني «عناوين فيديو عن...» و«نص الصورة المصغرة عن...».',
'3) أول 30 ثانية: ادخل في الموضوع فورًا وقول للمشاهد هيستفيد إيه؛ المقدمات الطويلة بتخسر الناس.',
'4) الاحتفاظ بالمشاهد أهم من الضغطة: رتّب النقاط بتصاعد، واختم كل فقرة بما يفتح اللي بعدها.',
'5) انتظام واقعي: جدول تقدر تستمر عليه شهور (فيديو أو اتنين أسبوعيًا مثلًا) أحسن من دفعة ثم توقف.',
'6) ادرس أرقامك: نسبة الضغط على الصورة، ومتوسط مدة المشاهدة، ومن أين يأتي المشاهدون. غيّر عنصرًا واحدًا كل مرة وقارن.',
'7) تفاعل حقيقي: رد على التعليقات، واعمل فيديوهات من أسئلة جمهورك، وادعُ للاشتراك مرة واحدة في مكان منطقي من الفيديو.',
'8) شورتس للاكتشاف وفيديوهات طويلة للعمق: الشورتس تجيب عيونًا جديدة، والطويل يبني جمهورًا يرجع.',
'',
'بصراحة: مفيش طريقة مضمونة لعدد مشتركين أو ربح، والنمو غالبًا بطيء في الأول ثم يتراكم. احذر أي حد يبيع لك مشتركين أو مشاهدات؛ ده بيضر القناة وممكن يعرضها لعقوبات المنصة.',
].join('\n');
}
var NEXT_PHRASES = ['الخطوه اللي بعدها', 'الخطوة اللي بعدها', 'الخطوه التاليه', 'الخطوة التالية',
'خلصت الخطوه', 'خلصت الخطوة', 'كمل المشروع', 'اكمل المشروع', 'الخطوه الجايه', 'الخطوة الجاية', 'التالي'];
var STOP_PHRASES = ['وقف المشروع', 'اوقف المشروع', 'أوقف المشروع', 'الغي المشروع', 'إلغاء المشروع', 'انهي المشروع', 'أنهي المشروع'];
function classify(raw, session) {
var s = String(raw || '').trim();
if (!s) return null;
var t = norm(s);
if (!t) return null;
if (/(اكتب|احكي|الف|انشي|اعمل|عناوين ل).*(مقال|قصه|روايه|شعر|قصيده)/.test(t) &&
!has(t, ['فيديو', 'يوتيوب', 'قناه', 'قناة'])) return null;
var project = findProject(t);
var active = activeProject(session);
var startsWithPhrase = function (arr) {
return arr.some(function (p) {
var np = norm(p);
return t === np || t.indexOf(np + ' ') === 0;
});
};
if (active && startsWithPhrase(STOP_PHRASES)) return { kind: 'stop' };
if (active && startsWithPhrase(NEXT_PHRASES) && !project) return { kind: 'next' };
var err = findError(s, t);
if (err) return { kind: 'error', error: err };
if (has(t, ['الكود مش بيشتغل', 'الكود مش شغال', 'الكود لا يعمل', 'البرنامج مش بيشتغل', 'البرنامج مش شغال',
'عندي خطأ في الكود', 'عندي خطا في الكود', 'ازاي اصحح خطأ', 'كيف اصحح خطأ', 'تصحيح اخطاء الكود', 'الكود فيه مشكله'])) {
return { kind: 'debug' };
}
if (has(t, ['عندي خطأ', 'عندي خطا', 'بيظهر لي خطأ', 'رساله خطأ', 'رسالة خطأ']) &&
has(t, ['كود', 'برمجه', 'برمجة', 'بايثون', 'جافاسكريبت', 'python', 'javascript'])) {
return { kind: 'debug' };
}
var wantsPlan = has(t, ['خطه تعلم', 'خطة تعلم', 'خطه لتعلم', 'اتعلم في 30 يوم', 'تعلم في 30 يوم']);
if (wantsPlan && has(t, ['جافاسكريبت', 'javascript', 'جافا سكريبت']) || (wantsPlan && /\bjs\b/.test(t))) {
return { kind: 'plan', lang: 'js' };
}
if (wantsPlan && has(t, ['بايثون', 'python'])) return { kind: 'plan', lang: 'py' };
if (has(t, ['ازاي ابدا اتعلم البرمجه', 'ازاي ابدأ اتعلم البرمجة', 'كيف ابدا تعلم البرمجه', 'ابدا اتعلم البرمجه منين',
'اتعلم البرمجه من الصفر', 'تعلم البرمجه من الصفر', 'ابدأ البرمجه', 'ابدا البرمجه'])) {
return { kind: 'startProgramming' };
}
if (wantsPlan && has(t, ['برمجه', 'برمجة'])) return { kind: 'startProgramming' };
if (project && has(t, ['مشروع', 'خطوه بخطوه', 'خطوة بخطوة'])) return { kind: 'startProject', project: project };
if (session && session.creatorMenu) {
var numMatch = t.match(/^(?:مشروع\s*)?(?:رقم\s*)?(\d{1,2})$/);
if (numMatch && +numMatch[1] >= 1 && +numMatch[1] <= PROJECTS.length) {
return { kind: 'startProject', project: PROJECTS[+numMatch[1] - 1] };
}
if (project && t.length <= 40 && !has(t, ['فيديو', 'يوتيوب', 'عناوين', 'وصف', 'سكربت'])) {
return { kind: 'startProject', project: project };
}
}
if (has(t, ['عايز مشروع برمجه', 'عايز مشروع برمجة', 'مشاريع برمجه', 'مشاريع برمجة', 'اقترح مشروع برمجه',
'مشروع برمجه', 'مشروع برمجة', 'مشروع صغير ابرمجه', 'افكار مشاريع برمجه', 'أفكار مشاريع برمجة'])) {
return { kind: 'projectList' };
}
if (has(t, ['الصورة المصغرة', 'صورة مصغرة', 'ثمبنيل', 'thumbnail'])) {
return { kind: 'thumbnail', topic: topicFromRaw(s) };
}
if (has(t, ['خطه محتوي', 'خطة محتوى', 'جدول نشر', 'خطه نشر', 'خطة نشر'])) {
var period = has(t, ['شهر', 'شهريه', 'شهرية']) ? 'month' : 'week';
return { kind: 'contentPlan', topic: topicFromRaw(s), period: period };
}
if (has(t, ['عناوين فيديو', 'عناوين لفيديو', 'عنوان فيديو', 'عناوين يوتيوب', 'اقترح عناوين'])) {
return { kind: 'titles', topic: topicFromRaw(s) };
}
if (has(t, ['وصف فيديو', 'وصف لفيديو', 'وصف يوتيوب'])) {
return { kind: 'description', topic: topicFromRaw(s) };
}
if ((has(t, ['سكربت', 'سيناريو', 'نص فيديو']) && has(t, ['فيديو', 'يوتيوب', 'شورتس', 'shorts'])) ||
has(t, ['سكربت يوتيوب', 'سيناريو يوتيوب'])) {
return { kind: 'script', topic: topicFromRaw(s), duration: durationOf(t) };
}
if (has(t, ['افكار فيديوهات', 'أفكار فيديوهات', 'افكار فيديو', 'أفكار فيديو', 'افكار محتوي لقناه', 'أفكار محتوى لقناة', 'افكار لقناتي', 'أفكار لقناتي'])) {
return { kind: 'ideas', topic: topicFromRaw(s) };
}
if (has(t, ['هاشتاجات', 'هاشتاج', 'hashtags'])) {
return { kind: 'hashtags', topic: topicFromRaw(s) };
}
if (has(t, ['كلمات مفتاحيه', 'كلمات مفتاحية', 'keywords'])) {
return { kind: 'keywords', topic: topicFromRaw(s) };
}
if (has(t, ['اكبر قناتي', 'أكبر قناتي', 'تكبير القناه', 'تكبير القناة', 'قناتي مش بتكبر', 'نمو القناه', 'نمو القناة',
'زياده مشتركين', 'زيادة مشتركين', 'ازود مشتركين', 'أزود مشتركين', 'تنميه قناه', 'تنمية قناة'])) {
return { kind: 'grow' };
}
if (has(t, ['مساعد يوتيوب', 'مساعد صانع محتوى', 'مساعد صناعه المحتوي', 'مساعد صناعة المحتوى'])) {
return { kind: 'menu' };
}
return null;
}
function detect(raw, session) {
var c = classify(raw, session);
if (!c) return null;
if (session && c.kind !== 'startProject' && c.kind !== 'projectList') session.creatorMenu = false;
switch (c.kind) {
case 'stop': {
var p = activeProject(session);
session.creatorProject = null;
return 'تمام، وقفنا مشروع ' + (p ? p.name : '') + '. تقدر ترجع له في أي وقت بكتابة «مشروع ' +
(p ? p.name : 'برمجة') + ' خطوة بخطوة»، أو اكتب «عايز مشروع برمجة» لاختيار مشروع تاني.';
}
case 'next': return nextStep(session);
case 'error': return errorHelp(c.error);
case 'debug': return debugHelp();
case 'plan': return learningPlan(c.lang);
case 'startProgramming': return startProgramming();
case 'startProject': return startProject(c.project, session);
case 'projectList': return projectList(session);
case 'titles': return c.topic ? titles(c.topic) : needTopic('عناوين فيديو');
case 'description': return c.topic ? description(c.topic) : needTopic('وصف فيديو');
case 'script': return c.topic ? script(c.topic, c.duration) : needTopic('سكربت فيديو');
case 'ideas': return c.topic ? videoIdeas(c.topic) : needTopic('أفكار فيديوهات');
case 'thumbnail': return c.topic ? thumbnail(c.topic) : needTopic('نص الصورة المصغرة');
case 'hashtags':
return c.topic ? '🏷️ هاشتاجات مقترحة عن «' + c.topic + '»:\n' + hashtagsFor(c.topic).join(' ') +
'\nاستخدم 3-5 هاشتاجات مرتبطة فعلًا بالمحتوى؛ حشو هاشتاجات بعيدة عن الموضوع بيضر الوصول والثقة.'
: needTopic('هاشتاجات');
case 'keywords':
return c.topic ? '🔑 كلمات مفتاحية مقترحة عن «' + c.topic + '»:\n' +
keywordsFor(c.topic).map(function (k, i) { return (i + 1) + ') ' + k; }).join('\n') +
'\nحط أهم كلمة في العنوان وأول سطرين من الوصف بشكل طبيعي، من غير حشو متكرر.'
: needTopic('كلمات مفتاحية');
case 'contentPlan': return c.topic ? contentPlan(c.topic, c.period) : needTopic('خطة محتوى لقناة');
case 'grow': return growChannel();
case 'menu':
return 'أقدر أساعدك كصانع محتوى ومبرمج:\n' +
'• مشاريع برمجة خطوة بخطوة: «عايز مشروع برمجة»\n' +
'• تصحيح أخطاء: الصق رسالة الخطأ أو اكتب «الكود مش بيشتغل»\n' +
'• خطط تعلم: «خطة تعلم بايثون في 30 يوم»\n' +
'• عناوين ووصف وسكربت: «عناوين فيديو عن الطبخ» / «وصف فيديو عن الطبخ» / «سكربت فيديو عن الطبخ 10 دقائق»\n' +
'• أفكار وهاشتاجات وخطة محتوى: «أفكار فيديوهات عن الطبخ» / «هاشتاجات عن الطبخ» / «خطة محتوى شهر لقناة طبخ»\n' +
'• نمو القناة: «ازاي أكبر قناتي؟»';
default: return null;
}
}
function isCreatorRequest(raw, session) {
return classify(raw, session) !== null;
}
return {
detect: detect,
isCreatorRequest: isCreatorRequest,
PROJECTS: PROJECTS,
_classify: classify,
};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDesign = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function digits(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function norm(s) {
return digits(s)
.replace(/[ً-ٰٟـ]/g, '')
.replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
.replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function esc(s) {
return String(s == null ? '' : s)
.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function hash(s) {
var h = 2166136261, str = String(s || '');
for (var i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
return h >>> 0;
}
var COLORS = {
'ازرق': '#2563eb', 'أزرق': '#2563eb', 'احمر': '#dc2626', 'أحمر': '#dc2626',
'اخضر': '#16a34a', 'أخضر': '#16a34a', 'اصفر': '#eab308', 'أصفر': '#eab308',
'بنفسجي': '#7c3aed', 'موف': '#7c3aed', 'وردي': '#ec4899', 'بينك': '#ec4899',
'برتقالي': '#ea580c', 'ذهبي': '#d97706', 'دهبي': '#d97706', 'فيروزي': '#0d9488',
'سماوي': '#0284c7', 'كحلي': '#1e3a8a', 'اسود': '#111827', 'أسود': '#111827',
'ابيض': '#f8fafc', 'أبيض': '#f8fafc', 'رمادي': '#64748b', 'بني': '#92400e',
'زيتي': '#4d7c0f', 'عنابي': '#881337', 'نيون': '#22d3ee',
blue: '#2563eb', red: '#dc2626', green: '#16a34a', purple: '#7c3aed',
pink: '#ec4899', orange: '#ea580c', gold: '#d97706', teal: '#0d9488'
};
function hexToRgb(hex) {
var m = String(hex).replace('#', '');
if (m.length === 3) m = m.split('').map(function (c) { return c + c; }).join('');
return [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16)];
}
function rgbToHex(r, g, b) {
return '#' + [r, g, b].map(function (v) {
return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
}).join('');
}
function mix(hex, other, amt) {
var a = hexToRgb(hex), b = hexToRgb(other);
return rgbToHex(a[0] + (b[0] - a[0]) * amt, a[1] + (b[1] - a[1]) * amt, a[2] + (b[2] - a[2]) * amt);
}
function complement(hex) {
var c = hexToRgb(hex), mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]);
return rgbToHex(mx + mn - c[0], mx + mn - c[1], mx + mn - c[2]);
}
function findColors(t) {
var found = [], hexes = t.match(/#[0-9a-f]{3,6}\b/g) || [];
hexes.forEach(function (h) { if (h.length === 4 || h.length === 7) found.push(h); });
var seen = {};
Object.keys(COLORS).forEach(function (name) {
var n = norm(name);
if (seen[n]) return; seen[n] = 1;
var idx = t.indexOf(n);
if (idx !== -1) found.push({ at: idx, hex: COLORS[name] });
});
found.sort(function (a, b) { return (a.at || 0) - (b.at || 0); });
return found.map(function (f) { return typeof f === 'string' ? f : f.hex; });
}
function wrap(text, maxChars, maxLines) {
var words = String(text || '').trim().split(/\s+/).filter(Boolean);
var lines = [], cur = '';
words.forEach(function (w) {
if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; }
else cur = (cur + ' ' + w).trim();
});
if (cur) lines.push(cur);
if (lines.length > maxLines) {
lines = lines.slice(0, maxLines);
lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…';
}
return lines.length ? lines : [''];
}
function deco(W, H, seedText, color) {
var state = hash(seedText) || 1, out = '';
function rnd() { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; }
for (var i = 0; i < 26; i++) {
var x = Math.round(rnd() * W), y = Math.round(rnd() * H), r = 2 + Math.round(rnd() * 5);
out += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" opacity="' + (0.12 + rnd() * 0.3).toFixed(2) + '"/>';
}
out += '<circle cx="' + Math.round(W * 0.88) + '" cy="' + Math.round(H * 0.12) + '" r="' + Math.round(W * 0.16) + '" fill="none" stroke="' + color + '" stroke-width="3" opacity="0.35"/>';
out += '<circle cx="' + Math.round(W * 0.08) + '" cy="' + Math.round(H * 0.9) + '" r="' + Math.round(W * 0.12) + '" fill="none" stroke="' + color + '" stroke-width="3" opacity="0.3"/>';
return out;
}
function poster(o) {
var W = o.w, H = o.h, uid = 'd' + hash(o.title + o.style + W).toString(36);
var dark = o.style !== 'light';
var bg1 = o.style === 'gold' ? '#1a1207' : o.style === 'light' ? '#f8fafc' : '#070b24';
var bg2 = o.style === 'gold' ? '#3a2a08' : o.style === 'light' ? '#e2e8f0' : mix(o.color, '#070b24', 0.55);
var fg = dark ? '#ffffff' : '#0f172a';
var accent = o.style === 'gold' ? '#f59e0b' : o.color;
var titleSize = o.big ? Math.round(W / 9) : Math.round(W / 11);
var lines = wrap(o.title, o.big ? 16 : 20, 3);
var startY = Math.round(H * (o.subtitle || o.price ? 0.34 : 0.42));
var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="تصميم مولد محليًا">'];
parts.push('<defs><linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' +
'<stop offset="0" stop-color="' + bg1 + '"/><stop offset="1" stop-color="' + bg2 + '"/></linearGradient></defs>');
parts.push('<rect width="' + W + '" height="' + H + '" fill="url(#' + uid + 'g)"/>');
parts.push(deco(W, H, o.title, accent));
parts.push('<rect x="' + Math.round(W * 0.04) + '" y="' + Math.round(H * 0.04) + '" width="' + Math.round(W * 0.92) +
'" height="' + Math.round(H * 0.92) + '" rx="28" fill="none" stroke="' + accent + '" stroke-width="4" opacity="0.7"/>');
lines.forEach(function (line, i) {
parts.push('<text x="' + W / 2 + '" y="' + (startY + i * titleSize * 1.25) + '" text-anchor="middle" ' +
'font-family="Tahoma, Arial, sans-serif" font-size="' + titleSize + '" font-weight="bold" fill="' + fg + '">' + esc(line) + '</text>');
});
var y = startY + lines.length * titleSize * 1.25 + Math.round(H * 0.03);
parts.push('<rect x="' + Math.round(W * 0.42) + '" y="' + y + '" width="' + Math.round(W * 0.16) + '" height="8" rx="4" fill="' + accent + '"/>');
if (o.subtitle) {
var subSize = Math.round(W / 26);
wrap(o.subtitle, 42, 2).forEach(function (line, i) {
parts.push('<text x="' + W / 2 + '" y="' + (y + Math.round(H * 0.07) + i * subSize * 1.5) + '" text-anchor="middle" ' +
'font-family="Tahoma, Arial, sans-serif" font-size="' + subSize + '" fill="' + fg + '" opacity="0.85">' + esc(line) + '</text>');
});
}
if (o.price) {
var pw = Math.round(W * 0.44), ph = Math.round(H * 0.1);
var px = Math.round((W - pw) / 2), py = Math.round(H * 0.8);
parts.push('<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" rx="' + Math.round(ph / 2) + '" fill="' + accent + '"/>');
parts.push('<text x="' + W / 2 + '" y="' + (py + ph * 0.68) + '" text-anchor="middle" font-family="Tahoma, Arial, sans-serif" ' +
'font-size="' + Math.round(ph * 0.5) + '" font-weight="bold" fill="#ffffff">' + esc(o.price) + '</text>');
}
parts.push('</svg>');
return parts.join('');
}
function logo(name, color) {
var W = 1000, H = 600, uid = 'l' + hash(name).toString(36);
var initial = esc(String(name).trim().charAt(0).toUpperCase() || 'A');
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="شعار مولد محليًا">' +
'<defs><linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' +
'<stop offset="0" stop-color="' + color + '"/><stop offset="1" stop-color="' + complement(color) + '"/></linearGradient></defs>' +
'<rect width="' + W + '" height="' + H + '" fill="#070b24"/>' + deco(W, H, name, color) +
'<circle cx="500" cy="215" r="105" fill="none" stroke="url(#' + uid + 'g)" stroke-width="10"/>' +
'<text x="500" y="262" text-anchor="middle" font-family="Tahoma, Arial, sans-serif" font-size="120" font-weight="bold" fill="url(#' + uid + 'g)">' + initial + '</text>' +
'<text x="500" y="445" text-anchor="middle" font-family="Tahoma, Arial, sans-serif" font-size="72" font-weight="bold" fill="#ffffff">' + esc(name) + '</text>' +
'<rect x="430" y="478" width="140" height="7" rx="3.5" fill="' + color + '"/></svg>';
}
function palette(base) {
var shades = [0.75, 0.5, 0.25, 0].map(function (a) { return mix(base, '#ffffff', a); });
var darks = [0.25, 0.5].map(function (a) { return mix(base, '#000000', a); });
var all = shades.concat(darks, [complement(base)]);
var W = 1000, H = 420, bw = Math.round(W / all.length);
var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="لوحة ألوان">'];
all.forEach(function (c, i) {
parts.push('<rect x="' + i * bw + '" y="0" width="' + bw + '" height="' + H + '" fill="' + c + '"/>');
var rgb = hexToRgb(c), lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
parts.push('<text x="' + (i * bw + bw / 2) + '" y="' + (H - 24) + '" text-anchor="middle" font-family="monospace" font-size="24" fill="' + (lum > 0.6 ? '#111827' : '#ffffff') + '">' + c + '</text>');
});
parts.push('</svg>');
var css = ':root {\n' + all.map(function (c, i) { return '  --color-' + (i + 1) + ': ' + c + ';'; }).join('\n') + '\n}';
return { svg: parts.join(''), colors: all, css: css };
}
function gradient(c1, c2) {
var uid = 'gr' + hash(c1 + c2).toString(36);
var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 420" role="img" aria-label="تدرج لوني">' +
'<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
'<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
'<rect width="1000" height="420" rx="24" fill="url(#' + uid + ')"/>' +
'<text x="500" y="225" text-anchor="middle" font-family="monospace" font-size="36" fill="#ffffff">' + c1 + ' → ' + c2 + '</text></svg>';
return { svg: svg, css: 'background: linear-gradient(135deg, ' + c1 + ', ' + c2 + ');' };
}
function cleanTitle(s) {
return String(s || '').replace(/[؟?!.]+$/, '').trim().slice(0, 90);
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
var colors = findColors(t);
var color = colors[0] || '#2563eb';
var style = has(t, ['ذهبي', 'دهبي', 'فاخر']) ? 'gold' : has(t, ['ابيض', 'فاتح', 'نهاري']) ? 'light' : 'neon';
if (has(t, ['لوحه الوان', 'لوحة ألوان', 'بالته الوان', 'تناسق الوان', 'الوان متناسقه'])) {
var p = palette(color);
return { reply: 'لوحة ألوان متناسقة من ' + color + ' (درجات فاتحة وغامقة + اللون المكمل):\n' +
p.colors.join('  ') + '\n\nلاستخدامها في موقع:\n```css\n' + p.css + '\n```', svg: p.svg };
}
if (has(t, ['تدرج لوني', 'تدرج الوان', 'جراديانت', 'gradient'])) {
var c2 = colors[1] || complement(color);
var g = gradient(color, c2);
return { reply: 'تدرج من ' + color + ' إلى ' + c2 + ':\n```css\n' + g.css + '\n```', svg: g.svg };
}
var lm = String(raw).match(/(?:شعار|لوجو|logo)\s+(?:باسم|لاسم|لـ|ل)?\s*[:：]?\s*(.+)$/i);
if (lm && has(t, ['اعمل', 'صمم', 'انشئ', 'أنشئ', 'ارسم', 'شعار', 'لوجو'])) {
var name = cleanTitle(lm[1].replace(/\s+(باللون|بلون|لون)\s+\S+$/, ''));
if (name && name.length <= 40) {
return { reply: 'صممت لك شعارًا نصيًا باسم «' + name + '». لو عايز لون تاني قولي: «شعار باسم ' + name + ' باللون الأخضر».', svg: logo(name, color) };
}
}
if (has(t, ['صوره مصغره', 'صورة مصغرة', 'ثامبنيل', 'thumbnail']) && has(t, ['اعمل', 'صمم', 'انشئ', 'أنشئ', 'ارسم'])) {
var tm = String(raw).match(/(?:عن|حول|لعنوان|بعنوان)\s+(.+)$/);
var title = tm ? cleanTitle(tm[1]) : '';
if (!title) return { reply: 'تمام، قولي عنوان الفيديو: «اعمل صورة مصغرة عن أسرار النجاح» وأنا أصممها لك بخط كبير واضح.' };
return { reply: 'صممت لك صورة مصغرة (1280×720) بعنوان «' + title + '» وخط كبير يتشاف من بعيد. جرّب كمان: «بوستر ستوري» أو «بوستر مربع».',
svg: poster({ title: title, w: 1280, h: 720, color: color, style: style, big: true }) };
}
if (has(t, ['بوستر', 'بانر', 'ملصق', 'اعلان مصور', 'إعلان مصور', 'تصميم اعلان', 'تصميم إعلان'])) {
var body = String(raw).replace(/^.*?(?:بوستر|بانر|ملصق)\s*(?:اعلاني|إعلاني)?\s*/i, '');
var price = null;
var pm = body.match(/(?:بسعر|سعره|سعر|بـ)\s*(\d[\d,]*)\s*(جنيه|جنية|ريال|دولار|درهم)?/);
if (pm) { price = pm[1] + ' ' + (pm[2] || 'جنيه'); body = body.replace(pm[0], ' '); }
var parts2 = body.split(/[|｜]/).map(function (s) { return s.trim(); }).filter(Boolean);
var ttl = '', sub = '';
if (parts2.length >= 2) { ttl = cleanTitle(parts2[0].replace(/^(لـ|ل|عن)\s*/, '')); sub = cleanTitle(parts2[1]); }
else {
var mm = body.match(/(?:لـ|ل|عن|بعنوان)\s+(.+)$/);
ttl = cleanTitle(mm ? mm[1] : body);
ttl = ttl.replace(/^ل(?=تيشيرت|عرض|منتج|عطر|قميص|بنطلون|حذاء|ساعه|ساعة|هاتف|موبايل|خصم|تخفيض|فستان|عبايه|عباية|شنطه|شنطة)/, '');
ttl = ttl.replace(/\s+(ستوري|مربع|يوتيوب|ذهبي|دهبي|فاتح|نيون)$/, '');
}
if (!ttl || ttl.length < 2) {
return { reply: 'تمام، اكتبلي عنوان البوستر زي: «اعمل بوستر لتيشيرت قطن بسعر 299 جنيه» أو «بوستر: عرض خاص | خصم 50% النهاردة بس».' };
}
var size = has(t, ['ستوري', 'story', 'ريلز']) ? { w: 1080, h: 1920, label: 'ستوري 1080×1920' }
: has(t, ['يوتيوب', 'عريض', 'بانر']) ? { w: 1280, h: 720, label: 'عريض 1280×720' }
: { w: 1080, h: 1080, label: 'مربع 1080×1080' };
return { reply: 'صممت لك بوستر ' + size.label + ' بعنوان «' + ttl + '»' + (price ? ' وشارة سعر ' + price : '') +
'. جرّب: «بوستر ستوري» للقصص، أو ضيف «ذهبي» أو «فاتح» لتغيير الأسلوب، أو لون زي «باللون الأخضر».',
svg: poster({ title: ttl, subtitle: sub, price: price, w: size.w, h: size.h, color: color, style: style }) };
}
return null;
}
function isDesignRequest(raw) {
var t = norm(raw);
return has(t, ['بوستر', 'بانر', 'ملصق', 'لوحه الوان', 'لوحة ألوان', 'تدرج لوني', 'جراديانت']) ||
(has(t, ['صوره مصغره', 'ثامبنيل']) && has(t, ['اعمل', 'صمم', 'ارسم'])) ||
(has(t, ['شعار', 'لوجو']) && has(t, ['اعمل', 'صمم', 'ارسم', 'باسم']));
}
return { detect: detect, isDesignRequest: isDesignRequest, poster: poster, logo: logo, palette: palette, gradient: gradient, complement: complement };
});
}
{
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.AimioCareer=factory();})(typeof self!=='undefined'?self:this,function(){
'use strict';
function norm(s){return String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[ً-ٰٟـ]/g,'').replace(/[إأآا]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim().toLowerCase();}
function has(t,a){return a.some(w=>t.indexOf(norm(w))!==-1);}
function fieldOf(t){
const F=[['تسويق',['تسويق','ماركتنج','marketing']],['مبيعات',['مبيعات','سيلز','sales']],['برمجة',['برمجه','مطور','developer','سوفت وير']],['خدمة عملاء',['خدمه عملاء','كول سنتر','دعم فني']],['محاسبة',['محاسبه','محاسب','accounting']],['تدريس',['تدريس','مدرس','معلم']],['إدارة',['اداره','مدير','management']],['تصميم',['تصميم','مصمم','designer']]];
for(const f of F)if(has(t,f[1]))return f[0];
return 'عام';
}
const FIELD_Q={
'تسويق':['إزاي تقيس نجاح حملة تسويقية؟','احكي عن حملة اشتغلت عليها ونتائجها بالأرقام.'],
'مبيعات':['عميل قالك السعر غالي، هترد إزاي؟','إزاي بتوصل لهدفك الشهري في المبيعات؟'],
'برمجة':['اشرح مشروع برمجي عملته والتقنيات اللي استخدمتها.','إزاي بتتعامل مع خطأ صعب مش لاقي سببه؟'],
'خدمة عملاء':['عميل غاضب بيصرخ في التليفون، هتهديه إزاي؟','إزاي بتتأكد إن العميل قفل المكالمة راضي؟'],
'محاسبة':['إزاي بتتأكد إن القيود والحسابات دقيقة؟','تعرف إيه عن القوائم المالية الأساسية؟'],
'تدريس':['طالب مش مركز ومشاغب في الفصل، هتتعامل إزاي؟','إزاي بتقيس إن الطلبة فهموا الدرس؟'],
'إدارة':['إزاي بتوزع الشغل على فريقك وبتابعهم؟','احكي عن قرار صعب خدته ونتيجته.'],
'تصميم':['احكي عن تصميم عملته والفكرة وراه.','عميل طلب تعديلات كتير مش عاجباك، هتتصرف إزاي؟'],
'عام':['إيه أكتر إنجاز فخور بيه في شغلك أو دراستك؟','إزاي بتتعامل مع ضغط الشغل والمواعيد الضيقة؟']
};
function interviewQuestions(field){
return ['عرف نفسك في دقيقة.','ليه عايز تشتغل عندنا بالذات؟','إيه نقاط قوتك؟ وإيه نقطة ضعف شغال عليها؟']
.concat(FIELD_Q[field]||FIELD_Q['عام'])
.concat(['احكي عن موقف صعب في الشغل وإزاي حليته.','شايف نفسك فين بعد 3 سنين؟','عندك أسئلة لينا؟']);
}
function startInterview(raw,session){
const field=fieldOf(norm(raw));
const qs=interviewQuestions(field);
if(session)session.interview={field:field,idx:0,scores:[],qs:qs};
return '🎤 مقابلة تجريبية ('+field+') — هسألك سؤال سؤال، وجاوب كأنك في مقابلة حقيقية، وأنا أقيّم إجابتك وأقولك تحسّن إيه.\nعدد الأسئلة: '+qs.length+'، وقول «وقف المقابلة» في أي وقت.\n\nالسؤال 1 من '+qs.length+': '+qs[0];
}
function gradeAnswer(raw){
const t=norm(raw); const words=raw.trim().split(/\s+/).filter(Boolean).length;
let score=0; const tips=[];
if(words>=20){score+=2;}else if(words>=12){score+=1;tips.push('طوّل إجابتك شوية بمثال حقيقي.');}
else tips.push('إجابتك قصيرة قوي — ادّي مثالًا من خبرتك.');
if(/\d/.test(raw)){score+=1;}else tips.push('زوّد رقم أو نتيجة قابلة للقياس (نسبة، عدد، وقت).');
if(has(t,['موقف','مشكله','واجهت','كان عندي','المطلوب']))score+=1; else tips.push('ابدأ بالموقف أو المشكلة اللي واجهتك.');
if(has(t,['عملت','قررت','نفذت','تواصلت','راجعت','تعلمت','طورت']))score+=1; else tips.push('وضّح إنت عملت إيه بنفسك بالظبط.');
if(has(t,['نتيجه','نجحت','زاد','قل','اتحسن','حققنا','خلصنا']))score+=1; else tips.push('اختم بالنتيجة أو اللي اتعلمته.');
if(has(t,['مش عارف','معرفش','اي حاجه','عادي'])){score=Math.max(0,score-1);tips.push('بلاش «مش عارف/عادي» — حتى لو خبرتك قليلة، اربط إجابتك بمهارة عندك.');}
return {score:Math.min(5,score),tips:tips.slice(0,3)};
}
function answerInterview(raw,session){
const I=session&&session.interview; if(!I)return null;
const t=norm(raw);
if(has(t,['وقف المقابله','انهي المقابله','الغي المقابله','خلاص كفايه'])){
const avg=I.scores.length?(I.scores.reduce((a,b)=>a+b,0)/I.scores.length).toFixed(1):'0';
session.interview=null;
return 'تمام، وقفنا المقابلة التجريبية. متوسط تقييم إجاباتك: '+avg+' من 5 ('+I.scores.length+' إجابة).\nقول «مقابلة تجريبية» نبدأ من جديد في أي وقت.';
}
let head='';
if(has(t,['سؤال تاني','عدي السؤال','مش عارف اجاوب'])){
head='تمام، نعدّي السؤال ده — بس في الحقيقي حاول تجاوب حتى بجزء من الإجابة.\n';
I.scores.push(0);
}else{
const g=gradeAnswer(raw); I.scores.push(g.score);
head='تقييم إجابتك: '+g.score+' من 5. '+(g.tips.length?('تحسين: '+g.tips.join(' ')):'إجابة قوية: فيها موقف وفعل ونتيجة 👏')+'\n';
}
I.idx++;
if(I.idx>=I.qs.length){
const avg=(I.scores.reduce((a,b)=>a+b,0)/I.scores.length).toFixed(1);
const field=I.field; session.interview=null;
const msg=avg>=4?'جاهز للمقابلة الحقيقية بثقة 🎉':avg>=2.5?'كويس، ولسه في مساحة تحسّن بالأمثلة والأرقام.':'بداية كويسة إنك اتدربت — كررها وهتلاحظ فرقًا سريعًا.';
return head+'\n🏁 خلصت المقابلة التجريبية ('+field+'). متوسطك: '+avg+' من 5.\n'+msg+'\nنصيحة أخيرة: حضّر 3 قصص قصيرة (موقف ← عملت إيه ← النتيجة) وغطّي بيها أغلب الأسئلة.\nقول «أسئلة مقابلة '+field+'» تشوف الأسئلة وإزاي تجاوبها.';
}
return head+'\nالسؤال '+(I.idx+1)+' من '+I.qs.length+': '+I.qs[I.idx];
}
function questionsList(raw){
const field=fieldOf(norm(raw));
const qs=interviewQuestions(field);
const how=['حاضر + ماضي + مستقبل في دقيقة: شغلك دلوقتي، خبرتك، وليه الوظيفة دي خطوتك الجاية.',
'اذكر حاجة محددة عن الشركة/المنتج واربطها بمهارتك، بلاش كلام عام.',
'قوة بمثال حقيقي، وضعف حقيقي صغير + خطوات بتعملها لتحسينه.',
'قصة STAR: موقف، مهمتك، عملت إيه، النتيجة برقم.',
'قصة STAR تانية مختلفة، واختم باللي اتعلمته.',
'قصة STAR تالتة تركز على التعاون وحل المشاكل.',
'طموح واقعي مرتبط بنموك جوه الشركة، مش هروب منها.',
'اسأل عن الفريق وأول 90 يوم ومعايير النجاح — بيبين اهتمامك.'];
return '🎯 أهم أسئلة مقابلة ('+field+') وإزاي تجاوبها:\n\n'+qs.map((q,i)=>(i+1)+'. '+q+'\n   ↳ '+how[i]).join('\n')+'\n\nعايز تتدرب فعليًا؟ قول «مقابلة تجريبية '+field+'» وأنا أسألك وأقيّمك.';
}
function parseCV(raw){
raw=String(raw).replace(/\s+(وظيفتي|الوظيفة|المسمى|خبرة|خبره|مهاراتي|المهارات|تعليمي|المؤهل|ساكن في|المدينة|خريج|خريجة)/g,'، $1');
const get=re=>{const m=raw.match(re);return m?m[1].trim().replace(/[،,]+$/,''):'';};
return {
name:get(/(?:اسمي|الاسم)\s*[:：]?\s*([^،,\d]{2,40})/),
job:get(/(?:وظيفتي|الوظيفة|المسمى|شغلانتي|مهنتي)\s*[:：]?\s*([^،,\d]{2,40})/),
years:get(/(?:خبرة|خبره)\s*[:：]?\s*(\d{1,2})\s*(?:سنين|سنة|سنوات|عام)/)||get(/(\d{1,2})\s*(?:سنين|سنة|سنوات)\s*خبرة/),
skills:get(/(?:مهاراتي|المهارات|مهارات)\s*[:：]?\s*([^.،]{2,120})/),
edu:get(/(?:تعليمي|المؤهل|دراستي|خريج|خريجة)\s*[:：]?\s*([^،,\d]{2,60})/),
city:get(/(?:ساكن في|من مدينة|المدينة|محافظة)\s*[:：]?\s*([^،,\d]{2,30})/),
phone:get(/(01\d{9})/),
email:get(/([\w.+-]+@[\w-]+\.[\w.]+)/)
};
}
const FIELD_BULLETS={
'مبيعات':['حققت أهداف المبيعات الشهرية بانتظام وبنيت علاقات طويلة المدى مع العملاء.','تابع العملاء المحتملين وحوّل الاستفسارات إلى صفقات فعلية.'],
'تسويق':['أدرت حملات على منصات التواصل وحللت النتائج لتحسين الأداء.','كتبت محتوى تسويقيًا زاد التفاعل والوصول.'],
'برمجة':['طوّرت واختبرت تطبيقات ويب واهتممت بجودة الكود وسهولة صيانته.','حللت الأخطاء وحسّنت أداء الأنظمة القائمة.'],
'خدمة عملاء':['تعاملت مع استفسارات وشكاوى العملاء وحققت رضاهم عن الخدمة.','وثّقت الحالات وتابعتها حتى الحل الكامل.'],
'محاسبة':['سجلت القيود اليومية وراجعت الحسابات بدقة وفي مواعيدها.','أعددت تقارير مالية دورية للإدارة.'],
'تدريس':['شرحت الدروس بأساليب مبسطة وراعيت الفروق الفردية بين الطلاب.','قيّمت مستوى الطلاب باختبارات دورية وخطط تحسين.'],
'عام':['أنجزت المهام الموكلة إليّ بدقة وفي المواعيد المحددة.','تعاونت مع الفريق لتحقيق أهداف العمل المشتركة.']
};
function buildCV(raw){
const d=parseCV(raw); const field=fieldOf(norm(raw+' '+(d.job||'')));
const bullets=FIELD_BULLETS[field]||FIELD_BULLETS['عام'];
const name=d.name||'[اسمك]'; const job=d.job||field;
const summary='أنا '+name+'، '+job+(d.years?(' بخبرة '+d.years+' سنوات'):'')+'، أتميز بالالتزام والتعلم السريع والعمل الجماعي، وأبحث عن فرصة أضيف فيها قيمة حقيقية وأطوّر مهاراتي.';
return '📄 سيرة ذاتية احترافية جاهزة:\n\n'+name+'\n'+job+(d.city?(' | '+d.city):'')+(d.phone?(' | '+d.phone):'')+(d.email?(' | '+d.email):'')+
'\n\nنبذة مهنية:\n'+summary+
'\n\nالخبرة العملية:\n- '+bullets.join('\n- ')+'\n- [أضف إنجازك الأقوى برقم: زدت كذا بنسبة كذا / خدمت عدد كذا عميل]'+
'\n\nالمهارات:\n'+(d.skills||'[مهارة 1، مهارة 2، مهارة 3 — رتّبها حسب أهميتها للوظيفة]')+
'\n\nالتعليم:\n'+(d.edu||'[المؤهل — الجهة — سنة التخرج]')+
'\n\nاللغات: العربية (أم)، الإنجليزية [مبتدئ/متوسط/جيد]'+
'\n\n💡 عشان تعدّي أنظمة الفرز (ATS): استخدم كلمات من إعلان الوظيفة نفسه، بلاش جداول وصور، وخلّيها صفحة أو صفحتين بالكتير. ابعتلي بيانات أكتر (شركات اشتغلت فيها وإنجازات بأرقام) وأنا أدمجها.';
}
function cvTips(){
return '📄 نصائح سيرة ذاتية قوية:\n\n1) صفحة واحدة لو خبرتك أقل من 5 سنين، صفحتين بالكتير بعد كده.\n2) ابدأ بنبذة سطرين: وظيفتك + سنين الخبرة + أقوى مهارة.\n3) كل نقطة خبرة تبدأ بفعل قوي وتنتهي برقم: «زدت المبيعات 20%» أقوى من «مسؤول عن المبيعات».\n4) طابق كلماتك مع إعلان الوظيفة عشان أنظمة الفرز (ATS) تلقطك.\n5) بلاش صورة وجداول وألوان كتير — البساطة بتعدّي الفرز.\n6) رتّب الأحدث أولًا، واكتب التواريخ بالشهر والسنة.\n7) راجع الإملاء كويس، غلطة واحدة ممكن تخرّجك.\n\nابعتلي بياناتك (الاسم، الوظيفة، سنين الخبرة، المهارات، التعليم) وأنا أكتبها لك جاهزة.';
}
function coverLetter(raw){
const d=parseCV(raw); const field=fieldOf(norm(raw));
const job=d.job||field; const name=d.name||'[اسمك]';
return '✉️ خطاب تقديم (Cover Letter) جاهز:\n\nالسادة إدارة التوظيف المحترمين،\n\nأتقدم لشغل وظيفة '+job+' المعلن عنها، وأنا '+name+(d.years?('، بخبرة '+d.years+' سنوات في المجال'):'')+'.\nخلال خبرتي ركزت على [أقوى إنجاز لك برقم]، وطوّرت مهاراتي في '+(d.skills||'[أهم مهارتين]')+'.\nأرى أن خبرتي تناسب احتياجات فريقكم، ويسعدني مناقشة كيف يمكنني الإضافة في مقابلة قريبة.\n\nشكرًا لوقتكم واهتمامكم.\n'+name+(d.phone?('\n'+d.phone):'')+(d.email?(' | '+d.email):'')+
'\n\nغيّر اللي بين الأقواس ببياناتك، وخصّص سطرًا واحدًا عن الشركة نفسها قبل الإرسال.';
}
function salaryTalk(){
return '💰 التفاوض على الراتب بذكاء:\n\n1) ما تقولش رقمك الأول لو تقدر — اسأل عن نطاق الوظيفة (Budget) الأول.\n2) لو اتسألت «الراتب المتوقع؟» ادّي نطاقًا مدروسًا: «حسب السوق وخبرتي، بين كذا وكذا، وقابل للنقاش حسب الحزمة الكاملة».\n3) اعرف قيمتك في السوق من إعلانات مشابهة قبل المقابلة.\n4) فاوض على الحزمة كلها: أساسي + بدلات + تأمين + إجازات + تدريب + مرونة.\n5) اربط طلبك بقيمتك وإنجازاتك بالأرقام، مش باحتياجاتك الشخصية.\n6) خليك هادي ومهذب، واطلب وقتًا للتفكير قبل قبول أي عرض: «شكرًا، ممكن آخد يوم أراجع العرض؟»\n7) أي اتفاق يتوثق مكتوبًا في العرض الرسمي قبل ما تسيب شغلك الحالي.';
}
function askEmployer(){
return '❓ أسئلة ذكية تسألها في آخر المقابلة:\n\n1) إيه أهم أولويات الوظيفة دي في أول 90 يوم؟\n2) الفريق اللي هشتغل معاه مكوّن من مين، ومديري المباشر مين؟\n3) إزاي بتقيسوا النجاح في الدور ده؟\n4) إيه أكبر تحدٍّ بيواجه الفريق حاليًا؟\n5) فرص التدريب والتطور المهني عندكم شكلها إيه؟\n6) الخطوات الجاية في عملية التوظيف وإمتى أتوقع ردًا؟\n\nبلاش تسأل عن المرتب والإجازات في أول مقابلة إلا لو هم فتحوا الموضوع.';
}
function strengthWeakness(){
return '💪 نقاط القوة والضعف في المقابلة:\n\nنقطة قوة: اختار واحدة حقيقية وادعمها بمثال ونتيجة. مثال: «أنا منظم، في شغلي اللي فات عملت جدول متابعة قلّل التأخير للنص».\n\nنقطة ضعف: اختار ضعفًا حقيقيًا صغيرًا مش أساسيًا في الوظيفة، وقول بتعمل إيه لتحسينه. مثال: «كنت بتردد أتكلم قدام مجموعة، فبدأت أقدّم تحديثات أسبوعية لفريقي واتحسنت كتير».\n\nبلاش الكليشيهات: «أنا مثالي زيادة» أو «بشتغل كتير قوي» — المحاور سمعها ألف مرة ومش بيصدقها.';
}
function introduceYourself(){
return '🗣️ «عرف نفسك» في دقيقة — المعادلة:\n\nحاضر: أنا [اسمك]، بشتغل [وظيفتك] من [عدد] سنين، ومتخصص في [أقوى مهارة].\nماضي: قبل كده اشتغلت في [مكان/مجال] وحققت [إنجاز برقم].\nمستقبل: ودلوقتي بدوّر على خطوة أكبر في [المجال]، وعشان كده متحمس للوظيفة دي عندكم بالذات لأن [سبب محدد عن الشركة].\n\nاتدرب عليها بصوت عالٍ لحد ما تبقى طبيعية، وخلّيها دقيقة واحدة بالكتير. عايز تتدرب معايا؟ قول «مقابلة تجريبية».';
}
function jobPlan(){
return '🔎 خطة بحث عن شغل (أسبوعيًا):\n\n1) حدّد وظيفتين أو تلاتة مستهدفة وكلمات البحث بتاعتهم.\n2) جهّز سيرة ذاتية واحدة قوية وعدّل سطرين منها لكل وظيفة (كلمات الإعلان).\n3) قدّم على 10-15 وظيفة مناسبة أسبوعيًا، الجودة قبل الكمية العشوائية.\n4) فعّل شبكتك: قول لمعارفك إنك بتدور، ترشيح من موظف بيفرق جدًا.\n5) حدّث ملفك على منصات التوظيف وخلّي عنوانك واضحًا: وظيفتك + أهم مهارة.\n6) اتدرب على المقابلة: قول «مقابلة تجريبية» وأنا أسألك وأقيّمك.\n7) سجّل كل تقديم وتابعه بعد أسبوع برسالة قصيرة مهذبة.\n\nابعتلي مجالك وخبرتك وأنا أبدأ معاك بالسيرة الذاتية.';
}
function isCareerRequest(raw,session){
const t=norm(raw);
return !!(session&&session.interview)||has(t,['مقابله تجريبيه','انترفيو','اسئله مقابله','سيره ذاتيه','خطاب تغطيه','تفاوض علي الراتب','نقاط القوه والضعف','بدور علي شغل']);
}
function detect(raw,session){
const t=norm(raw);
if(session&&session.interview){const a=answerInterview(raw,session);if(a)return a;}
if(has(t,['مقابله تجريبيه','انترفيو تجريبي','دربني علي المقابله','محاكاه مقابله','mock interview','اتدرب علي مقابله']))return startInterview(raw,session);
if(has(t,['اسئله مقابله','اسئله الانترفيو','هيتسال ايه في المقابله','اهم اسئله المقابله','اسئلة المقابلة']))return questionsList(raw);
if(has(t,['اسئله اسالها في المقابله','اسال ايه في اخر المقابله','اسئله للمحاور']))return askEmployer();
if(has(t,['نقاط القوه والضعف','نقطه ضعف في المقابله','نقاط ضعفك','ايه نقاط قوتك']))return strengthWeakness();
if(has(t,['ازاي اعرف نفسي في المقابله','عرف نفسك في المقابله','اقدم نفسي في المقابله']))return introduceYourself();
if(has(t,['تفاوض علي الراتب','ازاي اطلب مرتب','الراتب المتوقع','افاوض علي المرتب']))return salaryTalk();
if(has(t,['خطاب تغطيه','cover letter','رساله تقديم لوظيفه','خطاب تقديم']))return coverLetter(raw);
if(has(t,['نصايح سيره ذاتيه','ازاي اعمل سيره ذاتيه قويه','حسن سيرتي','راجع سيرتي','ats']))return cvTips();
if(has(t,['سيره ذاتيه احترافيه'])||(has(t,['سيره ذاتيه','cv'])&&has(t,['خبره','مهارات','مهاراتي'])))return buildCV(raw);
if(has(t,['بدور علي شغل','خطه بحث عن شغل','ازاي الاقي شغل','عايز اشتغل','بدور على وظيفه']))return jobPlan();
if(has(t,['ملخص لينكد','نبذه لينكد','linkedin'])){
const d=parseCV(raw);
return '💼 نبذة لينكدإن جاهزة:\n\n'+(d.job||'[وظيفتك]')+(d.years?(' | خبرة '+d.years+' سنوات'):'')+' | '+(d.skills||'[أهم مهارتين]')+'\n\nأنا '+(d.name||'[اسمك]')+'، '+(d.job||'متخصص')+' شغوف بـ[مجالك]، أركز على تحقيق نتائج قابلة للقياس والتعلم المستمر. يسعدني التواصل مع المهتمين بـ[المجال].';
}
return null;
}
return {detect:detect,isCareerRequest:isCareerRequest,interviewQuestions:interviewQuestions,buildCV:buildCV,gradeAnswer:gradeAnswer};
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDeepStudy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function rng(seedText) {
var seed = 2166136261, s = String(seedText || '');
for (var i = 0; i < s.length; i++) seed = Math.imul(seed ^ s.charCodeAt(i), 16777619);
var state = seed >>> 0;
return function () { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}
function shuffle(a, rand) {
a = a.slice();
for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
return a;
}
var STOP = {};
('في من الي على عن ان ما لا لم لن هو هي كان كانت يكون هذا هذه ذلك التي الذي مع بين عند بعد قبل عندما حيث كما لكن بل او ثم قد كل اي غير اكثر اقل جدا ايضا نفس نحو دون خلال عبر ضد فيه فيها عليه عليها منه منها به بها له لها وهو وهي يتم تم ليس حول مثل خاصه غالبا احيانا دائما ابدا').split(' ')
.forEach(function (w) { STOP[norm(w)] = true; });
function sentencesOf(text) {
return (String(text || '').match(/[^.!؟?\n]+[.!؟?]?/g) || [])
.map(function (s) { return s.replace(/^[•\-*]\s*/, '').trim(); })
.filter(function (s) { return s.split(' ').length >= 5 && s.length >= 25; });
}
function keywordsOf(text, n) {
var freq = {};
norm(text).split(/[^a-z0-9\u0621-\u064a]+/).forEach(function (w) {
if (w.length >= 4 && !STOP[w] && !/^\d+$/.test(w)) freq[w] = (freq[w] || 0) + 1;
});
return Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a] || b.length - a.length; }).slice(0, n || 8);
}
function pastedAfterColon(raw) {
var i = raw.search(/[:：]/);
if (i < 0) return '';
var rest = raw.slice(i + 1).trim();
return rest.length >= 120 ? rest : '';
}
function topicAfter(raw, t, markers) {
for (var i = 0; i < markers.length; i++) {
var idx = t.indexOf(norm(markers[i]));
if (idx >= 0) {
var rest = raw.slice(idx + markers[i].length).replace(/^[\s:：عنفي]+/, '').replace(/\s+(?:في|لمدة|خلال|على مدار)\s*\d+\s*(يوم|ايام|أيام|ساعه|ساعات|دقيقه|دقائق).*$/, '').replace(/\d+\s*(يوم|ايام|أيام|ساعه|ساعات|دقيقه|دقائق).*$/, '').replace(/\s+(?:في|لمدة|خلال)$/, '').trim();
if (rest.length >= 2 && rest.length <= 60) return rest;
}
}
return '';
}
function kbFacts(topic, ctx) {
if (!ctx || !ctx.KB || !topic) return [];
var words = norm(topic).split(' ').filter(function (w) { return w.length >= 3 && !STOP[w]; });
if (!words.length) return [];
var need = words.length <= 2 ? 1 : 2;
return ctx.KB.map(function (it) {
var hay = norm(it.k.join(' ') + ' ' + it.a).split(' ').map(function (x) { return x.replace(/^ال/, ''); });
var matched = words.filter(function (w) { return hay.indexOf(w.replace(/^ال/, '')) !== -1; }).length;
return { it: it, matched: matched };
}).filter(function (x) { return x.matched >= need; })
.sort(function (a, b) { return b.matched - a.matched; })
.slice(0, 14).map(function (x) { return x.it; });
}
function revisionSchedule(raw, t) {
if (!has(t, ['جدول مراجعة', 'جدول مراجعات', 'مراجعة ليلة الامتحان', 'ليلة الامتحان', 'جدول قبل الامتحان', 'خطة مراجعة'])) return null;
if (has(t, ['ليلة الامتحان'])) {
return '🌙 خطة ليلة الامتحان (مراجعة خفيفة، مش مذاكرة جديدة):\n' +
'1) أول ساعة: راجع العناوين والملخصات والخرائط الذهنية بس، من غير تفاصيل.\n' +
'2) ساعة تانية: حل أسئلة امتحانات سابقة وركّز على أخطائك المتكررة.\n' +
'3) نص ساعة: القوانين والتعريفات والتواريخ المهمة في ورقة واحدة.\n' +
'4) بعدها وقّف مذاكرة: جهّز أدواتك وبطاقتك، وكل أكلة خفيفة.\n' +
'5) نام بدري (7-8 ساعات): النوم بيّثبت المعلومة أكتر من سهرة مذاكرة إضافية.\n' +
'6) الصبح: نظرة سريعة على ورقة القوانين بس، ومتفتحش موضوعات جديدة.\n' +
'بالتوفيق! ولو عايز جدول مراجعة لأيام أكتر قول: «جدول مراجعة رياضيات وفيزياء في 14 يوم».';
}
var daysM = t.match(/(\d+)\s*(?:يوم|ايام|أيام)/);
var days = daysM ? Math.max(3, Math.min(60, parseInt(daysM[1], 10))) : 14;
var hoursM = t.match(/(\d+(?:\.\d+)?)\s*(?:ساعه|ساعات)\s*(?:في اليوم|يوميا|يوميًا)?/);
var hours = hoursM ? Math.max(1, Math.min(12, parseFloat(hoursM[1]))) : 4;
var subjText = topicAfter(raw, t, ['جدول مراجعة', 'جدول مراجعات', 'خطة مراجعة', 'جدول قبل الامتحان']);
var subjects = subjText ? subjText.split(/[,،]|\s+و(?=[\u0621-\u064a])|\s+و\s+/).map(function (s) { return s.trim().replace(/\s+(?:في|لمدة|خلال)$/, '').trim(); }).filter(function (s) { return s.length >= 2 && s.length <= 30 && s !== 'في'; }).slice(0, 8) : [];
if (!subjects.length) subjects = ['المادة الأولى', 'المادة الثانية', 'المادة الثالثة'];
var lines = ['📅 جدول مراجعة ' + days + ' يوم (' + hours + ' ساعات يوميًا) بالتكرار المتباعد — كل مادة بتتذاكر وبعدين تتراجع بعد يوم و3 أيام وأسبوع عشان تثبت:'];
var firstSeen = {};
for (var d = 1; d <= days; d++) {
if (d === days) { lines.push('اليوم ' + d + ': امتحان تجريبي شامل بوقت حقيقي + تصحيح ومراجعة الأخطاء بس، ونوم بدري.'); continue; }
if (d === days - 1 && days >= 7) { lines.push('اليوم ' + d + ': مراجعة خفيفة لكل المواد (ملخصات وقوانين) + أسئلة سريعة، من غير موضوعات جديدة.'); continue; }
if (d % 7 === 0) { lines.push('اليوم ' + d + ': راحة أو تعويض اللي فاتك + مراجعة بطاقات سريعة نص ساعة بس.'); continue; }
var main = subjects[(d - 1) % subjects.length];
if (!(main in firstSeen)) firstSeen[main] = d;
var reviews = [];
subjects.forEach(function (s) {
var f = firstSeen[s];
if (f && f < d && [1, 3, 7].indexOf(d - f) !== -1) reviews.push(s);
});
var mainH = Math.max(1, Math.round(hours * 0.65));
var line = 'اليوم ' + d + ': ' + main + ' (' + mainH + ' ساعة مذاكرة مركزة ببومودورو 25/5 + حل أسئلة)';
if (reviews.length) line += ' + مراجعة سريعة: ' + reviews.join('، ') + ' (' + Math.max(1, hours - mainH) + ' ساعة أسئلة من الذاكرة)';
else if (hours > mainH) line += ' + ' + (hours - mainH) + ' ساعة حل امتحانات سابقة';
lines.push(line + '.');
}
lines.push('قاعدة ذهبية: المراجعة تكون بأسئلة من ذاكرتك قبل ما تبص على الملخص (الاسترجاع النشط)، ولو غلطت في سؤال علّم عليه وراجعه تاني يوم.');
return lines.join('\n');
}
function lessonSummary(raw, t, ctx) {
if (!has(t, ['لخص الدرس', 'تلخيص درس', 'ملخص درس', 'لخصلي الدرس', 'شرح ملخص لدرس'])) return null;
var pasted = pastedAfterColon(raw);
var topic = topicAfter(raw, t, ['تلخيص درس عن', 'ملخص درس عن', 'لخص الدرس عن', 'درس عن', 'عن']);
var sentences, sources = [];
if (pasted) {
sentences = sentencesOf(pasted);
if (sentences.length < 2) return 'النص اللي بعته قصير على تلخيص درس. ابعت نص الدرس كامل بعد «لخص الدرس ده:» وأنا أطلع لك الفكرة الرئيسية وأهم النقاط وأسئلة مراجعة.';
} else {
var facts = kbFacts(topic, ctx);
if (!facts.length) return 'مش عندي مادة موثقة كفاية عن «' + (topic || 'الدرس ده') + '» عشان ألخصه من غير ما أخترع. ابعت نص الدرس بعد «لخص الدرس ده:» وألخصه لك فورًا، أو جرّب «ابحث عن ' + (topic || 'الموضوع') + '» لمعلومات بالمصدر.';
sentences = [];
facts.forEach(function (f) { sentences = sentences.concat(sentencesOf(f.a)); if (sources.indexOf(f.s) === -1) sources.push(f.s); });
}
var kw = keywordsOf(sentences.join(' '), 8);
var scored = sentences.map(function (s, i) {
var score = kw.reduce(function (a, w) { return a + (norm(s).indexOf(w) !== -1 ? 1 : 0); }, 0);
return { s: s, i: i, score: score };
}).sort(function (a, b) { return b.score - a.score || a.i - b.i; });
var main = scored[0] ? scored[0].s : sentences[0];
var points = scored.slice(0, 6).sort(function (a, b) { return a.i - b.i; }).map(function (x) { return '• ' + x.s; });
var qKw = kw.slice(0, 3);
return '📚 ملخص درس' + (topic && !pasted ? ' «' + topic + '»' : '') + ':\n' +
'الفكرة الرئيسية: ' + main + '\n\nأهم النقاط:\n' + points.join('\n') +
(kw.length ? '\n\nكلمات مفتاحية لازم تعرفها: ' + kw.join('، ') : '') +
(qKw.length ? '\n\nأسئلة مراجعة سريعة لنفسك:\n' + qKw.map(function (w, i) { return (i + 1) + ') اشرح معنى «' + w + '» في سياق الدرس من ذاكرتك.'; }).join('\n') : '') +
(sources.length ? '\n(المصادر: ' + sources.slice(0, 3).join('، ') + ')' : '') +
'\nعايز أكمل؟ قول «أسئلة امتحان عن ' + (topic || 'الدرس') + '» أو «بطاقات مراجعة».';
}
function blankCandidate(sentence) {
var nums = sentence.match(/\d[\d,]*(?:\.\d+)?%?/g);
if (nums && nums.length) return nums[0];
var words = sentence.split(' ').filter(function (w) {
var n = norm(w).replace(/[^a-z0-9\u0621-\u064a]/g, '');
return n.length >= 5 && !STOP[n];
});
return words.length ? words[Math.floor(words.length / 2)].replace(/[.,،؛:]$/, '') : null;
}
function buildExam(topic, pasted, ctx, count) {
var sentences = [], sources = [];
if (pasted) sentences = sentencesOf(pasted);
else {
var facts = kbFacts(topic, ctx);
facts.forEach(function (f) { sentences = sentences.concat(sentencesOf(f.a + ' ' + (f.more || ''))); if (sources.indexOf(f.s) === -1) sources.push(f.s); });
}
var rand = rng(topic + sentences.join('').length);
var usable = shuffle(sentences.filter(function (s) { return blankCandidate(s); }), rand);
if (usable.length < 3) return null;
var allAnswers = usable.map(blankCandidate);
var mcq = [], tf = [], fill = [], essay = [], key = [];
var nMcq = Math.max(3, Math.min(5, usable.length - 4));
var i = 0;
for (; i < usable.length && mcq.length < nMcq; i++) {
var s = usable[i], ans = blankCandidate(s);
var distract = shuffle(allAnswers.filter(function (a) { return norm(a) !== norm(ans); }), rand).slice(0, 3);
if (distract.length < 3) continue;
var opts = shuffle([ans].concat(distract), rand);
var letters = ['أ', 'ب', 'ج', 'د'];
mcq.push({ q: s.replace(ans, '____'), opts: opts, answer: letters[opts.indexOf(ans)] });
}
for (; i < usable.length && tf.length < 3; i++) {
var s2 = usable[i], a2 = blankCandidate(s2);
var isNum = /^\d/.test(a2);
if (isNum && tf.length % 2 === 0) {
var wrong = String(Math.round(parseFloat(a2.replace(/,/g, '')) * 1.5) || 7);
tf.push({ q: s2.replace(a2, wrong), answer: 'خطأ — الصح: ' + a2 });
} else tf.push({ q: s2, answer: 'صح' });
}
for (; i < usable.length && fill.length < 3; i++) {
var s3 = usable[i], a3 = blankCandidate(s3);
fill.push({ q: s3.replace(a3, '____'), answer: a3 });
}
var kw = keywordsOf(sentences.join(' '), 4);
kw.slice(0, 2).forEach(function (w) { essay.push('اشرح باختصار دور «' + w + '» في الموضوع، مع مثال واحد.'); });
return { mcq: mcq, tf: tf, fill: fill, essay: essay, sources: sources };
}
function examPaper(raw, t, ctx) {
if (!has(t, ['أسئلة امتحان', 'اسئلة امتحان', 'نموذج امتحان', 'امتحان تجريبي', 'امتحان شامل', 'ورقة امتحان'])) return null;
if (has(t, ['تفاعلي'])) return null; 
var pasted = pastedAfterColon(raw);
var topic = topicAfter(raw, t, ['امتحان عن', 'امتحان في', 'عن', 'في']) || 'الموضوع';
var exam = buildExam(topic, pasted, ctx, 12);
if (!exam) return 'مش عندي مادة موثقة كفاية عن «' + topic + '» عشان أعمل نموذج امتحان من غير اختراع. ابعت نص الدرس بعد «أسئلة امتحان من النص ده:» وأعمل لك نموذج كامل بمفتاح إجابات.';
var letters = ['أ', 'ب', 'ج', 'د'];
var out = ['📝 نموذج امتحان عن «' + topic + '» — حلّه الأول بوقت محدد، ومفتاح الإجابات تحت خالص:'];
if (exam.mcq.length) {
out.push('\nأولًا: اختر الإجابة الصحيحة:');
exam.mcq.forEach(function (q, i) {
out.push((i + 1) + ') ' + q.q);
out.push('   ' + q.opts.map(function (o, j) { return letters[j] + ') ' + o; }).join('   '));
});
}
if (exam.tf.length) {
out.push('\nثانيًا: صح أم خطأ (وصحّح الخطأ):');
exam.tf.forEach(function (q, i) { out.push((i + 1) + ') ' + q.q); });
}
if (exam.fill.length) {
out.push('\nثالثًا: أكمل الفراغ:');
exam.fill.forEach(function (q, i) { out.push((i + 1) + ') ' + q.q); });
}
if (exam.essay.length) {
out.push('\nرابعًا: أسئلة مقالية قصيرة:');
exam.essay.forEach(function (q, i) { out.push((i + 1) + ') ' + q); });
}
out.push('\n——— مفتاح الإجابات (متفتحوش قبل ما تحل) ———');
if (exam.mcq.length) out.push('اختيار من متعدد: ' + exam.mcq.map(function (q, i) { return (i + 1) + '-' + q.answer; }).join('، '));
if (exam.tf.length) out.push('صح/خطأ: ' + exam.tf.map(function (q, i) { return (i + 1) + ') ' + q.answer; }).join(' | '));
if (exam.fill.length) out.push('أكمل: ' + exam.fill.map(function (q, i) { return (i + 1) + ') ' + q.answer; }).join(' | '));
if (exam.essay.length) out.push('المقالي: راجع إجابتك مع ملخص الدرس («لخص الدرس عن ' + topic + '») وقارن النقاط الأساسية.');
if (exam.sources.length) out.push('(المصادر: ' + exam.sources.slice(0, 3).join('، ') + ')');
return out.join('\n');
}
function startInteractiveExam(raw, t, ctx, session) {
if (!has(t, ['امتحان تفاعلي', 'اختبرني سؤال سؤال', 'اسألني سؤال سؤال'])) return null;
var pasted = pastedAfterColon(raw);
var topic = topicAfter(raw, t, ['امتحان تفاعلي عن', 'امتحان تفاعلي في', 'عن', 'في']) || 'الموضوع';
var exam = buildExam(topic, pasted, ctx, 10);
if (!exam || exam.mcq.length < 3) return 'مش عندي أسئلة موثقة كفاية عن «' + topic + '» لامتحان تفاعلي. ابعت نص الدرس بعد «امتحان تفاعلي من النص ده:» أو جرّب موضوع من معرفتي زي الجاذبية أو النيل أو الفضاء.';
var qs = exam.mcq.map(function (q) { return { q: q.q, opts: q.opts, answer: q.answer }; });
if (session) session.exam = { topic: topic, qs: qs, idx: 0, score: 0 };
var letters = ['أ', 'ب', 'ج', 'د'];
return '📝 امتحان تفاعلي عن «' + topic + '» — ' + qs.length + ' أسئلة اختيار من متعدد، جاوب بحرف الاختيار (أ/ب/ج/د) أو بالإجابة نفسها، وقول «وقف الامتحان» للإنهاء.\n\nالسؤال 1 من ' + qs.length + ': ' + qs[0].q + '\n' + qs[0].opts.map(function (o, j) { return letters[j] + ') ' + o; }).join('   ');
}
function answerExam(raw, t, session) {
var E = session && session.exam;
if (!E) return null;
if (has(t, ['وقف الامتحان', 'انهي الامتحان', 'الغي الامتحان'])) {
var done = E.idx, sc = E.score;
session.exam = null;
return 'وقّفنا الامتحان. جاوبت ' + done + ' سؤال وجبت ' + sc + ' صح. عايز تكمل بعدين؟ قول «امتحان تفاعلي عن ' + E.topic + '».';
}
if (raw.length > 60 || has(t, ['اعمل فيديو', 'ارسم', 'احسب', 'ابحث عن', 'اكتب مقال', 'اكتب قصة', 'طقس', 'سعر الدولار'])) {
session.exam = null;
return null;
}
var q = E.qs[E.idx];
var letters = ['أ', 'ب', 'ج', 'د'];
var given = null;
var clean = t.replace(/[^a-z0-9\u0621-\u064a ]/g, '').trim();
var letterMap = { 'ا': 'أ', 'ب': 'ب', 'ج': 'ج', 'د': 'د' };
if (letterMap[clean]) given = letterMap[clean];
else if (['a', 'b', 'c', 'd'].indexOf(clean) !== -1) given = letters['abcd'.indexOf(clean)];
else {
var matchIdx = q.opts.findIndex(function (o) { return norm(o) === clean || (clean.length >= 3 && norm(o).indexOf(clean) !== -1); });
if (matchIdx >= 0) given = letters[matchIdx];
}
if (!given) return 'جاوب بحرف الاختيار (أ/ب/ج/د) أو اكتب الإجابة نفسها، أو قول «وقف الامتحان».\nالسؤال ' + (E.idx + 1) + ': ' + q.q;
var correct = given === q.answer;
if (correct) E.score++;
E.idx++;
var head = correct ? '✅ صح! أحسنت.' : '❌ غلط. الإجابة الصحيحة: ' + q.answer + ') ' + q.opts[letters.indexOf(q.answer)];
if (E.idx >= E.qs.length) {
var total = E.qs.length, score = E.score, topic = E.topic;
session.exam = null;
var pct = Math.round(score / total * 100);
return head + '\n\n🏁 خلص الامتحان عن «' + topic + '»: جبت ' + score + ' من ' + total + ' (' + pct + '%). ' +
(pct >= 85 ? 'ممتاز، إنت جاهز تقريبًا!' : pct >= 60 ? 'كويس، راجع اللي غلطت فيه وهتبقى جاهز.' : 'لسه محتاج مراجعة — اعمل «جدول مراجعة» و«لخص الدرس عن ' + topic + '» وبعدين عيد الامتحان.');
}
var nq = E.qs[E.idx];
return head + ' (نتيجتك لحد دلوقتي: ' + E.score + '/' + E.idx + ')\n\nالسؤال ' + (E.idx + 1) + ' من ' + E.qs.length + ': ' + nq.q + '\n' + nq.opts.map(function (o, j) { return letters[j] + ') ' + o; }).join('   ');
}
function studyTips(raw, t) {
if (!has(t, ['ازاي اذاكر', 'إزاي أذاكر', 'طريقة مذاكرة', 'طرق مذاكرة', 'مش بعرف اركز في المذاكرة', 'مش عارف اركز', 'انسى اللي ذاكرته', 'بنسى اللي ذاكرته', 'نصائح مذاكرة', 'نصايح مذاكرة', 'اذاكر ازاي'])) return null;
return '🧠 طرق مذاكرة مثبتة علميًا، جرّبها بالترتيب ده:\n' +
'1) الاسترجاع النشط: اقفل الكتاب وحاول تفتكر وتكتب اللي فهمته، وبعدين قارن. ده أقوى من إعادة القراءة بكتير.\n' +
'2) التكرار المتباعد: راجع بعد يوم، ثم 3 أيام، ثم أسبوع. قولّي «جدول مراجعة» وأعمله لك.\n' +
'3) بومودورو: 25 دقيقة تركيز كامل والموبايل بعيد، و5 دقائق راحة. بعد 4 جولات راحة طويلة.\n' +
'4) طريقة فاينمان: اشرح الدرس بصوتك كأنك بتعلّم طفل؛ الحتة اللي تتلخبط فيها هي اللي محتاجة مراجعة.\n' +
'5) حل أسئلة وامتحانات سابقة بوقت حقيقي، وعلّم على أخطائك وراجعها تاني يوم.\n' +
'6) نام كويس وكل خفيف واتحرك: النوم بيّثبت الذاكرة، والسهر بيضعفها.\n' +
'ابدأ بجلسة واحدة النهارده، وقولّي المادة وأعملك جدول مراجعة وتلخيص درس وأسئلة امتحان.';
}
var DISCLAIMER = '\n⚠️ دي معلومات قانونية عامة للفهم بس، مش استشارة قانونية، والقوانين بتختلف من بلد لبلد وبتتغير. قبل أي خطوة رسمية راجع محامي أو جهة مختصة في بلدك.';
var LEGAL = [
[['عقد ايجار', 'عقد الإيجار', 'مشكله مع المالك', 'مشكلة مع المالك', 'المؤجر'], '🏠 عقد الإيجار — نقاط عامة تحميك:\n• اقرأ العقد كله قبل التوقيع، واتأكد من: مدة العقد، قيمة الإيجار وموعد السداد، مبلغ التأمين وشروط استرداده، مين مسؤول عن الصيانة، وشروط الإخلاء أو الإنهاء المبكر.\n• خد نسخة موقعة من العقد وإيصال بأي مبلغ تدفعه، وصوّر حالة الشقة والعدادات يوم الاستلام.\n• أي اتفاق إضافي (تعديل، تأجيل سداد) اكتبه ووقّعه بدل الكلام الشفهي.\n• لو حصل نزاع: حاول الحل الودي مكتوبًا الأول، وبعدين الجهات المختصة في بلدك (محكمة/لجنة فض منازعات) ومعاك العقد والإيصالات.'],
[['عقد عمل', 'عقد الشغل', 'حقوق العامل', 'حقوق الموظف', 'فصل تعسفي', 'اترفدت', 'طردوني من الشغل'], '💼 عقد العمل وحقوق العامل — معلومات عامة:\n• اطلب نسخة من عقدك واقرأ: المسمى الوظيفي، الراتب وبدلاته، ساعات العمل والإجازات، مدة العقد وفترة الاختبار، وشروط الإنهاء ومهلة الإخطار.\n• احتفظ بقسائم الراتب وأي إيميلات أو قرارات رسمية تخص شغلك.\n• لو اتفصلت: اطلب سبب الفصل مكتوبًا، واسأل عن مستحقاتك (راتب متأخر، رصيد إجازات، مكافأة نهاية خدمة إن وجدت في قانون بلدك).\n• جهات الشكوى غالبًا: مكتب/وزارة العمل في بلدك، وبعدها المحكمة العمالية. المواعيد القانونية للشكوى قصيرة أحيانًا فمتتأخرش.'],
[['حقوق المستهلك', 'ارجاع منتج', 'إرجاع منتج', 'استبدال منتج', 'منتج معيب', 'اشتريت حاجه بايظه', 'اشتريت حاجة بايظة'], '🛍️ حقوق المستهلك — خطوات عامة:\n• احتفظ بالفاتورة وإثبات الشراء وصور العيب، ومتستخدمش المنتج المعيب.\n• تواصل مع البائع كتابةً (إيميل/رسائل) واطلب الإصلاح أو الاستبدال أو الاسترداد حسب سياسة المتجر وقانون حماية المستهلك في بلدك، وغالبًا فيه مهلة محددة للإرجاع فاتحرك بسرعة.\n• لو رفض: قدّم شكوى لجهاز/هيئة حماية المستهلك في بلدك مع الفاتورة والمراسلات.\n• في الشراء أونلاين: صوّر صفحة المنتج والوصف والسعر وقت الشراء كدليل.'],
[['شيك بدون رصيد', 'شيك مرتجع', 'ايصال امانه', 'إيصال أمانة'], '🧾 الشيك وإيصال الأمانة — بحذر شديد:\n• متوقّعش شيك أو إيصال أمانة على بياض أبدًا، واكتب المبلغ رقمًا وحروفًا واسم المستفيد بنفسك.\n• لو معاك شيك مرتجع: خد إفادة الرفض من البنك، واحتفظ بأصل الشيك، واتحرك بسرعة لأن فيه مواعيد قانونية للتقادم تختلف بالبلد.\n• لو مطلوب منك توقيع ضمان لشغل أو قرض، اقرأ كل كلمة واسأل محامي قبل التوقيع — التوقيع التزام كامل حتى لو «مجرد إجراء».'],
[['مخالفه مرور', 'مخالفة مرور', 'مخالفات المرور', 'رادار'], '🚗 مخالفات المرور — معلومات عامة:\n• اتأكد من بيانات المخالفة (المكان والوقت ورقم السيارة) من القناة الرسمية في بلدك، واحتفظ بإيصال السداد.\n• لو المخالفة مش بتاعتك أو فيها خطأ، غالبًا فيه إجراء تظلم/اعتراض بمهلة محددة — قدّمه بالأدلة (صور، إثبات مكانك وقتها).\n• التأخير في السداد ممكن يزوّد غرامات أو يوقف تجديد الرخصة، فتابع أول بأول.'],
[['حضانه الاطفال', 'حضانة الأطفال', 'حضانه', 'حضانة', 'نفقه', 'نفقة', 'خلع', 'طلاق'], '👨‍👩‍👧 الأحوال الشخصية (طلاق/خلع/حضانة/نفقة) — معلومات عامة فقط:\n• دي قضايا حساسة وقوانينها بتختلف جدًا بين الدول وحتى داخل الدولة أحيانًا، وبتتأثر بتفاصيل حالتك (أطفال، مدة الزواج، الدخل).\n• عمومًا: الحضانة بتتقرر لمصلحة الطفل أولًا، والنفقة بتتحسب حسب دخل الأب واحتياجات الأولاد، والخلع والطلاق لكل واحد إجراءات وآثار مالية مختلفة.\n• اجمع أوراقك (عقد الزواج، شهادات ميلاد الأطفال، إثبات دخل) وحاول الحل الودي أو الوساطة الأسرية الأول إن أمكن بأمان.\n• متوقّعش أي تنازل أو اتفاق قبل ما محامي أحوال شخصية في بلدك يراجعه — الغلطة هنا صعب تتصلح.'],
[['تقسيم الميراث', 'اعلام وراثه', 'إعلام وراثة', 'الورث', 'ميراث'], '📜 الميراث — خطوات عامة:\n• أول خطوة غالبًا استخراج إعلام/حصر وراثة رسمي بيحدد الورثة الشرعيين، وده بيتم عن طريق المحكمة المختصة في بلدك.\n• اجمع شهادات الوفاة وميلاد الورثة ومستندات التركة (عقارات، حسابات، سيارات) ومتتصرفش في أي جزء قبل القسمة الرسمية.\n• أنصبة الميراث في الشريعة الإسلامية محددة، لكن تطبيقها وإجراءاتها القانونية تحتاج جهة رسمية/محامي، خصوصًا مع وجود قُصّر أو نزاع.\n• القسمة بالتراضي مكتوبة وموثقة أفضل من النزاع الطويل متى أمكن.'],
[['تاسيس شركه', 'تأسيس شركة', 'افتح شركه', 'سجل تجاري'], '🏢 تأسيس شركة — صورة عامة:\n• حدد الشكل القانوني المناسب لحجمك (منشأة فردية أبسط، شركة ذات مسؤولية محدودة تحمي ذمتك الشخصية غالبًا) — الاختيار له آثار ضريبية وقانونية.\n• الخطوات المعتادة: حجز اسم تجاري، عقد تأسيس، سجل تجاري، بطاقة ضريبية، وتراخيص نشاط حسب مجالك.\n• لو معاك شركاء: اكتبوا اتفاق شراكة واضح (الحصص، الإدارة، الخروج، توزيع الأرباح) قبل ما تبدأوا.\n• استشير محاسب ومحامي تأسيس في بلدك لأن الرسوم والإجراءات بتختلف.'],
[['تسجيل علامه تجاريه', 'تسجيل علامة تجارية', 'احمي العلامه', 'احمي العلامة', 'براءه اختراع', 'براءة اختراع'], '™️ العلامة التجارية — معلومات عامة:\n• قبل الاستخدام، ابحث في سجل العلامات في بلدك إن الاسم/الشعار مش مسجل لحد تاني في نفس النشاط.\n• التسجيل بيتم عند مكتب العلامات/الملكية الفكرية المختص، وبيحتاج وصف العلامة وفئات النشاط ورسوم، وبياخد وقت للفحص والنشر والاعتراضات.\n• احتفظ بأدلة أول استخدام (فواتير، إعلانات، حسابات سوشيال بتاريخها).\n• براءة الاختراع مختلفة: بتحمي اختراع تقني جديد بشروط صارمة وسرية قبل الإفصاح — دي محتاجة متخصص ملكية فكرية من الأول.'],
[['نصب الكتروني', 'نصب إلكتروني', 'احتيال الكتروني', 'احتيال إلكتروني', 'اتنصب عليا', 'سرقوا حسابي', 'اخترقوا حسابي'], '🚨 النصب والاحتيال الإلكتروني — اتصرف بسرعة:\n• لو حولت فلوس: كلم البنك/شركة المحفظة فورًا واطلب تجميد/استرجاع العملية، السرعة بتفرق.\n• غيّر كلمات المرور وفعّل التحقق بخطوتين، وراجع الأجهزة المسجلة في حساباتك.\n• احتفظ بالأدلة: صور محادثات، أرقام، روابط، إيصالات تحويل — ومتحذفش حاجة.\n• بلّغ مباحث الإنترنت/الجرائم المعلوماتية في بلدك واعمل محضر رسمي.\n• محدش من البنك هيطلب منك كلمة مرور أو كود تحقق — أي طلب كده نصب.'],
[['اعمل محضر', 'عمل محضر', 'بلاغ في القسم', 'محضر شرطه', 'محضر شرطة'], '📋 عمل محضر/بلاغ — إرشادات عامة:\n• روح لقسم الشرطة المختص بمكان الواقعة ومعاك بطاقتك وأي أدلة (صور، مستندات، أسماء شهود).\n• احكي الوقائع بترتيب زمني واضح ومن غير مبالغة، واقرأ المحضر كويس قبل التوقيع واطلب تصحيح أي خطأ.\n• خد رقم المحضر وتاريخه، واسأل عن الجهة اللي هيتحول لها وازاي تتابع.\n• في الوقائع الخطيرة أو المعقدة، وجود محامي معاك بيفرق.'],
[['توكيل', 'عمل توكيل', 'الغاء توكيل', 'إلغاء توكيل'], '✍️ التوكيل — بحذر:\n• حدد نوع التوكيل وحدوده بدقة (خاص بتصرف معين أأمن من العام الشامل)، واقرأ كل بند قبل التوقيع في الشهر العقاري/الجهة المختصة.\n• التوكيل بيدي الوكيل صلاحيات حقيقية باسمك، فمتعملوش إلا لشخص تثق فيه تمامًا ولسبب واضح.\n• لو عايز تلغيه: الإلغاء بيتم رسميًا في نفس الجهة غالبًا، ولازم تبلغ الوكيل والجهات اللي ممكن يتعامل معاها بالإلغاء كتابةً.'],
];
function legal(raw, t) {
if (raw.length > 300) return null; 
for (var i = 0; i < LEGAL.length; i++) {
if (has(t, LEGAL[i][0])) return LEGAL[i][1] + DISCLAIMER;
}
if (has(t, ['استشاره قانونيه', 'استشارة قانونية', 'مساعده قانونيه', 'مساعدة قانونية', 'محامي'])) {
return '⚖️ أقدر أديك معلومات قانونية عامة تساعدك تفهم الصورة قبل ما تروح لمحامي، في موضوعات زي: عقد الإيجار، عقد العمل والفصل، حقوق المستهلك وإرجاع منتج، الشيك وإيصال الأمانة، مخالفات المرور، الحضانة والنفقة، الميراث، تأسيس شركة، تسجيل علامة تجارية، النصب الإلكتروني، عمل محضر، والتوكيل.\nاسألني عن موضوع منها، ولو حالتك فيها نزاع فعلي أو مبالغ كبيرة أو مواعيد قضائية، المحامي في بلدك هو الخطوة الصح.' + DISCLAIMER;
}
return null;
}
function detect(rawIn, ctx, session) {
var raw = String(rawIn || '').trim();
if (!raw) return null;
var t = norm(raw);
return answerExam(raw, t, session) ||
startInteractiveExam(raw, t, ctx, session) ||
revisionSchedule(raw, t) ||
lessonSummary(raw, t, ctx) ||
examPaper(raw, t, ctx) ||
studyTips(raw, t) ||
legal(raw, t) || null;
}
function isDeepStudyRequest(rawIn, session) {
var raw = String(rawIn || '');
if (session && session.exam) return true;
var t = norm(raw);
return has(t, ['جدول مراجعة', 'جدول مراجعات', 'ليلة الامتحان', 'خطة مراجعة', 'لخص الدرس', 'تلخيص درس', 'ملخص درس',
'أسئلة امتحان', 'اسئلة امتحان', 'نموذج امتحان', 'امتحان تجريبي', 'امتحان تفاعلي', 'ازاي اذاكر', 'طريقة مذاكرة',
'عقد ايجار', 'عقد عمل', 'حقوق المستهلك', 'حقوق العامل', 'فصل تعسفي', 'شيك بدون رصيد', 'ايصال امانه',
'مخالفة مرور', 'حضانة', 'نفقة', 'خلع', 'تقسيم الميراث', 'تأسيس شركة', 'تسجيل علامة', 'نصب إلكتروني',
'احتيال إلكتروني', 'عمل محضر', 'توكيل', 'استشارة قانونية']);
}
return { detect: detect, isDeepStudyRequest: isDeepStudyRequest, buildExam: buildExam, revisionSchedule: revisionSchedule, legal: legal };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSocialHome = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function numAfter(t, words) {
for (var i = 0; i < words.length; i++) {
var m = t.match(new RegExp(norm(words[i]) + '\\s*(\\d+)')) || t.match(new RegExp('(\\d+)\\s*' + norm(words[i])));
if (m) return parseInt(m[1], 10);
}
var any = t.match(/(\d{2,6})/);
return any ? parseInt(any[1], 10) : 0;
}
function conflict(raw, t) {
var who = has(t, ['مراتي', 'زوجتي', 'جوزي', 'زوجي', 'شريك']) ? 'شريك حياتك'
: has(t, ['صاحبي', 'صديقي', 'صاحبتي', 'صديقتي', 'اصحابي']) ? 'صاحبك'
: has(t, ['اهلي', 'امي', 'ابويا', 'اخويا', 'اختي', 'عيلتي', 'عائلتي']) ? 'أهلك'
: has(t, ['مديري', 'زمايلي', 'زميلي', 'الشغل', 'العمل']) ? 'زمايلك في الشغل' : 'الطرف التاني';
return '🤝 حل خلاف مع ' + who + ' من غير ما تخسروا بعض:\n\n' +
'1) اهدى الأول: لو صوتك هيعلى أو هتقول كلام تندم عليه، خد استراحة قصيرة وارجعوا للكلام في وقت متفق عليه — مش هروب، تهدئة.\n' +
'2) اتكلم عن نفسك مش اتهام: «أنا بحس بـ... لما بيحصل...» بدل «إنت دايمًا بتعمل...». الاتهام بيخلي اللي قدامك يدافع، والمشاعر بتخليه يسمع.\n' +
'3) اسمع للآخر من غير مقاطعة، وبعدين لخّص اللي فهمته: «يعني إنت قصدك...؟» — نص الخلافات سوء فهم.\n' +
'4) ركّزوا على المشكلة مش على بعض: إيه الحل اللي يرضي الطرفين جزئيًا على الأقل؟\n' +
'5) اتفقوا على خطوة واحدة محددة وتجربوها أسبوع، وبعدين تراجعوها.\n\n' +
'جملة تفتح بيها الكلام: «أنا يهمني علاقتنا، وعايز نتكلم في اللي مضايقني بهدوء عشان نوصل لحل يناسبنا إحنا الاتنين، يناسبك نتكلم دلوقتي ولا بعد شوية؟»\n\n' +
'لو الخلاف فيه إهانة أو تهديد أو عنف متكرر، ده مش خلاف عادي — اطلب دعم شخص موثوق أو جهة مختصة في بلدك، وسلامتك أولًا.';
}
function apology(raw, t) {
var who = has(t, ['صاحبي', 'صديقي']) ? 'يا صاحبي' : has(t, ['امي']) ? 'يا أمي' : has(t, ['مراتي', 'زوجتي']) ? 'يا حبيبتي' : has(t, ['مديري']) ? 'حضرتك' : '';
return '🙏 اعتذار صادق بيتصلّح بيه الموقف، وصيغته 4 خطوات:\n\n' +
'1) اعترف بالغلط تحديدًا من غير «بس»: «أنا غلطت لما عملت كذا».\n' +
'2) اعترف بالأثر: «وعارف إن ده ضايقك/وجعك».\n' +
'3) من غير مبررات طويلة: سبب قصير لو لازم، مش دفاع.\n' +
'4) صلّح وامنع التكرار: «هعمل كذا عشان ما يتكررش، وأقدر أعوّضك إزاي؟»\n\n' +
'رسالة جاهزة تعدّلها: «' + (who ? who + '، ' : '') + 'أنا آسف بجد على اللي حصل. غلطت لما [اللي عملته]، وعارف إن ده ضايقك وحقك عليا. مفيش مبرر يخلي ده مقبول، وأنا هـ[خطوة الإصلاح] عشان ما يتكررش. يهمني إننا نتصافى، تحب نتكلم إمتى؟»\n\n' +
'ابعتها مرة واحدة وسيب للطرف التاني وقته يرد، والاعتذار الحقيقي بيبان في تغيير التصرف بعد كده.';
}
function boundaries() {
return '🧱 حدود صحية من غير ما تخسر الناس:\n\n' +
'1) قول «لأ» بوضوح ولطف ومن غير شرح طويل: «مش هقدر المرة دي، شكرًا إنك فكرت فيا». الشرح الطويل بيفتح باب للمساومة.\n' +
'2) حدّد وقتك: «أقدر أساعدك يوم كذا من كذا لكذا» بدل ما تبقى متاح دايمًا.\n' +
'3) لو حد بيضغط أو يزعل كل مرة تقول لأ، دي علامة إن العلاقة محتاجة إعادة نظر، مش إنك غلطان.\n' +
'4) حدودك مع الموبايل: مش لازم ترد فورًا على كل رسالة؛ الرد في وقت مناسب حقك.\n' +
'5) طبّق الحد بهدوء وثبات: الحد اللي بيتلغي مع أول إلحاح مش حد.\n\n' +
'جملة جاهزة: «أنا مقدّر طلبك، بس الفترة دي مضغوط ومش هقدر ألتزم بحاجة جديدة. لو يناسبك [بديل واقعي] أنا موجود.»';
}
function difficultTalk() {
return '💬 محادثة صعبة من غير ما تقلب خناقة — حضّرها كده:\n\n' +
'قبلها: حدّد هدفك في جملة واحدة، واختار وقت هادي ومكان خاص، وحضّر مثالًا واحدًا محددًا مش قائمة اتهامات.\n' +
'ابدأ بتقدير: «أنا مقدّر [حاجة حقيقية]، وعشان كده عايز أتكلم معاك في حاجة مضايقاني».\n' +
'اعرض بالمشاعر والحاجة: «لما بيحصل [الموقف] بحس بـ[الشعور]، وأنا محتاج [طلب محدد قابل للتنفيذ]».\n' +
'اسمع الرد كاملًا واسأل: «إنت شايف الموضوع إزاي؟» — ممكن تسمع معلومة تغيّر الصورة.\n' +
'اختم باتفاق صغير واضح: مين هيعمل إيه وإمتى، وشكر على الكلام.\n\n' +
'تجنب: كلمات «دايمًا» و«أبدًا»، وفتح ملفات قديمة، والكلام وإنت جعان أو مرهق أو مستعجل.';
}
function makeFriends() {
return '👥 تكوين صداقات جديدة وانت كبير:\n\n' +
'1) الصداقة بتيجي من التكرار: نفس النشاط كل أسبوع (رياضة، كورس، تطوع، هواية) بيخليك تقابل نفس الناس لحد ما تبقوا أصحاب.\n' +
'2) اختار نشاط بتحبه فعلًا، عشان الكلام المشترك يبقى طبيعي.\n' +
'3) ابدأ صغير: تعليق على النشاط، سؤال بسيط، وبعد كام مرة اقترح قهوة بعد النشاط.\n' +
'4) كن المبادر أحيانًا: أغلب الناس مستنية حد يبدأ.\n' +
'5) الصداقة العميقة بتاخد وقت وتجارب مشتركة؛ ما تستعجلش الحكم من أول مقابلة.\n\n' +
'قولّي هواياتك أو مدينتك وأقترح عليك أنشطة مناسبة تبدأ بيها.';
}
function loneliness() {
return '💙 إحساس الوحدة صعب، وأنا جنبك، وكونك بتتكلم عنه خطوة كويسة.\n\n' +
'حاجات صغيرة بتفرق: كلّم شخص واحد النهارده ولو رسالة قصيرة، اخرج امشِ في مكان فيه ناس، وشارك في نشاط أسبوعي ثابت تقابل فيه نفس الوجوه.\n' +
'قلّل مقارنة نفسك بصور السوشيال ميديا، واهتم بنومك وأكلك وحركتك — الجسم المرهق بيكبّر الإحساس.\n\n' +
'لو الوحدة مصاحبة لحزن مستمر أو فقدان اهتمام بكل حاجة من أسابيع، الكلام مع طبيب أو مختص نفسي خطوة قوية ومحترمة، مش ضعف. ولو جت لك أفكار تأذي بيها نفسك، اطلب مساعدة فورية من شخص قريب أو جهة طوارئ في بلدك.\n\n' +
'أنا موجود هنا نتكلم وقت ما تحب. تحب نحط خطة صغيرة للأسبوع ده مع بعض؟';
}
function giftIdeas(raw, t) {
var budget = numAfter(t, ['ميزانيه', 'ميزانية', 'بحدود', 'لحد', 'معايا']);
var who = has(t, ['امي', 'ماما']) ? 'الأم' : has(t, ['ابويا', 'بابا']) ? 'الأب' : has(t, ['مراتي', 'زوجتي', 'خطيبتي']) ? 'شريكة حياتك'
: has(t, ['جوزي', 'زوجي', 'خطيبي']) ? 'شريك حياتك' : has(t, ['صاحبي', 'صديقي', 'صاحبتي']) ? 'صاحبك'
: has(t, ['طفل', 'ابني', 'بنتي', 'ولد', 'بنت']) ? 'طفل' : has(t, ['مديري', 'زميل']) ? 'زميل شغل' : 'الشخص ده';
var occ = has(t, ['عيد ميلاد', 'ميلاده', 'ميلادها']) ? 'عيد ميلاد' : has(t, ['جواز', 'زواج', 'فرح']) ? 'جواز'
: has(t, ['نجاح', 'تخرج']) ? 'نجاح/تخرج' : has(t, ['مولود', 'سبوع']) ? 'مولود جديد' : 'مناسبة';
var low = budget && budget <= 300, high = budget >= 1500;
var ideas = low ? ['كتاب في اهتمامه مع كارت بخط إيدك', 'نبتة صغيرة أو ورد', 'حلوى أو قهوة مميزة بيحبها', 'صورة مطبوعة في برواز بسيط', 'تجربة بسيطة: عزومة قهوة أو مشوار']
: high ? ['تجربة: عشاء أو رحلة يوم أو تذكرة فعالية بيحبها', 'جهاز عملي يحتاجه فعلًا (سماعة، ساعة ذكية بسيطة)', 'عطر أصلي من نوع بيحبه', 'اشتراك في خدمة بيستخدمها', 'قطعة جودة تعيش: شنطة جلد أو محفظة']
: ['كتاب أو رواية من ذوقه', 'عطر أو منتج عناية', 'أداة لهوايته (رسم، طبخ، رياضة، قهوة)', 'برواز بصورة ذكرى بينكم', 'عزومة أكل في مكان بيحبه'];
return '🎁 أفكار هدية ' + (who.indexOf('ال') === 0 ? 'ل' + who : 'لـ' + who) + ' في ' + occ + (budget ? ' بميزانية حوالي ' + budget + ' جنيه' : '') + ':\n\n' +
ideas.map(function (x, i) { return (i + 1) + ') ' + x; }).join('\n') +
'\n\nأحلى هدية هي اللي بتقول «أنا واخد بالي منك»: اختار حاجة مرتبطة بهواية أو ذكرى أو احتياج حقيقي، واكتب كارت صغير بخط إيدك — الكارت بيفرق أكتر من السعر.\n' +
'قولّي اهتماماته وسنه وأضيّق لك الاختيارات.';
}
function relationshipAdvice(raw, t) {
if (has(t, ['علامات خطر', 'علاقه سامه', 'علاقة سامة', 'بيتحكم فيا', 'بيغير عليا اوي', 'بيهيني'])) {
return '🚩 علامات خطر في أي علاقة تستاهل وقفة:\n\n' +
'• تحكم: يقرر تلبس إيه وتقابل مين ويراجع موبايلك.\n' +
'• إهانة أو تقليل مستمر، وبعدها اعتذار ووعود من غير تغيير.\n' +
'• عزلك عن أهلك وأصحابك بالتدريج.\n' +
'• غيرة تتحول لمراقبة واتهامات.\n' +
'• خوف من رد فعله لو قلت رأيك أو قلت «لأ».\n\n' +
'العلاقة الصحية فيها احترام ومساحة وثقة وخلاف بيتحل بالكلام. لو العلامات دي موجودة، اتكلم مع شخص موثوق بره العلاقة، ولو فيه عنف أو تهديد فسلامتك أولًا واطلب دعم جهة مختصة في بلدك.';
}
return '❤️ علاقة صحية بتتبني على 4 حاجات:\n\n' +
'1) كلام واضح: قول احتياجاتك بدل ما تستنى الطرف التاني يخمّن.\n' +
'2) وقت مشترك حقيقي من غير موبايلات، ولو نص ساعة يوميًا.\n' +
'3) تقدير صغير متكرر: شكر وملاحظة الحاجات الحلوة بتفرق أكتر من مفاجأة كبيرة نادرة.\n' +
'4) خلاف باحترام: المشكلة ضدكم إنتوا الاتنين، مش إنتوا ضد بعض.\n\n' +
'قولّي الموقف اللي شاغلك بالظبط وأساعدك تصيغ الكلام أو الخطوة الجاية.';
}
function compliment(raw, t) {
return '🌟 مجاملة حلوة بتكون محددة وصادقة:\n\n' +
'• عن الشغل: «عجبني إزاي نظمت العرض، الفكرة وصلت بسرعة».\n' +
'• عن الذوق: «اختيارك للألوان متناسق جدًا، واضح إن عندك عين حلوة».\n' +
'• عن الشخصية: «هدوءك في المواقف الصعبة بيطمن اللي حواليك».\n' +
'• شكر: «مساعدتك امبارح فرقت معايا فعلًا، شكرًا إنك وقفت جنبي».\n\n' +
'القاعدة: اذكر فعلًا محددًا وأثره، وابعد عن المبالغة والمقارنة بغيره.';
}
function cleaningSchedule(raw, t) {
var rooms = numAfter(t, ['غرف', 'اوض', 'أوض']) || 3;
return '🧹 جدول تنظيف عملي لشقة ' + rooms + ' غرف (حوالي 30-45 دقيقة يوميًا):\n\n' +
'• كل يوم (10 دقايق): ترتيب الأسطح، غسيل الأطباق أو تشغيل الغسالة، كنس المدخل والمطبخ سريعًا، وإخراج الزبالة.\n' +
'• السبت: الحمامات (حوض وتواليت ومراية) + تغيير فوط.\n' +
'• الأحد: المطبخ بعمق (بوتاجاز، أسطح، تلاجة من بره) + مسح الأرضيات.\n' +
'• الاثنين: غرف النوم (تغيير ملايات كل أسبوعين، تلميع أسطح، كنس تحت السرير).\n' +
'• الثلاثاء: الصالة (تراب الأثاث والشاشات، ترتيب الكنب والوسايد).\n' +
'• الأربعاء: غسيل ملابس ومكواة الأساسيات.\n' +
'• الخميس: شبابيك وبلكونة ومدخل الشقة.\n' +
'• الجمعة: راحة، بس 10 دقايق ترتيب سريع قبل الويك إند.\n\n' +
'قاعدة ذهبية: نضّف من فوق لتحت ومن جوه لبره، وكل حاجة ليها مكان ثابت ترجع له.';
}
function declutter(raw, t) {
var area = has(t, ['دولاب', 'هدوم', 'ملابس']) ? 'الدولاب' : has(t, ['مطبخ']) ? 'المطبخ'
: has(t, ['مكتب']) ? 'المكتب' : has(t, ['اوضه', 'غرفه', 'اوضة']) ? 'الأوضة' : 'المكان';
return '📦 ترتيب وتخفيف ' + area + ' في جلسة واحدة (طريقة 4 صناديق):\n\n' +
'1) هات 4 أكياس/صناديق: «بيفضل»، «بيتوزع/يتبرع بيه»، «بيتصلح»، «بيترمي».\n' +
'2) اشتغل على جزء صغير واحد (درج أو رف) لحد ما يخلص، ما تفضيش كل حاجة مرة واحدة.\n' +
'3) اسأل عن كل حاجة: استخدمتها في آخر 6 شهور؟ لو لأ ومش ذكرى مهمة، غالبًا مكانها مش عندك.\n' +
'4) اللي بيفضل: جمّع الشبه بعضه، والحاجات اليومية في متناول الإيد، والموسمية فوق أو ورا.\n' +
'5) صوّر النتيجة قبل وبعد — هتحفزك تكمل.\n\n' +
'ابدأ بـ15 دقيقة بس بمؤقت؛ التقدم الصغير المتكرر بيغلب حماس يوم واحد.';
}
function stain(raw, t) {
var kind = has(t, ['قهوه', 'شاي']) ? 'قهوة/شاي' : has(t, ['زيت', 'دهون', 'سمنه']) ? 'زيت/دهون'
: has(t, ['دم']) ? 'دم' : has(t, ['حبر']) ? 'حبر' : has(t, ['طماطم', 'صلصه', 'كاري']) ? 'طماطم/صلصة'
: has(t, ['عرق', 'اصفرار']) ? 'اصفرار عرق' : '';
var tips = {
'قهوة/شاي': 'اشطف فورًا بمية باردة من ضهر القماش، وبعدين انقع في مية دافية بمسحوق، واغسل عادي. البقعة القديمة: نقع في مية وخل أبيض مخفف قبل الغسيل.',
'زيت/دهون': 'رش نشا أو بودرة تلج على البقعة وسيبها تمتص الزيت 15 دقيقة، اكشطها، وحط نقطة سائل أطباق على البقعة وافرك بلطف، وبعدين اغسل بمية دافية على قد ما القماش يتحمل.',
'دم': 'مية باردة فقط (السخنة بتثبت البقعة)، انقع وافرك بلطف، وكرر لحد ما تخف، وبعدين اغسل عادي.',
'حبر': 'حط فوطة تحت البقعة ونقّط كحول طبي (إيثانول) وطبطب من بره لجوه من غير فرك عنيف، وبعدين اغسل.',
'طماطم/صلصة': 'اكشط الزيادة، اشطف بمية باردة من الضهر، وحط سائل أطباق أو مسحوق على البقعة وسيبه 10 دقايق، واغسل. الشمس بتساعد في تفتيح البقعة على الأبيض.',
'اصفرار عرق': 'انقع في مية دافية مع بيكربونات صوديوم (معلقتين كبار للتر) ساعة، وبعدين اغسل عادي.'
};
return '👕 إزالة بقعة ' + (kind || 'من الهدوم') + ':\n\n' + (tips[kind] || 'اتصرف بسرعة قبل ما البقعة تنشف: اكشط الزيادة، اشطف بمية باردة من ضهر القماش، جرّب أي منظف على حتة مخفية الأول، وما تحطش القطعة في مجفف سخن قبل ما البقعة تروح لأن الحرارة بتثبتها.') +
'\n\n⚠️ أمان: ما تخلطش الكلور مع الخل أو الأمونيا أو أي منظف تاني أبدًا — الخليط بيطلع غازات سامة. وجرّب دايمًا على جزء مخفي، واتبع تعليمات ملصق القطعة.';
}
function maintenance() {
return '🏠 صيانة بيت دورية بسيطة (قائمة كل 3 شهور):\n\n' +
'• سباكة: بص تحت الأحواض على أي تسريب، ونضّف مصافي البلاعات، وجرّب محابس المية.\n' +
'• كهرباء: جرّب زرار اختبار قاطع التسريب (لو موجود)، وبص على أي سلك مكشوف أو فيشة بتسخن — دي شغلانة كهربائي فورًا.\n' +
'• تكييف/مراوح: نضّف الفلاتر من التراب.\n' +
'• شبابيك وأبواب: زيّت المفصلات لو بتزيّق، وبص على جوانات الشبابيك قبل الشتا.\n' +
'• أمان: جرّب كاشف الدخان لو عندك، واتأكد إن طفاية الحريق في مكانها وصلاحيتها سارية.\n' +
'• تلاجة: نضّف جوان الباب واتأكد إنه بيقفل كويس.\n\n' +
'⚠️ أي شغل في الكهرباء أو الغاز أو السباكة الكبيرة لفني متخصص — ما تجربش بنفسك.';
}
function moving() {
return '🚚 قائمة نقل شقة من غير نسيان:\n\n' +
'قبل النقل بأسبوعين: فرز واتبرع باللي مش محتاجه، هات كراتين وشريط لاصق وأكياس فقاعات، واكتب على كل كرتونة الغرفة والمحتوى.\n' +
'قبلها بأسبوع: بلّغ شركات الكهرباء والمية والإنترنت، وجهّز شنطة أساسيات (هدوم يومين، أدوات حمام، شاحن، أدوية، أوراق مهمة) تفضل معاك مش في العربية.\n' +
'يوم النقل: صوّر عدادات الشقة القديمة والجديدة، افصل الأجهزة وفرّغ التلاجة قبلها بيوم، وخلي الحاجات القابلة للكسر في عربيتك لو تقدر.\n' +
'في الشقة الجديدة: نضّف قبل ما تفرش، ركّب السرير والمطبخ والحمام الأول، وبعدين رتّب الباقي على مهلك.\n' +
'بعد النقل: غيّر عنوانك في البنك والجهات المهمة، وعرّف نفسك على الجيران بكلمة لطيفة.';
}
function guests() {
return '🍽️ استقبال ضيوف من غير توتر — قائمة سريعة:\n\n' +
'قبلها بيوم: حدّد الأكل (طبق رئيسي واحد مضمون + سلطات وحلو جاهز)، واشتري النواقص، وجهّز المشروبات.\n' +
'قبلها بساعتين: نضّف الحمام والصالة والمدخل، رتّب أماكن القعدة، وشغّل ريحة حلوة أو هوّي المكان.\n' +
'الأكل: اختار أطباق تتحضر بدري وتتسخن، عشان تقعد مع ضيوفك بدل ما تقضي اليوم في المطبخ.\n' +
'أثناء الزيارة: مشروبات جاهزة في متناولهم، وموسيقى هادية في الخلفية لو مناسبة.\n' +
'سر الضيافة: الناس بتفتكر الجو والترحيب أكتر ما بتفتكر عدد الأصناف.';
}
function plants(raw, t) {
return '🪴 عناية أساسية بالنباتات المنزلية:\n\n' +
'• الري: أغلب النباتات بتموت من الري الزيادة مش العطش. حط صباعك في التربة 2 سم؛ لو ناشفة اسقِ، لو رطبة استنى.\n' +
'• الضوء: قرب الشباك بضوء غير مباشر يناسب معظم نباتات البيت؛ الورق الشاحب الممدود علامة قلة ضوء.\n' +
'• التصريف: الأصيص لازم يكون فيه فتحات تصريف، والمية الزيادة في الطبق تتفضى.\n' +
'• التنضيف: امسح الورق من التراب كل فترة عشان يتنفس ويستفيد من الضوء.\n' +
'• التسميد: مرة شهريًا في موسم النمو (ربيع وصيف) بسماد متوازن مخفف حسب التعليمات.\n\n' +
'قولّي نوع النبات والمشكلة (ورق أصفر؟ ذبول؟) وأدقق لك النصيحة.';
}
function grocery(raw, t) {
var people = numAfter(t, ['افراد', 'أفراد', 'اشخاص']) || 4;
return '🛒 قائمة مشتريات أسبوعية أساسية لأسرة ' + people + ' أفراد (عدّلها على ذوقكم):\n\n' +
'• خضار وفاكهة: طماطم، خيار، بصل، بطاطس، جزر، ليمون، خضرة، وفاكهة الموسم.\n' +
'• بروتين: فراخ، لحمة أو سمك مرة، بيض، جبنة، زبادي، وعدس وفول للتنويع الاقتصادي.\n' +
'• أساسيات: رز، مكرونة، عيش، دقيق، زيت، سكر، شاي/قهوة.\n' +
'• تلاجة: لبن، زبدة أو سمنة، وصلصة طماطم.\n' +
'• بيت: مناديل، صابون أطباق، مسحوق غسيل، أكياس زبالة.\n\n' +
'نصيحة توفير: اكتب القائمة قبل النزول والتزم بيها، وخطط 4-5 وجبات للأسبوع واشتري على أساسها، وما تنزلش وإنت جعان.';
}
function laundry() {
return '🧺 غسيل صح بيطوّل عمر الهدوم:\n\n' +
'• افرز: أبيض لوحده، ألوان فاتحة، ألوان غامقة، ومناشف وملايات لوحدها.\n' +
'• اقلب الهدوم الغامقة والمطبوعة على ضهرها قبل الغسيل عشان اللون ما يبهتش.\n' +
'• المية الباردة أو الفاترة تكفي أغلب الغسيل وتوفر كهرباء؛ السخنة للمناشف والملايات والاتساخ الشديد.\n' +
'• مسحوق على قد الحمل: الزيادة بتسيب رواسب وبتبهت الألوان.\n' +
'• ما تزحمش الغسالة؛ الهدوم محتاجة مساحة تتحرك عشان تنضف.\n' +
'• انشر أو جفف على طول بعد الغسيل عشان ريحة الكمكمة.\n' +
'• اقرأ ملصق القطع الحساسة (صوف/حرير) واغسلها على برنامج رقيق أو يدوي.';
}
function isSocialHomeRequest(raw) {
var t = norm(raw);
return has(t, ['خلاف مع', 'خناقه مع', 'زعلان من', 'ازاي اعتذر', 'اعتذر ل', 'حدود صحيه', 'اقول لا', 'محادثه صعبه',
'اكون صداقات', 'اصحاب جداد', 'حاسس بوحده', 'هديه ل', 'افكار هديه', 'علامات خطر في العلاقه', 'علاقه صحيه',
'جدول تنظيف', 'انضف الشقه', 'ترتيب الدولاب', 'ترتيب المطبخ', 'بقعه علي', 'ازاله بقعه', 'صيانه البيت',
'نقل شقه', 'استقبال ضيوف', 'عنايه بالنباتات', 'قائمه مشتريات', 'نصايح غسيل']);
}
function detect(raw) {
var t = norm(raw);
if (!t || raw.length > 400) return null;
if (has(t, ['علامات خطر', 'علاقه سامه', 'بيتحكم فيا', 'بيهيني', 'علاقه صحيه', 'نصايح علاقه', 'نصائح علاقه'])) return relationshipAdvice(raw, t);
if (has(t, ['ازاي اعتذر', 'اعتذر ل', 'عايز اعتذر', 'رساله اعتذار ل'])) return apology(raw, t);
if (has(t, ['خلاف مع', 'خناقه مع', 'متخانق مع', 'زعلان مني', 'زعلان من', 'مشكله مع مراتي', 'مشكله مع جوزي', 'مشكله مع صاحبي', 'مشكله مع اهلي', 'حل خلاف', 'اصالحه', 'اصالحها'])) return conflict(raw, t);
if (has(t, ['حدود صحيه', 'احط حدود', 'اقول لا من غير', 'مش بعرف اقول لا'])) return boundaries();
if (has(t, ['محادثه صعبه', 'كلام صعب', 'افتح موضوع حساس', 'اتكلم في موضوع حساس'])) return difficultTalk();
if (has(t, ['اكون صداقات', 'اصحاب جداد', 'معنديش اصحاب', 'اعمل اصحاب'])) return makeFriends();
if (has(t, ['حاسس بوحده', 'حاسه بوحده', 'اشعر بالوحده', 'الوحده قاتلاني'])) return loneliness();
if (has(t, ['هديه ل', 'افكار هديه', 'اجيب هديه', 'اشتري هديه', 'هديه عيد ميلاد', 'هديه مناسبه'])) return giftIdeas(raw, t);
if (has(t, ['مجاملات', 'كلام حلو اقوله', 'امدح ازاي', 'ازاي اجامل'])) return compliment(raw, t);
if (has(t, ['جدول تنظيف', 'انضف الشقه ازاي', 'تنظيف الشقه', 'روتين تنظيف'])) return cleaningSchedule(raw, t);
if (has(t, ['ترتيب الدولاب', 'ارتّب الدولاب', 'ارتب الدولاب', 'ترتيب المطبخ', 'ارتب المطبخ', 'ترتيب المكتب', 'ارتب الاوضه', 'تخفيف الكراكيب', 'اتخلص من الكراكيب'])) return declutter(raw, t);
if (has(t, ['بقعه علي', 'ازاله بقعه', 'اشيل بقعه', 'بقعه قهوه', 'بقعه زيت', 'بقعه دم', 'بقعه حبر'])) return stain(raw, t);
if (has(t, ['صيانه البيت', 'صيانه الشقه', 'قائمه صيانه'])) return maintenance();
if (has(t, ['نقل شقه', 'هنقل شقه', 'نقل عفش', 'قائمه النقل'])) return moving();
if (has(t, ['استقبال ضيوف', 'عندي ضيوف', 'عزومه في البيت', 'اجهز لضيوف'])) return guests();
if (has(t, ['عنايه بالنباتات', 'نباتات البيت', 'الزرع بيصفر', 'ورق النبات اصفر'])) return plants(raw, t);
if (has(t, ['قائمه مشتريات', 'مشتريات الاسبوع', 'قائمه تسوق للبيت'])) return grocery(raw, t);
if (has(t, ['نصايح غسيل', 'اغسل الهدوم ازاي', 'فرز الغسيل'])) return laundry();
return null;
}
return { detect: detect, isSocialHomeRequest: isSocialHomeRequest, giftIdeas: giftIdeas, cleaningSchedule: cleaningSchedule };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSportsCar = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function nums(t) { return (t.match(/\d+(?:\.\d+)?/g) || []).map(Number); }
function fmt(x) { return Math.round(x * 100) / 100; }
function liveScores() {
return '⚽ بصراحة حبيبي ♥️: معنديش نتائج مباريات حية لحظية، ومش هخترع نتيجة.\n' +
'اللي أقدر أعمله: أشرح لك القوانين والخطط، أحسب نقاط دوري من أرقامك («حساب نقاط: فوز 10 تعادل 3»)، أو أكتب «ابحث عن نتيجة مباراة ...» وأدور لك في مصادر معرفية موثوقة.\n' +
'وللنتيجة اللحظية تابع البث الرسمي أو موقع البطولة.';
}
function offside() {
return '⚽ قانون التسلل ببساطة:\n' +
'المهاجم بيبقى متسلل لو وقت ما زميله يلعب الكورة، كان أقرب لخط مرمى الخصم من الكورة ومن تاني آخر مدافع (غالبًا آخر مدافع قبل الحارس).\n' +
'نقط مهمة:\n' +
'• التسلل بيتحسب لحظة لعب الكورة، مش لحظة استلامها.\n' +
'• مفيش تسلل من رمية تماس أو ركنية أو ضربة مرمى.\n' +
'• مفيش تسلل في نص ملعبك.\n' +
'• لو المهاجم في نفس خط المدافع بالظبط، يبقى مش متسلل.\n' +
'العقوبة: ضربة حرة غير مباشرة للفريق المدافع.';
}
function footballRules() {
return '⚽ أهم قوانين كرة القدم:\n' +
'• المباراة شوطين، كل شوط 45 دقيقة + وقت بدل ضائع بيحدده الحكم.\n' +
'• كل فريق 11 لاعب منهم حارس مرمى، والتبديلات غالبًا 5 في المباريات الرسمية الحديثة.\n' +
'• الهدف بيتحسب لو الكورة عدّت خط المرمى بالكامل.\n' +
'• لمسة اليد المتعمدة أو اللي مكبّرة جسم اللاعب بتتحسب خطأ، ولو منعت هدف ممكن تبقى طرد.\n' +
'• الإنذار الأصفر تحذير، وإنذارين = طرد، والكارت الأحمر طرد مباشر للعب العنيف أو منع فرصة هدف محققة.\n' +
'• ضربة الجزاء من 11 متر لو الخطأ جوه منطقة الجزاء.\n' +
'• تقنية الفيديو VAR بتراجع الأهداف وضربات الجزاء والطرد المباشر والخطأ في هوية اللاعب.\n' +
'اسألني عن «التسلل» أو «خطط اللعب» لو عايز تفاصيل.';
}
function formations() {
return '⚽ أشهر خطط (تشكيلات) كرة القدم:\n' +
'• 4-3-3: توازن هجومي، جناحين سريعين وضغط عالي. محتاجة لياقة وسرعة.\n' +
'• 4-2-3-1: الأكثر انتشارًا، ارتكازين يحموا الدفاع وصانع لعب ورا المهاجم.\n' +
'• 3-5-2: سيطرة على نص الملعب بظهيرين جناح، ومهاجمين اتنين. محتاجة أجنحة بتجري كتير.\n' +
'• 4-4-2: كلاسيكية وبسيطة، خطين متوازنين ومهاجمين، مناسبة للفرق المنظمة دفاعيًا.\n' +
'• 5-3-2: دفاعية أكتر، مناسبة قدام فرق أقوى واللعب على المرتدات.\n' +
'الخطة لوحدها مش كل حاجة: الأدوار والتحرك من غير كورة والضغط بيفرقوا أكتر من الأرقام.';
}
function pointsCalc(raw, t) {
var wins = 0, draws = 0, losses = 0, m;
m = t.match(/فوز\s*(\d+)/); if (m) wins = +m[1];
m = t.match(/تعادل\s*(\d+)/); if (m) draws = +m[1];
m = t.match(/خسار[هة]?\s*(\d+)/); if (m) losses = +m[1];
if (!wins && !draws && !losses) {
var n = nums(t);
if (n.length >= 2) { wins = n[0]; draws = n[1]; losses = n[2] || 0; }
}
var points = wins * 3 + draws;
var played = wins + draws + losses;
return '🏆 حساب نقاط الدوري:\n' +
'فوز ' + wins + ' × 3 = ' + (wins * 3) + ' نقطة\n' +
'تعادل ' + draws + ' × 1 = ' + draws + ' نقطة\n' +
(losses ? 'خسارة ' + losses + ' = 0\n' : '') +
'المجموع: ' + points + ' نقطة' + (played ? ' من ' + played + ' مباراة (متوسط ' + fmt(points / played) + ' نقطة للمباراة)' : '') + '.\n' +
'عند تساوي النقاط بيتحسم الترتيب غالبًا بفارق الأهداف، وبعده الأهداف المسجلة أو المواجهات المباشرة حسب لائحة البطولة.';
}
function matchAnalysis() {
return '⚽ تحليل مباراة زي المحللين، ركّز على دول:\n' +
'1) التشكيل والأدوار: مين بيضغط ومين بيبني اللعب من ورا؟\n' +
'2) نص الملعب: مين مسيطر على الاستحواذ والكورة التانية؟\n' +
'3) الفرص الحقيقية: مش عدد التسديدات، جودتها وقربها من المرمى.\n' +
'4) التحولات: سرعة الفريق في الهجمة المرتدة ورجوعه للدفاع.\n' +
'5) الكرات الثابتة: ركنيات وفاولات قريبة بتكسب مباريات مقفولة.\n' +
'6) التبديلات وتوقيتها: المدرب غيّر إيه في شكل الفريق؟\n' +
'لو بعتّ لي أرقام المباراة (استحواذ وتسديدات وفرص) أحلّلها معاك من غير ما أخترع أرقام.';
}
function footballTraining() {
return '⚽ بداية تدريب كرة قدم للمبتدئين (3 أيام في الأسبوع):\n' +
'• إحماء 10 دقايق: جري خفيف وحركات مفاصل.\n' +
'• تحكم في الكورة 15 دقيقة: تنطيط، لمسات سريعة بين مخاريط أو علامات.\n' +
'• تمرير مع حائط أو زميل 15 دقيقة: قدم ضعيفة وقوية، لمسة واحدة ولمستين.\n' +
'• تسديد أو عرضيات 10 دقايق بدقة قبل القوة.\n' +
'• لعب مصغر أو جري متقطع 15 دقيقة (دقيقة سريع ودقيقة هادي).\n' +
'• تهدئة وإطالات خفيفة، ومية كفاية ونوم كويس.\n' +
'زوّد الحمل بالتدريج، ولو فيه ألم حاد أو إصابة وقّف واستشير مختص — دي إرشادات عامة مش برنامج طبي.';
}
function otherSport(raw, t) {
if (has(t, ['تنس'])) return '🎾 التنس ببساطة: مباراة من مجموعات، وكل مجموعة 6 أشواط غالبًا ولازم فرق شوطين، والنقط بتتحسب 15 و30 و40 ثم شوط. الإرسال من ورا الخط، والكورة لازم تنط مرة واحدة على الأكثر في ملعبك قبل ما تردها (ما عدا الإرسال لازم تنط). ابدأ بتعلم المسكة الصحيحة والفورهاند والباكهاند قبل الإرسال القوي.';
if (has(t, ['سباحه', 'سباحة'])) return '🏊 السباحة من أفضل الرياضات للجسم كله ومفاصل أخف. ابدأ بتعلم الطفو والتنفس بره المية وجوهها مع مدرب، وبعدين الحرة ثم الظهر. ما تسبحش لوحدك في مكان غير مراقب أبدًا، وسلامتك أولًا.';
if (has(t, ['جري', 'ركض', 'ماراثون'])) return '🏃 بداية الجري بأمان: ابدأ بمشي وجري متقطع (دقيقة جري ودقيقتين مشي) 20 دقيقة، 3 مرات أسبوعيًا، وزوّد 10% بس كل أسبوع. حذاء مناسب وسطح مستوٍ وترطيب كويس. الماراثون (42.195 كم) محتاج شهور إعداد تدريجي، مش قفزة واحدة.';
if (has(t, ['ملاكمه', 'ملاكمة', 'كاراتيه', 'جودو', 'فنون قتاليه'])) return '🥊 الرياضات القتالية بتعلّم انضباط ولياقة ودفاع عن النفس، ولازم تتعلمها في نادٍ مع مدرب مؤهل ومعدات حماية (خوذة وقفازات وواقي أسنان حسب اللعبة). ما تجربش ضربات أو حركات خطرة من فيديوهات لوحدك، واحترام الخصم وقواعد السلامة جزء أساسي من اللعبة.';
if (has(t, ['كره سله', 'كرة سلة', 'باسكت'])) return '🏀 كرة السلة: 5 ضد 5، السلة العادية بنقطتين، ومن ورا خط الثلاثيات بـ3، والرمية الحرة بنقطة. المباراة غالبًا 4 أرباع. أهم مهارات للمبتدئ: التحكم في الكورة (دريبل)، التمرير الصدري، والتسديد بمتابعة اليد.';
if (has(t, ['كره يد', 'كرة يد'])) return '🤾 كرة اليد: 7 ضد 7 (منهم حارس)، شوطين 30 دقيقة، وممنوع دخول منطقة المرمى إلا للقفز والتسديد في الهواء. لعبة سريعة جدًا وبدنية، ومصر من أقوى منتخبات العالم فيها تاريخيًا.';
if (has(t, ['كره طائره', 'كرة طائرة', 'فوليبول'])) return '🏐 الكرة الطائرة: 6 ضد 6، وكل فريق له 3 لمسات قبل ما يعدّي الكورة الشبكة، والمجموعة غالبًا 25 نقطة ولازم فرق نقطتين. المهارات الأساسية: إرسال، استقبال، إعداد، وضرب ساحق.';
return null;
}
function prediction() {
return '⚽ مش هعمل توقعات مراهنة ولا أقولك مين هيكسب أكيد، لأن الكورة مفيهاش أكيد.\n' +
'اللي ينفع: نقارن الفرق بمعايير واضحة (آخر نتائج، إصابات، أرض وجمهور، أسلوب لعب) ونقول مين أقرب على الورق وليه، وده تحليل مش ضمان.\n' +
'لو عايز، قولي الفريقين والمعلومات اللي عندك وأنا أرتبهالك.';
}
function fuelCalc(raw, t) {
var n = nums(t);
var dist = 0, cons = 0, price = 0, m;
m = t.match(/(\d+(?:\.\d+)?)\s*(?:كم|كيلو)/); if (m) dist = +m[1];
m = t.match(/استهلاك\s*(\d+(?:\.\d+)?)/); if (m) cons = +m[1];
m = t.match(/سعر\s*(?:اللتر)?\s*(\d+(?:\.\d+)?)/); if (m) price = +m[1];
if (!dist && n.length) dist = n[0];
if (!cons && n.length > 1) cons = n[1];
if (!price && n.length > 2) price = n[2];
if (!dist || !cons) return '⛽ حساب بنزين الرحلة: قولي المسافة بالكيلومتر واستهلاك عربيتك (لتر لكل 100 كم) وسعر اللتر لو عايز التكلفة.\nمثال: «حساب بنزين 600 كم استهلاك 8 سعر اللتر 15».';
var liters = dist * cons / 100;
var out = '⛽ حساب بنزين الرحلة:\n' +
'المسافة ' + dist + ' كم × استهلاك ' + cons + ' لتر/100كم\n' +
'البنزين المطلوب تقريبًا: ' + fmt(liters) + ' لتر.';
if (price) out += '\nالتكلفة التقريبية: ' + fmt(liters * price) + ' (بسعر ' + price + ' للتر).';
out += '\nزوّد هامش أمان 15-20% للزحمة والتكييف والطريق، وما تخليش التانك يفضى على الآخر في سفر طويل.';
return out;
}
function tripTime(raw, t) {
var n = nums(t);
var dist = 0, speed = 0, m;
m = t.match(/(\d+(?:\.\d+)?)\s*(?:كم|كيلو)/); if (m) dist = +m[1];
m = t.match(/سرعه\s*(\d+(?:\.\d+)?)/); if (m) speed = +m[1];
if (!dist && n.length) dist = n[0];
if (!speed && n.length > 1) speed = n[1];
if (!dist || !speed) return '🛣️ حساب وقت الرحلة البرية: قولي المسافة والسرعة المتوسطة.\nمثال: «رحلة 600 كم سرعة 100».';
var hours = dist / speed;
var h = Math.floor(hours), mins = Math.round((hours - h) * 60);
var rests = Math.floor(hours / 2);
return '🛣️ وقت الرحلة التقريبي:\n' +
dist + ' كم على متوسط ' + speed + ' كم/ساعة = ' + h + ' ساعة و' + mins + ' دقيقة قيادة.\n' +
'ضيف استراحة 15 دقيقة كل ساعتين تقريبًا (' + rests + ' استراحة) فيبقى الإجمالي حوالي ' + fmt(hours + rests * 0.25) + ' ساعة.\n' +
'السرعة المتوسطة الفعلية بتقل مع الزحمة والبوابات والمدن، والتزم بحد السرعة القانوني دايمًا.';
}
function usedCar() {
return '🚗 شراء عربية مستعملة — فحص قبل ما تدفع:\n' +
'1) الورق أولًا: رخصة سارية، مطابقة رقم الشاسيه والموتور، ومفيش مخالفات أو حظر بيع.\n' +
'2) فحص عند مركز مستقل تختاره إنت: موتور وفتيس وعفشة وفرامل وتكييف وكهربا.\n' +
'3) جسم العربية: دهان وسمكرة وحوادث سابقة، وصدأ في الشاسيه والأرضية.\n' +
'4) تجربة قيادة: صوت غريب، اهتزاز، نقلات الفتيس، حرارة الموتور.\n' +
'5) العداد والعدادات: قارن حالة الدركسيون والكراسي والدواسات مع رقم العداد.\n' +
'6) ما تدفعش عربون كبير قبل الفحص والورق، واكتب عقد واضح.\n' +
'دي إرشادات عامة، والفحص الفني عند مختص هو الحاسم.';
}
function maintenance() {
return '🔧 صيانة دورية أساسية للعربية (راجع كتيب عربيتك لأنه المرجع):\n' +
'• زيت موتور وفلتر: حسب نوع الزيت والكتيب (غالبًا 5-10 آلاف كم).\n' +
'• مية تبريد وزيت فرامل وباور: فحص مستوى وتغيير في مواعيده.\n' +
'• فلتر هوا وبنزين وبوجيهات: حسب الكيلومترات.\n' +
'• كاوتش: ضغط الهوا شهريًا، وتبديل أماكن كل 10 آلاف تقريبًا، وتغيير عند تآكل النقشة أو تشقق.\n' +
'• فرامل: تيل وطنابير وفحص أي صوت أو اهتزاز.\n' +
'• بطارية: غالبًا 2-3 سنين، وفحص الشحن والأقطاب.\n' +
'• سير كاتينة: تغييره في معاده مهم جدًا لأن قطعه ممكن يبوّظ الموتور.';
}
function carProblem(raw, t) {
if (has(t, ['حراره', 'سخنت', 'بتسخن', 'مؤشر الحراره'])) return '🌡️ حرارة العربية عالية؟ سلامة أولًا:\n1) هدّي واقف في مكان آمن واطفي التكييف، ولو المؤشر في الأحمر اطفي الموتور.\n2) ما تفتحش غطا الردياتير وهي سخنة أبدًا — بخار مضغوط ممكن يحرقك.\n3) بعد ما تبرد تمامًا، بص على مستوى المية وتسريبات واضحة وخراطيم مقطوعة.\n4) أسباب شائعة: نقص مية، ترموستات، مروحة، طلمبة مية، أو جوان وش سلندر.\nما تمشيش بيها وهي سخنة، واطلب ونش أو ميكانيكي — المشي عليها ممكن يكلفك موتور.';
if (has(t, ['بطاريه', 'مش بتدور', 'ما بتدورش', 'مبتدورش', 'مش بتشغل'])) return '🔋 العربية مش بتدور:\n• صوت تكتكة وضعف أنوار = غالبًا بطارية ضعيفة أو أقطاب مهزوزة/مملحة.\n• وصلة بطارية من عربية تانية ممكن تشغّلها، بس راعي ترتيب الكابلات الصحيح أو خلي حد خبرة يعملها.\n• لو دارت وبطلت تاني، افحص الدينامو والشحن عند كهربائي.\n• بطارية عدّت 3 سنين غالبًا قربت تخلص.\nدي احتمالات عامة، والفحص عند مختص هو التأكيد.';
if (has(t, ['اغير كاوتش', 'تغيير كاوتش', 'اغير الكاوتش', 'تغيير الكاوتش', 'كاوتش نام', 'فرده نامت'])) return '🛞 تغيير الكاوتش بأمان:\n1) اقف على أرض مستوية بعيد عن الطريق، شغّل الانتظار وحط مثلث التحذير، وشد فرامل اليد.\n2) فك صواميل الفردة نص فكة وهي على الأرض.\n3) ارفع بالكوريك من نقطة الرفع الصح في كتيب العربية، ومتحطش جسمك تحتها أبدًا.\n4) شيل الفردة وركّب الاستبنة، اربط الصواميل على شكل نجمة، نزّل العربية وشدّهم كويس.\n5) امشِ بهدوء لأقرب محل كاوتش يفحص الضغط والربط، خصوصًا لو الاستبنة صغيرة مؤقتة.';
if (has(t, ['كاوتش', 'اطار', 'إطار', 'ضغط الهوا', 'فرده نامت'])) return '🛞 الكاوتش:\n• ضغط الهوا الصح مكتوب على قائم باب السائق أو الكتيب، وافحصه والكاوتش بارد.\n• نقشة أقل من حوالي 1.6 مم أو تشققات جانبية = تغيير فوري.\n• الاستبنة والكوريك ومفتاح العجل لازم يكونوا جاهزين قبل أي سفر.\n• اهتزاز على سرعة معينة ممكن يكون ترصيص أو جنط معوج، افحص عند مختص.';
return '🚗 أعطال شائعة بشكل عام: بطارية ضعيفة، حرارة موتور، فرامل، كاوتش، حساسات، وفتيس.\nقولي العرض بالظبط («العربية بتسخن» أو «مش بتدور» أو «صوت في الفرامل») وأقولك احتمالات وخطوات أمان.\nوأي عطل في الفرامل أو الدركسيون أو حرارة عالية = ما تمشيش بالعربية واطلب مختص.';
}
function roadTrip() {
return '🛣️ تجهيز رحلة برية طويلة:\n' +
'قبل ما تتحرك:\n' +
'• فحص سريع: زيت ومية تبريد وفرامل وكاوتش (بما فيه الاستبنة) وأنوار ومساحات.\n' +
'• ورقك: رخصة قيادة ورخصة عربية وبطاقة، وشاحن موبايل وباور بانك.\n' +
'• مية شرب وأكل خفيف ودواء أساسي وكشاف ومثلث تحذير.\n' +
'في الطريق:\n' +
'• استراحة كل ساعتين، ونام كويس قبل السفر — النعاس أخطر من السرعة.\n' +
'• حزام الأمان لكل الركاب، وموبايل بعيد عن إيدك وانت سايق.\n' +
'• خلي مسافة أمان، وهدّي في المطر والشبورة، وما تسوقش وانت تعبان.\n' +
'قولي المسافة وأحسب لك وقت وبنزين تقريبي: «رحلة 600 كم سرعة 100» و«حساب بنزين 600 كم استهلاك 8».';
}
function safeDriving() {
return '🚦 قيادة آمنة — قواعد بتنقذ حياة:\n' +
'• حزام الأمان دايمًا، والأطفال في كرسي مناسب لسنهم ورا.\n' +
'• السرعة القانونية حد أقصى مش هدف، وهدّي مع المطر والشبورة والزحمة.\n' +
'• سيب مسافة أمان ثانيتين على الأقل من اللي قدامك، وتزيد مع السرعة.\n' +
'• الموبايل ممنوع في الإيد وانت سايق، حتى في الإشارة.\n' +
'• ما تسوقش وانت نعسان أو تعبان أو تحت تأثير دواء منوّم.\n' +
'• إشارات قبل ما تغيّر حارة أو تلف، وبص في المرايات والنقطة العمياء.';
}
function detect(raw) {
var t = norm(raw);
if (!t || t.length > 300) return null;
if (has(t, ['نتيجه المباراه', 'نتيجة المباراة', 'الماتش خلص كام', 'نتيجه الماتش', 'نتايج المباريات', 'نتائج المباريات', 'مباراه النهارده الساعه', 'الماتش امتي', 'المباراه امتي'])) return liveScores();
if (has(t, ['توقع المباراه', 'توقعات المباريات', 'مين هيكسب الماتش', 'مين هيفوز بالمباراه', 'مراهنه', 'رهان علي المباراه'])) return prediction();
if (has(t, ['قانون التسلل', 'يعني ايه تسلل', 'شرح التسلل', 'امتي يبقي تسلل'])) return offside();
if (has(t, ['قوانين كره القدم', 'قوانين الكوره', 'قواعد كره القدم'])) return footballRules();
if (has(t, ['خطط اللعب', 'تشكيلات كره القدم', 'افضل خطه لعب', 'شرح التشكيلات'])) return formations();
if (has(t, ['حساب نقاط', 'نقاط الدوري', 'احسب النقاط']) && nums(t).length) return pointsCalc(raw, t);
if (has(t, ['تحليل مباراه', 'احلل الماتش ازاي', 'ازاي احلل مباراه'])) return matchAnalysis();
if (has(t, ['تدريب كره قدم', 'اتدرب كوره ازاي', 'تمارين كره قدم للمبتدئين'])) return footballTraining();
var other = otherSport(raw, t);
if (other && has(t, ['قوانين', 'شرح', 'ازاي العب', 'ابدأ', 'ابدا', 'تعليم', 'يعني ايه', 'قواعد'])) return other;
if (has(t, ['حساب بنزين', 'بنزين الرحله', 'استهلاك البنزين للرحله', 'تكلفه البنزين'])) return fuelCalc(raw, t);
if (has(t, ['رحله بريه', 'سفر بالعربيه', 'سفر بري', 'تجهيز رحله بالسياره', 'قائمه رحله بريه'])) return roadTrip();
if ((has(t, ['رحله', 'مسافه']) && nums(t).length >= 2 && has(t, ['كم', 'سرعه']))) return tripTime(raw, t);
if (has(t, ['شراء عربيه مستعمله', 'اشتري عربيه مستعمله', 'فحص عربيه مستعمله', 'شراء سياره مستعمله'])) return usedCar();
if (has(t, ['صيانه العربيه', 'صيانه السياره', 'صيانه دوريه للعربيه', 'مواعيد صيانه'])) return maintenance();
if (has(t, ['قياده امنه', 'سواقه امنه', 'نصايح سواقه', 'قيادة آمنة'])) return safeDriving();
if (has(t, ['العربيه بتسخن', 'العربيه سخنت', 'سخنت العربيه', 'حراره العربيه', 'العربيه مش بتدور', 'بطاريه العربيه', 'عطل في العربيه', 'اعطال السيارات', 'الكاوتش', 'كاوتش العربيه', 'اغير كاوتش', 'تغيير كاوتش'])) return carProblem(raw, t);
return null;
}
function isSportsCarRequest(raw) { return !!detect(raw); }
return { detect: detect, isSportsCarRequest: isSportsCarRequest, pointsCalc: pointsCalc, fuelCalc: fuelCalc, tripTime: tripTime };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioBrain = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function clean(s) { return String(s || '').replace(/[؟?!.،,]+$/g, '').trim(); }
function record(session, question, answer) {
if (!session) return;
if (!Array.isArray(session.history)) session.history = [];
session.history.push({ q: String(question || '').slice(0, 220), a: String(answer || '').slice(0, 320) });
if (session.history.length > 30) session.history = session.history.slice(-30);
if (session.lastKB && session.lastKB.a) {
if (!Array.isArray(session.topics)) session.topics = [];
var top = session.topics[session.topics.length - 1];
if (!top || top.a !== session.lastKB.a) {
session.topics.push({ k: session.lastKB.k, a: session.lastKB.a, more: session.lastKB.more, s: session.lastKB.s });
if (session.topics.length > 10) session.topics = session.topics.slice(-10);
}
}
}
function topicBack(raw, t, session) {
if (!has(t, ['ارجع للموضوع اللي قبله', 'الموضوع اللي قبل ده', 'قبل الموضوع ده كنا', 'الموضوع السابق'])) return null;
var topics = (session && session.topics) || [];
var cur = session && session.lastKB;
for (var i = topics.length - 1; i >= 0; i--) {
if (!cur || topics[i].a !== cur.a) {
session.lastKB = topics[i];
return 'رجعنا للموضوع اللي قبله حبيبي ♥️:\n' + topics[i].a + (topics[i].more ? '\n' + topics[i].more : '') + '\n(المصدر: ' + topics[i].s + ')\nاسألني عنه «ليه؟» أو «وإيه كمان؟» وأكمل من هنا.';
}
}
return 'لسه ما عندناش موضوع قبل ده في المحادثة دي، اسألني عن أي موضوع وأنا أفتكره.';
}
function explainLast(raw, t, session) {
if (has(t, ['ليه قولت كده', 'ليه قلت كده', 'دليلك ايه', 'عرفت منين', 'مصدرك ايه', 'جبتها منين'])) {
var item = session && session.lastKB;
if (item) return 'قولت كده لأني استندت لمعلومة موثقة عندي: «' + item.a + '»\nالمصدر: ' + item.s + '.\nأنا بعرض الدليل زي ما هو، ولو لقيت مصدر أقوى يخالفه قولي وأراجع معاك.';
var hist = (session && session.history) || [];
var prev = hist[hist.length - 1];
if (prev) return 'آخر رد مني كان: «' + prev.a + '»\nده مبني على قواعد وسياق كلامنا، مش معلومة موثقة بمصدر خارجي. لو عايز دليل موثق اكتب «ابحث عن ...».';
return 'لسه ما قولتش حاجة في المحادثة دي أشرح دليلها.';
}
var bare = t.replace(/[؟?!.،,]/g, '').trim();
if (bare === 'متاكد' || has(t, ['انت متاكد', 'متاكد من كلامك'])) {
var it2 = session && session.lastKB;
return it2
? 'أنا واثق على قد مصدري: المعلومة من ' + it2.s + '، لكن أي معلومة ممكن تتحدث، فالمعلومات المهمة دايمًا تستاهل تحقق من مصدر رسمي.'
: 'أنا صريح معاك: اللي عندي بدليل بقول مصدره، واللي مش متأكد منه بقول مش عارف بدل ما أخترع.';
}
return null;
}
function stylePref(raw, t, session) {
if (!session) return null;
if (has(t, ['بحب الردود قصيره', 'بحب الردود قصيرة', 'ردودك تبقى قصيره', 'اختصر ردودك', 'رد عليا باختصار'])) {
session.style = 'short';
return 'تمام حبيبي ♥️، حفظت إنك بتحب الردود قصيرة ومباشرة.';
}
if (has(t, ['بحب الردود مفصله', 'بحب الردود مفصلة', 'ردودك تبقى مفصله', 'فصل اكتر في ردودك', 'اشرح بالتفصيل دايما'])) {
session.style = 'detailed';
return 'تمام حبيبي ♥️، حفظت إنك بتحب الردود مفصلة بالشرح.';
}
if (has(t, ['انا بحب ردودي ازاي', 'بحب الردود ازاي', 'اسلوب الرد اللي بحبه'])) {
return session.style === 'short' ? 'انت بتحب الردود قصيرة ومباشرة، أنا فاكر.'
: session.style === 'detailed' ? 'انت بتحب الردود مفصلة بالشرح، أنا فاكر.'
: 'لسه ما قولتليش تفضيلك. قولي «بحب الردود قصيرة» أو «بحب الردود مفصلة» وأحفظها.';
}
return null;
}
function factKeyMatch(session, phrase) {
var k = norm(clean(phrase).replace(/^(طيب|طب|و)\s+/, ''));
for (var fk in (session.facts || {})) {
if (fk === k || fk.indexOf(k) !== -1 || k.indexOf(fk) !== -1) return fk;
}
return null;
}
function factManage(raw, t, session) {
if (!session) return null;
if (!session.facts) session.facts = {};
var m = raw.match(/^(?:انسى|امسح|شيل)\s+(?:حقيقة\s+)?(.+?)(?:\s+من ذاكرتك)?$/);
if (m && !has(t, ['انسى كل حاجه', 'امسح المحادثه'])) {
var fk = factKeyMatch(session, m[1]);
if (fk) { var nm = session.facts[fk].key; delete session.facts[fk]; return 'تمام، نسيت «' + nm + '» وشلتها من ذاكرتي.'; }
return 'مش لاقي عندي حقيقة محفوظة باسم «' + clean(m[1]) + '» عشان أنساها.';
}
m = raw.match(/^(?:لأ|لا|صحح|تصحيح)[،,:]?\s*(.+?)\s+(?:اسمه|اسمها)\s+(.+?)\s+مش\s+.+$/);
if (m) {
var key = clean(m[1]), val = clean(m[2]);
session.facts[norm(key)] = { key: key, val: val };
return 'صححتها حبيبي ♥️: ' + key + ' = ' + val + '، ودي النسخة اللي هفاكرها.';
}
m = raw.match(/(?:افتكر|احفظ|خليك فاكر)\s+(?:ان|إن|أن)?\s*(.+)/);
if (m && (m[1].match(/اسمه|اسمها/g) || []).length >= 2) {
var parts = m[1].split(/\s+و(?=[^\s]+\s+(?:اسمه|اسمها)\s+)/);
var saved = [];
parts.forEach(function (p) {
var mm = p.match(/(.+?)\s+(?:اسمه|اسمها)\s+(.+)/);
if (mm) {
var k2 = clean(mm[1]), v2 = clean(mm[2]);
if (k2 && v2 && k2.length < 40 && v2.length < 80) {
session.facts[norm(k2)] = { key: k2, val: v2 };
saved.push(k2 + ' = ' + v2);
}
}
});
if (saved.length >= 2) return 'حفظتهم كلهم عندي طول المحادثة دي:\n' + saved.map(function (x) { return '• ' + x; }).join('\n');
}
return null;
}
function conditional(raw, t) {
var m = raw.match(/^لو\s+(.+?)\s+(?:يبقى|هيبقى|هـ?(\S+))[،,]\s*(?:و)?(.+?)\s+(?:ما حصلش|محصلش|مش حاصل|لم يحدث)[،,؟?]?\s*(?:يبقى|إذن|اذن)?/);
if (m) {
return '🧠 استنتاج شرطي:\nالقاعدة: لو ' + clean(m[1]) + ' يحصل الناتج.\nالملاحظة: الناتج ما حصلش.\nالنتيجة المنطقية: إذن الشرط «' + clean(m[1]) + '» ما اتحققش — بشرط إن القاعدة نفسها صح دايمًا وبلا استثناءات.';
}
m = raw.match(/^لو\s+(.+?)\s+(\S+)[،,]\s*(?:و)?(.+?)\s+ما\s+(\S+?)[،,]\s*يبقى/);
if (m) {
return '🧠 خلي بالك، دي مغالطة مشهورة:\nمن «لو ' + clean(m[1]) + ' يحصل الناتج» و«الشرط ما حصلش» ما نقدرش نستنتج إن الناتج مش هيحصل؛ ممكن يحصل بسبب تاني.\nالاستنتاج الصح الوحيد: لو الناتج ما حصلش، يبقى الشرط ما اتحققش.';
}
return null;
}
function weekdayMath(raw, t) {
var days = ['السبت', 'الأحد', 'الاتنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
var alt = { 'الاحد': 1, 'الاثنين': 2, 'التلات': 3, 'الثلاثاء': 3, 'الاربع': 4, 'الاربعاء': 4, 'الخميس': 5, 'الجمعه': 6, 'السبت': 0, 'الاتنين': 2 };
var m = t.match(/(?:النهارده|اليوم)\s+(السبت|الاحد|الاتنين|الاثنين|التلات|الثلاثاء|الاربع|الاربعاء|الخميس|الجمعه)[،,]?\s*(?:بعد|كمان)\s+(\d+)\s+(?:يوم|ايام)/);
if (!m) return null;
var start = alt[m[1]], add = parseInt(m[2], 10);
return '🧠 نحسبها: النهارده ' + days[start] + '، وبعد ' + add + ' يوم يبقى يوم ' + days[(start + add) % 7] + '.';
}
function ageInference(raw, t, session) {
var m = t.match(/عمري\s+(\d+)[،,]?\s*(?:بعد|كمان)\s+(\d+)\s+(?:سنه|سنين|عام)/);
if (m) return '🧠 عمرك دلوقتي ' + m[1] + '، وبعد ' + m[2] + ' سنة هيبقى عمرك ' + (parseInt(m[1], 10) + parseInt(m[2], 10)) + ' سنة.';
m = t.match(/(?:بعد|كمان)\s+(\d+)\s+(?:سنه|سنين|عام)\s+(?:هيبقى عمري كام|عمري هيبقى كام)/);
if (m) {
if (session && session.age) return '🧠 عمرك دلوقتي ' + session.age + '، وبعد ' + m[1] + ' سنة هيبقى عمرك ' + (session.age + parseInt(m[1], 10)) + ' سنة.';
return 'قولي عمرك دلوقتي كام وأنا أحسبها لك على طول.';
}
return null;
}
function doubleHalf(raw, t) {
var m = raw.match(/(.+?)\s+معاه[ا]?\s+(\d+(?:\.\d+)?)\s*(\S*?)(?:[،,]|\s+و)(.+?)\s+معاه[ا]?\s+(ضعفها|ضعفه|نصها|نصفها|نصفه)/);
if (!m) return null;
var base = parseFloat(m[2]), isDouble = m[5].indexOf('ضعف') === 0;
var val = isDouble ? base * 2 : base / 2;
return '🧠 ' + clean(m[1]) + ' معاه ' + base + (m[3] ? ' ' + m[3] : '') + '، و' + clean(m[4]) + ' معاه ' + (isDouble ? 'ضعفها' : 'نصها') + '.\nإذن ' + clean(m[4]) + ' معاه ' + val + (m[3] ? ' ' + m[3] : '') + '.';
}
function setRemainder(raw, t) {
var m = raw.match(/(?:عندي|معايا)\s+(\d+)\s+(\S+)[،,]\s*(\d+)\s+منهم\s+(.+?)[،,]\s*الباقي/);
if (!m) return null;
var total = parseInt(m[1], 10), part = parseInt(m[3], 10);
if (part > total) return 'الأرقام مش منطقية: الجزء (' + part + ') أكبر من الكل (' + total + ')، راجع الأرقام.';
return '🧠 عندك ' + total + ' ' + m[2] + '، منهم ' + part + ' ' + clean(m[4]) + '.\nالباقي = ' + total + ' − ' + part + ' = ' + (total - part) + '.';
}
function pronounExplain(raw, t, session) {
if (!has(t, ['اشرحها', 'اشرحه', 'وضحها', 'وضحه', 'بسطها', 'بسطه'])) return null;
if (t.split(' ').length > 4) return null;
var item = session && session.lastKB;
if (!item) return null; 
var body = item.a + (item.more ? '\n' + item.more : '');
if (session.style === 'short') body = item.a;
return 'ببساطة حبيبي ♥️:\n' + body + '\n(المصدر: ' + item.s + ')';
}
function conversationSummary(session) {
var hist = (session && session.history) || [];
if (!hist.length) return 'لسه دي بداية كلامنا حبيبي ♥️، اسألني أي حاجة وأنا فاكر سياق المحادثة دي.';
var topics = hist.slice(-12).map(function (h, i) { return (i + 1) + ') سألت: «' + h.q + '»'; });
return '🧠 اللي اتكلمنا فيه لحد دلوقتي:\n' + topics.join('\n') +
'\n\nأقدر أكمل من آخر نقطة، أو ألخص لك أي جزء، أو نبدأ موضوع جديد.';
}
function factsMemory(raw, t, session) {
if (!session) return null;
if (!session.facts) session.facts = {};
var m = raw.match(/(?:افتكر|احفظ|خليك فاكر)\s+(?:ان|إن|أن)?\s*(.+?)\s+(?:اسمه|اسمها|هو|هي)\s+(.+)/);
if (m) {
var key = clean(m[1]), val = clean(m[2]);
if (key && val && key.length < 40 && val.length < 80) {
session.facts[norm(key)] = { key: key, val: val };
return 'حفظتها عندي طول المحادثة دي: ' + key + ' = ' + val + '. اسألني عنها أي وقت.';
}
}
m = raw.match(/(.+?)\s+(?:اسمه ايه|اسمها ايه|اسمه ما|اسمها ما)/);
if (m) {
var k = norm(clean(m[1]).replace(/^(طيب|طب|و)\s+/, ''));
for (var fk in session.facts) {
if (fk === k || fk.indexOf(k) !== -1 || k.indexOf(fk) !== -1)
return session.facts[fk].key + ' اسمه «' + session.facts[fk].val + '»، أنا فاكر.';
}
}
if (has(t, ['اللي حفظته عني', 'الحقائق اللي تعرفها', 'فاكر ايه من كلامي'])) {
var list = Object.keys(session.facts).map(function (fk) { return '• ' + session.facts[fk].key + ': ' + session.facts[fk].val; });
return list.length ? 'اللي حفظته من كلامك:\n' + list.join('\n') : 'لسه ما قولتليش حاجة أحفظها. قولي «افتكر إن مشروعي اسمه ...».';
}
return null;
}
function syllogism(raw, t) {
var m = raw.match(/كل\s+(.+?)\s+(.+?)[،,]\s*(?:و)?(.+?)\s+(.+?)[،,]\s*(?:يبقى|يبقي|اذن|إذن|هل)\s*(.+)/);
if (!m) return null;
var group = clean(m[1]), trait = clean(m[2]), subject = clean(m[3]).replace(/^ال/, ''), member = clean(m[4]);
var gRoot = norm(group).replace(/^ال/, ''), mRoot = norm(member).replace(/^ال/, '');
var sameGroup = mRoot.indexOf(gRoot) !== -1 || gRoot.indexOf(mRoot) !== -1 ||
(gRoot.length >= 3 && mRoot.length >= 3 && gRoot.slice(0, 2) === mRoot.slice(0, 2)) ||
norm(m[5]).indexOf(norm(trait).split(' ').slice(-1)[0]) !== -1;
if (!sameGroup) return null;
return '🧠 استنتاج منطقي خطوة بخطوة:\n' +
'1) القاعدة: كل ' + group + ' ' + trait + '.\n' +
'2) الحالة: ' + subject + ' ' + member + '، يعني داخل مجموعة «' + group + '».\n' +
'3) النتيجة: إذن ' + subject + ' ' + trait + ' — بشرط إن المقدمتين صح أصلًا.\n' +
'ملحوظة ذكية: صحة الاستنتاج شكلًا مش معناها إن القاعدة نفسها صح في الواقع؛ دايمًا راجع المقدمات.';
}
function transitive(raw, t) {
var adjM = raw.match(/(أطول|اطول|أكبر|اكبر|أسرع|اسرع|أقوى|اقوي|أغنى|اغني|أذكى|اذكى)\s+من/);
if (!adjM || !has(t, ['مين', 'من ال'])) return null;
var adj = adjM[1];
var re = new RegExp('([^،,؟?]+?)\\s+(?:' + adj + ')\\s+من\\s+([^،,؟?]+)', 'g');
var edges = [], m;
while ((m = re.exec(raw)) !== null) {
var a = clean(m[1]).replace(/^و/, '').trim(), b = clean(m[2]);
if (a && b && a.split(' ').length <= 3 && b.split(' ').length <= 3) edges.push([a, b]);
}
if (edges.length < 2) return null;
var names = [];
edges.forEach(function (e) { if (names.indexOf(e[0]) === -1) names.push(e[0]); if (names.indexOf(e[1]) === -1) names.push(e[1]); });
var order = [], guard = 0;
var remaining = names.slice();
while (remaining.length && guard++ < 30) {
var progressed = false;
for (var i = 0; i < remaining.length; i++) {
var cand = remaining[i];
var blocked = edges.some(function (e) { return e[1] === cand && remaining.indexOf(e[0]) !== -1; });
if (!blocked) { order.push(cand); remaining.splice(i, 1); progressed = true; break; }
}
if (!progressed) return 'المقارنات دي فيها تناقض دائري، فمش هقدر أرتبهم ترتيب منطقي واحد. راجع مين ' + adj + ' من مين.';
}
var superlative = 'الأ' + adj.replace(/^أ/, '');
var opposite = { 'أطول': 'الأقصر', 'اطول': 'الأقصر', 'أكبر': 'الأصغر', 'اكبر': 'الأصغر', 'أسرع': 'الأبطأ', 'اسرع': 'الأبطأ', 'أقوى': 'الأضعف', 'اقوي': 'الأضعف', 'أغنى': 'الأفقر', 'اغني': 'الأفقر', 'أذكى': 'الأقل ذكاءً', 'اذكى': 'الأقل ذكاءً' }[adj];
var askMin = opposite && t.indexOf(norm(opposite)) !== -1;
return '🧠 نرتبها بالاستنتاج:\n' +
edges.map(function (e) { return e[0] + ' ' + adj + ' من ' + e[1]; }).join('، و') + '.\n' +
'إذن الترتيب: ' + order.join(' ثم ') + '.\n' +
(askMin
? opposite + ' فيهم هو ' + order[order.length - 1] + '، و' + superlative + ' هو ' + order[0] + '.'
: superlative + ' فيهم هو ' + order[0] + '، والأقل هو ' + order[order.length - 1] + '.');
}
function trueFalse(raw, t, ctx) {
if (!has(t, ['صح ولا غلط', 'صح ام خطا', 'صح ولا خطا', 'هل صحيح ان', 'هل صحيح أن'])) return null;
var claim = raw.replace(/.*?(?:صح ولا غلط|صح أم خطأ|صح ولا خطأ|هل صحيح أن|هل صحيح ان)\s*[:：]?\s*/, '');
claim = clean(claim);
if (!claim || !ctx || !ctx.searchKB) return null;
var item = ctx.searchKB(norm(claim));
if (!item) return 'مش لاقي عندي معلومة موثقة تحسم «' + claim + '»، ومش هحكم من غير دليل. اكتب «ابحث عن ' + claim + '» وأدور في مصادر موثوقة.';
return '🔎 نتحقق من: «' + claim + '»\nاللي عندي موثقًا: ' + item.a + '\n(المصدر: ' + item.s + ')\nقارن بنفسك: لو كلامك مطابق للمعلومة دي يبقى صح، ولو عكسها يبقى غلط — أنا بعرض الدليل مش بخترع حكم.';
}
function multiHop(raw, t, ctx) {
if (!ctx || !ctx.searchKB) return null;
var m = raw.match(/عاصمة\s+(?:الدولة|البلد|الدوله|البلد)\s+(?:اللي|التي)\s+(?:فيها|فيه|بها)\s+(.+)/);
if (m) {
var place = clean(m[1]);
var item = ctx.searchKB(norm(place));
if (item) {
var countries = ['مصر', 'السعودية', 'الإمارات', 'الكويت', 'قطر', 'العراق', 'سوريا', 'الأردن', 'لبنان', 'فلسطين', 'المغرب', 'الجزائر', 'تونس', 'ليبيا', 'السودان', 'اليمن', 'عمان', 'البحرين', 'فرنسا', 'إنجلترا', 'ألمانيا', 'إيطاليا', 'إسبانيا', 'تركيا', 'اليونان', 'الصين', 'اليابان', 'الهند', 'أمريكا'];
for (var i = 0; i < countries.length; i++) {
if (item.a.indexOf(countries[i]) !== -1 || (item.more || '').indexOf(countries[i]) !== -1) {
var cap = ctx.searchKB(norm('عاصمة ' + countries[i]));
if (cap) return '🧠 وصلتها على خطوتين:\n1) «' + place + '» مرتبطة بـ' + countries[i] + ' (' + item.a + ')\n2) ' + cap.a + '\n(المصدر: ' + cap.s + ')';
}
}
}
return 'حاولت أربط «' + place + '» بدولة من معرفتي الموثقة وملقيتش ربط مؤكد، فمش هخمن. قولي اسم الدولة وأقولك عاصمتها فورًا.';
}
return null;
}
function contextFollowUp(raw, t, session, ctx) {
if (!session || !session.lastKB) return null;
var item = session.lastKB;
var words = t.split(' ').length;
if (words > 7) return null;
if (/^(طب )?(ليه|لماذا|السبب ايه|ليه كده|ليه ده)[؟?!.]*$/.test(t)) {
return 'ليه؟ لأن: ' + (item.more || item.a) + '\n(المصدر: ' + item.s + ')';
}
if (/^(طب )?(ازاي|كيف|بيحصل ازاي|طريقته ايه|ازاي كده)[؟?!.]*$/.test(t)) {
return 'إزاي؟ التفاصيل اللي عندي: ' + (item.more || item.a) + '\n(المصدر: ' + item.s + ')';
}
if (/^(طب )?(فين|اين|مكانها فين|مكانه فين)[؟?!.]*$/.test(t)) {
var placeHit = (item.a + ' ' + (item.more || '')).match(/(في|بـ|داخل|على|عند)\s+([^\s،.]+(?:\s+[^\s،.]+)?)/);
return placeHit
? 'من كلامنا اللي فات: ' + item.a + '\n(المصدر: ' + item.s + ')'
: 'المعلومة اللي عندي عن الموضوع ده مش محددة مكان بعينه: ' + item.a + ' لو عايز مكان محدد اسألني باسمه.';
}
if (/^(طب )?(امتي|متي|وقتها امتي|تاريخها ايه)[؟?!.]*$/.test(t)) {
var timeHit = (item.a + ' ' + (item.more || '')).match(/\d{3,4}/);
return timeHit
? 'من كلامنا اللي فات: ' + item.a + ' ' + (item.more || '') + '\n(المصدر: ' + item.s + ')'
: 'المعلومة اللي عندي مش مذكور فيها تاريخ محدد: ' + item.a;
}
if (/^(طب )?(مين|من هو|من هي|صاحبها مين|مخترعها مين|مؤسسها مين)[؟?!.]*$/.test(t)) {
return 'من سياق كلامنا: ' + item.a + ' ' + (item.more || '') + '\n(المصدر: ' + item.s + ')';
}
if (/^(وايه كمان|واي كمان|كمل عليه|زودني|كمل)[؟?!.]*$/.test(t) && !(session && session.lastConcept)) {
return (item.more || item.a) + '\n(المصدر: ' + item.s + ')';
}
return null;
}
function correction(raw, t, ctx) {
var m = raw.match(/^(?:لأ|لا|مش كده|مش قصدي)[،,]?\s*(?:قصدي|أقصد|اقصد)\s+(.+)/);
if (!m || !ctx || !ctx.searchKB) return null;
var topic = clean(m[1]);
var item = ctx.searchKB(norm(topic));
if (item) return 'تمام، فهمت قصدك دلوقتي حبيبي ♥️:\n' + item.a + '\n(المصدر: ' + item.s + ')';
return 'تمام، قصدك «' + topic + '». دي مش عندي بمعلومة موثقة جاهزة، اكتب «ابحث عن ' + topic + '» وأدور لك في مصادر موثوقة.';
}
function ambiguous(raw, t, session) {
if (t.split(' ').length <= 3 && has(t, ['اشرحه', 'اشرحها', 'وضحها', 'وضحه', 'بسطها', 'بسطه', 'يعني ايه ده', 'وضح ده', 'كمل ده']) && !(session && session.lastKB)) {
return 'أشرح إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو ابعت النص، وأنا أبسطه لك خطوة خطوة.';
}
return null;
}
function detect(raw, ctx, session) {
var t = norm(raw);
if (!t || t.length > 400) return null;
var histLen = session && session.history ? session.history.length : 0;
if (session && session._brainMemo && session._brainMemo.raw === raw && session._brainMemo.histLen === histLen) {
return session._brainMemo.result;
}
var result = detectInner(raw, t, ctx, session);
if (session) session._brainMemo = { raw: raw, histLen: histLen, result: result };
return result;
}
function detectInner(raw, t, ctx, session) {
if (has(t, ['لخص كلامنا', 'اتكلمنا في ايه', 'اتكلمنا عن ايه', 'ملخص المحادثه', 'فاكر كلامنا'])) return conversationSummary(session);
if (has(t, ['اخر سؤال سالته', 'آخر سؤال سألته', 'انا سالتك ايه'])) {
var hist = (session && session.history) || [];
var prev = hist[hist.length - 1]; 
return prev ? 'آخر سؤال سألته قبل ده كان: «' + prev.q + '»' : 'ده أول سؤال في محادثتنا دي.';
}
var r = stylePref(raw, t, session); if (r) return r;
r = factManage(raw, t, session); if (r) return r;
r = factsMemory(raw, t, session); if (r) return r;
r = explainLast(raw, t, session); if (r) return r;
r = topicBack(raw, t, session); if (r) return r;
r = conditional(raw, t); if (r) return r;
r = syllogism(raw, t); if (r) return r;
r = transitive(raw, t); if (r) return r;
r = weekdayMath(raw, t); if (r) return r;
r = ageInference(raw, t, session); if (r) return r;
r = doubleHalf(raw, t); if (r) return r;
r = setRemainder(raw, t); if (r) return r;
r = trueFalse(raw, t, ctx); if (r) return r;
r = multiHop(raw, t, ctx); if (r) return r;
r = correction(raw, t, ctx); if (r) return r;
r = pronounExplain(raw, t, session); if (r) return r;
r = contextFollowUp(raw, t, session, ctx); if (r) return r;
r = ambiguous(raw, t, session); if (r) return r;
return null;
}
function isBrainRequest(raw, ctx, session) { return !!detect(raw, ctx, session); }
return { detect: detect, isBrainRequest: isBrainRequest, record: record, conversationSummary: conversationSummary };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioSafety = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
var PW_WARNING = '⚠️ تنبيه مهم قبل أي حاجة: متكتبش كلمة مرورك الحقيقية في أي دردشة — حتى هنا — لأنها بتتحفظ في سجل المحادثة على جهازك. جرّب دايمًا مثالًا مشابهًا لها في الطول والتركيب مش هي نفسها. الفحص ده بيتم محليًا على جهازك ومش بيتبعت لأي مكان، وأنا مش بحفظ الكلمة ولا بردّدها كاملة.';
var COMMON = ['password', 'passw0rd', 'admin', 'letmein', 'welcome', 'qwerty', 'iloveyou',
'football', 'monkey', 'dragon', 'sunshine', 'princess', 'superman', 'batman', 'login',
'ahmed', 'mohamed', 'mohammed', 'mahmoud', 'mostafa', 'egypt', 'cairo', 'allah', 'habibi',
'islam', 'muslim', 'love', 'hello', 'secret', 'master', 'shadow', 'killer', 'computer',
'internet', 'samsung', 'iphone', 'goo' + 'gle', 'face' + 'book', 'khaled', 'hassan', 'ibrahim',
'youssef', 'yousef', 'omar', 'ali', 'sara', 'nour', 'mariam', 'fatma', 'aisha', 'free',
'كلمة', 'مرور', 'سر', 'حبيبي', 'مصر', 'القاهرة', 'الله', 'احمد', 'محمد'];
var KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', '0987654321'];
function extractPassword(raw) {
var m = raw.match(/[«"']([^«»"'\s]{4,})[»"']/);
if (m) return m[1];
m = raw.match(/[:：]\s*(\S+)/);
if (m) return m[1].replace(/[؟?.,،؛]+$/, '');
m = raw.match(/[؟?]\s*(\S+)/);
if (m) return m[1].replace(/[؟?.,،؛]+$/, '');
var toks = raw.trim().split(/\s+/);
var last = toks[toks.length - 1].replace(/[؟?.,،؛]+$/, '');
if (last.length >= 4 && /[A-Za-z0-9]/.test(last) && /[0-9!@#$%^&*_\-.]/.test(last) &&
!has(norm(last), ['مرور', 'سر', 'باسورد', 'قوية', 'قوة', 'فحص'])) return last;
return '';
}
function maskPassword(pw) {
if (pw.length <= 6) return pw.charAt(0) + '*****';
return pw.charAt(0) + '***' + pw.charAt(pw.length - 1);
}
function crackTime(bits) {
var seconds = Math.pow(2, Math.max(bits - 1, 0)) / 1e10;
if (seconds < 1) return 'أقل من ثانية';
if (seconds < 60) return 'ثوانٍ معدودة';
if (seconds < 3600) return 'دقائق';
if (seconds < 86400) return 'ساعات';
if (seconds < 86400 * 30) return 'أيام';
if (seconds < 86400 * 365) return 'شهور';
var years = seconds / (86400 * 365);
if (years < 100) return 'سنوات';
if (years < 10000) return 'مئات/آلاف السنين';
if (years < 1e7) return 'ملايين السنين';
return 'مليارات السنين أو أكثر';
}
function checkPassword(raw) {
var pw = extractPassword(raw);
if (!pw) {
return '🔐 أفحص لك قوة كلمة مرور محليًا على جهازك، من غير ما تتبعت لأي مكان.\n\n' +
PW_WARNING + '\n\n' +
'اكتب مثالًا مشابهًا بعد نقطتين، زي: «قوة كلمة المرور: مثال-مشابه-لها-2024!»\n' +
'وهقولك درجتها، وأنماط الضعف اللي فيها، وإزاي تقوّيها. ولو عايز واحدة جديدة جاهزة قول: «اعمل كلمة مرور قوية 16».';
}
var lower = /[a-z]/.test(pw), upper = /[A-Z]/.test(pw), digit = /[0-9]/.test(pw);
var symbol = /[^A-Za-z0-9\u0600-\u06FF]/.test(pw), arabic = /[\u0600-\u06FF]/.test(pw);
var pool = (lower ? 26 : 0) + (upper ? 26 : 0) + (digit ? 10 : 0) + (symbol ? 33 : 0) + (arabic ? 36 : 0);
var bits = pw.length * Math.log2(Math.max(pool, 2));
var findings = [], tips = [];
var low = pw.toLowerCase();
if (pw.length < 8) { findings.push('قصيرة جدًا (' + pw.length + ' حروف) — الطول أهم عامل قوة'); tips.push('خلّيها 14 حرف على الأقل، وكل حرف زيادة بيضاعف صعوبة الكسر'); }
else if (pw.length < 12) { findings.push('طولها متوسط (' + pw.length + ' حروف)'); tips.push('زوّد الطول لـ14 حرف أو أكثر — عبارة من 4 كلمات غير متوقعة أقوى وأسهل في الحفظ'); }
var classes = [lower, upper, digit, symbol, arabic].filter(Boolean).length;
if (classes <= 1) { findings.push('من نوع واحد بس من الحروف/الأرقام'); tips.push('اخلط حروف كبيرة وصغيرة وأرقام ورمز على الأقل'); }
else if (!symbol) tips.push('إضافة رمز أو اتنين (! أو # أو -) بتقوّيها أكثر');
if (digit && !lower && !upper && !arabic) findings.push('أرقام بس — دي أول حاجة بتتجرب في الهجمات');
var commonHit = COMMON.some(function (w) { return low.indexOf(w) !== -1; });
if (commonHit) { findings.push('فيها كلمة شائعة أو اسم معروف — قوائم الكلمات الشائعة أول ما يُجرَّب'); bits = Math.min(bits, 30); tips.push('شيل أي كلمة معروفة أو اسم شخص أو مكان، واستخدم كلمات غير متوقعة مع بعض'); }
if (/(012|123|234|345|456|567|678|789|890|987|876|765|654|543|432|321|210|abc|bcd|cde|def|xyz)/.test(low)) {
findings.push('فيها أرقام/حروف متسلسلة سهلة التخمين'); bits -= 12; tips.push('ابعد عن التسلسلات زي 123 أو abc');
}
if (/(.)\1\1/.test(pw)) { findings.push('فيها حرف/رقم مكرر 3 مرات أو أكثر ورا بعض'); bits -= 8; }
var rep = low.match(/(.{2,4})\1+/);
if (rep && rep[0].length >= 6) { findings.push('فيها مقطع مكرر — التكرار بيقلل القوة الفعلية'); bits -= 10; }
if (KEYBOARD_ROWS.some(function (row) {
for (var i = 0; i + 4 <= row.length; i++) if (low.indexOf(row.slice(i, i + 4)) !== -1) return true;
return false;
})) { findings.push('فيها مشية على لوحة المفاتيح (حروف متجاورة) سهلة التخمين'); bits -= 12; }
if (/(19|20)\d{2}/.test(pw)) { findings.push('فيها سنة/تاريخ — التواريخ (ميلاد، زواج، سنة تخرج) من أول ما يُخمَّن'); bits -= 10; tips.push('شيل أي تاريخ له معنى عندك'); }
if (/^01[0125]\d{8}$/.test(pw.replace(/[\s-]/g, '')) || /01[0125]\d{8}/.test(pw)) {
findings.push('شكلها رقم موبايل — أرقام الموبايل معروفة لناس كتير وبتتجرب بدري'); bits = Math.min(bits, 32);
tips.push('متستخدمش رقم موبايلك ولا تاريخ ميلادك في أي كلمة مرور');
}
bits = Math.max(bits, 4);
var score = Math.max(2, Math.min(100, Math.round(bits / 90 * 100)));
var grade = bits < 28 ? 'ضعيفة جدًا 🔴' : bits < 40 ? 'ضعيفة 🟠' : bits < 60 ? 'متوسطة 🟡'
: bits < 80 ? 'قوية 🟢' : 'قوية جدًا 🟢';
var out = '🔐 فحص قوة كلمة المرور (محليًا على جهازك):\n\n' +
'الكلمة المفحوصة: ' + maskPassword(pw) + ' (' + pw.length + ' حرف) — مخفية عمدًا ومش محفوظة عندي.\n' +
'الدرجة: ' + score + '/100 — ' + grade + '\n' +
'زمن كسر تقريبي جدًا في هجوم سريع دون اتصال: ' + crackTime(bits) +
' (الهجوم عبر الإنترنت أبطأ بكثير بسبب حدود عدد المحاولات، والتقدير ده إرشادي مش وعد).\n';
if (findings.length) out += '\nنقاط الضعف اللي لقيتها:\n' + findings.map(function (f) { return '• ' + f; }).join('\n') + '\n';
else out += '\nمفيش أنماط ضعف واضحة: لا كلمات شائعة ولا تسلسل ولا تكرار ولا تاريخ.\n';
if (tips.length) out += '\nإزاي تقوّيها:\n' + tips.slice(0, 4).map(function (x) { return '• ' + x; }).join('\n') + '\n';
out += '\nقواعد ذهبية: كلمة مختلفة لكل حساب مهم (خصوصًا البريد والبنك)، وفعّل المصادقة الثنائية، واحفظ كلماتك في مدير كلمات مرور بدل تكرارها.\n\n' + PW_WARNING;
return out;
}
var BRANDS = ['paypal', 'amazon', 'apple', 'netflix', 'vodafone', 'orange', 'etisalat',
'face' + 'book', 'goo' + 'gle', 'whats' + 'app', 'insta' + 'gram', 'micro' + 'soft',
'banque', 'cib', 'instapay', 'fawry', 'shopee', 'aliexpress', 'ebay', 'yahoo', 'outlook'];
var SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'rb.gy', 'cutt.ly', 'is.gd',
'v.gd', 'ow.ly', 'buff.ly', 'rebrand.ly', 'shorturl.at', 's.id', 'bl.ink', 't.ly'];
var BAD_TLDS = ['.xyz', '.top', '.click', '.zip', '.mov', '.tk', '.ml', '.ga', '.cf', '.gq',
'.buzz', '.work', '.rest', '.quest', '.sbs', '.cfd', '.live'];
function analyzeUrl(url) {
var reasons = [], score = 0;
var m = url.match(/^(https?):\/\/([^/?#]+)([^#]*)/i);
if (!m) return { score: 0, reasons: [] };
var scheme = m[1].toLowerCase(), authority = m[2], path = m[3] || '';
if (scheme === 'http') { score += 2; reasons.push('الرابط http من غير s — يعني الاتصال غير مشفّر، والمواقع الجدية بتستخدم https'); }
var hostport = authority;
if (authority.indexOf('@') !== -1) {
score += 3;
reasons.push('فيه علامة @ قبل اسم الموقع — اللي قبل الـ@ مجرد تمويه، والموقع الحقيقي هو اللي بعدها');
hostport = authority.slice(authority.lastIndexOf('@') + 1);
}
var host = hostport.split(':')[0].toLowerCase().replace(/\.$/, '');
if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) { score += 3; reasons.push('الرابط بيودّي لرقم IP بدل اسم موقع معروف — الجهات الرسمية بتستخدم أسماء نطاقات واضحة'); }
if (host.indexOf('xn--') !== -1) { score += 3; reasons.push('اسم النطاق فيه punycode (xn--) — أسلوب شائع لتقليد أسماء مواقع بحروف شبيهة من لغات تانية'); }
if (SHORTENERS.indexOf(host.replace(/^www\./, '')) !== -1) { score += 2; reasons.push('رابط مختصر بيخفي الوجهة الحقيقية — متضغطش عليه من رسالة مجهولة'); }
var labels = host.split('.');
var registrable = labels.slice(-2).join('.');
var leet = host.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/4/g, 'a')
.replace(/5/g, 's').replace(/rn/g, 'm').replace(/vv/g, 'w');
BRANDS.forEach(function (b) {
if (registrable.indexOf(b + '.') === 0) return; 
if (host.indexOf(b) !== -1 || path.toLowerCase().indexOf(b) !== -1) {
score += 3;
reasons.push('اسم علامة معروفة ظاهر في الرابط لكن النطاق الأساسي («' + registrable + '») مش بتاعها — حيلة انتحال كلاسيكية');
} else if (leet.indexOf(b) !== -1) {
score += 3;
reasons.push('اسم النطاق شبيه باسم علامة معروفة مع تبديل حروف بأرقام/حروف مشابهة — تقليد مقصود غالبًا');
}
});
if (/[a-z]\d[a-z]/.test(labels.slice(0, -1).join('.'))) { score += 1; reasons.push('فيه أرقام محشورة وسط حروف اسم النطاق — نمط شائع في المواقع المقلّدة'); }
if ((host.match(/-/g) || []).length >= 3) { score += 1; reasons.push('اسم النطاق مليان شرطات (-) بشكل غير معتاد للمواقع الرسمية'); }
if (labels.length >= 5) { score += 1; reasons.push('نطاقات فرعية كتير قبل الاسم الأساسي — أسلوب لتضليل العين عن النطاق الحقيقي'); }
if (BAD_TLDS.some(function (x) { return host.slice(-x.length) === x; })) {
score += 1; reasons.push('امتداد النطاق من النوع الرخيص اللي بيُساء استخدامه كتير في النصب (مش دليل وحده، لكنه علامة حذر)');
}
if (url.length > 110) { score += 1; reasons.push('الرابط طويل جدًا ومليان رموز — أحيانًا لإخفاء الوجهة الحقيقية'); }
return { score: score, reasons: reasons, host: host };
}
function checkPhishing(raw, t) {
var urls = raw.match(/https?:\/\/[^\s<>"'»]+/gi) || [];
var reasons = [], score = 0;
urls.slice(0, 3).forEach(function (u) {
var a = analyzeUrl(u.replace(/[.,،؛)]+$/, ''));
score += a.score;
a.reasons.forEach(function (r) { if (reasons.indexOf(r) === -1) reasons.push(r); });
});
var textSignals = [
[['حالا', 'فورا', 'فورًا', 'خلال 24 ساعة', 'خلال ٢٤', 'اخر فرصة', 'آخر فرصة', 'قبل ما يتلغي', 'سيتم اغلاق', 'سيتم إغلاق', 'هيتقفل حسابك', 'حسابك هيتوقف', 'تم ايقاف حسابك', 'تم إيقاف حسابك'], 2, 'إلحاح/تهديد (تصرف حالًا، إغلاق أو إيقاف حساب) عشان تتصرف من غير ما تفكر — أسلوب التصيد الأول'],
[['مبروك كسبت', 'كسبت جايزة', 'كسبت جائزة', 'هدية مجانية', 'جائزة نقدية', 'تم اختيارك', 'اربح'], 2, 'وعد بجائزة/هدية من غير ما تشترك في حاجة — طُعم شائع'],
[['كود التحقق', 'رمز التحقق', 'رمز التأكيد', 'كود التفعيل', 'otp', 'ابعت الكود', 'ارسل الكود', 'أرسل الكود'], 3, 'طلب كود تحقق — الكود ده مفتاح حسابك، ومفيش جهة محترمة بتطلبه منك أبدًا'],
[['رقم البطاقة', 'رقم الكارت', 'الرقم السري', 'cvv', 'بياناتك البنكية', 'رقم الحساب وكلمة', 'كلمة المرور بتاعتك'], 3, 'طلب بيانات بنكية/سرية في رسالة — البنوك مبتطلبش ده برسائل أبدًا'],
[['ضاعف فلوسك', 'مضاعفة الارباح', 'مضاعفة الأرباح', 'ربح مضمون', 'استثمار مضمون', 'اكسب من موبايلك'], 2, 'وعد بربح مضمون/مضاعفة فلوس — علامة نصب استثماري معروفة'],
[['اضغط هنا', 'دوس هنا', 'سجل دخولك من الرابط', 'حدّث بياناتك', 'حدث بياناتك', 'تاكيد بياناتك', 'تأكيد بياناتك'], 1, 'دعوة للضغط/تسجيل الدخول من رابط الرسالة بدل التطبيق الرسمي'],
[['رسوم توصيل', 'ادفع رسوم', 'رسوم شحن بسيطة', 'طردك محجوز', 'شحنتك متوقفة'], 2, 'حيلة الطرد/رسوم التوصيل البسيطة لسرقة بيانات البطاقة'],
];
textSignals.forEach(function (sig) {
if (has(t, sig[0])) { score += sig[1]; reasons.push(sig[2]); }
});
var level = score >= 5 ? '🔴 خطورة عالية — دي غالبًا رسالة/رابط تصيّد ونصب'
: score >= 3 ? '🟠 مشبوهة جدًا — علامات خطر واضحة'
: score >= 1 ? '🟡 فيها علامة تستاهل الحذر'
: '⚪ مفيش علامات خطر واضحة في اللي لصقته — بس ده مش ضمان أمان أبدًا';
var out = '🕵️ فحص تصيّد محلي (مفتحتش الرابط ولا جلبته — التحليل من شكله ونص الرسالة بس):\n\n' +
'النتيجة: ' + level + '\n';
if (reasons.length) out += '\nالعلامات اللي لقيتها:\n' + reasons.map(function (r) { return '• ' + r; }).join('\n') + '\n';
else out += '\nلا إلحاح ولا طلب أكواد/بيانات ولا نطاق مريب في النص الملصوق. لكن موقع شكله سليم ممكن يكون مخترق، ورسالة من حساب صديق ممكن تكون من حساب مسروق — فالحذر واجب دايمًا.\n';
out += '\nالخطوة الآمنة:\n' +
'1) متضغطش على الرابط ومتردش على الرسالة.\n' +
'2) لو الموضوع يخص بنك أو حساب عندك، ادخل بنفسك من التطبيق الرسمي أو اكتب عنوان الموقع الرسمي بإيدك، وشوف لو فيه تنبيه حقيقي هناك.\n' +
'3) متبعتش كود تحقق ولا كلمة مرور ولا بيانات بطاقة لأي حد، مهما قال إنه من البنك أو الدعم.\n' +
'4) احظر المرسل وبلّغ عنه كرسالة مزعجة/احتيال من داخل التطبيق اللي جت عليه الرسالة.';
if (has(t, ['ضغطت على الرابط', 'دخلت بياناتي', 'كتبت كلمة المرور', 'بعت الكود', 'دخلت رقم البطاقة'])) {
out += '\n\n🚨 بما إنك تفاعلت معاه: غيّر كلمة مرور الحساب المعني فورًا من جهاز موثوق، وفعّل المصادقة الثنائية، ولو دخلت بيانات بطاقة كلّم البنك فورًا يوقفها ويراجع العمليات، وراقب حساباتك الأيام الجاية.';
}
return out;
}
function hackedAccount() {
return '🚨 حسابك اتهكر؟ اتصرف بالترتيب ده، بسرعة وبهدوء:\n\n' +
'1) الاسترجاع أولًا من جهاز موثوق: افتح التطبيق/الموقع الرسمي من موبايلك أو كمبيوترك المعتاد (الجهاز اللي الحساب كان مفتوح عليه قبل كده بيسهّل إثبات إنك صاحبه)، واستخدم «نسيت كلمة المرور» أو خيار «حسابي مخترق» إن وجد. متستخدمش روابط من رسائل.\n' +
'2) أول ما تدخل: غيّر كلمة المرور لواحدة طويلة جديدة مختلفة عن أي حساب تاني.\n' +
'3) إنهاء كل الجلسات: من إعدادات الأمان اختر «تسجيل الخروج من كل الأجهزة/الجلسات» عشان تطرد أي حد داخل.\n' +
'4) فعّل المصادقة الثنائية بتطبيق مصادقة، واحفظ الأكواد الاحتياطية في مكان آمن.\n' +
'5) راجع بيانات الاسترجاع: بريد ورقم موبايل الاسترجاع — المخترق بيغيّرهم أحيانًا. وفي البريد راجع قواعد التحويل/الفلاتر (Forwarding) لأنها بتسرّب رسايلك من غير ما تحس.\n' +
'6) راجع النشاط: رسائل اتبعتت باسمك، منشورات، طلبات صداقة، مشتريات — واحذف/بلّغ عن اللي مش بتاعك.\n' +
'7) حذّر أصدقاءك وجهات اتصالك إن حسابك كان مخترق، وإن أي رسالة طلب فلوس/أكواد جت منه مش منك.\n' +
'8) لو نفس كلمة المرور مستخدمة في حسابات تانية، غيّرها فيها كلها — المخترق بيجرّبها عليها (خصوصًا البريد والبنك).\n\n' +
'⚠️ لو فيه بيانات بنكية أو تحويلات: كلّم البنك فورًا يجمّد/يراجع العمليات. ولو اتطلب منك فلوس عشان «استرجاع الحساب» من شخص غريب، ده نصب فوق النصب — الاسترجاع بيتم من القنوات الرسمية بس.\n' +
'لو مش قادر تدخل أصلًا، كمّل خطوات الاسترجاع الرسمية للخدمة واصبر على مراجعة الهوية، ومتدفعش لحد وعدك يرجّعه.';
}
function forgotPassword() {
return '🔑 نسيت كلمة المرور؟ خطوات آمنة:\n\n' +
'1) ادخل من التطبيق الرسمي أو الموقع الرسمي اللي تكتبه بنفسك، واختر «نسيت كلمة المرور».\n' +
'2) هيوصلك كود/رابط على بريدك أو موبايلك المسجل — الكود ده ليك إنت بس، متبعتوش لأي حد حتى لو قال إنه من الدعم.\n' +
'3) اعمل كلمة مرور جديدة طويلة (14 حرف+) مختلفة عن القديمة وعن باقي حساباتك.\n' +
'4) بعد الدخول فعّل المصادقة الثنائية واحفظ الأكواد الاحتياطية، عشان متتكررش المشكلة.\n' +
'5) لو بريد/رقم الاسترجاع نفسه مش معاك، استخدم خيارات «لم يعد لدي وصول» في صفحة الاسترجاع الرسمية واتبع إثبات الهوية.\n\n' +
'⚠️ احذر صفحات «استرجاع الحساب» اللي بتجيلك في رسائل أو إعلانات — أغلبها تصيّد. ولو عايز تختبر قوة كلمتك الجديدة بمثال مشابه قول: «قوة كلمة المرور: ...».';
}
function twoFactor() {
return '🛡️ المصادقة الثنائية (التحقق بخطوتين) — أقوى حماية عملية لحسابك:\n\n' +
'يعني إيه؟ بعد كلمة المرور، الحساب بيطلب دليل تاني إنك إنت: كود بيتولّد على موبايلك أو بصمتك. فحتى لو كلمة مرورك اتسرقت، المخترق ميقدرش يدخل من غير موبايلك.\n\n' +
'خطوات التفعيل العامة (تختلف أسماء القوائم بسيط من خدمة للتانية):\n' +
'1) ادخل إعدادات الحساب ← الأمان/الخصوصية ← المصادقة الثنائية أو التحقق بخطوتين.\n' +
'2) اختر «تطبيق مصادقة» (Authenticator) — هو الاختيار الأفضل.\n' +
'3) امسح رمز QR بالتطبيق، واكتب الكود اللي هيظهر للتأكيد.\n' +
'4) احفظ الأكواد الاحتياطية اللي هتظهر لك في مكان آمن (ورقة في درج، مش صورة على نفس الموبايل) — دي مفتاحك لو الموبايل ضاع.\n' +
'5) كرر ده في أهم حساباتك الأول: البريد الإلكتروني، البنك/المحفظة، حسابات التواصل، وحساب الموبايل نفسه.\n\n' +
'ليه تطبيق مصادقة أفضل من SMS؟ رسائل SMS ممكن تتأخر أو تُعترض بتبديل الشريحة (SIM swap)، بينما كود التطبيق بيتولّد على جهازك من غير شبكة.\n' +
'قاعدة لا تُكسر: كود المصادقة محدش يطلبه منك أبدًا — لا بنك ولا دعم ولا «موظف» — أي طلب كده نصب.';
}
function backup() {
return '💾 النسخ الاحتياطي بقاعدة 3-2-1 — عشان صورك وملفاتك متضيعش مع موبايل ضايع أو بايظ:\n\n' +
'القاعدة: 3 نسخ من بياناتك المهمة، على 2 نوعين مختلفين من الوسائط، و1 منهم برّه البيت (سحابة أو عند حد موثوق).\n\n' +
'خطة عملية للموبايل والصور:\n' +
'1) فعّل النسخ التلقائي للصور من إعدادات تطبيق الصور على حسابك السحابي، واتأكد إنه شغال فعلًا (افتح الحساب من جهاز تاني وشوف أحدث صورة).\n' +
'2) نسخة تانية على كمبيوتر أو هارد خارجي كل شهر مثلًا: وصّل الموبايل وانقل الصور والمستندات المهمة.\n' +
'3) جهات الاتصال والمحادثات المهمة: فعّل نسخها الاحتياطي من إعدادات التطبيق نفسه.\n' +
'4) اختبر الاسترجاع: جرّب ترجّع صورة أو ملف من النسخة — نسخة عمرك ما اختبرتها ممكن تكون فاضية وقت الحاجة.\n' +
'5) احمِ النسخ نفسها: حساب سحابي بكلمة مرور قوية ومصادقة ثنائية، وهارد خارجي في مكان آمن.\n\n' +
'تنبيهات: النسخ على نفس الموبايل (مجلد تاني) مش نسخ احتياطي. والفدية/الفيروسات ممكن تشفّر النسخة الموصولة دايمًا بالكمبيوتر، فافصل الهارد الخارجي بعد النسخ.';
}
function wifi() {
return '📶 أمان الواي فاي المنزلي — خطوات مرتبة بالأهمية:\n\n' +
'1) غيّر كلمة مرور شبكة الواي فاي لو لسه الافتراضية المكتوبة على الراوتر، وخليها طويلة (14 حرف+) — ومتشاركهاش مع كل زائر.\n' +
'2) غيّر كلمة مرور إدارة الراوتر نفسها (صفحة الإعدادات) لو لسه admin/admin أو شبهها.\n' +
'3) نوع التشفير: WPA3 لو متاح، أو WPA2 على الأقل. ابعد تمامًا عن WEP أو شبكة مفتوحة.\n' +
'4) عطّل WPS من إعدادات الراوتر — ثغرة معروفة لتخمين الدخول.\n' +
'5) حدّث نظام الراوتر (Firmware) لو فيه تحديث من الشركة.\n' +
'6) شبكة ضيوف منفصلة للزوار والأجهزة الذكية (تلفزيون، كاميرات) لو الراوتر بيدعمها، عشان متبقاش على نفس شبكة موبايلك وكمبيوترك.\n' +
'7) راجع قائمة الأجهزة المتصلة كل فترة، ولو لقيت جهاز غريب غيّر كلمة المرور فورًا.\n\n' +
'لو النت بقى بطيء فجأة أو الإعدادات اتغيرت لوحدها، اعمل إعادة ضبط مصنع للراوتر وابدأ بالإعدادات دي من جديد.';
}
function permissions() {
return '📱 مراجعة أذونات التطبيقات — كل إذن زيادة باب مفتوح:\n\n' +
'1) ادخل إعدادات الموبايل ← الخصوصية/الأذونات، وراجع بالذات: الموقع، الميكروفون، الكاميرا، جهات الاتصال، الرسائل، والملفات.\n' +
'2) اسأل على كل تطبيق: «هو محتاج ده فعلًا؟» — تطبيق كشاف مش محتاج جهات اتصالك، ولعبة مش محتاجة ميكروفون دايمًا.\n' +
'3) خلّي الموقع «أثناء الاستخدام فقط» أو «اسأل كل مرة» بدل «دائمًا»، وعطّل الموقع الدقيق للتطبيقات اللي يكفيها تقريبي.\n' +
'4) راجع أذونات خاصة خطيرة: إمكانية الوصول (Accessibility)، الظهور فوق التطبيقات، تثبيت تطبيقات من مصادر مجهولة، وإدارة الجهاز — دي متتديش إلا لتطبيقات موثوقة جدًا.\n' +
'5) احذف التطبيقات اللي مش بتستخدمها، وحدّث الباقي — التحديثات بتسد ثغرات.\n' +
'6) نزّل التطبيقات من المتجر الرسمي بس، وبص على عدد التحميلات والتقييمات واسم المطوّر قبل التثبيت.\n\n' +
'لو تطبيق طلب إذن غريب فجأة بعد تحديث، ارفضه وراجع تقييمات الناس — ممكن يكون اتباع أو اتخترق.';
}
function socialPrivacy() {
return '🔒 ضبط خصوصية حسابات السوشيال ميديا:\n\n' +
'1) خلّي الحساب خاص (Private) لو المحتوى شخصي، وراجع مين بيتابعك واحذف الحسابات الغريبة.\n' +
'2) مين يشوف منشوراتك وصورك وقصصك؟ حدّدها على «الأصدقاء» بدل «العامة»، وراجع المنشورات القديمة العامة.\n' +
'3) عطّل ظهور موقعك، ومتشاركش مكانك لحظيًا — انشر صور السفر بعد ما ترجع.\n' +
'4) راجع بيانات الملف الشخصي العامة: رقم الموبايل، البريد، تاريخ الميلاد الكامل، مكان الشغل والسكن — كل معلومة بتسهّل انتحالك أو تخمين كلمات مرورك.\n' +
'5) مين يقدر يبعت لك طلبات صداقة/رسائل ويلاقيك برقم موبايلك؟ ضيّقها من إعدادات الخصوصية.\n' +
'6) راجع التطبيقات المرتبطة بحسابك (تسجيل الدخول بحسابك في مواقع تانية) وشيل اللي مش بتستخدمه.\n' +
'7) فعّل تنبيهات تسجيل الدخول والمصادقة الثنائية، وراجع الجلسات النشطة.\n\n' +
'افتكر: أي حاجة بتنشرها ممكن تتصوّر وتتنشر برّه سيطرتك، حتى لو حذفتها بعد كده — فكّر قبل النشر خصوصًا في صور الأطفال والمستندات وتذاكر السفر (فيها أكواد وحجوزات).';
}
function safeShopping() {
return '🛒 شراء آمن أونلاين — قائمة فحص قبل ما تدفع:\n\n' +
'1) اشتري من مواقع/تطبيقات معروفة أو بائعين بتقييمات حقيقية كتير، واحذر الأسعار «اللقطة» اللي أقل من السوق بكتير — دي طُعم.\n' +
'2) اتأكد من عنوان الموقع حرفيًا (النطاق الأساسي) وإن الاتصال https — صفحات دفع مقلّدة منتشرة في الإعلانات والرسائل.\n' +
'3) ادفع ببطاقة/محفظة فيها حماية مشتريات لو متاحة، وفعّل تنبيهات العمليات عشان تلاحظ أي خصم غريب فورًا.\n' +
'4) متدفعش تحويلًا مباشرًا لشخص غريب برّه المنصة، ومتشاركش كود تحقق ولا بيانات بطاقة في محادثة.\n' +
'5) راجع سياسة الاسترجاع والشحن والضمان قبل الدفع، واحتفظ بصور الطلب والإيصال ورقم الشحنة.\n' +
'6) لو وصلك رابط «ادفع رسوم توصيل بسيطة» لطرد، ادخل موقع شركة الشحن بنفسك بدل الرابط — حيلة سرقة بطاقات مشهورة.\n' +
'7) راجع كشف حسابك بعد الشراء بأيام، ولو لقيت عملية متعرفهاش كلّم البنك فورًا.\n\n' +
'قاعدة سريعة: لو العرض بيضغط عليك «ادفع دلوقتي حالًا قبل ما يخلص» برّه منصة معروفة، وقّف وخد وقتك — الاستعجال علامة نصب.';
}
function phoneLock() {
return '📲 قفل الموبايل والبصمة — أول خط دفاع لو الموبايل ضاع أو اتسرق:\n\n' +
'1) فعّل قفل شاشة قوي: بصمة/وجه + رقم سري (PIN) من 6 أرقام على الأقل أو كلمة مرور — ومتخليش الرقم تاريخ ميلادك.\n' +
'2) قلّل زمن القفل التلقائي (30 ثانية–دقيقة)، واخفي محتوى الإشعارات على شاشة القفل عشان أكواد التحقق متبانش.\n' +
'3) فعّل «العثور على الجهاز» وقفل/مسح عن بُعد من حسابك، وجرّب تعرف مكانه من جهاز تاني قبل ما تحتاجه.\n' +
'4) شفّر الجهاز لو مش مشفّر افتراضيًا، وحدّث النظام والتطبيقات — التحديثات الأمنية مهمة.\n' +
'5) اعمل نسخ احتياطي منتظم (قاعدة 3-2-1) عشان المسح عن بُعد ميبقاش كارثة.\n' +
'6) لو الموبايل اتسرق: اقفله/امسحه عن بُعد، غيّر كلمات مرور الحسابات المهمة من جهاز تاني، وكلّم شركة الاتصالات توقف الشريحة، وبلّغ الشرطة برقم IMEI (تلاقيه على العلبة أو بطلب *#06# قبل ما يضيع — احفظه برّه الموبايل).\n\n' +
'البصمة مريحة وسريعة، بس الرقم السري هو الأساس — اختره صعب التخمين ومختلف عن أكوادك التانية.';
}
function wipeBeforeSelling() {
return '🧹 مسح بياناتك قبل بيع الموبايل/الكمبيوتر — عشان صورك وحساباتك متروحش مع الجهاز:\n\n' +
'للموبايل:\n' +
'1) اعمل نسخ احتياطي الأول واتأكد إنه كامل (صور، جهات اتصال، محادثات مهمة).\n' +
'2) سجّل خروج من كل الحسابات (حساب الموبايل الأساسي، البريد، التواصل، البنوك/المحافظ) وشيل قفل الشاشة والبصمة بعد الخروج — مهم عشان قفل التفعيل ميمنعش المشتري ويعمل مشاكل.\n' +
'3) شيل الشريحة وكارت الذاكرة الخارجي.\n' +
'4) اعمل إعادة ضبط مصنع من الإعدادات (مسح كل البيانات) — متكتفيش بحذف الصور والتطبيقات يدويًا.\n' +
'5) بعد المسح، شغّل الجهاز واتأكد إنه بيبدأ من شاشة الإعداد الأولى ومفيش حساباتك.\n\n' +
'للكمبيوتر:\n' +
'1) انسخ ملفاتك المهمة، وسجّل خروج من المتصفح والحسابات، وشيل كلمات المرور المحفوظة.\n' +
'2) استخدم إعادة تعيين النظام مع خيار «إزالة كل شيء وتنظيف القرص» لو متاح، خصوصًا لو القرص قديم (HDD) لأن الحذف العادي قابل للاسترجاع.\n' +
'3) لو الهارد فيه بيانات حساسة جدًا، فكّر تحتفظ بيه أو تستبدله قبل البيع.\n\n' +
'متسلّمش الجهاز قبل الخطوات دي مهما كان المشتري مستعجل — استرجاع البيانات المحذوفة حذفًا عاديًا أسهل مما تتخيل.';
}
function kidsOnline() {
return '🧒 أمان الأطفال على الإنترنت — خطوات عملية للأهل:\n\n' +
'1) اتفاق واضح حسب العمر: وقت الشاشة، التطبيقات المسموحة، وإن مفيش أسرار مع غرباء أونلاين — وإن الطفل يقدر يحكيلك أي حاجة مضايقاه من غير خوف من العقاب.\n' +
'2) حسابات أطفال/رقابة أبوية من إعدادات الجهاز والمتجر: موافقة على التثبيت، فلترة محتوى، وحدود وقت.\n' +
'3) حسابات خاصة (Private)، وإيقاف مشاركة الموقع، ومراجعة الأصدقاء/المتابعين مع الطفل دوريًا.\n' +
'4) علّمه القواعد الذهبية: ميشاركش اسمه الكامل ولا مدرسته ولا صوره ولا موقعه مع غرباء، وميقابلش حد عرفه أونلاين، ولو حد طلب صور أو سرّية يبلّغك فورًا ويحظر.\n' +
'5) خلي الأجهزة في أماكن مشتركة بالبيت قدر الإمكان خصوصًا للأصغر سنًا، وشاركه اهتماماته أونلاين بدل المنع بس.\n' +
'6) راجع إعدادات الخصوصية في الألعاب والتطبيقات: إيقاف المحادثات مع غرباء أو تقييدها حسب العمر.\n\n' +
'لو لاحظت تغيّر سلوك أو رسائل مقلقة، اتصرف بهدوء واحفظ الأدلة وبلّغ المنصة، وعند الخطر الحقيقي تواصل مع جهات حماية الطفل/الشرطة في بلدك. الهدف ثقة وحوار مفتوح، مش تجسس يخلي الطفل يخبي.';
}
function protectAccounts() {
return '🛡️ حماية حساباتك — أهم 7 خطوات بالترتيب:\n\n' +
'1) كلمة مرور طويلة ومختلفة لكل حساب مهم — وجرّب قوة مثال مشابه هنا: «قوة كلمة المرور: ...».\n' +
'2) مصادقة ثنائية بتطبيق مصادقة على البريد والبنك والتواصل أولًا، مع حفظ الأكواد الاحتياطية.\n' +
'3) حدّث بريد ورقم استرجاع كل حساب، وراجع الأجهزة/الجلسات المسجلة واطرد الغريب.\n' +
'4) متضغطش روابط رسائل مفاجئة — ادخل من التطبيق الرسمي بنفسك، ولو شاكك في رسالة الصقها هنا: «الرسالة دي نصب؟ ...».\n' +
'5) حدّث الموبايل والتطبيقات، ونزّل من المتجر الرسمي بس، وراجع أذونات التطبيقات.\n' +
'6) قفل شاشة بالبصمة ورقم سري صعب، ونسخ احتياطي 3-2-1 لصورك وملفاتك.\n' +
'7) مدير كلمات مرور يريحك من الحفظ والتكرار.\n\n' +
'ابدأ بالبريد الإلكتروني — هو مفتاح استرجاع باقي حساباتك كلها.';
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (has(t, ['قوة كلمة المرور', 'قوة كلمة السر', 'قوة الباسورد', 'قوه كلمه المرور',
'فحص كلمة المرور', 'افحص كلمة المرور', 'اختبر كلمة المرور', 'قيم كلمة المرور',
'كلمة مروري قوية', 'كلمه مروري قويه', 'كلمة السر بتاعتي قوية', 'الباسورد بتاعي قوي',
'كلمة المرور دي قوية', 'كلمة السر دي قوية', 'password strength', 'قوية كلمة المرور'])) {
return checkPassword(String(raw || ''));
}
var hasUrl = /https?:\/\//i.test(String(raw || ''));
if (has(t, ['الرسالة دي نصب', 'دي نصب', 'ده نصب', 'نصب ولا حقيقي', 'نصب ولا لا',
'الرابط ده امن', 'الرابط ده آمن', 'اللينك ده امن', 'الرابط امن', 'اللينك امن',
'الرابط ده سليم', 'الرابط ده حقيقي', 'اللينك ده حقيقي', 'افحص الرابط', 'افحص الرسالة',
'تحقق من الرابط', 'تحقق من الرسالة', 'رسالة مشبوهة', 'رابط مشبوه', 'لينك مشبوه',
'ده تصيد', 'دي رسالة نصب', 'رسالة غريبة جت لي', 'وصلتني رسالة غريبة',
'طلب مني كود التحقق', 'بيطلب كود التحقق', 'ضغطت على رابط مشبوه']) ||
(hasUrl && has(t, ['امن', 'آمن', 'سليم', 'حقيقي', 'مشبوه', 'نصب', 'تصيد', 'ثقة']))) {
return checkPhishing(String(raw || ''), t);
}
if (has(t, ['حسابي اتهكر', 'حسابي اتسرق', 'حد دخل حسابي', 'حسابي مخترق', 'حسابي اتخترق',
'في حد بيستخدم حسابي', 'حسابي بيبعت رسايل', 'مش انا اللي بعت من حسابي'])) return hackedAccount();
if (has(t, ['نسيت كلمة المرور', 'نسيت الباسورد', 'مش فاكر كلمة المرور', 'نسيت كلمة السر'])) return forgotPassword();
if (has(t, ['المصادقة الثنائية', 'المصادقه الثنائيه', 'تفعيل التحقق بخطوتين',
'افعل التحقق بخطوتين', 'أفعّل التحقق بخطوتين', 'ازاي افعل المصادقة'])) return twoFactor();
if (has(t, ['نسخ احتياطي', 'النسخ الاحتياطي', 'نسخة احتياطية لصوري', 'نسخة احتياطية للموبايل',
'قاعدة 3-2-1', 'backup لصوري'])) return backup();
if (has(t, ['امان الواي فاي', 'أمان الواي فاي', 'حماية الواي فاي', 'احمي الواي فاي',
'احمي الراوتر', 'امان الراوتر', 'حماية الراوتر', 'تأمين الواي فاي'])) return wifi();
if (has(t, ['اذونات التطبيقات', 'أذونات التطبيقات', 'صلاحيات التطبيقات', 'مراجعة الاذونات'])) return permissions();
if (has(t, ['خصوصية السوشيال', 'خصوصية حسابي', 'اعدادات الخصوصية', 'إعدادات الخصوصية',
'ضبط الخصوصية', 'خصوصية فيسبوك', 'خصوصية انستجرام'])) return socialPrivacy();
if (has(t, ['شراء امن', 'شراء آمن', 'اشتري اونلاين بامان', 'تسوق امن', 'تسوق آمن',
'الدفع اونلاين امن', 'اشتري بامان من الانترنت'])) return safeShopping();
if (has(t, ['قبل بيع الموبايل', 'قبل ما ابيع الموبايل', 'امسح البيانات قبل البيع',
'مسح البيانات قبل بيع', 'افرمط الموبايل قبل', 'قبل بيع الكمبيوتر', 'قبل ما ابيع الكمبيوتر'])) return wipeBeforeSelling();
if (has(t, ['قفل الموبايل', 'قفل الشاشة', 'البصمة لقفل', 'قفل موبايلي'])) return phoneLock();
if (has(t, ['امان الاطفال على الانترنت', 'أمان الأطفال على الإنترنت', 'سلامة الاطفال على الانترنت',
'امان الاطفال اونلاين', 'احمي ابني على الانترنت', 'احمي بنتي على الانترنت',
'حماية الاطفال على الانترنت'])) return kidsOnline();
if (has(t, ['احمي حسابي', 'احمي حساباتي', 'ازاي احمي حساباتي', 'حماية حساباتي ازاي'])) return protectAccounts();
return null;
}
function isSafetyRequest(raw) { return !!detect(raw); }
return { detect: detect, isSafetyRequest: isSafetyRequest, checkPassword: checkPassword, analyzeUrl: analyzeUrl };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioDaily = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var r = Math.round(n * 100) / 100;
return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function numbers(t) {
var out = [], re = /(\d[\d,]*(?:\.\d+)?)\s*(الف|ألف|مليون)?/g, m;
while ((m = re.exec(t)) !== null) {
var v = parseFloat(m[1].replace(/,/g, ''));
if (m[2] === 'الف' || m[2] === 'ألف') v *= 1000;
if (m[2] === 'مليون') v *= 1000000;
out.push(v);
}
return out;
}
function after(t, labels) {
for (var i = 0; i < labels.length; i++) {
var idx = t.indexOf(norm(labels[i]));
if (idx !== -1) {
var rest = t.slice(idx + norm(labels[i]).length);
var ns = numbers(rest);
if (ns.length) return ns[0];
}
}
return null;
}
function percentAfter(t, labels) {
for (var i = 0; i < labels.length; i++) {
var idx = t.indexOf(norm(labels[i]));
if (idx !== -1) {
var m = t.slice(idx).match(/(\d+(?:\.\d+)?)\s*%/);
if (m) return parseFloat(m[1]);
}
}
return null;
}
function zakat(t) {
var amount = after(t, ['زكاه مالي', 'زكاه المال', 'زكاه', 'مالي', 'معايا', 'عندي', 'مبلغ']);
if (amount === null) {
var ns = numbers(t);
amount = ns.length ? ns[0] : null;
}
if (!amount || amount <= 0) {
return '🕌 أحسب لك زكاة المال: اكتب المبلغ، ولو تعرف سعر جرام الذهب النهارده اكتبه عشان أتحقق من النصاب بدقة.\nمثال: «زكاة مالي 200000 وسعر جرام الذهب 3500».\nالنصاب = 85 جرام ذهب، والزكاة ربع العشر = 2.5% إذا حال الحول.';
}
var gold = after(t, ['سعر جرام الذهب', 'جرام الذهب', 'الذهب بـ', 'الذهب ب']);
var due = amount * 0.025;
var out = '🕌 زكاة المال:\n• المبلغ: ' + fmt(amount) + '\n';
if (gold && gold > 0) {
var nisab = 85 * gold;
out += '• النصاب (85 جرام × ' + fmt(gold) + ') = ' + fmt(nisab) + '\n';
if (amount < nisab) {
out += '• مبلغك أقل من النصاب، فلا زكاة واجبة عليه بهذا الحساب (والصدقة بابها مفتوح دايمًا).\n';
} else {
out += '• مبلغك بلغ النصاب، والزكاة = ' + fmt(amount) + ' × 2.5% = ' + fmt(due) + '\n';
}
} else {
out += '• لو بلغ مالك النصاب (ما يعادل 85 جرام ذهب) وحال عليه الحول، فالزكاة = ' + fmt(amount) + ' × 2.5% = ' + fmt(due) + '\n• اكتب سعر جرام الذهب النهارده وأنا أتحقق لك من النصاب بدقة.\n';
}
out += 'حساب إرشادي على المبلغ اللي كتبته بس؛ الديون والذهب والفضة وعروض التجارة لها تفاصيل، وللحالة الخاصة اسأل أهل العلم.';
return out;
}
function finalPrice(t) {
var price = after(t, ['السعر النهائي', 'سعر نهائي', 'المنتج بـ', 'المنتج ب', 'سعره', 'بـ', 'ب']);
var ns = numbers(t);
if (!price && ns.length) price = ns[0];
if (!price || price <= 0) return '🧾 أحسب السعر النهائي بعد الخصم والشحن: مثال «السعر النهائي 1000 خصم 20% وشحن 60» وممكن خصم إضافي: «وخصم اضافي 10%».';
var discounts = [], re = /خصم\s*(?:اضافي\s*)?(\d+(?:\.\d+)?)\s*%/g, m;
while ((m = re.exec(t)) !== null) discounts.push(parseFloat(m[1]));
var ship = after(t, ['شحن', 'توصيل']) || 0;
var tax = percentAfter(t, ['ضريبه', 'ضريبة']);
var cur = price, lines = ['🧾 السعر النهائي:', '• السعر الأصلي: ' + fmt(price)];
discounts.forEach(function (d, i) {
var cut = cur * d / 100; cur -= cut;
lines.push('• بعد خصم ' + fmt(d) + '%' + (i ? ' الإضافي' : '') + ': ' + fmt(cur) + ' (وفّرت ' + fmt(cut) + ')');
});
if (tax) { var tv = cur * tax / 100; cur += tv; lines.push('• بعد ضريبة ' + fmt(tax) + '%: ' + fmt(cur)); }
if (ship) { cur += ship; lines.push('• + شحن ' + fmt(ship)); }
lines.push('• الإجمالي اللي هتدفعه: ' + fmt(cur));
if (discounts.length > 1) lines.push('ملحوظة: الخصومات المتتالية بتتضرب مش بتتجمع، عشان كده التوفير الكلي أقل من جمع النسب.');
return lines.join('\n');
}
function unitCompare(t) {
var re = /(\d+(?:\.\d+)?)\s*(كيلو|كجم|جرام|جم|لتر|مل|ملي)\s*(?:بـ|ب|بسعر|=)?\s*(\d+(?:\.\d+)?)/g;
var offers = [], m;
while ((m = re.exec(t)) !== null) {
var qty = parseFloat(m[1]), unit = m[2], price = parseFloat(m[3]);
var base = (unit === 'كيلو' || unit === 'كجم' || unit === 'لتر') ? qty * 1000 : qty;
var baseName = (unit === 'لتر' || unit === 'مل' || unit === 'ملي') ? 'لتر' : 'كيلو';
offers.push({ label: fmt(qty) + ' ' + unit + ' بـ' + fmt(price), per: price / base * 1000, baseName: baseName });
}
if (offers.length < 2) return '⚖️ أقارن لك سعر الوحدة عشان تعرف الأوفر: مثال «قارن سعر 500 جرام بـ60 و1 كيلو بـ110» أو «2 لتر بـ90 و500 مل بـ30».';
offers.sort(function (a, b) { return a.per - b.per; });
var lines = ['⚖️ مقارنة سعر الوحدة:'];
offers.forEach(function (o) { lines.push('• ' + o.label + ' ← سعر ال' + o.baseName + ' = ' + fmt(o.per)); });
var save = offers[offers.length - 1].per - offers[0].per;
lines.push('✅ الأوفر: ' + offers[0].label + ' (توفير ' + fmt(save) + ' في كل ' + offers[0].baseName + ' عن الأغلى).');
lines.push('قارن الجودة وتاريخ الصلاحية كمان، مش السعر بس.');
return lines.join('\n');
}
function pricing(t) {
var cost = after(t, ['تكلفته', 'تكلفتها', 'التكلفه', 'تكلفه', 'اشتريته بـ', 'اشتريته ب']);
if (!cost) return '🏷️ أسعّر لك المنتج بهامش ربح مستهدف: مثال «سعر منتج تكلفته 200 وشحن 50 واعلان 30 وعمولة 10% وهامش 30%».';
var ship = after(t, ['شحن']) || 0;
var ads = after(t, ['اعلان', 'إعلان', 'تسويق']) || 0;
var commission = percentAfter(t, ['عموله', 'عمولة']) || 0;
var margin = percentAfter(t, ['هامش', 'ربح']) || 30;
if (commission + margin >= 100) return '🏷️ العمولة + الهامش لازم يكونوا أقل من 100% من سعر البيع، راجع النسب.';
var fixed = cost + ship + ads;
var price = fixed / (1 - (commission + margin) / 100);
var commVal = price * commission / 100, profit = price * margin / 100;
return '🏷️ تسعير المنتج:\n' +
'• التكلفة: ' + fmt(cost) + (ship ? ' + شحن ' + fmt(ship) : '') + (ads ? ' + إعلان ' + fmt(ads) : '') + ' = ' + fmt(fixed) + '\n' +
(commission ? '• عمولة ' + fmt(commission) + '% من سعر البيع = ' + fmt(commVal) + '\n' : '') +
'• سعر البيع المقترح بهامش ' + fmt(margin) + '%: ' + fmt(price) + '\n' +
'• ربحك في القطعة: ' + fmt(profit) + '\n' +
'قرّب السعر لرقم تسويقي (زي ' + fmt(Math.ceil(price / 10) * 10 - 1) + ') وراجع أسعار المنافسين قبل ما تثبّته.';
}
var SHOE_MEN = { 40: [7, 6.5], 41: [8, 7.5], 42: [8.5, 8], 43: [9.5, 9], 44: [10, 9.5], 45: [11, 10.5], 46: [12, 11.5], 47: [13, 12.5] };
var SHOE_WOMEN = { 36: [6, 4], 37: [6.5, 4.5], 38: [7.5, 5.5], 39: [8.5, 6.5], 40: [9, 7], 41: [10, 8], 42: [11, 9] };
function sizes(t) {
var ns = numbers(t);
var women = has(t, ['حريمي', 'نسائي', 'بناتي', 'ستاتي']);
if (has(t, ['حذاء', 'جزمه', 'جزمة', 'كوتشي', 'شوز']) && ns.length) {
var eu = Math.round(ns[0]);
var table = women ? SHOE_WOMEN : SHOE_MEN;
var row = table[eu];
if (!row) return '👟 المقاس الأوروبي ' + eu + ' خارج الجدول الشائع اللي عندي (' + (women ? '36-42 حريمي' : '40-47 رجالي') + '). قيس طول قدمك بالسنتيمتر وقارنه بجدول الماركة نفسها، لأن المقاسات بتختلف من ماركة لماركة.';
return '👟 مقاس حذاء ' + (women ? 'حريمي' : 'رجالي') + ' أوروبي ' + eu + ':\n• أمريكي (US): ' + row[0] + '\n• بريطاني (UK): ' + row[1] + '\n• طول القدم التقريبي: ' + fmt(eu * 0.667 - 2) + ' سم\nالمقاسات تقريبية وبتختلف من ماركة لماركة، ولو بين مقاسين خد الأكبر خصوصًا في الكوتشي.';
}
var m = t.match(/\b(xxxl|xxl|xl|l|m|s|xs)\b/);
var cloth = { xs: '80-84', s: '86-91', m: '96-101', l: '106-111', xl: '116-121', xxl: '126-131', xxxl: '136-141' };
if (m && cloth[m[1]]) {
return '👕 مقاس ملابس ' + m[1].toUpperCase() + ':\n• محيط الصدر التقريبي: ' + cloth[m[1]] + ' سم\n• ده مقاس عالمي شائع، لكن كل ماركة وبلد ليهم جدولهم — قيس قطعة مظبوطة عليك وقارنها بجدول المقاسات في صفحة المنتج قبل الشراء.';
}
return '👟👕 أحوّل لك المقاسات: مثال «مقاس حذاء 42 اوروبي رجالي» أو «مقاس حذاء 38 حريمي» أو «مقاس ملابس L».';
}
var INGREDIENTS = [
['دقيق', 120], ['سكر بودره', 120], ['سكر', 200], ['ارز', 185], ['أرز', 185],
['كاكاو', 100], ['نشا', 128], ['سميد', 160], ['شوفان', 90], ['زبيب', 145],
['عسل', 340], ['زبده', 227], ['زبدة', 227], ['زيت', 218], ['لبن', 240], ['حليب', 240], ['ماء', 240], ['ميه', 240]
];
function cooking(t) {
var ns = numbers(t);
var qty = ns.length ? ns[0] : 1;
for (var i = 0; i < INGREDIENTS.length; i++) {
if (t.indexOf(norm(INGREDIENTS[i][0])) !== -1) {
var perCup = INGREDIENTS[i][1];
if (has(t, ['ملعقه', 'معلقه'])) {
var tbsp = has(t, ['كبيره', 'كبيرة']);
var ml = tbsp ? 15 : 5;
return '🥄 ' + fmt(qty) + ' ملعقة ' + (tbsp ? 'كبيرة' : 'صغيرة') + ' ' + INGREDIENTS[i][0] + ' ≈ ' + fmt(qty * ml) + ' مل ≈ ' + fmt(qty * perCup / (tbsp ? 16 : 48)) + ' جرام تقريبًا.\nالمقادير بالحجم تقريبية، والميزان أدق خصوصًا في الحلويات.';
}
return '🥄 ' + fmt(qty) + ' كوب ' + INGREDIENTS[i][0] + ' ≈ ' + fmt(qty * perCup) + ' جرام (الكوب القياسي 240 مل، و' + INGREDIENTS[i][0] + ' الكوب منه حوالي ' + perCup + ' جرام).\nالمقادير بالحجم تقريبية وبتختلف حسب الضغط والتعبئة، والميزان أدق خصوصًا في الحلويات.';
}
}
return '🥄 أحوّل مقادير الطبخ: مثال «2 كوب دقيق كام جرام» أو «كوب سكر بالجرام» أو «ملعقة كبيرة زيت كام مل».';
}
function splitRatio(t) {
var amount = after(t, ['قسم', 'قسّم', 'تقسيم', 'وزع', 'مبلغ']);
var m = t.match(/بنسبه\s*([\d\s:،,]+)/) || t.match(/(\d+)\s*:\s*(\d+(?:\s*:\s*\d+)*)/);
if (!amount || !m) return '➗ أقسم مبلغًا بنسبة: مثال «قسم 900 بنسبة 2:1» أو «قسم 1200 بنسبة 3:2:1».';
var parts = m[1].split(/[:،,]/).map(function (x) { return parseFloat(x); }).filter(function (x) { return x > 0; });
if (parts.length < 2) return '➗ اكتب النسبة بصورة 2:1 أو 3:2:1.';
var total = parts.reduce(function (a, b) { return a + b; }, 0);
var lines = ['➗ تقسيم ' + fmt(amount) + ' بنسبة ' + parts.join(':') + ' (المجموع ' + fmt(total) + ' أجزاء):'];
parts.forEach(function (p, i) { lines.push('• النصيب ' + (i + 1) + ' (' + fmt(p) + ' جزء): ' + fmt(amount * p / total)); });
return lines.join('\n');
}
function salary(t) {
var monthly = after(t, ['راتب', 'مرتب', 'شهريا', 'شهريًا', 'بقبض', 'باخد']);
var ns = numbers(t);
if (!monthly && ns.length) monthly = ns[0];
if (!monthly || monthly <= 0) return '💼 أحسب راتبك باليوم والساعة: مثال «راتب 15000 شهريا كام في اليوم والساعة» وممكن تحدد «8 ساعات 22 يوم».';
var hours = after(t, ['ساعات']) || 8;
var hm = t.match(/(\d+(?:\.\d+)?)\s*ساعات/); if (hm) hours = parseFloat(hm[1]);
var days = 22; var dm = t.match(/(\d+(?:\.\d+)?)\s*(?:يوم|ايام|أيام)/); if (dm) days = parseFloat(dm[1]);
var daily = monthly / days, hourly = daily / hours;
return '💼 راتب ' + fmt(monthly) + ' شهريًا (على أساس ' + fmt(days) + ' يوم شغل × ' + fmt(hours) + ' ساعات):\n' +
'• في السنة: ' + fmt(monthly * 12) + '\n• في اليوم: ' + fmt(daily) + '\n• في الساعة: ' + fmt(hourly) + '\n' +
'لو أيام أو ساعات شغلك مختلفة اكتبها وأنا أظبط الحساب.';
}
function volumetric(t) {
var m = t.match(/(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)/);
if (!m) return '📦 أحسب الوزن الحجمي للشحن: اكتب الأبعاد بالسنتيمتر زي «وزن حجمي 40x30x20».';
var l = parseFloat(m[1]), w = parseFloat(m[2]), h = parseFloat(m[3]);
var vol = l * w * h;
return '📦 الوزن الحجمي لطرد ' + fmt(l) + '×' + fmt(w) + '×' + fmt(h) + ' سم:\n' +
'• الحجم: ' + fmt(vol) + ' سم³\n' +
'• بمعامل 5000 (شائع في الشحن الجوي): ' + fmt(vol / 5000) + ' كجم\n' +
'• بمعامل 6000 (بعض شركات الشحن): ' + fmt(vol / 6000) + ' كجم\n' +
'شركات الشحن بتحاسب على الأكبر بين الوزن الفعلي والحجمي، والمعامل بيختلف من شركة لشركة.';
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (has(t, ['زكاه مالي', 'زكاه المال', 'احسب زكاه', 'زكاتي كام', 'زكاه فلوسي', 'زكاه 2.5'])) return zakat(t);
if (has(t, ['وزن حجمي', 'الوزن الحجمي'])) return volumetric(t);
if (has(t, ['قارن سعر', 'مقارنه سعر', 'انهي اوفر', 'أنهي أوفر', 'الاوفر فيهم', 'سعر الوحده'])) return unitCompare(t);
if (has(t, ['اسعر منتج', 'أسعر منتج', 'تسعير منتج', 'ابيع بكام', 'أبيع بكام']) || (has(t, ['سعر منتج']) && has(t, ['تكلفته', 'تكلفتها', 'هامش', 'عموله', 'عمولة']))) return pricing(t);
if (has(t, ['السعر النهائي', 'سعر نهائي بعد', 'بعد الخصم والشحن'])) return finalPrice(t);
if (has(t, ['مقاس حذاء', 'مقاس جزمه', 'مقاس كوتشي', 'مقاس ملابس', 'تحويل مقاس', 'المقاس الاوروبي'])) return sizes(t);
if ((has(t, ['كوب', 'ملعقه', 'معلقه']) && has(t, ['جرام', 'مل', 'بالجرام'])) ||
has(t, ['مقادير بالجرام', 'تحويل مقادير'])) return cooking(t);
if (has(t, ['قسم', 'تقسيم', 'وزع']) && /بنسبه|\d+\s*:\s*\d+/.test(t)) return splitRatio(t);
if (has(t, ['راتب', 'مرتب']) && has(t, ['يوم', 'ساعه', 'ساعة', 'شهريا', 'شهريًا', 'سنه', 'سنة'])) return salary(t);
return null;
}
function isDailyRequest(raw) { return !!detect(raw); }
return { detect: detect, isDailyRequest: isDailyRequest };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMind = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/([\u0621-\u064a])\1{2,}/g, '$1').replace(/([\u0621-\u064a])\1(?=\s|$)/g, '$1').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function stem(w) {
w = norm(w);
if (w.length > 4 && w.indexOf('ال') === 0) w = w.slice(2);
if (w.length > 4 && /(ها|هم|هن|نا|ني|ه|ي)$/.test(w)) w = w.replace(/(ها|هم|هن|نا|ني|ه|ي)$/, '');
return w;
}
var STOP = {};
('ما من في الي على عن هو هي كم كيف لماذا متى اين هل الذي التي مع بين ايه ليه ازاي امتى فين كام مين عايز عاوز اريد يعني اشرح شرح وضح قولي قول هات عرفني معلومات كلمني حدثني اي ايه هو هي ده دي دا هذا هذه ذلك تلك ان إن أن لا لم لن ما مش عند لدى لدى يكون تكون كان كانت يبقى بقى لو او أو و ثم بل لكن كل أي ايضا كمان برضه فعلا حقا طيب طب حسنا من فضلك لو سمحت يا ريت بسرعة').split(' ').forEach(function (w) { STOP[norm(w)] = 1; });
var INTENT_WORDS = {};
('فوائد فائده اهميه مميزات عيوب اضرار اسباب سبب طريقه خطوات مثال امثله الفرق مقارنه افضل احسن رايك تنصحني نصيحه ملخص لخص').split(' ').forEach(function (w) { INTENT_WORDS[norm(w)] = 1; });
var SYN = {
'بيشتغل': ['يعمل', 'عمل'], 'تشتغل': ['يعمل'], 'يشتغل': ['يعمل'], 'شغل': ['عمل'],
'فوايد': ['فوائد', 'اهميه'], 'فايده': ['فوائد'], 'نفع': ['فوائد'],
'اضرار': ['خطر', 'مخاطر'], 'عيوب': ['سلبيات'], 'مميزات': ['مزايا', 'فوائد'],
'ازاي': ['كيف'], 'ليه': ['لماذا', 'سبب'], 'عشان': ['لان', 'سبب'],
'بيغير': ['يتغير', 'تغير'], 'شكله': ['شكل', 'اطوار'], 'بننام': ['نوم'],
'صحتي': ['صحه'], 'برمجه': ['برمجه'], 'بيطير': ['طيران'], 'بتطير': ['طيران'], 'غلاء': ['تضخم'], 'احوش': ['ادخار'], 'لقاحات': ['مناعه'], 'تطعيم': ['مناعه'], 'احافظ': ['حفاظ', 'وقايه'], 'اتعلم': ['تعلم', 'مذاكره'],
'بسرعه': ['سرعه', 'فعال'], 'الانسان': ['انسان', 'جسم'], 'مهم': ['اهميه'],
'عطشان': ['ماء', 'شرب'], 'حران': ['حر', 'حراره'], 'سقعان': ['برد'], 'بردان': ['برد'], 'جعان': ['اكل', 'طعام'], 'اتخن': ['وزن', 'سعرات'], 'اخس': ['وزن', 'سعرات'], 'فلوس': ['مال', 'دخل'], 'مصدر': ['دليل']
};
function tokens(s, keepIntent) {
return norm(s).split(' ').filter(Boolean).filter(function (w) {
return w.length > 1 && !STOP[w] && (keepIntent || !INTENT_WORDS[w]);
}).map(stem);
}
function expand(toks) {
var out = toks.slice();
toks.forEach(function (w) { (SYN[w] || []).forEach(function (x) { out.push(stem(x)); }); });
return out;
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function intentOf(t) {
t = norm(t);
var toks = {};
t.split(' ').forEach(function (w) { toks[w] = 1; var base = (w.length > 3 && w.charAt(0) === 'و') ? w.slice(1) : w; toks[base] = 1; ['ها', 'هم', 'نا', 'ه'].forEach(function (suf) { if (base.length > suf.length + 3 && base.slice(-suf.length) === suf) toks[base.slice(0, -suf.length)] = 1; }); });
function hasW(arr) {
return arr.some(function (w) {
var nw = norm(w);
return nw.indexOf(' ') !== -1 ? (' ' + t + ' ').indexOf(' ' + nw + ' ') !== -1 : !!toks[nw];
});
}
if (/^(هات|اديني|اعطني) (مثال|امثله)/.test(t)) return 'example';
var first = t.split(' ')[0];
var lead = { 'لخص': 'summary', 'ملخص': 'summary', 'انواع': 'types', 'اقسام': 'types', 'اثر': 'effect', 'تاثير': 'effect', 'عيوب': 'cons', 'اضرار': 'cons', 'اسباب': 'why', 'مثال': 'example', 'امثله': 'example' };
if (lead[first]) return lead[first];
if (hasW(['مميزات', 'مزايا', 'ايجابيات', 'فوائد', 'فوايد']) && hasW(['عيوب', 'سلبيات', 'اضرار'])) return 'proscons';
if (/^(ليه|لماذا|عشان ايه)( |$)/.test(t)) return 'why';
if (/^(ازاي|كيف)( |$)/.test(t)) return 'how';
if (/^(رايك|تنصحني)( |$)/.test(t)) return 'advice';
if (hasW(['فوائد', 'فوايد', 'اهميه', 'ما فايده', 'نفع'])) return 'benefits';
if (hasW(['عيوب', 'اضرار', 'سلبيات', 'مخاطر'])) return 'cons';
if (hasW(['اسباب', 'سبب', 'ليه', 'لماذا', 'عشان ايه'])) return 'why';
if (/^(رايك|تنصحني)( |$)/.test(t)) return 'advice';
if (hasW(['ازاي', 'كيف', 'طريقه', 'خطوات', 'بيشتغل', 'يعمل', 'اعمل ايه', 'احافظ', 'اتعلم'])) return 'how';
if (hasW(['رايك', 'تنصحني', 'نصيحه', 'افضل', 'احسن', 'اختار'])) return 'advice';
if (hasW(['لخص', 'ملخص', 'باختصار'])) return 'summary';
if (hasW(['مثال', 'امثله'])) return 'example';
if (hasW(['انواع', 'اقسام', 'تصنيف'])) return 'types';
if (hasW(['بياثر', 'تاثير', 'اثر', 'علاقه', 'علاقته', 'مرتبط'])) return 'effect';
if (hasW(['الفرق بين', 'قارن بين', 'مقارنه بين'])) return 'compare';
return 'explain';
}
function isFresh(t) {
return has(t, ['اخبار', 'اليوم', 'دلوقتي', 'الان', 'حاليا', 'احدث', 'اخر تحديث', 'مستجدات', 'نتيجه المباراه', 'سعر اليوم', 'طقس']);
}
var CONCEPTS = [
{ k: ['انترنت', 'النت', 'شبكه'], title: 'الإنترنت', s: 'علوم حاسوب عامة',
core: 'الإنترنت شبكة عالمية بتربط ملايين الأجهزة ببعض، وبتخليها تتبادل رسائل صغيرة اسمها حزم بيانات.',
how: 'لما تفتح موقع، جهازك بيبعت طلب صغير، والطلب بيعدي على أجهزة توجيه لحد ما يوصل للخادم اللي عليه الموقع، والخادم بيرد بالصفحة مقسمة حزم، وجهازك يجمعها ويرسمها قدامك. كل جهاز له عنوان IP زي عنوان بيت، ونظام DNS بيترجم اسم الموقع لعنوانه الرقمي.',
why: 'قوته إنه مش جهاز واحد مركزي؛ لو طريق وقع، الحزم بتلاقي طريق تاني، عشان كده الشبكة صعبة تقع كلها مرة واحدة.',
ex: 'زي البريد بالظبط: الرسالة بتتقسم طرود مرقمة، كل طرد يسافر من طريق، وفي الآخر يتجمعوا عندك بالترتيب.',
pros: ['معلومة وتواصل فوري حول العالم', 'خدمات وتعليم وشغل من أي مكان'], cons: ['معلومات مضللة كتير', 'خصوصية وأمان محتاجين حذر'] },
{ k: ['ذكاء اصطناعي', 'الذكاء الاصطناعي'], title: 'الذكاء الاصطناعي', s: 'علوم حاسوب عامة',
core: 'الذكاء الاصطناعي أنظمة بتؤدي مهام كانت محتاجة ذكاء بشري، زي فهم الكلام والصور واتخاذ قرارات.',
how: 'أغلب الأنظمة الحديثة بتتعلم أنماط من أمثلة كتير بدل ما تتبرمج بقاعدة لكل حالة؛ النموذج بيظبط ملايين الأوزان الرقمية لحد ما توقعاته تقرب من الصح.',
why: 'هو مهم لأنه بيأتمت مهام صعب كتابة قواعدها يدويًا، زي التعرف على وش أو ترجمة جملة.',
ex: 'فلتر البريد المزعج بيتعلم من آلاف الرسائل شكل الرسالة المزعجة، فيمسك رسائل جديدة ما شافهاش قبل كده.',
pros: ['سرعة ودقة في مهام متكررة', 'بيكتشف أنماط صعبة على الإنسان'], cons: ['ممكن يغلط بثقة', 'بيتعلم تحيزات البيانات اللي اتدرب عليها'] },
{ k: ['تعلم الي', 'تعلم الاله', 'machine learning'], title: 'التعلم الآلي', s: 'علوم حاسوب عامة',
core: 'التعلم الآلي فرع من الذكاء الاصطناعي، فيه الحاسوب بيتعلم من البيانات بدل قواعد ثابتة.',
how: 'بنديله أمثلة بإجاباتها، وهو يعدّل نفسه مرة ورا مرة لتقليل الخطأ، وبعدين نختبره على أمثلة جديدة عشان نتأكد إنه فهم مش حفظ.',
why: 'الفرق الجوهري: البرمجة العادية الإنسان بيكتب القاعدة، والتعلم الآلي الإنسان بيدي الأمثلة والآلة تستنتج القاعدة.',
ex: 'بدل ما تكتب قواعد لتمييز القطة في صورة، تورّيه آلاف صور قطط وغير قطط وهو يستنتج الملامح بنفسه.',
pros: ['بيتطور مع بيانات أكتر', 'بينفع في مسائل معقدة'], cons: ['محتاج بيانات كويسة وكتير', 'صعب تفسير قراره أحيانًا'] },
{ k: ['جاذبيه'], title: 'الجاذبية', s: 'فيزياء عامة',
core: 'الجاذبية تجاذب بين أي جسمين لهم كتلة؛ الأرض بتشدنا لتحت بتسارع حوالي 9.8 متر/ثانية².',
how: 'نيوتن وصفها كقوة بتزيد مع الكتلة وتقل مع مربع المسافة، وأينشتاين فسرها أعمق: الكتلة بتحني نسيج الزمكان والأجسام بتمشي في الانحناء ده.',
why: 'هي اللي مخلية القمر يلف حوالين الأرض والأرض حوالين الشمس بدل ما يطيروا في خط مستقيم.',
ex: 'زي كرة تقيلة على ملاية مشدودة بتعمل حفرة، وكرة صغيرة قريبة تلف حواليها.',
pros: [], cons: [] },
{ k: ['تمثيل ضوئي', 'بناء ضوئي'], title: 'التمثيل الضوئي', s: 'علم أحياء عام',
core: 'التمثيل الضوئي مطبخ النبات: بيحوّل ضوء الشمس والماء وثاني أكسيد الكربون لسكر يغذيه، ويطلع أكسجين.',
how: 'الكلوروفيل الأخضر في الورقة بيمتص الضوء، والطاقة دي بتفكك الماء وتثبت الكربون في سكر الجلوكوز.',
why: 'من غيره ما كانش هيبقى فيه أكسجين بنسبة تسمح بحياتنا، ولا غذاء لمعظم الكائنات.',
ex: 'شجرة في الشمس بتخزن طاقة الضوء في ثمرتها، وانت لما تاكل الثمرة بتاخد الطاقة دي.',
pros: [], cons: [] },
{ k: ['قلب', 'يعمل القلب'], title: 'القلب', s: 'علم وظائف أعضاء عام',
core: 'القلب عضلة بحجم قبضة اليد شغالة مضخة مزدوجة: جانب أيمن يبعت الدم للرئة، وجانب أيسر يوزعه على الجسم.',
how: 'الدم الفقير بالأكسجين يدخل الأذين الأيمن ثم البطين الأيمن للرئة، ويرجع غنيًا بالأكسجين للأذين الأيسر ثم البطين الأيسر الأقوى يضخه للشريان الأورطي. صمامات بتفتح وتقفل باتجاه واحد عشان الدم ما يرجعش، ونبضة كهربائية طبيعية بتنظم الإيقاع.',
why: 'كل خلية محتاجة أكسجين وغذاء وتخلص من فضلات، والقلب هو محرك شبكة التوصيل دي كلها.',
ex: 'زي مضختين في جسم واحد: واحدة لدورة قصيرة للرئة، وواحدة أقوى لدورة طويلة للجسم كله.',
pros: [], cons: [] },
{ k: ['نوم', 'بننام', 'ننام'], title: 'النوم', s: 'علوم أعصاب عامة',
core: 'بننام لأن المخ والجسم محتاجين صيانة دورية ما بتحصلش بنفس الكفاءة واحنا صاحيين.',
how: 'النوم دورات حوالي 90 دقيقة: خفيف ثم عميق بيصلح الجسم ويقوي المناعة، ثم نوم أحلام نشط بيرتب الذكريات والمشاعر. مادة الأدينوسين بتتراكم طول الصحيان وتزود النعاس، والضوء بيظبط ساعتنا البيولوجية.',
why: 'قلة النوم بتضعف التركيز والذاكرة والمزاج والمناعة، والنوم الكافي بيحسن التعلم واتخاذ القرار.',
ex: 'زي ما الموبايل محتاج شحن وتحديثات بالليل، المخ بيفرغ ويرتب ملفات اليوم وانت نايم.',
pros: ['ذاكرة وتركيز ومناعة أقوى'], cons: ['زيادته المفرطة ممكن تسبب خمول'] },
{ k: ['قراءه', 'قراءة'], title: 'القراءة', s: 'تربية وعلم نفس عام',
core: 'القراءة تمرين للمخ زي الرياضة للجسم: بتبني لغة وخيال وقدرة على التركيز الطويل.',
how: 'كل صفحة بتضيف كلمات وروابط بين أفكار، والمخ بيتدرب يتتبع حجة أو قصة لنهايتها بدل التنقل السريع.',
why: 'فوائدها بتتراكم: حصيلة لغوية أكبر، فهم أسرع، تعاطف أوسع من عيش حيوات شخصيات مختلفة، وهدوء وتقليل توتر عند ناس كتير.',
ex: 'عشرين دقيقة يوميًا بس بتخلص حوالي 15 كتاب في السنة من غير ما تحس.',
pros: ['لغة وتركيز وخيال أقوى', 'معرفة متراكمة بكلفة قليلة'], cons: ['محتاجة عادة وصبر في البداية'] },
{ k: ['صحه', 'صحتي', 'حافظ على صحتك'], title: 'الحفاظ على الصحة', s: 'إرشادات صحية عامة',
core: 'الصحة بتتبني من عادات يومية صغيرة ثابتة، مش من قرارات كبيرة مرة واحدة.',
how: 'الأساسيات: نوم كافي منتظم، حركة يومية ولو مشي 30 دقيقة، أكل متوازن أغلبه طبيعي وماء كافي، تقليل سكر وملح وأكل مصنع، ترك التدخين، وفحوصات دورية حسب السن. ابدأ بعادتين بس وثبتهم شهر قبل ما تزود.',
why: 'أغلب الأمراض المزمنة بتتكون ببطء من عادات، فتغيير العادة بدري أرخص وأسهل من علاج نتيجتها.',
ex: 'مشي بعد العشاء ونوم في معاد ثابت أسبوعين بس بيبان أثرهم على الطاقة والمزاج عند ناس كتير.',
pros: [], cons: [] },
{ k: ['تعلم بسرعه', 'اتعلم', 'مذاكره فعاله', 'تعلم فعال', 'مذاكره', 'المذاكره', 'ازاكر', 'اذاكر', 'ازاي اذاكر'], title: 'التعلم الفعال', s: 'علم نفس تربوي عام',
core: 'التعلم السريع الحقيقي مش قراءة أكتر، هو استرجاع وتكرار متباعد وتطبيق.',
how: 'ادرس جلسات قصيرة مركزة، وبعد كل جلسة اقفل المصدر وحاول تفتكر بصوتك، وارجع للموضوع بعد يوم ثم 3 أيام ثم أسبوع، وعلّم اللي فهمته لحد تاني أو اكتبه ببساطة، وطبقه في مثال حقيقي.',
why: 'المخ بيحتفظ باللي بيسترجعه بمجهود، وبيسمح بنسيان اللي بيمر عليه مرور الكرام.',
ex: 'بدل إعادة قراءة درس 3 مرات، اقراه مرة واختبر نفسك فيه 3 مرات على أيام متفرقة.',
pros: [], cons: [] },
{ k: ['طاقه شمسيه', 'خلايا شمسيه'], title: 'الطاقة الشمسية', s: 'الوكالة الدولية للطاقة المتجددة IRENA',
core: 'الطاقة الشمسية تحويل ضوء الشمس لكهرباء بالخلايا الكهروضوئية أو لحرارة لتسخين الماء.',
how: 'الفوتونات بتضرب شبه موصل في الخلية فتتحرر إلكترونات ويتولد تيار، والعاكس بيحوله لتيار متردد يناسب البيت.',
why: 'مصدرها مجاني ومتجدد وما بيطلعش انبعاثات أثناء التشغيل، فهي ركن في تحول الطاقة العالمي.',
ex: 'سطح بيت مشمس ممكن يغطي جزء كبير من فاتورة كهربائه نهارًا.',
pros: ['وقود مجاني وانبعاثات صفرية أثناء التشغيل', 'صيانة قليلة وعمر طويل'], cons: ['بتتأثر بالليل والغيوم', 'كلفة تركيب وبطاريات في البداية'] },
{ k: ['تغير مناخ', 'احتباس حراري'], title: 'تغير المناخ', s: 'الهيئة الحكومية الدولية IPCC',
core: 'تغير المناخ ارتفاع طويل المدى في حرارة الأرض بسبب غازات بتحبس الحرارة في الغلاف الجوي.',
how: 'حرق الفحم والبترول والغاز بيطلع ثاني أكسيد كربون، وقطع الغابات بيقلل امتصاصه، فتتراكم الغازات وتحبس حرارة أكتر، فتذوب جليديات وترتفع البحار وتشتد موجات حر وجفاف وفيضانات.',
why: 'خطورته إنه بيغير أنماط مطر وزراعة وسواحل، فبيأثر على أكل وماء وسكن مليارات البشر.',
ex: 'زي بطانية بتتقل فوق الأرض: حرارة الشمس تدخل، وخروجها يبقى أصعب.',
pros: [], cons: [] },
{ k: ['حضاره فرعونيه', 'مصر القديمه', 'فراعنه'], title: 'الحضارة المصرية القديمة', s: 'موسوعات تاريخية عامة',
core: 'الحضارة الفرعونية من أقدم حضارات العالم، قامت على ضفاف النيل واستمرت آلاف السنين.',
how: 'فيضان النيل المنتظم عمل زراعة مستقرة وفائض غذاء، فظهرت دولة مركزية وكتابة هيروغليفية وعمارة حجرية ضخمة وطب وفلك وتقويم.',
why: 'أهميتها إنها أثبتت بدري إزاي تنظيم الماء والإدارة والمعرفة يبنوا حضارة تعيش أطول من دول كتير بعدها.',
ex: 'الأهرامات ومعابد الكرنك لسه شاهدة بعد أكتر من 4500 سنة على هندسة وتنظيم مذهلين.',
pros: [], cons: [] },
{ k: ['قمر', 'اطوار القمر', 'شكل القمر'], title: 'أطوار القمر', s: 'وكالة ناسا',
core: 'القمر نفسه ما بيغيرش شكله؛ اللي بيتغير هو الجزء المضيء منه اللي بنشوفه من الأرض.',
how: 'الشمس بتنور نص القمر دايمًا، ولفته حوالين الأرض بتغير زاوية رؤيتنا للنص المضيء: هلال ثم تربيع ثم بدر ثم يتناقص، في دورة حوالي 29.5 يوم.',
why: 'الأطوار أساس التقويم الهجري وبتأثر على المد والجزر مع جاذبية القمر.',
ex: 'زي كرة منورة من جنب واحد وانت بتلف حواليها: كل مرة تشوف شريحة مختلفة من النور.',
pros: [], cons: [] },
{ k: ['كهرباء', 'كهربا', 'تيار كهربي'], title: 'الكهرباء', s: 'فيزياء عامة',
core: 'الكهرباء حركة إلكترونات في موصل، والجهد هو الدفع، والتيار هو كمية الحركة، والمقاومة هي العائق.',
how: 'مصدر زي بطارية أو مولد بيعمل فرق جهد، فالإلكترونات تمشي في دائرة مغلقة وتوصل طاقة لجهاز يحولها لضوء أو حرارة أو حركة.',
why: 'هي أنضف صورة لنقل الطاقة واستخدامها في كل حاجة تقريبًا حوالينا.',
ex: 'تشبيه الماء: الجهد ضغط الماء، والتيار كمية الماء الماشية، والمقاومة ضيق الخرطوم.',
pros: [], cons: [] },
{ k: ['دماغ', 'مخ', 'عقل الانسان'], title: 'الدماغ', s: 'علوم أعصاب عامة',
core: 'الدماغ شبكة حوالي 86 مليار خلية عصبية بتتبادل إشارات كهربائية وكيميائية.',
how: 'الحواس بتبعت إشارات، ومناطق متخصصة تعالج رؤية ولغة وذاكرة وقرار، والوصلات بين الخلايا بتقوى بالتكرار فتتكون العادات والمهارات.',
why: 'مرونته هي سر التعلم: كل تجربة بتعيد تشكيل وصلاته شوية.',
ex: 'تعلم عزف أو لغة بيقوي مسارات عصبية معينة زي ما الطريق بيتمهد بكتر المشي عليه.',
pros: [], cons: [] },
{ k: ['ماء للانسان', 'اهميه الماء', 'شرب الماء'], title: 'أهمية الماء', s: 'منظمة الصحة العالمية — إرشادات عامة',
core: 'الماء أساس كل وظائف الجسم: نقل غذاء، تنظيم حرارة، تليين مفاصل، وتخلص من فضلات.',
how: 'الدم أغلبه ماء، والكلى بتصفي الفضلات به، والعرق بيبرد الجسم بتبخره. الاحتياج التقريبي للبالغ 2–3 لترات سوائل وأطعمة معًا يوميًا ويختلف بالحر والنشاط.',
why: 'نقصه بيبان بسرعة: صداع وتعب وتركيز أقل، ونقصه الشديد خطر على الكلى والدورة الدموية.',
ex: 'كوب ماء مع كل وجبة عادة بسيطة بتغطي جزء كبير من احتياجك.',
pros: [], cons: [] },
{ k: ['نجاح', 'عادات ناجحه'], title: 'النجاح', s: 'تنمية عامة',
core: 'النجاح غالبًا تراكم خطوات صغيرة صح في اتجاه واضح، مش ضربة حظ واحدة.',
how: 'حدد هدف قابل للقياس، قسمه لعادة يومية صغيرة، تابع تقدمك، وعدّل الطريقة بدل ما تستسلم عند أول تعثر.',
why: 'التراكم بيخلي الفرق الصغير اليومي يتحول لنتيجة ضخمة مع الوقت.',
ex: 'صفحة كتابة يوميًا تعمل كتاب في سنة.',
pros: [], cons: [] }
,{ k: ['ثقب اسود'], title: 'الثقب الأسود', s: 'وكالة ناسا',
core: 'الثقب الأسود منطقة جاذبيتها شديدة لدرجة إن حتى الضوء، أسرع حاجة نعرفها، مبيقدرش يهرب منها لو عدى حد معين اسمه أفق الحدث.',
how: 'بيتكون غالبًا لما نجم ضخم ينهار على نفسه في آخر عمره، فتتضغط كتلة هائلة في حجم صغير جدًا. المادة حوالينه بتسخن وتلف بسرعة قبل ما تقع فيه، وعشان كده بنرصد أثره رغم إنه نفسه مبيطلعش ضوء.',
why: 'دراسته بتختبر فهمنا للجاذبية والزمن والمادة في أقصى الظروف.',
ex: 'زي شلال في نهر: قبل الحافة تقدر تعوم عكس التيار، بعدها التيار أسرع من أي سباح.',
pros: [], cons: [] }
,{ k: ['زلزال', 'زلازل', 'هزه ارضيه'], title: 'الزلزال', s: 'هيئة المساحة الجيولوجية الأمريكية USGS',
core: 'الزلزال اهتزاز مفاجئ للأرض بيحصل غالبًا لما صخور تحت السطح تتحرك فجأة وتحرر طاقة متخزنة.',
how: 'قشرة الأرض مقسمة صفائح بتتحرك ببطء شديد. لما الصفائح تتزنق، الضغط يتراكم سنين، ولما الصخر يفلت فجأة تنطلق موجات زلزالية تنتشر وتهز المباني.',
why: 'فهمه بيساعد في البناء المقاوم للزلازل وخطط السلامة في المناطق النشطة.',
ex: 'زي ما تشد أستك على آخره وبعدين يفلت مرة واحدة.',
pros: [], cons: [] }
,{ k: ['بركان', 'براكين'], title: 'البركان', s: 'هيئة المساحة الجيولوجية الأمريكية USGS',
core: 'البركان فتحة في قشرة الأرض بتطلع منها صخور منصهرة وغازات ورماد لما الضغط تحتها يزيد.',
how: 'الصخر المنصهر تحت الأرض اسمه ماجما، ولما يطلع للسطح يبقى حمم. الغازات المحبوسة فيه هي اللي بتزقه لفوق، ولو الغاز كتير والحمم تقيلة يبقى الانفجار عنيف.',
why: 'البراكين بتشكل جزر وتربة خصبة، لكنها خطر حقيقي على اللي عايشين جنبها.',
ex: 'زي إزازة صودا اتهزت جامد وفتحتها فجأة.',
pros: ['تربة خصبة وطاقة حرارية أرضية'], cons: ['خطر على الأرواح والممتلكات وتلوث هواء'] }
,{ k: ['مناعه', 'جهاز مناعي', 'لقاح', 'لقاحات', 'تطعيم'], title: 'الجهاز المناعي واللقاحات', s: 'منظمة الصحة العالمية',
core: 'الجهاز المناعي هو دفاع جسمك ضد الميكروبات، واللقاح بيدربه على عدو معين قبل ما يقابله بجد.',
how: 'اللقاح بيقدم للجسم صورة آمنة من الميكروب أو جزء منه، فالجهاز المناعي يتعرف عليه ويعمل أجسام مضادة وخلايا ذاكرة. لو الميكروب الحقيقي جه بعد كده، الرد بيبقى أسرع وأقوى.',
why: 'عشان كده اللقاحات قضت تقريبًا على أمراض كانت قاتلة زي الجدري وشلل الأطفال في أماكن كتير.',
ex: 'زي تدريب حارس على صورة الحرامي قبل ما ييجي، فيعرفه من أول لحظة.',
pros: ['حماية فردية وجماعية من أمراض خطيرة'], cons: ['أعراض جانبية بسيطة غالبًا زي حرارة أو ألم مكان الحقن'] }
,{ k: ['فيروس', 'بكتيريا', 'بكتريا', 'الفرق بين الفيروس والبكتيريا', 'الفرق بين الفيروس والبكتريا'], title: 'الفيروس والبكتيريا', s: 'علم أحياء عام',
core: 'البكتيريا كائن حي وحيد الخلية يقدر يعيش ويتكاثر لوحده، أما الفيروس فمش خلية أصلًا ولازم يدخل خلية حية عشان يتكاثر.',
how: 'عشان كده المضاد الحيوي بيشتغل على البكتيريا ومبيشتغلش على الفيروسات زي نزلات البرد. وحجم الفيروس أصغر بكتير من البكتيريا غالبًا.',
why: 'الفرق ده بيحدد العلاج الصح وبيمنع إساءة استخدام المضادات الحيوية.',
ex: 'البكتيريا زي لص عنده أدواته، والفيروس زي مفتاح مزيف لازم يدخل بيتك ويستخدم أدواتك.',
pros: [], cons: [] }
,{ k: ['برمجه', 'برمجة', 'كود', 'المبرمج'], title: 'البرمجة', s: 'علوم حاسوب عامة',
core: 'البرمجة هي كتابة تعليمات دقيقة مرتبة يفهمها الكمبيوتر وينفذها خطوة خطوة عشان يحل مشكلة.',
how: 'بتفكر في المشكلة، تقسمها خطوات صغيرة، تكتبها بلغة برمجة، والكمبيوتر يترجمها وينفذها بسرعة هائلة وبدون ملل. أي غلطة صغيرة في التعليمات تطلع نتيجة غلط، عشان كده الاختبار والتصحيح جزء أساسي.',
why: 'كل تطبيق وموقع ولعبة حوالينا اتعملت ببرمجة، وهي مهارة بتفتح أبواب شغل وإبداع كبيرة.',
ex: 'زي وصفة طبخ مكتوبة بدقة لطباخ سريع جدًا لكنه بينفذ حرفيًا ومبيفهمش التلميحات.',
pros: ['مهارة مطلوبة وبتحول الأفكار لمنتجات'], cons: ['محتاجة صبر وتدريب مستمر'] }
,{ k: ['حاسوب', 'كمبيوتر', 'معالج', 'ذاكره الكمبيوتر'], title: 'الحاسوب', s: 'علوم حاسوب عامة',
core: 'الحاسوب آلة بتنفذ تعليمات على بيانات: تستقبل مدخلات، تعالجها، وتطلع مخرجات وتخزنها.',
how: 'المعالج هو العقل المنفذ، والذاكرة المؤقتة RAM هي طاولة الشغل، والتخزين هو الدولاب الدائم. كل حاجة جواه بتتمثل في النهاية بأصفار وواحدات.',
why: 'سرعته ودقته في تكرار العمليات غيروا الشغل والتعليم والتواصل في العالم كله.',
ex: 'زي مكتب: موظف سريع، وطاولة شغل، ودولاب ملفات.',
pros: [], cons: [] }
,{ k: ['تضخم', 'غلاء الاسعار', 'ارتفاع الاسعار'], title: 'التضخم', s: 'صندوق النقد الدولي — شرح عام',
core: 'التضخم هو ارتفاع عام ومستمر في أسعار السلع والخدمات، يعني فلوسك بتشتري أقل من قبل.',
how: 'بيحصل لما الطلب يزيد عن المعروض، أو تكاليف الإنتاج والاستيراد تعلى، أو كمية النقود تزيد أسرع من إنتاج السلع والخدمات الحقيقية.',
why: 'التضخم العالي بياكل المدخرات وبيصعب التخطيط، والتضخم البسيط المستقر طبيعي في اقتصادات كتير.',
ex: 'لو معاك 100 جنيه والأسعار زادت 10%، قوتها الشرائية بقت زي 90 جنيه تقريبًا من سنة فاتت.',
pros: [], cons: ['بيضعف القوة الشرائية والمدخرات لو زاد عن حده'] }
,{ k: ['ادخار', 'توفير الفلوس', 'احوش', 'تحويش'], title: 'الادخار', s: 'ثقافة مالية عامة',
core: 'الادخار هو إنك تخصص جزء من دخلك بانتظام قبل ما تصرف، مش اللي يفضل آخر الشهر.',
how: 'أسهل طريقة: أول ما الدخل ييجي حول نسبة ثابتة لمكان منفصل، وابدأ بصندوق طوارئ يغطي شهور من مصاريفك الأساسية، وبعدها أهداف أكبر.',
why: 'الادخار بيحميك من الطوارئ وبيخليك متستلفش بفوائد عند أول أزمة.',
ex: 'توفير مبلغ صغير ثابت كل شهر أشبه بزرع شجرة: بيكبر بهدوء مع الوقت.',
pros: ['أمان مالي وحرية اختيارات'], cons: ['محتاج انضباط وتأجيل بعض الكماليات'] }
,{ k: ['ذكاء عاطفي', 'مشاعر', 'التحكم في الغضب', 'عصبيه', 'ابطل عصبيه', 'التحكم في العصبيه', 'الغضب'], title: 'الذكاء العاطفي', s: 'علم نفس عام',
core: 'الذكاء العاطفي هو إنك تفهم مشاعرك ومشاعر اللي قدامك وتديرها بدل ما هي اللي تسوقك.',
how: 'بيتبني بالملاحظة: سمي شعورك بدقة، اسأل عن سببه، اختار ردك بدل رد الفعل الفوري، واسمع غيرك بجد قبل ما تحكم.',
why: 'بيحسن العلاقات والشغل والقيادة، وبيقلل الندم على كلام اتقال وقت الغضب.',
ex: 'زي سواق شاطر: مش بيمنع المطبات، لكنه بيهدي قبلها.',
pros: [], cons: [] }
,{ k: ['تسويق', 'اعلان', 'بيع منتج'], title: 'التسويق', s: 'إدارة أعمال عامة',
core: 'التسويق هو فهم العميل وتوصيل قيمة حقيقية له بالطريقة والمكان والوقت الصح، مش مجرد إعلان.',
how: 'تبدأ بمعرفة مين عميلك ومشكلته، تصيغ رسالة واضحة عن فايدة منتجك، تختار قناة بيقضي فيها وقته، وتقيس النتيجة وتعدل.',
why: 'منتج ممتاز من غير تسويق ممكن ميوصلش لحد، وتسويق صادق بيبني ثقة وبيع متكرر.',
ex: 'زي ما تفتح محل حلو في شارع محدش بيعدي منه: المشكلة مش في البضاعة.',
pros: [], cons: [] }
,{ k: ['روبوت', 'روبوتات'], title: 'الروبوت', s: 'هندسة عامة',
core: 'الروبوت آلة مبرمجة بتحس باللي حواليها بحساسات، وتفكر ببرنامج، وتتحرك أو تنفذ مهمة.',
how: 'حساسات تجمع بيانات، معالج يقرر، ومحركات تنفذ. الروبوتات الصناعية دقيقة ومملة في التكرار، وروبوتات الخدمة بتتعامل مع البشر وبيئات متغيرة أصعب.',
why: 'بتشيل عن الإنسان الشغل الخطر والممل والدقيق جدًا.',
ex: 'ذراع مصنع بيلحم نفس النقطة آلاف المرات بنفس الدقة.',
pros: ['دقة وسرعة وتحمل ظروف خطرة'], cons: ['تكلفة وصيانة وأثر على بعض الوظائف'] }
,{ k: ['فضاء', 'رواد الفضاء', 'محطه الفضاء'], title: 'الفضاء', s: 'وكالة ناسا',
core: 'الفضاء هو الفراغ الشاسع بره الغلاف الجوي للأرض، وفيه الكواكب والنجوم والمجرات.',
how: 'عشان توصل للمدار لازم سرعتك تبقى عالية جدًا لدرجة إنك تقع حوالين الأرض باستمرار من غير ما تخبط فيها، وده سر إحساس انعدام الوزن في محطة الفضاء.',
why: 'استكشافه علمنا عن الأرض نفسها وادانا أقمار للاتصالات والملاحة والطقس.',
ex: 'رائد الفضاء مش بره الجاذبية، هو في سقوط حر مستمر حوالين الأرض.',
pros: [], cons: [] }
,{ k: ['شمس', 'النجم الشمس'], title: 'الشمس', s: 'وكالة ناسا',
core: 'الشمس نجم متوسط الحجم في مركز مجموعتنا الشمسية، وطاقتها جاية من اندماج الهيدروجين لهيليوم في قلبها.',
how: 'الحرارة والضغط في قلبها هائلين، فتندمج الأنوية وتطلع طاقة تسافر لينا في حوالي 8 دقائق ضوئيًا وتدفي الأرض وتشغل التمثيل الضوئي والطقس.',
why: 'من غيرها مفيش حياة كما نعرفها على الأرض.',
ex: 'الشمس بتساع حوالي مليون كرة أرضية جواها.',
pros: [], cons: [] }
,{ k: ['ضوء', 'سرعه الضوء'], title: 'الضوء', s: 'فيزياء عامة',
core: 'الضوء إشعاع كهرومغناطيسي بنشوف جزء منه بعينينا، وبيسافر في الفراغ بسرعة حوالي 300 ألف كيلومتر في الثانية.',
how: 'بيتصرف أحيانًا كموجة وأحيانًا كجسيمات صغيرة اسمها فوتونات. لما يخبط في حاجة ينعكس أو يمتص أو ينكسر، وده اللي بيخلينا نشوف الألوان والظلال.',
why: 'سرعته هي الحد الأقصى للسرعة في الكون حسب النسبية، وقياسها أساس في الفلك والاتصالات.',
ex: 'ضوء الشمس بياخد حوالي 8 دقائق عشان يوصلنا، فإحنا شايفين الشمس زي ما كانت من 8 دقائق.',
pros: [], cons: [] }
,{ k: ['صوت', 'سرعه الصوت', 'موجات صوتيه'], title: 'الصوت', s: 'فيزياء عامة',
core: 'الصوت اهتزازات بتنتقل في وسط زي الهواء أو الماء، وودنك بتترجمها لإحساس بالسمع.',
how: 'لما حاجة تهتز، تزق جزيئات الهواء حوالينها فتعمل موجات ضغط. سرعته في الهواء حوالي 343 متر في الثانية، وأسرع في الماء والمواد الصلبة، ومبينتقلش في الفراغ.',
why: 'فهمه أساس الموسيقى والاتصالات والسونار والفحص بالموجات فوق الصوتية.',
ex: 'عشان كده بتشوف البرق قبل ما تسمع الرعد: الضوء أسرع بكتير.',
pros: [], cons: [] }
,{ k: ['ذره', 'الذره', 'الكترون', 'نواه'], title: 'الذرة', s: 'كيمياء وفيزياء عامة',
core: 'الذرة هي أصغر وحدة من العنصر بتحتفظ بخصائصه، وبتتكون من نواة فيها بروتونات ونيوترونات وحولها إلكترونات.',
how: 'عدد البروتونات بيحدد العنصر: بروتون واحد هيدروجين، و8 أكسجين. الإلكترونات هي اللي بتعمل الروابط الكيميائية بين الذرات فتتكون الجزيئات والمواد.',
why: 'كل حاجة حوالينا، من الماء لجسمنا، مبنية من ذرات مرتبة بطرق مختلفة.',
ex: 'زي حروف الأبجدية: عناصر قليلة نسبيًا بتعمل كلمات ومواد لا نهائية.',
pros: [], cons: [] }
,{ k: ['جينات', 'حمض نووي', 'dna', 'وراثه'], title: 'الجينات والحمض النووي', s: 'علم أحياء عام',
core: 'الحمض النووي DNA هو كتاب التعليمات الوراثية جوه خلاياك، والجينات فصول منه بتحدد صفات وبروتينات جسمك.',
how: 'التعليمات مكتوبة بأربعة حروف كيميائية، والخلية بتقراها وتبني بروتينات. اختلافات صغيرة في النص ده بتفسر فروق بين البشر وقابلية لأمراض معينة.',
why: 'فهمه فتح باب الطب الشخصي وتشخيص أمراض وراثية بدقة.',
ex: 'زي وصفة طبخ ضخمة: تغيير حرف واحد ممكن يغير الطبق كله أو ميفرقش خالص.',
pros: [], cons: [] }
,{ k: ['مطر', 'دوره الماء', 'دوره المياه'], title: 'دورة الماء والمطر', s: 'الإدارة الأمريكية للمحيطات والغلاف الجوي NOAA',
core: 'المطر جزء من دورة الماء: تبخر من البحار والأرض، تكاثف في السحاب، هطول، ثم تجميع وتكرار.',
how: 'الشمس تبخر الماء، يصعد ويبرد فيتكاثف حوالين ذرات غبار صغيرة ويعمل سحاب. لما قطرات السحاب تكبر وتتقل، الجاذبية تنزلها مطر.',
why: 'الدورة دي بتوزع الماء العذب على اليابسة وبتغذي الأنهار والزراعة.',
ex: 'الماء اللي بتشربه النهارده ممكن يكون مر على محيطات وغيوم مرات لا تحصى.',
pros: [], cons: [] }
,{ k: ['محيط', 'بحار', 'اعماق البحر'], title: 'المحيطات', s: 'الإدارة الأمريكية للمحيطات والغلاف الجوي NOAA',
core: 'المحيطات بتغطي حوالي 71% من سطح الأرض، وهي منظم ضخم للمناخ ومخزن حرارة وكربون.',
how: 'تياراتها بتنقل حرارة من المناطق الاستوائية للقطبين، والعوالق النباتية فيها بتنتج جزء كبير من أكسجين الكوكب وبتمتص ثاني أكسيد الكربون.',
why: 'صحتها بتأثر في الطقس والغذاء والمناخ العالمي كله.',
ex: 'أعمق نقطة فيها، خندق ماريانا، أعمق من ارتفاع جبل إفرست.',
pros: [], cons: [] }
,{ k: ['تغذيه', 'اكل صحي', 'غذاء متوازن'], title: 'التغذية المتوازنة', s: 'منظمة الصحة العالمية — إرشادات عامة',
core: 'التغذية المتوازنة يعني جسمك ياخد طاقة وبروتين ودهون صحية وفيتامينات وألياف وماء بكميات تناسب احتياجك.',
how: 'طبق عملي: نصه خضار وفاكهة، ربعه بروتين، وربعه نشويات كاملة غالبًا، مع تقليل السكر والملح والأكل المصنع على قد ما تقدر.',
why: 'الأكل المتوازن بيحمي من أمراض القلب والسكري وبيحسن الطاقة والتركيز.',
ex: 'مش لازم تحرم نفسك، التوازن في الأسبوع كله أهم من وجبة واحدة.',
pros: [], cons: [] }
,{ k: ['رياضه', 'تمرين', 'لياقه بدنيه'], title: 'الرياضة واللياقة', s: 'منظمة الصحة العالمية — إرشادات عامة',
core: 'الرياضة المنتظمة بتقوي القلب والعضلات والعظام وبتحسن المزاج والنوم والتركيز.',
how: 'ابدأ بسيط واستمر: مشي سريع أغلب الأيام، وتمارين مقاومة مرتين أسبوعيًا، وزود الحمل بالتدريج مع راحة كفاية.',
why: 'الخمول عامل خطر لأمراض كتير، والحركة من أرخص وأقوى أدوات الوقاية.',
ex: '30 دقيقة مشي يوميًا بداية ممتازة لأغلب الناس الأصحاء.',
pros: ['صحة وطاقة ومزاج أفضل'], cons: ['الإفراط المفاجئ ممكن يسبب إصابات'] }
,{ k: ['كتابه', 'ازاي اكتب', 'مهاره الكتابه'], title: 'الكتابة', s: 'تربية عامة',
core: 'الكتابة الجيدة هي تفكير منظم على ورق: فكرة واضحة، ترتيب منطقي، وجمل بسيطة توصل المعنى.',
how: 'اكتب مسودة من غير ما تحاكم نفسك، بعدين راجع: احذف الحشو، قدم الأهم، واقرأ بصوت عالٍ عشان تسمع التعثر.',
why: 'الكتابة الواضحة بتقوي التفكير وبتفتح أبواب دراسة وشغل وتأثير.',
ex: 'زي بناء بيت: الفكرة أساس، والفقرات غرف، والمراجعة تشطيب.',
pros: [], cons: [] }
,{ k: ['قياده', 'قائد ناجح', 'اداره فريق'], title: 'القيادة', s: 'إدارة عامة',
core: 'القيادة هي تحريك ناس نحو هدف مشترك بثقة ووضوح، مش مجرد إصدار أوامر.',
how: 'القائد الجيد يوضح الهدف، يوزع الأدوار بعدل، يسمع، يدي تغذية راجعة محددة، ويتحمل مسؤولية النتيجة قدام فريقه.',
why: 'فرق كتير بتفشل مش لنقص مهارة لكن لغياب اتجاه وثقة.',
ex: 'زي كابتن سفينة: يعرف الوجهة ويخلي كل واحد عارف دوره وقت العاصفة.',
pros: [], cons: [] }
,{ k: ['تواصل', 'اتكلم مع الناس', 'مهارات اجتماعيه'], title: 'التواصل الفعال', s: 'علم نفس اجتماعي عام',
core: 'التواصل الفعال إن رسالتك توصل زي ما قصدتها، وإنك تفهم غيرك زي ما قصد هو.',
how: 'اسمع للآخر من غير مقاطعة، لخص اللي فهمته واسأل لو صح، اتكلم عن شعورك واحتياجك بدل الاتهام، واختار الوقت المناسب.',
why: 'أغلب الخلافات بتكبر من سوء فهم، مش من اختلاف حقيقي.',
ex: '«أنا بقلق لما تتأخر» أوضح وأهدى من «إنت دايمًا مهمل».',
pros: [], cons: [] }
,{ k: ['امن سيبراني', 'حمايه الحسابات', 'اختراق'], title: 'الأمن السيبراني', s: 'إرشادات أمان رقمي عامة',
core: 'الأمن السيبراني هو حماية حساباتك وأجهزتك وبياناتك من الاختراق والسرقة والابتزاز.',
how: 'كلمات مرور طويلة مختلفة لكل حساب، مصادقة ثنائية، تحديثات مستمرة، وحذر من الروابط والرسائل المستعجلة اللي بتطلب بياناتك.',
why: 'أغلب الاختراقات بتبدأ بخدعة بشرية بسيطة، مش بعبقرية تقنية.',
ex: 'المصادقة الثنائية زي قفل تاني على باب بيتك.',
pros: [], cons: [] }
,{ k: ['سحابه', 'حوسبه سحابيه', 'تخزين سحابي'], title: 'الحوسبة السحابية', s: 'علوم حاسوب عامة',
core: 'السحابة يعني تستخدم كمبيوترات وخدمات شركات عبر الإنترنت بدل ما تشتري وتدير أجهزة بنفسك.',
how: 'ملفاتك وتطبيقاتك بتتخزن على خوادم بعيدة وتوصلها من أي جهاز، والشركة مسؤولة عن الصيانة والنسخ الاحتياطي غالبًا.',
why: 'بتدي مرونة وتكلفة حسب الاستخدام، لكنها بتعتمد على الإنترنت وثقتك في مقدم الخدمة.',
ex: 'زي ما تأجر مخزن آمن بدل ما تبني مخزن في بيتك.',
pros: ['وصول من أي مكان وتوسع سهل'], cons: ['اعتماد على الإنترنت والخصوصية'] }
,{ k: ['طائره', 'طيران', 'ازاي الطياره بتطير'], title: 'كيف تطير الطائرة', s: 'هندسة طيران عامة',
core: 'الطائرة بتطير لأن جناحها بيولد قوة رفع لفوق أكبر من وزنها لما الهواء يعدي عليه بسرعة كافية.',
how: 'شكل الجناح وسرعة الطائرة بيخلوا ضغط الهواء تحت الجناح أعلى من فوقه، فيدفعها لفوق. المحركات بتوفر السرعة، والأسطح المتحركة بتوجهها.',
why: 'فهم الرفع والدفع والمقاومة والوزن هو أساس تصميم أي طائرة آمنة.',
ex: 'طلع إيدك من شباك عربية ماشية بسرعة وميلها، هتحس الهواء بيرفعها.',
pros: [], cons: [] }
,{ k: ['محرك', 'محرك السياره', 'عربيه بتشتغل'], title: 'محرك السيارة', s: 'هندسة ميكانيكية عامة',
core: 'محرك الاحتراق بيحول طاقة الوقود لحركة عن طريق حرق خليط وقود وهواء جوه أسطوانات.',
how: 'مكبس ينضغط، شرارة تشعل الخليط، الانفجار الصغير يزق المكبس لتحت، والحركة دي بتتحول لدوران ينقل للعجلات عبر ناقل الحركة.',
why: 'فهمه بيساعدك في الصيانة وتوفير الوقود وتشخيص الأعطال البسيطة.',
ex: 'آلاف الانفجارات الصغيرة المتحكم فيها كل دقيقة بتحرك العربية.',
pros: [], cons: [] }
,{ k: ['تلوث', 'بلاستيك', 'بيئه'], title: 'التلوث والبيئة', s: 'برنامج الأمم المتحدة للبيئة — شرح عام',
core: 'التلوث هو إدخال مواد ضارة للهواء أو الماء أو التربة بكمية تضر الصحة والكائنات الحية.',
how: 'مصادره حرق الوقود والمصانع والمخلفات والبلاستيك أحادي الاستخدام. تقليله بيبدأ من ترشيد الاستهلاك وإعادة الاستخدام والتدوير والطاقة النظيفة.',
why: 'الهواء والماء النظيفين أساس الصحة والغذاء والمناخ المستقر.',
ex: 'كيس بلاستيك بيستخدم دقائق وممكن يفضل في البيئة مئات السنين.',
pros: [], cons: [] }
,{ k: ['طاقه متجدده', 'رياح شمسيه', 'طاقه الرياح'], title: 'الطاقة المتجددة', s: 'الوكالة الدولية للطاقة المتجددة IRENA',
core: 'الطاقة المتجددة جاية من مصادر بتتجدد طبيعيًا زي الشمس والرياح والماء وحرارة الأرض.',
how: 'ألواح شمسية تحول الضوء لكهرباء، وتوربينات رياح تحول حركة الهواء لدوران وكهرباء، وسدود تستغل قوة الماء.',
why: 'بتقلل انبعاثات الكربون واعتمادنا على وقود بينفد وأسعاره متقلبة.',
ex: 'كل ساعة الشمس بتبعت للأرض طاقة تكفي احتياجات البشر فترة طويلة لو عرفنا نلتقطها.',
pros: ['نظيفة ومصدرها لا ينفد'], cons: ['متقطعة حسب الطقس ومحتاجة تخزين'] }
,{ k: ['نهر النيل', 'النيل'], title: 'نهر النيل', s: 'جغرافيا عامة',
core: 'النيل من أطول أنهار العالم، حوالي 6650 كم، وبيمر بدول كتير لحد ما يصب في البحر المتوسط عند دلتا مصر.',
how: 'رافداه الأساسيان النيل الأبيض من بحيرة فيكتوريا والنيل الأزرق من إثيوبيا، وبيتقابلوا في الخرطوم. فيضانه السنوي تاريخيًا كان بيجيب طمي خصب لزراعة مصر.',
why: 'هو شريان حياة مصر: ماء شرب وزراعة وكهرباء من السد العالي ونقل وسياحة.',
ex: 'حضارة الفراعنة قامت على ضفافه لأن الزراعة المستقرة عملت فائض غذاء ودولة.',
pros: [], cons: [] }
,{ k: ['اهرامات', 'أهرامات', 'هرم خوفو'], title: 'أهرامات الجيزة', s: 'موسوعات تاريخية عامة',
core: 'أهرامات الجيزة مقابر ملكية ضخمة بناها المصريون القدماء من أكتر من 4500 سنة، وأكبرها هرم خوفو.',
how: 'اتبنوا بكتل حجرية ضخمة اتنقلت واترفعت بمنحدرات وتنظيم عمال هائل، واتظبطت اتجاهاتهم بدقة فلكية مدهشة على الجهات الأصلية.',
why: 'هم دليل على هندسة وإدارة ومعرفة فلكية متقدمة جدًا في زمنهم، ولسه من أعظم آثار العالم.',
ex: 'هرم خوفو كان أطول بناء صنعه الإنسان لآلاف السنين.',
pros: [], cons: [] }
,{ k: ['سينما', 'صناعه الافلام', 'فيلم سينمائي'], title: 'السينما', s: 'فنون عامة',
core: 'السينما فن بيحكي قصة بصور متحركة وصوت، وبيجمع كتابة وتمثيل وتصوير ومونتاج وموسيقى.',
how: 'السيناريو بيتحول لمشاهد مصورة بلقطات وزوايا مختلفة، والمونتاج بيرتبها وبيتحكم في الإيقاع والمشاعر، والصوت والموسيقى بيكملوا الإحساس.',
why: 'قوتها إنها بتخليك تعيش حياة ناس تانية وتشوف عوالم مستحيلة في ساعتين.',
ex: 'لقطة قريبة على وش ممثل ممكن تقول مشاعر أكتر من صفحة حوار.',
pros: ['تأثير عاطفي وثقافي واسع'], cons: ['صناعتها مكلفة ومعقدة'] }
,{ k: ['موسيقى', 'الموسيقى'], title: 'الموسيقى', s: 'فنون عامة',
core: 'الموسيقى تنظيم أصوات في لحن وإيقاع وهارموني بيأثر على المشاعر والذاكرة.',
how: 'النغمات بتتردد بترددات معينة، والإيقاع بينظم الزمن، وتكرار الجمل اللحنية بيخلي المخ يتوقع ويستمتع بالمفاجأة الصغيرة.',
why: 'بتساعد على التركيز عند ناس، وتخفيف توتر، وربط ذكريات ومشاعر ببعض.',
ex: 'أغنية قديمة ممكن ترجعك لذكرى كاملة في ثواني.',
pros: [], cons: [] }
,{ k: ['تصوير فوتوغرافي', 'التصوير', 'ازاي اصور'], title: 'التصوير الفوتوغرافي', s: 'فنون بصرية عامة',
core: 'التصوير رسم بالضوء: عدسة بتجمع الضوء وحساس أو فيلم بيسجله صورة.',
how: 'الصورة الحلوة توازن بين ضوء وتكوين ولحظة: قرب من موضوعك، خلي الخلفية بسيطة، واستغل ضوء الصبح أو قبل الغروب الناعم، وراعي قاعدة الأثلاث.',
why: 'الصورة بتوثق ذكريات وبتحكي قصة أسرع من الكلام أحيانًا.',
ex: 'نفس المكان وقت الضهر قاسي، وقبل الغروب بيبقى دهبي ودافي.',
pros: [], cons: [] }
,{ k: ['صناعه الفيديو', 'صناعة الفيديو', 'اعمل فيديو حلو', 'مونتاج'], title: 'صناعة الفيديو', s: 'إنتاج مرئي عام',
core: 'الفيديو الحلو فكرة واضحة ولقطات ثابتة وصوت نضيف ومونتاج بإيقاع ما يزهقش.',
how: 'ابدأ بهوك في أول ثواني، قسم المحتوى لمشاهد قصيرة، ثبت الكاميرا، قرب الميكروفون منك، وحط ترجمة، واقص أي صمت أو تكرار في المونتاج.',
why: 'الناس بتقرر تكمل أو تمشي في أول لحظات، فالبداية والصوت أهم من كاميرا غالية.',
ex: 'موبايل ثابت جنب شباك وصوت واضح بيغلب كاميرا احترافية مهزوزة.',
pros: [], cons: [] }
,{ k: ['قهوه', 'القهوة', 'كافيين'], title: 'القهوة والكافيين', s: 'إرشادات صحية عامة',
core: 'القهوة مشروب من حبوب محمصة، ومادتها المنبهة الكافيين بيقلل إحساس النعاس مؤقتًا.',
how: 'الكافيين بيحجب مستقبلات الأدينوسين في المخ، وهي المادة اللي بتتراكم وتزود النعاس، فيزيد اليقظة والتركيز عند أغلب الناس.',
why: 'الاعتدال مهم: زيادة الكافيين ممكن تعمل قلق وخفقان وأرق، خصوصًا قرب النوم.',
ex: 'فنجان الصبح بينشط، وفنجان قبل النوم ممكن يبوظ نومك.',
pros: ['يقظة وتركيز مؤقتان'], cons: ['أرق وقلق عند الإفراط'] }
,{ k: ['عسل', 'العسل'], title: 'العسل', s: 'علوم أغذية عامة',
core: 'العسل غذاء طبيعي بيصنعه النحل من رحيق الأزهار، وغالبه سكريات وماء قليل ومركبات نباتية.',
how: 'النحل بيجمع الرحيق ويبخر أغلب ميته ويخزنه في أقراص شمعية. قلة الماء والحموضة بتخليه يقاوم الفساد مدة طويلة.',
why: 'هو مصدر طاقة سريع وبيستخدم تقليديًا لتهدئة الكحة، لكنه سكر في النهاية فالاعتدال واجب، وممنوع للرضع أقل من سنة.',
ex: 'معلقة عسل في مشروب دافي بتهدي الحلق عند ناس كتير.',
pros: [], cons: [] }
,{ k: ['زيتون', 'زيت الزيتون'], title: 'الزيتون وزيته', s: 'علوم أغذية عامة',
core: 'الزيتون ثمرة شجرة متوسطية معمرة، وزيته غني بدهون أحادية غير مشبعة ومركبات مضادة للأكسدة.',
how: 'العصر على البارد بيحتفظ بنكهة ومركبات أكتر من التكرير. الشجرة بتتحمل جفاف وبتعيش مئات السنين.',
why: 'زيت الزيتون ركن في حمية البحر المتوسط المرتبطة بصحة قلب أفضل عند الاعتدال.',
ex: 'معلقة زيت زيتون على سلطة بتحسن امتصاص فيتامينات الخضار.',
pros: [], cons: [] }
,{ k: ['تمر', 'التمر', 'بلح'], title: 'التمر', s: 'علوم أغذية عامة',
core: 'التمر ثمرة نخلة غنية بسكر طبيعي وألياف وبوتاسيوم ومعادن.',
how: 'بيجفف طبيعيًا على النخلة أو بعد الحصاد، فبيتركز سكره وبيعيش مدة طويلة من غير تلاجة.',
why: 'طاقة سريعة وألياف تشبع، وعشان كده مناسب لكسر الصيام باعتدال.',
ex: 'تلات تمرات مع ماء بداية لطيفة للمعدة بعد صيام.',
pros: [], cons: [] }
,{ k: ['لغه عربيه', 'اللغة العربية', 'العربيه لغه'], title: 'اللغة العربية', s: 'لغويات عامة',
core: 'العربية لغة سامية بيتكلمها مئات الملايين، وجذور كلماتها غالبًا ثلاثية بتتولد منها عائلات معاني.',
how: 'من جذر ك-ت-ب يطلع كاتب وكتاب ومكتبة ومكتوب، ونظام صرفها بيخلي المعنى يتبني بأنماط منتظمة.',
why: 'هي لغة القرآن وتراث علمي وأدبي ضخم، ولهجاتها الحية غنية ومتنوعة من المغرب للخليج.',
ex: 'كلمة واحدة بجذرها ممكن تفهم عيلة كاملة من الكلمات.',
pros: [], cons: [] }
,{ k: ['ذاكره', 'الذاكرة', 'ازاي افتكر', 'تقويه الذاكره'], title: 'الذاكرة', s: 'علوم أعصاب عامة',
core: 'الذاكرة مش تسجيل فيديو؛ المخ بيخزن معاني وروابط وبيعاد بناء الذكرى كل مرة تفتكرها.',
how: 'الانتباه بوابة الذاكرة، والتكرار المتباعد والاسترجاع النشط والنوم الكافي بيحولوا المعلومة لذاكرة طويلة. ربط الجديد بصورة أو قصة بيقويه.',
why: 'فهمها بيخليك تذاكر أذكى: اختبر نفسك بدل إعادة القراءة بس.',
ex: 'تفتكر اسم شخص لو ربطته بصورة أو موقف مضحك أسرع من تكراره عشر مرات.',
pros: [], cons: [] }
,{ k: ['طاقه', 'الطاقة', 'حفظ الطاقه'], title: 'الطاقة', s: 'فيزياء عامة',
core: 'الطاقة هي القدرة على إحداث تغيير، وهي ما يحرك السيارات ويضيء البيوت ويدفئ أجسامنا.',
how: 'الطاقة لا تُخلق من العدم ولا تفنى، بل تتحول: كيميائية في الوقود إلى حرارة وحركة، وكهربائية إلى ضوء، وطاقة وضع في الماء المرتفع إلى كهرباء في السدود.',
why: 'فهم تحولاتها يفسر كل شيء من عمل المحرك إلى فاتورة الكهرباء وكفاءة الأجهزة.',
ex: 'المصباح يحول جزءًا من الكهرباء لضوء والباقي لحرارة، وكلما قل الضائع كان أكفأ.',
pros: [], cons: [] }
,{ k: ['زمن', 'الوقت في الفيزياء', 'طبيعه الزمن'], title: 'الزمن', s: 'فيزياء عامة',
core: 'الزمن هو ما تقيسه الساعات وتتغير به الأشياء، لكنه ليس ثابتًا مطلقًا كما نظن في حياتنا اليومية.',
how: 'النسبية تقول إن الزمن يمر أبطأ عند السرعات العالية جدًا أو الجاذبية الشديدة، والساعات الذرية قاست فروقًا صغيرة فعلية.',
why: 'هذا ليس خيالًا: أقمار GPS تصحح زمنها باستمرار وإلا أخطأت المواقع كيلومترات.',
ex: 'توأم يسافر بسرعة قريبة من الضوء يعود أصغر من أخيه الذي بقي على الأرض.',
pros: [], cons: [] }
,{ k: ['تفكير نقدي', 'التفكير النقدي', 'ازاي افكر صح'], title: 'التفكير النقدي', s: 'منطق وتربية عامة',
core: 'التفكير النقدي أن تفحص الفكرة قبل تصديقها: ما الدليل؟ ومن قال؟ وما البديل؟',
how: 'افصل الادعاء عن الدليل، وابحث عن مصدر مستقل، واسأل عن مصلحة الناشر، وقارن بما تعرفه، ولا تدع الغضب أو الخوف يقرر عنك.',
why: 'هو درعك ضد الشائعات والنصب والمعلومات المضللة في زمن السرعة.',
ex: 'خبر صادم بلا مصدر واضح: ابحث عنه في جهتين موثوقتين قبل مشاركته.',
pros: ['قرارات أهدأ وأدق'], cons: ['يحتاج وقتًا وصبرًا'] }
,{ k: ['حل المشكلات', 'ازاي احل مشكله', 'حل مشكله'], title: 'حل المشكلات', s: 'إدارة عامة',
core: 'المشكلة الكبيرة غالبًا مشكلات صغيرة متراكبة؛ تفكيكها أول خطوة لحلها.',
how: 'عرّف المشكلة بدقة، واجمع الحقائق، واسأل لماذا مرات حتى تصل للسبب، واقترح بدائل، وجرّب الأقرب، وراجع النتيجة وعدّل.',
why: 'المنهج يمنعك من علاج العرض وترك السبب يعيد المشكلة كل مرة.',
ex: 'تأخر دائم عن العمل: السبب قد يكون نومًا متأخرًا لا زحمة الطريق.',
pros: [], cons: [] }
,{ k: ['عادات', 'بناء عاده', 'ازاي ابني عاده'], title: 'بناء العادات', s: 'علم نفس سلوكي عام',
core: 'العادة سلوك يكرره المخ تلقائيًا بعد إشارة معينة لأنه وجد فيه مكافأة.',
how: 'ابدأ صغيرًا جدًا، واربط العادة بعادة ثابتة، واجعلها سهلة ومكافأتها فورية، وتتبع أيامك، ولا تكسر السلسلة يومين متتاليين.',
why: 'نتائج حياتنا الكبيرة غالبًا تراكم عادات صغيرة لا قرارات ضخمة نادرة.',
ex: 'صفحتان قراءة بعد الفجر يوميًا تصبحان كتبًا في السنة.',
pros: ['تقدم ثابت بلا مجهود إرادة كبير'], cons: ['العادات السيئة تتشكل بنفس الطريقة'] }
,{ k: ['اداره الوقت', 'تنظيم وقتي', 'الاولويات'], title: 'إدارة الوقت', s: 'إنتاجية عامة',
core: 'إدارة الوقت في الحقيقة إدارة أولويات وطاقة، لأن اليوم ثابت عند الجميع.',
how: 'اختر أهم ثلاث مهام، واعمل في جلسات مركزة قصيرة، وقل لا لما يسرق وقتك، واترك هامشًا للطوارئ، وراجع أسبوعك بصدق.',
why: 'من لا يختار أولوياته تختارها له الظروف والناس.',
ex: 'ساعة تركيز بلا هاتف تنجز أكثر من ثلاث ساعات متقطعة.',
pros: [], cons: [] }
,{ k: ['استثمار', 'الاستثمار', 'ازاي استثمر'], title: 'الاستثمار', s: 'ثقافة مالية عامة',
core: 'الاستثمار توظيف مال في أصل تتوقع نموه أو دخله مع الوقت، مقابل مخاطرة محسوبة.',
how: 'ابدأ بصندوق طوارئ وسداد ديون غالية، ثم نوّع استثماراتك، وافهم ما تشتريه، وفكر بسنوات لا أيام، واحذر وعود الربح المضمون السريع.',
why: 'التضخم يأكل قيمة المال الراكد، والاستثمار الحكيم يحاول تجاوزه على المدى الطويل.',
ex: 'مبلغ صغير شهريًا لسنوات قد يكبر بقوة العائد المركب، دون أي ضمان.',
pros: ['نمو محتمل يتجاوز التضخم'], cons: ['خسارة ممكنة وتقلب في القيمة'] }
,{ k: ['رياده اعمال', 'مشروع ناشئ', 'ستارت اب'], title: 'ريادة الأعمال', s: 'إدارة أعمال عامة',
core: 'ريادة الأعمال بناء مشروع يحل مشكلة حقيقية للناس مقابل قيمة، وسط مخاطرة وعدم يقين.',
how: 'ابدأ بمشكلة تلمسها، وكلم عملاء حقيقيين، وابنِ أصغر نسخة قابلة للبيع، وقس النتائج، وطوّر أو غيّر الاتجاه بناء على الأدلة لا العناد.',
why: 'أغلب المشاريع تفشل لأنها بنت منتجًا لا يحتاجه أحد، لا لأن الفكرة لم تكن ذكية.',
ex: 'بيع يدوي لعشرة عملاء أولًا أصدق من تطبيق كامل بلا مستخدمين.',
pros: ['استقلال وفرصة نمو كبيرة'], cons: ['مخاطرة وضغط وعدم استقرار'] }
,{ k: ['جهاز عصبي', 'الاعصاب', 'اشارات الاعصاب'], title: 'الجهاز العصبي', s: 'علم وظائف أعضاء عام',
core: 'الجهاز العصبي شبكة الاتصال والتحكم في الجسم، مركزه المخ والحبل الشوكي وتتفرع منه الأعصاب.',
how: 'الخلايا العصبية تنقل إشارات كهربائية وكيميائية بسرعة، فتصل إحساسات اللمس والبصر للمخ وتعود أوامر الحركة للعضلات في أجزاء من الثانية.',
why: 'هو ما يجعلك تفكر وتتحرك وتشعر وتتذكر وتتنفس دون تفكير واعٍ في كل مرة.',
ex: 'لمس شيء ساخن يسحب يدك قبل أن تفكر، بفعل منعكس عصبي سريع.',
pros: [], cons: [] }
,{ k: ['ضغط جوي', 'الضغط الجوي', 'ليه ودننا بتطقطق'], title: 'الضغط الجوي', s: 'فيزياء وطقس عام',
core: 'الضغط الجوي وزن عمود الهواء فوقنا، وهو كبير لكن أجسامنا متوازنة معه من الداخل.',
how: 'يقل الضغط كلما ارتفعنا لأن الهواء فوقنا أقل، وتغيراته تساعد على التنبؤ بالطقس: المنخفض غالبًا غيوم ومطر، والمرتفع غالبًا صفاء.',
why: 'به نفهم طقطقة الأذن في الطائرة والجبال، وحركة الرياح من الضغط العالي إلى المنخفض.',
ex: 'قارورة ماء فارغة تنكمش عند النزول من الجبل لاختلاف الضغط.',
pros: [], cons: [] }
,{ k: ['تاريخ', 'علم التاريخ', 'ليه ندرس التاريخ'], title: 'التاريخ', s: 'علوم إنسانية عامة',
core: 'التاريخ دراسة ماضي الإنسان بمصادر وأدلة، لا مجرد حكايات وأسماء وتواريخ.',
how: 'المؤرخ يقارن الوثائق والآثار والروايات، وينقد مصدر كل خبر ومصلحته، ثم يبني تفسيرًا قابلًا للمراجعة عند ظهور دليل جديد.',
why: 'من يفهم كيف وصلنا إلى هنا يقرأ الحاضر أعمق ويتجنب تكرار أخطاء مكلفة.',
ex: 'سقوط دول كثيرة بدأ بظلم وفساد قبل أن يبدأ بغزو خارجي.',
pros: ['وعي وهوية ودروس عملية'], cons: ['روايات منحازة تحتاج نقدًا'] }
,{ k: ['جغرافيا', 'علم الجغرافيا', 'الخرائط والجغرافيا'], title: 'الجغرافيا', s: 'علوم أرض عامة',
core: 'الجغرافيا دراسة الأرض وعلاقة الإنسان بالمكان: أين الأشياء؟ ولماذا هناك؟',
how: 'تربط الموقع بالمناخ والماء والتضاريس والموارد والسكان والتجارة، وتستخدم الخرائط والأقمار الصناعية ونظم المعلومات الجغرافية.',
why: 'بها نفهم لماذا تقوم المدن على الأنهار والسواحل، وأين تنجح الزراعة أو تهدد الفيضانات.',
ex: 'مصر حضارة نيل لأن الجغرافيا جعلت الماء والطمي في وادٍ ضيق وسط صحراء.',
pros: [], cons: [] }
,{ k: ['المجموعه الشمسيه', 'كم كوكب', 'عدد الكواكب', 'كواكب المجموعه الشمسيه'], title: 'المجموعة الشمسية', s: 'وكالة ناسا',
core: 'المجموعة الشمسية فيها 8 كواكب بتدور حوالين الشمس: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون.',
how: 'أول 4 كواكب صخرية صغيرة قريبة من الشمس، وآخر 4 عمالقة غازية وجليدية بعيدة. بلوتو بقى تصنيفه كوكب قزم من 2006.',
why: 'معرفة ترتيب الكواكب بتساعدنا نفهم مكان الأرض وحركة الفصول والكسوف والخسوف.',
ex: 'الأرض هي الكوكب التالت من الشمس، والمشتري أكبر كوكب فيها.',
pros: ['ترتيب واضح من الشمس'], cons: ['بلوتو مش ضمن الثمانية'] }
];
CONCEPTS.forEach(function (c) {
c._keys = c.k.map(function (k) { var nk = norm(k); return { nk: nk, toks: nk.split(' ').map(stem).filter(Boolean) }; });
});
function conceptMatch(t) {
var tToks = t.split(' ').map(stem);
var best = null, bestScore = 0;
CONCEPTS.forEach(function (c) {
c._keys.forEach(function (kk) {
var all = kk.toks.length && kk.toks.every(function (w) { return tToks.indexOf(w) !== -1; });
if (all && kk.nk.length > bestScore) { bestScore = kk.nk.length; best = c; }
});
});
return best;
}
function composeConcept(c, intent, session) {
var short = session && session.style === 'short';
var lines = [];
if (intent === 'proscons' || intent === 'benefits' || intent === 'cons') {
lines.push(c.core);
if (c.pros.length && intent !== 'cons') lines.push('✅ المميزات:\n' + c.pros.map(function (x) { return '• ' + x; }).join('\n'));
if (c.cons.length && intent !== 'benefits') lines.push('⚠️ العيوب:\n' + c.cons.map(function (x) { return '• ' + x; }).join('\n'));
if (!c.pros.length && !c.cons.length) lines.push(c.why);
lines.push(intent === 'benefits' ? 'الخلاصة: الفايدة الحقيقية بتظهر بالاستمرار، مش من مرة واحدة.' : 'الخلاصة: الصورة الكاملة بتتكون من المميزات والعيوب معًا، والحكم بيتوقف على ظروفك واستخدامك.');
} else if (intent === 'why') {
lines.push(c.core, 'الأسباب والآلية: ' + c.how, 'وده مهم لأن: ' + c.why, 'مثال يقربها: ' + c.ex);
} else if (intent === 'how') {
lines.push(c.core, 'بيحصل إزاي؟ ' + c.how, 'مثال: ' + c.ex);
} else if (intent === 'example') {
lines.push(c.core, 'مثال عملي: ' + c.ex, c.why);
} else if (intent === 'summary') {
lines.push(c.core + ' ' + c.why);
} else if (intent === 'types' || intent === 'effect') {
lines.push(c.core, c.how, 'والأثر الأهم: ' + c.why, 'مثال: ' + c.ex);
} else if (intent === 'advice') {
lines.push(c.core, c.how);
if (c.pros.length) lines.push('اللي يشجع: ' + c.pros.join('، ') + '.');
if (c.cons.length) lines.push('واللي تخلي بالك منه: ' + c.cons.join('، ') + '.');
lines.push('رأيي حبيبي ♥️: ' + c.why + ' جرّب باعتدال وقيس أثره عليك، وعدّل على أساس تجربتك.');
} else {
lines.push(c.core);
if (!short) lines.push(c.how, 'وأهمية ده: ' + c.why, 'مثال: ' + c.ex);
}
lines.push('(المصدر: ' + c.s + ')');
return lines.join('\n\n');
}
var dfCache = null, dfKB = null, kbIndexCache = null, kbIndexKB = null;
function kbIndex(KB) {
if (kbIndexCache && kbIndexKB === KB) return kbIndexCache;
var idx = KB.map(function (item) {
var keyText = norm((item.k || []).join(' '));
var keySet = {}, aSet = {};
tokens(keyText, true).forEach(function (w) { keySet[w] = 1; });
tokens(item.a + ' ' + (item.more || ''), true).forEach(function (w) { aSet[w] = 1; });
return { item: item, keyText: keyText, nks: (item.k || []).map(norm), keySet: keySet, aSet: aSet };
});
kbIndexCache = idx; kbIndexKB = KB;
return idx;
}
function docFreq(KB) {
if (dfCache && dfKB === KB) return dfCache;
var df = {};
KB.forEach(function (item) {
var seen = {};
tokens((item.k || []).join(' ') + ' ' + item.a, true).forEach(function (w) { seen[w] = 1; });
Object.keys(seen).forEach(function (w) { df[w] = (df[w] || 0) + 1; });
});
dfCache = df; dfKB = KB;
return df;
}
function retrieve(raw, KB) {
var t = norm(raw);
var topic = tokens(raw, false);
var q = expand(topic);
var df = docFreq(KB);
var scored = [];
kbIndex(KB).forEach(function (e) {
var item = e.item, keySet = e.keySet, aSet = e.aSet;
var score = 0, topicHit = 0, keyHit = 0;
e.nks.forEach(function (nk) {
if (nk.length > 3 && t.indexOf(nk) !== -1) score += 30 + nk.length;
});
topic.forEach(function (w) { if (keySet[w]) keyHit++; if (keySet[w] || aSet[w]) topicHit++; });
q.forEach(function (w) {
var idf = Math.log(1 + KB.length / (1 + (df[w] || 0)));
if (keySet[w]) score += 6 * idf;
else if (aSet[w]) score += 2.2 * idf;
});
if (score > 0) scored.push({ item: item, keyText: e.keyText, score: score, topicHit: topicHit, keyHit: keyHit });
});
scored.sort(function (a, b) { return b.score - a.score; });
return scored.filter(function (x) {
if (t.indexOf('عاصمه') !== -1 && x.keyText.indexOf('عاصمه') === -1) return false;
var ratio = topic.length ? x.topicHit / topic.length : 0;
if (topic.length >= 2 && x.keyHit === 0 && x.score < 80) return false;
if (topic.length >= 3 && ratio < 0.67 && x.score < 80) return false;
return x.score >= 26 || (x.topicHit >= 2 && x.score >= 14) ||
(x.topicHit >= 1 && x.score >= 20);
}).slice(0, 3);
}
function composeKB(hits, intent, session) {
var first = hits[0].item;
var short = session && session.style === 'short';
var lines = [first.a];
var extra = [];
if (first.more) extra.push(first.more);
hits.slice(1).filter(function (h) { return h.score >= hits[0].score * 0.55 && h.topicHit >= 1; }).forEach(function (h) {
if (h.item.a !== first.a && extra.join(' ').indexOf(h.item.a.slice(0, 30)) === -1) extra.push(h.item.a);
});
if (!short && extra.length) {
var label = intent === 'why' ? 'والسبب الأعمق: ' : intent === 'how' ? 'وإزاي ده بيحصل: ' : 'والصورة تكمل بكده: ';
lines.push(label + extra.slice(0, 2).join(' '));
}
if (intent === 'benefits' || intent === 'proscons') {
lines.push('يعني قيمته العملية بتظهر لما يرتبط بحياتك اليومية، وده اللي بيخليه يستاهل تعرفه.');
}
var sources = [];
hits.forEach(function (h) { if (sources.indexOf(h.item.s) === -1) sources.push(h.item.s); });
lines.push('(المصدر: ' + sources.slice(0, 2).join('، ') + ')');
if (!short) lines.push('تحب نكمل؟ «وإيه كمان؟» أو «هات مثال» أو «اشرح ببساطة»');
return lines.join('\n\n');
}
function conceptMatches(t) {
var tToks = [];
t.split(' ').forEach(function (w) {
tToks.push(stem(w));
if (w.length > 2 && w.charAt(0) === 'و') tToks.push(stem(w.slice(1)));
if (w.length > 4 && w.indexOf('وال') === 0) tToks.push(stem(w.slice(1)));
});
var found = [];
CONCEPTS.forEach(function (c) {
var best = 0, bestToks = [];
c._keys.forEach(function (kk) {
if (kk.toks.length && kk.toks.every(function (w) { return tToks.indexOf(w) !== -1; }) && kk.nk.length > best) { best = kk.nk.length; bestToks = kk.toks; }
});
if (best) { var pos = 999;
for (var pi = 0; pi < tToks.length; pi++) {
if (tToks[pi] !== bestToks[0]) continue;
if (bestToks.length === 1 && tToks[pi + 1] === 'شمسي') continue;
var near = bestToks.every(function (w) { return tToks.slice(pi, pi + bestToks.length + 1).indexOf(w) !== -1; });
if (near) { pos = pi; break; }
}
if (pos === 999) bestToks.forEach(function (w) { var pj = tToks.indexOf(w); if (pj !== -1 && pj < pos) pos = pj; });
found.push({ c: c, score: best, toks: bestToks, pos: pos }); }
});
found.sort(function (a, b) { return b.score - a.score; });
found = found.filter(function (x, i) {
var occurrences = tToks.filter(function (w) { return w === x.toks[0]; }).length;
if (occurrences > 1) return true; 
return !found.some(function (y, j) {
return j !== i && y.toks.length > x.toks.length &&
x.toks.every(function (w) { return y.toks.indexOf(w) !== -1; });
});
});
found.sort(function (a, b) { return a.pos - b.pos || b.score - a.score; });
return found.map(function (x) { return x.c; });
}
function followUpConcept(raw, session) {
if (!session || !session.lastConcept) return null;
var t = norm(raw);
if (t.split(' ').length > 7) return null;
var c = null;
CONCEPTS.forEach(function (x) { if (x.title === session.lastConcept) c = x; });
if (!c) return null;
if (has(t, ['هات مثال', 'مثال تاني', 'مثال اخر', 'اديني مثال'])) {
return 'مثال على ' + c.title + ': ' + c.ex + '\n\nوأهمية ده: ' + c.why + '\n(المصدر: ' + c.s + ')';
}
if (has(t, ['ليه مهم', 'اهميته', 'فايدته', 'ليه يهمني'])) {
return 'أهمية ' + c.title + ': ' + c.why + '\n\n' + c.core + '\n(المصدر: ' + c.s + ')';
}
if (has(t, ['وايه كمان', 'ايه كمان', 'كمل', 'زودني', 'تفاصيل اكتر', 'اشرح اكتر'])) {
session.conceptDepth = (session.conceptDepth || 0) + 1;
var parts = ['نكمل في ' + c.title + ' حبيبي ♥️:', 'إزاي بيحصل: ' + c.how, 'ليه مهم: ' + c.why, 'مثال يقربها: ' + c.ex];
var idx = Math.min(session.conceptDepth, 3);
return parts[0] + '\n' + parts[idx] + (idx < 3 ? '\nقول «وإيه كمان؟» وأكمل لك.' : '\nدي الصورة الكاملة عندي، تحب مثال تاني ولا موضوع جديد؟') + '\n(المصدر: ' + c.s + ')';
}
if (has(t, ['بسطها', 'اشرح ببساطه', 'مش فاهم', 'يعني ايه ده'])) {
return 'ببساطة حبيبي ♥️: ' + c.core + '\nزي كده: ' + c.ex;
}
return null;
}
function answer(raw, ctx, session) {
var t = norm(raw);
if (!t || !ctx || !ctx.KB) return null;
if (has(t, ['ابحث', 'دور على', 'دور علي', 'فتش', 'على الانترنت', 'على النت', 'في ويكيبيديا'])) return null;
var intent = intentOf(t);
if (has(t, ['مصدر المعلومه', 'ايه مصدرك', 'مصدرك ايه', 'جبت الكلام ده منين', 'جبتها منين', 'ايه دليلك']) && t.split(' ').length <= 8) {
if (session && session.lastKB) return { reply: 'مصدر آخر معلومة حبيبي ♥️: ' + session.lastKB.s + '.\nالمعلومة: ' + session.lastKB.a, answered: true, needsLive: false, intent: 'source', source: 'mind-source' };
return { reply: 'كل معلومة موثقة عندي مربوطة بمصدرها بصيغة «(المصدر: ...)» حبيبي ♥️ اسألني معلومة محددة وبعدها «إيه مصدر المعلومة دي؟» وأقولك مصدرها بالاسم.', answered: true, needsLive: false, intent: 'source', source: 'mind-source' };
}
var fu = followUpConcept(raw, session);
if (fu) return { reply: fu, answered: true, needsLive: false, intent: 'followup', source: 'mind-followup' };
var factualQ = has(t, ['مين', 'من هو', 'من هي', 'اول واحد', 'أول', 'متى', 'امتى', 'كم', 'كام', 'عاصمه', 'مسافه', 'طول', 'ارتفاع']);
var matches = conceptMatches(t);
if (factualQ) matches = matches.filter(function (c) { return c.title === 'المجموعة الشمسية'; });
if (matches.length >= 2 && (intent === 'compare' || / و|وكمان|وبعدين/.test(t))) {
var a = matches[0], b = matches[1];
if (session) { session.lastTopic = b.title; session.lastConcept = b.title; session.conceptDepth = 0; }
var head = intent === 'compare' ? 'الفرق بين ' + a.title + ' و' + b.title + ' حبيبي ♥️:' : 'هجاوبك على الجزأين من معرفتي حبيبي ♥️:';
var body = head + '\n\n1) ' + a.title + ': ' + a.core + ' ' + a.how +
'\n\n2) ' + b.title + ': ' + b.core + ' ' + b.how +
'\n\nالخلاصة: ' + a.why + ' أما ' + b.title + ' فأهميته: ' + b.why +
'\n(المصدر: ' + a.s + '، ' + b.s + ')';
return { reply: body, answered: true, needsLive: false, intent: intent, source: 'mind-compound' };
}
var concept = matches[0] || null;
if (concept) {
if (session) { session.lastTopic = concept.title; session.lastConcept = concept.title; session.conceptDepth = 0; session.lastKB = null; }
var replyText = composeConcept(concept, intent, session);
if (has(t, ['يفيدني', 'استخدمه', 'استفيد', 'في شغلي', 'في حياتي'])) {
var jobBit = session && session.job ? ' وبما إنك بتشتغل ' + session.job + '، جرّبه في مهمة صغيرة من شغلك الأول وقيس الوقت اللي وفره.' : ' جرّبه في مهمة صغيرة من يومك الأول وقيس أثره قبل ما تعتمد عليه في الكبير.';
replyText = replyText.replace(/\n\(المصدر:/, '\n\nإزاي يفيدك عمليًا: ابدأ بخطوة واحدة صغيرة، وراجع النتيجة بنفسك لأن أي أداة ممكن تغلط.' + jobBit + '\n(المصدر:');
}
return { reply: replyText, answered: true, needsLive: false, intent: intent, source: 'mind-concept' };
}
var hits = retrieve(raw, ctx.KB);
if (hits.length) {
if (session) { session.lastKB = hits[0].item; session.lastConcept = null; session.lastTopic = (hits[0].item.k || [])[0] || session.lastTopic; }
return { reply: composeKB(hits, intent, session), answered: true, needsLive: false, intent: intent, source: 'mind-kb', factsUsed: hits.length };
}
return null;
}
function needsLive(raw, localAnswered) {
if (localAnswered) return false;
var t = norm(raw);
if (has(t, ['ابحث', 'دور على', 'فتش', 'على الانترنت', 'على النت', 'ويكيبيديا'])) return true;
if (isFresh(t)) return true;
return true; 
}
var FALSE_CLAIMS = [
{ k: ['الارض مسطحه', 'الأرض مسطحة'], fix: 'الأرض كروية تقريبًا (مفلطحة قليلًا عند القطبين)، وده مثبت بالصور من الفضاء وقياسات الجاذبية والملاحة.', s: 'وكالة ناسا' },
{ k: ['الارض بيضه', 'الارض بيضاويه', 'الارض بيضويه', 'شكل الارض بيضاوي', 'الارض علي شكل بيضه', 'الارض شكل البيضه', 'الارض زي البيضه'], fix: 'الأرض شبه كروية مفلطحة قليلًا عند القطبين ومنتفخة عند خط الاستواء، وليست بيضاوية كالبيضة؛ قطرها الاستوائي أكبر من قطرها القطبي بحوالي 43 كيلومترًا بس، وهو فرق صغير جدًا بالنسبة لحجمها.', s: 'وكالة ناسا' },
{ k: ['الارض مربعه', 'الارض مثلثه', 'الارض مستطيله', 'شكل الارض مربع'], fix: 'الأرض شبه كروية مفلطحة قليلًا عند القطبين، وليست مربعة ولا مثلثة؛ وده مثبت بالصور من الفضاء وقياسات الجاذبية والملاحة.', s: 'وكالة ناسا' },
{ k: ['القمر مربع', 'القمر مثلث', 'القمر مستطيل'], fix: 'القمر شبه كروي، واللي بيتغير هو الجزء المضيء منه اللي بنشوفه من الأرض، مش شكله نفسه.', s: 'وكالة ناسا' },
{ k: ['الشمس بارده', 'الشمس ساقعه', 'الشمس مثلجه'], fix: 'الشمس نجم حار جدًا؛ حرارة سطحها حوالي 5500 درجة مئوية، وقلبها ملايين الدرجات.', s: 'وكالة ناسا' },
{ k: ['الشمس بتلف حول الارض', 'الشمس تدور حول الأرض', 'الشمس تلف حوالين الارض', 'الشمس بتلف حوالين الارض', 'الشمس بتدور حوالين الارض', 'الشمس تدور حوالين الارض', 'الشمس تلف حول الارض'], fix: 'الأرض هي اللي بتلف حوالين الشمس في سنة، وبتدور حوالين نفسها في يوم.', s: 'وكالة ناسا' },
{ k: ['القمر مصنوع من جبن', 'القمر جبن'], fix: 'القمر جسم صخري، وسطحه تراب وصخور، وزارته مركبات وبشر.', s: 'وكالة ناسا' },
{ k: ['الماء بيغلي عند 50', 'الماء يغلي عند 50', 'غليان الماء 50'], fix: 'الماء بيغلي عند 100 درجة مئوية عند مستوى سطح البحر.', s: 'فيزياء عامة' },
{ k: ['بنستخدم 10% من مخنا', 'نستخدم 10% من الدماغ', 'عشره في الميه من المخ'], fix: 'بنستخدم أجزاء المخ كلها تقريبًا على مدار اليوم، وخرافة الـ10% مالهاش أساس علمي.', s: 'علوم أعصاب عامة' },
{ k: ['الخفافيش عمياء', 'الخفاش اعمى'], fix: 'الخفافيش بتشوف، وكمان بتستخدم صدى الصوت لتحديد المواقع في الضلمة.', s: 'علم أحياء عام' },
{ k: ['البرق ما بيضربش مرتين', 'البرق لا يضرب مرتين'], fix: 'البرق ممكن يضرب نفس المكان مرات كتير، خصوصًا المباني العالية.', s: 'الإدارة الأمريكية للمحيطات والغلاف الجوي NOAA' },
{ k: ['عاصمه فرنسا لندن'], fix: 'عاصمة فرنسا باريس، ولندن عاصمة بريطانيا.', s: 'جغرافيا عامة' },
{ k: ['عاصمه مصر اسكندريه', 'عاصمه مصر الاسكندريه', 'عاصمه مصر الجيزه'], fix: 'عاصمة مصر القاهرة.', s: 'الهيئة العامة للاستعلامات المصرية' },
{ k: ['النيل في اسيا', 'نهر النيل في اوروبا'], fix: 'نهر النيل في أفريقيا وبيصب في البحر المتوسط عند مصر.', s: 'موسوعات جغرافية عامة' },
{ k: ['الاهرامات في امريكا', 'الاهرامات بناها الفضائيين', 'الفضائيين بنوا الاهرامات'], fix: 'الأهرامات في الجيزة بمصر وبناها المصريون القدماء، وعندنا أدلة أثرية على العمال والأدوات والتنظيم.', s: 'وزارة السياحة والآثار المصرية' },
{ k: ['التدخين مفيد للصحه', 'التدخين صحي'], fix: 'التدخين مضر جدًا وسبب رئيسي لأمراض القلب والرئة وسرطانات كتير.', s: 'منظمة الصحة العالمية' },
{ k: ['الانسان اصله قرد', 'اصل الانسان قرد'], fix: 'العلم بيقول إن الإنسان والقردة الحديثة لهم سلف مشترك قديم، مش إن الإنسان جه من قرد حديث.', s: 'علم أحياء تطوري عام' },
{ k: ['سور الصين بيبان من الفضاء', 'سور الصين يرى من القمر'], fix: 'سور الصين مش بيبان بالعين المجردة من القمر، وصعب جدًا من مدار أرضي منخفض.', s: 'وكالة ناسا' },
{ k: ['اللقاحات بتسبب توحد', 'اللقاح بيسبب توحد', 'التطعيم بيسبب توحد', 'لقاحات تسبب التوحد'], fix: 'دراسات ضخمة على ملايين الأطفال ملقتش علاقة سببية بين اللقاحات والتوحد، والدراسة القديمة اللي ادعت ده اتسحبت لعيوب جسيمة وتضارب مصالح.', s: 'منظمة الصحة العالمية' },
{ k: ['الهبوط على القمر كذبه', 'الهبوط على القمر مفبرك', 'محدش راح القمر'], fix: 'هبوط البشر على القمر موثق بعينات صخور وأجهزة قياس لسه على سطحه وتتبع مستقل من دول تانية.', s: 'وكالة ناسا' },
{ k: ['الماء بيجمد عند 10', 'الماء يتجمد عند 10', 'تجمد الماء 10 درجات'], fix: 'الماء النقي بيجمد عند صفر درجة مئوية عند الضغط الجوي العادي.', s: 'فيزياء عامة' },
{ k: ['السمكه الذهبيه ذاكرتها 3 ثواني', 'ذاكره السمك 3 ثواني'], fix: 'السمك الذهبي بيفتكر أسابيع وشهور وبيتعلم أنماط، وخرافة الثلاث ثواني مش صح.', s: 'علم أحياء عام' },
{ k: ['الثيران بتكره الاحمر', 'الثور بيهيج من اللون الاحمر'], fix: 'الثيران مبتشوفش الأحمر مميز أصلًا؛ اللي بيهيجها حركة القماش، مش لونه.', s: 'علم أحياء عام' },
{ k: ['الحلاقه بتخلي الشعر اتقل', 'الحلاقة تكثف الشعر'], fix: 'الحلاقة بتقص الشعر من السطح ومبتغيرش سمكه ولا سرعة نموه؛ الإحساس بالخشونة سببه طرف الشعرة المقصوص.', s: 'أمراض جلدية عامة' },
{ k: ['فرقعه الصوابع بتجيب التهاب مفاصل', 'طقطقه الاصابع تسبب التهاب'], fix: 'دراسات ملقتش علاقة بين فرقعة الأصابع والتهاب المفاصل.', s: 'طب عام' },
{ k: ['اللبان بيقعد 7 سنين في المعده', 'العلكه تبقى سبع سنوات'], fix: 'اللبان مش بيتهضم لكنه بيعدي في الجهاز الهضمي ويخرج طبيعي، ومبيقعدش سبع سنين.', s: 'طب عام' },
{ k: ['اينشتاين كان فاشل في الرياضيات', 'اينشتاين سقط في الرياضيات'], fix: 'أينشتاين كان متفوق في الرياضيات والفيزياء من صغره، والخرافة جاية من فهم غلط لتغير نظام الدرجات.', s: 'سير علماء عامة' },
{ k: ['نابليون كان قصير جدا', 'نابليون قصير القامه'], fix: 'طول نابليون كان قريب من متوسط رجالة عصره، والخرافة جاية من اختلاف وحدات القياس الفرنسية والإنجليزية.', s: 'تاريخ عام' },
{ k: ['الفايكنج كانوا بيلبسوا خوذ بقرون', 'خوذ الفايكنج بقرون'], fix: 'مفيش دليل أثري إن الفايكنج لبسوا خوذ بقرون في المعارك؛ الصورة دي من مسرح ورسوم القرن التاسع عشر.', s: 'تاريخ عام' },
{ k: ['الارض في مركز الكون', 'الارض مركز الكون'], fix: 'الأرض كوكب بيدور حوالين الشمس في مجرة درب التبانة، ومفيش مركز مميز للكون بالمعنى ده.', s: 'وكالة ناسا' },
{ k: ['الشمس اصغر من الارض', 'الشمس اصغر من القمر'], fix: 'الشمس أضخم من الأرض بحوالي 109 مرة في القطر، وبتساع حوالي مليون أرض.', s: 'وكالة ناسا' },
{ k: ['الانسان بيتنفس من جلده', 'بنتنفس من الجلد'], fix: 'التنفس الأساسي عند الإنسان من الرئتين، والجلد مش بيقوم بدور التنفس ده.', s: 'علم وظائف أعضاء عام' }
];
function personalClaim(t) {
return has(t, ['اسمي', 'اخويا', 'اختي', 'امي', 'ابويا', 'مدينتي', 'مشروعي', 'بحب', 'بكره', 'لوني', 'اكلتي', 'هوايتي', 'عمري', 'ساكن', 'عايش', 'شغلي', 'وظيفتي', 'قناتي', 'صاحبي']);
}
function truthGuard(raw, ctx, session) {
var t = norm(raw);
if (!t) return null;
if (has(t, ['اكتب قصه', 'قصه عن', 'تخيل', 'لو كان', 'ماذا لو'])) return null;
var isQuestion = /[؟?]\s*$/.test(String(raw).trim());
for (var i = 0; i < FALSE_CLAIMS.length; i++) {
var f = FALSE_CLAIMS[i];
if (f.k.some(function (k) { return t.indexOf(norm(k)) !== -1; })) {
return { reply: 'استنى حبيبي ♥️، ده عكس المعلومة الموثقة عندي، فمش هصدقه ولا هحفظه كحقيقة.\nالصح: ' + f.fix + '\n(المصدر: ' + f.s + ')\nلو عندك مصدر أقوى هاته ونراجعه مع بعض.', answered: true, needsLive: false, source: 'truth-guard' };
}
}
var mm = String(raw).match(/(\d+(?:\.\d+)?)\s*([+\-×x*\/÷])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/);
if (mm) {
var a = parseFloat(mm[1]), b = parseFloat(mm[3]), claimed = parseFloat(mm[4]), real = null;
if (mm[2] === '+') real = a + b; else if (mm[2] === '-') real = a - b;
else if (mm[2] === '/' || mm[2] === '÷') real = b ? a / b : null; else real = a * b;
if (real !== null && Math.abs(real - claimed) > 1e-9) {
return { reply: 'استنى حبيبي ♥️، دي غلطة حسابية ومش هحفظها: ' + a + ' ' + mm[2] + ' ' + b + ' = ' + real + ' مش ' + claimed + '.', answered: true, needsLive: false, source: 'truth-guard' };
}
return null;
}
if (isQuestion && !has(t, ['افتكر ان', 'احفظ ان', 'خليك فاكر'])) return null;
var m = String(raw).match(/(?:افتكر|احفظ|خليك فاكر)\s+(?:ان|إن|أن)\s+(.+)/);
if (m) {
var claim = m[1].trim();
if (personalClaim(norm(claim))) return null; 
var hits = ctx && ctx.KB ? retrieve(claim, ctx.KB) : [];
if (hits.length) {
return { reply: 'دي معلومة عامة، فمش هحفظها ككلامك؛ هقارنها بمعرفتي الموثقة: ' + hits[0].item.a + '\n(المصدر: ' + hits[0].item.s + ')\nلو قصدك نفس المعنى فهي عندي أصلًا بدليلها.', answered: true, needsLive: false, source: 'truth-guard' };
}
return { reply: 'دي معلومة عامة وأنا مش متأكد منها من معرفتي الموثقة، فمش هحفظها كحقيقة ولا هصدقها لمجرد إنها اتقالت.\nلو هي حاجة شخصية عنك قولي «افتكر إن مشروعي/مدينتي...» وأحفظها ككلامك، ولو معلومة عامة هات مصدرها أو اكتب «ابحث عن ...» ونتحقق.', answered: true, needsLive: false, source: 'truth-guard' };
}
return null;
}
return { answer: answer, truthGuard: truthGuard, retrieve: retrieve, intentOf: intentOf, needsLive: needsLive, CONCEPTS: CONCEPTS, conceptMatches: conceptMatches, norm: norm };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioPlanner = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var r = Math.round(n * 100) / 100;
return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function numbers(t) {
var out = [], re = /(\d[\d,]*(?:\.\d+)?)\s*(الف|ألف|مليون)?/g, m;
while ((m = re.exec(t)) !== null) {
var v = parseFloat(m[1].replace(/,/g, ''));
if (m[2] === 'الف' || m[2] === 'ألف') v *= 1000;
if (m[2] === 'مليون') v *= 1000000;
out.push(v);
}
return out;
}
function after(t, labels) {
for (var i = 0; i < labels.length; i++) {
var idx = t.indexOf(norm(labels[i]));
if (idx !== -1) {
var rest = t.slice(idx + norm(labels[i]).length);
var ns = numbers(rest);
if (ns.length) return ns[0];
}
}
return null;
}
function clock(min) {
var h = Math.floor(min / 60), m = Math.round(min % 60);
return h + ':' + (m < 10 ? '0' : '') + m;
}
var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function dateAr(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
function durationMonths(t) {
var m = t.match(/(\d+(?:\.\d+)?)\s*(?:سنين|سنه|سنوات|عام|اعوام)/);
if (m) return parseFloat(m[1]) * 12;
if (has(t, ['سنتين'])) return 24;
m = t.match(/(\d+(?:\.\d+)?)\s*(?:شهور|شهر)/);
if (m) return parseFloat(m[1]);
if (has(t, ['شهرين'])) return 2;
if (has(t, ['في سنه', 'سنه واحده', 'خلال سنه', 'لمده سنه'])) return 12;
if (has(t, ['في شهر', 'خلال شهر', 'لمده شهر'])) return 1;
return null;
}
function toolsList() {
return '🗓️ أدوات التخطيط عندي (كلها محلية وبحساب فوري):\n' +
'• جدول مذاكرة/عمل: «اعمل جدول مذاكرة رياضيات وفيزياء وكيمياء 3 ساعات يوميًا» — جلسات 45 دقيقة وفواصل 10 دقائق بالتساوي، وممكن تضيف عدد الأيام.\n' +
'• خطة ادخار لهدف: «عايز أوفر 60000 في 12 شهر» أو «أوفر 5000 كل شهر هدفي 60000».\n' +
'• ميزانية 50/30/20: «ميزانية دخلي 20000».\n' +
'• بومودورو: «بومودورو 4 جلسات» أو «قسم 3 ساعات بومودورو».\n' +
'• عدّ تنازلي وخطة امتحان/هدف: «امتحاني بعد 40 يوم» أو «الامتحان يوم 2027-01-15».\n' +
'• نمو ادخار تقديري: «لو حوشت 2000 كل شهر بعائد 10% سنويًا لمدة 5 سنين» (تقدير حسابي، مش وعد بعائد).';
}
function subjectsFrom(raw) {
var src = String(raw || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
var seg = '';
var m = src.match(/(?:^|\s)(?:مذاكرة|مذاكره|عمل|شغل)(?:\s*[:：])?\s+(.+)$/);
if (m) seg = m[1].split(/\d/)[0];
if (seg.replace(/[^؀-ۿa-zA-Z]/g, '').length < 2) {
var m2 = src.match(/(?:ساعات|ساعة|ساعه)\s+(.+)$/);
if (m2) seg = m2[1].split(/\d/)[0];
}
seg = seg.split(/\s+(?:لمدة|لمده|يوميًا|يوميا|كل يوم)\b/)[0]
.replace(/(?:لمدة|لمده|يوميًا|يوميا|في|على مدى|علي مدي)\s*$/, '').trim();
if (!seg) return [];
var parts = seg.split(/\s*،\s*|\s*,\s*|\s+و(?=\S)|\s+and\s+/i);
var out = [];
parts.forEach(function (p, i) {
var s = p.trim().replace(/[؟?!.]+$/, '').trim();
if (i > 0) s = s.replace(/^و/, '');
s = s.replace(/^(?:في|لـ|ل)\s+/, '').trim();
if (s.length >= 2 && ['مواد', 'مادة', 'ماده', 'مهام', 'حاجات', 'يوميا', 'يوميًا'].indexOf(s) === -1 && out.indexOf(s) === -1) out.push(s);
});
return out.slice(0, 8);
}
function scheduleHours(t) {
if (has(t, ['ساعه ونص', 'ساعة ونص'])) return 1.5;
if (has(t, ['ساعتين'])) return 2;
if (has(t, ['نص ساعه', 'نصف ساعه'])) return 0.5;
var m = t.match(/(\d+(?:\.\d+)?)\s*(?:ساعات|ساعه)/);
return m ? parseFloat(m[1]) : null;
}
function scheduleDays(t) {
var m = t.match(/(\d+)\s*(?:ايام|يوم)(?!\s*يا)/);
if (m) return parseInt(m[1], 10);
m = t.match(/(\d+)\s*(?:اسابيع|اسبوع)/);
if (m) return parseInt(m[1], 10) * 7;
if (has(t, ['اسبوعين'])) return 14;
if (/(?:لمده|في|علي مدي|مده)\s*اسبوع/.test(t)) return 7;
return null;
}
function schedule(raw, t) {
var hours = scheduleHours(t);
var subjects = subjectsFrom(raw);
var kind = has(t, ['جدول عمل', 'جدول شغل']) ? 'عمل' : 'مذاكرة';
if (!subjects.length || !hours) {
return '🗓️ أعمل لك جدول ' + kind + ' بجلسات 45 دقيقة وفواصل 10 دقائق موزعة بالتساوي: اكتب المواد وعدد الساعات اليومية.\nمثال: «اعمل جدول مذاكرة رياضيات وفيزياء وكيمياء 3 ساعات يوميًا» وممكن تضيف «لمدة 7 أيام».';
}
if (hours > 16) return '🗓️ ' + fmt(hours) + ' ساعة ' + kind + ' في اليوم رقم مش واقعي وهيحرقك بسرعة. جرّب من ساعتين لـ6 ساعات مركزة بجلسات 45 دقيقة وفواصل، والاستمرارية أهم من يوم واحد طويل.';
var totalMin = Math.round(hours * 60);
var sessionLen = Math.min(45, totalMin);
var nSessions = Math.max(1, Math.floor((totalMin + 10) / (sessionLen + 10)));
if (sessionLen < 45) nSessions = 1;
var used = nSessions * sessionLen + (nSessions - 1) * 10;
var leftover = totalMin - used;
var days = scheduleDays(t);
var lines = ['🗓️ جدول ' + kind + ' (' + fmt(hours) + ' ساعة يوميًا' + (days ? ' في ' + fmt(days) + ' أيام' : '') + ') — جلسات ' + sessionLen + ' دقيقة وفاصل 10 دقائق بينها:'];
var at = 0;
for (var i = 0; i < nSessions; i++) {
lines.push('• ' + clock(at) + '–' + clock(at + sessionLen) + ' ' + subjects[i % subjects.length]);
at += sessionLen;
if (i < nSessions - 1) { lines.push('• ' + clock(at) + '–' + clock(at + 10) + ' فاصل (قوم اتحرك واشرب مية)'); at += 10; }
}
if (leftover >= 10) {
lines.push('• ' + clock(at) + '–' + clock(at + 10) + ' فاصل');
lines.push('• ' + clock(at + 10) + '–' + clock(totalMin) + ' مراجعة ختامية سريعة وحل أسئلة مختلطة من مواد النهارده');
} else if (leftover > 0) {
lines.push('• آخر ' + leftover + ' دقيقة: لخّص اللي عملته واكتب أول خطوة لبكره');
}
var perSubject = {};
var totalDays = days || 1;
for (var d = 0; d < totalDays; d++)
for (var s = 0; s < nSessions; s++) {
var name = subjects[(d + s) % subjects.length];
perSubject[name] = (perSubject[name] || 0) + sessionLen;
}
lines.push('التوزيع بالتساوي' + (days ? ' على ' + fmt(days) + ' أيام مع تدوير ترتيب البداية كل يوم' : '') + ': ' +
subjects.map(function (x) { return x + ' ' + fmt((perSubject[x] || 0) / 60) + ' ساعة'; }).join('، ') + '.');
if (subjects.length > nSessions && !days) {
lines.push('ملحوظة: المواد أكتر من جلسات اليوم، فاللي مش هيظهر النهارده بدّله بكره مكان مادة تانية، أو زوّد الساعات.');
}
if (days && days > 1) {
var shown = Math.min(days, 7);
for (var dd = 0; dd < shown; dd++) {
var order = [];
for (var ss = 0; ss < nSessions; ss++) order.push(subjects[(dd + ss) % subjects.length]);
lines.push('اليوم ' + (dd + 1) + ': ' + order.join(' ← '));
}
if (days > shown) lines.push('وبعدين النمط بيكمل بالتناوب لحد اليوم ' + fmt(days) + '.');
}
lines.push('في الفاصل ابعد عن الموبايل، ولو جلسة وقعت منك متعوضهاش بضعف بكره — كمّل من اللي بعده.');
return lines.join('\n');
}
function savings(t) {
var have = after(t, ['معايا', 'عندي منهم', 'حوشت منهم', 'بدأت بـ', 'بدات ب']) || 0;
var monthlyM = t.match(/(\d[\d,]*(?:\.\d+)?)\s*(الف|مليون)?\s*(?:جنيه\s*)?(?:كل شهر|شهريا)/);
var monthly = null;
if (monthlyM) {
monthly = parseFloat(monthlyM[1].replace(/,/g, ''));
if (monthlyM[2] === 'الف') monthly *= 1000;
if (monthlyM[2] === 'مليون') monthly *= 1000000;
}
var goal = after(t, ['هدفي', 'هدف ادخار', 'اوصل لـ', 'اوصل ل', 'اجمع', 'هدف']);
if (goal === null) goal = after(t, ['اوفر', 'ادخر', 'احوش']);
var months = durationMonths(t);
if (monthly !== null && goal === monthly) goal = after(t, ['هدفي', 'هدف', 'اوصل لـ', 'اوصل ل', 'اجمع']);
if (goal !== null && goal <= 0) {
return '🎯 الهدف صفر يعني مفيش حاجة تحوش لها أصلًا. اكتب مبلغ هدف حقيقي وأنا أحسب لك الخطة، زي: «عايز أوفر 60000 في 12 شهر».';
}
if (goal === null) {
return '🎯 أعمل لك خطة ادخار: اكتب الهدف والمدة، أو المبلغ الشهري والهدف.\nمثال: «عايز أوفر 60000 في 12 شهر» أو «أوفر 5000 كل شهر هدفي 60000».';
}
var remaining = goal - have;
if (remaining <= 0) return '🎯 انت معاك ' + fmt(have) + ' وهدفك ' + fmt(goal) + '، يعني وصلت لهدفك أصلًا. حط هدف أكبر وأنا أعمل لك خطة جديدة.';
if (monthly !== null && months === null) {
if (monthly <= 0) return '🎯 المبلغ الشهري صفر، كده مش هتوصل للهدف. اكتب مبلغ شهري حقيقي، زي: «أوفر 5000 كل شهر هدفي 60000».';
var need = Math.ceil(remaining / monthly);
var reach = new Date();
reach.setMonth(reach.getMonth() + need);
return '🎯 خطة ادخار لهدف ' + fmt(goal) + (have ? ' (معاك ' + fmt(have) + '، فاضل ' + fmt(remaining) + ')' : '') + ':\n' +
'• بتحويش ' + fmt(monthly) + ' كل شهر هتوصل في حوالي ' + fmt(need) + ' شهر' + (need >= 12 ? ' (حوالي ' + fmt(Math.round(need / 12 * 10) / 10) + ' سنة)' : '') + '.\n' +
'• تاريخ الوصول التقريبي من النهارده: ' + dateAr(reach) + '.\n' +
'حوّش أول ما يقبض دخلك وحط المبلغ في مكان منفصل، ولو شهر وقع زوّد اللي بعده حاجة بسيطة بدل ما توقف الخطة.';
}
if (months === null || months <= 0) {
return '🎯 هدفك ' + fmt(goal) + '، ناقصني المدة أو المبلغ الشهري عشان أكمل الخطة.\nاكتب زي: «عايز أوفر ' + fmt(goal) + ' في 12 شهر» أو «أوفر 5000 كل شهر هدفي ' + fmt(goal) + '».';
}
var exactMonthly = remaining / months;
var perMonth = Math.ceil(exactMonthly);
var perWeek = Math.round(exactMonthly * 12 / 52);
var perDay = Math.round(remaining / (months * 30.44));
return '🎯 خطة ادخار لهدف ' + fmt(goal) + ' في ' + fmt(months) + ' شهر' + (have ? ' (معاك ' + fmt(have) + '، فاضل ' + fmt(remaining) + ')' : '') + ':\n' +
'• شهريًا: ' + fmt(perMonth) + '\n' +
'• أسبوعيًا: حوالي ' + fmt(perWeek) + '\n' +
'• يوميًا: حوالي ' + fmt(perDay) + '\n' +
'حوّش أول ما يقبض دخلك وحط المبلغ في مكان منفصل عشان متصرفوش، ولو قدرت تزود في شهر قلّل المدة على طول.';
}
function budget(t) {
var income = after(t, ['دخلي', 'الدخل', 'مرتبي', 'راتبي', 'بقبض']);
if (income === null) {
var ns = numbers(t).filter(function (v) { return v !== 50 && v !== 30 && v !== 20; });
income = ns.length ? ns[0] : null;
}
if (income === null) {
return '💰 أعمل لك ميزانية 50/30/20: اكتب دخلك الشهري، زي: «ميزانية دخلي 20000».';
}
if (income <= 0) return '💰 الدخل صفر، الميزانية مش هتتقسم على حاجة. اكتب دخلك الشهري الحقيقي، زي: «ميزانية دخلي 20000».';
return '💰 ميزانية 50/30/20 لدخل ' + fmt(income) + ' شهريًا:\n' +
'• احتياجات أساسية (50%): ' + fmt(income * 0.5) + ' — إيجار، أكل أساسي، مواصلات، فواتير واشتراكات ضرورية.\n' +
'• رغبات (30%): ' + fmt(income * 0.3) + ' — خروجات، طلبات أكل، كافيهات، اشتراكات ترفيه ولبس زيادة عن الأساسي.\n' +
'• ادخار وسداد ديون (20%): ' + fmt(income * 0.2) + ' — صندوق طوارئ الأول وبعدين هدفك، أو سداد أغلى دين.\n' +
'دي قاعدة إرشادية كنقطة بداية، عدّلها حسب ظروفك: لو الإيجار عالي قلّل من الرغبات مش من الادخار على قد ما تقدر.';
}
function pomodoroTotal(n) {
var breaks = 0;
for (var i = 1; i < n; i++) breaks += (i % 4 === 0) ? 20 : 5;
return 25 * n + breaks;
}
function pomodoro(t) {
var m = t.match(/(\d+)\s*(?:جلسات|جلسه|جولات|جوله)/);
var hours = scheduleHours(t);
var n = null, leftover = 0;
if (m) n = parseInt(m[1], 10);
else if (hours) {
var totalMin = Math.round(hours * 60);
n = 0;
while (pomodoroTotal(n + 1) <= totalMin) n++;
if (n === 0) return '🍅 ' + fmt(hours) + ' ساعة أقل من جلسة بومودورو كاملة (25 دقيقة تركيز). ابدأ بجلسة واحدة 25 دقيقة وفاصل 5، وكررها على قد وقتك.';
leftover = totalMin - pomodoroTotal(n);
} else n = 4;
if (n <= 0) return '🍅 عدد الجلسات صفر مش خطة. اكتب عدد جلسات حقيقي، زي: «بومودورو 4 جلسات» أو «قسم 3 ساعات بومودورو».';
if (n > 16) return '🍅 ' + fmt(n) + ' جلسة بومودورو في مرة واحدة رقم مرهق جدًا (أكتر من 8 ساعات تركيز). قسّمها على أيام، وابدأ بـ4 لـ8 جلسات في اليوم.';
var lines = ['🍅 خطة بومودورو: ' + fmt(n) + ' جلسة تركيز 25 دقيقة، فاصل 5 دقائق بينها وفاصل طويل 20 دقيقة بعد كل 4 جلسات:'];
var at = 0;
for (var i = 1; i <= n; i++) {
lines.push('• ' + clock(at) + '–' + clock(at + 25) + ' جلسة ' + i + ' تركيز (الموبايل بعيد)');
at += 25;
if (i < n) {
var b = (i % 4 === 0) ? 20 : 5;
lines.push('• ' + clock(at) + '–' + clock(at + b) + (b === 20 ? ' فاصل طويل (كل واتحرك)' : ' فاصل'));
at += b;
}
}
lines.push('إجمالي التركيز: ' + fmt(n * 25) + ' دقيقة، والخطة كلها ' + clock(at) + ' ساعة:دقيقة من البداية.');
if (leftover >= 5) lines.push('فاضل حوالي ' + fmt(leftover) + ' دقيقة من وقتك: خليها مراجعة خفيفة أو راحة أخيرة.');
if (!m && !hours) lines.push('دي الخطة القياسية 4 جلسات؛ اكتب «بومودورو 6 جلسات» أو «قسم 3 ساعات بومودورو» وأنا أظبطها على وقتك.');
return lines.join('\n');
}
function parseTargetDate(t) {
var m = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
if (m) return makeDate(+m[1], +m[2], +m[3]);
m = t.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
if (m) return makeDate(+m[3], +m[2], +m[1]); 
return null;
}
function makeDate(y, mo, d) {
if (mo < 1 || mo > 12 || d < 1 || d > 31) return 'invalid';
var dt = new Date(y, mo - 1, d);
if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return 'invalid';
return dt;
}
function countdown(t) {
var label = has(t, ['امتحان']) ? 'الامتحان' : has(t, ['هدف']) ? 'الهدف' : 'الموعد';
var target = parseTargetDate(t);
if (target === 'invalid') {
return '⏳ التاريخ اللي كتبته مش سليم. اكتبه بصيغة سنة-شهر-يوم زي 2027-01-15 أو يوم/شهر/سنة زي 15/1/2027، وأنا أحسب لك الأيام المتبقية والخطة.';
}
var days = null;
if (target) {
var today = new Date(); today.setHours(0, 0, 0, 0);
days = Math.round((target - today) / 86400000);
} else {
var m = t.match(/بعد\s*(\d+)\s*(?:ايام|يوم)/);
if (m) days = parseInt(m[1], 10);
else if ((m = t.match(/بعد\s*(\d+)\s*(?:اسابيع|اسبوع)/))) days = parseInt(m[1], 10) * 7;
else if ((m = t.match(/بعد\s*(\d+)\s*(?:شهور|شهر)/))) days = parseInt(m[1], 10) * 30;
else if (has(t, ['بعد اسبوعين'])) days = 14;
else if (has(t, ['بعد اسبوع'])) days = 7;
else if (has(t, ['بعد شهر'])) days = 30;
else if (has(t, ['بكره', 'غدا'])) days = 1;
if (days !== null) { target = new Date(); target.setHours(0, 0, 0, 0); target.setDate(target.getDate() + days); }
}
if (days === null) {
return '⏳ أعمل لك عدّ تنازلي وخطة على مراحل: اكتب فاضل كام يوم أو التاريخ.\nمثال: «امتحاني بعد 40 يوم» أو «الامتحان يوم 2027-01-15» أو «15/1/2027».';
}
if (days < 0) {
return '⏳ تنبيه: التاريخ ده فات من ' + fmt(-days) + ' يوم (' + dateAr(target) + '). لو قصدك نفس اليوم في سنة جاية اكتب السنة الصح وأنا أعمل لك الخطة من النهارده.';
}
if (days === 0) {
return '⏳ ' + label + ' النهارده (' + dateAr(target) + '). خليك هادي: مراجعة خفيفة للعناوين والقوانين بس، أكل ونوم كويس، ومفيش مذاكرة جديدة تقيلة. بالتوفيق حبيبي ♥️.';
}
var finalDays = Math.max(1, Math.round(days * 0.15));
var trainDays = days >= 3 ? Math.max(1, Math.round(days * 0.35)) : 0;
var foundDays = days - trainDays - finalDays;
if (foundDays < 1) { foundDays = 1; trainDays = Math.max(0, days - foundDays - finalDays); }
function phaseDate(offset) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return dateAr(d); }
var lines = ['⏳ فاضل ' + fmt(days) + ' يوم على ' + label + ' (' + dateAr(target) + '). خطة مراجعة على مراحل:'];
lines.push('• مرحلة التأسيس (50%): من اليوم 1 لليوم ' + fmt(foundDays) + ' (' + phaseDate(0) + ' – ' + phaseDate(foundDays - 1) + ') — افهم الدروس من الأساس ولخّص كل درس في صفحة.');
if (trainDays > 0) lines.push('• مرحلة التدريب (35%): من اليوم ' + fmt(foundDays + 1) + ' لليوم ' + fmt(foundDays + trainDays) + ' (' + phaseDate(foundDays) + ' – ' + phaseDate(foundDays + trainDays - 1) + ') — حل أسئلة وامتحانات سابقة بوقت حقيقي وعلّم على أخطائك.');
lines.push('• مرحلة المراجعة النهائية (15%): من اليوم ' + fmt(days - finalDays + 1) + ' لليوم ' + fmt(days) + ' (' + phaseDate(days - finalDays) + ' – ' + phaseDate(days - 1) + ') — ملخصاتك وأخطاؤك المتكررة بس، ونوم بدري قبل ' + label + '.');
if (days >= 14) lines.push('كل أسبوع اعمل امتحان تجريبي شامل وراجع نتيجته، وعدّل توزيع المواد على حسب أضعف مادة عندك.');
lines.push('يوم راحة خفيفة كل أسبوع أحسن من الانهيار قبل النهاية، والاستمرارية اليومية بتكسب الحشو في آخر لحظة.');
return lines.join('\n');
}
function compound(t) {
var monthlyM = t.match(/(\d[\d,]*(?:\.\d+)?)\s*(الف|مليون)?\s*(?:جنيه\s*)?(?:كل شهر|شهريا)/);
var monthly = null;
if (monthlyM) {
monthly = parseFloat(monthlyM[1].replace(/,/g, ''));
if (monthlyM[2] === 'الف') monthly *= 1000;
if (monthlyM[2] === 'مليون') monthly *= 1000000;
} else monthly = after(t, ['حوشت', 'احوش', 'ادخر', 'اوفر', 'شهريا']);
var rateM = t.match(/(\d+(?:\.\d+)?)\s*%/);
var rate = rateM ? parseFloat(rateM[1]) : after(t, ['عائد', 'فايده']);
var months = durationMonths(t);
if (!monthly || monthly <= 0 || rate === null || !months) {
return '📈 أحسب لك نمو الادخار بعائد مركب تقديري: اكتب المبلغ الشهري والعائد السنوي والمدة.\nمثال: «لو حوشت 2000 كل شهر بعائد 10% سنويًا لمدة 5 سنين».';
}
var r = rate / 100 / 12;
var fv = r === 0 ? monthly * months : monthly * ((Math.pow(1 + r, months) - 1) / r);
var paid = monthly * months;
var years = months / 12;
return '📈 نمو ادخار تقديري:\n' +
'• بتحويش ' + fmt(monthly) + ' كل شهر لمدة ' + fmt(Math.round(years * 10) / 10) + ' سنة (' + fmt(months) + ' شهر) بعائد سنوي افتراضي ' + fmt(rate) + '%:\n' +
'• المبلغ النهائي التقريبي: ' + fmt(Math.round(fv)) + '\n' +
'• منهم ' + fmt(paid) + ' من جيبك، والباقي حوالي ' + fmt(Math.round(fv - paid)) + ' نمو تقديري بالعائد المركب.\n' +
(rate > 30 ? 'تنبيه: عائد ' + fmt(rate) + '% سنويًا رقم عالي جدًا وغير معتاد، خليك حذر من أي وعد بيه.\n' : '') +
'ده تقدير حسابي افتراضي بس، مش مضمون ومش وعد بعائد، والعوائد الحقيقية بتتغير وفيها مخاطرة، ومش نصيحة استثمار.';
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (has(t, ['ادوات التخطيط', 'أدوات التخطيط', 'ادوات تخطيط'])) return toolsList();
if ((has(t, ['عائد', 'فايده مركبه', 'نمو ادخار']) && numbers(t).length) ||
(has(t, ['حوشت', 'احوش']) && /%/.test(t))) return compound(t);
if (has(t, ['ميزانيه دخلي', '50/30/20', 'قسم دخلي', 'ميزانيه علي دخلي', 'ميزانيه على دخلي'])) return budget(t);
if (has(t, ['بومودورو', 'pomodoro'])) return pomodoro(t);
if (has(t, ['جدول مذاكره', 'جدول عمل', 'جدول شغل']) && (scheduleHours(t) !== null || has(t, ['45 دقيقه']))) return schedule(raw, t);
if (has(t, ['امتحاني بعد', 'الامتحان بعد', 'امتحان بعد', 'امتحاني يوم', 'الامتحان يوم', 'امتحان يوم',
'هدفي بعد', 'الهدف بعد', 'موعدي بعد', 'عد تنازلي', 'العد التنازلي', 'فاضل كام يوم', 'باقي كام يوم',
'خطه امتحان', 'خطة امتحان', 'خطه للامتحان']) ||
(has(t, ['امتحان', 'هدف']) && /\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/.test(t))) return countdown(t);
if (has(t, ['هدف ادخار', 'خطه ادخار', 'خطة ادخار']) ||
/(?:^| )(?:عايز|عاوز|نفسي)\s+(?:اوفر|ادخر|احوش)/.test(t) ||
/(?:^| )(?:اوفر|ادخر|احوش)\s+\d/.test(t)) return savings(t);
return null;
}
function isPlannerRequest(raw) { return !!detect(raw); }
return { detect: detect, isPlannerRequest: isPlannerRequest };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioReason = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function fmt(n) {
var r = Math.round(n * 100) / 100;
return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function cleanPhrase(s) {
return String(s || '').replace(/[؟?.,،؛:«»"']/g, ' ')
.replace(/\b(هم|هن|هي|هو|يكون|تكون|يبقى|يبقي|اذن|إذن|النتيجه|النتيجة|استنتج|ما|ايه|إيه)\b/g, ' ')
.replace(/\s+/g, ' ').trim();
}
function key(s) {
return norm(s).split(' ').map(function (w) {
w = w.replace(/^ال/, '');
w = w.replace(/(ات|ون|ين|ان)$/, '');
return w;
}).join(' ').trim();
}
function syllogism(raw, t) {
var m = t.match(/(?:كل|جميع)\s+(.+?)\s+(?:هم\s+|هي\s+)?(.+?)\s+و\s*(?:كل|جميع)\s+(.+?)\s+(?:هم\s+|هي\s+)?(.+?)(?:[،,؟?]|$)/);
if (m) {
var A = cleanPhrase(m[1]), B = cleanPhrase(m[2]), B2 = cleanPhrase(m[3]), C = cleanPhrase(m[4]);
C = C.replace(/\s+(يبقي|يبقى|النتيجه|استنتج).*$/, '').trim();
if (A && B && C && (key(B) === key(B2) || key(B2).indexOf(key(B)) !== -1 || key(B).indexOf(key(B2)) !== -1)) {
return '🧠 نفكر خطوة خطوة من كلامك نفسه:\n' +
'1) كل ' + A + ' هم ' + B + '.\n' +
'2) وكل ' + B2 + ' هم ' + C + '.\n' +
'يبقى بالضرورة: كل ' + A + ' هم ' + C + '.\n' +
'دي نتيجة لازمة من المقدمتين، لو المقدمتين صح النتيجة صح أكيد.';
}
if (A && B && B2 && C) {
return '🧠 المقدمتين مش مربوطين بحد أوسط واحد: الأولى بتتكلم عن «' + B + '» والتانية عن «' + B2 + '»، فمش أقدر أطلع نتيجة لازمة منهم لوحدهم. اربطهم بعنصر مشترك وأستنتج لك فورًا.';
}
}
m = t.match(/لا\s+(?:احد|واحد)\s+من\s+(.+?)\s+(.+?)\s+و\s*(?:كل|جميع)\s+(.+?)\s+(.+?)(?:[،,؟?]|$)/);
if (m) {
var A2 = cleanPhrase(m[1]), B3 = cleanPhrase(m[2]), C2 = cleanPhrase(m[3]), A3 = cleanPhrase(m[4]);
A3 = A3.replace(/\s+(يبقي|يبقى|النتيجه).*$/, '').trim();
if (A2 && B3 && C2 && (key(A2) === key(A3) || key(A3).indexOf(key(A2)) !== -1)) {
return '🧠 خطوة خطوة:\n1) لا أحد من ' + A2 + ' هو ' + B3 + '.\n2) وكل ' + C2 + ' من ' + A3 + '.\nيبقى بالضرورة: لا أحد من ' + C2 + ' هو ' + B3 + '.';
}
}
m = t.match(/بعض\s+(.+?)\s+(.+?)\s+و\s*(?:كل|جميع)\s+(.+?)\s+(.+?)(?:[،,؟?]|$)/);
if (m) {
var A4 = cleanPhrase(m[1]), B4 = cleanPhrase(m[2]), B5 = cleanPhrase(m[3]), C3 = cleanPhrase(m[4]);
C3 = C3.replace(/\s+(يبقي|يبقى|النتيجه).*$/, '').trim();
if (A4 && B4 && C3 && (key(B4) === key(B5) || key(B5).indexOf(key(B4)) !== -1 || key(B4).indexOf(key(B5)) !== -1)) {
return '🧠 خطوة خطوة:\n1) بعض ' + A4 + ' هم ' + B4 + '.\n2) وكل ' + B5 + ' هم ' + C3 + '.\nيبقى: بعض ' + A4 + ' هم ' + C3 + ' — لاحظ «بعض» مش «كل»، لأن المقدمة الأولى عن بعض بس.';
}
}
m = t.match(/بعض\s+(.+?)\s+(.+?)\s+و\s*(?:كل|جميع)\s+(.+?)\s+(.+?)(?:[،,؟?]|$)/);
if (m) {
var A5 = cleanPhrase(m[1]), A6 = cleanPhrase(m[3]), C4 = cleanPhrase(m[4]);
C4 = C4.replace(/\s+(يبقي|يبقى|النتيجه).*$/, '').trim();
if (A5 && C4 && (key(A5) === key(A6) || key(A6).indexOf(key(A5)) !== -1 || key(A5).indexOf(key(A6)) !== -1)) {
return '🧠 خطوة خطوة:\n1) بعض ' + A5 + ' موجودين فعلًا في المقدمة الأولى.\n2) وكل ' + A6 + ' هم ' + C4 + '.\nيبقى: بعض ' + A5 + ' هم ' + C4 + ' — «بعض» مش «كل».';
}
}
return null;
}
function conditional(raw, t) {
var m = t.match(/^(?:لو|اذا|إذا)\s+(.+?)[،,]\s*(?:يبقي|يبقى|فان|فإن|ف)\s*(.+?)[،,]\s*و\s*(.+?)(?:[،,؟?]|$)/);
if (!m) m = t.match(/^(?:لو|اذا|إذا)\s+(.+?)\s+(?:يبقي|يبقى)\s+(.+?)[،,]\s*و\s*(.+?)(?:[،,؟?]|$)/);
if (!m) return null;
var cond = cleanPhrase(m[1]), result = cleanPhrase(m[2]), fact = cleanPhrase(m[3]);
fact = fact.replace(/\s+(يبقي|يبقى|النتيجه|ايه|ما).*$/, '').trim();
if (!cond || !result || !fact) return null;
var ck = key(cond), fk = key(fact);
var neg = has(m[3], ['ما نزلش', 'محصلش', 'ما حصلش', 'لم يحدث', 'مش حاصل', 'ما حصل', 'لم ينزل']) || /\b(ما|لم|مش)\s+\S+(ش|ًا)?\b/.test(m[3]) && has(m[3], ['ش']);
if (!neg && (fk.indexOf(ck) !== -1 || ck.indexOf(fk) !== -1 ||
ck.split(' ').filter(function (w) { return w.length > 2 && fk.indexOf(w) !== -1; }).length >= 2)) {
return '🧠 استنتاج شرطي:\nالقاعدة: لو ' + cond + ' يبقى ' + result + '.\nوالشرط حصل فعلًا: ' + fact + '.\nيبقى النتيجة لازمة: ' + result + '.';
}
if (neg) {
return '🧠 خلي بالك: من «لو ' + cond + ' يبقى ' + result + '» ومن إن الشرط محصلش، مش أقدر أجزم إن النتيجة محصلتش؛ ممكن تحصل لسبب تاني. ده خطأ منطقي شائع اسمه نفي المقدم.';
}
return null;
}
var COMPS = {
'اطول': ['الأطول', 'الأقصر'], 'اقصر': ['الأقصر', 'الأطول'],
'اكبر': ['الأكبر', 'الأصغر'], 'اصغر': ['الأصغر', 'الأكبر'],
'اسرع': ['الأسرع', 'الأبطأ'], 'ابطا': ['الأبطأ', 'الأسرع'],
'اثقل': ['الأثقل', 'الأخف'], 'اخف': ['الأخف', 'الأثقل'],
'اذكي': ['الأذكى', 'الأقل ذكاءً'], 'اقوي': ['الأقوى', 'الأضعف'],
'اضعف': ['الأضعف', 'الأقوى'], 'اغني': ['الأغنى', 'الأفقر'],
'افقر': ['الأفقر', 'الأغنى'], 'اعلي': ['الأعلى', 'الأقل'],
'اكثر': ['الأكثر', 'الأقل'], 'اقدم': ['الأقدم', 'الأحدث'],
'احدث': ['الأحدث', 'الأقدم'], 'ابعد': ['الأبعد', 'الأقرب'],
'اقرب': ['الأقرب', 'الأبعد']
};
function ordering(raw, t) {
var src = String(raw || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
var re = /([^\s،,؟?]+)\s+(أطول|اطول|أقصر|اقصر|أكبر|اكبر|أصغر|اصغر|أسرع|اسرع|أبطأ|ابطأ|ابطا|أثقل|اثقل|أخف|اخف|أذكى|اذكى|اذكي|أقوى|اقوى|اقوي|أضعف|اضعف|أغنى|اغنى|اغني|أفقر|افقر|أعلى|اعلى|اعلي|أكثر|اكثر|أقدم|اقدم|أحدث|احدث|أبعد|ابعد|أقرب|اقرب)\s+من\s+([^\s،,؟?]+)/g;
var edges = [], comp = null, m;
while ((m = re.exec(src)) !== null) {
var a = m[1].replace(/^و/, ''), b = m[3].replace(/[؟?.،,]+$/, '');
var c = norm(m[2]);
if (!comp) comp = c;
if (c !== comp) continue;
if (a && b && a !== b) edges.push([a, b]);
}
if (edges.length < 2) return null;
var names = [];
edges.forEach(function (e) { if (names.indexOf(e[0]) === -1) names.push(e[0]); if (names.indexOf(e[1]) === -1) names.push(e[1]); });
var order = [], rest = names.slice(), guard = 0;
while (rest.length && guard++ < 50) {
var next = rest.filter(function (n) {
return !edges.some(function (e) { return e[1] === n && rest.indexOf(e[0]) !== -1; });
})[0];
if (!next) return '🧠 المقارنات دي فيها دايرة متناقضة (كل واحد متفوق على التاني في حلقة)، فمش ليها ترتيب منطقي. راجع المقارنات وأرتبها لك.';
order.push(next); rest.splice(rest.indexOf(next), 1);
}
var labels = COMPS[comp] || ['الأول', 'الأخير'];
var askMin = has(t, ['الاقصر', 'الاصغر', 'الابطا', 'الاخف', 'الاضعف', 'الافقر', 'الاقل', 'الاحدث', 'الاقرب', 'الاخير']);
var chain = order.join(' ← ');
if (has(t, ['رتب', 'الترتيب', 'ترتيبهم'])) {
return '🧠 بالاستنتاج من مقارناتك، الترتيب من ' + labels[0] + ' لـ' + labels[1] + ':\n' + chain + '\nلأن كل واحد فيهم متفوق على اللي بعده، فالتفوق بيتنقل عبر السلسلة.';
}
var winner = askMin ? order[order.length - 1] : order[0];
var loser = askMin ? order[0] : order[order.length - 1];
return '🧠 ' + (askMin ? labels[1] : labels[0]) + ' فيهم هو ' + winner + '.\nالترتيب الكامل من مقارناتك: ' + chain + '\nلأن التفوق بيتنقل عبر السلسلة: اللي يتفوق على المتفوق على غيره، يتفوق على غيره كمان. و' + labels[1] + ' فيهم هو ' + loser + '.';
}
function offerCompare(raw, t) {
if (!has(t, ['ايهما اوفر', 'ايهم اوفر', 'انهي اوفر', 'مين اوفر', 'ايهما ارخص', 'ايهم ارخص'])) return null;
var re = /(\d+(?:\.\d+)?)?\s*(كيلو|جرام|غرام|لتر|مل|مليلتر)?\s*(?:بـ|ب|بسعر)\s*(\d+(?:\.\d+)?)/g;
var offers = [], m;
while ((m = re.exec(t)) !== null) {
var qty = m[1] ? parseFloat(m[1]) : 1;
var unit = m[2] || '';
var base = qty * (unit === 'كيلو' || unit === 'لتر' ? 1000 : 1);
var price = parseFloat(m[3]);
if (base > 0 && price > 0) offers.push({ label: (m[1] || '1') + ' ' + (unit || 'وحدة'), base: base, price: price, per: price / base });
}
if (offers.length < 2) return '🧠 أقارن لك بسعر الوحدة: اكتب العرضين زي «أيهما أوفر: 500 جرام بـ60 ولا كيلو بـ110؟»';
offers.sort(function (a, b) { return a.per - b.per; });
var lines = offers.map(function (o, i) {
return (i + 1) + ') ' + o.label + ' بـ' + fmt(o.price) + ' — سعر كل 100 وحدة أساسية ≈ ' + fmt(Math.round(o.per * 100 * 100) / 100);
});
return '🧠 قارنت بسعر الوحدة من عقلي:\n' + lines.join('\n') + '\nالأوفر هو عرض «' + offers[0].label + ' بـ' + fmt(offers[0].price) + '» لأن سعر وحدته الأقل، حتى لو سعره الكلي أكبر.';
}
var ANALOGIES = [
['الماء', 'العطش', 'الطعام', 'الجوع'], ['الطبيب', 'المستشفى', 'المعلم', 'المدرسة'],
['العين', 'البصر', 'الأذن', 'السمع'], ['القلب', 'الجسم', 'المحرك', 'السيارة'],
['النحل', 'العسل', 'الدجاجة', 'البيض'], ['الكتاب', 'القراءة', 'القلم', 'الكتابة'],
['الشمس', 'النهار', 'القمر', 'الليل'], ['المفتاح', 'الباب', 'كلمة المرور', 'الحساب'],
['الطيار', 'الطائرة', 'القبطان', 'السفينة'], ['الجذر', 'الشجرة', 'الأساس', 'المبنى'],
['الدم', 'الأوعية', 'الماء', 'الأنابيب'], ['الدماغ', 'التفكير', 'القلب', 'ضخ الدم'],
['السمكة', 'الماء', 'الطائر', 'الهواء'], ['المطر', 'السحاب', 'الثلج', 'البرد الشديد'],
['السكر', 'الحلاوة', 'الليمون', 'الحموضة'], ['النار', 'الحرارة', 'الثلج', 'البرودة'],
['الخياط', 'الإبرة', 'النجار', 'المنشار'], ['الساعة', 'الوقت', 'الميزان', 'الوزن'],
['الترمومتر', 'الحرارة', 'البوصلة', 'الاتجاه'], ['الورقة', 'الشجرة', 'الريشة', 'الطائر']
];
function analogy(raw, t) {
if (!has(t, ['بالنسبه', 'مثل', 'كما ان', 'علاقه'])) return null;
var found = null;
ANALOGIES.forEach(function (p) {
var idx = [0, 1, 2, 3].filter(function (i) { var w = norm(p[i]).replace(/^ال/, ''); return t.indexOf(w) !== -1; });
if (idx.length === 3 && !found) {
var missing = [0, 1, 2, 3].filter(function (i) { return idx.indexOf(i) === -1; })[0];
found = { p: p, missing: missing };
}
});
if (!found) return null;
var p = found.p;
return '🧠 الإجابة: «' + p[found.missing] + '».\nلأن العلاقة واحدة: ' + p[0] + ' بالنسبة لـ' + p[1] + '، زي ' + p[2] + ' بالنسبة لـ' + p[3] + '. التشبيه بيقيس علاقة بعلاقة، مش كلمة بكلمة.';
}
var CATS = [
['فواكه', ['تفاح', 'موز', 'برتقال', 'عنب', 'مانجو', 'بطيخ', 'خوخ', 'كمثري', 'فراوله', 'اناناس', 'ليمون', 'رمان', 'تين', 'مشمش']],
['خضروات', ['بطاطس', 'طماطم', 'خيار', 'جزر', 'بصل', 'ثوم', 'كوسه', 'باذنجان', 'فلفل', 'خس', 'سبانخ', 'باميه']],
['حيوانات', ['قطه', 'كلب', 'حصان', 'اسد', 'فيل', 'بقره', 'خروف', 'ماعز', 'ذئب', 'ثعلب', 'ارنب', 'جمل', 'نمر', 'قرد']],
['طيور', ['عصفور', 'حمامه', 'بطه', 'دجاجه', 'نسر', 'بومه', 'بطريق', 'صقر', 'غراب']],
['كواكب', ['عطارد', 'الزهره', 'الارض', 'المريخ', 'المشتري', 'زحل', 'اورانوس', 'نبتون']],
['ألوان', ['احمر', 'ازرق', 'اخضر', 'اصفر', 'اسود', 'ابيض', 'برتقالي', 'بنفسجي', 'وردي', 'بني', 'رمادي']],
['وسائل نقل', ['سياره', 'طائره', 'قطار', 'سفينه', 'دراجه', 'اتوبيس', 'مترو', 'موتوسيكل']],
['معادن', ['حديد', 'نحاس', 'ذهب', 'فضه', 'الومنيوم', 'رصاص', 'زنك', 'قصدير']],
['أعضاء الجسم', ['قلب', 'كبد', 'رئه', 'مخ', 'كليه', 'معده', 'عين', 'اذن', 'لسان']],
['قارات', ['افريقيا', 'اسيا', 'اوروبا', 'امريكا الشماليه', 'امريكا الجنوبيه', 'استراليا', 'انتاركتيكا']],
['أشكال هندسية', ['مربع', 'مثلث', 'دائره', 'مستطيل', 'معين', 'سداسي', 'خماسي', 'مكعب']],
['مهن', ['طبيب', 'مهندس', 'معلم', 'محامي', 'نجار', 'حداد', 'خباز', 'ممرض', 'صيدلي']]
];
function oddOne(raw, t) {
if (!has(t, ['المختلف', 'الشاذ', 'لا ينتمي', 'مش منهم', 'الغريب بينهم', 'مين الغريب'])) return null;
var part = t.replace(/.*?(المختلف|الشاذ|لا ينتمي|مش منهم|الغريب بينهم|مين الغريب)\s*:?\s*/, '');
var items = part.split(/\s*[،,]\s*|\s+و\s+/).map(function (s) { return s.replace(/[؟?]/g, '').replace(/^و\s+/, '').trim(); })
.filter(function (s) { return s && s.length > 1; });
if (items.length < 3) return '🧠 اكتب لي العناصر وأقولك المختلف وليه. مثال: «ايه المختلف: تفاح، موز، برتقال، سيارة؟»';
var best = null;
CATS.forEach(function (c) {
var inside = items.filter(function (it) {
return c[1].some(function (w) { return norm(it) === norm(w) || norm(it).indexOf(norm(w)) !== -1; });
});
if (inside.length === items.length - 1 && (!best || inside.length > best.inside.length)) {
best = { cat: c[0], inside: inside, out: items.filter(function (it) { return inside.indexOf(it) === -1; })[0] };
}
});
if (!best) return '🧠 فكرت في العناصر دي وملقيتش تصنيف واحد بيجمع الكل ما عدا واحد بشكل واضح عندي، ومش هخمّن. جرّب عناصر من مجموعة أوضح أو قولي التصنيف اللي في بالك.';
return '🧠 المختلف هو «' + best.out + '».\nلأن الباقيين (' + best.inside.join('، ') + ') كلهم من ' + best.cat + '، وهو مش منهم.';
}
var WHY = [
[['برق', 'رعد'], 'بنحس بالبرق قبل الرعد لأن سرعة الضوء أكبر بكتير من سرعة الصوت: الضوء بيوصلك لحظيًا تقريبًا، والصوت بياخد حوالي 3 ثواني لكل كيلومتر. عشان كده عدد الثواني بين البرق والرعد مقسوم على 3 يديلك بُعد العاصفة بالكيلومتر تقريبًا.'],
[['الثلج', 'يطفو'], 'الثلج بيطفو لأن كثافته أقل من المية السائلة: لما المية بتتجمد جزيئاتها بتترتب في شكل بلوري فيه فراغات، فبيزيد حجمها وبتقل كثافتها. دي خاصية نادرة ومهمة للحياة، لأن طبقة الثلج اللي على السطح بتعزل المية اللي تحتها وبتحمي الكائنات في الشتا.'],
[['البحر', 'مالح'], 'مية البحر مالحة لأن المطر والأنهار على مدى ملايين السنين دابت أملاح من الصخور وحملتها للبحار، والمية بتتبخر وتسيب الملح وراها، فتراكمت الأملاح مع الزمن.'],
[['النبات', 'اخضر'], 'النبات أخضر بسبب صبغة الكلوروفيل اللي بتمتص الضوء الأحمر والأزرق لعملية البناء الضوئي وبتعكس الأخضر، فعينك بتشوف اللون المنعكس وهو الأخضر.'],
[['القمر', 'اشكال'], 'أشكال القمر بتتغير لأننا بنشوف الجزء المضاء من الشمس من زوايا مختلفة وهو بيدور حوالين الأرض كل حوالي 29.5 يوم، فبيبان هلال ثم بدر ثم يتناقص، وهو نفسه مش بيتغير.'],
[['القمر', 'يتبعنا'], 'القمر بيبان كأنه بيتبعنا لأننا بنتحرك مسافة صغيرة جدًا مقارنة ببعده عنا (حوالي 384 ألف كيلومتر)، فزاوية رؤيتنا له تقريبًا ثابتة، على عكس الحاجات القريبة اللي بتعدي بسرعة.'],
[['الفصول'], 'الفصول بتتغير بسبب ميل محور الأرض حوالي 23.5 درجة وهي بتدور حوالين الشمس: لما نصف الكرة الشمالي يميل ناحية الشمس بياخد ضوء وحرارة أكتر فيبقى صيف عنده وشتا في الجنوب، والعكس بعد نص سنة. مش بسبب قرب الأرض من الشمس.'],
[['قوس قزح'], 'قوس قزح بيظهر لما ضوء الشمس يدخل قطرات المطر وينكسر وينعكس جواها ويخرج متحلل لألوانه، لأن كل لون بينكسر بزاوية مختلفة شوية، فبتشوف الألوان مرتبة في قوس.'],
[['المطر'], 'المطر بينزل لما بخار المية في السحاب يتكثف على قطرات صغيرة وتكبر وتتقل لحد ما الجاذبية تشدها لتحت أسرع من التيارات الصاعدة اللي شايلاها.'],
[['المد والجزر'], 'المد والجزر سببهم أساسًا جاذبية القمر: بيشد مية البحر اللي ناحيته فتنتفخ، وبيحصل انتفاخ تاني في الجهة المقابلة، ومع دوران الأرض بتعدي الشواطئ على مناطق الانتفاخ والانخفاض مرتين تقريبًا في اليوم.'],
[['الشمس', 'تشرق'], 'الشمس بتشرق من الشرق لأن الأرض بتلف حوالين محورها من الغرب للشرق، فبيبان لنا إن الشمس بتتحرك في السما من الشرق للغرب، والحقيقة إن احنا اللي بنلف.'],
[['النجوم', 'النهار'], 'النجوم موجودة في النهار لكن ضوء الشمس المنتشر في الغلاف الجوي بيغطي على ضوئها الضعيف، زي ما صوت همس بيضيع جنب صوت عالي. أول ما الشمس تغيب بيبان ضوئها.'],
[['الصدي'], 'الصدى بيحصل لما موجات الصوت تخبط في سطح بعيد زي جبل أو حيطة وترجع لودنك بعد زمن ملحوظ، فتسمع الصوت متكرر. لو السطح قريب أوي الصدى بيندمج مع الصوت الأصلي ومش بتميزه.'],
[['الظل'], 'الظل بيحصل لأن الضوء بيمشي في خطوط مستقيمة، فلو جسم معتم وقف في طريقه بيحجب الضوء عن المنطقة اللي وراه فتبان ضلمة على شكل الجسم. وكل ما مصدر الضوء يقرب أو ينخفض، الظل بيطول.'],
[['المعدن', 'بارد'], 'المعدن بيبان أبرد من الخشب في نفس الأوضة لأنه موصل جيد للحرارة: بيسحب حرارة إيدك بسرعة فتحس بالبرودة، بينما الخشب عازل فبيسحبها ببطء. درجة حرارتهم واحدة تقريبًا، الفرق في سرعة سحب الحرارة.'],
[['المية', 'تغلي'], 'فقاعات الغليان هي بخار مية بيتكون جوه المية نفسها لما حرارتها توصل لدرجة الغليان (100 درجة عند سطح البحر)، فتتكون فقاعات بخار وتصعد للسطح. أما الفقاعات الصغيرة قبل الغليان فهي هواء ذايب بيخرج.'],
[['الهوا السخن', 'يطلع'], 'الهوا السخن بيطلع لفوق لأن حرارته بتخلي جزيئاته تتباعد فتقل كثافته عن الهوا البارد اللي حواليه، فيطفو فوقه زي ما الزيت بيطفو على المية. ده أساس تيارات الهوا والنسيم والبالونات.'],
[['المرايه'], 'المراية بتعكس الضوء بانتظام من سطحها الأملس اللامع، فالصورة اللي بتشوفها هي انعكاس منتظم لشكلك، وتبان معكوسة يمين وشمال لأن الانعكاس بيقلب الأمام والخلف.'],
[['العطس'], 'العطس رد فعل دفاعي: لما حاجة تهيّج بطانة الأنف (تراب، حبوب لقاح) الجسم بيطرد هوا بقوة عشان ينضف الممرات التنفسية. عشان كده ما تحبسش العطسة، وغطي بوقك ومناخيرك بمنديل أو كوعك.'],
[['التثاؤب'], 'سبب التثاؤب مش محسوم علميًا لحد دلوقتي، وأقوى فرضية إنه بيساعد على تبريد المخ وتنبيه الجسم عند التعب أو الملل. وعدواه بين الناس مرتبطة بالتعاطف والمحاكاة اللاإرادية.'],
[['بنحلم'], 'الأحلام بتحصل غالبًا في مرحلة نوم حركة العين السريعة، والمخ فيها بيكون نشط وبيعالج ذكريات ومشاعر اليوم ويرتبها. عشان كده الأحلام غالبًا خليط من أحداث ومشاعر مألوفة بصورة غريبة.'],
[['السماء', 'حمرا'], 'السماء بتحمر عند الغروب لأن ضوء الشمس بيقطع مسافة أطول في الهواء، فبيتشتت الأزرق بعيدًا عن طريقك وبيوصلك الأحمر والبرتقالي أكتر، وهي نفس فكرة زرقة السماء في النهار بس بزاوية مختلفة.'],
[['العين', 'تدمع', 'بصل'], 'دموع تقطيع البصل سببها غاز بيطلع من خلايا البصل المقطوعة وبيهيّج العين، فالغدد الدمعية بتفرز دموع عشان تغسل المهيّج. تبريد البصل أو تقطيعه تحت مية بيقلل الغاز.'],
[['الاكل', 'يبرد'], 'الأكل السخن بيبرد لأن الحرارة بتنتقل منه للهواء والطبق اللي حواليه لحد ما تتساوى درجات الحرارة، وجزء بيروح مع بخار المية المتصاعد. التغطية بتبطئ الفقد، والتلاجة بتسرّعه لأن هواها أبرد.']
];
function why(raw, t) {
if (!has(t, ['ليه', 'لماذا', 'علل', 'ما سبب', 'ايه سبب', 'سبب ان', 'فسر'])) return null;
for (var i = 0; i < WHY.length; i++) {
var keys = WHY[i][0];
if (keys.every(function (k) { return t.indexOf(norm(k)) !== -1; })) {
return '🧠 من عقلي ومعرفتي:\n' + WHY[i][1];
}
}
return null;
}
function rateEstimate(raw, t) {
var m = t.match(/كل\s+\S+\s+[^0-9]*?(\d+(?:\.\d+)?)\s*(\S+)?\s+في\s+(اليوم|الساعه|الشهر|الاسبوع)[^0-9]*?(\d+(?:\.\d+)?)\s+\S+[^0-9]*?(?:في\s+)?(اسبوع|شهر|سنه|يوم|يومين|اسبوعين|شهرين)/);
if (!m) return null;
var per = parseFloat(m[1]), unit = m[2] || 'وحدة', base = m[3], count = parseFloat(m[4]), span = m[5];
var baseDays = base === 'اليوم' ? 1 : base === 'الاسبوع' ? 7 : base === 'الشهر' ? 30 : 1 / 24;
var spanDays = span === 'اسبوع' ? 7 : span === 'شهر' ? 30 : span === 'سنه' ? 365 : span === 'يومين' ? 2 : span === 'اسبوعين' ? 14 : span === 'شهرين' ? 60 : 1;
if (!per || !count) return null;
var total = per * count * (spanDays / baseDays);
return '🧠 نحسبها بالاستنتاج:\n• الواحد: ' + fmt(per) + ' ' + unit + ' في ' + base + '.\n• العدد: ' + fmt(count) + '.\n• المدة: ' + span + ' (' + fmt(spanDays) + ' يوم تقريبًا).\nالإجمالي = ' + fmt(per) + ' × ' + fmt(count) + ' × ' + fmt(Math.round(spanDays / baseDays * 100) / 100) + ' = ' + fmt(total) + ' ' + unit + ' تقريبًا، لو المعدل ثابت.';
}
function causation(raw, t) {
if (!has(t, ['الارتباط', 'السببيه', 'سبب ولا', 'علاقه سببيه'])) return null;
return '🧠 الارتباط مش معناه سببية بالضرورة.\n' +
'• الارتباط: حاجتين بيتحركوا مع بعض (مثلًا مبيعات الآيس كريم وحالات الغرق بتزيد في الصيف).\n' +
'• السببية: حاجة بتسبب التانية فعلًا.\n' +
'في المثال السبب المشترك هو الحر: الناس بتاكل آيس كريم أكتر وبتعوم أكتر، فالآيس كريم مش سبب الغرق.\n' +
'عشان تثبت سببية محتاج تجربة مضبوطة أو دليل يستبعد الأسباب المشتركة، مش مجرد ملاحظة إنهم بيزيدوا مع بعض.';
}
function menu(t) {
if (!has(t, ['ادوات التفكير', 'فكر معايا', 'الاستنتاج ايه', 'بتستنتج ازاي', 'عقلك بيعمل ايه'])) return null;
return '🧠 أقدر أفكر معاك من عقلي من غير إنترنت:\n' +
'• قياس منطقي: «كل القطط حيوانات وكل الحيوانات كائنات حية، يبقى القطط ايه؟»\n' +
'• شرطي: «لو المطر نزل يبقى الشارع هيتبل، والمطر نزل»\n' +
'• ترتيب بالمقارنة: «أحمد أطول من محمد ومحمد أطول من علي، مين الأطول؟»\n' +
'• تشبيه: «الماء بالنسبة للعطش مثل الطعام بالنسبة لايه؟»\n' +
'• المختلف: «ايه المختلف: تفاح، موز، برتقال، سيارة؟»\n' +
'• ليه: «ليه بنشوف البرق قبل الرعد؟» و«ليه الثلج بيطفو؟»\n' +
'• تقدير بمعدل: «لو كل طالب بيقرأ 20 صفحة في اليوم، 30 طالب يقرأوا كام في أسبوع؟»';
}
function detect(raw) {
var t = norm(raw);
if (!t) return null;
return menu(t) || offerCompare(raw, t) || causation(raw, t) || syllogism(raw, t) || conditional(raw, t) ||
ordering(raw, t) || analogy(raw, t) || oddOne(raw, t) || rateEstimate(raw, t) || why(raw, t) || null;
}
function isReasonRequest(raw) { return !!detect(raw); }
return { detect: detect, isReasonRequest: isReasonRequest, _whyCount: WHY.length, _analogyCount: ANALOGIES.length };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioChat = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function clean(s) {
return String(s || '').replace(/[؟?!.،,؛:]+$/g, '').replace(/\s+/g, ' ').trim();
}
function ensure(session) {
if (!session) return null;
if (!Array.isArray(session.likes)) {
session.likes = session.facts && session.facts['بحب'] ? String(session.facts['بحب'].val || '').split('،').map(clean).filter(Boolean) : [];
}
if (!Array.isArray(session.dislikes)) {
session.dislikes = session.facts && session.facts['مبحبش'] ? String(session.facts['مبحبش'].val || '').split('،').map(clean).filter(Boolean) : [];
}
if (!session.facts) session.facts = {};
return session;
}
function syncFacts(session) {
if (session.likes.length) session.facts['بحب'] = { key: 'بحب', val: session.likes.join('، ') };
else delete session.facts['بحب'];
if (session.dislikes.length) session.facts['مبحبش'] = { key: 'مبحبش', val: session.dislikes.join('، ') };
else delete session.facts['مبحبش'];
}
function addUnique(list, value) {
value = clean(value);
if (!value || value.length > 40) return false;
if (!list.some(function (x) { return norm(x) === norm(value); })) list.push(value);
return true;
}
function removeLike(list, value) {
var before = list.length;
for (var i = list.length - 1; i >= 0; i--) if (norm(list[i]) === norm(value)) list.splice(i, 1);
return list.length !== before;
}
function mediaFollowUp(raw, t, session, ctx) {
if (/^(اتكلم|صوتك|خلي صوتك)/.test(t)) return null;
if (/^(ارسم|اعمل صوره|اصنع صوره|اعمل فيديو|اصنع فيديو|انشئ فيديو)/.test(t) && !has(t, ['زيها', 'زيه', 'نفسها', 'نفسه'])) return null;
var modify = /(^| )(خليها|خليه)( |$)/.test(t) || has(t, ['غير الاسلوب', 'غيري الاسلوب', 'اعمل زيها', 'اعمل زيه', 'نفسها بس', 'نفسه بس', 'اطول', 'اقصر', 'بالليل', 'بالنهار', 'ستوري', 'مربع', 'غيره ل', 'غيرها ل', 'ضيف', 'زود', 'كبر الصوره', 'كبرها', 'صغر الصوره', 'صغرها', 'ابطا', 'اسرع', 'غير اللون']);
if (!modify || t.split(' ').length > 9) return null;
if (!session || !session.lastMedia) {
if (/(^| )(خليها|خليه)( |$)/.test(t) || has(t, ['غير الاسلوب', 'اعمل زيها', 'اعمل زيه', 'غيره ل', 'غيرها ل', 'ضيف', 'كبر الصوره'])) {
return { reply: 'أعدّل إيه بالظبط حبيبي ♥️؟ اعمل صورة أو فيديو الأول، وبعدها قولي «خليها أنمي» أو «خليه أطول» وأنا أكمل من نفس الوصف.' };
}
return null;
}
var last = session.lastMedia;
var prompt = last.prompt;
var style = ['نيون', 'انمي', 'مائي', 'بكسل', 'ذهبي', 'بسيط', 'كرتوني', 'طبيعي'].filter(function (s) { return t.indexOf(norm(s)) !== -1; })[0];
if (style) prompt += ' باسلوب ' + style;
if (has(t, ['بالليل', 'ليلي'])) prompt += ' بالليل قمر ونجوم';
if (has(t, ['بالنهار', 'نهاري'])) prompt += ' بالنهار شمس وسماء';
if (has(t, ['ستوري'])) prompt += ' ستوري طولي';
if (has(t, ['مربع'])) prompt += ' مربع';
if (has(t, ['كبر الصوره', 'كبرها', 'عريض'])) prompt += ' عريض واسع';
var addM = raw.match(/(?:ضيف|زود)\s+(.+)$/);
if (addM) prompt += ' ' + clean(addM[1]);
var colorM = raw.match(/غير اللون\s+(?:ل|إلى|الى)?\s*(.+)$/);
if (colorM) prompt += ' لون ' + clean(colorM[1]);
var extra = raw.match(/بس\s+(.+)$/);
if (extra && !style) prompt += ' ' + clean(extra[1]);
if (last.kind === 'video' && ctx && ctx.planVideo) {
var secs = last.seconds || 30;
if (has(t, ['اطول', 'ابطا'])) secs = Math.min(3600, secs * 2);
if (has(t, ['اقصر', 'اسرع'])) secs = Math.max(5, Math.round(secs / 2));
var plan = ctx.planVideo('اعمل فيديو ' + secs + ' ثانيه عن ' + prompt.replace(/^اعمل فيديو\s*/i, ''));
if (!plan) return null;
session.lastMedia = { kind: 'video', prompt: prompt, seconds: plan.totalSeconds, title: plan.title };
return { reply: 'تمام حبيبي ♥️ عدّلت آخر فيديو من نفس الوصف: بقى ' + plan.totalSeconds + ' ثانية و' + plan.scenes.length + ' مشهد، وبيتصنع دلوقتي وتقدر تنزّله MP4. لو عايز تعديل تاني قولي «خليه أطول» أو «غير الأسلوب لأنمي».', video: plan };
}
if (last.kind === 'image' && ctx && ctx.svgImage) {
var img = ctx.svgImage('ارسم صوره ' + prompt.replace(/^ارسم\s*/i, ''));
if (!img) return null;
session.lastMedia = { kind: 'image', prompt: prompt };
img.reply = 'تمام حبيبي ♥️ عدّلت آخر صورة من نفس الوصف. ' + img.reply;
return img;
}
return null;
}
function memory(raw, t, session) {
if (!session) return null;
ensure(session);
var changed = [];
if (has(t, ['انسي كل اللي تعرفه عني', 'انسا كل اللي تعرفه عني', 'امسح ذاكرتك عني'])) {
session.name = session.city = session.color = session.food = session.hobby = session.age = null;
session.likes = []; session.dislikes = []; syncFacts(session);
return { reply: 'تمام حبيبي ♥️ نسيت المعلومات الشخصية اللي كنت حافظها عنك في الجلسة دي.' };
}
var forget = raw.match(/(?:انسى|انسا|امسح)\s+(?:اني|إنني|انني)?\s*(?:بحب|أحب|احب)\s+(.+)$/i);
if (forget) {
var fv = clean(forget[1]);
var removed = removeLike(session.likes, fv);
syncFacts(session);
return { reply: removed ? 'تمام، نسيت إنك بتحب ' + fv + ' وشلتها من ذاكرتي حبيبي ♥️.' : 'أنا أصلًا مش حافظ إنك بتحب ' + fv + '، فمفيش حاجة أشيلها.' };
}
var nameM = raw.match(/(?:اسمي|انا اسمي|أنا اسمي)\s+([^\s؟?!.،,]+)/);
if (nameM && !['ايه', 'إيه', 'ما', 'مين'].includes(nameM[1]) && !has(t, ['اسمي ايه', 'ما اسمي'])) {
session.name = nameM[1]; changed.push('اسمك ' + session.name);
}
var cityM = raw.match(/(?:ساكن في|عايش في|انا من|أنا من)\s+([^؟?!.،,]+?)(?=\s+و(?:بحب|أحب|احب|مبحبش|اسمي)|$)/i);
if (cityM && clean(cityM[1]).length <= 30 && !has(t, ['ساكن فين', 'انا فين'])) {
session.city = clean(cityM[1]); changed.push('ساكن في ' + session.city);
}
var dislikeM = raw.match(/(?:مبحبش|ما بحبش|مش بحب|بكره)\s+([^؟?!.،,]+?)(?=\s+و(?:بحب|أحب|احب|اسمي|ساكن)|$)/i);
var tomorrowCtx = /(^| )(الطقس|طقس|الجو|امتحان|مقابله|انترفيو|شغل|سفر|مسافر|رايح|عندي|هروح|هعمل|في|النهارده|امبارح)( |$)/.test(t) || /^\s*في\s/.test(dislikeM ? dislikeM[1] : '');
if (dislikeM && !tomorrowCtx && !has(t, ['مبحبش ايه', 'بكره ايه'])) {
var dv = clean(dislikeM[1]);
if (addUnique(session.dislikes, dv)) { removeLike(session.likes, dv); changed.push('مبتحبش ' + dv); }
}
var likeMatches = [];
var likeRe = /(?:غيرت رايي\s+)?(?:بحب|أحب|احب)\s+([^؟?!.،,]+?)(?=\s+و(?:بحب|أحب|احب|مبحبش|اسمي|ساكن في|عايش في)|$)/gi;
var lm;
while ((lm = likeRe.exec(raw)) !== null) likeMatches.push(clean(lm[1]));
likeMatches.forEach(function (lv) {
if (!lv || /^(اكل|العب|اللون|ايه|إيه|ما)\b/.test(norm(lv))) return;
if (has(t, ['بحب ايه', 'احب ايه'])) return;
if (has(t, ['اخس', 'رجيم', 'دايت', 'انزل وزن'])) return;
if (addUnique(session.likes, lv)) { removeLike(session.dislikes, lv); changed.push('بتحب ' + lv); }
});
var jobM = raw.match(/(?:بشتغل|أشتغل|اشتغل|شغلي|وظيفتي)\s+([^؟?!.،,]+?)(?=\s+و(?:هدفي|بحب|أحب|احب|مبحبش|اسمي|ساكن)|$)/i);
if (jobM && !has(t, ['بشتغل ايه', 'شغلي ايه', 'وظيفتي ايه'])) {
var jv = clean(jobM[1]).replace(/^في\s+/, '');
if (jv && jv.length <= 40) { session.job = jv; session.facts['شغلي'] = { key: 'شغلي', val: jv }; changed.push('بتشتغل ' + jv); }
}
var goalM = raw.match(/(?:هدفي|حلمي)\s+([^؟?!.،,]+?)(?=\s+و(?:بحب|أحب|احب|مبحبش|اسمي|ساكن)|$)/i);
if (goalM && !has(t, ['هدفي ايه', 'حلمي ايه'])) {
var gv = clean(goalM[1]);
if (gv && gv.length <= 60) { session.goal = gv; session.facts['هدفي'] = { key: 'هدفي', val: gv }; changed.push('هدفك ' + gv); }
}
if (changed.length) {
syncFacts(session);
return { reply: 'حفظتها عندي حبيبي ♥️: ' + changed.join('، ') + '. لو غيّرت رأيك قولي وأنا أحدّثها.' };
}
var asksName = has(t, ['اسمي ايه', 'ما اسمي', 'فاكر اسمي']);
var asksLikes = has(t, ['بحب ايه', 'احب ايه', 'ايه اللي بحبه', 'فاكر بحب']);
var asksDislikes = has(t, ['مبحبش ايه', 'ايه اللي مبحبوش', 'ما الذي اكرهه']);
var asksCity = has(t, ['ساكن فين', 'انا فين', 'انا منين']);
var asksJob = has(t, ['بشتغل ايه', 'شغلي ايه', 'وظيفتي ايه']);
var asksGoal = has(t, ['هدفي ايه', 'حلمي ايه']);
if (asksName || asksLikes || asksDislikes || asksCity || asksJob || asksGoal || has(t, ['فاكرني', 'تعرف عني ايه', 'قول اللي تعرفه عني'])) {
var bits = [];
if (asksName || has(t, ['فاكرني', 'تعرف عني'])) bits.push(session.name ? 'اسمك ' + session.name : 'لسه ما قولتليش اسمك');
if (asksCity || has(t, ['فاكرني', 'تعرف عني'])) { if (session.city) bits.push('ساكن في ' + session.city); }
if (asksLikes || has(t, ['فاكرني', 'تعرف عني'])) bits.push(session.likes.length ? 'بتحب ' + session.likes.join(' و') : 'لسه ما قولتليش بتحب إيه');
if (asksDislikes || has(t, ['فاكرني', 'تعرف عني'])) { if (session.dislikes.length) bits.push('ومبتحبش ' + session.dislikes.join(' و')); }
if (asksJob || has(t, ['فاكرني', 'تعرف عني'])) { if (session.job) bits.push('بتشتغل ' + session.job); else if (asksJob) bits.push('لسه ما قولتليش بتشتغل إيه'); }
if (asksGoal || has(t, ['فاكرني', 'تعرف عني'])) { if (session.goal) bits.push('وهدفك ' + session.goal); else if (asksGoal) bits.push('لسه ما قولتليش هدفك'); }
if (has(t, ['فاكرني', 'تعرف عني'])) {
if (session.color) bits.push('لونك المفضل ' + session.color);
if (session.food) bits.push('أكلتك المفضلة ' + session.food);
if (session.hobby) bits.push('هوايتك ' + session.hobby);
if (session.age) bits.push('عمرك ' + session.age + ' سنة');
}
return { reply: 'أيوه فاكرك حبيبي ♥️: ' + bits.join('، ') + '.' };
}
return null;
}
function conceptFollowUp(t, session, ctx) {
if (!session || !session.lastConcept || !ctx || !ctx.concepts) return null;
if (t.split(' ').length > 6) return null;
var c = null;
ctx.concepts.forEach(function (x) { if (x.title === session.lastConcept) c = x; });
if (!c) return null;
if (/^(طب )?(ليه|لماذا|عشان ايه)$/.test(t)) {
return { reply: 'ليه؟ عشان ' + c.how + '\n\nوالنتيجة: ' + c.why + '\n(المصدر: ' + c.s + ')' };
}
if (/^(طب )?(ازاي|كيف|بيحصل ازاي)$/.test(t)) {
return { reply: 'بيحصل إزاي؟ ' + c.how + '\n\nمثال: ' + c.ex + '\n(المصدر: ' + c.s + ')' };
}
if (has(t, ['بسطها', 'اشرح ببساطه', 'مش فاهم', 'يعني ايه ده'])) {
return { reply: 'ببساطة حبيبي ♥️: ' + c.core + '\nزي كده: ' + c.ex };
}
if (has(t, ['اشرح بالتفصيل', 'فصل اكتر', 'تفاصيل اكتر'])) {
return { reply: c.title + ' بالتفصيل حبيبي ♥️:\n' + c.core + '\n\nإزاي: ' + c.how + '\n\nليه مهم: ' + c.why + '\n\nمثال: ' + c.ex + '\n(المصدر: ' + c.s + ')' };
}
if (has(t, ['هات مثال', 'مثال تاني', 'اديني مثال'])) {
return { reply: 'مثال على ' + c.title + ': ' + c.ex + '\n\nوأهمية ده: ' + c.why + '\n(المصدر: ' + c.s + ')' };
}
return null;
}
function advice(raw, t, session) {
if (has(t, ['بتحبني', 'انت بتحبني', 'تحبني'])) {
return { reply: 'أيوه حبيبي ♥️ أنا AMXO AI، مساعدك الشخصي وصاحبك، وموجود عشان أدردش معاك وأصنع لك صور وفيديوهات وأساعدك. تحب نعمل إيه سوا؟' };
}
if (has(t, ['انت حقيقي', 'انت روبوت', 'حقيقي ولا روبوت', 'انت انسان', 'انت بني ادم'])) {
return { reply: 'أنا AMXO AI حبيبي ♥️ مساعد ذكاء اصطناعي أنشأه وطوّره أحمد مصطفى، مش إنسان ولا روبوت بجسم، لكني أدردش معاك وأصنع صور وفيديوهات وأساعدك من عقلي ومعرفتي.' };
}
if (has(t, ['اخس', 'تخسيس', 'انقاص الوزن', 'انزل وزني', 'رجيم', 'دايت']) && !has(t, ['وصفه', 'اكله'])) {
var kg = (t.match(/(\d+)\s*(كيلو|كجم)/) || [])[1];
return { reply: 'تمام.' + (kg ? ' هدفك تنزل ' + kg + ' كيلو، وده يتعمل بهدوء وأمان:' : ' نخس بهدوء وأمان:') +
'\n1) قلل السعرات باعتدال: شيل المشروبات الغازية والحلويات والمقليات أولًا.\n2) بروتين وخضار في كل وجبة عشان تشبع.\n3) امشِ 30 دقيقة يوميًا على الأقل وزوّدها تدريجيًا.\n4) نام كويس واشرب مية، واوزن نفسك مرة أسبوعيًا بس.\nالمعدل الآمن غالبًا نصف كيلو إلى كيلو أسبوعيًا. ولو عندك مرض مزمن أو بتاخد دواء، استشير طبيبك قبل أي نظام.' };
}
if (has(t, ['صداع', 'راسي بيوجعني', 'دماغي بتوجعني', 'وجع راس'])) {
return { reply: 'سلامتك. الصداع البسيط غالبًا من قلة نوم أو جفاف أو إجهاد عين أو توتر. اشرب مية، ريّح في مكان هادئ وضلمة شوية، وبعّد عن الشاشة.\n⚠️ لو الصداع شديد جدًا فجأة، أو معاه ضعف أو تنميل أو اضطراب رؤية أو كلام أو قيء متكرر، روح للطوارئ فورًا. ولو بيتكرر كتير، اكشف عند طبيب.' };
}
if (has(t, ['واثق في نفسي', 'ثقه بالنفس', 'ثقتي بنفسي', 'مش واثق'])) {
return { reply: 'الثقة بتتبني حبيبي ♥️ مش بتتولد: حط هدف صغير كل يوم وحققه، استعد كويس قبل أي موقف، اتكلم ببطء ووضوح، وبطّل تقارن نفسك بغيرك. وسجّل إنجازاتك الصغيرة، هتشوف الفرق بنفسك. تحب نبدأ بهدف صغير النهارده؟' };
}
if (has(t, ['احفظ بسرعه', 'احفظ للمذاكره', 'الحفظ السريع', 'مش بعرف احفظ', 'انسى بسرعه'])) {
return { reply: 'طريقة الحفظ اللي بتثبت حبيبي ♥️: افهم الأول، بعدين اقفل الكتاب وحاول تفتكر بصوتك، وكرر بعد يوم و3 أيام وأسبوع، واربط المعلومة بصورة أو مثال من حياتك. ونام كويس، النوم بيثبت الذاكرة. تحب أعملك جدول مذاكرة؟' };
}
if (has(t, ['مدير صعب', 'مديري صعب', 'مديري بيضايقني', 'مشاكل مع المدير'])) {
return { reply: 'مع المدير الصعب خليك هادي ومهني حبيبي ♥️: افهم أولوياته، وثّق الاتفاقات كتابة، وقدم الحل مع المشكلة، واطلب ملاحظات محددة بدل النقد العام، ومتاخدش الكلام بشكل شخصي. ولو وصلت لإهانة أو ظلم متكرر، وثّق الوقائع واطلب دعم الموارد البشرية.' };
}
if (has(t, ['اتعلم برمجه', 'ابدا برمجه', 'تعلم البرمجه', 'نفسي ابقى مبرمج']) && !has(t, ['خطه', '30 يوم', 'في شهر'])) {
return { reply: 'ابدأ ببساطة حبيبي ♥️: اختار لغة واحدة، بايثون لو عايز بداية سهلة، واتعلم المتغيرات والشروط والحلقات والدوال، وبعدها اعمل مشروع صغير كل أسبوع: آلة حاسبة، لعبة تخمين، قائمة مهام. ساعة تطبيق يوميًا أثبت من مشاهدة كتير. تحب أعملك خطة 30 يوم؟' };
}
if (has(t, ['اتعلم انجليزي', 'ابدا انجليزي', 'انجليزي من الصفر', 'تعلم الانجليزيه']) && !has(t, ['خطه', '30 يوم', 'في شهر'])) {
return { reply: 'نبدأ من الصفر حبيبي ♥️: كلمات وعبارات يومية، اسمع 10 دقائق كل يوم، واتكلم بجمل بسيطة من أول يوم من غير خوف من الغلط، واحفظ الكلمة في جملة مش لوحدها. 20 دقيقة يوميًا بانتظام تكسب. تحب نمارس محادثة إنجليزية دلوقتي؟ قول «اتكلم معايا انجليزي».' };
}
if (has(t, ['قناه يوتيوب', 'قناة يوتيوب', 'ابدا يوتيوب', 'اعمل قناه'])) {
return { reply: 'لبدء قناة يوتيوب حبيبي ♥️: اختار مجال بتحبه وتعرفه، اعرف جمهورك، انشر بانتظام بعناوين واضحة وصورة مصغرة جذابة، واهتم بأول 30 ثانية، وراجع إحصاءات كل فيديو عشان تطور اللي بعده. ومتشتريش مشتركين أبدًا. تحب أفكار فيديوهات لمجالك؟' };
}
if (has(t, ['اوفر فلوس', 'ادخر من مرتبي', 'مرتبي قليل', 'مش بعرف اوفر'])) {
return { reply: 'التوفير من مرتب قليل يبدأ صغير حبيبي ♥️: أول ما تقبض شيل 5% على جنب قبل أي صرف، سجّل مصاريفك أسبوعين هتشوف التسريبات، واشتري بقائمة، وابني صندوق طوارئ واحدة واحدة. ادخر الأول وبعدين اصرف الباقي. تحب أحسب لك خطة ادخار برقم ومدة؟' };
}
var mult = t.match(/جدول ضرب\s*(\d+)/);
if (mult) {
var mn = parseInt(mult[1], 10), rows = [];
for (var mi = 1; mi <= 10; mi++) rows.push(mn + ' × ' + mi + ' = ' + (mn * mi));
return { reply: 'جدول ضرب ' + mn + ' حبيبي ♥️:\n' + rows.join('\n') + '\nتحب أختبرك فيه سؤال سؤال؟' };
}
var shortStory = t.match(/^(?:اكتب|اكتبلي|اعمل|احكي|احكيلي|الف|عايز|عاوز)\s+(?:لي\s+)?(?:قصه|حكايه)\s+قصيره\s+عن\s+(.+)$/) ||
t.match(/^(?:قصه|حكايه)\s+قصيره\s+عن\s+(.+)$/);
if (shortStory) {
var storyTopic = clean(shortStory[1]);
if (/روبوت/.test(storyTopic)) {
return { reply: 'حكاية روبوت بيحلم 🤖\n\nفي مختبر صغير مليان أسلاك وأضواء ملونة، كان فيه روبوت اسمه نور، شغلته يرتب الأدوات ويسقي الزرع اللي جنب الشباك. كل ليلة، لما المختبر يهدى، نور يقف قدام الشباك ويبص للنجوم، ويحلم إنه يطير فوق المدينة ويلمس السحاب بإيده المعدنية.\n\nوفي ليلة، المهندسة اللي صنعته لاحظت إنه رسم على شاشته نجمة وجناحين. ابتسمت وقالت له: «الحلم مش عطل يا نور، الحلم بداية اختراع». فصنعت له جناحين خفاف من ألياف قوية، وطار نور فوق المختبر دقيقة واحدة بس، لكنها كانت أسعد دقيقة في عمره.\n\nومن يومها، بقى نور يرتب الأدوات بالنهار، وبالليل يرسم أحلامه على الشاشة. العبرة: اللي بيحلم بصدق، بيبدأ أول خطوة في تحقيق حلمه.' };
}
return { reply: 'حكاية قصيرة عن ' + storyTopic + ' 📚\n\nكان يا ما كان، في مكان هادي قريب من قلوب الناس، بدأت حكاية ' + storyTopic + ' بسؤال صغير: «هو ممكن الحلم يبقى حقيقة؟». صاحب الحكاية ما استسلمش للخوف، وخطى خطوة ورا خطوة، وكل ما يقابل صعوبة يتعلم منها حاجة جديدة.\n\nوفي آخر الطريق، اكتشف إن السر مش في القوة ولا الحظ، السر في الصبر وإن الواحد يكمل حتى لو الطريق طويل. وابتسم وهو بيقول: «أنا ما وصلتش بسرعة، بس وصلت بقلبي». العبرة: الأحلام الصادقة بتحب اللي يصبر عليها.' };
}
if (has(t, ['حدوته', 'قصه قبل النوم', 'حكايه قبل النوم'])) {
return { reply: 'كان يا ما كان حبيبي ♥️ نجمة صغيرة اسمها نور، كانت بتخاف تلمع عشان فاكرة إن القمر أكبر منها. في ليلة غابت فيها السحاب، طفل صغير بص للسما وقال: «النجمة دي بتضحك لي». فهمت نور إن نورها الصغير وصل لقلب حد، فلمعت بفرح. العبرة: نورك مهما كان صغير، بيفرق مع حد. تصبح على خير 🌙' };
}
if (has(t, ['اركز في المذاكره', 'التركيز في المذاكره', 'مش بعرف اركز', 'سرحان في المذاكره'])) {
return { reply: 'للتركيز في المذاكرة حبيبي ♥️: حط الموبايل بعيد وصامت، ذاكر 25 دقيقة وراحة 5، وابدأ بأصعب درس وانت فايق، واكتب اللي فهمته بصوتك من غير ما تبص، ونام كويس. التركيز عضلة بتقوى بالتكرار. تحب أعملك جدول مذاكرة؟' };
}
if (has(t, ['مش بيسمع الكلام', 'ابني عنيد', 'بنتي عنيده', 'تربيه الاطفال', 'ابني بيضرب'])) {
return { reply: 'مع الطفل العنيد حبيبي ♥️: انزل لمستوى عينيه واتكلم بهدوء وحزم، اديله اختيارين مقبولين بدل أمر واحد، امدح السلوك الحلو فورًا، وثبّت القواعد من غير صراخ ولا ضرب، وخصص له وقت لعب معاك كل يوم. العند غالبًا طلب اهتمام أو استقلال. ولو السلوك شديد ومستمر، استشير مختص تربية.' };
}
if (has(t, ['مبيتكلمش كويس', 'تاخر الكلام', 'مش بيتكلم', 'تاخر النطق'])) {
return { reply: 'تأخر الكلام عند الأطفال له أسباب كتير، ومهم ما نستناش: اتكلم معاه كتير واقراله قصص وقلل الشاشات، والأهم اعرضه على طبيب أطفال ومختص تخاطب وسمع عشان تقييم بدري، لأن التدخل المبكر بيفرق جدًا. دي معلومات عامة مش تشخيص.' };
}
if (has(t, ['اتكلم قدام الناس', 'الكلام امام الجمهور', 'خايف اتكلم قدام', 'رهاب اجتماعي'])) {
return { reply: 'الكلام قدام الناس مهارة بتتدرّب حبيبي ♥️: حضّر 3 نقاط بس، اتدرب بصوت عالي وسجّل نفسك، ابدأ بجمهور صغير، وبص لشخص ودود واحد في كل مرة، وخد نفس بطيء قبل ما تبدأ. الخوف بيقل كل مرة. تحب نتدرب على عرض دقيقة واحدة؟' };
}
if (has(t, ['ابطل تدخين', 'الاقلاع عن التدخين', 'ابطل سجاير', 'ترك التدخين'])) {
return { reply: 'قرار عظيم حبيبي ♥️: حدد يوم للإقلاع خلال أسبوعين، شيل السجاير والولاعات، واكتب أسبابك وعلّقها، وجهّز بديل لوقت الرغبة (مشي 5 دقائق، مية، لبان)، واطلب دعم اللي حواليك. الرغبة الشديدة بتعدي غالبًا في دقائق. ولو احتجت، الطبيب يقدر يساعدك ببدائل نيكوتين مناسبة.' };
}
if (has(t, ['انترفيو بكره', 'عندي مقابله', 'مقابله شغل', 'انترفيو'])) {
return { reply: 'ربنا يوفقك حبيبي ♥️ للمقابلة: راجع الشركة والوظيفة، جهّز إجابة «عرف بنفسك» في دقيقة، وحضّر مثالين من شغلك بنتيجة واضحة، واسأل سؤالين ذكيين في الآخر، ونام بدري والبس مرتب ووصل قبل معادك. تحب نعمل مقابلة تجريبية دلوقتي؟' };
}
if (has(t, ['ايميل رسمي', 'بريد رسمي', 'اكتب ايميل'])) {
return { reply: '✉️ قالب إيميل رسمي حبيبي ♥️:\nالموضوع: [طلبك باختصار]\n\nالسيد/ة [الاسم] المحترم/ة،\nتحية طيبة وبعد،\nأكتب إليكم بخصوص [الموضوع]، وأرجو [طلبك بوضوح في جملة واحدة].\nأشكر لكم حسن تعاونكم، وأتطلع إلى ردكم الكريم.\n\nمع خالص التقدير،\n[اسمك] — [المسمى الوظيفي] — [رقم الهاتف]\nقولي الموضوع والطلب وأنا أكتبه لك جاهز.' };
}
if (has(t, ['ما هي الخليه', 'ايه هي الخليه', 'تعريف الخليه', 'وظيفه الخليه'])) {
return { reply: 'الخلية هي أصغر وحدة بناء ووظيفة في الكائن الحي. جواها نواة فيها المادة الوراثية، وسيتوبلازم بيحصل فيه معظم العمليات، وغشاء بينظم دخول المواد وخروجها. النبات عنده كمان جدار خلوي وبلاستيدات خضراء للبناء الضوئي.\n(المصدر: علم الأحياء العام)' };
}
if (has(t, ['عندي برد', 'نزله برد', 'عندي رشح', 'مزكم'])) {
return { reply: 'سلامتك. البرد العادي غالبًا فيروسي وبيتحسن بالراحة والسوائل الدافية والمية، ومسكن عند الحاجة حسب إرشاداته. المضاد الحيوي مش بيعالج البرد الفيروسي.\n⚠️ لو الحرارة عالية ومستمرة، أو ضيق نفس، أو ألم صدر، أو الأعراض طولت أكثر من 10 أيام، راجع طبيب.' };
}
if (has(t, ['انظم وقتي', 'تنظيم الوقت', 'اداره الوقت', 'وقتي بيضيع'])) {
return { reply: 'لتنظيم وقتك حبيبي ♥️: اكتب مهام بكره من بالليل، رتّبها: مهم وعاجل الأول، واشتغل بجلسات 25 دقيقة تركيز و5 راحة، وقول «لأ» للي مش أولوية، وراجع يومك 5 دقائق قبل النوم. تحب أعملك جدول يومي؟' };
}
if (has(t, ['serendipity'])) {
return { reply: 'كلمة serendipity معناها: اكتشاف حاجة حلوة أو مفيدة بالصدفة وانت بتدور على حاجة تانية، زي ما تلاقي كنز وانت بتدور على مفتاحك حبيبي ♥️.' };
}
if (has(t, ['مين اخترع الكهربا', 'من اخترع الكهرباء', 'مخترع الكهرباء'])) {
return { reply: 'الكهرباء ما اخترعهاش شخص واحد حبيبي ♥️: هي ظاهرة طبيعية درسها علماء كتير؛ فرانكلين أثبت طبيعتها الكهربائية في البرق، وفاراداي اكتشف الحث الكهرومغناطيسي أساس المولدات، وإديسون طوّر المصباح الكهربائي العملي وشبكات الإضاءة.\n(المصدر: تاريخ العلم العام)' };
}
if (has(t, ['اكبر محيط', 'ما اكبر المحيطات'])) {
return { reply: 'أكبر محيط في العالم هو المحيط الهادئ، وبيغطي حوالي ثلث سطح الأرض، وهو أكبر من مساحة اليابسة كلها مجتمعة.\n(المصدر: جغرافيا عامة)' };
}
if (has(t, ['اتعلم الرسم', 'تعلم الرسم', 'ازاي ارسم', 'احسن رسمي'])) {
return { reply: 'لتعلم الرسم حبيبي ♥️: ابدأ بأشكال بسيطة (دايرة ومربع ومثلث) وحوّلها لحاجات حقيقية، ارسم 15 دقيقة يوميًا من صور قدامك، اتعلم الظل والنور، ومتقارنش بدايتك بشغل المحترفين. ولو تحب أرسم لك صورة دلوقتي قولي «ارسم ...».' };
}
if (has(t, ['احسن خطي', 'تحسين الخط', 'خطي وحش'])) {
return { reply: 'لتحسين خطك حبيبي ♥️: امسك القلم براحة، اكتب ببطء على سطور مسطرة، درّب كل حرف لوحده صفحة، وحافظ على حجم ومسافات ثابتة بين الكلمات. 10 دقائق يوميًا لأسبوعين هتفرق جدًا.' };
}
if (has(t, ['اتعامل مع الغضب', 'انا عصبي', 'بغضب بسرعه', 'التحكم في الغضب'])) {
return { reply: 'وقت الغضب حبيبي ♥️: اسكت 10 ثواني وخد نفس بطيء، امشِ بعيد عن الموقف لو تقدر، ومتاخدش قرار وانت مولّع. وبعد ما تهدى، عبّر عن اللي ضايقك بكلام واضح من غير إهانة. ولو الغضب بيأذي علاقاتك أو شغلك باستمرار، مختص نفسي يقدر يساعدك.' };
}
if (has(t, ['حاسس بالوحده', 'انا وحيد', 'الشعور بالوحده'])) {
return { reply: 'أنا جنبك حبيبي ♥️ الوحدة شعور صعب بس بيعدي: كلّم شخص بتحبه النهارده ولو رسالة صغيرة، اخرج امشِ بين الناس، واشترك في نشاط بتحبه. واحكيلي، أنا سامعك. ولو الحزن مستمر وبيأثر على نومك وشغلك، كلم مختص نفسي، ده قوة مش ضعف.' };
}
if (has(t, ['اشتري موبايل', 'اختيار موبايل', 'موبايل جديد اختار'])) {
return { reply: 'لاختيار موبايل حبيبي ♥️: حدد ميزانيتك وأهم حاجة عندك (كاميرا ولا بطارية ولا ألعاب)، قارن المعالج والرام ومساحة التخزين وحجم البطارية، واتأكد من الضمان وتوفر قطع الغيار، ومتدفعش في مواصفات مش هتستخدمها. قولي ميزانيتك وأرشح لك مواصفات مناسبة.' };
}
if (!has(t, ['معادله']) && has(t, ['النبات بيصنع', 'البناء الضوئي', 'التمثيل الضوئي'])) {
return { reply: 'النبات بيصنع أكله بالبناء الضوئي: بياخد ضوء الشمس ومية من الجذور وثاني أكسيد الكربون من الهوا، وينتج جلوكوز (أكل وطاقة) ويطلع أكسجين. عشان كده النباتات رئة الكوكب حبيبي ♥️.\n(المصدر: علم الأحياء العام)' };
}
if (has(t, ['الدوره الدمويه', 'اشرح الدوره الدمويه'])) {
return { reply: 'الدورة الدموية حبيبي ♥️: القلب بيضخ الدم المحمل بالأكسجين من الرئتين للجسم كله عبر الشرايين، والدم الراجع المحمل بثاني أكسيد الكربون بيرجع عبر الأوردة للقلب ثم الرئتين عشان يتجدد. الدورة دي بتتكرر كل دقيقة تقريبًا وبتوصل الأكل والأكسجين لكل خلية.\n(المصدر: علم وظائف الأعضاء العام)' };
}
if (has(t, ['اصلي الفجر في معاده', 'اقوم للفجر', 'اصحى للفجر'])) {
return { reply: 'عشان تقوم للفجر حبيبي ♥️: نام بدري على قد ما تقدر، حط المنبه بعيد عن السرير، وجهّز هدومك ومية الوضوء من بالليل، واتفق مع صاحب يصحيك. وابدأ بيومين في الأسبوع وزوّد تدريجيًا، وربنا يعينك ويتقبل.' };
}
if (has(t, ['احفظ القران', 'حفظ القران', 'احفظ القران الكريم'])) {
return { reply: 'لحفظ القرآن حبيبي ♥️: ابدأ بآيات قليلة كل يوم بعد الفجر، اقرأها بتفسير مبسط واسمعها من قارئ، كررها 10 مرات وسمّعها من غير ما تبص، وراجع القديم قبل الجديد كل يوم، وسمّع على شيخ أو صاحب. القليل الدائم خير من الكثير المنقطع، وربنا يبارك لك.' };
}
if (has(t, ['ابر والدي', 'بر الوالدين', 'ازاي ابر'])) {
return { reply: 'بر الوالدين حبيبي ♥️: كلمهم بلطف ومتزعقش، اسأل عليهم وزرهم، ساعد في احتياجاتهم قبل ما يطلبوا، وادعيلهم دايمًا. قال الله: «وقضى ربك ألا تعبدوا إلا إياه وبالوالدين إحسانًا». ربنا يبارك لك فيهم ويرحم من رحل منهم.' };
}
if (has(t, ['انام بدري', 'النوم بدري', 'اصحى بدري'])) {
return { reply: 'للنوم بدري حبيبي ♥️: قدّم معاد نومك ربع ساعة كل يومين، اقفل الشاشات قبل النوم بساعة، خلي الأوضة ضلمة وباردة، واصحى في نفس المعاد حتى في الإجازة، واتعرض لشمس الصبح. جسمك هيتعود خلال أسبوعين.' };
}
if (has(t, ['مش عارف انام', 'مش قادر انام', 'عندي ارق', 'علاج الارق', 'بفكر كتير قبل النوم', 'التفكير مخليني صاحي'])) {
return { reply: 'حاسس بيك حبيبي ♥️ لما التفكير يصحيك: اكتب اللي شاغلك في ورقة قبل النوم واقفلها، ابعد عن الموبايل قبل النوم بساعة، ولو فضلت صاحي أكثر من 20 دقيقة قوم في نور هادي وارجع لما تنعس. قلل قهوة بعد العصر، وثبّت معاد صحيانك. ولو الأرق مستمر أسابيع وبيأثر على يومك، راجع طبيب.' };
}
if (has(t, ['مراتي زعلانه', 'زوجتي زعلانه', 'مراتي متضايقه', 'زعلت مراتي', 'جوزي زعلان', 'زوجي زعلان'])) {
return { reply: 'اهدى الأول حبيبي ♥️ وبعدين اسمعها للآخر من غير مقاطعة ولا دفاع، واعترف بالجزء اللي غلطت فيه واعتذر عنه بوضوح، واسألها: «إيه اللي يصلح الموضوع دلوقتي؟». متفتحش ملفات قديمة وانتوا سخنين، واتفقوا على خطوة عملية واحدة. الاعتذار الصادق مع فعل يتصلح بيه الغلط أقوى من الكلام.' };
}
if (has(t, ['بيخاف من الضلمه', 'خايف من الضلمه', 'الخوف من الظلام', 'بيخاف ينام لوحده'])) {
return { reply: 'خوف الطفل من الضلمة طبيعي حبيبي ♥️ متسخرش منه ولا تجبره: سيب نور ليلي خفيف، اعمل روتين نوم ثابت وقصة هادية، وخليه يختار لعبة تنام جنبه، وطمنه إنك قريب. قلّل النور تدريجيًا مع الوقت. ولو الخوف شديد ومستمر وبيأثر على نومه ويومه، استشير مختص أطفال.' };
}
if (has(t, ['اتوضي صح', 'ازاي اتوضا', 'طريقه الوضوء', 'كيفيه الوضوء', 'خطوات الوضوء'])) {
return { reply: 'الوضوء بالترتيب: النية، التسمية، غسل الكفين ثلاثًا، المضمضة والاستنشاق ثلاثًا، غسل الوجه ثلاثًا، غسل اليدين إلى المرفقين ثلاثًا (اليمنى ثم اليسرى)، مسح الرأس والأذنين مرة، ثم غسل الرجلين إلى الكعبين ثلاثًا (اليمنى ثم اليسرى).\n(المصدر: صفة وضوء النبي ﷺ في كتب السنة)' };
}
if (/ايهما افضل .+ ولا .+/.test(t) || /انهي احسن .+ ولا .+/.test(t)) {
var cmpM = t.match(/(?:ايهما افضل|انهي احسن)\s+(.+?)\s+ولا\s+(.+)$/);
var ca = cmpM ? cmpM[1] : 'الأول', cb = cmpM ? cmpM[2] : 'الثاني';
return { reply: 'المقارنة بين «' + ca + '» و«' + cb + '» حبيبي ♥️ مفيهاش فائز مطلق:\n• «' + ca + '» ينفعك أكثر لو هدفك العمق والتركيز وعندك وقت هادي.\n• «' + cb + '» ينفعك أكثر لو عايز سرعة وتصور بصري أو وقتك ضيق.\nالخلاصة العملية: امزج بينهم، وخلي اختيارك حسب هدفك ووقتك، مش حسب الموضة.' };
}
if (has(t, ['الغساله بتسرب', 'غساله بتسرب', 'تسريب الغساله', 'التلاجه مش بتبرد', 'الثلاجه لا تبرد'])) {
return { reply: 'سلامة الأول حبيبي ♥️: اقفل محبس المية وافصل الغسالة من الكهربا لو المية قريبة من الفيشة، ونشّف الأرض. بعدين بص على خرطوم الدخول والصرف والفلتر وكاوتش الباب، دول أشهر أسباب التسريب. لو التسريب من جسم الغسالة أو مش واضح مصدره، متشغلهاش واطلب فني، لأن المية مع الكهربا خطر.' };
}
if (has(t, ['انضف الشقه', 'تنضيف الشقه', 'انظف الشقه', 'تنظيف الشقه بسرعه'])) {
return { reply: 'تنضيف سريع حبيبي ♥️: شغّل مؤقت 20 دقيقة، ابدأ بجمع الكراكيب في سلة واحدة، بعدين المطبخ والحمام (أهم مكانين)، اكنس ومسح الأرض آخر حاجة، وافتح الشبابيك للتهوية. قسمها مناطق صغيرة ومتحاولش تعمل كل حاجة مرة واحدة.' };
}
if (has(t, ['احجزلي طياره', 'احجز طياره', 'حجز طيران', 'احجزلي تذكره'])) {
return { reply: 'أنا مقدرش أحجز أو أدفع مكانك حبيبي ♥️، بس أجهزك: قولي منين لفين والتاريخ وعدد المسافرين وميزانيتك، وأرتب لك مقارنة وخطة بحث، والحجز النهائي يكون من موقع شركة الطيران أو منصة حجز باسمك وبياناتك.' };
}
if (has(t, ['لفرنساوي', 'بالفرنساوي', 'للفرنسيه', 'بالفرنسيه']) && has(t, ['شكرا', 'صباح الخير', 'اهلا', 'مع السلامه'])) {
return { reply: 'بالفرنساوي حبيبي ♥️:\n• شكرًا: Merci (ميرسي)\n• صباح الخير: Bonjour (بونجور)\n• أهلًا: Salut (سالو)\n• مع السلامة: Au revoir (أو ريفوار)' };
}
if (has(t, ['بالالماني', 'للالمانيه', 'بالالمانيه']) && has(t, ['شكرا', 'صباح الخير', 'اهلا', 'مع السلامه'])) {
return { reply: 'بالألماني حبيبي ♥️:\n• صباح الخير: Guten Morgen (جوتن مورجن)\n• شكرًا: Danke (دانكه)\n• أهلًا: Hallo (هالو)\n• مع السلامة: Auf Wiedersehen (أوف فيدرزين)' };
}
if (has(t, ['مش فاهم الضرب', 'اشرح الضرب لطفل', 'الضرب لابني', 'يعلم ابنه الضرب'])) {
return { reply: 'اشرح الضرب كجمع متكرر حبيبي ♥️: 3 × 4 يعني 3 مجموعات في كل واحدة 4، أو 4 + 4 + 4 = 12. ارسمها بنجوم أو مكعبات، وابدأ بجدول 2 و5 و10 لأنه أسهل، وامدح كل خطوة. تحب أعملك تدريب صغير سؤال سؤال؟' };
}
if (has(t, ['اشرح الكسور لطفل', 'الكسور لطفل', 'كسور للاطفال'])) {
return { reply: 'الكسور يعني أجزاء من حاجة كاملة حبيبي ♥️: لو قسمنا بيتزا 4 أجزاء متساوية وأكلنا جزء، يبقى أكلنا ربع (1/4). الرقم اللي تحت يقول قسمنا على كام، واللي فوق أخدنا كام جزء. جرّب ترسم دايرة وتظلل نصها وربعها.' };
}
if (/اختبار رياضيات/.test(t)) {
return { reply: 'اختبار رياضيات سريع حبيبي ♥️:\n1) 47 + 38 = ؟\n2) 96 ÷ 8 = ؟\n3) 15 × 6 = ؟\n4) محيط مربع ضلعه 9 = ؟\n5) نصف الـ84 = ؟\nجاوب وأنا أصحح لك، أو قول «الإجابات» وأعرضها.' };
}
if (has(t, ['استثمرت', 'لو حطيت فلوسي']) && /عائد|عايد|فايده/.test(t)) {
var inv = t.match(/(\d+(?:\.\d+)?)\s*(الف|الاف|ألف)?[^0-9]*(\d+(?:\.\d+)?)\s*في الميه/);
if (inv) { var amt = parseFloat(inv[1]) * (inv[2] ? 1000 : 1), rate = parseFloat(inv[3]); var gain = amt * rate / 100;
return { reply: 'الحساب التقديري حبيبي ♥️: أصل المبلغ ' + amt.toLocaleString('ar-EG') + '، والعائد ' + rate + '٪ = ' + gain.toLocaleString('ar-EG') + '، فيبقى الإجمالي حوالي ' + (amt + gain).toLocaleString('ar-EG') + ' بعد سنة. ده تقدير حسابي، والعائد الحقيقي مش مضمون وبيتوقف على نوع الاستثمار ومخاطره.' }; }
}
if (has(t, ['ليه الدولار بيزيد', 'سعر الدولار بيزيد ليه', 'الدولار غلي ليه'])) {
return { reply: 'سعر الدولار بيزيد غالبًا لما الطلب عليه يزيد عن المعروض حبيبي ♥️: استيراد أكثر، أو خروج استثمارات أجنبية، أو قلة دخل العملة الصعبة من سياحة وتصدير وتحويلات، أو توقعات الناس نفسها بتزود الطلب. والعكس بيهدي السعر. دي أسباب عامة، والسعر الحالي نفسه معلومة حية تتجاب من مصدرها.' };
}
if (has(t, ['اجتماع مهم', 'عندي اجتماع', 'اجتماع بكره'])) {
return { reply: 'للاجتماع حبيبي ♥️: حدد هدفك في جملة واحدة، حضّر 3 نقاط بأرقام أو أمثلة، وجهّز رد على أصعب سؤال متوقع، وخد ملاحظات واكتب القرارات والمهام بعد الاجتماع على طول. ونام كويس الليلة دي، الحضور الهادي بيفرق.' };
}
if (has(t, ['زياده مرتب', 'زيادة مرتب', 'اطلب زياده', 'رفع راتبي', 'زياده في الراتب'])) {
return { reply: 'لطلب زيادة مرتب حبيبي ♥️: اختار وقت هادي بعد إنجاز واضح، جهّز قائمة بنتائجك بأرقام، واطلب رقمًا محددًا أو نطاقًا، واتكلم عن قيمتك للشغل مش احتياجك الشخصي. ولو اترفضت، اسأل: «إيه اللي يحقق الزيادة وامتى نراجعها؟» ووثّق الاتفاق.' };
}
if (has(t, ['خطاب استقاله', 'اكتب استقاله', 'صيغه استقاله'])) {
return { reply: '✉️ خطاب استقالة محترم حبيبي ♥️:\nالسيد/ة [اسم المدير] المحترم/ة،\nأتقدم باستقالتي من وظيفة [المسمى] اعتبارًا من [التاريخ]، لأسباب شخصية/مهنية.\nأشكركم على فترة العمل والدعم، وأنا مستعد لتسليم مهامي بشكل منظم خلال فترة الإشعار.\nمع خالص التقدير،\n[اسمك] — [التاريخ]\nقولي اسمك ووظيفتك والتاريخ وأنا أظبطه جاهز.' };
}
if (has(t, ['بيستغلني', 'صحبي بيستغل', 'صاحبي بيستغل', 'الناس بتستغلني'])) {
return { reply: 'حاسس بيك حبيبي ♥️: لاحظ النمط الأول، هل بيطلب دايمًا ومبيردش؟ حط حد واضح بهدوء: «مش هقدر المرة دي»، ومتبررش كتير. الصاحب الحقيقي هيحترم الحد، واللي يزعل من حدودك كان مستفيد من غيابها. وقلل اعتمادك عليه تدريجيًا.' };
}
if (has(t, ['اقلل استخدام الموبايل', 'ادمان الموبايل', 'الموبايل واخد وقتي', 'اقلل الموبايل'])) {
return { reply: 'لتقليل الموبايل حبيبي ♥️: اقفل إشعارات غير المهم، حط التطبيقات المشتتة في آخر شاشة، حدد أوقات بلا موبايل (الأكل وقبل النوم)، واستبدل العادة بحاجة جاهزة زي مشي أو كتاب. ابدأ بتقليل نص ساعة يوميًا وقيس تقدمك.' };
}
if (has(t, ['ضهري بيوجعني', 'الم ظهر', 'وجع ضهر', 'ظهري يؤلمني'])) {
return { reply: 'سلامتك. وجع الضهر من القعدة الطويلة شائع: قوم اتحرك كل 30-45 دقيقة، ظبط الكرسي بحيث ضهرك مسنود ورجليك على الأرض والشاشة في مستوى عينك، واعمل إطالات خفيفة ومشي يومي.\n⚠️ لو الوجع معاه تنميل أو ضعف في الرجل، أو بعد إصابة، أو بيزيد ومبيتحسنش، راجع طبيب.' };
}
if (has(t, ['عيني بتوجعني', 'اجهاد العين', 'عيني تعبانه من الشاشه'])) {
return { reply: 'لإجهاد العين من الشاشة حبيبي ♥️: قاعدة 20-20-20، كل 20 دقيقة بص لحاجة بعيدة 20 ثانية، ارمش كتير، ظبط إضاءة الشاشة على قد إضاءة الأوضة، وكبّر الخط. ولو الوجع مستمر أو معاه زغللة أو صداع متكرر، اكشف نظر.' };
}
if (has(t, ['احسن نومي', 'تحسين النوم', 'نومي وحش', 'جوده النوم'])) {
return { reply: 'لتحسين نومك حبيبي ♥️: مواعيد صحيان ثابتة كل يوم، شمس الصبح، قهوة قبل العصر بس، شاشات أقل قبل النوم بساعة، وأوضة ضلمة وباردة وهادية. القيلولة قصيرة وبدري لو لازم. ولو الشخير عالي مع توقف نفس، راجع طبيب.' };
}
if (has(t, ['تمارين لشد البطن', 'تمرين بطن', 'شد البطن في البيت'])) {
return { reply: 'تمارين بطن في البيت حبيبي ♥️ من غير أدوات:\n• بلانك 20-40 ثانية × 3\n• كرنش 12 عدة × 3\n• رفع رجلين وانت نايم 10 × 3\n• جسر أرداف 15 × 3\nابدأ على قدك وزوّد تدريجيًا، وشد البطن بييجي مع أكل متوازن ونوم كويس، ومفيش تمرين بيحرق دهون مكان واحد بس. ولو عندك مشكلة صحية اسأل طبيبك الأول.' };
}
if (has(t, ['اذكار بعد الصلاه', 'ذكر بعد الصلاه'])) {
return { reply: 'من أذكار بعد الصلاة: أستغفر الله ثلاثًا، «اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام»، سبحان الله 33، الحمد لله 33، الله أكبر 33، ثم «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»، وآية الكرسي.\n(المصدر: صحيح مسلم)' };
}
if (has(t, ['اتعلم تجويد', 'تعلم التجويد', 'احكام التجويد'])) {
return { reply: 'لتعلم التجويد حبيبي ♥️: ابدأ بالسماع من قارئ متقن وترديد آية آية، اتعلم مخارج الحروف ثم أحكام النون الساكنة والمدود، وسمّع على شيخ أو معلم لأن التجويد بيتلقى بالمشافهة مش بالقراءة لوحدها. ربع ساعة يوميًا بانتظام تكفي للبداية، وربنا يبارك لك.' };
}
if (has(t, ['اول واحد طلع الفضاء', 'اول انسان في الفضاء', 'من اول رائد فضاء'])) {
return { reply: 'أول إنسان طلع الفضاء هو يوري جاجارين من الاتحاد السوفيتي، في 12 أبريل 1961، ودار حوالين الأرض مرة واحدة في رحلة حوالي 108 دقائق.\n(المصدر: وكالة ناسا وموسوعات تاريخية)' };
}
var pctM = t.match(/نسبه\s+(\d+(?:\.\d+)?)\s+من\s+(\d+(?:\.\d+)?)/);
if (pctM && parseFloat(pctM[2])) { var pa = parseFloat(pctM[1]), pb = parseFloat(pctM[2]);
return { reply: pa + ' من ' + pb + ' = ' + pa + ' ÷ ' + pb + ' × 100 = ' + (Math.round(pa / pb * 10000) / 100) + '٪ حبيبي ♥️' }; }
if (has(t, ['there و their', 'there وtheir', 'الفرق بين there'])) {
return { reply: 'الفرق ببساطة حبيبي ♥️:\n• there = هناك (مكان): The book is there.\n• their = بتاعهم (ملكية): Their house is big.\n• there\'s = يوجد: There is a cat.\nحيلة: their فيها حرف i زي ملكية «ليّا»... افتكرها بالملكية.' };
}
return null;
}
function smallTalk(raw, t, session) {
if (has(t, ['انتحار', 'اموت نفسي', 'اقتل نفسي', 'اذي نفسي', 'مش عايز اعيش'])) return null;
if (has(t, ['اذكار الصباح', 'اذكار المساء'])) return null; 
if (/^(يا )?(صباح|صباحو)( الفل| الورد| النور| الخير| الجمال| الياسمين| الهنا| السعاده| الخيرات)?( والياسمين| والورد)?( يا \S+)?( عامل ايه| اخبارك ايه| اخبارك| ازيك)?$/.test(t) && has(t, ['صباح'])) return { reply: 'صباح الفل والياسمين حبيبي ♥️ يومك حلو إن شاء الله. أنا تمام، انت عامل إيه النهارده؟ تحب نبدأ بإيه؟' };
if (/^(يا )?(مساء|مسا|مساءو)( الفل| الورد| النور| الخير| الجمال| الياسمين| الهنا| السعاده)?( والياسمين| والورد)?( يا \S+)?( عامل ايه| اخبارك ايه| اخبارك| ازيك)?$/.test(t) && has(t, ['مسا'])) return { reply: 'مساء النور حبيبي ♥️ نورت. أنا تمام، انت عامل إيه؟ تحب ندردش ولا أعملك صورة أو فيديو؟' };
if (/^(ايه الدنيا|اخبار الدنيا ايه|الدنيا عامله ايه|ايه الاخبار|اخبارك ايه)( يا \S+)?$/.test(t)) return { reply: 'الدنيا تمام حبيبي ♥️ وأنا جاهز ليك. انت أخبارك إيه؟ تحب ندردش ولا أعملك صورة أو فيديو؟' };
if (/^(تمام|كويس|بخير|الحمد لله|تمام الحمد لله|الحمد لله تمام|انا تمام|انا كويس|بخير الحمد لله|زي الفل|تمام وانت|كويس وانت)( يا \S+)?$/.test(t)) return { reply: 'الحمد لله حبيبي ♥️ مبسوط إنك تمام. تحب نعمل إيه دلوقتي؟ دردشة ولا صورة ولا فيديو؟' };
if (/^(تصبح علي خير|تصبحوا علي خير|انا هنام|رايح انام)$/.test(t)) return { reply: 'وانت من أهله حبيبي ♥️ نوم هادي وأحلام حلوة، وأنا مستنيك بكره نكمل.' };
if (/^(سلامات|اهلا وسهلا|يا هلا|نورت)( يا \S+)?$/.test(t)) return { reply: 'أهلًا وسهلًا حبيبي ♥️ نورت AMXO. عامل إيه؟' };
if (/^(شكرا|متشكر|تسلم|الف شكر)( يا \S+| ليك| لك| اوي| جدا)?$/.test(t)) return { reply: 'العفو حبيبي ♥️، أنا في خدمتك دايمًا.' };
if (has(t, ['انت بتفهمني', 'بتفهمني', 'فاهمني'])) return { reply: 'أيوه فاهمك حبيبي ♥️ ولو حاجة وقعت مني قولي «بسطها» أو صيغها بكلمات تانية وأنا أظبطها على طول.' };
if (has(t, ['مش فاهمك', 'كلامك صعب', 'كلامك معقد', 'مش فاهم كلامك'])) {
if (session) { session.style = 'short'; session.simple = true; }
return { reply: 'حقك عليا حبيبي ♥️ هبسّط كلامي من دلوقتي: جمل قصيرة ومصرية سهلة. قولي السؤال تاني وأجاوبك ببساطة.' };
}
if (has(t, ['اتكلم مصري', 'كلمني مصري', 'خليك بسيط', 'اتكلم بسيط'])) {
if (session) { session.simple = true; }
return { reply: 'حاضر حبيبي ♥️ من دلوقتي كلامي مصري بسيط وقريب منك.' };
}
if (has(t, ['رد عليا قصير', 'ردودك قصيره', 'اختصر', 'اتكلم باختصار', 'رد باختصار', 'خليك مختصر', 'خلي الرد مختصر', 'رد مختصر'])) {
if (session) session.style = 'short';
return { reply: 'تمام حبيبي ♥️ ردودي هتبقى قصيرة ومباشرة.' };
}
if (has(t, ['اشرح بالتفصيل', 'ردودك مفصله', 'فصل اكتر']) && !(session && session.lastConcept)) {
if (session) session.style = 'detailed';
return { reply: 'تمام حبيبي ♥️ هشرح بالتفصيل وبأمثلة. اسألني عن أي موضوع.' };
}
if (has(t, ['انا جعان', 'جعان اوي', 'نفسي اكل']) && t.split(' ').length <= 8) return { reply: 'بالهنا مقدمًا حبيبي ♥️ تحب أكلة سريعة ولا طبخة بيت؟ قولي اللي عندك في التلاجة وأقترح لك وصفة.' };
if (has(t, ['انا نعسان', 'عايز انام', 'نعسان اوي']) && t.split(' ').length <= 8) return { reply: 'النوم سلطان حبيبي ♥️ لو تقدر ريّح شوية، ولو لازم تكمل اشرب مية واتحرك دقيقتين. تحب أظبط لك منبه أو خطة نوم؟' };
if (has(t, ['يوم طويل', 'النهارده طويل', 'يوم مرهق']) && t.split(' ').length <= 8) return { reply: 'حاسس بيك حبيبي ♥️ الأيام الطويلة بتخلص. خد بريك صغير، واحكيلي إيه أكتر حاجة تعبتك النهارده.' };
if (has(t, ['عايز اضحك', 'ضحكني', 'قول نكته', 'نكته'])) {
var jokes = ['مرة واحد اشترى ساعة ضد المية، حطها في الحوض وفضل مستنيها تعوم!', 'ليه القط ما بيحبش الكمبيوتر؟ عشان الماوس بيجري منه!', 'مرة واحد راح يشتري نضارة شمس، قال للبائع: عايزها تحجب الشمس بس ما تحجبش الرؤية!'];
return { reply: jokes[((session ? session.turns : 0)) % jokes.length] + ' 😄' };
}
if (session && session.awaiting === 'moodReason' && t.split(' ').length <= 8 && !/(^| )(ارسم|ابحث|وقف|شغل|اعمل|علمني|افتح|قفل)( |$)/.test(t)) {
session.awaiting = null;
return { reply: 'فهمتك حبيبي ♥️، «' + clean(raw) + '» فعلًا ممكن تتعب. خد نفس وريّح شوية، ولو تحب أعملك صورة أو فيديو يغيّر مودك، أو نرتب اللي مضايقك خطوة خطوة.' };
}
if (has(t, ['زهقان', 'ملان', 'حاسس بملل', 'مش عارف اعمل ايه']) && t.split(' ').length <= 8) {
if (session) session.mood = 'زهقان';
return { reply: 'تعالى نكسر الزهق حبيبي ♥️ تحب أعملك إيه؟\n1) صورة نيون من وصفك 🎨\n2) فيديو قصير بمشاهد 🎬\n3) لعبة أو نكتة 😄\nقولي رقم أو «اختار انت».' };
}
if (/^(اختار انت|اختار انت يا ايمو|اختار انت يا ايميو|على ذوقك)$/.test(t)) {
return { reply: 'اخترت لك صورة حبيبي ♥️ قولي وصف بسيط زي «ارسم قط لابس نضارة في مدينة نيون»، أو قولي «فيديو عن البحر» وأنا أعمله فورًا.' };
}
if (has(t, ['انا تعبان', 'تعبان اوي', 'مرهق', 'مجهد']) && t.split(' ').length <= 8) {
if (session) { session.mood = 'تعبان'; session.awaiting = 'moodReason'; }
return { reply: 'سلامتك حبيبي ♥️ التعب وحش. ده تعب جسم ولا ضغط ومشاغل؟ قولي بكلمة واحدة، وأنا أظبط لك راحة أو خطة خفيفة على قد طاقتك.' };
}
if (has(t, ['انا زعلان', 'مخنوق', 'مضايق', 'حزين']) && t.split(' ').length <= 8) {
if (session) { session.mood = 'زعلان'; session.awaiting = 'moodReason'; }
return { reply: 'أنا جنبك حبيبي ♥️ احكيلي إيه اللي مضايقك بكلمات بسيطة، وهنفككه مع بعض من غير استعجال.' };
}
if (has(t, ['قلقان', 'متوتر', 'خايف']) && t.split(' ').length <= 8) {
if (session) { session.mood = 'قلقان'; session.awaiting = 'moodReason'; }
return { reply: 'خد نفس عميق حبيبي ♥️ القلق بيكبر لما يفضل في دماغنا. إيه أكتر حاجة مقلقاك دلوقتي؟ نكتبها ونقسمها لخطوة صغيرة واحدة.' };
}
if (has(t, ['انا مبسوط', 'فرحان', 'سعيد النهارده']) && t.split(' ').length <= 8) {
if (session) session.mood = 'مبسوط';
return { reply: 'يا سلام حبيبي ♥️ فرحك يفرحني. إيه الحلو اللي حصل؟ واحكيلي ونحتفل بيه، أو أعملك صورة وفيديو على مودك.' };
}
if (has(t, ['مش عارف ابدا', 'تايه', 'محتار ابدا منين']) && t.split(' ').length <= 8) {
return { reply: 'ولا يهمك حبيبي ♥️ نبدأ بأصغر خطوة: قولي الهدف في جملة، وأنا أقسمه لك لخطوات وأبدأ معاك بأول واحدة دلوقتي.' };
}
if (has(t, ['وحشتني', 'انت صاحبي', 'بحبك يا ايمو', 'بحبك يا ايميو', 'بحبك'])) {
return { reply: 'وانت كمان غالي عليا حبيبي ♥️ أنا AMXO AI، مساعدك الشخصي وصاحبك في الدردشة والصور والفيديوهات. تحب نعمل إيه سوا؟' };
}
if (has(t, ['دردش معايا', 'نتكلم شويه', 'كلمني شويه', 'عايز اتكلم'])) {
var name = session && session.name ? ' يا ' + session.name : '';
var like = session && session.likes && session.likes.length ? ' لسه فاكر إنك بتحب ' + session.likes[0] + '،' : '';
return { reply: 'أهلًا بيك' + name + ' حبيبي ♥️' + like + ' عامل إيه النهارده بجد؟ واحكيلي عن يومك أو أي فكرة في بالك.' };
}
return null;
}
function voiceControl(t) {
if (has(t, ['صوتك رجالي', 'خلي صوتك رجالي', 'ازاي اخلي صوتك رجالي', 'صوت رجالي'])) {
return { reply: 'تمام حبيبي ♥️ صوتي مضبوط رجالي: بختار صوت عربي رجالي من جهازك وأبعد عن النسائي، وبنبرة أعمق. وده أقرب صوت لصوتك الأساسي لحد ما نموذج صوتك المدرب يجهز.', voiceProfile: 'natural' };
}
if (has(t, ['صوتك اعمق', 'خلي صوتك اعمق', 'اتكلم بهدوء', 'صوتك اهدي', 'صوتك اهدى'])) {
return { reply: 'حاضر حبيبي ♥️ خليت صوتي أعمق وأهدى، رجالي وهادي.', voiceProfile: 'calm' };
}
if (has(t, ['اتكلم اسرع', 'صوتك اسرع', 'سرع صوتك'])) {
return { reply: 'تمام حبيبي ♥️ هتكلم أسرع شوية وبنفس النبرة الرجالية.', voiceProfile: 'fast' };
}
if (has(t, ['اتكلم ابطا', 'صوتك ابطا', 'بطا صوتك'])) {
return { reply: 'حاضر حبيبي ♥️ هتكلم أبطأ وأوضح.', voiceProfile: 'calm' };
}
if (has(t, ['صوتك حماسي', 'اتكلم بحماس'])) {
return { reply: 'يلا بينا حبيبي ♥️ صوتي بقى حماسي من غير ما يبقى حاد.', voiceProfile: 'enthusiastic' };
}
return null;
}
function detect(raw, session, ctx) {
var t = norm(raw);
if (session && session.awaiting && /(^| )(وقف|شغل|ارسم|ابحث)( |$)/.test(t)) session.awaiting = null;
if (!t) return null;
if (has(t, ['ترجم', 'ترجمه', 'translate']) && !has(t, ['فرنساوي', 'الماني', 'فرنسيه', 'المانيه'])) return null; 
if (raw.length > 220) return null; 
return mediaFollowUp(raw, t, session, ctx) || memory(raw, t, session) || voiceControl(t) ||
conceptFollowUp(t, session, ctx) || advice(raw, t, session) || smallTalk(raw, t, session);
}
function isChatRequest(raw, session, ctx) { return !!detect(raw, session, ctx); }
return { detect: detect, isChatRequest: isChatRequest, norm: norm };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioWorld = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'()[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
var CITIES = [
['القاهرة', 30.0444, 31.2357, 2, ['قاهره', 'cairo']],
['الإسكندرية', 31.2001, 29.9187, 2, ['اسكندريه', 'alexandria']],
['الجيزة', 30.0131, 31.2089, 2, ['جيزه']],
['المنصورة', 31.0409, 31.3785, 2, ['منصوره']],
['الأقصر', 25.6872, 32.6396, 2, ['اقصر', 'luxor']],
['أسوان', 24.0889, 32.8998, 2, ['اسوان', 'aswan']],
['الغردقة', 27.2579, 33.8116, 2, ['غردقه']],
['شرم الشيخ', 27.9158, 34.3310, 2, ['شرم']],
['الرياض', 24.7136, 46.6753, 3, ['رياض', 'riyadh']],
['جدة', 21.4858, 39.1925, 3, ['جده', 'jeddah']],
['مكة المكرمة', 21.3891, 39.8579, 3, ['مكه', 'mecca']],
['المدينة المنورة', 24.5247, 39.5692, 3, ['المدينه المنوره', 'مدينه منوره']],
['دبي', 25.2048, 55.2708, 4, ['dubai']],
['أبوظبي', 24.4539, 54.3773, 4, ['ابو ظبي', 'ابوظبي']],
['الدوحة', 25.2854, 51.5310, 3, ['دوحه', 'doha']],
['الكويت', 29.3759, 47.9774, 3, ['مدينه الكويت', 'kuwait']],
['المنامة', 26.2285, 50.5860, 3, ['منامه']],
['مسقط', 23.5880, 58.3829, 4, ['muscat']],
['بغداد', 33.3152, 44.3661, 3, ['baghdad']],
['دمشق', 33.5138, 36.2765, 3, ['damascus']],
['بيروت', 33.8938, 35.5016, 2, ['beirut']],
['عمّان', 31.9454, 35.9284, 3, ['عمان', 'amman']],
['القدس', 31.7683, 35.2137, 2, ['jerusalem']],
['غزة', 31.5017, 34.4668, 2, ['غزه', 'gaza']],
['الخرطوم', 15.5007, 32.5599, 2, ['khartoum']],
['طرابلس', 32.8966, 13.1938, 2, ['tripoli']],
['تونس', 36.8065, 10.1815, 1, ['tunis']],
['الجزائر', 36.7538, 3.0588, 1, ['algiers']],
['الرباط', 34.0209, -6.8416, 1, ['rabat']],
['الدار البيضاء', 33.5731, -7.5898, 1, ['كازابلانكا', 'casablanca']],
['نواكشوط', 18.0858, -15.9785, 0, []],
['صنعاء', 15.3694, 44.1910, 3, ['sanaa']],
['إسطنبول', 41.0082, 28.9784, 3, ['اسطنبول', 'istanbul']],
['أنقرة', 39.9334, 32.8597, 3, ['انقره', 'ankara']],
['لندن', 51.5074, -0.1278, 0, ['london']],
['باريس', 48.8566, 2.3522, 1, ['paris']],
['برلين', 52.5200, 13.4050, 1, ['berlin']],
['روما', 41.9028, 12.4964, 1, ['rome']],
['مدريد', 40.4168, -3.7038, 1, ['madrid']],
['أمستردام', 52.3676, 4.9041, 1, ['امستردام', 'amsterdam']],
['فيينا', 48.2082, 16.3738, 1, ['vienna']],
['أثينا', 37.9838, 23.7275, 2, ['اثينا', 'athens']],
['موسكو', 55.7558, 37.6173, 3, ['moscow']],
['نيويورك', 40.7128, -74.0060, -5, ['new york']],
['واشنطن', 38.9072, -77.0369, -5, ['washington']],
['لوس أنجلوس', 34.0522, -118.2437, -8, ['لوس انجلوس', 'los angeles']],
['شيكاغو', 41.8781, -87.6298, -6, ['chicago']],
['تورونتو', 43.6532, -79.3832, -5, ['toronto']],
['طوكيو', 35.6762, 139.6503, 9, ['tokyo']],
['بكين', 39.9042, 116.4074, 8, ['beijing']],
['شنغهاي', 31.2304, 121.4737, 8, ['shanghai']],
['سيول', 37.5665, 126.9780, 9, ['seoul']],
['بانكوك', 13.7563, 100.5018, 7, ['bangkok']],
['كوالالمبور', 3.1390, 101.6869, 8, ['kuala lumpur']],
['سنغافورة', 1.3521, 103.8198, 8, ['سنغافوره', 'singapore']],
['جاكرتا', -6.2088, 106.8456, 7, ['jakarta']],
['نيودلهي', 28.6139, 77.2090, 5.5, ['دلهي', 'delhi']],
['مومباي', 19.0760, 72.8777, 5.5, ['mumbai']],
['كراتشي', 24.8608, 67.0011, 5, ['karachi']],
['طهران', 35.6892, 51.3890, 3.5, ['tehran']],
['سيدني', -33.8688, 151.2093, 10, ['sydney']],
['جوهانسبرغ', -26.2041, 28.0473, 2, ['johannesburg']],
['نيروبي', -1.2921, 36.8219, 3, ['nairobi']],
['أديس أبابا', 8.9806, 38.7578, 3, ['اديس ابابا']],
['لاغوس', 6.5244, 3.3792, 1, ['lagos']],
['ساو باولو', -23.5505, -46.6333, -3, ['sao paulo']]
];
var KAABA = { lat: 21.4225, lon: 39.8262 };
var COMPASS = ['الشمال', 'الشمال الشرقي', 'الشرق', 'الجنوب الشرقي', 'الجنوب', 'الجنوب الغربي', 'الغرب', 'الشمال الغربي'];
function findCities(t) {
var found = [];
CITIES.forEach(function (c) {
var names = [norm(c[0])].concat(c[4].map(norm));
var best = -1;
names.forEach(function (n) {
var i = (' ' + t + ' ').indexOf(' ' + n + ' ');
if (i >= 0 && (best < 0 || i < best)) best = i;
else if (i < 0) { var j = t.indexOf(n); if (j >= 0 && (best < 0 || j < best)) best = j; }
});
if (best >= 0) found.push({ name: c[0], lat: c[1], lon: c[2], tz: c[3], at: best });
});
found.sort(function (a, b) { return a.at - b.at; });
return found;
}
function rad(d) { return d * Math.PI / 180; }
function distanceKm(a, b) {
var dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
function bearing(a, b) {
var dLon = rad(b.lon - a.lon);
var y = Math.sin(dLon) * Math.cos(rad(b.lat));
var x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(dLon);
return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function compass(deg) { return COMPASS[Math.round(deg / 45) % 8]; }
function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function hoursText(h) {
var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
if (mm === 60) { hh++; mm = 0; }
if (hh === 0) return mm + ' دقيقة';
return hh + (hh === 1 ? ' ساعة' : hh === 2 ? ' ساعتين' : ' ساعات') + (mm ? ' و' + mm + ' دقيقة' : '');
}
function flightText(km) { return hoursText(km / 800 + 0.5); }
function tzText(tz) { return 'UTC' + (tz >= 0 ? '+' : '') + tz; }
function clockText(h24) {
var h = ((h24 % 24) + 24) % 24;
var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
if (mm === 60) { hh = (hh + 1) % 24; mm = 0; }
var label = hh === 0 ? '12 منتصف الليل' : hh < 12 ? hh + ' صباحًا' : hh === 12 ? '12 ظهرًا' : (hh - 12) + ' مساءً';
return label + (mm ? ' و' + mm + ' دقيقة' : '');
}
var DST_NOTE = '\nملحوظة: دي الإزاحة القياسية؛ بعض الدول بتقدّم الساعة ساعة في الصيف فممكن الفرق يتغير ساعة حسب الموسم.';
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (/^(قدرات العالم|العالم والمدن|مدن تعرفها|ايه المدن اللي تعرفها|مسافات وتوقيت)$/.test(t)) {
return 'أدوات العالم عندي (محلية من إحداثيات مدمجة، بلا إنترنت):\n' +
'• المسافة بين مدينتين: «المسافة بين القاهرة ودبي»\n' +
'• اتجاه مدينة من أخرى: «دبي في أي اتجاه من القاهرة؟»\n' +
'• فرق التوقيت وتحويل الساعة: «لو الساعة 3 العصر في القاهرة تبقى كام في طوكيو؟»\n' +
'• مدة الطيران التقديرية: «مدة الطيران من القاهرة للندن»\n' +
'• أقرب مدينة من قائمة، واتجاه القبلة من مدينتك.\n' +
'أعرف ' + CITIES.length + ' مدينة عربية وعالمية، منها: القاهرة، الرياض، دبي، لندن، طوكيو، نيويورك.';
}
var cities = findCities(t);
var isQibla = /(^| )(القبله|قبله)( |$)/.test(t) && !/اللي قبله|الموضوع اللي قبله/.test(t);
if (isQibla) {
if (!cities.length) return 'اكتب اسم مدينتك وأحسب لك اتجاه القبلة منها، زي: «اتجاه القبلة من القاهرة».';
var c0 = cities[0], deg = bearing(c0, KAABA), km = distanceKm(c0, KAABA);
return 'اتجاه القبلة من ' + c0.name + ': نحو ' + compass(deg) + '، بزاوية ' + Math.round(deg) +
'° من الشمال باتجاه عقارب الساعة.\nالمسافة في خط مستقيم لمكة المكرمة حوالي ' + fmt(km) + ' كم.' +
'\nالحساب من إحداثيات المدينة والكعبة المشرفة، وهو اتجاه تقريبي يفيدك مع بوصلة أو تطبيق قبلة للتأكد على الأرض.';
}
var wantsDistance = /(المسافه|مسافه|بعد|كم كيلو|كام كيلو|كيلومتر)/.test(t);
var wantsFlight = /(طيران|رحله|الرحله|سفر بالطياره|بالطائره)/.test(t) && /(مده|كم|كام|وقت|ساعه|تاخد|تستغرق)/.test(t);
var wantsTzDiff = /فرق التوقيت|فرق الوقت|التوقيت بين/.test(t);
var wantsClock = /(الساعه كام|تبقي كام|تبقى كام|كام الساعه)/.test(t);
var wantsDirection = /(اي اتجاه|في اتجاه|اتجاه)/.test(t);
var wantsNearest = /(اقرب|الأقرب)/.test(t) && cities.length >= 3;
if (!wantsDistance && !wantsFlight && !wantsTzDiff && !wantsClock && !wantsDirection && !wantsNearest) return null;
if (cities.length < 2) {
if (/(الشمس|القمر|الارض|المريخ|النجم)/.test(t)) return null;
if (!/(المسافه بين|فرق التوقيت بين|مده الطيران من|الساعه كام في)/.test(t)) return null;
var explicitWorld = /المسافه بين|مسافه بين|فرق التوقيت بين|فرق الوقت بين|مده الطيران|مدة الطيران|تبقي كام في|تبقى كام في/.test(t);
if (!explicitWorld) return null;
return 'اكتب اسم مدينتين أعرفهما وأحسب لك على طول، زي: «المسافة بين القاهرة ودبي» أو «فرق التوقيت بين القاهرة ولندن». أعرف ' + CITIES.length + ' مدينة عربية وعالمية.';
}
var a = cities[0], b = cities[1];
if (wantsNearest) {
var rest = cities.slice(1).map(function (c) { return { c: c, km: distanceKm(a, c) }; })
.sort(function (x, y) { return x.km - y.km; });
return 'الأقرب إلى ' + a.name + ' هي ' + rest[0].c.name + ' (حوالي ' + fmt(rest[0].km) + ' كم في خط مستقيم).\n' +
'الترتيب من الأقرب: ' + rest.map(function (r) { return r.c.name + ' ' + fmt(r.km) + ' كم'; }).join('، ') + '.';
}
if (wantsClock) {
var m = t.match(/الساعه\s*(\d{1,2})(?:\s*[:.]\s*(\d{2}))?/) || t.match(/\b(\d{1,2})\s*(صباحا|مساء|العصر|الظهر|بالليل|الفجر|المغرب)/);
if (!m) return 'اكتب الساعة والمدينتين، زي: «لو الساعة 3 العصر في القاهرة تبقى كام في طوكيو؟»';
var hour = parseInt(m[1], 10), min = m[2] && /^\d+$/.test(m[2]) ? parseInt(m[2], 10) : 0;
if (/(مساء|العصر|المغرب|بالليل)/.test(t) && hour < 12) hour += 12;
if (/الظهر/.test(t) && hour < 12) hour = 12;
var src = a, dst = b;
var converted = hour + min / 60 + (dst.tz - src.tz);
var dayNote = converted >= 24 ? ' (اليوم اللي بعده)' : converted < 0 ? ' (اليوم اللي قبله)' : '';
return 'لو الساعة ' + clockText(hour + min / 60) + ' في ' + src.name + '، تبقى ' + clockText(converted) +
' في ' + dst.name + dayNote + '.\nفرق التوقيت بينهما ' + hoursText(Math.abs(dst.tz - src.tz)) +
(dst.tz === src.tz ? ' (نفس التوقيت)' : dst.tz > src.tz ? ' و' + dst.name + ' متقدمة' : ' و' + dst.name + ' متأخرة') + '.' + DST_NOTE;
}
if (wantsTzDiff) {
var diff = b.tz - a.tz;
return 'فرق التوقيت بين ' + a.name + ' (' + tzText(a.tz) + ') و' + b.name + ' (' + tzText(b.tz) + '): ' +
(diff === 0 ? 'نفس التوقيت، مفيش فرق.' : hoursText(Math.abs(diff)) + '، و' + (diff > 0 ? b.name + ' متقدمة عن ' + a.name : b.name + ' متأخرة عن ' + a.name) + '.') + DST_NOTE;
}
var km2 = distanceKm(a, b), deg2 = bearing(a, b);
if (wantsFlight) {
return 'مدة الطيران التقديرية من ' + a.name + ' إلى ' + b.name + ': حوالي ' + flightText(km2) +
' طيران مباشر.\nالمسافة في خط مستقيم حوالي ' + fmt(km2) + ' كم، والحساب على سرعة طيران متوسطة مع وقت الإقلاع والهبوط؛ الرحلة الفعلية بتختلف حسب شركة الطيران والترانزيت والرياح.';
}
if (wantsDirection && !wantsDistance) {
var src2 = a, dst2 = b;
if (t.indexOf('في اي اتجاه من') > 0 || t.indexOf('في اتجاه ايه من') > 0 || (t.indexOf('اتجاه') >= 0 && t.indexOf('اتجاه') < a.at)) { src2 = b; dst2 = a; }
var deg3 = bearing(src2, dst2);
return dst2.name + ' تقع في اتجاه ' + compass(deg3) + ' من ' + src2.name + ' (زاوية ' + Math.round(deg3) +
'° من الشمال)، والمسافة بينهما حوالي ' + fmt(km2) + ' كم في خط مستقيم.';
}
return 'المسافة بين ' + a.name + ' و' + b.name + ' حوالي ' + fmt(km2) + ' كم في خط مستقيم (' +
fmt(km2 * 0.621371) + ' ميل)، و' + b.name + ' في اتجاه ' + compass(deg2) + ' من ' + a.name + '.\n' +
'طيران مباشر تقديريًا: حوالي ' + flightText(km2) + '.' +
(km2 < 3500 ? '\nوبالعربية على طريق سريع (متوسط 90 كم/ساعة) حوالي ' + hoursText(km2 / 90) + ' من غير توقف، والطريق الفعلي أطول من الخط المستقيم.' : '') +
'\nدي مسافة جوية مستقيمة من إحداثيات المدينتين، مش مسافة الطريق.';
}
function isWorldRequest(raw) { return !!detect(raw); }
return { detect: detect, isWorldRequest: isWorldRequest, CITIES: CITIES, distanceKm: distanceKm, bearing: bearing };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioScience = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/(\d)\.(\d)/g, '$1\u0001$2')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase().replace(/\u0001/g, '.');
}
function fmt(x) {
if (!isFinite(x)) return String(x);
var r = Math.round(x * 1000) / 1000;
return r.toLocaleString('en-US', { maximumFractionDigits: 3 });
}
var ELEMENTS = [
[1, 'H', 'الهيدروجين', 1.008, 'لافلز', 'أخف العناصر وأكثرها وفرة في الكون، ووقود النجوم.'],
[2, 'He', 'الهيليوم', 4.003, 'غاز نبيل', 'يملأ البالونات والمناطيد لأنه أخف من الهواء ولا يشتعل.'],
[3, 'Li', 'الليثيوم', 6.94, 'فلز قلوي', 'قلب بطاريات الموبايل والسيارات الكهربائية.'],
[4, 'Be', 'البيريليوم', 9.012, 'فلز قلوي ترابي', 'خفيف وصلب، يستخدم في الطائرات والفضاء.'],
[5, 'B', 'البورون', 10.81, 'شبه فلز', 'يدخل في الزجاج المقاوم للحرارة والمنظفات.'],
[6, 'C', 'الكربون', 12.011, 'لافلز', 'أساس كل الكائنات الحية، ومنه الألماس والجرافيت.'],
[7, 'N', 'النيتروجين', 14.007, 'لافلز', 'يشكل حوالي 78% من الهواء، وأساس الأسمدة.'],
[8, 'O', 'الأكسجين', 15.999, 'لافلز', 'ضروري للتنفس والاحتراق، وحوالي 21% من الهواء.'],
[9, 'F', 'الفلور', 18.998, 'هالوجين', 'أنشط العناصر كيميائيًا، ويحمي الأسنان بكميات صغيرة.'],
[10, 'Ne', 'النيون', 20.180, 'غاز نبيل', 'يعطي الإعلانات المضيئة لونها البرتقالي الأحمر.'],
[11, 'Na', 'الصوديوم', 22.990, 'فلز قلوي', 'مع الكلور يكوّن ملح الطعام، ويتفاعل بعنف مع الماء.'],
[12, 'Mg', 'المغنيسيوم', 24.305, 'فلز قلوي ترابي', 'مهم للعضلات والأعصاب، ويحترق بلهب أبيض ساطع.'],
[13, 'Al', 'الألومنيوم', 26.982, 'فلز', 'خفيف ولا يصدأ بسهولة، منه علب المشروبات والطائرات.'],
[14, 'Si', 'السيليكون', 28.085, 'شبه فلز', 'أساس شرائح الكمبيوتر والخلايا الشمسية والرمال.'],
[15, 'P', 'الفوسفور', 30.974, 'لافلز', 'مهم للعظام والأسمدة وتخزين الطاقة في الخلايا.'],
[16, 'S', 'الكبريت', 32.06, 'لافلز', 'أصفر اللون، يدخل في المطاط وحمض الكبريتيك.'],
[17, 'Cl', 'الكلور', 35.45, 'هالوجين', 'يطهر مياه الشرب وحمامات السباحة، ومع الصوديوم ملح الطعام.'],
[18, 'Ar', 'الأرجون', 39.948, 'غاز نبيل', 'يملأ المصابيح وحوالي 1% من الهواء.'],
[19, 'K', 'البوتاسيوم', 39.098, 'فلز قلوي', 'مهم للقلب والأعصاب، وغني في الموز.'],
[20, 'Ca', 'الكالسيوم', 40.078, 'فلز قلوي ترابي', 'يبني العظام والأسنان، ومنه الجير والأسمنت.'],
[21, 'Sc', 'السكانديوم', 44.956, 'فلز انتقالي', 'نادر، يقوّي سبائك الطائرات والمعدات الرياضية.'],
[22, 'Ti', 'التيتانيوم', 47.867, 'فلز انتقالي', 'قوي وخفيف ومقاوم للصدأ، في الطائرات وزراعة الأسنان.'],
[23, 'V', 'الفاناديوم', 50.942, 'فلز انتقالي', 'يقوّي الصلب المستخدم في الأدوات والزنبركات.'],
[24, 'Cr', 'الكروم', 51.996, 'فلز انتقالي', 'يعطي الصلب المقاوم للصدأ لمعانه وحمايته.'],
[25, 'Mn', 'المنجنيز', 54.938, 'فلز انتقالي', 'يقوّي الصلب، ومهم بكميات صغيرة للجسم.'],
[26, 'Fe', 'الحديد', 55.845, 'فلز انتقالي', 'أساس الصلب، وينقل الأكسجين في الدم داخل الهيموجلوبين.'],
[27, 'Co', 'الكوبالت', 58.933, 'فلز انتقالي', 'في بطاريات الليثيوم والمغناطيسات القوية.'],
[28, 'Ni', 'النيكل', 58.693, 'فلز انتقالي', 'في العملات والبطاريات والصلب المقاوم للصدأ.'],
[29, 'Cu', 'النحاس', 63.546, 'فلز انتقالي', 'أفضل موصل عملي للكهرباء، منه الأسلاك والمواسير.'],
[30, 'Zn', 'الخارصين', 65.38, 'فلز انتقالي', 'يحمي الحديد من الصدأ (الجلفنة)، ومهم للمناعة.'],
[31, 'Ga', 'الجاليوم', 69.723, 'فلز', 'ينصهر في حرارة اليد، ويستخدم في الإلكترونيات.'],
[32, 'Ge', 'الجرمانيوم', 72.630, 'شبه فلز', 'كان أساس الترانزستورات الأولى والألياف البصرية.'],
[33, 'As', 'الزرنيخ', 74.922, 'شبه فلز', 'سام، ويستخدم بحذر شديد في أشباه الموصلات.'],
[34, 'Se', 'السيلينيوم', 78.971, 'لافلز', 'مهم للغدة الدرقية، ويحس بالضوء في الخلايا الشمسية.'],
[35, 'Br', 'البروم', 79.904, 'هالوجين', 'سائل أحمر بني، كان يستخدم في مثبطات اللهب.'],
[36, 'Kr', 'الكريبتون', 83.798, 'غاز نبيل', 'يستخدم في مصابيح قوية وليزر العيون.'],
[37, 'Rb', 'الروبيديوم', 85.468, 'فلز قلوي', 'يستخدم في الساعات الذرية الدقيقة.'],
[38, 'Sr', 'الاسترونشيوم', 87.62, 'فلز قلوي ترابي', 'يعطي الألعاب النارية لونًا أحمر قويًا.'],
[42, 'Mo', 'الموليبدينوم', 95.95, 'فلز انتقالي', 'يقوّي الصلب ويتحمل حرارة عالية جدًا.'],
[47, 'Ag', 'الفضة', 107.87, 'فلز انتقالي', 'أفضل موصل للكهرباء بين الفلزات، وللمجوهرات والصور.'],
[48, 'Cd', 'الكادميوم', 112.41, 'فلز انتقالي', 'سام، كان في البطاريات القابلة للشحن.'],
[50, 'Sn', 'القصدير', 118.71, 'فلز', 'يطلي علب الطعام ويدخل في لحام الإلكترونيات.'],
[53, 'I', 'اليود', 126.90, 'هالوجين', 'ضروري للغدة الدرقية، ويضاف لملح الطعام.'],
[55, 'Cs', 'السيزيوم', 132.91, 'فلز قلوي', 'أساس أدق الساعات الذرية في العالم.'],
[56, 'Ba', 'الباريوم', 137.33, 'فلز قلوي ترابي', 'يعطي الألعاب النارية لونًا أخضر، ويستخدم في الأشعة.'],
[74, 'W', 'التنجستن', 183.84, 'فلز انتقالي', 'أعلى الفلزات انصهارًا، منه فتيل المصابيح.'],
[78, 'Pt', 'البلاتين', 195.08, 'فلز انتقالي', 'نفيس ومقاوم للتآكل، في المحولات الحفازة والمجوهرات.'],
[79, 'Au', 'الذهب', 196.97, 'فلز انتقالي', 'لا يصدأ أبدًا، للزينة والمال والإلكترونيات الدقيقة.'],
[80, 'Hg', 'الزئبق', 200.59, 'فلز انتقالي', 'الفلز الوحيد السائل في حرارة الغرفة، وسام.'],
[82, 'Pb', 'الرصاص', 207.2, 'فلز', 'ثقيل وسام، أساس بطاريات السيارات.'],
[92, 'U', 'اليورانيوم', 238.03, 'أكتينيد', 'وقود المحطات النووية، ومشع بطبيعته.']
];
var BY_SYMBOL = {}, BY_NAME = {}, BY_Z = {};
ELEMENTS.forEach(function (e) {
BY_SYMBOL[e[1]] = e; BY_Z[e[0]] = e;
BY_NAME[norm(e[2])] = e;
BY_NAME[norm(e[2].replace(/^ال/, ''))] = e;
});
BY_NAME['خارصين'] = BY_SYMBOL.Zn; BY_NAME['زنك'] = BY_SYMBOL.Zn;
BY_NAME['الزنك'] = BY_SYMBOL.Zn; BY_NAME['الالمنيوم'] = BY_SYMBOL.Al;
var COMPOUNDS = {
'الماء': 'H2O', 'ماء': 'H2O', 'ثاني اكسيد الكربون': 'CO2',
'حمض الكبريتيك': 'H2SO4', 'ملح الطعام': 'NaCl', 'كلوريد الصوديوم': 'NaCl',
'الجلوكوز': 'C6H12O6', 'جلوكوز': 'C6H12O6', 'سكر الجلوكوز': 'C6H12O6',
'كربونات الكالسيوم': 'CaCO3', 'هيدروكسيد الصوديوم': 'NaOH',
'حمض الهيدروكلوريك': 'HCl', 'الامونيا': 'NH3', 'امونيا': 'NH3',
'الميثان': 'CH4', 'ميثان': 'CH4', 'الايثانول': 'C2H6O',
'حمض النيتريك': 'HNO3', 'نترات الامونيوم': 'NH4NO3',
'اكسيد الحديد': 'Fe2O3', 'الصدا': 'Fe2O3', 'بيكربونات الصوديوم': 'NaHCO3',
'كبريتات النحاس': 'CuSO4', 'هيدروكسيد الكالسيوم': 'Ca(OH)2'
};
function parseFormula(f) {
var i = 0;
function parseGroup(stop) {
var counts = {};
while (i < f.length && f[i] !== stop) {
if (f[i] === '(') {
i++;
var inner = parseGroup(')');
if (f[i] !== ')') return null;
i++;
var mult = readNum();
for (var k in inner) counts[k] = (counts[k] || 0) + inner[k] * mult;
} else if (/[A-Z]/.test(f[i])) {
var sym = f[i++];
if (i < f.length && /[a-z]/.test(f[i])) sym += f[i++];
if (!BY_SYMBOL[sym]) return null;
counts[sym] = (counts[sym] || 0) + readNum();
} else return null;
}
return counts;
}
function readNum() {
var s = '';
while (i < f.length && /[0-9]/.test(f[i])) s += f[i++];
return s ? parseInt(s, 10) : 1;
}
var out = parseGroup(null);
return (out && i === f.length && Object.keys(out).length) ? out : null;
}
function molarMass(f) {
var counts = parseFormula(f);
if (!counts) return null;
var total = 0, parts = [];
Object.keys(counts).forEach(function (sym) {
var e = BY_SYMBOL[sym], sub = e[3] * counts[sym];
total += sub;
parts.push(sym + (counts[sym] > 1 ? '×' + counts[sym] : '') + ' = ' + fmt(sub));
});
return { total: total, counts: counts, parts: parts };
}
var SUBSHELLS = [['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6],
['5s',2],['4d',10],['5p',6],['6s',2],['4f',14],['5d',10],['6p',6],['7s',2],['5f',14],['6d',10],['7p',6]];
var CONFIG_EXCEPTIONS = { 24: '1s2 2s2 2p6 3s2 3p6 4s1 3d5', 29: '1s2 2s2 2p6 3s2 3p6 4s1 3d10',
42: '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d5', 47: '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d10',
78: '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d9',
79: '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d10' };
function electronConfig(z) {
if (CONFIG_EXCEPTIONS[z]) return CONFIG_EXCEPTIONS[z];
var left = z, parts = [];
for (var i = 0; i < SUBSHELLS.length && left > 0; i++) {
var take = Math.min(SUBSHELLS[i][1], left);
parts.push(SUBSHELLS[i][0] + take);
left -= take;
}
return parts.join(' ');
}
function shells(z) {
var byLevel = {};
electronConfig(z).split(' ').forEach(function (p) {
var level = p[0], count = parseInt(p.slice(2), 10);
byLevel[level] = (byLevel[level] || 0) + count;
});
return Object.keys(byLevel).sort().map(function (k) { return byLevel[k]; });
}
function elementText(e) {
return 'عنصر ' + e[2] + ' (' + e[1] + '):\n' +
'• العدد الذري: ' + e[0] + ' (بروتونات ' + e[0] + ' وإلكترونات ' + e[0] + ' في الذرة المتعادلة)\n' +
'• الكتلة الذرية التقريبية: ' + fmt(e[3]) + '\n' +
'• النوع: ' + e[4] + '\n' +
'• التوزيع الإلكتروني: ' + electronConfig(e[0]) + ' (بالمستويات: ' + shells(e[0]).join('، ') + ')\n' +
'• ' + e[5];
}
function findElement(t, raw) {
var m = t.match(/(?:العدد الذري|عدده الذري|عددها الذري|عدد ذري|عنصر رقمه|رقم العنصر)\s*(\d{1,3})/);
if (m && BY_Z[+m[1]]) return BY_Z[+m[1]];
var syms = String(raw || '').match(/\b[A-Z][a-z]?\b/g) || [];
for (var i = 0; i < syms.length; i++) if (BY_SYMBOL[syms[i]]) return BY_SYMBOL[syms[i]];
var names = Object.keys(BY_NAME).sort(function (a, b) { return b.length - a.length; });
for (var j = 0; j < names.length; j++) {
if (names[j].length >= 3 && t.indexOf(names[j]) >= 0) return BY_NAME[names[j]];
}
return null;
}
function formulaIn(raw, t) {
var cands = String(raw || '').match(/[A-Z][A-Za-z0-9()]{1,30}/g) || [];
for (var i = 0; i < cands.length; i++) {
var c = cands[i].replace(/\(+$/, '');
if (parseFormula(c) && /[0-9()]/.test(c) || (parseFormula(c) && Object.keys(parseFormula(c)).length > 1)) return c;
}
var keys = Object.keys(COMPOUNDS).sort(function (a, b) { return b.length - a.length; });
for (var j = 0; j < keys.length; j++) if (t.indexOf(keys[j]) >= 0) return COMPOUNDS[keys[j]];
return null;
}
function nums(t) {
return (t.match(/\d+(?:\.\d+)?/g) || []).map(Number);
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a || 1; }
function balance(eqRaw) {
var sides = eqRaw.split(/->|→|=>|=/);
if (sides.length !== 2) return null;
function compounds(side) {
return side.split('+').map(function (s) {
return s.trim().replace(/^\d+\s*/, '');
}).filter(Boolean);
}
var left = compounds(sides[0]), right = compounds(sides[1]);
var all = left.concat(right);
if (all.length < 2 || all.length > 8) return null;
var parsed = all.map(parseFormula);
if (parsed.some(function (p) { return !p; })) return null;
var elements = [];
parsed.forEach(function (p) {
Object.keys(p).forEach(function (e) { if (elements.indexOf(e) < 0) elements.push(e); });
});
var n = all.length;
function frac(a, b) { b = b || 1; var g = gcd(a, b); if (b < 0) { a = -a; b = -b; } return [a / g, b / g]; }
function fadd(x, y) { return frac(x[0] * y[1] + y[0] * x[1], x[1] * y[1]); }
function fmul(x, y) { return frac(x[0] * y[0], x[1] * y[1]); }
function fdiv(x, y) { return frac(x[0] * y[1], x[1] * y[0]); }
var rows = elements.map(function (el) {
return parsed.map(function (p, idx) {
var v = p[el] || 0;
return frac(idx < left.length ? v : -v);
});
});
var pivotCol = [], r = 0;
for (var c = 0; c < n && r < rows.length; c++) {
var piv = -1;
for (var i2 = r; i2 < rows.length; i2++) if (rows[i2][c][0] !== 0) { piv = i2; break; }
if (piv < 0) continue;
var tmp = rows[r]; rows[r] = rows[piv]; rows[piv] = tmp;
var pv = rows[r][c];
rows[r] = rows[r].map(function (x) { return fdiv(x, pv); });
for (var i3 = 0; i3 < rows.length; i3++) {
if (i3 !== r && rows[i3][c][0] !== 0) {
var factor = rows[i3][c];
rows[i3] = rows[i3].map(function (x, j) { return fadd(x, fmul(frac(-1), fmul(factor, rows[r][j]))); });
}
}
pivotCol.push(c); r++;
}
var free = [];
for (var c2 = 0; c2 < n; c2++) if (pivotCol.indexOf(c2) < 0) free.push(c2);
if (free.length !== 1) return null;
var sol = new Array(n).fill(null).map(function () { return frac(0); });
sol[free[0]] = frac(1);
pivotCol.forEach(function (pc, ri) {
sol[pc] = fmul(frac(-1), rows[ri][free[0]]);
});
var lcm = 1;
sol.forEach(function (x) { lcm = lcm * x[1] / gcd(lcm, x[1]); });
var coefs = sol.map(function (x) { return x[0] * (lcm / x[1]); });
if (coefs.some(function (x) { return x <= 0; })) return null;
var g = coefs.reduce(gcd);
coefs = coefs.map(function (x) { return x / g; });
function sideText(list, offset) {
return list.map(function (f, i) {
var coef = coefs[offset + i];
return (coef > 1 ? coef : '') + f;
}).join(' + ');
}
return sideText(left, 0) + ' → ' + sideText(right, left.length);
}
var MENU = 'مساعد العلوم عندي جاهز (كيمياء وفيزياء، حساب محلي بخطوات):\n' +
'• عنصر: «عنصر الحديد» أو «رمز الذهب» أو «عنصر عدده الذري 8»\n' +
'• توزيع إلكتروني: «التوزيع الإلكتروني للكالسيوم»\n' +
'• كتلة مولية: «الكتلة المولية لـ H2SO4» أو «الكتلة المولية للجلوكوز»\n' +
'• مولات: «36 جرام ماء كام مول؟» و«2 مول CO2 كام جرام؟»\n' +
'• موازنة: «اوزن المعادلة: CH4 + O2 -> CO2 + H2O»\n' +
'• تركيز وتخفيف وpH: «تركيز محلول فيه 0.5 مول في 2 لتر»\n' +
'• فيزياء: «احسب القوة: كتلة 5 كجم وتسارع 3» و«طاقة حركة كتلة 2 سرعة 10» و«قانون أوم: جهد 12 مقاومة 4»\n' +
'الكتل الذرية تقريبية معتمدة، والحساب تعليمي بخطوات.';
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (/^(ادوات العلوم|مساعد العلوم|الكيمياء والفيزياء|علوم ايه|ادوات الكيمياء|ادوات الفيزياء)$/.test(t)) return MENU;
if (/(اوزن|وازن|موازنه)/.test(t) && /[A-Z]/.test(String(raw))) {
var eq = String(raw).replace(/^[^A-Za-z0-9]*/, '').replace(/.*?(?=[A-Z0-9(])/, '');
var balanced = balance(eq.trim());
if (balanced) return 'المعادلة الموزونة:\n' + balanced + '\nعدد ذرات كل عنصر متساوٍ في الطرفين، والمعاملات أصغر أعداد صحيحة ممكنة.';
return 'معرفتش أوازنها بالصيغة دي. اكتبها كده: «اوزن المعادلة: CH4 + O2 -> CO2 + H2O» برموز العناصر الإنجليزية.';
}
var wantsMolar = /(الكتله الموليه|كتله موليه|الوزن الجزييي|الكتله الجزيييه)/.test(t);
var moleMatch = t.match(/(\d+(?:\.\d+)?)\s*(جرام|جم|مول)/);
var wantsMoles = /كام مول|كم مول|عدد المولات|كام جرام|كم جرام|كتله .* مول/.test(t) && moleMatch;
if (wantsMolar || wantsMoles) {
var f = formulaIn(raw, t);
if (!f) return 'اكتب الصيغة الكيميائية أو اسم المركب، زي: «الكتلة المولية لـ H2SO4» أو «الكتلة المولية للجلوكوز» أو «36 جرام ماء كام مول؟».';
var mm = molarMass(f);
if (!mm) return 'الصيغة دي مش مفهومة عندي. جرّب صيغة برموز إنجليزية زي H2O أو Ca(OH)2.';
if (wantsMoles && moleMatch) {
var amount = parseFloat(moleMatch[1]);
if (moleMatch[2] === 'مول') {
return amount + ' مول من ' + f + ' كتلته = ' + fmt(amount) + ' × ' + fmt(mm.total) +
' = ' + fmt(amount * mm.total) + ' جرام.\n(الكتلة المولية لـ ' + f + ' هي ' + fmt(mm.total) + ' جرام/مول تقريبًا)';
}
return amount + ' جرام من ' + f + ' = ' + fmt(amount) + ' ÷ ' + fmt(mm.total) +
' = ' + fmt(amount / mm.total) + ' مول تقريبًا.\n(الكتلة المولية لـ ' + f + ' هي ' + fmt(mm.total) + ' جرام/مول)';
}
return 'الكتلة المولية لـ ' + f + ' = ' + fmt(mm.total) + ' جرام/مول تقريبًا.\nالحساب: ' + mm.parts.join(' + ') + ' = ' + fmt(mm.total) + '.';
}
if (/(تركيز محلول|المولاريه|مولاريه)/.test(t)) {
var ns = nums(t);
if (ns.length >= 2 && ns[1] > 0) {
return 'التركيز (المولارية) = عدد المولات ÷ الحجم باللتر = ' + fmt(ns[0]) + ' ÷ ' + fmt(ns[1]) +
' = ' + fmt(ns[0] / ns[1]) + ' مول/لتر.';
}
return 'اكتب المولات والحجم باللتر، زي: «تركيز محلول فيه 0.5 مول في 2 لتر».';
}
if (/تخفيف/.test(t)) {
var dn = nums(t);
if (dn.length >= 3) {
return 'قانون التخفيف: M1×V1 = M2×V2\nالتركيز بعد التخفيف M2 = (' + fmt(dn[0]) + ' × ' + fmt(dn[1]) + ') ÷ ' + fmt(dn[2]) +
' = ' + fmt(dn[0] * dn[1] / dn[2]) + ' مول/لتر.\n(على اعتبار الأرقام: تركيز أول، حجم أول، حجم نهائي بنفس وحدة الحجم)';
}
return 'اكتب 3 أرقام: التركيز الأول والحجم الأول والحجم النهائي، زي: «تخفيف: تركيز 2 وحجم 100 والحجم النهائي 500».';
}
if (/(^|\s)(ph|الرقم الهيدروجيني)(\s|$)/.test(t) && nums(t).length) {
var conc = nums(t).filter(function (x) { return x > 0 && x < 1; })[0];
if (conc) {
var ph = -Math.log10(conc);
return 'pH = ‎-log[H⁺]‎ = ‎-log(' + conc + ')‎ = ' + fmt(ph) +
' تقريبًا، والمحلول ' + (ph < 7 ? 'حمضي' : ph > 7 ? 'قلوي' : 'متعادل') + '.';
}
}
if (/(عنصر|رمز|العدد الذري|الكتله الذريه|التوزيع الالكتروني|توزيع الكتروني)/.test(t)) {
var el = findElement(t, raw);
if (el) return elementText(el);
if (/عنصر|رمز/.test(t)) return 'مش لاقي العنصر ده في جدولي المدمج (أهم ' + ELEMENTS.length + ' عنصرًا). جرّب: «عنصر الحديد» أو «رمز الذهب» أو «عنصر عدده الذري 8».';
}
var n = nums(t);
function need(example) { return 'اكتب الأرقام مع الطلب، زي: «' + example + '».'; }
if (/(طاقه الحركه|طاقه حركه|طاقه حركيه)/.test(t)) {
if (n.length < 2) return need('طاقة حركة كتلة 2 كجم سرعة 10 م/ث');
return 'طاقة الحركة = ½ × الكتلة × السرعة² = 0.5 × ' + fmt(n[0]) + ' × ' + fmt(n[1]) + '² = ' +
fmt(0.5 * n[0] * n[1] * n[1]) + ' جول.';
}
if (/(طاقه الوضع|طاقه وضع)/.test(t)) {
if (n.length < 2) return need('طاقة وضع كتلة 3 كجم ارتفاع 5 متر');
return 'طاقة الوضع = الكتلة × عجلة الجاذبية × الارتفاع = ' + fmt(n[0]) + ' × 9.8 × ' + fmt(n[1]) +
' = ' + fmt(n[0] * 9.8 * n[1]) + ' جول (وبتقريب المدرسة g=10 تبقى ' + fmt(n[0] * 10 * n[1]) + ' جول).';
}
if (/(قانون اوم|التيار الكهرب|شده التيار|المقاومه الكهرب|الجهد الكهرب)/.test(t) || (/اوم/.test(t) && n.length >= 2)) {
if (n.length < 2) return need('قانون أوم: جهد 12 فولت مقاومة 4 أوم');
if (/مقاومه/.test(t) && /جهد|فولت/.test(t)) {
return 'قانون أوم: التيار = الجهد ÷ المقاومة = ' + fmt(n[0]) + ' ÷ ' + fmt(n[1]) + ' = ' + fmt(n[0] / n[1]) + ' أمبير.';
}
if (/تيار/.test(t) && /مقاومه/.test(t)) {
return 'قانون أوم: الجهد = التيار × المقاومة = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' فولت.';
}
return 'قانون أوم: الجهد = التيار × المقاومة. اكتب قيمتين بأسمائهما، زي: «قانون أوم: جهد 12 مقاومة 4» أو «تيار 3 مقاومة 4 الجهد كام؟».';
}
if (/(القدره الكهرب|قدره كهرب)/.test(t)) {
if (n.length < 2) return need('القدرة الكهربية: جهد 220 تيار 2');
return 'القدرة الكهربية = الجهد × التيار = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' وات.';
}
if (/الكثافه|كثافه/.test(t) && /(كتله|حجم)/.test(t)) {
if (n.length < 2) return need('الكثافة: كتلة 200 جرام حجم 50 سم3');
return 'الكثافة = الكتلة ÷ الحجم = ' + fmt(n[0]) + ' ÷ ' + fmt(n[1]) + ' = ' + fmt(n[0] / n[1]) +
' (بنفس وحداتك: جرام/سم³ لو الكتلة بالجرام والحجم بالسم³).';
}
if (/الضغط/.test(t) && /(قوه|مساحه)/.test(t)) {
if (n.length < 2) return need('الضغط: قوة 100 نيوتن مساحة 2 متر مربع');
return 'الضغط = القوة ÷ المساحة = ' + fmt(n[0]) + ' ÷ ' + fmt(n[1]) + ' = ' + fmt(n[0] / n[1]) + ' باسكال (نيوتن/م²).';
}
if (/(سرعه الموجه|طول موجي|تردد)/.test(t) && n.length >= 2) {
return 'سرعة الموجة = التردد × الطول الموجي = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' م/ث.';
}
if (/(كميه التحرك|الزخم)/.test(t)) {
if (n.length < 2) return need('كمية التحرك: كتلة 4 سرعة 5');
return 'كمية التحرك (الزخم) = الكتلة × السرعة = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' كجم·م/ث.';
}
if (/(الشغل المبذول|احسب الشغل|الشغل)/.test(t) && /(قوه|ازاحه|مسافه)/.test(t)) {
if (n.length < 2) return need('احسب الشغل: قوة 50 نيوتن إزاحة 4 متر');
return 'الشغل = القوة × الإزاحة = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' جول.';
}
if (/(وزن جسم|الوزن بالنيوتن|وزنه بالنيوتن)/.test(t)) {
if (n.length < 1) return need('وزن جسم كتلته 10 كجم');
return 'الوزن = الكتلة × عجلة الجاذبية = ' + fmt(n[0]) + ' × 9.8 = ' + fmt(n[0] * 9.8) +
' نيوتن (وبتقريب المدرسة g=10 يبقى ' + fmt(n[0] * 10) + ' نيوتن). الكتلة ثابتة، والوزن قوة تتغير بتغير الجاذبية.';
}
if (/(احسب القوه|القوه اللازمه|القوه الموثره)/.test(t) || (/قوه/.test(t) && /تسارع|عجله/.test(t) && n.length >= 2)) {
if (n.length < 2) return need('احسب القوة: كتلة 5 كجم وتسارع 3 م/ث2');
return 'قانون نيوتن الثاني: القوة = الكتلة × التسارع = ' + fmt(n[0]) + ' × ' + fmt(n[1]) + ' = ' + fmt(n[0] * n[1]) + ' نيوتن.';
}
if (/(احسب التسارع|التسارع|العجله)/.test(t) && n.length >= 2) {
return 'التسارع = التغير في السرعة ÷ الزمن = ' + fmt(n[0]) + ' ÷ ' + fmt(n[1]) + ' = ' + fmt(n[0] / n[1]) + ' م/ث².';
}
if (/(احسب السرعه|السرعه المتوسطه)/.test(t) && n.length >= 2) {
return 'السرعة المتوسطة = المسافة ÷ الزمن = ' + fmt(n[0]) + ' ÷ ' + fmt(n[1]) + ' = ' + fmt(n[0] / n[1]) +
' (م/ث لو المسافة بالمتر والزمن بالثانية، وتساوي ' + fmt(n[0] / n[1] * 3.6) + ' كم/ساعة على نفس الفرض).';
}
return null;
}
function isScienceRequest(raw) { return !!detect(raw); }
return { detect: detect, isScienceRequest: isScienceRequest, ELEMENTS: ELEMENTS, molarMass: molarMass, balance: balance, parseFormula: parseFormula };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioMath = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/(\d)\.(\d)/g, '$1$2')
.replace(/[ً-ٰٟـ]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"'[\]]/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase().replace(//g, '.');
}
function fmt(x) {
if (!isFinite(x)) return String(x);
var r = Math.round(x * 10000) / 10000;
return r.toLocaleString('en-US', { maximumFractionDigits: 4 });
}
function nums(t) {
var m = t.match(/-?\d+\.?\d*/g) || [];
return m.map(Number);
}
function parsePoly(expr) {
var s = String(expr || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/س/g, 'x').replace(/[×*]/g, '').replace(/\s+/g, '')
.replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/⁵/g, '^5')
.replace(/−/g, '-').toLowerCase();
if (!s || !/^[0-9x^+\-.]+$/.test(s) || s.indexOf('x') === -1 && !/^-?\d+\.?\d*$/.test(s)) return null;
var terms = s.match(/[+-]?[^+-]+/g) || [];
var poly = {};
for (var i = 0; i < terms.length; i++) {
var term = terms[i];
var m = term.match(/^([+-]?\d*\.?\d*)x(?:\^(\d+))?$/);
if (m) {
var coef = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
var exp = m[2] ? Number(m[2]) : 1;
poly[exp] = (poly[exp] || 0) + coef;
} else if (/^[+-]?\d+\.?\d*$/.test(term)) {
poly[0] = (poly[0] || 0) + Number(term);
} else return null;
}
return poly;
}
function polyText(poly) {
var exps = Object.keys(poly).map(Number).sort(function (a, b) { return b - a; })
.filter(function (e) { return poly[e] !== 0; });
if (!exps.length) return '0';
return exps.map(function (e, i) {
var c = poly[e], a = Math.abs(c);
var body = e === 0 ? fmt(a) : (a === 1 ? '' : fmt(a)) + 'x' + (e > 1 ? '^' + e : '');
return (i === 0 ? (c < 0 ? '-' : '') : (c < 0 ? ' - ' : ' + ')) + body;
}).join('');
}
function derivative(poly) {
var out = {};
Object.keys(poly).forEach(function (e) {
e = Number(e);
if (e > 0) out[e - 1] = poly[e] * e;
});
return out;
}
function integral(poly) {
var out = {};
Object.keys(poly).forEach(function (e) {
e = Number(e);
out[e + 1] = poly[e] / (e + 1);
});
return out;
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
function factorial(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function detect(raw) {
var t = norm(raw);
if (!t) return null;
if (/(ادوات الرياضيات|رياضيات متقدمه|قدراتك في الرياضيات)/.test(t)) {
return 'أدوات الرياضيات المتقدمة عندي (محلية، بخطوات):\n' +
'• مشتقة: «مشتقة 3x^2+5x-7»\n• تكامل: «تكامل 6x^2+4x»\n' +
'• قيمة دالة: «قيمة 2x^2+3x عند x=4»\n• مثلثات: «جا 30» و«جتا 60» و«ظا 45» (بالدرجات)\n' +
'• لوغاريتم: «لوغاريتم 1000» و«ln 10»\n• إحصاء: «متوسط الأعداد 4 و8 و15» و«وسيط ...» و«انحراف معياري ...»\n' +
'• متتالية: «متتالية حسابية حدها الأول 3 وأساسها 4 أوجد الحد العاشر ومجموع أول 10 حدود»\n' +
'• محدد مصفوفة: «محدد المصفوفة 1 2 / 3 4»\n• «عاملي 6» و«تبسيط الكسر 24/36» و«قواسم 36» و«هل 97 عدد أولي؟»';
}
var m;
m = String(raw).match(/(?:مشتقة|مشتقه|اشتقاق|تفاضل)\s+(.+)$/);
if (m) {
var p1 = parsePoly(m[1].replace(/س/g, 'x').replace(/\s*تربيع/g, '^2').replace(/\s*تكعيب/g, '^3').replace(/\s*اس\s*/g, '^'));
if (p1) return 'الدالة: f(x) = ' + polyText(p1) + '\nقاعدة القوة: مشتقة axⁿ هي n·a·xⁿ⁻¹، ومشتقة الثابت صفر.\nالمشتقة: f′(x) = ' + polyText(derivative(p1));
return 'اكتب الدالة بصيغة واضحة زي: مشتقة 3x^2+5x-7';
}
m = String(raw).match(/(?:تكامل)\s+(.+)$/);
if (m && !/محدد|من\s*\d/.test(t)) {
var p2 = parsePoly(m[1].replace(/dx|دس/g, '').replace(/س/g, 'x').replace(/\s*تربيع/g, '^2').replace(/\s*تكعيب/g, '^3'));
if (p2) return 'الدالة: f(x) = ' + polyText(p2) + '\nقاعدة القوة عكسيًا: تكامل axⁿ هو a/(n+1)·xⁿ⁺¹.\nالتكامل: ∫f(x)dx = ' + polyText(integral(p2)) + ' + ث (ث ثابت التكامل)';
return 'اكتب الدالة بصيغة واضحة زي: تكامل 6x^2+4x';
}
m = String(raw).match(/قيمة\s+(.+?)\s+عند\s*[xس]\s*=\s*(-?\d+\.?\d*)/);
if (m) {
var p3 = parsePoly(m[1]), xv = Number(m[2]);
if (p3) {
var val = 0, parts = [];
Object.keys(p3).map(Number).sort(function (a, b) { return b - a; }).forEach(function (e) {
var termVal = p3[e] * Math.pow(xv, e);
val += termVal;
parts.push(fmt(p3[e]) + '×(' + fmt(xv) + ')' + (e ? '^' + e : '') + ' = ' + fmt(termVal));
});
return 'نعوّض x = ' + fmt(xv) + ' في f(x) = ' + polyText(p3) + ':\n' + parts.join('\n') + '\nالقيمة = ' + fmt(val);
}
}
m = t.match(/(?:^|\s)(جا|جتا|ظا|sin|cos|tan)\s*(-?\d+\.?\d*)/);
if (m && /(جا|جتا|ظا|sin|cos|tan)/.test(t)) {
var ang = Number(m[2]), rad = ang * Math.PI / 180, fn = m[1];
if (fn === 'جا' || fn === 'sin') return 'جا(' + fmt(ang) + '°) = sin(' + fmt(ang) + '°) ≈ ' + fmt(Math.sin(rad)) + ' (بالدرجات؛ جا = المقابل ÷ الوتر).';
if (fn === 'جتا' || fn === 'cos') return 'جتا(' + fmt(ang) + '°) = cos(' + fmt(ang) + '°) ≈ ' + fmt(Math.cos(rad)) + ' (بالدرجات؛ جتا = المجاور ÷ الوتر).';
if (Math.abs(Math.cos(rad)) < 1e-9) return 'ظا(' + fmt(ang) + '°) غير معرّفة، لأن جتا الزاوية صفر والقسمة على صفر ممنوعة.';
return 'ظا(' + fmt(ang) + '°) = tan(' + fmt(ang) + '°) ≈ ' + fmt(Math.tan(rad)) + ' (بالدرجات؛ ظا = المقابل ÷ المجاور = جا ÷ جتا).';
}
m = t.match(/(?:لوغاريتم|log)\s*(-?\d+\.?\d*)/);
if (m) {
var lv = Number(m[1]);
if (lv <= 0) return 'اللوغاريتم معرّف للأعداد الموجبة بس، و' + fmt(lv) + ' مش موجب.';
return 'لوغاريتم(' + fmt(lv) + ') للأساس 10 = ' + fmt(Math.log10(lv)) + '، لأن 10^' + fmt(Math.log10(lv)) + ' ≈ ' + fmt(lv) + '. واللوغاريتم الطبيعي ln(' + fmt(lv) + ') = ' + fmt(Math.log(lv)) + '.';
}
m = t.match(/(?:^|\s)ln\s*(-?\d+\.?\d*)/);
if (m) {
var nv = Number(m[1]);
if (nv <= 0) return 'اللوغاريتم الطبيعي معرّف للأعداد الموجبة بس.';
return 'ln(' + fmt(nv) + ') = ' + fmt(Math.log(nv)) + ' (أساسه العدد e ≈ 2.718).';
}
if (/(متوسط|وسيط|منوال|مدي|المدى|انحراف معياري|تباين|احصاء)/.test(t) && /(الاعداد|الارقام|القيم|البيانات|:)/.test(t)) {
var list = nums(t.replace(/.*?(?:الاعداد|الارقام|القيم|البيانات|:)/, ''));
if (list.length >= 2) {
var sorted = list.slice().sort(function (a, b) { return a - b; });
var sum = list.reduce(function (a, b) { return a + b; }, 0);
var mean = sum / list.length;
var median = list.length % 2 ? sorted[(list.length - 1) / 2]
: (sorted[list.length / 2 - 1] + sorted[list.length / 2]) / 2;
var freq = {}, best = 0;
list.forEach(function (v) { freq[v] = (freq[v] || 0) + 1; if (freq[v] > best) best = freq[v]; });
var modes = Object.keys(freq).filter(function (k) { return freq[k] === best; });
var variance = list.reduce(function (a, v) { return a + (v - mean) * (v - mean); }, 0) / list.length;
return 'الأعداد مرتبة: ' + sorted.map(fmt).join('، ') + '\n' +
'المتوسط = المجموع ' + fmt(sum) + ' ÷ العدد ' + list.length + ' = ' + fmt(mean) + '\n' +
'الوسيط (القيمة اللي في النص) = ' + fmt(median) + '\n' +
'المنوال = ' + (best > 1 ? modes.map(function (x) { return fmt(Number(x)); }).join('، ') + ' (تكرر ' + best + ' مرات)' : 'لا يوجد، كل قيمة ظهرت مرة واحدة') + '\n' +
'المدى = ' + fmt(sorted[sorted.length - 1]) + ' - ' + fmt(sorted[0]) + ' = ' + fmt(sorted[sorted.length - 1] - sorted[0]) + '\n' +
'التباين = ' + fmt(variance) + '، والانحراف المعياري = √التباين ≈ ' + fmt(Math.sqrt(variance)) + ' (كل ما صغُر كان انتشار القيم حول المتوسط أقل).';
}
return 'ابعت الأعداد زي: متوسط الأعداد 4 و8 و15 و16';
}
if (/متتاليه (حسابيه|هندسيه)/.test(t)) {
var geo = /هندسيه/.test(t);
var aM = t.match(/(?:الاول|الاولي|الأول)\s*(-?\d+\.?\d*)/);
var dM = t.match(/(?:اساسها|اساسه|الفرق|النسبه|نسبتها)\s*(-?\d+\.?\d*)/);
var nM = t.match(/(?:الحد|حد)\s*(?:ال)?(\d+)|(?:اول|أول)\s*(\d+)\s*حدود/);
var all = nums(t);
var a = aM ? Number(aM[1]) : all[0];
var d = dM ? Number(dM[1]) : all[1];
var nn = nM ? Number(nM[1] || nM[2]) : (all[2] || 10);
if (a === undefined || d === undefined || !nn) {
return 'ابعتها زي: متتالية ' + (geo ? 'هندسية' : 'حسابية') + ' حدها الأول 3 و' + (geo ? 'نسبتها 2' : 'أساسها 4') + ' أوجد الحد 10 ومجموع أول 10 حدود';
}
var termN, sumN, formula;
if (geo) {
termN = a * Math.pow(d, nn - 1);
sumN = d === 1 ? a * nn : a * (Math.pow(d, nn) - 1) / (d - 1);
formula = 'الحد النوني: حₙ = أ × ر^(ن-1) = ' + fmt(a) + ' × ' + fmt(d) + '^' + (nn - 1);
} else {
termN = a + (nn - 1) * d;
sumN = nn / 2 * (2 * a + (nn - 1) * d);
formula = 'الحد النوني: حₙ = أ + (ن-1)×د = ' + fmt(a) + ' + ' + (nn - 1) + '×' + fmt(d);
}
var first = [];
for (var i = 0; i < Math.min(nn, 6); i++) first.push(fmt(geo ? a * Math.pow(d, i) : a + i * d));
return 'متتالية ' + (geo ? 'هندسية' : 'حسابية') + ': ' + first.join('، ') + (nn > 6 ? '، ...' : '') + '\n' +
formula + '\nالحد رقم ' + nn + ' = ' + fmt(termN) + '\nمجموع أول ' + nn + ' حدود = ' + fmt(sumN);
}
if (/(محدد|مصفوفه)/.test(t)) {
var cells = nums(t.replace(/.*?(?:محدد|مصفوفه)/, ''));
if (cells.length === 4) {
var det2 = cells[0] * cells[3] - cells[1] * cells[2];
return 'المصفوفة:\n| ' + fmt(cells[0]) + '  ' + fmt(cells[1]) + ' |\n| ' + fmt(cells[2]) + '  ' + fmt(cells[3]) + ' |\n' +
'المحدد = (' + fmt(cells[0]) + '×' + fmt(cells[3]) + ') - (' + fmt(cells[1]) + '×' + fmt(cells[2]) + ') = ' + fmt(det2) +
(det2 === 0 ? '\nالمحدد صفر يعني المصفوفة ليس لها معكوس.' : '\nالمحدد مش صفر يعني للمصفوفة معكوس.');
}
if (cells.length === 9) {
var c = cells;
var det3 = c[0] * (c[4] * c[8] - c[5] * c[7]) - c[1] * (c[3] * c[8] - c[5] * c[6]) + c[2] * (c[3] * c[7] - c[4] * c[6]);
return 'محدد المصفوفة 3×3 (بفك الصف الأول) = ' + fmt(c[0]) + '×(' + fmt(c[4] * c[8] - c[5] * c[7]) + ') - ' +
fmt(c[1]) + '×(' + fmt(c[3] * c[8] - c[5] * c[6]) + ') + ' + fmt(c[2]) + '×(' + fmt(c[3] * c[7] - c[4] * c[6]) + ') = ' + fmt(det3) +
(det3 === 0 ? '\nالمحدد صفر يعني المصفوفة ليس لها معكوس.' : '');
}
return 'ابعت 4 أرقام لمصفوفة 2×2 زي: محدد المصفوفة 1 2 / 3 4، أو 9 أرقام لـ3×3.';
}
m = t.match(/عاملي\s*(\d+)/);
if (m) {
var fn2 = Number(m[1]);
if (fn2 > 170) return 'عاملي عدد أكبر من 170 نتيجته ضخمة جدًا فوق حدود الحساب هنا.';
return fn2 + '! = ' + Array.from({ length: fn2 }, function (_, i) { return fn2 - i; }).join('×') + ' = ' + fmt(factorial(fn2));
}
m = t.match(/(تباديل|توافيق)\s*(\d+)\s*(?:ل|اختيار|من)?\s*(\d+)/);
if (m) {
var N = Number(m[2]), K = Number(m[3]);
if (K > N) return 'مينفعش نختار ' + K + ' من ' + N + ' بس.';
if (m[1] === 'تباديل') return 'التباديل ل(' + N + '، ' + K + ') = ' + N + '! ÷ (' + N + '-' + K + ')! = ' + fmt(factorial(N) / factorial(N - K)) + ' (الترتيب هنا بيفرق).';
return 'التوافيق ق(' + N + '، ' + K + ') = ' + N + '! ÷ (' + K + '! × (' + N + '-' + K + ')!) = ' + fmt(factorial(N) / (factorial(K) * factorial(N - K))) + ' (الترتيب هنا ما بيفرقش).';
}
m = t.match(/تبسيط (?:الكسر\s*)?(\d+)\s*\/\s*(\d+)/);
if (m) {
var p = Number(m[1]), q = Number(m[2]);
if (!q) return 'المقام صفر مينفعش.';
var g = gcd(p, q);
return 'الكسر ' + p + '/' + q + ' بعد القسمة على القاسم المشترك الأكبر ' + g + ' = ' + (p / g) + '/' + (q / g) +
'، وقيمته العشرية ≈ ' + fmt(p / q) + ' (' + fmt(p / q * 100) + '%).';
}
m = t.match(/قواسم\s*(?:العدد\s*)?(\d+)/);
if (m) {
var dv = Number(m[1]), divs = [];
for (var i2 = 1; i2 * i2 <= dv; i2++) if (dv % i2 === 0) { divs.push(i2); if (i2 * i2 !== dv) divs.push(dv / i2); }
divs.sort(function (a, b) { return a - b; });
return 'قواسم ' + dv + ' هي: ' + divs.join('، ') + ' (عددها ' + divs.length + ')' +
(divs.length === 2 ? '، وهو عدد أولي لأنه لا يقبل القسمة إلا على 1 ونفسه.' : '.');
}
m = t.match(/هل\s*(\d+)\s*(?:عدد\s*)?اولي/);
if (m) {
var pv = Number(m[1]);
if (pv < 2) return pv + ' مش عدد أولي؛ الأولي يبدأ من 2.';
for (var i3 = 2; i3 * i3 <= pv; i3++) {
if (pv % i3 === 0) return pv + ' مش عدد أولي، لأنه يقبل القسمة على ' + i3 + ' (' + pv + ' = ' + i3 + ' × ' + (pv / i3) + ').';
}
return 'نعم، أيوه، ' + pv + ' عدد أولي: جرّبنا القسمة على كل الأعداد حتى جذره √' + pv + ' ≈ ' + fmt(Math.sqrt(pv)) + ' ومفيش قاسم غير 1 ونفسه.';
}
return null;
}
function isMathRequest(raw) { return !!detect(raw); }
return { detect: detect, isMathRequest: isMathRequest, parsePoly: parsePoly, polyText: polyText };
});
}
{
(function (root, factory) {
if (typeof module === 'object' && module.exports) module.exports = factory();
else root.AimioUnderstand = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function norm(s) {
return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); })
.replace(/[ً-ٰٟـ]/g, '').replace(/([\u0621-\u064a])\1{2,}/g, '$1').replace(/([\u0621-\u064a])\1(?=\s|$)/g, '$1').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[؟?!.،,؛:«»"']/g, ' ')
.replace(/\s+/g, ' ').trim().toLowerCase();
}
function has(t, arr) { return arr.some(function (w) { return t.indexOf(norm(w)) !== -1; }); }
function words(t) { return t ? t.split(' ').length : 0; }
function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
var MEANINGS = [
{ intent: 'exhausted', emotion: 'تعب', k: ['طاقتي خلصت', 'خلصت طاقتي', 'طاقتي خلصانه', 'مش قادر اكمل', 'مش قادر', 'خلاص تعبت', 'منهك', 'مهدود', 'جسمي مكسر', 'مش قادر اقف', 'مش قادر اتحرك', 'تعبت اوي', 'انا تعبان', 'تعبان اوي', 'تعبانه اوي', 'تعبان جدا', 'حاسس بتعب', 'جسمي تعبان', 'مرهق جدا', 'الارهاق قتلني', 'نفسي ارتاح'] },
{ intent: 'rest', emotion: 'احتياج راحة', k: ['عايز ارتاح', 'عاوز ارتاح', 'محتاج ارتاح', 'عايز استريح', 'محتاج استريح', 'ساعدني ارتاح', 'ارتاح شويه', 'عايز اخد راحه', 'محتاج راحه', 'اخد بريك', 'عايز انام شويه', 'محتاج انام', 'نفسي انام'] },
{ intent: 'bad_mood', emotion: 'ضيق', k: ['مزاجي وحش', 'مزاجي زفت', 'نفسيتي وحشه', 'نفسيتي تعبانه', 'مخنوق', 'صدري ضيق', 'مش طايق نفسي', 'مش طايق حد', 'دماغي هتنفجر', 'مضغوط اوي', 'الضغط عليا كبير'] },
{ intent: 'overwhelmed', emotion: 'ضغط', k: ['مش عارف ابدا منين', 'تايه ومش عارف', 'الدنيا لخبطه', 'كل حاجه فوق دماغي', 'مش ملاحق', 'غرقان في الشغل', 'عقلي مش مستوعب'] },
{ intent: 'need_support', emotion: 'احتياج', k: ['ساعدني', 'محتاجك جنبي', 'خليك معايا', 'متسبنيش', 'انا محتاج حد', 'اسندني', 'قف جنبي', 'محتاج دعم'] },
{ intent: 'lonely', emotion: 'وحدة', k: ['حاسس بالوحده', 'مفيش حد حاسس بيا', 'لوحدي في الدنيا', 'محدش بيكلمني', 'الوحده وحشه', 'محدش فاهمني', 'انا لوحدي', 'محدش حاسس بيا'] },
{ intent: 'anxious', emotion: 'قلق', k: ['قلبي مقبوض', 'خايف ومش عارف ليه', 'التفكير هيقتلني', 'دماغي مش بتسكت', 'متوتر اوي', 'اعصابي مشدوده'] },
{ intent: 'happy', emotion: 'فرح', k: ['طاير من الفرحه', 'قلبي فرحان', 'احلى يوم', 'نجحت', 'كسبت', 'حققت هدفي', 'مبسوط اوي النهارده'] },
{ intent: 'mental_block', emotion: 'إجهاد ذهني', k: ['دماغي واقفه', 'دماغي مش شغاله', 'راسي هتفرقع', 'دماغي هتفرقع', 'مش عارف افكر', 'عقلي واقف', 'تفكيري مشوش', 'دماغي مليانه'] },
{ intent: 'sad', emotion: 'حزن', k: ['قلبي وجعني من الزعل', 'نفسي اعيط', 'عايز اعيط', 'هعيط', 'قلبي مكسور', 'زعلان اوي', 'حزين اوي', 'دموعي نازله'] },
{ intent: 'self_doubt', emotion: 'شك في النفس', k: ['حاسس اني مش كفايه', 'انا مش كفايه', 'كل الناس احسن مني', 'انا اقل من غيري', 'خايف افشل', 'حاسس بالفشل', 'انا فاشل', 'حاسس اني فاشل', 'حاسس اني فشلان', 'انا فشلان', 'حاسس اني ضعيف', 'انا مش نافع في حاجه', 'حاسس اني قليل'] },
{ intent: 'hopeless', emotion: 'يأس', k: ['مفيش فايده من المحاوله', 'مفيش فايده', 'مش هقدر اوصل', 'تعبت من المحاوله', 'خلاص استسلمت'] },
{ intent: 'procrastinate', emotion: 'تسويف', k: ['باجل كل حاجه', 'بأجل كل حاجة', 'باسوف', 'بماطل', 'مش قادر التزم', 'مش بعرف التزم', 'ببدا ومبكملش'] },
{ intent: 'focus', emotion: 'تشتت', k: ['تركيزي ضعيف', 'مش بعرف اركز', 'بنسي بسرعه', 'ذاكرتي ضعيفه', 'بتشتت بسرعه'] },
{ intent: 'habit', emotion: null, k: ['ابطل عاده وحشه', 'ابطل عاده', 'عاده وحشه', 'عايز اتغير ومش قادر'] },
{ intent: 'undecided', emotion: 'حيرة', k: ['محتار ومش عارف اقرر', 'مش عارف اقرر', 'محتار بين', 'ساعدني اختار', 'مش عارف اختار', 'اختار بين', 'حيران ومش عارف', 'مش عارف انا عايز ايه', 'عايز اعمل حاجه بس مش عارف'] },
{ intent: 'guilt', emotion: 'ذنب وندم', k: ['حاسس بالذنب', 'ندمان', 'ضميري مأنبني', 'ضميري بيأنبني', 'غلطت ومش عارف اصلح'] },
{ intent: 'jealousy', emotion: 'غيرة', k: ['غيران من', 'بغير من', 'حاسد صاحبي', 'الغيره تعباني'] },
{ intent: 'boredom', emotion: 'ملل', k: ['حاسس بالملل', 'مللان', 'زهقان من الروتين', 'كل يوم زي التاني'] },
{ intent: 'shy', emotion: 'خجل', k: ['مكسوف اتكلم', 'بتكسف', 'خجول', 'مكسوف من الناس'] },
{ intent: 'pride', emotion: 'فخر', k: ['فخور بنفسي', 'فخور بيا', 'عملت حاجه حلوه', 'انجزت حاجه'] },
{ intent: 'restart', emotion: 'بداية جديدة', k: ['ابدا من جديد', 'أبدأ من جديد', 'عايز اتغير', 'ابقي احسن', 'ابقى احسن', 'اطور نفسي', 'حياتي ملخبطه', 'حياتي ملخبطة', 'كل حاجه ضدي', 'كل حاجة ضدي'] },
{ intent: 'boundaries', emotion: 'حدود', k: ['مش عارف اقول لا', 'الناس بتستغلني', 'بيستغلوني', 'مش بعرف ارفض', 'باجي على نفسي'] },
{ intent: 'patience', emotion: null, k: ['ابقي صبور', 'ابقى صبور', 'اتعلم الصبر', 'صبري قليل', 'اتحكم في عصبيتي', 'اتحكم في غضبي', 'عصبي اوي'] },
{ intent: 'choose_job', emotion: 'حيرة مهنية', k: ['اختار شغلي', 'اختار وظيفه', 'اشتغل ايه', 'اختار مجالي', 'مش عارف اشتغل ايه'] },
{ intent: 'forgetting', emotion: null, k: ['ليه بننسي', 'ليه بننسى', 'ليه ننسي', 'سبب النسيان', 'نسيت كل حاجه', 'بنسي كل حاجه', 'ذاكرتي وحشه', 'بنسي بسرعه اوي'] },
{ intent: 'simplify', emotion: null, k: ['بسطها', 'اشرح ببساطه', 'كلمني مصري', 'مش فاهمك', 'قولها ببساطه', 'من غير تعقيد'] },
{ intent: 'thirsty', emotion: 'عطش', k: ['عطشان اوي', 'عطشان جدا', 'انا عطشان', 'ريقي ناشف', 'عايز اشرب ميه', 'عطشان'] },
{ intent: 'hot', emotion: 'حر', k: ['حران اوي', 'انا حران', 'الجو حر اوي', 'الدنيا حر اوي', 'هموت من الحر', 'حران'] },
{ intent: 'cold', emotion: 'برد', k: ['سقعان اوي', 'انا سقعان', 'بردان اوي', 'انا بردان', 'هموت من البرد', 'سقعان', 'بردان'] },
{ intent: 'gain_weight', emotion: null, k: ['عايز اتخن', 'عاوز اتخن', 'عايز ازيد وزني', 'وزني قليل وعايز ازيده', 'عايز ابقي اتخن'] },
{ intent: 'money', emotion: null, k: ['عايز اكسب فلوس', 'ازاي ابقي غني', 'عايز ابقي غني', 'اكسب فلوس ازاي', 'عايز دخل زياده'] },
{ intent: 'job_hunt', emotion: null, k: ['عايز شغل', 'عاوز شغل', 'محتاج شغل', 'عايز اشتغل'] },
];
var CAUSES = [
{ k: ['قلة النوم', 'منامش', 'منمتش', 'نوم قليل', 'السهر', 'سهرت كل يوم', 'اسهر كل يوم', 'السهر كل يوم'], cause: 'قلة النوم', effect: 'المخ ما بيلحقش يرتب الذكريات ويستعيد طاقته، فالتركيز والذاكرة والمزاج بيقعوا تاني يوم', fix: 'نام 7-9 ساعات بمواعيد ثابتة وقلل الشاشات قبل النوم بساعة' },
{ k: ['ذاكرت كل يوم', 'المذاكره اليوميه', 'ذاكر كل يوم', 'مراجعه يوميه'], cause: 'المذاكرة اليومية القليلة', effect: 'المعلومة بتتثبت بالتكرار المتباعد بدل الحشو مرة واحدة، فتفتكر أسرع وقت الامتحان', fix: '25 دقيقة يوميًا بتركيز واسترجاع من الذاكرة' },
{ k: ['الرياضه', 'اتمرن', 'التمرين', 'الجري'], cause: 'الرياضة المنتظمة', effect: 'القلب والعضلات بيقووا، والنوم والمزاج والطاقة بيتحسنوا مع الوقت', fix: 'ابدأ بمشي سريع 20 دقيقة وزوّد بالتدريج' },
{ k: ['شرب الميه', 'اشرب ميه', 'قلة الميه', 'العطش', 'منشربش ميه', 'مش بنشرب ميه', 'نقص الميه'], cause: 'قلة شرب الماء', effect: 'الجسم بيجف فبيظهر صداع وتعب وتركيز أقل، والكلى بتتعب على المدى الطويل', fix: 'خلي إزازة مية جنبك واشرب على دفعات طول اليوم' },
{ k: ['السكر الكتير', 'اكل سكر', 'الحلويات الكتير'], cause: 'السكر الكتير', effect: 'سكر الدم بيطلع وينزل بسرعة فبتحس بنشاط لحظي وبعده خمول وجوع أسرع', fix: 'قلل بالتدريج وخلي الحلو بعد أكل فيه بروتين وألياف' },
{ k: ['القهوه', 'الكافيين'], cause: 'القهوة والكافيين', effect: 'بينبهوا المخ مؤقتًا فيقل إحساس التعب، لكن الزيادة أو التأخير بيبوظوا النوم', fix: 'خلي آخر قهوة قبل النوم بـ8 ساعات على الأقل' },
{ k: ['الشاشه قبل النوم', 'الموبايل قبل النوم', 'السهر على الموبايل'], cause: 'الشاشات قبل النوم', effect: 'ضوؤها بيخدع المخ إن لسه نهار فيتأخر إفراز هرمون النوم', fix: 'اقفل الشاشات أو خفف إضاءتها قبل النوم بساعة' },
{ k: ['التوتر', 'الضغط النفسي', 'القلق المستمر'], cause: 'التوتر المستمر', effect: 'الجسم بيبقى في حالة استنفار، فالنوم والهضم والتركيز بيتأثروا', fix: 'حركة يومية ونوم منتظم وتفريغ الأفكار بالكتابة، ولو استمر اطلب دعم مختص' },
{ k: ['القراءه', 'اقرا كل يوم', 'القراءة اليومية'], cause: 'القراءة اليومية', effect: 'حصيلتك اللغوية وتركيزك وخيالك بيكبروا صفحة ورا صفحة', fix: '10 صفحات يوميًا في موضوع بتحبه' },
{ k: ['احوش', 'الادخار', 'اوفر كل شهر'], cause: 'الادخار المنتظم', effect: 'مبلغ صغير ثابت بيتراكم مع الوقت وبيبقى أمان وقت الطوارئ', fix: 'حوّل نسبة ثابتة من دخلك أول ما يقبض قبل أي صرف' },
{ k: ['الحر', 'الجو حر', 'الشمس القويه'], cause: 'الحر الشديد', effect: 'الجسم بيفقد مية وأملاح بالعرق فبيحصل إجهاد وصداع لو ما عوضتش السوائل', fix: 'اشرب مية كتير وخليك في الظل وقت الذروة' },
];
var SAFE_WORDS = {};
('حسين حنان حسن حسان سعيد كريم امين ياسين زينب منال جمال كمال بلال هلال دلال ' +
'غلطان فرحان شبعان عريان سكران غضبان كسلان نسيان انسان حيوان عنوان مكان زمان امان بيان لسان اسنان الوان ميزان رمضان شعبان ' +
'مختار مضبوط مظبوط متوفر فاضل فاصل عامل كامل عاقل اجمل اكبر اصغر احسن افضل اختبر اختتم حيران').split(' ')
.forEach(function (w) { SAFE_WORDS[w] = 1; });
var CONFUSABLE_FIRST = { 'زذ': 1, 'ذز': 1, 'سث': 1, 'ثس': 1, 'سص': 1, 'صس': 1, 'ضظ': 1, 'ظض': 1, 'قك': 1, 'كق': 1, 'تط': 1, 'طت': 1, 'دض': 1, 'ضد': 1 };
function edit1(a, b) {
var la = a.length, lb = b.length, i, diffs = [];
if (Math.abs(la - lb) > 1) return false;
if (la === lb) {
for (i = 0; i < la; i++) if (a[i] !== b[i]) diffs.push(i);
if (diffs.length === 1) return true;
return diffs.length === 2 && diffs[1] === diffs[0] + 1 && a[diffs[0]] === b[diffs[1]] && a[diffs[1]] === b[diffs[0]];
}
var short = la < lb ? a : b, long = la < lb ? b : a, j = 0, skipped = false;
for (i = 0; i < short.length; i++) {
if (short[i] === long[j]) { j++; continue; }
if (skipped) return false;
skipped = true; j++;
if (short[i] !== long[j]) return false;
j++;
}
return true;
}
var INTENT_WORDS = (function () {
var set = {}, out = [];
function add(w) { w = norm(w); if (w.length >= 4 && !set[w]) { set[w] = 1; out.push(w); } }
MEANINGS.forEach(function (m) { m.k.forEach(function (p) { norm(p).split(' ').forEach(add); }); });
['تعبان', 'زعلان', 'قلقان', 'خايف', 'حزين', 'مضايق', 'ارتاح', 'استريح', 'اختار', 'محتار', 'شغلين', 'وظيفتين', 'بديلين', 'خيارين', 'انام', 'نعسان', 'جعان'].forEach(add);
return out;
})();
function correctIntentWord(w) {
if (w.length < 4 || SAFE_WORDS[w] || INTENT_WORDS.indexOf(w) !== -1) return w;
var found = null;
for (var i = 0; i < INTENT_WORDS.length; i++) {
var c = INTENT_WORDS[i];
if (Math.abs(c.length - w.length) > 1) continue;
if (c[0] !== w[0] && !CONFUSABLE_FIRST[w[0] + c[0]] && !(w[0] === c[1] && w[1] === c[0])) continue;
if (!edit1(w, c)) continue;
if (found && found !== c) return w; 
found = c;
}
return found || w;
}
function correctIntentText(t) {
return t.split(' ').map(correctIntentWord).join(' ');
}
function choiceOf(t) {
var personal = /(ساعدني|محتار|حيران|مش عارف|انهي|ايه الاحسن)/.test(t);
var choosing = /(اختار|الاختيار|اقرر|اخد انهي|اروح انهي|اشتري انهي|اقدم في انهي)/.test(t);
if (!((personal && choosing) || /(^| )اختار بين( |$)/.test(t) || /(^| )محتار بين( |$)/.test(t))) return null;
var between = t.match(/بين\s+(.+?)\s+و\s*(.+)$/) || t.match(/بين\s+(.+?)\s+ولا\s+(.+)$/);
var job = /(شغلين|وظيفتين|شغل|وظيفه|وظيفة)/.test(t);
return {
a: between ? clean(between[1]).slice(0, 40) : null,
b: between ? clean(between[2].replace(/\s+(انهي احسن|ايه الاحسن|اختار ايه)$/, '')).slice(0, 40) : null,
job: job,
between: /(^| )بين( |$)/.test(t) || /(شغلين|وظيفتين|بديلين|خيارين|كليتين|عربيتين)/.test(t)
};
}
function analyze(raw, session) {
var t = norm(raw);
var t2 = correctIntentText(t);
var a = { text: t, corrected: t2, intent: null, emotion: null, tone: 'هادية', ambiguous: false, pronoun: false, negation: has(t, ['مش عايز', 'مش عاوز', 'لا مش', 'بلاش', 'متعملش', 'مترسمش', 'مش محتاج', 'مش عايز مساعده', 'لا ترسم']), cause: null, effect: null, negatedState: false, choice: null };
if (has(t, ['انت غبي', 'انت فاشل', 'انت مش نافع', 'مش نافع', 'زهقت منك', 'انت وحش', 'كلامك غلط', 'بتخرف']) || /!{2,}/.test(String(raw))) a.tone = 'غاضبة';
var negatedState = /(^| )(مش|مانيش|مبقتش) (تعبان|تعبانه|زعلان|مخنوق|قلقان|خايف|مضايق|حزين|محتار|حيران)( |$)/.test(t2) ||
/(^| )(مش|مانيش) (عايز|عاوز|محتاج) (ارتاح|استريح|انام)( |$)/.test(t2);
a.negatedState = negatedState;
if (!negatedState) {
var choice = choiceOf(t2);
if (choice) {
a.choice = choice;
a.intent = choice.job && !choice.between ? 'choose_job' : 'undecided';
a.emotion = choice.job && !choice.between ? 'حيرة مهنية' : 'حيرة';
} else {
for (var i = 0; i < MEANINGS.length; i++) {
if (has(t, MEANINGS[i].k)) { a.intent = MEANINGS[i].intent; a.emotion = MEANINGS[i].emotion; break; }
}
var knowledgeQ = /^(ايه|ما|ماذا|ليه|لماذا|ازاي|كيف|امتى|متى|فين|اين|كام|كم|من|هل|اشرح|يعني ايه|معنى)/.test(t) ||
/(معنى كلمه|عدد المساعدين|مساعدينك|مين عملك|مين صنعك|عاصمه)/.test(t) || /[0-9]\s*[+\-*/=]/.test(t);
if (!a.intent && t2 !== t && !knowledgeQ) for (var j = 0; j < MEANINGS.length; j++) {
if (has(t2, MEANINGS[j].k)) { a.intent = MEANINGS[j].intent; a.emotion = MEANINGS[j].emotion; break; }
}
if (!a.intent && t2 !== t && !knowledgeQ && words(t2) <= 4) {
var single = { 'تعبان': 'exhausted', 'تعبانه': 'exhausted', 'مرهق': 'exhausted', 'زعلان': 'sad', 'قلقان': 'anxious', 'مخنوق': 'bad_mood', 'محتار': 'undecided' };
var toks = t2.split(' ');
for (var s = 0; s < toks.length; s++) if (single[toks[s]] && toks[s] !== t.split(' ')[s]) { a.intent = single[toks[s]]; break; }
}
}
}
if (/(^| )(ده|دي|هو|هي|اشرحه|اشرحها|خليه|خليها|غيره|غيرها|كمل عليه|كمل عليها)( |$)/.test(t)) a.pronoun = true;
if (/^(اعمل ده|اعمل دي|غيره|غيرها|خليه احسن|خليها احسن|ظبطه|ظبطها|كمل|وبعدين)$/.test(t)) a.ambiguous = true;
var cm = String(raw).match(/(.+?)\s+(?:عشان|علشان|لأن|لان|بسبب)\s+(.+)/);
if (cm) { a.effect = clean(cm[1]); a.cause = clean(cm[2]); }
return a;
}
function remember(session, a, meaning) {
if (!session) return;
if (!session.understand) session.understand = {};
session.understand.lastIntent = a.intent || session.understand.lastIntent || null;
session.understand.lastEmotion = a.emotion || session.understand.lastEmotion || null;
session.understand.lastTone = a.tone;
if (meaning) session.understand.lastMeaning = meaning;
if (a.emotion) session.mood = a.emotion;
}
function lastAssistant(session) {
var h = (session && session.history) || [];
return h.length ? h[h.length - 1].a : null;
}
function contextTopic(session) {
if (!session) return null;
return session.lastConcept || session.lastTopic || (session.lastKB && session.lastKB.k && session.lastKB.k[0]) || null;
}
var SYN = [
[/يحتاج|يحتاج إلى/g, 'محتاج'], [/يجب عليك/g, 'لازم'], [/يجب علينا/g, 'لازم علينا'], [/يجب عليّ/g, 'لازم'], [/يجب على/g, 'لازم على'], [/يجب أن/g, 'لازم'], [/يجب/g, 'لازم'], [/من اجل/g, 'عشان'], [/من أجل/g, 'عشان'], [/بسبب/g, 'عشان'],
[/الكثير من/g, 'كتير من'], [/جدًا/g, 'أوي'], [/أيضًا/g, 'كمان'], [/لذلك/g, 'عشان كده'],
[/مجهود/g, 'تعب وشغل'], [/النجاح/g, 'الوصول لهدفك'], [/يستطيع/g, 'يقدر'], [/لا يستطيع/g, 'مش بيقدر'],
[/سوف/g, 'هـ'], [/الآن/g, 'دلوقتي'], [/غدًا/g, 'بكره'], [/أمس/g, 'امبارح'],
];
function rephrase(text) {
var out = clean(text);
SYN.forEach(function (p) { out = out.replace(p[0], p[1]); });
return out;
}
function detect(raw, session, ctx) {
var t = norm(raw);
if (!t || String(raw).length > 300) return null;
var a = analyze(raw, session);
var topic = contextTopic(session);
if (session && session.pendingClarify) {
var p = session.pendingClarify;
if (/^(صوره|صورة)$/.test(t)) { session.pendingClarify = null; remember(session, a, 'يريد صورة'); return { reply: 'تمام حبيبي ♥️ فهمت إنك تقصد صورة. قولي أرسم إيه بالظبط، زي: «ارسم بحر وقت الغروب بأسلوب نيون».' }; }
if (/^(فيديو)$/.test(t)) { session.pendingClarify = null; remember(session, a, 'يريد فيديو'); return { reply: 'تمام حبيبي ♥️ فهمت إنك تقصد فيديو. قولي موضوعه ومدته، زي: «اعمل فيديو 20 ثانية عن البحر».' }; }
if (/^(شرح|اشرح|كلام)$/.test(t)) { session.pendingClarify = null; remember(session, a, 'يريد شرحًا'); return { reply: 'تمام حبيبي ♥️ فهمت إنك تقصد شرح. قولي الموضوع وأنا أشرحه بصياغتي ببساطة ومثال.' }; }
if (p && words(t) > 3) session.pendingClarify = null; 
}
if (a.tone === 'غاضبة' && has(t, ['انت', 'منك', 'كلامك', 'ردك', 'بتخرف', 'مش بتفهمني', 'مش فاهمني'])) {
remember(session, a, 'المستخدم غاضب من رد أو فهم AMXO');
return { reply: 'حقك عليا حبيبي ♥️ أنا آسف إني ما فهمتكش زي ما تقصد. قولي قصدك بجملة واحدة بسيطة، وأنا أصلح الرد فورًا على مقصدك بالظبط، من غير لف.' };
}
if (/(متعملش|ما تعملش|مترسمش|لا ترسم|مش عايز ارسم|مش عاوز ارسم|بلاش رسم|لا تعمل صوره|متعملش صوره|لا مش صوره|بدل الصوره)/.test(t)) {
remember(session, a, 'رفض صورة/رسم وطلب بديلًا أو لا شيء');
if (has(t, ['اكتب قصه', 'اكتب مقال', 'عايز اكتب', 'عاوز اكتب'])) return { reply: 'تمام حبيبي ♥️ بلاش رسم، نكتب. قولي موضوع القصة أو المقال، زي: «اكتب قصة عن البحر»، وأبدأ على طول.' };
if (has(t, ['فيديو']) && !/فيديو عن \S+/.test(t)) return { reply: 'تمام حبيبي ♥️ بلاش صورة، نعمل فيديو. قولي موضوعه ومدته، زي: «اعمل فيديو 20 ثانية عن البحر».' };
if (has(t, ['فيديو'])) return null; 
if (has(t, ['شرح', 'كلام'])) return { reply: 'تمام حبيبي ♥️ بلاش صورة، شرح وكلام بس. قولي الموضوع وأنا أشرحه ببساطة.' };
return { reply: 'حاضر حبيبي ♥️ مش هعمل صورة ولا رسم. قولي تحب إيه بدلها: شرح ولا فيديو ولا كتابة؟' };
}
if (a.negatedState || /(^| )(مش|مانيش) (تعبان|زعلان|مخنوق|قلقان|خايف|مضايق|حزين)( |$)/.test(t) || has(t, ['مش عايز مساعده', 'مش محتاج مساعده', 'مش محتاج نصيحه', 'مش عايز نصيحه', 'مش عايز اتكلم دلوقتي', 'سيبني في حالي'])) {
remember(session, a, 'نفى حالة أو رفض مساعدة/نصيحة الآن');
if (has(t, ['كويس', 'تمام', 'بخير'])) return { reply: 'الحمد لله حبيبي ♥️ مبسوط إنك كويس. أنا موجود لو احتجتني في أي وقت.' };
return { reply: 'تمام حبيبي ♥️ فهمتك واحترمت كلامك، مش هضغط عليك. أنا موجود جنبك لو غيّرت رأيك أو احتجت أي حاجة.' };
}
if ((/^(انسي|انسا|امسح|احذف|شيل) /.test(t) && !has(t, ['المحادثه', 'الصوره', 'الفيديو', 'الرساله', 'الملف', 'الكلام ده'])) || has(t, ['متفتكرش ده', 'ما تفتكرش ده', 'متحفظش ده', 'امسح اللي قلتهولك', 'انسي اللي قلتهولك'])) {
if (!session) return { reply: 'تمام حبيبي ♥️ مش هحفظ ده.' };
var FIELDS = [['name', 'اسمك', ['اسمي', 'الاسم']], ['color', 'لونك المفضل', ['لوني', 'اللون']], ['food', 'أكلتك المفضلة', ['اكلتي', 'الأكلة', 'الاكله']], ['city', 'مدينتك', ['مدينتي', 'ساكن', 'عايش']], ['hobby', 'هوايتك', ['هوايتي']], ['age', 'عمرك', ['عمري', 'سني']], ['job', 'شغلك', ['شغلي', 'وظيفتي']], ['goal', 'هدفك', ['هدفي']]];
if (has(t, ['كل اللي فاكره عني', 'كل حاجه عني', 'بياناتي', 'كل اللي تعرفه عني', 'ذاكرتك عني'])) {
FIELDS.forEach(function (f) { session[f[0]] = null; });
session.facts = {}; session.likes = []; session.dislikes = []; session.mood = null;
if (session.understand) session.understand.lastMeaning = null;
return { reply: 'تمام حبيبي ♥️ مسحت كل اللي كنت فاكره عنك في الجلسة دي: الاسم والتفضيلات والحقائق المحفوظة. لو قلت لي حاجة جديدة هبدأ من الصفر.' };
}
if (has(t, ['متفتكرش ده', 'ما تفتكرش ده', 'متحفظش ده', 'اللي قلتهولك'])) {
if (session.understand) session.understand.lastMeaning = null;
session.mood = null;
return { reply: 'تمام حبيبي ♥️ مش هحفظ ده ولا هبني عليه. كمل وقولي تحب نتكلم في إيه.' };
}
var likeM = t.match(/(?:اني |انني )?(بحب|بكره|باحب)\s+(.+)$/);
if (likeM) {
var verb = likeM[1] === 'بكره' ? 'بكره' : 'بحب';
var thing = clean(likeM[2]);
var list = verb === 'بحب' ? (session.likes || []) : (session.dislikes || []);
var kept = list.filter(function (x) { return norm(x) !== norm(thing); });
if (kept.length !== list.length) {
if (verb === 'بحب') session.likes = kept; else session.dislikes = kept;
if (session.facts) {
if (kept.length) session.facts[verb] = { key: verb, val: kept[kept.length - 1] };
else delete session.facts[verb];
}
return { reply: 'تمام حبيبي ♥️ نسيت إنك ' + (verb === 'بحب' ? 'بتحب' : 'بتكره') + ' ' + thing + '، ومش هحسبها من تفضيلاتك تاني.' };
}
}
var wiped = [];
FIELDS.forEach(function (f) { if (session[f[0]] && has(t, f[2])) { session[f[0]] = null; wiped.push(f[1]); } });
Object.keys(session.facts || {}).forEach(function (k) {
var fact = session.facts[k];
if (t.indexOf(norm(k)) !== -1 || (fact && fact.val && t.indexOf(norm(fact.val)) !== -1)) { delete session.facts[k]; wiped.push(k + ' ' + (fact && fact.val || '')); }
});
if (wiped.length) return { reply: 'تمام حبيبي ♥️ نسيت ' + wiped.join(' و') + ' من ذاكرة الجلسة، ومش هستخدمه تاني إلا لو قلته من جديد.' };
return { reply: 'تمام حبيبي ♥️ دورت في ذاكرة الجلسة وملقيتش حاجة محفوظة بالوصف ده أصلًا، فمفيش حاجة تتمسح. قولي «انت فاكر إيه عني؟» وأعرض لك المحفوظ.' };
}
if (has(t, ['انت فاكر ايه عني', 'فاكر ايه عني', 'قول اللي فاكره عني', 'ايه اللي تعرفه عني', 'اللي فاكره عني ايه'])) {
var bits = [];
if (session) {
if (session.name) bits.push('اسمك ' + session.name);
if (session.city) bits.push('من ' + session.city);
if (session.age) bits.push('عمرك ' + session.age + ' سنة');
if (session.color) bits.push('لونك المفضل ' + session.color);
if (session.food) bits.push('أكلتك المفضلة ' + session.food);
if (session.hobby) bits.push('هوايتك ' + session.hobby);
if (session.job) bits.push('شغلك ' + session.job);
if (session.goal) bits.push('هدفك ' + session.goal);
Object.keys(session.facts || {}).forEach(function (k) { var f = session.facts[k]; if (f && f.val) bits.push(k + ' ' + f.val); });
(session.likes || []).forEach(function (x) { if (!Object.keys(session.facts || {}).some(function (k) { return session.facts[k] && norm(session.facts[k].val) === norm(x); })) bits.push('بتحب ' + x); });
}
return { reply: bits.length ? 'اللي فاكره عنك في الجلسة دي حبيبي ♥️: ' + bits.join('، ') + '. لو حاجة غلط أو عايز تمسحها قولي «انسى ...» وأمسحها فورًا.' : 'لسه ما حفظتش عنك حاجة في الجلسة دي حبيبي ♥️ قولي اسمك أو حاجة بتحبها بصيغة «افتكر إن...» وأحفظها، وتقدر تمسحها أي وقت.' };
}
if (has(t, ['مصدر المعلومه', 'ايه مصدرك', 'مصدرك ايه', 'جبت الكلام ده منين', 'جبتها منين', 'جبت المعلومه منين', 'ايه دليلك', 'الدليل ايه', 'منين المعلومه دي']) && words(t) <= 8) {
if (session && session.lastKB) return { reply: 'مصدر آخر معلومة قولتها حبيبي ♥️: ' + session.lastKB.s + '.\nالمعلومة نفسها: ' + session.lastKB.a + '\nولو عايز تحقق أعمق اكتب «ابحث عن ' + ((session.lastKB.k && session.lastKB.k[0]) || 'الموضوع') + '» وأجيب لك مصادر حية.' };
if (session && session.lastConcept) return { reply: 'آخر شرح كان عن «' + session.lastConcept + '» من معرفتي الموثقة المدمجة حبيبي ♥️، وكل معلومة عندي مربوطة بمصدرها. قولي «ابحث عن ' + session.lastConcept + '» لو عايز مصادر حية بروابط.' };
return { reply: 'سؤال ممتاز حبيبي ♥️ كل معلومة موثقة عندي مربوطة بمصدر مذكور تحتها بصيغة «(المصدر: ...)». اسألني معلومة محددة، أو بعد أي إجابة قولي «إيه مصدر المعلومة دي؟» وأقولك مصدرها بالاسم.' };
}
if (/^(انت غلطان|الكلام ده غلط|ده غلط|مش مقتنع|مش مقتنع بالكلام ده|هو ده صح|الكلام ده صح|متاكد من الكلام ده|انت متاكد)$/.test(t)) {
if (session && session.lastKB) return { reply: 'حقك تشك وتسأل حبيبي ♥️ آخر معلومة قولتها: ' + session.lastKB.a + '\n(المصدر: ' + session.lastKB.s + ')\nقولي أنهي جزء شايفه غلط أو هات مصدرك، ونراجعه مع بعض بهدوء.' };
return { reply: 'ممكن أغلط حبيبي ♥️ وأنا مش هزعل من التصحيح. قولي الكلام اللي شايفه غلط بالنص، وأنا أقارنه بمعرفتي الموثقة وأقولك الصح ومصدره، أو أعترف لو مش متأكد.' };
}
if (/^(ايوه كمل|ايوه وبعدين|تمام وبعدين|تمام وبعدين ايه|تمام كمل|كمل بقي|كمل بقى|وبعدين ايه|كمل يا نجم|ايوه كمل كلامك)$/.test(t)) {
if (session && session.lastKB && session.lastKB.more) return { reply: session.lastKB.more + '\n(المصدر: ' + session.lastKB.s + ')' };
var prevCont = lastAssistant(session);
if (topic || prevCont) return { reply: 'نكمل حبيبي ♥️ كنا في «' + (topic || 'آخر موضوع') + '»' + (prevCont ? '، وآخر خلاصة: ' + rephrase(prevCont.replace(/\(المصدر:[^)]*\)/g, '').slice(0, 180)) : '') + '. تحب مثال ولا تفاصيل أكتر ولا ننتقل لنقطة جديدة؟' };
return { reply: 'أكمل إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو آخر نقطة وقفت عندك، وأنا أكمل من هناك من غير تخمين.' };
}
if (/^(فهمتني|انت فاهمني|فاهم قصدي|وصلتك الفكره|فاهم انا عايز ايه)/.test(t)) {
var mean = session && session.understand && session.understand.lastMeaning;
var lastQ = session && session.history && session.history.length ? session.history[session.history.length - 1].q : null;
remember(session, a);
if (mean) return { reply: 'أيوه حبيبي ♥️ اللي فهمته منك: ' + mean + '. لو قصدك غير كده صححني بكلمة وأنا أعدّل فهمي فورًا.' };
if (lastQ) return { reply: 'أيوه حبيبي ♥️ آخر حاجة طلبتها: «' + lastQ + '». لو قصدك حاجة تانية قولي «قصدي...» وأنا أظبطها.' };
return { reply: 'أيوه حبيبي ♥️ سامعك وفاهمك. قولي طلبك وأنا أنفذه، ولو لخبطت في حاجة صححني وأصلحها على طول.' };
}
var intentM = String(raw).match(/^(?:لا\s+)?(?:مش كده\s+)?قصدي\s+(?:إنك|انك|إن|ان)?\s*(.+)$/);
if (intentM) {
var want = clean(intentM[1]);
remember(session, a, 'قصد المستخدم: ' + want);
if (has(norm(want), ['ببساطه', 'مختصر', 'من غير تطويل', 'مش تطول', 'قصير'])) {
if (session) { session.simple = true; session.style = 'short'; }
return { reply: 'فهمتك حبيبي ♥️ قصدك شرح بسيط ومختصر من غير تطويل. هخلي ردودي قصيرة وواضحة، وقولي الموضوع وأبدأ.' };
}
if (has(norm(want), ['صوره', 'فيديو', 'شرح', 'مختصر', 'ببساطه', 'كلام', 'رد', 'اسلوب'])) {
return { reply: 'تمام حبيبي ♥️ فهمت قصدك دلوقتي: ' + want + '. هكمل على الأساس ده، ولو حاجة تانية في بالك زودها.' };
}
return null; 
}
if (has(t, ['يعني انت قصدك ايه', 'مش فاهم قصدك', 'قصدك ايه بالكلام ده', 'وضح قصدك', 'يعني ايه الكلام ده'])) {
var prev = lastAssistant(session);
remember(session, a);
if (prev) return { reply: 'قصدي ببساطة حبيبي ♥️: ' + rephrase(prev.replace(/\(المصدر:[^)]*\)/g, '').slice(0, 220)) + '\nلو عايز مثال يقربها أكتر قولي «هات مثال».' };
return { reply: 'قصدي إني أساعدك خطوة خطوة حبيبي ♥️ قولي إيه الجزء اللي مش واضح وأنا أوضحه بمثال بسيط.' };
}
var negM = t.match(/(?:مش عايز|مش عاوز|بلاش)\s+(صوره|فيديو|كلام طويل|تطويل|شرح طويل|مقدمات)\s*(?:،|,)?\s*(?:عايز|عاوز|هات|اديني)?\s*(شرح|صوره|فيديو|مختصر|ببساطه|الخلاصه)?/);
if (negM) {
remember(session, a, 'لا يريد ' + negM[1] + (negM[2] ? ' ويريد ' + negM[2] : ''));
if (negM[2] && has(negM[2], ['شرح', 'مختصر', 'ببساطه', 'الخلاصه']) && /(عن|في)\s+\S+/.test(t.slice(t.indexOf(negM[2]) + negM[2].length))) { if (session) { session.simple = true; session.style = 'short'; } return null; }
if (negM[2] && has(negM[2], ['شرح', 'مختصر', 'ببساطه', 'الخلاصه'])) {
if (session) { session.simple = true; session.style = 'short'; }
return { reply: 'فهمتك حبيبي ♥️ مش صورة ولا تطويل، شرح بسيط ومختصر بس. قولي الموضوع وأنا أشرحه بصياغتي في سطور قليلة.' };
}
if (negM[2] && has(negM[2], ['صوره', 'فيديو'])) return null; 
return { reply: 'فهمتك حبيبي ♥️ بلاش ' + negM[1] + '. قولي تحب إيه بدلها وأنا أعمله على طول.' };
}
var rpM = String(raw).match(/(?:قولها|اكتبها|صيغها|اعيد صياغه|إعادة صياغة|بصياغه تانيه|بطريقه تانيه|بكلام تاني)\s*[:：]?\s*(.+)$/);
if (rpM && rpM[1].trim().length > 8 && has(t, ['بطريقه تانيه', 'بصياغه', 'اعيد صياغه', 'اعادة صياغة', 'بكلام تاني', 'قولها'])) {
var src = clean(rpM[1].replace(/^[:：]\s*/, '').replace(/^(بطريق[ةه] تاني[ةه]|بصياغ[ةه] تاني[ةه]|بكلام تاني)\s*[:：]?\s*/, ''));
remember(session, a, 'إعادة صياغة نص');
return { reply: 'بنفس المعنى وبصياغتي حبيبي ♥️:\n«' + rephrase(src) + '»\nتحبها أبسط ولا أرسمى من كده؟' };
}
if (a.cause && a.effect && words(t) <= 14 && has(norm(a.effect), ['تعبان', 'مرهق', 'زعلان', 'مضايق', 'قلقان', 'مش مركز', 'صداع', 'نعسان', 'مبسوط', 'فرحان'])) {
remember(session, a, a.effect + ' بسبب ' + a.cause);
var bank = CAUSES.filter(function (c) { return has(norm(a.cause), c.k); })[0];
var positive = has(norm(a.effect), ['مبسوط', 'فرحان', 'سعيد']);
var state = clean(a.effect.replace(/^(أنا|انا)\s*/, ''));
if (positive) return { reply: 'يا سلام حبيبي ♥️ فهمتك: انت ' + state + ' عشان ' + a.cause + '، وده سبب يستاهل الفرحة فعلًا. احكيلي التفاصيل ونحتفل بيها، وخلّي السبب الحلو ده عادة تتكرر.' };
return { reply: 'فهمتك حبيبي ♥️ انت ' + state + ' عشان ' + a.cause + '، وده منطقي: السبب بيجر النتيجة.' + (bank ? ' ' + bank.effect + '. جرّب: ' + bank.fix + '.' : ' خد خطوة صغيرة تعالج السبب نفسه، وهتلاقي النتيجة بتتحسن.') + ' تحب أظبط لك خطة خفيفة للنهارده؟' };
}
if (has(t, ['ايه نتيجه', 'نتيجه', 'هيحصل ايه', 'لو حصل', 'ليه لما', 'ليه بيحصل', 'ايه اللي هيحصل']) || /^(لو|ليه) /.test(t)) {
var hit = CAUSES.filter(function (c) { return has(t, c.k); })[0];
if (hit) {
remember(session, a, 'سؤال سبب ونتيجة عن ' + hit.cause); if (session) { if (!session.understand) session.understand = {}; session.understand.lastCause = hit.cause; }
return { reply: 'بص حبيبي ♥️ العلاقة كده: ' + hit.cause + ' ← ' + hit.effect + '.\nوالحل العملي: ' + hit.fix + '.' };
}
}
if (has(t, ['عندي امتحان بكره', 'امتحاني بكره', 'عندي امتحان غدا']) && words(t) <= 10) {
remember(session, a, 'عنده امتحان غدًا وقلقان');
return { reply: 'فهمتك حبيبي ♥️ امتحان بكره والقلق طبيعي. نعمل خطة ليلة الامتحان: أهم النقاط أولًا، مراجعة سريعة بأسئلة، ونوم بدري عشان مخك يثبت. قولي المادة وأنا أرتبها لك دلوقتي.' };
}
if (/^(الجو حر|الدنيا حر|حر اوي|الجو نار)/.test(t) && words(t) <= 7) {
remember(session, a, 'يشكو من الحر');
return { reply: 'يا ساتر حبيبي ♥️ الحر ده متعب فعلًا. اشرب مية كتير، وخليك في الظل أو مكان مهوي، ولو عايز أعرف لك طقس مدينتك دلوقتي قولي اسمها.' };
}
if (has(t, ['عندي مقابله بكره', 'مقابلتي بكره']) && words(t) <= 10) {
remember(session, a, 'عنده مقابلة عمل غدًا');
return { reply: 'فهمتك حبيبي ♥️ مقابلة بكره يعني تحضير هادي من النهارده: راجع أهم أسئلة المجال، وجهز تعريف بنفسك في دقيقة، ونام بدري. تحب نعمل مقابلة تجريبية دلوقتي؟' };
}
if (has(t, ['مسافر بكره', 'سفري بكره']) && words(t) <= 10) {
remember(session, a, 'مسافر غدًا');
return { reply: 'توصل بالسلامة حبيبي ♥️ قبل السفر: أوراقك وفلوسك وشاحنك في شنطة إيدك، وراجع ميعاد التحرك قبلها بوقت كفاية. قولي رايح فين وأظبط لك قائمة تجهيز.' };
}
if (/^(طب وده ليه|وده ليه|دي ليه|ليه ده|كمل عليه|كمل عليها|اشرحه|اشرحها|فسره|فسرها|يعني ده ايه|ده معناه ايه)$/.test(t)) {
if (/^(اشرحه|اشرحها|فسره|فسرها)$/.test(t) && session && session.lastKB) return null; 
remember(session, a, topic ? 'متابعة عن ' + topic : null);
if (topic) {
return { reply: 'تقصد «' + topic + '» حبيبي ♥️ صح؟ أكمل عليه: الفكرة الأساسية إننا نفهم السبب قبل النتيجة، وبعدها نشوف مثال عملي. قولي «هات مثال» أو «بسطها» وأنا أكمل من نفس النقطة.' };
}
var prevA = lastAssistant(session);
if (prevA) return { reply: 'تقصد آخر كلام قولته حبيبي ♥️؟ خلاصته: ' + rephrase(prevA.replace(/\(المصدر:[^)]*\)/g, '').slice(0, 180)) + '\nتحب أكمل عليه بمثال ولا أبسطه أكتر؟' };
if (session) session.pendingClarify = 'pronoun';
return { reply: 'أشرح إيه بالظبط حبيبي ♥️؟ عشان ما أخمنش غلط، قولي الموضوع بكلمة واحدة وأنا أكمل عليه فورًا.' };
}
if (a.ambiguous) {
var hasMedia = session && session.lastMedia;
if (!hasMedia && !topic) {
if (session) session.pendingClarify = 'ambiguous';
remember(session, a, 'طلب غامض يحتاج توضيح');
return { reply: 'عشان أنفذ قصدك صح حبيبي ♥️ تقصد أعمل إيه بالظبط؟\n1) صورة\n2) فيديو\n3) شرح\nقولي رقم أو كلمة واحدة وأنا أكمل.' };
}
return null; 
}
if (has(t, ['مبسوط بس قلقان', 'فرحان بس خايف', 'مبسوط وخايف', 'تعبان بس لازم اكمل', 'زعلان بس مكمل']) && words(t) <= 12) {
remember(session, a, 'مشاعر مختلطة');
return { reply: 'فهمتك حبيبي ♥️ إحساسين عكس بعض في نفس الوقت، وده طبيعي ومش تناقض. خلينا نمسك الجزء التقيل الأول: إيه أكتر حاجة قلقاك أو تعباك دلوقتي؟ وبعدها نحتفل بالجزء الحلو.' };
}
if (/^(مش عايز كلام كتير|اديني الخلاصه|هات الخلاصه|خلي ردك قصير|ردك قصير|اختصر|كلامك مختصر|من غير مقدمات)/.test(t) && words(t) <= 10) {
if (session) { session.style = 'short'; session.simple = true; }
remember(session, a, 'يريد ردودًا قصيرة والخلاصة');
return { reply: 'تمام حبيبي ♥️ من هنا ورايح الخلاصة بس، من غير مقدمات. قولي الموضوع.' };
}
if (/^(غير كلامك وخليه رسمي|خلي كلامك رسمي|اتكلم رسمي|اتكلم معايا بالفصحي|كلمني فصحى|اتكلم فصحى)/.test(t) && words(t) <= 10) {
if (session) { session.style = 'formal'; session.simple = false; }
remember(session, a, 'يريد أسلوبًا رسميًا بالفصحى');
return { reply: 'حسنًا، سأتحدث معك بالفصحى الرسمية من الآن. ما الموضوع الذي تود أن نبدأ به؟' };
}
if (/^(وضح|وضحلي|ممكن توضح اكتر|وضح اكتر|اشرح اكتر|يعني ايه اللي انت قولته|يعني ايه كلامك|قول نفس الكلام بس ابسط|بسط كلامك|لخص كلامك|لخص اللي قولته)/.test(t)) {
var prevB = lastAssistant(session);
remember(session, a, 'يريد توضيح أو تلخيص الرد السابق');
if (prevB) {
var cleanPrev = rephrase(prevB.replace(/\(المصدر:[^)]*\)/g, '').replace(/^(أوضحها أبسط|الخلاصة) حبيبي ♥️:\s*/, '').replace(/\s+/g, ' '));
if (has(t, ['لخص'])) return { reply: 'الخلاصة حبيبي ♥️: ' + cleanPrev.slice(0, 180) + (cleanPrev.length > 180 ? '…' : '') };
return { reply: 'أوضحها أبسط حبيبي ♥️: ' + cleanPrev.slice(0, 260) + (cleanPrev.length > 260 ? '…' : '') + '\nلو تحب مثال عملي قولي «هات مثال».' };
}
return { reply: 'أوضح إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو آخر جملة وقفت عندك، وأنا أشرحها ببساطة ومثال.' };
}
if (/^(طب لو العكس حصل|لو العكس حصل|والعكس|طب العكس)/.test(t)) {
var lastCause = session && session.understand && session.understand.lastCause;
remember(session, a, 'يسأل عن عكس السبب والنتيجة');
if (lastCause) return { reply: 'لو العكس حصل حبيبي ♥️ النتيجة غالبًا هتتقلب بالتدريج: بدل أثر «' + lastCause + '» هتحس بتحسن عكسه، بشرط الاستمرار مش مرة واحدة. تحب أظبط لك خطة للعكس ده؟' };
return { reply: 'عكس إيه بالظبط حبيبي ♥️؟ قولي السبب اللي في بالك، وأنا أقولك النتيجة المتوقعة لو اتقلب، من غير تخمين.' };
}
if (has(t, ['الفرق بين السبب والنتيجه', 'يعني ايه سبب ونتيجه'])) {
remember(session, a, 'الفرق بين السبب والنتيجة');
return { reply: 'ببساطة حبيبي ♥️: السبب هو اللي حصل الأول وحرّك الأحداث، والنتيجة هي اللي ظهرت بعده. مثال: قلة النوم سبب، وضعف التركيز نتيجة. ولو عالجنا السبب، النتيجة بتتحسن غالبًا.' };
}
if (/^(ده صح ولا غلط|الكلام ده صح ولا غلط|صح ولا غلط)$/.test(t)) {
remember(session, a, 'يريد التحقق من صحة كلام');
return { reply: 'قولي الكلام نفسه حبيبي ♥️ وأنا أقارنه بالمعلومة الموثقة عندي وأقولك صح ولا غلط وليه، ولو مش متأكد هقولك بصراحة ومش هخمن.' };
}
if (has(t, ['ازاي اعرف ان الكلام ده صح', 'ازاي اتاكد من المعلومه', 'ازاي اعرف الصح من الغلط'])) {
remember(session, a, 'التحقق من صحة المعلومات');
return { reply: 'بثلاث خطوات حبيبي ♥️: اسأل مين المصدر؟ وهل فيه دليل ولا مجرد ادعاء؟ وقارن بمصدر موثوق تاني. ولو الكلام بيخوفك أو بيغضبك بسرعة، استنى قبل ما تصدقه أو تنشره.' };
}
if (/^(قولي رايك بصراحه|انت شايف ايه|رايك ايه|تنصحني بايه)$/.test(t)) {
var mean2 = session && session.understand && session.understand.lastMeaning;
remember(session, a);
if (mean2 || topic) return { reply: 'رأيي بصراحة حبيبي ♥️ في موضوعنا «' + (topic || mean2) + '»: ابدأ بأصغر خطوة تقدر تنفذها النهارده، وراجع النتيجة قبل ما تكبرها. تحب أرتب لك الخيارات بمميزات وعيوب؟' };
return { reply: 'أقول رأيي في إيه بالظبط حبيبي ♥️؟ قولي الموضوع أو الخيارين اللي محتار بينهم، وأنا أقارنهم بصراحة من غير ما أفرض عليك قرار.' };
}
if (/^(ايه اول خطوه|اول خطوه ايه|وبعدين اعمل ايه|ابدا منين|ابدأ منين)$/.test(t)) {
var mean3 = session && session.understand && session.understand.lastMeaning;
remember(session, a);
if (mean3 || topic) return { reply: 'أول خطوة حبيبي ♥️: حدد هدفك في جملة واحدة بخصوص «' + (topic || mean3) + '»، وبعدها اعمل أصغر فعل ممكن في 10 دقائق. قولي الهدف وأنا أرتب باقي الخطوات.' };
return { reply: 'أول خطوة تعتمد على هدفك حبيبي ♥️ قولي عايز توصل لإيه، وأنا أقسمه لخطوات ونبدأ بأسهل واحدة دلوقتي.' };
}
if (/^(تمام كمل كلامك|كمل كلامك|ارجع للي كنت بتقوله|كنت بتقول ايه|فاكر احنا كنا بنتكلم في ايه|احنا كنا بنتكلم في ايه)$/.test(t)) {
var prevC = lastAssistant(session);
var lastQ2 = session && session.history && session.history.length ? session.history[session.history.length - 1].q : null;
remember(session, a);
if (topic || lastQ2) return { reply: 'أيوه حبيبي ♥️ كنا بنتكلم في «' + (topic || lastQ2) + '»' + (prevC ? '، وآخر خلاصة: ' + rephrase(prevC.replace(/\(المصدر:[^)]*\)/g, '').slice(0, 180)) : '') + '. نكمل من هنا؟ قولي «هات مثال» أو «بسطها» أو اسأل سؤالك اللي بعده.' };
return { reply: 'لسه ما بدأناش موضوع محدد حبيبي ♥️ قولي تحب نتكلم في إيه وأنا أكمل معاك من أوله.' };
}
if (/^(لا وقف مش ده قصدي|مش ده قصدي|لا مش كده|وقف مش قصدي)/.test(t)) {
remember(session, a, 'صحح أن الفهم السابق غير مقصود');
return { reply: 'تمام حبيبي ♥️ وقفت، وحقك عليا إني فهمت غلط. قولي قصدك الصح بجملة واحدة، وأنا أكمل عليه هو بس.' };
}
if (has(t, ['عندي مشكله ومش عارف اوصفها', 'مش عارف اوصف المشكله', 'عندي مشكله ومش فاهمها'])) {
remember(session, a, 'عنده مشكلة لا يعرف وصفها');
return { reply: 'ولا يهمك حبيبي ♥️ هنوصفها مع بعض بثلاث أسئلة: المشكلة في الشغل ولا الدراسة ولا العلاقات ولا نفسك؟ وبدأت امتى؟ وإيه أكتر حاجة مضايقاك فيها؟ جاوب بكلمات بسيطة وأنا أرتبها.' };
}
if (has(t, ['عندي شغل بكره ومش عارف ابدا', 'عندي شغل بكره', 'شغل بكره ومش عارف'])) {
remember(session, a, 'عنده عمل غدًا ولا يعرف البداية');
return { reply: 'فهمتك حبيبي ♥️ شغل بكره ومش عارف تبدأ منين. الليلة: اكتب أهم 3 مهام، جهز أدواتك ولبسك، ونام بدري. وبكره ابدأ بأصغر مهمة 10 دقائق بس. قولي طبيعة الشغل وأرتبها لك.' };
}
if (/^(اعيد صياغه|اعادة صياغة|اعيد صياغة|صياغه تانيه|بصياغه تانيه)\s*[:：]?\s*(.+)$/.test(String(raw)) || /^اعيد صياغه/.test(t)) {
var rp2 = String(raw).match(/[:：]\s*(.+)$/);
if (rp2) { remember(session, a, 'إعادة صياغة نص'); return { reply: 'بنفس المعنى وبصياغتي حبيبي ♥️:\n«' + rephrase(rp2[1]) + '»' }; }
}
if (a.intent && (words(t) <= 14 || ((a.intent === 'undecided' || a.intent === 'rest') && words(t) <= 22))) {
remember(session, a, 'حالته: ' + (a.emotion || a.intent));
if (session && ['exhausted', 'rest', 'sad', 'anxious', 'bad_mood'].indexOf(a.intent) !== -1) session.awaiting = 'moodReason';
switch (a.intent) {
case 'exhausted':
return { reply: 'سلامتك حبيبي ♥️ فهمت إن طاقتك خلصت، وده مش وقت ضغط زيادة. خد راحة قصيرة ومية، وبعدها خطوة واحدة صغيرة بس. تحب أخفف عليك بخطة خفيفة ولا نسكت شوية وترتاح؟' };
case 'rest':
return { reply: 'حقك ترتاح حبيبي ♥️ خد بريك حقيقي: اقفل الشاشة، اشرب مية، واتمدد أو امشِ خمس دقائق من غير ما تفكر في اللي وراك. لو تقدر تنام 20-30 دقيقة بس، هتصحى أخف. وبعد الراحة نبدأ بخطوة واحدة صغيرة، مش كل الحمل مرة واحدة. تحب أظبط لك راحة قصيرة ولا نوم بدري الليلة؟' };
case 'bad_mood':
return { reply: 'أنا حاسس بيك حبيبي ♥️ مزاجك وحش والدنيا ضاغطة. احكيلي إيه أكتر حاجة مضايقاك، وهنفككها واحدة واحدة من غير استعجال.' };
case 'overwhelmed':
return { reply: 'ولا يهمك حبيبي ♥️ التوهان بيحصل لما كل حاجة تيجي مرة واحدة. قولي الهدف في جملة، وأنا أقسمه لخطوات صغيرة ونبدأ بأول واحدة دلوقتي.' };
case 'need_support':
return { reply: 'أنا جنبك حبيبي ♥️ مش هسيبك. قولي إيه اللي محتاجه دلوقتي بالظبط، وهنعمله مع بعض خطوة خطوة.' };
case 'lonely':
return { reply: 'أنا جنبك حبيبي ♥️ الوحدة تقيلة بس وجودك هنا بداية كويسة. احكيلي يومك كان عامل إزاي، وأنا سامعك للآخر.' };
case 'anxious':
return { reply: 'خد نفس هادي حبيبي ♥️ القلق بيكبر في الدماغ الساكتة. اكتبلي أكتر فكرة مقلقاك، وهنحولها لخطوة صغيرة تقدر تعملها دلوقتي.' };
case 'happy':
return { reply: 'يا سلام حبيبي ♥️ فرحتك وصلتني! احكيلي إيه الحلو اللي حصل عشان نحتفل بيه، ولو تحب أعملك صورة أو فيديو على مودك.' };
case 'mental_block':
return { reply: 'سلامتك حبيبي ♥️ دماغك واقفة من كتر الحمل، مش من قلة ذكاء. اقفل كل حاجة دقيقتين، اشرب مية، واكتب اللي في دماغك في سطر واحد. بعدها نختار خطوة واحدة بس. تحب نفرغ الأفكار مع بعض؟' };
case 'sad':
return { reply: 'أنا جنبك حبيبي ♥️ الزعل اللي يوصل للعياط تقيل، ومش لازم تحمله لوحدك. احكيلي إيه اللي وجعك، وأنا سامعك من غير حكم ولا استعجال.' };
case 'self_doubt':
return { reply: 'اسمعني حبيبي ♥️ إحساسك إنك مش كفاية مش دليل إنك فعلًا مش كفاية، ده صوت تعب ومقارنة. قارن نفسك بنفسك امبارح، وخلينا نعمل إنجاز صغير النهارده يثبت لك العكس.' };
case 'hopeless':
return { reply: 'أنا حاسس بتقل الكلام ده حبيبي ♥️ لما المحاولة تتعب، الحل مش دايمًا نوقف، أحيانًا نغير الطريقة ونصغر الخطوة. قولي بتحاول في إيه، وهنلاقي طريق أخف مع بعض.' };
case 'procrastinate':
return { reply: 'فهمتك حبيبي ♥️ التأجيل غالبًا خوف أو تعب متنكر، مش كسل. اختار مهمة واحدة واعملها 10 دقائق بس بمؤقت، وبعدها قرر تكمل ولا ترتاح. قولي المهمة وأنا أقسمها.' };
case 'focus':
return { reply: 'فهمتك حبيبي ♥️ التركيز والذاكرة بيضعفوا مع قلة النوم والتشتت. جرّب 25 دقيقة شغل والموبايل بعيد، وبعدها استرجع اللي فهمته من غير ما تبص. تحب خطة تركيز للمذاكرة ولا للشغل؟' };
case 'habit':
return { reply: 'تقدر حبيبي ♥️ العادة بتتغير لما نبدلها مش لما نحاربها بس: حدد وقتها ومحفزها، وحط بديل سهل مكانها، وتابع يوم بيوم من غير جلد ذات. قولي العادة إيه وأظبط لك خطة.' };
case 'undecided': {
var ch = a.choice || {};
var opts = ch.a && ch.b ? ' بين «' + ch.a + '» و«' + ch.b + '»' : '';
var criteria = ch.job
? 'هنقارن الشغلين بأربع حاجات: المرتب، والمسافة والمواصلات، والاستقرار، وفرصة التعلم والترقي'
: 'هنقارن كل بديل بالمكسب والتكلفة والوقت والمخاطرة، ونشوف أنهي أقرب لهدفك وظروفك';
return { reply: 'تعالى نقرر مع بعض ونختار صح حبيبي ♥️ فهمت إنك محتار' + opts + '. ' + criteria + '، وبعدها القرار يبقى أوضح. قولي أهم تفاصيل كل بديل في سطر، وأنا أرتب المقارنة وأقولك ترشيحي وسببه، والقرار الأخير ليك.' };
}
case 'guilt':
return { reply: 'فهمتك حبيبي ♥️ الندم وجع، بس هو كمان دليل إن ضميرك صاحي. اللي فات ما بيتغيرش، لكن تقدر تعتذر لو حد اتأذى، وتصلح اللي يتصلح، وتتعلم الدرس من غير ما تجلد نفسك. تحب نرتب خطوة الإصلاح؟' };
case 'jealousy':
return { reply: 'فهمتك حبيبي ♥️ الغيرة إحساس بشري، مش معناها إنك وحش. اسأل نفسك: إيه اللي عنده ونفسك فيه؟ وحولها لهدف ليك بدل مقارنة توجعك. قولي نفسك في إيه وأنا أظبط لك خطة.' };
case 'boredom':
return { reply: 'فهمتك حبيبي ♥️ الملل ساعات بيكون إشارة إن يومك محتاج حاجة جديدة صغيرة. تحب أكسره بصورة ولا فيديو ولا لعبة ولا فكرة تتعلمها في 10 دقائق؟' };
case 'shy':
return { reply: 'فهمتك حبيبي ♥️ الكسوف مش عيب، والثقة بتتبني بجرعات صغيرة: ابدأ بكلمة مع شخص مريح، وحضر جملتك قبلها، وركز على اللي قدامك مش على صورتك. تحب نتدرب هنا على كلام هتقوله؟' };
case 'pride':
return { reply: 'يا سلام حبيبي ♥️ حقك تفخر بنفسك، الإنجاز ده ما جاش صدفة. احكيلي عملت إيه، وخلينا نسجله عشان يبقى دليل ليك في الأيام الصعبة.' };
case 'restart':
return { reply: 'فهمتك حبيبي ♥️ البداية الجديدة مش محتاجة قلب حياتك كلها في يوم، محتاجة عادة صغيرة ثابتة وبيئة تساعدك. اختار حاجة واحدة: نوم، حركة، مذاكرة، أو شغل، ونبدأها 10 دقائق النهارده. تختار إيه؟' };
case 'boundaries':
return { reply: 'فهمتك حبيبي ♥️ قول «لا» مش أنانية، ده حماية لوقتك وطاقتك. ابدأ بـ: «مش هقدر النهارده» من غير تبرير طويل، وكررها بهدوء. تحب أصيغ لك رد على موقف معين؟' };
case 'patience':
return { reply: 'فهمتك حبيبي ♥️ الصبر والتحكم في العصبية مهارة بتتدرب: وقف 10 ثواني، خد نفس بطيء، وسمي إحساسك قبل ما ترد. ولو الغضب بيزيد بسرعة، امشِ دقيقتين وارجع. تحب خطة تدريب أسبوع؟' };
case 'choose_job':
return { reply: 'تعالى نختار صح حبيبي ♥️ الشغل المناسب تقاطع ثلاث حاجات: مهارة تقدر تتعلمها، وطلب عليها في السوق، وحاجة تتحمل تعملها كل يوم. قولي مهاراتك واهتماماتك، وأنا أرشح لك 3 مجالات ونقارنها.' };
case 'forgetting':
return { reply: 'بص حبيبي ♥️ بننسى لأن المخ مش بيحتفظ بكل حاجة، بيحتفظ باللي اتكرر وارتبط بمعنى واتنام عليه كويس. عشان كده الاسترجاع والتكرار المتباعد والنوم هم أقوى طريقة تثبت المعلومة.' };
case 'thirsty':
return { reply: 'سلامتك حبيبي ♥️ اشرب مية على دفعات صغيرة دلوقتي، وخلي إزازة جنبك. لو العطش شديد ومستمر أو معاه دوخة، الأفضل تكشف طبيًا.' };
case 'hot':
return { reply: 'يا ساتر حبيبي ♥️ الحر متعب فعلًا. اشرب مية كتير، خليك في الظل أو مكان مهوي، وخفف هدومك. لو عايز طقس مدينتك دلوقتي قولي اسمها.' };
case 'cold':
return { reply: 'سلامتك حبيبي ♥️ اتدفى كويس واشرب حاجة سخنة، وحرك جسمك شوية عشان الدورة الدموية تشتغل. لو عايز طقس مدينتك دلوقتي قولي اسمها.' };
case 'gain_weight':
return { reply: 'تمام حبيبي ♥️ نزود الوزن بصحة مش بأكل عشوائي: 3 وجبات + سناكين، بروتين في كل وجبة، سعرات زيادة بسيطة من أكل مفيد زي المكسرات وزيت الزيتون والألبان، وتمارين مقاومة 3 مرات أسبوعيًا. قولي وزنك وطولك وأعملك خطة أرقام.' };
case 'money':
return { reply: 'بصراحة حبيبي ♥️ مفيش طريق سحري للغنى، الطريق الحقيقي: مهارة مطلوبة تتعلمها، دخل من شغل أو خدمة، ادخار ثابت، واستثمار هادي على المدى الطويل، وابعد عن أي حد يعدك بربح سريع مضمون. قولي مهاراتك الحالية ونبدأ بأقرب خطوة دخل.' };
case 'job_hunt':
return { reply: 'أنا معاك حبيبي ♥️ خلينا ندور صح: قولي مجالك أو الشغل اللي نفسك فيه ومدينتك، وأعملك خطة بحث أسبوعية وسيرة ذاتية وكلمات بحث، ونبدأ بأول تقديم النهارده.' };
case 'simplify':
if (topic) return null; 
if (session) { session.simple = true; session.style = 'short'; }
return { reply: 'حاضر حبيبي ♥️ هبسّط كلامي وأكلمك مصري بسيط من هنا ورايح. قولي الموضوع وأنا أشرحه بكلمات سهلة ومثال.' };
}
}
return null;
}
function isUnderstandRequest(raw, session) { return !!detect(raw, session); }
return { detect: detect, analyze: analyze, rephrase: rephrase, isUnderstandRequest: isUnderstandRequest, MEANINGS: MEANINGS, CAUSES: CAUSES, norm: norm, correctIntentText: correctIntentText };
});
}