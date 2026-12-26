// مرحلة: كلمات المقادير (ألف/مليون/مليار) في أدوات الفلوس والحاسبة،
// و«الفرق بين» غير الرقمي ما يخطفش الحاسبة، ومساحة أوضة «4 في 5».
import assert from 'node:assert';
import worker, { __test as T } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];

// زكاة بالمقادير
ok('زكاة 100 الف = 2500', /مالك 100,000/.test(T.zakatReplyText(q('زكاة 100 الف جنيه كام')) || '') && /2,500/.test(T.zakatReplyText(q('زكاة 100 الف جنيه كام')) || ''));
ok('زكاة مليون = 25000', /25,000/.test(T.zakatReplyText(q('زكاة مليون جنيه كام')) || ''));
ok('زكاة 2 مليون', /مالك 2,000,000/.test(T.zakatReplyText(q('زكاة 2 مليون جنيه')) || ''));
ok('زكاة الفين', /مالك 2,000/.test(T.zakatReplyText(q('زكاة الفين جنيه')) || ''));
ok('زكاة نص مليون', /مالك 500,000/.test(T.zakatReplyText(q('زكاة نص مليون جنيه كام')) || ''));
ok('زكاة ميت الف', /مالك 100,000/.test(T.zakatReplyText(q('معايا ميت الف جنيه زكاتها كام')) || ''));
ok('زكاة مليون ونص', /مالك 1,500,000/.test(T.zakatReplyText(q('زكاة مليون ونص جنيه')) || ''));
ok('زكاة 2 مليون و500 الف مركّب', /مالك 2,500,000/.test(T.zakatReplyText(q('زكاة 2 مليون و500 الف جنيه')) || ''));
ok('زكاة رقم صريح لسه شغالة', /2,500/.test(T.zakatReplyText(q('زكاة 100000 جنيه كام')) || ''));

// قرض وأقساط وخصم ومرتب
ok('قرض 100 الف قسطه آلاف لا 4.61', /قرض 100,000/.test(T.loanReplyText(q('قرض 100 الف بفايدة 10% على سنتين القسط كام')) || '') && /4,614/.test(T.loanReplyText(q('قرض 100 الف بفايدة 10% على سنتين القسط كام')) || ''));
ok('قرض مليون', /قرض 1,000,000/.test(T.loanReplyText(q('قرض مليون جنيه بفايدة 15% على 5 سنين')) || ''));
ok('قسط عربية 300 الف', /300,000/.test(T.moneyReplyText(q('احسبلي قسط عربية 300 الف على 5 سنين')) || '') && /5,000/.test(T.moneyReplyText(q('احسبلي قسط عربية 300 الف على 5 سنين')) || ''));
ok('عربية بمليون قسطها', /1,000,000/.test(T.moneyReplyText(q('عربية بمليون جنيه قسطها على 3 سنين كام')) || ''));
ok('خصم على 5 الاف', /السعر 5,000/.test(T.moneyReplyText(q('خصم 20% على حاجة ب 5 الاف جنيه')) || ''));
ok('مرتبي 15 الف', /مرتبك 15,000/.test(T.salaryReplyText(q('مرتبي 15 الف في الشهر')) || ''));
ok('مرتبي الفين', /مرتبك 2,000/.test(T.salaryReplyText(q('مرتبي الفين جنيه')) || ''));
ok('الف مبروك ما تخطفش المرتب', /مرتبك 9,000/.test(T.salaryReplyText(q('الف مبروك مرتبي 9000')) || ''));

// حاسبة بالمقادير وبلا خطف مقارنة
ok('100 الف في 2', /200,000/.test(T.calcReplyText(q('100 الف في 2 كام')) || ''));
ok('مليون على 4', /250,000/.test(T.calcReplyText(q('مليون على 4 كام')) || ''));
ok('خمسين الف زائد خمسين الف', /100,000/.test(T.calcReplyText(q('خمسين الف زائد خمسين الف')) || ''));
ok('الفرق بين جافا وبايثون مش حساب', T.calcReplyText(q('ايه الفرق بين جافا وبايثون')) === null);
ok('الفرق بين الاهلي والزمالك مش حساب', T.calcReplyText(q('الفرق بين الاهلي والزمالك ايه')) === null);
ok('الفرق بين 10 و4 كام = 6', /= 6/.test(T.calcReplyText(q('الفرق بين 10 و 4 كام')) || ''));
ok('اجمع الناس مش حساب', T.calcReplyText(q('اجمع الناس على الخير')) === null);
ok('اقسم بالله مش قسمة', T.calcReplyText(q('اقسم بالله انا صادق')) === null);
ok('حساب عادي لسه شغال', /= 60/.test(T.calcReplyText(q('15 في 4 كام')) || ''));

// مساحة مكان بأبعاد
ok('مساحة اوضة 4 في 5 = 20', /20 وحدة مربعة/.test(T.geometryReplyText(q('مساحة اوضة 4 في 5')) || ''));
ok('مساحة ارض بالمتر', /200 متر مربع/.test(T.geometryReplyText(q('مساحة ارض 10 في 20 متر')) || ''));
ok('مساحة مستطيل لسه شغالة', /20 وحدة مربعة/.test(T.geometryReplyText(q('مساحة مستطيل طوله 4 وعرضه 5')) || ''));

// تكامل دردشة: زكاة بالمقدار محليًا، وهوية وعدد ثابتان
globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: 'رد عام' }] } }] });
const post = (body) => worker.fetch(new Request('https://x.test/api/chat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test' });
let res = await post({ messages: q('زكاة 100 الف جنيه كام') });
let data = await res.json();
ok('تكامل: زكاة 100 الف رد محلي 2500', res.status === 200 && /2,500/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت مين ومين عملك؟') });
data = await res.json();
ok('الهوية حرفيًا', data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت كام مساعد؟') });
data = await res.json();
ok('مساعد واحد بلا أرقام', /مساعد واحد/.test(data.reply || '') && !/\d/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

console.log(`\n${passed} passed`);
