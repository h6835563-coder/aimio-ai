// مرحلة: أرقام بالحروف مع المقادير (تلاتة مليون/خمسة الاف/مليون وميت الف)،
// كسور مصرية (نص/ربع/تلت/خمس ال X)، مثنى و«ونص» في الوحدات، ومرتب سنوي.
import assert from 'node:assert';
import worker, { __test as T } from '../src/worker.js';
let passed = 0;
const ok = (name, cond, extra = '') => { assert(cond, name + ' ' + extra); passed++; console.log('✓', name); };
const q = (s) => [{ role: 'user', content: s }];

// زكاة بأرقام بالحروف (كانت تطلع مليون/ألف واحد)
ok('زكاة تلاتة مليون = 75000', /مالك 3,000,000/.test(T.zakatReplyText(q('زكاة تلاتة مليون جنيه كام')) || '') && /75,000/.test(T.zakatReplyText(q('زكاة تلاتة مليون جنيه كام')) || ''));
ok('زكاة خمسة الاف = 125', /مالك 5,000/.test(T.zakatReplyText(q('زكاة خمسة الاف جنيه')) || '') && /125/.test(T.zakatReplyText(q('زكاة خمسة الاف جنيه')) || ''));
ok('زكاة مليون وميت الف', /مالك 1,100,000/.test(T.zakatReplyText(q('زكاة مليون وميت الف جنيه')) || '') && /27,500/.test(T.zakatReplyText(q('زكاة مليون وميت الف جنيه')) || ''));
ok('زكاة اتنين مليون وخمسمية الف', /مالك 2,500,000/.test(T.zakatReplyText(q('زكاة اتنين مليون وخمسمية الف جنيه')) || ''));
ok('زكاة خمسمية الف', /مالك 500,000/.test(T.zakatReplyText(q('زكاة خمسمية الف جنيه')) || ''));
ok('زكاة خمسة وعشرين الف', /مالك 25,000/.test(T.zakatReplyText(q('زكاة خمسة وعشرين الف جنيه')) || ''));
ok('زكاة مية وخمسين الف', /مالك 150,000/.test(T.zakatReplyText(q('زكاة مية وخمسين الف جنيه')) || ''));
ok('زكاة تلاتة مليون ونص', /مالك 3,500,000/.test(T.zakatReplyText(q('زكاة تلاتة مليون ونص جنيه')) || ''));
ok('زكاة الف وخمسمية', /مالك 1,500/.test(T.zakatReplyText(q('زكاة الف وخمسمية جنيه')) || ''));
ok('زكاة 100 الف لسه شغالة', /2,500/.test(T.zakatReplyText(q('زكاة 100 الف جنيه كام')) || ''));

// قرض ومرتب بالحروف + مرتب سنوي
ok('قرض اتنين مليون', /قرض 2,000,000/.test(T.loanReplyText(q('قرض اتنين مليون بفايدة 10% على 3 سنين القسط كام')) || ''));
ok('مرتبي خمسة الاف', /مرتبك 5,000 في الشهر/.test(T.salaryReplyText(q('مرتبي خمسة الاف في الشهر')) || ''));
ok('مرتبي 120000 في السنة شهري 10000', /120,000 في السنة/.test(T.salaryReplyText(q('مرتبي 120000 في السنة يبقى في الشهر كام')) || '') && /10,000 في الشهر/.test(T.salaryReplyText(q('مرتبي 120000 في السنة يبقى في الشهر كام')) || ''));
ok('مرتبي السنوي 60000', /5,000 جنيه في الشهر/.test(T.salaryReplyText(q('مرتبي السنوي 60000 جنيه')) || ''));
ok('مرتبي 9000 في الشهر لسه شهري', /مرتبك 9,000 في الشهر/.test(T.salaryReplyText(q('مرتبي 9000 في الشهر في السنة كام')) || ''));

// كسور مصرية في الحاسبة
ok('نص ال 350 = 175', /= 175/.test(T.calcReplyText(q('نص ال 350 كام')) || ''));
ok('ربع ال 800 = 200', /= 200/.test(T.calcReplyText(q('ربع ال 800 كام')) || ''));
ok('تلت ال 900 = 300', /= 300/.test(T.calcReplyText(q('تلت ال 900 كام')) || ''));
ok('خمس ال 100 = 20', /= 20/.test(T.calcReplyText(q('خمس ال 100 كام')) || ''));
ok('نص الالف = 500', /= 500/.test(T.calcReplyText(q('نص الالف كام')) || ''));
ok('ربع المليون = 250000', /= 250,000/.test(T.calcReplyText(q('ربع المليون كام')) || ''));
ok('خمس الالف = 200', /= 200/.test(T.calcReplyText(q('خمس الالف كام')) || ''));
ok('نص الكلام مش حساب', T.calcReplyText(q('نص الكلام ده غلط')) === null);
ok('الف مبروك مش حساب', T.calcReplyText(q('الف مبروك')) === null);
ok('حساب عادي لسه شغال', /= 60/.test(T.calcReplyText(q('15 في 4 كام')) || ''));

// وحدات: مثنى و«ونص/وربع»
ok('مترين = 200 سم', /2 متر = 200/.test(T.unitReplyText(q('مترين كام سم')) || ''));
ok('ساعتين = 120 دقيقة', /2 ساعة = 120/.test(T.unitReplyText(q('ساعتين كام دقيقة')) || ''));
ok('يومين = 48 ساعة', /2 يوم = 48/.test(T.unitReplyText(q('يومين كام ساعة')) || ''));
ok('3 ساعات ونص = 210 دقيقة', /3\.5 ساعة = 210/.test(T.unitReplyText(q('3 ساعات ونص كام دقيقة')) || ''));
ok('كيلو ونص = 1500 جرام', /1\.5 كيلوجرام = 1,500/.test(T.unitReplyText(q('كيلو ونص كام جرام')) || ''));
ok('ساعة ونص = 90 دقيقة', /1\.5 ساعة = 90/.test(T.unitReplyText(q('ساعة ونص كام دقيقة')) || ''));
ok('متر وربع = 125 سم', /1\.25 متر = 125/.test(T.unitReplyText(q('متر وربع كام سم')) || ''));

// تكامل دردشة: زكاة بالحروف محليًا، وهوية وعدد ثابتان
globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: 'رد عام' }] } }] });
const post = (body) => worker.fetch(new Request('https://x.test/api/chat', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
}), { GEMINI_API_KEY: 'test-key' });
let res = await post({ messages: q('زكاة تلاتة مليون جنيه كام') });
let data = await res.json();
ok('تكامل: زكاة تلاتة مليون رد محلي 75000', res.status === 200 && /75,000/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت مين ومين عملك؟') });
data = await res.json();
ok('الهوية حرفيًا', data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.', JSON.stringify(data).slice(0, 200));
res = await post({ messages: q('انت كام مساعد؟') });
data = await res.json();
ok('مساعد واحد بلا أرقام', /مساعد واحد/.test(data.reply || '') && !/\d/.test(data.reply || ''), JSON.stringify(data).slice(0, 200));

console.log(`\n${passed} passed`);
