// محاكاة محلية للـWorker: D1 حقيقية عبر node:sqlite + fetch وهمي للمزودين.
// التشغيل: node test/simulate.mjs  (بدون نشر وبدون أي مفاتيح حقيقية)
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../src/worker.js';

let passed = 0;
function check(name, cond, extra = '') {
  if (!cond) throw new Error(`FAIL: ${name} ${extra}`);
  passed += 1;
  console.log('ok -', name);
}

/* ---- D1 shim فوق SQLite في الذاكرة (نفس SQL الحقيقي) ---- */
class Stmt {
  constructor(db, sql, params = []) { this.db = db; this.sql = sql; this.params = params; }
  bind(...params) { return new Stmt(this.db, this.sql, params); }
  async first() { return this.db.prepare(this.sql).get(...this.params) ?? null; }
  async run() { this.db.prepare(this.sql).run(...this.params); return { success: true }; }
  async all() { return { results: this.db.prepare(this.sql).all(...this.params) }; }
}
const sqlite = new DatabaseSync(':memory:');
sqlite.exec(readFileSync(new URL('../migrations/0001_init.sql', import.meta.url), 'utf8'));
const DB = {
  prepare: (sql) => new Stmt(sqlite, sql),
  batch: async (stmts) => { for (const s of stmts) await s.run(); return []; },
};

/* ---- fetch وهمي ---- */
const realFetch = globalThis.fetch;
let chatMode = 'race'; // race | fail429
let lastVideoPrompt = '';
let ttsRequests = 0;
let imagePrompts = [];
let imageSeeds = [];
let verifyCalls = 0;
let agnesPrompt = '';
function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    if (signal) signal.addEventListener('abort', () => {
      clearTimeout(t);
      reject(Object.assign(new Error('aborted'), { name: 'AbortError' }));
    }, { once: true });
  });
}
globalThis.fetch = async (url, options = {}) => {
  const u = String(url);
  if (u.startsWith('https://oauth2.googleapis.com/tokeninfo')) {
    const cred = decodeURIComponent(u.split('id_token=')[1] || '');
    const sub = cred === 'cred-user-2' ? '222' : '111';
    return Response.json({
      aud: 'test-client-id', iss: 'https://accounts.google.com',
      exp: String(Math.floor(Date.now() / 1000) + 3600),
      email_verified: 'true', sub, email: `user${sub}@example.com`, name: 'مستخدم تجريبي',
    });
  }
  if (u.includes('-tts') && u.includes(':generateContent')) {
    ttsRequests += 1;
    const body = JSON.parse(options.body || '{}');
    if (!JSON.stringify(body).includes('بحر هادي')) throw new Error('tts narration missing topic');
    const pcm = Buffer.alloc(4800);
    return Response.json({ candidates: [{ content: { parts: [{
      inlineData: { mimeType: 'audio/L16;codec=pcm;rate=24000', data: pcm.toString('base64') },
    }] } }] });
  }
  if (u.includes('gemini-2.5-flash-image:generateContent')) {
    return new Response('paid only', { status: 403 });
  }
  if (u.includes('/chat/completions') || u.includes(':generateContent')) {
    if (chatMode === 'fail429') return new Response('busy', { status: 429 });
    if (u.includes('api.groq.com')) {
      await delay(300, options.signal);
      return Response.json({ choices: [{ message: { content: 'رد بطيء' } }] });
    }
    await delay(20, options.signal);
    // Gemini بالنقطة الأصلية generateContent
    if (u.includes('generativelanguage.googleapis.com')) {
      if (!u.includes('/models/gemini-3.5-flash-lite:generateContent')) throw new Error('bad gemini url: ' + u);
      if (!options.headers || !options.headers['x-goog-api-key']) throw new Error('missing x-goog-api-key');
      const bodyText = String(options.body || '');
      if (bodyText.includes('Translate this Arabic media request')) {
        const isCat = bodyText.includes('قطة');
        return Response.json({ candidates: [{ content: { role: 'model', parts: [{ text: isCat
          ? 'A cute cat sitting in a sunny garden, centered main subject, photorealistic'
          : 'A calm sea at sunset, cinematic wide shot, gentle waves' }] } }] });
      }
      if (bodyText.includes('Inspect this generated image strictly')) {
        verifyCalls += 1;
        return Response.json({ candidates: [{ content: { role: 'model', parts: [{ text: verifyCalls === 1
          ? '{"match":false,"seen":"a girl, no cat"}'
          : '{"match":true,"seen":"a cute cat in a garden"}' }] } }] });
      }
      return Response.json({ candidates: [{ content: { role: 'model', parts: [{ text: chatMode==='identity'?'***أنا AIMO AI، أنشأني أحمد حمو***':'***رد سريع***' }] } }] });
    }
    return Response.json({ choices: [{ message: { content: 'رد سريع' } }] });
  }
  if (u.startsWith('https://image.pollinations.ai/')) {
    const parsed = new URL(u);
    imagePrompts.push(decodeURIComponent(parsed.pathname.replace('/prompt/', '')));
    imageSeeds.push(parsed.searchParams.get('seed'));
    return new Response(new Uint8Array([0xff, 0xd8, 0xff, 0xe0, imagePrompts.length, 2, 3]),
      { headers: { 'Content-Type': 'image/jpeg' } });
  }
  if (u === 'https://apihub.agnes-ai.com/v1/videos') {
    const body = JSON.parse(options.body || '{}');
    agnesPrompt = body.prompt || '';
    if (body.model !== 'agnes-video-2.5-flash' || body.mode !== 'text' || body.size !== '720P') {
      throw new Error('bad agnes video body');
    }
    lastVideoPrompt = agnesPrompt;
    return Response.json({ video_id: 'agnes-job-1', status: 'queued' });
  }
  if (u.startsWith('https://apihub.agnes-ai.com/agnesapi?')) {
    return Response.json({ status: 'completed', url: 'https://cdn.example.test/aimio.mp4' });
  }
  if (u === 'https://cdn.example.test/aimio.mp4') {
    return new Response(new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112, 105, 115, 111, 109]),
      { headers: { 'Content-Type': 'video/mp4' } });
  }
  if (u.startsWith('https://gen.pollinations.ai/video/')) {
    lastVideoPrompt = decodeURIComponent(u.slice('https://gen.pollinations.ai/video/'.length).split('?')[0]);
    return Response.json({ id: 'provider-job-1' }, { status: 202 });
  }
  if (u === 'https://gen.pollinations.ai/v1/jobs/provider-job-1') {
    return Response.json({ status: 'succeeded' });
  }
  if (u === 'https://gen.pollinations.ai/v1/jobs/provider-job-1/result') {
    return new Response(new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112]),
      { headers: { 'Content-Type': 'video/mp4' } });
  }
  throw new Error('unexpected fetch: ' + u);
};

const env = {
  DB,
  ASSETS: { fetch: async () => new Response('<html>AIMO</html>', { headers: { 'Content-Type': 'text/html' } }) },
  APP_NAME: 'AIMO AI',
  CREATOR_NAME: 'أحمد حمو',
  SESSION_SECRET: 'test-secret-not-real',
  GOOGLE_CLIENT_ID: 'test-client-id',
  REQUIRE_LOGIN: 'false',
  FREE_DAILY_LIMIT: '30',
  GROQ_API_KEY: 'fake-groq-key',
  GROQ_MODEL: 'fake-model',
  GEMINI_API_KEY: 'fake-gemini-key',
  POLLINATIONS_ENABLED: 'true',
  POLLINATIONS_INTERVAL_MS: '10',
};
const call = (path, options = {}) =>
  worker.fetch(new Request('https://aimio.example.workers.dev' + path, options), env);
const postJson = (path, body, headers = {}) => call(path, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...headers },
  body: JSON.stringify(body),
});

// الأصول الثابتة
{
  const res = await call('/');
  check('static asset delegation', res.status === 200 && (await res.text()).includes('AIMO'));
}
// config بلا تسريب مفاتيح
{
  const res = await call('/api/config');
  const text = await res.text();
  const cfg = JSON.parse(text);
  check('config ok', res.status === 200 && cfg.appName === 'AIMO AI' && cfg.googleClientId === 'test-client-id');
  check('config leaks no keys', !text.includes('fake-groq-key') && !text.includes('fake-gemini-key') && !text.includes('test-secret'));
  check('config media ready', cfg.media.enabled === true && cfg.media.imageReady === true);
}
// سؤال الصانع فوري للضيف
{
  const res = await postJson('/api/chat', { messages: [{ role: 'user', content: 'من مخترعك؟' }] });
  const data = await res.json();
  check('creator instant answer', data.reply === 'أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى.');
}
// النموذج الأول أولًا ثم البدائل
{
  const started = Date.now();
  const res = await postJson('/api/chat', { messages: [{ role: 'user', content: 'ما عاصمة مصر؟' }] });
  const data = await res.json();
  check('gemini first reply clean', data.reply === 'رد سريع' && Date.now() - started < 250,
    JSON.stringify(data));
}
{
  chatMode='identity';
  const res=await postJson('/api/chat',{messages:[{role:'user',content:'كلمني عن نفسك'}]});
  const data=await res.json();
  check('wrong creator name guarded',data.reply==='أنا AIMO AI، أنشأني وطوّرني أحمد مصطفى.',data.reply);
  chatMode='race';
}
// الضيف لا مزامنة له
{
  const res = await call('/api/state');
  check('guest state 401', res.status === 401);
  const me = await (await call('/api/me')).json();
  check('guest me null', me.user === null);
}
// تسجيل جوجل + حفظ الحالة + خروج + دخول تاني
let cookie = '';
{
  const res = await postJson('/api/auth/google', { credential: 'cred-user-1' });
  const data = await res.json();
  cookie = (res.headers.get('set-cookie') || '').split(';')[0];
  check('google auth + cookie', res.status === 200 && data.user.email === 'user111@example.com' && cookie.startsWith('aimio_session='));
  const state = {
    conversations: [{ id: 'c1', title: 'تجربة', messages: [{ role: 'user', content: 'سلام' }] }],
    activeId: 'c1', memory: 'بيحب القهوة',
    settings: { assistantName: '', persona: '', userName: 'أحمد', theme: 'dark' }, profile:{name:'أحمد'}, tasks:[{id:'t1',text:'مهمة',due:null,done:false}], projects:[{id:'p1',name:'مشروع',notes:[{id:'n1',text:'ملاحظة'}]}], files:[] ,
  };
  const put = await call('/api/state', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ state }),
  });
  check('state PUT', put.status === 200);
  const out = await postJson('/api/auth/logout', {}, { Cookie: cookie });
  check('logout ok', out.status === 200);
  const res2 = await postJson('/api/auth/google', { credential: 'cred-user-1' });
  const cookie2 = (res2.headers.get('set-cookie') || '').split(';')[0];
  const got = await (await call('/api/state', { headers: { Cookie: cookie2 } })).json();
  check('state survives logout/login', got.state.memory === 'بيحب القهوة' &&
    got.state.conversations[0].title === 'تجربة' && got.state.settings.theme === 'dark' && got.state.tasks[0].text==='مهمة' && got.state.projects[0].notes[0].text==='ملاحظة');
  cookie = cookie2;
  // عزل مستخدم تاني
  const res3 = await postJson('/api/auth/google', { credential: 'cred-user-2' });
  const cookie3 = (res3.headers.get('set-cookie') || '').split(';')[0];
  const got3 = await (await call('/api/state', { headers: { Cookie: cookie3 } })).json();
  check('second user isolated', got3.state === null);
}
// الحد اليومي + سؤال الصانع لا يخصم
{
  env.FREE_DAILY_LIMIT = '2';
  env.GROQ_API_KEY = '';
  const headers = { Cookie: cookie };
  await postJson('/api/chat', { messages: [{ role: 'user', content: 'مين عملك؟' }] }, headers);
  const r1 = await postJson('/api/chat', { messages: [{ role: 'user', content: 'سؤال ١' }] }, headers);
  const r2 = await postJson('/api/chat', { messages: [{ role: 'user', content: 'سؤال ٢' }] }, headers);
  const r3 = await postJson('/api/chat', { messages: [{ role: 'user', content: 'سؤال ٣' }] }, headers);
  check('daily limit enforced after 2', r1.status === 200 && r2.status === 200 && r3.status === 429);
  env.FREE_DAILY_LIMIT = '30';
}
// رسالة الانتظار بلا أرقام ولا أسماء مزودين
{
  chatMode = 'fail429';
  env.POLLINATIONS_ENABLED = 'false';
  const res = await postJson('/api/chat', { messages: [{ role: 'user', content: 'سؤال' }] });
  const data = await res.json();
  check('busy fallback reply clean', res.status === 200 && data.fallback === true &&
    typeof data.reply === 'string' && data.reply.includes('وصلتني رسالتك') &&
    !/النت مش متاح|groq|gemini|pollinations|استنى \d/i.test(data.reply), data.reply);
  chatMode = 'race';
  env.POLLINATIONS_ENABLED = 'true';
  env.GROQ_API_KEY = 'fake-groq-key';
}
// صورة: ترجمة إنجليزية + بذرة جديدة + تحقق يرفض فتاة ثم يقبل قطة + لا كاش
{
  const res = await postJson('/api/image', { prompt: 'اعمل صورة قطة لطيفة', chatId: 'c1' });
  const started = await res.json();
  check('image background job accepted fast', res.status === 202 && started.background === true && Boolean(started.jobId));
  let data = null;
  for (let i = 0; i < 50; i++) { data = await (await call('/api/media/status?id=' + started.jobId)).json(); if (data.status === 'done' || data.status === 'error') break; await delay(100); }
  check('verified cat image after mismatch retry', data.status === 'done' && data.verified === true &&
    data.image.dataUrl.startsWith('data:image/jpeg;base64,'), JSON.stringify(data));
  check('image prompt translated to English cat', imagePrompts.length === 2 &&
    imagePrompts.every((x) => /cat/i.test(x) && !/[\u0600-\u06FF]/.test(x) && /No people/i.test(x)),
    JSON.stringify(imagePrompts));
  check('image retry uses new seed', imageSeeds.length === 2 && imageSeeds[0] !== imageSeeds[1]);
  check('image not served from cache', data.cached !== true && verifyCalls === 2);
}
// فيديو بوظيفة غير متزامنة + استطلاع
{
  env.AGNES_API_KEY = 'fake-agnes-key';
  const res = await postJson('/api/video', { prompt: 'بحر هادي', chatId: 'c1' });
  const data = await res.json();
  check('video job created', res.status === 202 && data.background === true && Boolean(data.jobId));
  let status = null;
  for (let i = 0; i < 100; i++) { status = await (await call('/api/media/status?id=' + data.jobId)).json(); if (status.status === 'done' || status.status === 'error') break; await delay(100); }
  check('video job done with dataUrl', status.status === 'done' &&
    status.video.dataUrl.startsWith('data:video/mp4;base64,'));
  check('video prompt English and explicitly requests audio', /calm sea/i.test(lastVideoPrompt) && /must NOT be silent/i.test(lastVideoPrompt) &&
    lastVideoPrompt.includes('Arabic voiceover'));
  check('video returns Arabic narration audio', status.hasAudio === true &&
    status.audio.dataUrl.startsWith('data:audio/wav;base64,') &&
    status.audio.narration.includes('بحر هادي') && ttsRequests >= 1);
  const again = await (await call('/api/media/status?id=' + data.jobId)).json();
  const jobs = await (await call('/api/media/jobs?chatId=c1')).json();
  check('background jobs listed for chat', jobs.jobs.length >= 2 && jobs.jobs.every((j) => j.chatId === 'c1'));
  check('video result re-readable with audio', again.status === 'done' && again.hasAudio === true);
  delete env.AGNES_API_KEY;
}
// تنظيف مجدول لا ينفجر
{
  await worker.scheduled({}, env);
  check('scheduled cleanup runs', true);
}

globalThis.fetch = realFetch;
console.log(`\nALL ${passed} CHECKS PASSED`);
