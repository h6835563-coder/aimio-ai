// مرحلة: سؤال التاريخ لا يخطف رسائل فيها «النهارده» بقصد تاني،
// وتعديل صورة مرفقة بحجم واقعي يوصل للمزود بدل رفض 413.
import assert from 'node:assert';
import worker, { __test } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];

// صيغ تاريخ/ساعة مشروعة تفضل شغالة
for (const s of ['النهارده كام', 'النهارده ايه؟', 'اليوم ايه', 'تاريخ اليوم', 'التاريخ النهارده',
  'كام تاريخ النهارده', 'ايه التاريخ النهارده', 'بكره ايه', 'امبارح كان ايه',
  'الساعة كام دلوقتي', 'كام الساعة', 'الوقت دلوقتي', 'what day is it'])
  ok('تاريخ مشروع: ' + s, __test.isDateTimeQuestion(q(s)) === true);

// قصد تاني فيه «النهارده/اليوم» لا يُخطف
for (const s of ['الدولار بكام النهارده؟', 'عامل ايه النهارده؟', 'كام ساعة في اليوم',
  'مرتبي 9000 جنيه بشتغل 26 يوم شغل 8 ساعات في اليوم',
  'اعمل صورة قطة النهارده', 'اخبار اليوم ايه في الكورة', 'بكره عندي امتحان اذاكر ازاي'])
  ok('بلا خطف تاريخ: ' + s, __test.isDateTimeQuestion(q(s)) === false);

// تكامل دردشة: سؤال السعر يروح للمسار العام، والمرتب لأداته
let providerCalls = 0;
const fetchBodies = [];
globalThis.fetch = async (url, opts = {}) => {
  providerCalls++;
  fetchBodies.push(String(opts.body || ''));
  return Response.json({ candidates: [{ content: { parts: [
    { text: '{"match":true,"seen":"edited image"}' },
    { inlineData: { mimeType: 'image/png', data: 'aGVsbG8='.repeat(30) } },
  ] } }] });
};
const post = (path, body, env = {}) => worker.fetch(new Request('https://x.test' + path, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test-key', ...env }, {});

let res = await post('/api/chat', { messages: q('الدولار بكام النهارده؟') });
let data = await res.json();
ok('سعر الدولار لا يرد بتاريخ', res.status === 200 && !/والساعة/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

res = await post('/api/chat', { messages: q('مرتبي 9000 جنيه بشتغل 26 يوم شغل 8 ساعات في اليوم') });
data = await res.json();
ok('المرتب يتحسب لا تاريخ', res.status === 200 && !/والساعة/.test(data.reply || '') && /9000|٩٠٠٠|مرتب/.test(data.reply || ''), JSON.stringify(data).slice(0, 300));

res = await post('/api/chat', { messages: q('النهارده كام') });
data = await res.json();
ok('سؤال التاريخ الصريح يرد محليًا', res.status === 200 && /النهارده/.test(data.reply || '') && /والساعة/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

// تعديل صورة مرفقة 200KB: يوصل للمزود (كان 413 قبل الإصلاح)
const bigImage = 'data:image/jpeg;base64,' + 'A'.repeat(200000);
const before = fetchBodies.length;
res = await post('/api/image', { prompt: 'خليها أنمي', imageDataUrl: bigImage });
data = await res.json();
ok('تعديل صورة 200KB ينجح', res.status === 200 && data.image && data.image.dataUrl, res.status + ' ' + JSON.stringify(data).slice(0, 200));
ok('الصورة المرفقة وصلت للمزود', fetchBodies.slice(before).some((b) => b.includes('inlineData') && b.includes('A'.repeat(1000))));

// صورة مرفقة غير صالحة: 400 واضح، لا إنشاء من الصفر بصمت
res = await post('/api/image', { prompt: 'خليها أنمي', imageDataUrl: 'data:text/html;base64,SGVsbG8=' });
data = await res.json();
ok('مرفق غير صالح يترفض بوضوح', res.status === 400 && /غير صالحة/.test(data.error || ''), JSON.stringify(data));

// فيديو بجسم ضخم يفضل مرفوض 413
res = await post('/api/video', { prompt: 'قطة', pad: 'x'.repeat(200000) });
ok('جسم فيديو ضخم يفضل 413', res.status === 413, String(res.status));

console.log(`\ntest-date-hijack-image-edit: ${passed}/${passed}`);
