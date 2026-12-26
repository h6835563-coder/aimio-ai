// خطف «جدول كالستانكس متوسط 4 أيام»: متوسط مستوى لياقة لا متوسط
// حسابي. اللياقة تسبق الإحصاء في سياق تمرين، والإحصاء الصريح يفضل.
import worker, { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];

// وحدة: إحصاء لا يخطف مستوى التمرين، ولياقة ترد بالجدول
ok('إحصاء null لجدول كالستانكس متوسط', __test.statsReplyText(q('جدول كالستانكس متوسط 4 أيام')) === null);
ok('إحصاء null لبرنامج جيم متوسط', __test.statsReplyText(q('برنامج جيم متوسط 4 أيام')) === null);
const cali = __test.fitnessReplyText(q('جدول كالستانكس متوسط 4 أيام'));
ok('لياقة جدول دفع سحب رجلين كور', cali && cali.includes('يوم دفع') && cali.includes('يوم سحب') && cali.includes('يوم رجلين') && cali.includes('يوم كور') && !cali.includes('ابعت لي الأرقام'), cali);
ok('إحصاء صريح متوسط الأرقام', (__test.statsReplyText(q('متوسط الأرقام 4 و8 و12')) || '').includes('= 8'));
ok('إحصاء صريح مع كلمة تمرين', (__test.statsReplyText(q('احسب متوسط عدات التمرين 10 و12 و14')) || '').includes('= 12'));

// راوتر كامل: مزود محاكى وقاعدة تنفجر لو لمستها الأدوات الفورية
let providerCalls = 0;
globalThis.fetch = async () => {
  providerCalls++;
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام.' }] } }] });
};
const env = { GEMINI_API_KEY: 'test', DB: { prepare() { throw new Error('D1 touched'); } } };
const post = async (content) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), env, {});
  return { status: res.status, data: await res.json() };
};

let r = await post('جدول كالستانكس متوسط 4 أيام');
ok('راوتر: جدول كالستانكس متوسط لا إحصاء', r.status === 200 && r.data.reply.includes('جدول كالستانكس متوسط') && r.data.reply.includes('يوم دفع') && !r.data.reply.includes('ابعت لي الأرقام') && providerCalls === 0, JSON.stringify(r));
r = await post('برنامج كالستانكس متوسط 4 أيام');
ok('راوتر: برنامج كالستانكس متوسط', r.status === 200 && r.data.reply.includes('يوم سحب') && providerCalls === 0, JSON.stringify(r));
r = await post('برنامج جيم متوسط 4 أيام');
ok('راوتر: برنامج جيم متوسط', r.status === 200 && r.data.reply.includes('لمستوى متوسط') && !r.data.reply.includes('ابعت لي الأرقام') && providerCalls === 0, JSON.stringify(r));
r = await post('جدول تمرين متوسط في البيت');
ok('راوتر: جدول تمرين بيت متوسط', r.status === 200 && r.data.reply.includes('في البيت لمستوى متوسط') && providerCalls === 0, JSON.stringify(r));
r = await post('متوسط الأرقام 4 و8 و12');
ok('راوتر: متوسط الأرقام يفضل إحصاء', r.status === 200 && r.data.reply.includes('المتوسط الحسابي') && r.data.reply.includes('= 8') && providerCalls === 0, JSON.stringify(r));
r = await post('احسب المتوسط 10 20 30');
ok('راوتر: احسب المتوسط', r.status === 200 && r.data.reply.includes('= 20') && providerCalls === 0, JSON.stringify(r));
r = await post('احسب متوسط عدات التمرين 10 و12 و14');
ok('راوتر: إحصاء صريح بسياق تمرين لا لياقة', r.status === 200 && r.data.reply.includes('= 12') && !r.data.reply.includes('جدول') && providerCalls === 0, JSON.stringify(r));
r = await post('متوسط مرجح: 80 بوزن 3 و90 بوزن 1');
ok('راوتر: متوسط مرجح', r.status === 200 && r.data.reply.includes('82.5') && providerCalls === 0, JSON.stringify(r));
r = await post('الوسيط للأرقام 3 1 2');
ok('راوتر: وسيط', r.status === 200 && r.data.reply.includes('الوسيط = 2') && providerCalls === 0, JSON.stringify(r));
r = await post('انت مين؟');
ok('راوتر: هوية حرفية', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && providerCalls === 0, JSON.stringify(r));
r = await post('إيه عاصمة فرنسا؟');
ok('راوتر: عام يروح للمسار العام', r.status === 200 && r.data.reply === 'رد من المسار العام.' && providerCalls === 1, JSON.stringify(r));

console.log('\nCALI-STATS-HIJACK ' + pass + '/' + pass + ' passed');
