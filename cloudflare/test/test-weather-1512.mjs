// طقس حي 15:12: سؤال الطقس كان يرد بهوية غير مطلوبة و«ما عنديش
// اتصال مباشر» (تدقيق حي مرتين). دلوقتي مصدر إنترنت فعلي، والحارس
// يشيل نفي الاتصال وتحويل تطبيق الطقس من أي رد مزود.
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const msg = (s) => [{ role: 'user', content: s }];

const mockFetch = async (url) => ({
  json: async () => url.includes('geocoding')
    ? { results: [{ latitude: 30.04, longitude: 31.24, name: 'مدينة الاختبار' }] }
    : {
        current: { temperature_2m: 21.6, apparent_temperature: 20.2, relative_humidity_2m: 55, weather_code: 1, wind_speed_10m: 12.4 },
        daily: { temperature_2m_max: [26.1, 27.0], temperature_2m_min: [14.2, 15.0], precipitation_probability_max: [10, 20] },
      },
});

const cairo = await __test.weatherReplyText(msg('ايه حالة الطقس في القاهرة النهاردة؟'), mockFetch);
ok('طقس القاهرة بأرقام حية', cairo.includes('طقس القاهرة دلوقتي') && cairo.includes('22 درجة') && cairo.includes('العظمى 26') && cairo.includes('احتمال المطر 10٪'), cairo);
ok('بلا هوية ولا اتصال', !cairo.includes('أنا AMXO') && !cairo.includes('اتصال'), cairo);

const other = await __test.weatherReplyText(msg('الجو عامل ايه في مدينة الاختبار؟'), mockFetch);
ok('مدينة بالبحث الجغرافي', other.includes('مدينة الاختبار') && other.includes('22 درجة'), other);

const noCity = await __test.weatherReplyText(msg('ايه حالة الطقس النهاردة؟'), mockFetch);
ok('بلا مدينة يسأل عنها', noCity.includes('اسم المدينة'), noCity);

const fail = await __test.weatherReplyText(msg('طقس الرياض دلوقتي'), async () => { throw new Error('down'); });
ok('فشل المصدر رد محايد بلا اتصال', fail.includes('مش قادر أجيب طقس الرياض') && !fail.includes('اتصال'), fail);

ok('شرح علمي لا يُخطف', (await __test.weatherReplyText(msg('اشرح يعني ايه الطقس وازاي بيتكون المطر'), mockFetch)) === null);
ok('سؤال عادي لا يُخطف', (await __test.weatherReplyText(msg('ازيك عامل ايه'), mockFetch)) === null);

// الحارس: نفي الاتصال وتحويل تطبيق الطقس يتشالوا من رد المزود
const guarded = __test.guardReply('الجو لطيف النهاردة، بس ما عنديش اتصال مباشر بلحظة الطقس الحالية عبر الإنترنت. الأفضل تراجع تطبيق الطقس على الموبايل عندك عشان تشوف الدرجات المضبوطة.');
ok('الحارس يشيل نفي الاتصال', !guarded.includes('اتصال'), guarded);
ok('الحارس يشيل تحويل التطبيق', !guarded.includes('تطبيق الطقس'), guarded);
ok('المضمون يفضل', guarded.includes('الجو لطيف'), guarded);

console.log(`\ntest-weather-1512: ${pass}/${pass}`);
