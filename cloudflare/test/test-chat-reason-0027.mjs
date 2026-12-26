// إصلاح احتمالات بالعامية + خلط/تخفيف تركيز (2026-12-27 00:27):
// قبل على الحي: «احتمالها تبقى حمرا» جاوب زرقا 40%، و«أخففه لتركيز
// 5% أزود مية قد ايه؟» طلب معلومة معطاة، والخلط راح للمزود.
// اختبار محلي اصطناعي بمزود محاكى، لا يثبت نشرًا حيًا.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];
const has = (fn, s, sub) => ok(s + ' ← ' + sub, (fn(q(s)) || '').includes(sub), String(fn(q(s))));
const isNull = (fn, s) => ok('لا خطف: ' + s, fn(q(s)) === null, String(fn(q(s))));

// احتمالات: اللون المطلوب بالعامية لا آخر لون في المعطيات
has(__test.probabilityReplyText, 'كيس فيه 3 كور حمرا و2 كور زرقا، لو سحبت كورة واحدة عشوائي احتمالها تبقى حمرا كام في المية؟', 'احتمال سحب كرة حمرا = 3/5');
has(__test.probabilityReplyText, 'كيس فيه 3 كور حمرا و2 كور زرقا، لو سحبت كورة واحدة عشوائي احتمالها تبقى حمرا كام في المية؟', '60%');
has(__test.probabilityReplyText, 'كيس فيه 4 كور خضرا و6 كور صفرا، احتمال سحب كورة خضرا كام في المية؟', 'احتمال سحب كرة خضرا = 4/10');
has(__test.probabilityReplyText, 'كيس فيه 4 كور خضرا و6 كور صفرا، احتمال سحب كورة صفرا كام في المية؟', '60%');
has(__test.probabilityReplyText, 'كيس فيه 3 كرات حمراء و5 كرات زرقاء، احتمال سحب كرة حمراء', '3/8');
has(__test.probabilityReplyText, 'كيس فيه 3 كرات حمراء و5 كرات زرقاء، احتمال سحب كرة زرقاء', '5/8');
has(__test.probabilityReplyText, 'كيس فيه 5 كور سودا و5 كور بيضا، احتمالها تبقى بيضا كام؟', '50%');
has(__test.probabilityReplyText, 'كيس فيه 3 كور حمرا و2 كور زرقا، احتمال سحب كورة كام؟', 'عايز احتمال سحب أي لون');
isNull(__test.probabilityReplyText, 'احتمال المطر بكرة كام');
isNull(__test.probabilityReplyText, 'اشرح الاحتمالات');

// تخفيف تركيز بإضافة مية + تصحيح فرضية مستحيلة
has(__test.mixtureReplyText, 'عندي محلول ملح تركيزه 10% حجمه 200 مل، وعايز أخففه لتركيز 5%، أزود مية قد ايه؟', 'زود 200 مللي مية');
has(__test.mixtureReplyText, 'عندي محلول ملح تركيزه 10% حجمه 200 مل، وعايز أخففه لتركيز 5%، أزود مية قد ايه؟', 'الإجمالي 400 مللي');
has(__test.mixtureReplyText, 'محلول 1 لتر تركيزه 20% عايز أخففه لتركيز 10% أضيف مية قد ايه؟', 'زود 1 لتر مية');
has(__test.mixtureReplyText, 'محلول 500 مل تركيزه 8% أخففه لتركيز 2% أزود مية كام؟', 'زود 1,500 مللي مية');
has(__test.mixtureReplyText, 'محلول تركيزه 5% حجمه 200 مل، أخففه لتركيز 10% أزود مية قد ايه؟', 'ما تنفعش بالتخفيف');
isNull(__test.mixtureReplyText, 'يعني ايه تركيز المحلول؟');
isNull(__test.mixtureReplyText, 'اشرحلي التخفيف');

// خلط محلولين: متوسط مرجح بالحجم
has(__test.mixtureReplyText, 'خلطت 2 لتر عصير تركيز السكر فيه 20% مع 3 لتر تركيزه 10%، تركيز الخليط النهائي كام في المية؟', 'تركيزه النهائي 14٪');
has(__test.mixtureReplyText, 'خلطت 1 لتر تركيزه 30% مع 1 لتر تركيزه 10%، تركيز الخليط كام؟', 'تركيزه النهائي 20٪');
has(__test.mixtureReplyText, 'اخلط 300 مل تركيزه 10% مع 100 مل تركيزه 50%، التركيز النهائي كام في المية؟', 'تركيزه النهائي 20٪');
isNull(__test.mixtureReplyText, 'سعر العصير المركز بكام؟');

// راوتر كامل بمزود محاكى: الفوري بلا مزود، والعام يروح للمزود
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام.' }] } }] });
};
const env = { GEMINI_API_KEY: 'test-key' };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};
const replies = [];
let r = await post('كيس فيه 3 كور حمرا و2 كور زرقا، لو سحبت كورة واحدة عشوائي احتمالها تبقى حمرا كام في المية؟');
replies.push(r.data.reply);
ok('راوتر: احتمال حمرا 60 فوري', r.status === 200 && r.data.reply.includes('60%') && providerCalls === 0, JSON.stringify(r));
r = await post('عندي محلول ملح تركيزه 10% حجمه 200 مل، وعايز أخففه لتركيز 5%، أزود مية قد ايه؟');
replies.push(r.data.reply);
ok('راوتر: تخفيف 200 مللي فوري', r.status === 200 && r.data.reply.includes('زود 200 مللي مية') && providerCalls === 0, JSON.stringify(r));
r = await post('خلطت 2 لتر عصير تركيز السكر فيه 20% مع 3 لتر تركيزه 10%، تركيز الخليط النهائي كام في المية؟');
replies.push(r.data.reply);
ok('راوتر: خلط 14 فوري', r.status === 200 && r.data.reply.includes('14٪') && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
replies.push(r.data.reply);
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('كام مساعد عندك؟');
replies.push(r.data.reply);
ok('راوتر: مساعد واحد بلا أرقام', r.status === 200 && r.data.reply.includes('مساعد واحد') && !/\d/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
// regressions مطلوبة: تقسيم فاتورة، خصم عكسي، نسب مئوية
r = await post('فاتورة 300 جنيه على 4 أشخاص، كل واحد يدفع كام؟');
replies.push(r.data.reply);
ok('راوتر: تقسيم فاتورة 75', r.status === 200 && r.data.reply.includes('75') && providerCalls === 0, JSON.stringify(r));
r = await post('اشتريت حاجة بـ 90 جنيه بعد خصم 10%، كانت بكام قبل الخصم؟');
replies.push(r.data.reply);
ok('راوتر: خصم عكسي 100', r.status === 200 && r.data.reply.includes('100') && providerCalls === 0, JSON.stringify(r));
r = await post('لو جبت 45 من 50، النسبة المئوية كام؟');
replies.push(r.data.reply);
ok('راوتر: نسبة 90 فورية', r.status === 200 && r.data.reply.includes('90%') && providerCalls === 0, JSON.stringify(r));
r = await post('يعني ايه تركيز المحلول؟');
ok('راوتر: شرح تركيز يروح للعام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));
ok('ردود نظيفة بلا **', replies.every((x) => !String(x).includes('**')), JSON.stringify(replies));
console.log(`chat-reason-0027 ${pass}/${pass}`);
