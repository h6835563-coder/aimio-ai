// مرحلة: كلمات جوّه كلمات تانية ما تخطفش الأدوات الفورية
// (الكبيسة/مديري/المدينة/model/شايف/درجة الحرارة/ليه الفاتورة)،
// واتجاه «حول 255 لثنائي» هدف لا مصدر، و«انت تقدر تعمل ايه» قدرات.
import assert from 'node:assert';
import worker, { __test as T } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];

// بلا خطف
ok('السنة الكبيسة مش بيس جري', T.travelReplyText(q('كام يوم في السنة الكبيسة')) === null);
ok('ايميل لمديري مش إحصاء', T.statsReplyText(q('اكتبلي ايميل لمديري اطلب اجازة')) === null);
ok('المدينة مش مدى إحصائي', T.statsReplyText(q('المدينة دي حلوة')) === null);
ok('model مش mode', T.statsReplyText(q('what model are you')) === null);
ok('درجة الحرارة مش درجات', T.gradesReplyText(q('درجة الحرارة النهارده كام')) === null);
ok('ليه الفاتورة غليت مش حساب كهربا', T.electricityReplyText(q('فاتورة الكهربا غليت اوي ليه')) === null);
ok('شايف مش شاي', T.teaReplyText(q('اعمل حسابك انا شايفك')) === null);

// المشروع يفضل شغال
ok('البيس الصريح شغال', /البيس/.test(T.travelReplyText(q('البيس كام لو جريت 10 كيلو في 50 دقيقة')) || ''));
ok('المدى الصريح شغال', /المدى/.test(T.statsReplyText(q('مدى الارقام 3 و9 كام')) || ''));
ok('المدى بال التعريف شغال', /المدى/.test(T.statsReplyText(q('المدى كام للارقام 3 و9')) || ''));
ok('المتوسط شغال', /المتوسط/.test(T.statsReplyText(q('متوسط الاعداد 2 و4 و6 كام')) || ''));
ok('درجات الامتحان شغالة', /نسبتك|تقدير/.test(T.gradesReplyText(q('جبت 450 من 500 النسبة كام')) || ''));
ok('حساب الكهربا شغال', /كيلو وات ساعة/.test(T.electricityReplyText(q('لمبة 9 وات شغالة 10 ساعات يوميا لمدة شهر')) || ''));
ok('الشاي شغال', /طريقة عمل/.test(T.teaReplyText(q('اعمل شاي')) || ''));

// اتجاه تحويل أنظمة الأعداد
const bin = T.numBaseReplyText(q('حول 255 لثنائي')) || '';
ok('255 لثنائي = 11111111', bin.includes('11111111') && !bin.includes('مش صالحة'), bin);
const oct = T.numBaseReplyText(q('حول 64 لثماني')) || '';
ok('64 لثماني = 100', /يعادل 100 في النظام الثماني/.test(oct), oct);
const hex = T.numBaseReplyText(q('حول 255 لست عشري')) || '';
ok('255 لست عشري = FF', /يعادل FF في النظام الست عشري/.test(hex), hex);
const fromBin = T.numBaseReplyText(q('حول 1010 من الثنائي للعشري')) || '';
ok('1010 من الثنائي = 10 عشري', /العشري: 10/.test(fromBin), fromBin);

// قدرات بصيغة «انت تقدر تعمل ايه»
ok('انت تقدر تعمل ايه قدرات محلية', /مساعد واحد ذكي/.test(T.capabilitiesReplyText(q('انت تقدر تعمل ايه')) || ''));
ok('تقدر تعمل ايه لسه شغالة', /مساعد واحد ذكي/.test(T.capabilitiesReplyText(q('تقدر تعمل ايه')) || ''));

// تكامل دردشة: المخطوفات تروح للمسار العام، والهوية ثابتة
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد عام' }] } }] });
};
const post = (body) => worker.fetch(new Request('https://x.test/api/chat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test-key' });

let res = await post({ messages: q('كام يوم في السنة الكبيسة') });
let data = await res.json();
ok('الكبيسة تروح للمسار العام لا البيس', res.status === 200 && !/البيس/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

res = await post({ messages: q('انت مين ومين عملك؟') });
data = await res.json();
ok('الهوية حرفيًا', data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(data).slice(0, 200));

res = await post({ messages: q('انت كام مساعد؟') });
data = await res.json();
ok('مساعد واحد بلا أرقام', /مساعد واحد/.test(data.reply || '') && !/\d/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

console.log(`\n${passed} passed`);
