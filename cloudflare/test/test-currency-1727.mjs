// سعر عملة حي 17:27: سؤال الدولار/الجنيه كان بيرد بلا سعر وبلا مصدر
// وبيحوّل للبنوك (تدقيق 15:57، مرتين). دلوقتي مصدر إنترنت فعلي
// (ExchangeRate-API المفتوح، بلا مفتاح) بنفس نمط الطقس، والاختبار
// هنا بـ mock fetch حتمي بلا شبكة.
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const msg = (s) => [{ role: 'user', content: s }];

const RATES = {
  USD: { EGP: 53.877406, EUR: 0.934596, SAR: 3.75, AED: 3.6725, GBP: 0.781931 },
  EGP: { USD: 0.018561 },
  EUR: { EGP: 57.6421 },
  SAR: { EGP: 14.3673 },
};
const mockFetch = async (url) => {
  const base = url.split('/').pop();
  return {
    json: async () => ({
      result: 'success',
      provider: 'https://www.exchangerate-api.com',
      time_last_update_utc: 'Sat, 26 Dec 2026 00:02:31 +0000',
      base_code: base,
      rates: RATES[base] || {},
    }),
  };
};

const usd = await __test.currencyReplyText(msg('ايه سعر الدولار مقابل الجنيه المصري النهاردة؟ واذكر مصدرك وتاريخ المعلومة'), mockFetch);
ok('سعر دولار/جنيه برقم ومصدر وتاريخ', usd.includes('53.8774') && usd.includes('الدولار الأمريكي') &&
  usd.includes('الجنيه المصري') && usd.includes('ExchangeRate-API') && usd.includes('26 ديسمبر 2026'), usd);
ok('سعر مرجعي معلن صراحة', usd.includes('سعر مرجعي يومي'), usd);
ok('بلا هوية ولا اتصال ولا تحويل لبنوك', !usd.includes('أنا AMXO') && !usd.includes('اتصال') &&
  !usd.includes('راجع موقع'), usd);

const conv = await __test.currencyReplyText(msg('100 دولار بكام جنيه؟'), mockFetch);
ok('تحويل مبلغ 100 دولار', conv.includes('100 دولار أمريكي = 5387.74 جنيه مصري') &&
  conv.includes('ExchangeRate-API'), conv);

const eur = await __test.currencyReplyText(msg('اليورو بكام جنيه النهاردة؟'), mockFetch);
ok('يورو/جنيه', eur.includes('57.6421') && eur.includes('اليورو'), eur);

const sar = await __test.currencyReplyText(msg('سعر الريال السعودي مقابل الجنيه المصري كام؟'), mockFetch);
ok('ريال سعودي/جنيه', sar.includes('14.3673') && sar.includes('الريال السعودي'), sar);

const rev = await __test.currencyReplyText(msg('الجنيه المصري بكام دولار؟'), mockFetch);
ok('اتجاه معكوس جنيه/دولار', rev.includes('1 جنيه مصري = 0.018561 دولار أمريكي'), rev);

const en = await __test.currencyReplyText(msg('What is the exchange rate of the US dollar to Egyptian pound today?'), mockFetch);
ok('إنجليزي بمصدر وتاريخ', en.includes('53.8774') && en.includes('ExchangeRate-API') &&
  en.includes('26 Dec 2026') && en.includes('reference rate'), en);

const fail = await __test.currencyReplyText(msg('الدولار بكام جنيه النهاردة؟'),
  async () => { throw new Error('down'); });
ok('فشل المصدر رد محايد بلا اختراع سعر', fail.includes('مش قادر أجيب سعر') &&
  !/\d+\.\d+/.test(fail) && !fail.includes('اتصال') && !fail.includes('أنا AMXO'), fail);

const badRate = await __test.currencyReplyText(msg('الدولار بكام جنيه؟'),
  async () => ({ json: async () => ({ result: 'error' }) }));
ok('رد مصدر فاسد = محايد', badRate.includes('مش قادر أجيب سعر'), badRate);

// عدم الخطف
ok('تقسيم فاتورة لا يُخطف', (await __test.currencyReplyText(
  msg('احنا 4 صحاب أكلنا بـ 860 جنيه وهنسيب بقشيش 10%، كل واحد فينا يدفع كام؟'), mockFetch)) === null);
ok('سعر الدهب لا يُخطف', (await __test.currencyReplyText(
  msg('ايه سعر الدهب النهاردة بالجنيه؟'), mockFetch)) === null);
ok('تقسيط لا يُخطف', (await __test.currencyReplyText(
  msg('موبايل بـ 12000 جنيه على 12 قسط، القسط كام؟'), mockFetch)) === null);
ok('سؤال عادي لا يُخطف', (await __test.currencyReplyText(msg('ازيك عامل ايه النهاردة؟'), mockFetch)) === null);
ok('شرح عام لا يُخطف', (await __test.currencyReplyText(
  msg('اشرح يعني ايه سعر صرف الدولار وازاي بيتحدد'), mockFetch)) === null);
ok('عملة غير مدعومة null', (await __test.currencyReplyText(
  msg('سعر الروبل مقابل الجنيه المصري كام؟'), mockFetch)) === null);
ok('ذكر عملة بلا قصد سعر null', (await __test.currencyReplyText(
  msg('معايا دولار في المحفظة'), mockFetch)) === null);

console.log(`\ntest-currency-1727: ${pass}/${pass}`);
