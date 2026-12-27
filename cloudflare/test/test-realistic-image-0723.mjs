import assert from 'node:assert';
import fs from 'node:fs';
const worker = await import('../src/worker.js');
const T = worker.__test;
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// «اعمل صورة بنت واقعية جدًا» (اختبار أحمد 2026-12-27): بالغة محتشمة،
// واقعية فوتوغرافية، بلا كرتون/أنمي — لا رفض أمان بسبب «girl».
const fb = T.mediaFallbackEnglish('اعمل صورة بنت واقعية جدًا', 'image');
ok(/adult young woman/.test(fb), 'bint -> adult young woman: ' + fb);
ok(!/\bgirl\b/.test(fb), 'no girl word');
ok(/photorealistic/.test(fb), 'photoreal style kept');
const en = T.enrichImagePrompt(fb, { style: 'photoreal' });
ok(/adult person, modest elegant clothing/.test(en), 'adult modest enrich');
ok(/ultra photorealistic/.test(en) && /natural skin texture/.test(en), 'photoreal enrich');
ok(/no cartoon, no anime, no illustration/.test(en), 'no cartoon/anime');

// 402 من المسار المجاني = انتظر دورك (45 ثانية/شبكة) لا تعذّر نهائي.
ok(T.classicImageRetryDelayMs({ retryAfterSec: 28 }) === 30000, 'retry-after honored');
ok(T.classicImageRetryDelayMs({}) === 47000, 'default 45s + buffer');
ok(T.classicImageRetryDelayMs({ retryAfterSec: 9999 }) === 57000, 'retry delay capped');

// مصدر الـworker: إعادة محاولة داخل المسار المجاني، وفشل السباق يكمل
// جولات متسلسلة بانتظار 55 ثانية، وتأخيرات مهمة الخلفية أطول من الدور.
const src = fs.readFileSync(new URL('../src/worker.js', import.meta.url), 'utf8');
// 0757: الانتظار يُجدول في D1 بدل النوم داخل waitUntil (كان يقتل المهمة).
ok(/maxAttempts = 2/.test(src), 'classic direct retries capped 2x');
ok(/ctx\.mediaJobId \? 0 : 55000, ctx\.mediaJobId \? 1 : 2/.test(src), 'job mode single no-sleep classic');
ok(!/فشل السباق[\s\S]{0,200}mediaProviderError/.test(src), 'race failure falls through');
ok(/raceRuns = providerRuns\.filter/.test(src), 'classic excluded from race');
ok(/queueWait/.test(src) && /next_attempt_at/.test(src), 'queue wait scheduled in D1');

console.log(`test-realistic-image-0723: ${n}/${n} passed`);
