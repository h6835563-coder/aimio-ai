// إصلاح توجيه الدردشة: الشاي/السياق/المرفق/عمق التفكير لا تخطف الأدوات،
// والأدوات الفورية ترد قبل D1، ورسائل الدخول/الحد تصل للعميل كما هي.
import worker, { __test } from '../src/worker.js';
import { readFileSync } from 'node:fs';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const q = (s) => [{ role: 'user', content: s }];

// فصل السياق
ok('strip سياق موثوق', __test.stripInjectedSuffix('اشرح الموضوع\n\n[سياق موثوق للاستخدام في الرد]\nخصم 20% على 500') === 'اشرح الموضوع');
ok('strip نص مرفق', __test.stripInjectedSuffix('لخص النص\n\n[نص مرفق]\nزكاة 100000') === 'لخص النص');
ok('strip عمق', __test.stripInjectedSuffix('احسب 5+3\n\n(فكّر بعمق وحلّل بخطوات واضحة قبل الخلاصة)') === 'احسب 5+3');
const routed = __test.routingMessages([
  { role: 'assistant', content: 'قبل' },
  { role: 'user', content: 'ازيك\n\n(فكّر بعمق وحلّل بخطوات واضحة قبل الخلاصة)' },
]);
ok('routing آخر رسالة فقط', routed[0].content === 'قبل' && routed[1].content === 'ازيك');
ok('attachedBlock يستخرج المرفق', __test.attachedBlockText(q('عد كلمات النص المرفق\n\n[نص مرفق]\nواحد اتنين تلاتة')) === 'واحد اتنين تلاتة');
ok('أداة نص تعد المرفق عند طلبه', /الكلمات: 3/.test(__test.textReplyText(q('عد كلمات النص المرفق\n\n[نص مرفق]\nواحد اتنين تلاتة')) || ''));

// شاي وهوية
for (const s of ['مين عمل الشاي؟', 'مين عملك الشاي؟', 'اشرح لي مين عمل التليفون', 'اسمك ايه يا محمد؟'])
  ok('بلا خطف هوية: ' + s, __test.isCreatorQuestion(q(s)) === false);
ok('هوية صحيحة', __test.isCreatorQuestion(q('مين عملك؟')) === true);

// تكامل: مزود محاكى، وقاعدة بيانات تنفجر لو لمستها الأدوات الفورية
let providerCalls = 0; let lastBody = '';
globalThis.fetch = async (url, opts = {}) => {
  providerCalls++; lastBody = String(opts.body || '');
  return Response.json({ candidates: [{ content: { parts: [{ text: 'رد من المسار العام على طلبك نفسه.' }] } }] });
};
const explodingDb = { prepare() { throw new Error('D1 touched'); } };
const env = { GEMINI_API_KEY: 'test-key', POLLINATIONS_ENABLED: 'false', DB: explodingDb };
const post = async (content, extraEnv = {}) => {
  const res = await worker.fetch(new Request('https://example.test/api/chat', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: q(content) }),
  }), { ...env, ...extraEnv }, {});
  return { status: res.status, data: await res.json() };
};

let r = await post('مين عملك؟\n\n[سياق موثوق للاستخدام في الرد]\nخصم 20% على 500');
ok('هوية فورية بلا D1 ولا مزود', r.status === 200 && r.data.reply === 'أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.' && r.data.usage === null && providerCalls === 0, JSON.stringify(r));
r = await post('احسب 5+3\n\n(فكّر بعمق وحلّل بخطوات واضحة قبل الخلاصة)');
ok('حساب عميق فوري بلا D1', r.status === 200 && /8/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));
r = await post('ازيك\n\n(فكّر بعمق وحلّل بخطوات واضحة قبل الخلاصة)');
ok('تحية عميقة فورية', r.status === 200 && /أهلًا/.test(r.data.reply) && providerCalls === 0, JSON.stringify(r));

r = await post('اشرح لي الموضوع\n\n[سياق موثوق للاستخدام في الرد]\nخصم 20% على 500 جنيه');
ok('سياق الخصم لا يخطف الشرح', r.status === 200 && r.data.reply === 'رد من المسار العام على طلبك نفسه.' && providerCalls === 1, JSON.stringify(r));
ok('السياق الكامل يصل للمزود', lastBody.includes('خصم 20%'));
r = await post('لخص النص\n\n[نص مرفق]\nزكاة 100000 وخصم 20% على 500');
ok('مرفق الزكاة لا يخطف التلخيص', r.status === 200 && r.data.reply === 'رد من المسار العام على طلبك نفسه.' && providerCalls === 2, JSON.stringify(r));
r = await post('مين عمل الشاي؟');
ok('شاي يروح للمسار العام لا الهوية', r.status === 200 && r.data.reply === 'رد من المسار العام على طلبك نفسه.' && providerCalls === 3, JSON.stringify(r));

// دخول مطلوب: DB فارغة السلوك (rate/session) بلا مستخدم
const emptyDb = { prepare() { return { bind() { return this; }, async first() { return null; }, async run() { return { success: true }; }, async all() { return { results: [] }; } }; } };
r = await post('اشرح لي الجاذبية', { DB: emptyDb, REQUIRE_LOGIN: 'true' });
ok('رسالة دخول 401 واضحة', r.status === 401 && /تسجل دخول/.test(r.data.error || ''), JSON.stringify(r));

// واجهة: مسح المرفق، إظهار 401/429، لا إعادة على fallback، رد محلي فوري
const ui = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
ok('واجهة تمسح النص المرفق بعد الالتقاط', ui.includes('const attachedAtSend=attachedText;attachedText=\'\';'));
ok('واجهة تظهر خطأ الدخول والحد', ui.includes('res.status===401') && ui.includes('res.status===429') && ui.includes('data.error'));
ok('واجهة لا تعيد fallback/demo', ui.includes('if(data&&(data.demo||data.fallback))return'));
ok('واجهة مهلة أقصر', ui.includes('attemptHist===minimal?12000:16000'));
ok('واجهة رد أداة محلي فوري', ui.includes('directLocal=!!local.reply&&!attachedForLocal'));
ok('هوية واجهة بلا خطف شاي', ui.includes('identityQ=/^(مين|من|منو|شكون)'));
ok('عام مكرر خارج السياق', ui.includes('أنا معاك، قولي طلبك في سطر واحد') && ui.includes('isFallbackText'));

console.log(`\ntest-chat-routing: ${pass}/${pass}`);
