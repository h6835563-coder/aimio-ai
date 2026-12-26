// فحوص اصطناعية محلية: تكرار الوسائط لا يخطف الدردشة العادية.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const page = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const core = readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');
assert.equal(page, core, 'index/core identical');

const start = page.indexOf('function mediaSubjectOf');
const end = page.indexOf('function noSvgStyle');
assert.ok(start > 0 && end > start, 'helpers present');
const store = new Map();
const localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
};
const fns = new Function('localStorage', page.slice(start, end) +
  '\nreturn { mediaSubjectOf, lastMediaCtx, saveLastMedia, isIterativeMediaRequest };')(localStorage);

let n = 0;
const check = (msg, want) => { assert.equal(fns.isIterativeMediaRequest(msg), want, msg); n++; };

// دردشة عادية كانت تُخطف قبل الإصلاح
for (const m of ['اشرح أكثر', 'عايز كمان مثال', 'عدل الجملة دي نحويا',
  'الفيلم ده واقعي جدا', 'اشرح لي الأنمي', 'كمان سؤال من فضلك',
  'الصورة دي حلوة أوي', 'مش عايزها واقعية', 'بلاش تخليها أنمي',
  'اعمل صورة قطة واقعية', 'لخص النص ده أكثر']) check(m, false);

// تكرار صريح على نفس الموضوع
for (const m of ['خليها واقعية', 'حوّلها أنمي', 'غيرها ستيك مان',
  'نفسها بس كرتون', 'نفس الصورة واقعية', 'غيّر الأسلوب لأنمي',
  'خلي الصورة واقعية أكثر', 'اعملها ثلاثي الأبعاد', 'واقعي', 'أنمي',
  'كمان واحدة زيها', 'عدّلها وخليها واقعية']) check(m, true);

// سياق لكل دردشة + انتهاء + موضوع بلا تراكم
fns.saveLastMedia('image', 'قطة سوداء — نفس الموضوع والشخصية بالضبط، حوّل الأسلوب إلى أنمي', 'anime', 'chat-1', 'job-1'); n++;
assert.equal(fns.lastMediaCtx('chat-1').subject, 'قطة سوداء'); n++;
assert.equal(fns.lastMediaCtx('chat-1').jobId, 'job-1'); n++;
assert.equal(fns.lastMediaCtx('chat-2'), null, 'no cross-chat context'); n++;
store.set('aimoLastMedia', JSON.stringify({ kind: 'image', prompt: 'قطة', at: Date.now() })); n++;
assert.equal(fns.lastMediaCtx('chat-1').subject, 'قطة سوداء', 'per-chat context survives legacy key'); n++;
store.set('aimoLastMediaByChat', JSON.stringify({ 'chat-1': { kind: 'image', prompt: 'قطة', chatId: 'chat-1', at: Date.now() - 90000000 } })); store.set('aimoLastMedia', JSON.stringify({ kind: 'image', prompt: 'قطة', chatId: 'chat-1', at: Date.now() - 90000000 })); n++;
assert.equal(fns.lastMediaCtx('chat-1'), null, 'expired context rejected'); n++;

// الحفظ بعد قبول المهمة فقط، لا قبل الإرسال
assert.ok(!page.includes("saveLastMedia(kind,prompt,styleOf(prompt));\nif(kind==='image')"), 'no pre-send save'); n++;
assert.ok(page.includes('saveLastMedia(kind,prompt,styleOf(prompt),mediaBody.chatId,data.jobId)'), 'save on accepted job'); n++;
assert.ok(page.includes('const iterative=!!lastCtx&&isIterativeMediaRequest(msg);'), 'onsubmit uses guard'); n++;

console.log(`test-iterative-media: ${n}/${n} PASS`);
