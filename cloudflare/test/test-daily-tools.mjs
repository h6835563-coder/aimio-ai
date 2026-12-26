// مرحلة أدوات يومية: بنزين لكل 100، ميه ومؤشر كتلة ضمني، مواليد برقمين،
// مقاس جزمة بالسم، تخفيف مركز، وحساب ساعة بعد/قبل مدة.
import assert from 'node:assert';
import worker, { __test as T } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];
const now = new Date('2026-12-26T05:00:00Z');

// بنزين: الـ100 بتاعة الاستهلاك مش مسافة المشوار
ok('8 لتر لكل 100 ومشوار 350 = 28 لتر', /مشوار 350 كيلو/.test(T.fuelReplyText(q('عربيتي بتستهلك 8 لتر لكل 100 كيلو امشي 350 كيلو محتاج بنزين قد ايه')) || '') && /28 لتر/.test(T.fuelReplyText(q('عربيتي بتستهلك 8 لتر لكل 100 كيلو امشي 350 كيلو محتاج بنزين قد ايه')) || ''), T.fuelReplyText(q('عربيتي بتستهلك 8 لتر لكل 100 كيلو امشي 350 كيلو محتاج بنزين قد ايه')));
ok('مشوار قبل الاستهلاك لسه صح', /28 لتر/.test(T.fuelReplyText(q('مشوار 350 كيلو واستهلاك عربيتي 8 لتر لكل 100 كيلو')) || ''));
ok('كيلو لكل لتر لسه شغال', /20 لتر/.test(T.fuelReplyText(q('اللتر بيمشيني 12.5 كيلو ومشوار 250 كيلو بنزين قد ايه')) || ''), T.fuelReplyText(q('اللتر بيمشيني 12.5 كيلو ومشوار 250 كيلو بنزين قد ايه')));

// صحة: مؤشر ضمني وميه
ok('وزني وطولي بس = مؤشر 26.1', /مؤشر كتلة جسمك 26\.1/.test(T.healthReplyText(q('وزني 80 وطولي 175')) || ''), T.healthReplyText(q('وزني 80 وطولي 175')));
ok('تخين ولا لا مع وزن وطول', /زيادة وزن/.test(T.healthReplyText(q('وزني 80 كيلو وطولي 175 سم انا تخين ولا لا')) || ''));
ok('ميه وزن 80 = 2.4 لحد 2.8 لتر', /2\.4 لحد 2\.8 لتر/.test(T.healthReplyText(q('اشرب ميه قد ايه في اليوم وزني 80')) || ''), T.healthReplyText(q('اشرب ميه قد ايه في اليوم وزني 80')));
ok('ميه وزن 70 = 2.1 لحد 2.45', /2\.1 لحد 2\.45 لتر/.test(T.healthReplyText(q('محتاج اشرب كام لتر ميه وزني 70 كيلو')) || ''));
ok('ميه من غير وزن بتطلب الوزن', /وزنك بالكيلو/.test(T.healthReplyText(q('اشرب ميه قد ايه في اليوم')) || ''));
ok('كلام وزن عام ما بيتخطفش', T.healthReplyText(q('وزني زاد الشهر ده ومش عارف ليه')) === null);

// عمر برقمين
ok('مواليد 90 = حوالي 36', /مواليد 1990/.test(T.ageReplyText(q('انا من مواليد 90 عندي كام سنه'), now, 'Africa/Cairo') || '') && /36 سنة/.test(T.ageReplyText(q('انا من مواليد 90 عندي كام سنه'), now, 'Africa/Cairo') || ''));
ok('مواليد 05 = 2005 وحوالي 21', /مواليد 2005/.test(T.ageReplyText(q('مواليد 05 عمري كام'), now, 'Africa/Cairo') || ''));
ok('مواليد 1995 لسه شغال', /31 سنة/.test(T.ageReplyText(q('مواليد 1995 عمري كام'), now, 'Africa/Cairo') || ''));

// مقاس جزمة بالسم
ok('جزمة 27 سم = EU 42.5 رجالي تقريبًا', /EU 43/.test(T.sizeReplyText(q('مقاس جزمتي 27 سم يبقى كام اوروبي')) || ''), T.sizeReplyText(q('مقاس جزمتي 27 سم يبقى كام اوروبي')));
ok('طول قدم صريح لسه شغال', /EU 43/.test(T.sizeReplyText(q('طول قدمي 27 سم مقاسي كام')) || ''));

// تخفيف مركز
ok('تخفيف 1 لتر 1 الى 4 = 4 لتر ميه', /تضيف 4 لتر ميه/.test(T.kitchenReplyText(q('اخفف مركز 1 لتر بنسبة 1 الى 4 يبقى ميه قد ايه')) || ''), T.kitchenReplyText(q('اخفف مركز 1 لتر بنسبة 1 الى 4 يبقى ميه قد ايه')));
ok('محلول إجمالي 5 لتر 1 الى 4 = 1 مركز و4 ميه', /1 لتر مركز و4 لتر ميه/.test(T.kitchenReplyText(q('عايز اعمل 5 لتر محلول تخفيف بنسبة 1 الى 4')) || ''), T.kitchenReplyText(q('عايز اعمل 5 لتر محلول تخفيف بنسبة 1 الى 4')));
ok('تخفيف 500 مللي 1 الى 9 = 4500', /4,500 مللي ميه/.test(T.kitchenReplyText(q('اخفف 500 مللي مركز بنسبة 1 الى 9')) || ''));

// حساب ساعة
ok('الساعة 3 بعد ساعتين ونص = 5:30', /5:30/.test(T.travelReplyText(q('الساعة 3 دلوقتي بعد ساعتين ونص تبقى كام')) || ''), T.travelReplyText(q('الساعة 3 دلوقتي بعد ساعتين ونص تبقى كام')));
ok('الساعة 11:30 بالليل بعد ساعة = 12:30 تاني يوم', /12:30/.test(T.travelReplyText(q('الساعة 11:30 بالليل بعد ساعة تبقى كام')) || '') && /تاني يوم/.test(T.travelReplyText(q('الساعة 11:30 بالليل بعد ساعة تبقى كام')) || ''), T.travelReplyText(q('الساعة 11:30 بالليل بعد ساعة تبقى كام')));
ok('قبل 45 دقيقة من 9 = 8:15', /8:15/.test(T.travelReplyText(q('الساعة 9 قبلها بـ45 دقيقة تبقى كام')) || ''), T.travelReplyText(q('الساعة 9 قبلها بـ45 دقيقة تبقى كام')));
ok('سرعة ومسافة لسه شغالة', /3 ساعات/.test(T.travelReplyText(q('سرعة 90 كيلو في الساعة امشي 270 كيلو في قد ايه')) || ''));

// تكامل دردشة وهوية
globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: 'رد عام' }] } }] });
const post = (body) => worker.fetch(new Request('https://x.test/api/chat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test-key' });
let res = await post({ messages: q('عربيتي بتستهلك 8 لتر لكل 100 كيلو امشي 350 كيلو محتاج بنزين قد ايه') });
let data = await res.json();
ok('تكامل: بنزين 28 لتر محليًا', res.status === 200 && /28 لتر/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت مين ومين عملك؟') });
data = await res.json();
ok('الهوية حرفيًا', data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت كام مساعد؟') });
data = await res.json();
ok('مساعد واحد بلا أرقام', /مساعد واحد/.test(data.reply || '') && !/\d/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

console.log(`\n${passed} passed`);
