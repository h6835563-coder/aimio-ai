import assert from 'node:assert';
import fs from 'node:fs';
import worker, { __test } from '../src/worker.js';
let passed = 0;
const ok = (n, c) => { assert(c, n); passed++; console.log('✓', n); };
const env = { POLLINATIONS_ENABLED: 'false', MEDIA_RETRY_DELAYS_MS: '0,0' };

// Same IP, far beyond burst: never a visible 429/limit message.
let chats = 0;
for (let i = 0; i < 35; i++) {
  const r = await worker.fetch(new Request('https://x.test/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.7' },
    body: JSON.stringify({ messages: [{ role: 'user', content: 'اشرح لي فكرة عامة عن التعلم' }] }),
  }), env, {});
  const d = await r.json();
  if (r.status === 200 && d.reply && !/طلبات كتير|وصلت لحد|مشغولة/.test(d.reply)) chats++;
}
ok('same-IP chat x35 no visible 429/limit', chats === 35);

// TTS exhaustion: internal device-fallback signal, no limit copy.
const tts = await worker.fetch(new Request('https://x.test/api/tts', {
  method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '198.51.100.8' },
  body: JSON.stringify({ text: 'مرحبا بالعالم' }),
}), env, {});
const ttsBody = await tts.text();
ok('tts exhaustion is device fallback, no limit copy',
  /device_fallback/.test(ttsBody) && !/طلبات صوت كتير|الصوت مش متاح/.test(ttsBody));

// Stale non-BYOK media job is revived as queued_retry, not terminal error.
const cfg = __test.config(env);
cfg.db = {
  prepare(sql) {
    return {
      bind() { return this; },
      async run() { return { meta: { changes: 1 } }; },
      async first() { return null; },
      async all() { return { results: [] }; },
    };
  },
};
const now = Date.now();
const revived = await __test.reconcileStaleMediaJob(cfg, {
  id: 'job-1', kind: 'image', prompt: 'قطة', status: 'running',
  created_at: now - 200000, updated_at: now - 200000, retry_count: 0, byok: 0,
}, now, null, null);
ok('stale media job revived queued_retry', revived.status === 'queued_retry' && revived.retry_count === 1);

// Source contracts: no false promise, internal job bypass, retries, Railway parity.
const workerSrc = fs.readFileSync(new URL('../src/worker.js', import.meta.url), 'utf8');
const serverSrc = fs.readFileSync(new URL('../../server.js', import.meta.url), 'utf8');
const indexSrc = fs.readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
ok('worker media retry loop', /queued_retry/.test(workerSrc) && /MEDIA_RETRY_DELAYS_MS/.test(workerSrc));
ok('worker internal job skips burst', /mediaJobByRequest\.has\(request\)/.test(workerSrc));
ok('no false high-quality promise without job', !/برسمها بجودة عالية، هتظهر هنا/.test(indexSrc));
ok('railway chat fallback 200', /reply: demoReply\(messages\), demo: false, fallback: true/.test(serverSrc));
ok('railway media jobs parity', /handleMediaJobCreate/.test(serverSrc) && /\/api\/media\/status/.test(serverSrc));
ok('railway no prompt image cache', !/imageCacheGet\(ctx\.prompt\)/.test(serverSrc));
ok('no visible burst copy', !/طلبات كتير في وقت قصير|طلبات وسائط كتير|طلبات صوت كتير/.test(workerSrc + serverSrc + indexSrc));

console.log(`unlimited-resilience: ${passed}/${passed}`);
