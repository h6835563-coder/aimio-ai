// إصلاح 3 أخطاء تفكير/خطف أدوات (2026-12-26 22:27):
// 1) تقسيم فاتورة ضمني بلا فعل تقسيم («فاتورة 600 واحنا اربعه/4/٤»
//    كانت تقع للمزود وترجع انشغالًا بدل 150).
// 2) تقسيم بنسبة («بنسبة 2:3:5» كانت تُقسم بالتساوي 33.33).
// 3) باقي القسمة («17 على 5 الباقي كام» كان يُخطف كتاريخ،
//    و«باقي قسمة 17 على 5» كان يُقسم 3.4 في حاسبة الفلوس).
// اختبار محلي اصطناعي على الراوتر الكامل بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];

// وحدة: تقسيم ضمني بالأرقام والحروف
for (const s of ['فاتورة 600 واحنا اربعه', 'فاتورة 600 واحنا أربعة',
  'فاتورة 600 واحنا 4', 'فاتورة 600 واحنا ٤', 'احنا 4 والفاتورة 600']) {
  ok('ضمني 150: ' + s, (__test.moneyReplyText(q(s)) || '').includes('كل واحد يدفع 150'));
}
ok('فاتورة أكل بالجنيه', (__test.moneyReplyText(q('احنا اربعة وفاتورة الأكل 600 جنيه')) || '').includes('يدفع 150 جنيه'));
ok('حساب عشا عدد بالحروف', (__test.moneyReplyText(q('حساب العشا 900 واحنا تلاته')) || '').includes('يدفع 300'));
ok('ضمني مع بقشيش', (__test.moneyReplyText(q('فاتورة 600 واحنا 4 وبقشيش 10%')) || '').includes('يدفع 165'));
ok('فاتورة بلا عدد لا خطف', __test.moneyReplyText(q('فاتورة 600')) === null);
ok('شرح فاتورة لا خطف', __test.moneyReplyText(q('اشرح لي يعني ايه فاتورة 600 واحنا 4')) === null);
ok('فاتورة مرافق لا تقسيم ضمني', __test.moneyReplyText(q('فاتورة الكهربا 600 واحنا 4')) === null);
ok('رقم زائد بلا دور لا خطف ضمني', __test.moneyReplyText(q('فاتورة 600 واحنا 4 رايحين بكره الساعة 8')) === null);

// وحدة: تقسيم بنسبة
ok('نسبة 2:3:5 من 100', (__test.moneyReplyText(q('قسم 100 جنيه على 3 أشخاص بنسبة 2:3:5، كل واحد ياخد كام؟')) || '').includes('20 جنيه، 30 جنيه، 50 جنيه'));
ok('نسبة 1:3 من 1000', (__test.moneyReplyText(q('قسم 1000 بنسبة 1:3، كل واحد كام؟')) || '').includes('250، 750'));
ok('عدد ناس لا يساوي الأجزاء null', __test.moneyReplyText(q('قسم 100 جنيه على 4 أشخاص بنسبة 2:3:5، كل واحد ياخد كام؟')) === null);

// وحدة: باقي القسمة
ok('17 على 5 الباقي 2', (__test.remainderReplyText(q('17 على 5 الباقي كام؟')) || '').includes('فيها 3 والباقي 2'));
ok('باقي قسمة 17 على 5', (__test.remainderReplyText(q('باقي قسمة 17 على 5 كام؟')) || '').includes('والباقي 2'));
ok('29 على 4 الباقي 1', (__test.remainderReplyText(q('29 على 4 الباقي كام؟')) || '').includes('فيها 7 والباقي 1'));
ok('قسمة تامة باقي صفر', (__test.remainderReplyText(q('20 على 5 الباقي كام؟')) || '').includes('والباقي 0'));
ok('فاضل أيام لا باقي قسمة', __test.remainderReplyText(q('فاضل كام يوم على 1/1/2027؟')) === null);
ok('فلوس لا تخطف باقي القسمة', __test.moneyReplyText(q('باقي قسمة 17 على 5 كام؟')) === null);

// راوتر كامل: مزود محاكى وقاعدة تنفجر لو لمستها الأدوات الفورية
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام.' }] } }] });
};
const env = { GEMINI_API_KEY: 'test-key', DB: { prepare() { throw new Error('D1 touched'); } } };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};

let r = await post('فاتورة 600 واحنا اربعه');
ok('راوتر: فاتورة اربعه 150 فوري', r.status === 200 && r.data.reply.includes('كل واحد يدفع 150') && providerCalls === 0, JSON.stringify(r));
r = await post('فاتورة 600 واحنا 4');
ok('راوتر: فاتورة 4 هي 150 فوري', r.status === 200 && r.data.reply.includes('كل واحد يدفع 150') && providerCalls === 0, JSON.stringify(r));
r = await post('قسم 100 جنيه على 3 أشخاص بنسبة 2:3:5، كل واحد ياخد كام؟');
ok('راوتر: نسبة لا تساوي', r.status === 200 && r.data.reply.includes('20 جنيه، 30 جنيه، 50 جنيه') && providerCalls === 0, JSON.stringify(r));
r = await post('17 على 5 الباقي كام؟');
ok('راوتر: باقي لا تاريخ', r.status === 200 && r.data.reply.includes('والباقي 2') && !r.data.reply.includes('تاريخ المناسبة') && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('فاتورة الكهربا غالية ليه؟');
ok('راوتر: عام عن الفاتورة يروح للمسار العام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));
r = await post('إيه عاصمة فرنسا؟');
ok('راوتر: عام يروح للمسار العام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 2, JSON.stringify(r));
ok('ردود نظيفة بلا نجوم', ![r.data.reply].some((x) => x.includes('**')));

console.log('\nCHAT-REASON-2227 ' + pass + '/' + pass + ' passed');
