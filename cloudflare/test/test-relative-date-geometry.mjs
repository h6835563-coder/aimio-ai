// مرحلة: تاريخ نسبي من النهارده (بعد/قبل/من N، بعد بكرة، أول امبارح)
// ومحيط أوضة وحجم صندوق/علبة بأبعاد «في».
import assert from 'node:assert';
import worker, { __test as T } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];
const now = new Date('2026-12-26T04:48:00Z'); // السبت 26 ديسمبر 2026 بالقاهرة
const dd = (s) => T.dateDiffReplyText(q(s), now, 'Africa/Cairo') || '';
const geo = (s) => T.geometryReplyText(q(s)) || '';

// تاريخ نسبي مستقبلي من النهارده (كان يعدّي للمزود)
ok('بعد 10 ايام = 5 يناير 2027', /5 يناير 2027/.test(dd('بعد 10 ايام التاريخ كام')), dd('بعد 10 ايام التاريخ كام'));
ok('بعد اسبوع = 2 يناير 2027', /2 يناير 2027/.test(dd('بعد اسبوع التاريخ كام')));
ok('بعد شهر = 26 يناير 2027', /26 يناير 2027/.test(dd('بعد شهر التاريخ كام')));
ok('بعد 3 شهور = 26 مارس 2027', /26 مارس 2027/.test(dd('بعد 3 شهور التاريخ كام')));
ok('التاريخ بعد 10 ايام', /5 يناير 2027/.test(dd('التاريخ بعد 10 ايام كام')));
ok('بعد 10 ايام يوم ايه = الثلاثاء', /الثلاثاء 5 يناير 2027/.test(dd('بعد 10 ايام هيبقى يوم ايه')));
ok('كمان 10 ايام لسه شغال', /5 يناير 2027/.test(dd('كمان 10 ايام التاريخ كام')));

// ماضٍ نسبي
ok('من 5 ايام = 21 ديسمبر 2026', /21 ديسمبر 2026/.test(dd('من 5 ايام كان التاريخ كام')), dd('من 5 ايام كان التاريخ كام'));
ok('من اسبوع = 19 ديسمبر 2026', /19 ديسمبر 2026/.test(dd('من اسبوع كان التاريخ كام')));
ok('قبل اسبوع = 19 ديسمبر 2026', /19 ديسمبر 2026/.test(dd('قبل اسبوع كان التاريخ كام')));
ok('من شهرين = 26 أكتوبر 2026', /26 أكتوبر 2026/.test(dd('من شهرين كان التاريخ كام')));

// بعد بكرة / أول امبارح
ok('بعد بكره سؤال تاريخ', T.isDateTimeQuestion(q('بعد بكره التاريخ كام')) === true);
ok('اول امبارح سؤال تاريخ', T.isDateTimeQuestion(q('اول امبارح كان التاريخ كام')) === true);
ok('بعد بكره = 28 ديسمبر', /بعد بكرة/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('بعد بكره التاريخ كام'))) && /28/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('بعد بكره التاريخ كام'))));
ok('اول امبارح = 24 ديسمبر', /أول امبارح كان/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('اول امبارح كان التاريخ كام'))) && /24/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('اول امبارح كان التاريخ كام'))));
ok('بكره لسه بكره مش بعد بكره', /بكرة/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('بكره التاريخ كام'))) && /27/.test(T.dateTimeReply({}, 'Africa/Cairo', now, q('بكره التاريخ كام'))));

// لا خطف
ok('من 5 ايام وانا تعبان مش تاريخ', T.dateDiffReplyText(q('من 5 ايام وانا تعبان'), now, 'Africa/Cairo') === null);
ok('بعد 10 ايام من الامتحان يطلب تاريخ البداية أو يعدّي', !/5 يناير 2027/.test(dd('بعد 10 ايام من الامتحان التاريخ كام')));
ok('الفرق بين تاريخين لسه شغال', /7 أيام|7 ايام|أسبوع/.test(dd('الفرق بين 25/12/2026 و1/1/2027 كام يوم')));

// محيط مكان وحجم صندوق
ok('محيط اوضة 4 في 5 = 18', /= 18 وحدة/.test(geo('محيط اوضة 4 في 5 كام')), geo('محيط اوضة 4 في 5 كام'));
ok('محيط غرفة 3.5 في 4 متر = 15 متر', /= 15 متر/.test(geo('محيط غرفة 3.5 في 4 متر')));
ok('حجم صندوق 2 في 3 في 4 = 24', /= 24 وحدة مكعبة/.test(geo('حجم صندوق 2 في 3 في 4')), geo('حجم صندوق 2 في 3 في 4'));
ok('حجم علبة 10 في 20 في 30 سم = 6000', /= 6,000 سم مكعب/.test(geo('حجم علبة 10 في 20 في 30 سم')));
ok('مساحة اوضة لسه شغالة', /= 20/.test(geo('مساحة اوضة 4 في 5')));
ok('محيط مستطيل لسه شغال', /= 18/.test(geo('محيط مستطيل 4 في 5')));
ok('حجم متوازي مستطيلات لسه شغال', /= 24/.test(geo('حجم متوازي مستطيلات 2 في 3 في 4')));
ok('محيط الصدر مش هندسة أوضة', !/محيط الأوضة/.test(geo('محيط الصدر 100 سم مقاسي كام')));

// تكامل دردشة: تاريخ نسبي محليًا وهوية ثابتة
globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: 'رد عام' }] } }] });
const post = (body) => worker.fetch(new Request('https://x.test/api/chat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test', TIME_ZONE: 'Africa/Cairo' });
let res = await post({ messages: q('محيط اوضة 4 في 5 كام') });
let data = await res.json();
ok('تكامل: محيط اوضة رد محلي 18', res.status === 200 && /= 18/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت مين ومين عملك؟') });
data = await res.json();
ok('الهوية حرفيًا', data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت كام مساعد؟') });
data = await res.json();
ok('مساعد واحد بلا أرقام', /مساعد واحد/.test(data.reply || '') && !/\d/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

console.log(`\n${passed}/${passed} ناجحة`);
