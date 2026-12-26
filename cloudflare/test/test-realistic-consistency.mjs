import assert from 'node:assert';
import fs from 'node:fs';
const worker = await import('../src/worker.js');
const T = worker.__test;
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// قفل هوية صارم لكل أسلوب
for (const st of ['photoreal', 'anime', 'stickman']) {
  const p = T.enrichImagePrompt('a girl with red hair — نفس الموضوع والشخصية بالضبط', { style: st, iterative: true });
  ok(/IDENTITY LOCK/.test(p), st + ' identity lock');
  ok(/same identity, face/.test(p) && /clothing/.test(p) && /pose/.test(p), st + ' preserve traits');
  ok(/Do not invent a different person/.test(p), st + ' no different person');
}
ok(/no cartoon, no anime/.test(T.enrichImagePrompt('x نفس الموضوع والشخصية', { style: 'photoreal' })), 'photoreal bans cartoon');
ok(/no photorealism/.test(T.enrichImagePrompt('x نفس الموضوع والشخصية', { style: 'anime' })), 'anime bans photoreal');
ok(/stickman of that same character/.test(T.enrichImagePrompt('x نفس الموضوع والشخصية', { style: 'stickman' })), 'stickman same character');
ok(!/IDENTITY LOCK/.test(T.enrichImagePrompt('a cat', { style: 'photoreal' })), 'fresh image no lock');

// فيديو: قفل زمني + مرجع شخصية
const v = T.enrichVideoPrompt('فتاة — نفس الموضوع والشخصية بالضبط', { genre: 'realistic', iterative: true, referenceCharacter: 'girl, red hair, blue dress' });
ok(/TEMPORAL IDENTITY LOCK/.test(v) && /every frame/.test(v), 'video temporal lock');
ok(/character reference \(keep exactly\): girl, red hair/.test(v), 'video character reference');
const vs = T.sanitizeVideoOptions({ iterative: true, referenceCharacter: 'x'.repeat(400) });
ok(vs.iterative === true && vs.referenceCharacter.length === 300, 'video options sanitize');
ok(T.sanitizeImageOptions({ style: 'anime', iterative: true }).iterative === true, 'image options sanitize');

// العميل: مرجع لكل محادثة ويُرسل فعليًا عند التحويل، بلا fallback كرتوني للواقعي
const html = fs.readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const core = fs.readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');
ok(html === core, 'index=core');
ok(html.includes('aimoLastMediaByChat'), 'per-chat last media');
ok(html.includes('mediaBody.imageDataUrl=iterativeCtx.refDataUrl'), 'reference image sent on transform');
ok(html.includes("imgOptions.editMode='style'"), 'style edit mode');
ok(html.includes('mediaBody.videoOptions.referenceCharacter'), 'video reference sent');
ok(html.includes('saveLastMedia(kind,prompt,styleOf(prompt),mediaBody.chatId,data.jobId,sd.image&&sd.image.dataUrl)'), 'result saved as reference');
ok(/noSvgStyle\(prompt\)/.test(html) && html.includes("st==='photoreal'||st==='anime'||st==='stickman'"), 'no cartoon svg fallback for strict styles');

console.log(`realistic-consistency ${n}/${n}`);
