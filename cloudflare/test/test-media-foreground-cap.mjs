// فحوص اصطناعية محلية: سقف الانتظار الظاهر للوسائط 8 ثوانٍ (P1-9).
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const page = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const core = readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../../public/sw.js', import.meta.url), 'utf8');
assert.equal(page, core, 'index/core identical');
let n = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); n++; };

// دالة السقف نفسها
const start = page.indexOf('const MEDIA_FOREGROUND_MS');
const end = page.indexOf('async function aimioMedia');
assert.ok(start > 0 && end > start, 'helper present'); n++;
const { MEDIA_FOREGROUND_MS, mediaForegroundLeftMs } = new Function(
  page.slice(start, end) + '\nreturn { MEDIA_FOREGROUND_MS, mediaForegroundLeftMs };')();
assert.equal(MEDIA_FOREGROUND_MS, 8000); n++;
assert.equal(mediaForegroundLeftMs(1000, 1000), 8000); n++;
assert.equal(mediaForegroundLeftMs(1000, 5000), 4000); n++;
assert.equal(mediaForegroundLeftMs(1000, 9000), 0); n++;
assert.equal(mediaForegroundLeftMs(1000, 60000), 0); n++;

// لا جولات 10/20 ثانية ولا انتظار نواة 60 ثانية في مسار الوسائط
ok(!page.includes('pollRounds'), 'no 20/40 poll rounds');
ok(page.includes('const fgDeadline=mediaT0+MEDIA_FOREGROUND_MS'), 'deadline from request start');
ok(page.includes('while(Date.now()<fgDeadline)'), 'poll bounded by deadline');
ok(!page.includes('setTimeout(r,60000)'), 'no 60s core wait');
ok(page.includes('bgJob?3000:8000'), 'fallback core wait capped');

// طلب وسائط صريح لا يضيع لو النواة لسه بتحمّل: يروح للخادم مباشرة
ok(page.includes('local=wantVideo?{video:{title:msg}}:{mediaPrompt:msg}'),
  'explicit media request reaches server without core');

// الهوية والتصميم كما هما، وكاش PWA اترفع
ok(page.includes('أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.'), 'identity intact');
ok(!page.includes('المشروع'), 'no projects wording');
ok(sw.includes('aimo-pwa-v12'), 'sw cache bumped');

console.log(`test-media-foreground-cap: ${n}/${n} PASS`);
