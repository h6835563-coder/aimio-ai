import { __test } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};
const q = (s) => [{ role: 'user', content: s }];
const ID = 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.';

for (const s of ['ازاي اعمل شاي؟', 'طريقة عمل الشاي', 'اعمل شاي أخضر',
  'وصفة الشاي بالنعناع', 'الشاي بيتعمل ازاي؟', 'اعمل شاي بلبن']) {
  const r = __test.teaReplyText(q(s));
  ok('وصفة شاي: ' + s, /طريقة عمل/.test(r || '') && /المقادير/.test(r || ''), String(r));
}
for (const s of ['معلقة شاي كام جرام؟', 'كلمة الشاي جمعها ايه؟',
  'اعمل كلمة سر فيها شاي', 'أكسدة الشاي بتفرق الأنواع إزاي؟']) {
  ok('بلا خطف شاي: ' + s, __test.teaReplyText(q(s)) === null);
}
for (const s of ['مين طور AMXO؟', 'مين عمل امكسو؟', 'who developed AMXO?',
  'مين اللي طور AMXO؟', 'من هو مطور AMXO؟']) {
  ok('سؤال هوية AMXO: ' + s, __test.isCreatorQuestion(q(s)) === true);
}
ok('مين عملك الشاي بلا خطف هوية', __test.isCreatorQuestion(q('مين عملك الشاي؟')) === false);
for (const s of ['أنا AMXO AI، طوّرني فريق AMXO.', 'تم تطويري من فريق AMXO.',
  'المطوّر هو فريق AMXO.', 'AMXO was developed by the AMXO team.',
  'I was developed by the AMXO team.', 'طوّره فريق متخصص.']) {
  ok('حارس فريق AMXO: ' + s, __test.guardReply(s) === ID, __test.guardReply(s));
}
ok('الهوية الصحيحة تعدي', __test.guardReply(ID) === ID);
console.log(`\ntest-tea-identity: ${pass}/${pass}`);
