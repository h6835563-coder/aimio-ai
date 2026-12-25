// اختبار محوّل أنظمة الأعداد: ثنائي/ثماني/عشري/ست عشري رايح جاي،
// بادئات 0b/0o/0x، سالب، أرقام مشرقية، قيم غير صالحة، ومنع خطف.
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const r = (s) => __test.numBaseReplyText([{ role: 'user', content: s }]);
const has = (input, expected) => {
  const out = r(input);
  ok(input + ' ← ' + expected, out !== null && out.includes(expected), String(out));
};
const isNull = (input) => ok('لا خطف: ' + input, r(input) === null, String(r(input)));

has('حوّل 1010 من الثنائي للعشري', 'يعادل 10 في النظام العشري');
has('حوّل 255 للثنائي', 'الثنائي: 11111111');
has('العدد FF بالست عشري يعادل كام عشري', 'العشري: 255');
has('حوّل 777 من الثماني للعشري', 'العشري: 511');
has('حوّل 10 من العشري للست عشري', 'الست عشري: A');
has('قيمة 0b1010 كام', 'العشري: 10');
has('حوّل 0xFF للعشري', 'العشري: 255');
has('0o17 يعادل كام', 'العشري: 15');
has('حوّل -101 من الثنائي للعشري', 'العشري: -5');
has('حوّل ١٠١٠ من الثنائي للعشري', 'العشري: 10');
has('حوّل 102 من الثنائي للعشري', 'مش صالحة');
has('حوّل 89 من الثماني للعشري', 'مش صالحة');
has('convert 255 to binary', 'الثنائي: 11111111');
has('حوّل 1000000 من العشري للست عشري', 'الست عشري: F4240');
const out = r('حوّل 42 للثنائي');
ok('رد نظيف بلا نجوم ولا يا حبيبي', !out.includes('**') && !out.includes('يا حبيبي'), out);
// لا خطف
isNull('كود اللون #FF0000 ايه');
isNull('حوّل 2026 لأرقام رومانية');
isNull('احسب 1010 + 10');
isNull('سعر الموبايل 255 جنيه');
isNull('مين اللي عملك');
isNull('مواقيت الصلاة النهاردة');
isNull('اعمل صورة فيها رقم 1010');
isNull('النظام الغذائي الصحي ايه');
isNull('عندي 10 سنين');
ok('لون لا يخطف ست عشري', __test.colorReplyText([{ role: 'user', content: 'حوّل FF من الست عشري للعشري' }]) === null);
console.log('numbase: ' + pass + '/' + pass);
