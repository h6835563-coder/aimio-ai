import { __test } from '../src/worker.js';
import { readFileSync } from 'node:fs';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; };
const r = (s) => __test.fallbackReplyText([{ role: 'user', content: s }]);

const cases = [
  ['اشرح لي النسبية ببساطة', 'وصلتني رسالتك'],
  ['اعمل صورة قطة', 'وصف أقصر'],
  ['سعر الدولار بكام النهاردة', 'مش هخترعها'],
  ['احسب خصم على مبلغ', 'ابعت الأرقام'],
  ['ترجم كلمة دي', 'ابعت النص'],
  ['اكتب قصة قصيرة', 'الموضوع والنبرة'],
  ['', 'وصلتني رسالتك.'],
];
for (const [input, expect] of cases) {
  const out = r(input);
  ok(input + ' ← ' + expect, out.includes(expect), out);
  ok('بلا نت/مزود/انتظار: ' + input, !/النت مش متاح|مزود|استنى \d|ثانية/.test(out), out);
  ok('بلا نجوم: ' + input, !out.includes('**'), out);
}
// الهوية وعدد المساعدين لم يتغيرا
ok('هوية', __test.isCreatorQuestion([{ role: 'user', content: 'مين اللي عملك' }]));
const count = __test.assistantsReplyText([{ role: 'user', content: 'كام مساعد عندك' }]);
ok('مساعد واحد بلا أرقام', count.includes('مساعد واحد') && !/\d/.test(count), count);
// الواجهة: لا 50000 ولا رسالة نت، ورد المساعد الواحد موجود، وإعادة محاولة واحدة
for (const f of ['index.html', 'core.html']) {
  const h = readFileSync(new URL('../../public/' + f, import.meta.url), 'utf8');
  ok(f + ' بلا 50000', !h.includes('50000 مساعد'));
  ok(f + ' بلا نت مش متاح دلوقتي', !h.includes('النت مش متاح دلوقتي'));
  ok(f + ' مساعد واحد', h.includes('أنا AIMO، مساعد واحد ذكي'));
  ok(f + ' إعادة محاولة', h.includes('res.status===502'));
  ok(f + ' هوية حرفية', h.includes('أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى.'));
}
console.log('reliability ' + pass + '/' + pass + ' passed');
