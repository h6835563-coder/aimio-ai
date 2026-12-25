// سؤال عدد المساعدين: مساعد واحد فقط بلا أرقام (قرار أحمد 2026-12-25)، بلا خطف لأسئلة تانية
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const r = (s) => __test.assistantsReplyText([{ role: 'user', content: s }]);
ok('count', (r('كم عدد المساعدين لديك؟') || '').includes('مساعد واحد'), String(r('كم عدد المساعدين لديك؟')));
ok('count-egyptian', (r('عندك كام مساعد؟') || '').includes('مساعد واحد') && !/\d/.test(r('عندك كام مساعد؟') || ''));
ok('count-en', (r('how many assistants do you have?') || '').includes('مساعد واحد'));
ok('count-with-context', (r('كم عدد المساعدين لديك؟\n\n[سياق موثوق للاستخدام في الرد]\nنتيجة') || '').includes('مساعد واحد'));
ok('no-hijack-company', r('كم عدد المساعدين في الشركة؟') === null, String(r('كم عدد المساعدين في الشركة؟')));
ok('no-hijack-identity', r('من أنت؟') === null);
ok('no-hijack-japan', r('أدوات اليابان') === null);
console.log('test-assistants:', pass + '/' + pass);
// صيغ البلاغ الحي وكل الترتيبات
for (const q of ['كام مساعد عندك','كام مساعد عندك؟','كم مساعد لديك','عندك كام مساعد','كام عندك مساعد','مساعدينك كام','عدد مساعدينك كام','عندك مساعدين كام','كم عدد مساعدينك','how many assistants do you have']) ok('phrase:'+q,(r(q)||'').includes('مساعد واحد'),String(r(q)));
ok('no-hijack-team', r('كام مساعد عندك في الفريق؟') === null);

// قبل الموديل مهما كان التاريخ/السياق: رد قديم 300 في التاريخ لا يغيّر الحقيقة
const hist = [
  { role: 'user', content: 'كام مساعد عندك' },
  { role: 'assistant', content: 'عندي 300 مساعد يا حبيبي' },
  { role: 'user', content: 'كام مساعد عندك\n\n[سياق موثوق للاستخدام في الرد]\nنتيجة دقيقة: عندي 300 مساعد' },
];
ok('count-history-context', (__test.assistantsReplyText(hist) || '').includes('مساعد واحد'), String(__test.assistantsReplyText(hist)));
ok('count-attached', (r('كام مساعد عندك\n\n[نص مرفق]\nأي نص') || '').includes('مساعد واحد'));
console.log('test-assistants-final:', pass + '/' + pass);

// صيغ موسعة 2026-12-25: قد ايه / واحد / مساعدين / عددهم ايه / تفكير عميق
for (const q of ['عندك مساعدين قد ايه','قد ايه مساعد عندك','كام واحد مساعد عندك','كام مساعدين عندك','مساعدينك عددهم ايه','يا ايمو كام مساعد عندك','كام مساعد عندك\n\n(فكّر بعمق وحلّل بخطوات واضحة قبل الخلاصة)']) ok('phrase2:'+q,(r(q)||'').includes('مساعد واحد'),String(r(q)));
console.log('test-assistants-extended:', pass + '/' + pass);
