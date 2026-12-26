// سؤال العدد بصيغة المخاطَب: «انت كام مساعد؟» كانت بتفلت للمزود (فحص 2026-12-26)
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const r = (s) => __test.assistantsReplyText([{ role: 'user', content: s }]);
for (const q of [
  'انت كام مساعد', 'إنت كام مساعد؟', 'انتي كام مساعدة', 'كام مساعد انت',
  'انتو كام مساعد', 'انتوا كام واحد', 'هو انت كام مساعد',
  'انت عبارة عن كام مساعد', 'عددك كام', 'انت واحد ولا كذا واحد',
  'في كام نسخة منك', 'كام نسخة منك', 'are you one assistant or many',
  'how many of you are there',
]) {
  const reply = r(q) || '';
  ok('one:' + q, reply.includes('مساعد واحد') && !/\d/.test(reply), String(r(q)));
}
// بلا خطف: أسئلة عن ناس/حاجات تانية تعدي عادي
for (const q of [
  'انت كام مساعد في الشغل؟', 'كام نسخة من الكتاب عندك؟',
  'عددك كام في الفريق؟', 'انت كام سنة؟', 'كام مساعد محتاج المشروع؟',
]) ok('no-hijack:' + q, r(q) === null, String(r(q)));
console.log('test-count-subject:', pass + '/' + pass);
