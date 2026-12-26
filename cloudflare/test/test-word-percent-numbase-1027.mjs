// فحوص اصطناعية (synthetic checks) لإصلاح نسبة صحيحة بالحروف
// وخطف أنظمة الأعداد — مرحلة 1027، نسخة معزولة فقط.
// دي فحوص مكتوبة يدويًا على أمثلة مختارة، مش أسئلة مستخدمين
// حقيقيين ولا تدريب ولا دليل على مراحل بعدد الفحوص.
//
// الخطأ قبل الإصلاح (تشغيل فعلي):
// - money: «خصم عشرين في المية على 500» = null (الصح النهائي 400)،
//   و«خمسة/عشرة/اربعتاشر في المية» كذلك، لأن تحويل 0957 كان
//   للكسر بالحروف فقط (اتنين ونص) لا للنسبة الصحيحة.
// - تكامل: نفس الجملة كانت تُخطف لأنظمة الأعداد وترد «العدد 500
//   في النظام العشري يعادل الثنائي 111110100»، لأن «عشرين» فيها
//   «عشري» و«ثمانين» فيها «ثماني» بلا حدود كلمة، وnumBase قبل
//   money في التوجيه. حتى «خمسة وعشرين ونص في المية» (0957)
//   كانت تُخطف تكامليًا رغم صحة money وحدها.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const money = (s) => __test.moneyReplyText([{ role: 'user', content: s }]);
const numBase = (s) => __test.numBaseReplyText([{ role: 'user', content: s }]);
const moneyHas = (input, expected) => {
  const out = money(input);
  ok('money: ' + input + ' ← ' + expected, out !== null && out.includes(expected) && !out.includes('**'), String(out));
};
const moneyNull = (input) => ok('لا خطف money: ' + input, money(input) === null, String(money(input)));
const numBaseNull = (input) => ok('لا خطف numBase: ' + input, numBase(input) === null, String(numBase(input)));

// الفجوات الموثقة قبل الإصلاح
moneyHas('خصم عشرين في المية على 500', 'خصم 20٪');
moneyHas('خصم عشرين في المية على 500', 'السعر النهائي 400');
moneyHas('خصم خمسة في المية على 200', 'السعر النهائي 190');
moneyHas('خصم عشرة في المية على 200', 'السعر النهائي 180');
moneyHas('خصم خمسين في المية على 200', 'السعر النهائي 100');
moneyHas('خصم ثمانين في المية على 500', 'السعر النهائي 100');
moneyHas('خصم واحد في المية على 200', 'السعر النهائي 198');
moneyHas('خصم مية في المية على 200', 'السعر النهائي 0');
moneyHas('خصم عشرين بالمئة على 500', 'السعر النهائي 400');
moneyHas('خصم عشرين % على 500', 'السعر النهائي 400');
// مركّب بالحروف بأي ترتيب
moneyHas('خصم خمسة وعشرين في المية على 200', 'السعر النهائي 150');
moneyHas('خصم عشرين وخمسة في المية على 200', 'السعر النهائي 150');
moneyHas('خصم تسعة وتسعين في المية على 100', 'السعر النهائي 1');
// نفس التحويل يخدم الضريبة والبقشيش وخصمين ورا بعض وسعر بالحروف
moneyHas('ضريبة اربعتاشر في المية على 100', 'الإجمالي بعد الضريبة 114');
moneyHas('بقشيش عشرة في المية فاتورة 250', 'الإجمالي 275');
moneyHas('خصم عشرين في المية وبعدين عشرة في المية على 200', 'السعر النهائي 144');
moneyHas('سعرها خمسمية وخصم عشرين في المية', 'السعر النهائي 400');

// الموجود ما اتكسرش: كسر 0957، كسر خصم حقيقي، نسبة رقمية
moneyHas('خصم اتنين ونص في المية على 200', 'السعر النهائي 195');
moneyHas('خصم خمسة وعشرين ونص في المية على 200', 'السعر النهائي 149');
moneyHas('خصم النص على 200', 'السعر النهائي 100');
moneyHas('خصم 20% على 500', 'السعر النهائي 400');

// أنظمة الأعداد الحقيقية لسه شغالة، وعشرين/ثمانين ما تخطفهاش
ok('numBase حقيقي: حوّل 255 للثنائي', (numBase('حوّل 255 للثنائي') || '').includes('الثنائي: 11111111'), String(numBase('حوّل 255 للثنائي')));
ok('numBase حقيقي: حوّل 777 من الثماني للعشري', (numBase('حوّل 777 من الثماني للعشري') || '').includes('العشري: 511'), String(numBase('حوّل 777 من الثماني للعشري')));
ok('numBase حقيقي: حوّل FF من الست عشري للعشري', (numBase('حوّل FF من الست عشري للعشري') || '').includes('العشري: 255'), String(numBase('حوّل FF من الست عشري للعشري')));
numBaseNull('خصم عشرين في المية على 500');
numBaseNull('خصم ثمانين في المية على 500');
numBaseNull('خصم خمسة وعشرين ونص في المية على 200');

// لا خطف: كتابة/وصفة/صورة/فيديو/هوية، ونسبة بلا قصد فلوس،
// ورقم بالحروف بلا علامة نسبة لا يتحول لنسبة
moneyNull('اكتب إعلان خصم عشرين في المية على 500');
moneyNull('اعمل صورة خصم عشرين في المية على 500');
moneyNull('اعمل فيديو خصم عشرين في المية على 500');
moneyNull('وصفة خصم عشرين في المية على 500');
moneyNull('عشرين في المية من 500');
moneyNull('خصم عشرين جنيه على 500');
moneyNull('مين اللي عملك');

// تكامل: الهوية حرفيًا، والإصلاح بلا مزود ولا خطف أنظمة أعداد
const env = { POLLINATIONS_ENABLED: 'false', ASSETS: { fetch: async () => new Response('AMXO') } };
let ipN = 0;
async function ask(content) {
  const res = await worker.fetch(new Request('https://ai.example.workers.dev/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '10.0.3.' + (++ipN) },
    body: JSON.stringify({ messages: [{ role: 'user', content }] }),
  }), env);
  return res.json();
}
const id = await ask('مين عملك');
ok('الهوية حرفيًا', id.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(id));
const mm = await ask('خصم عشرين في المية على 500');
ok('تكامل خصم عشرين بالحروف بلا مزود ولا أنظمة أعداد',
  mm.demo === false && mm.reply.includes('السعر النهائي 400') && !mm.reply.includes('الثنائي'), JSON.stringify(mm));
const mf = await ask('خصم خمسة وعشرين ونص في المية على 200');
ok('تكامل كسر 0957 مع عشرين بلا خطف',
  mf.demo === false && mf.reply.includes('السعر النهائي 149') && !mf.reply.includes('الثنائي'), JSON.stringify(mf));

console.log(`\n${pass} فحصًا اصطناعيًا ناجحًا (synthetic checks)`);
