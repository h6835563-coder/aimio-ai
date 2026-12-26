// فحوص اصطناعية (synthetic checks) لإصلاح الأرقام المركبة بالحروف
// في calcReplyText وmoneyReplyText — مرحلة 0912، نسخة معزولة فقط.
// دي فحوص مكتوبة يدويًا على أمثلة مختارة، مش أسئلة مستخدمين
// حقيقيين ولا تدريب ولا دليل على مراحل بعدد الفحوص.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const money = (s) => __test.moneyReplyText([{ role: 'user', content: s }]);
const calc = (s) => __test.calcReplyText([{ role: 'user', content: s }]);
const kitchen = (s) => __test.kitchenReplyText([{ role: 'user', content: s }]);
const calcEq = (input, expected) => {
  const out = calc(input);
  ok('calc: ' + input + ' = ' + expected, out !== null && out.includes('= ' + expected) && !out.includes('**'), String(out));
};
const calcNull = (input) => ok('لا خطف calc: ' + input, calc(input) === null, String(calc(input)));
const moneyHas = (input, expected) => {
  const out = money(input);
  ok('money: ' + input + ' ← ' + expected, out !== null && out.includes(expected) && !out.includes('**'), String(out));
};
const moneyNull = (input) => ok('لا خطف money: ' + input, money(input) === null, String(money(input)));

// الفجوتان الموثقتان قبل الإصلاح (كانتا null)
calcEq('خمسمية وخمسين ناقص 20 في المية', '440');
moneyHas('خصم النص سعرها خمسمية وخمسين', 'السعر 550');
moneyHas('خصم النص سعرها خمسمية وخمسين', 'السعر النهائي 275');

// مركّبات حاسبة قريبة: مئات + عشرات/آحاد، ألف + مئات، مراهقون
calcEq('خمسميه وخمسين ناقص عشرين في الميه', '440');
calcEq('خمسمية وخمسة وخمسين ناقص 55', '500');
calcEq('خمسمية وخمسين وخمسة ناقص 55', '500');
calcEq('مية وخمسين زائد عشرة', '160');
calcEq('تلتمية وحداشر زائد 9', '320');
calcEq('ألف وخمسمية ناقص 20 في المية', '1,200');
calcEq('ألف وخمسمية وخمسين ناقص 50', '1,500');
calcEq('ألف وخمسين ناقص 50', '1,000');
calcEq('ألفين وخمسمية ناقص 500', '2,000');
calcEq('خمسة وخمسين ناقص خمسة', '50');
calcEq('خمسين وخمسة ناقص خمسة', '50');
calcEq('نص الخمسمية وخمسين كام', '275');
calcEq('خمسمية ناقص 20 في المية', '400'); // الموجود ما اتكسرش
calcEq('500 ناقص 20 في المية', '400');

// الواو عند فعل حاكم عملية بين طرفين، لا جزء من رقم مركّب
calcEq('اضرب خمسمية وخمسين', '25,000');
calcEq('اجمع خمسمية وخمسين', '550');
calcEq('الفرق بين خمسمية وخمسين', '450');
calcEq('اطرح خمسين من خمسمية', '450');

// لا خطف حاسبة: رقم لوحده، كتابة، وصفة، وسائط، خصم للفلوس
calcNull('خمسمية وخمسين');
calcNull('5 و 3');
calcNull('اكتب قصة عن خمسمية وخمسين ناقص 20');
calcNull('اعمل صورة فيها خمسمية وخمسين نجمة ناقص 20');
calcNull('وصفة فيها خمسمية وخمسين جرام دقيق ناقص 20');
calcNull('خصم النص سعرها خمسمية وخمسين');
calcNull('مين اللي عملك');

// مركّبات فلوس: كسر، نسبة، ضريبة، بقشيش، تقسيم، عكسي، مخلوط
moneyHas('خصم ربع التمن سعرها خمسمية وخمسين', 'السعر النهائي 412.5');
moneyHas('نص التمن سعرها خمسمية وخمسين', 'السعر النهائي 275');
moneyHas('خصم النص سعرها ألف وخمسمية وخمسين', 'السعر النهائي 775');
moneyHas('خصم النص على ألف وخمسين', 'السعر النهائي 525');
moneyHas('خصم النص سعرها مية وخمسين', 'السعر النهائي 75');
moneyHas('خصم النص سعرها خمسة وخمسين', 'السعر النهائي 27.5');
moneyHas('خصم 20% سعرها خمسمية وخمسين', 'السعر النهائي 440');
moneyHas('ضريبة 14% على ألف وخمسمية', 'الإجمالي بعد الضريبة 1,710');
moneyHas('بقشيش 10% فاتورة خمسمية وخمسين', 'الإجمالي 605');
moneyHas('فاتورة خمسمية وخمسين بقشيش 10% وقسمها على 5 أشخاص', 'كل واحد من 5 يدفع 121');
moneyHas('بعد خصم النص بقى خمسمية وخمسين الأصل كام', 'السعر الأصلي قبل الخصم 1,100');
moneyHas('خصم النص سعرها 500 وخمسين', 'السعر النهائي 275');
moneyHas('خصم النص سعرها خمسمية و50', 'السعر النهائي 275');
moneyHas('خصم النص على 500', 'السعر النهائي 250'); // الموجود ما اتكسرش
moneyHas('خصم 20% على 500', 'السعر النهائي 400');

// لا خطف فلوس ولا حساب جزئي
moneyNull('اكتب إعلان خصم النص سعرها خمسمية وخمسين');
moneyNull('اعمل صورة خصم النص سعرها خمسمية وخمسين');
moneyNull('وصفة خصم النص سعرها خمسمية وخمسين');
moneyNull('خصم النص سعرها خمسمية وخمسمية'); // مركّب غير معقول
moneyNull('خصم النص والربع سعرها خمسمية وخمسين'); // كسران ملتبسان
moneyNull('خمسمية وخمسين ناقص 20 في المية'); // دي للحاسبة العامة
moneyNull('مين اللي عملك');

// المطبخ القريب ما اتكسرش، والوصفة لا تُخطف للحاسبة/الفلوس
ok('kitchen: 2 كوب دقيق كام جرام', (kitchen('2 كوب دقيق كام جرام') || '').includes('240 جرام'), String(kitchen('2 كوب دقيق كام جرام')));
calcNull('2 كوب دقيق كام جرام');

// تكامل: الهوية حرفيًا، ومساعد واحد بلا أرقام في الرد
const env = { POLLINATIONS_ENABLED: 'false', ASSETS: { fetch: async () => new Response('AMXO') } };
let ipN = 0;
async function ask(content) {
  const res = await worker.fetch(new Request('https://ai.example.workers.dev/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '10.0.1.' + (++ipN) },
    body: JSON.stringify({ messages: [{ role: 'user', content }] }),
  }), env);
  return res.json();
}
const id = await ask('مين عملك');
ok('الهوية حرفيًا', id.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(id));
const cc = await ask('خمسمية وخمسين ناقص 20 في المية');
ok('تكامل calc مركّب بلا مزود', cc.demo === false && cc.reply.includes('= 440'), JSON.stringify(cc));
const mm = await ask('خصم النص سعرها خمسمية وخمسين');
ok('تكامل money مركّب بلا مزود', mm.demo === false && mm.reply.includes('السعر النهائي 275'), JSON.stringify(mm));

console.log(`\n${pass} فحصًا اصطناعيًا ناجحًا (synthetic checks)`);
