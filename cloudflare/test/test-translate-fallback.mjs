import { __test as T } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};

// قبول الترجمة: إنجليزية كافية فقط
ok('accept english', T.acceptTranslatedPrompt('three red cats playing on a beach') !== '');
ok('reject arabic reply', T.acceptTranslatedPrompt('ثلاث قطط حمراء تلعب على الشاطئ') === '');
ok('reject too short', T.acceptTranslatedPrompt('cat') === '');

const calls = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (url) => {
  calls.push(String(url));
  if (String(url).includes('generativelanguage')) {
    return new Response('busy', { status: 503 });
  }
  if (String(url).includes('backup.example')) {
    return new Response(JSON.stringify({
      choices: [{ message: { content: 'three red cats playing on a beach at sunset, no people' } }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
  return new Response('nope', { status: 500 });
};

const cfg = {
  geminiKey: 'test-key', geminiTextModel: 'test-model',
  providers: [
    { id: 'openai', baseUrl: 'https://paid.example/v1', apiKey: 'k', model: 'm' },
    { id: 'groq', baseUrl: 'https://backup.example/v1', apiKey: 'k', model: 'm' },
  ],
};
const out = await T.translateMediaPrompt(cfg, 'ثلاث قطط حمراء بتلعب على الشاطئ بدون ناس', 'image');
ok('backup translation used after first route fails', /three red cats/.test(out), out);
ok('negation constraint kept', /No people/.test(out), out);
ok('paid provider not touched for translation', !calls.some((u) => u.includes('paid.example')), calls.join(','));

// بلا أي مسار: القاموس الاحتياطي كما هو
globalThis.fetch = async () => new Response('down', { status: 500 });
const dict = await T.translateMediaPrompt(
  { geminiKey: '', geminiTextModel: '', providers: [] }, 'قطة بدون بنت', 'image');
ok('dictionary fallback still works', /cat/.test(dict) && /No people/.test(dict), dict);

// وصف إنجليزي أصلًا: لا نداء ترجمة
let fetched = false;
globalThis.fetch = async () => { fetched = true; return new Response('{}', { status: 200 }); };
await T.translateMediaPrompt(cfg, 'a red cat on a beach', 'image');
ok('english prompt skips translation calls', fetched === false);

globalThis.fetch = realFetch;
console.log(`\n${pass}/${pass} passed`);
