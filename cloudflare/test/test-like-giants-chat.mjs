import { __test } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};
const q = (s) => [{ role: 'user', content: s }];

for (const s of ['ازيك عامل ايه', 'مرحبا', 'اهلا وسهلا', 'صباح النور', 'مساء النور', 'ازيكك', 'اهلاا', 'سلام']) {
  const r = __test.greetingReplyText(q(s));
  ok('تحية مصرية: ' + s, !!r && !/مع السلامة/.test(r), String(r));
}
for (const s of ['شكرا جدا ليك', 'تسلم ايدك']) {
  ok('شكر: ' + s, /العفو/.test(__test.greetingReplyText(q(s)) || ''));
}
ok('وداع صريح', /مع السلامة/.test(__test.greetingReplyText(q('مع السلامة')) || ''));
ok('سلام في جملة مش تحية', __test.greetingReplyText(q('اشرح معنى السلام في الإسلام')) === null);

for (const s of ['التاريخ النهارده', 'بكره ايه', 'امبارح كان ايه', 'بكرة تاريخه ايه']) {
  ok('سؤال تاريخ: ' + s, __test.isDateTimeQuestion(q(s)) === true);
}
ok('تاريخ ميلاد بلا خطف', __test.isDateTimeQuestion(q('تاريخ ميلادي 1 يناير')) === false);
const cfg = { timeZone: 'Africa/Cairo' };
const now = new Date('2026-12-25T20:00:00Z');
ok('رد بكرة', /بكرة السبت، 26 ديسمبر 2026/.test(__test.dateTimeReply(cfg, 'Africa/Cairo', now, q('بكره ايه'))));
ok('رد امبارح', /امبارح كان الخميس، 24 ديسمبر 2026/.test(__test.dateTimeReply(cfg, 'Africa/Cairo', now, q('امبارح كان ايه'))));

ok('سؤال صلاة محددة', __test.isPrayerQuestion(q('صلاة المغرب امتى')) === true);
const maghrib = __test.prayerReplyText(q('صلاة المغرب امتى في القاهرة'), null, now);
ok('رد المغرب فقط', /المغرب في القاهرة النهارده/.test(maghrib) && !/الفجر .*الشروق/.test(maghrib), maghrib);
const tomorrowPrayer = __test.prayerReplyText(q('مواقيت الصلاة في القاهرة بكره'), null, now);
ok('صلاة بكرة', /مواقيت الصلاة في القاهرة بكرة/.test(tomorrowPrayer) && /26 ديسمبر 2026/.test(tomorrowPrayer), tomorrowPrayer);

for (const [s, re] of [
  ['انت تقدر ترسم؟', /أقدر/],
  ['هل تستطيع إنشاء فيديو؟', /أقدر/],
  ['تقدر تتكلم صوت؟', /صوت/],
  ['بتعرف تبحث في النت؟', /أبحث في النت/],
  ['تقدر تقرأ ملف؟', /أقرأ الملفات/],
]) {
  const r = __test.capabilitiesReplyText(q(s));
  ok('قدرات: ' + s, re.test(r || ''), String(r));
}
console.log(`\ntest-like-giants-chat: ${pass}/${pass}`);
