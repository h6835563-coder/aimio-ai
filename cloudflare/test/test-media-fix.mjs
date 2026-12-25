// إصلاح الوسائط 2026-12-25: حدود يومية أوسع، ترجمة برومبت القطة،
// وفشل فيديو فوري صادق بدل وظيفة وهمية.
import assert from 'node:assert';
import worker, { __test } from '../src/worker.js';

let passed = 0;
const ok = (name, cond) => { assert(cond, name); passed++; console.log('✓', name); };

const cfg = __test.config({});
ok('حد الصور اليومي 10', cfg.imageDailyLimit === 10);
ok('حد الفيديو اليومي 5', cfg.videoDailyLimit === 5);

const en = __test.mediaFallbackEnglish('ارسم قطة برتقالية', 'image');
ok('برومبت القطة إنجليزي وفيه cat', /cat/.test(en) && !/[\u0600-\u06FF]/.test(en));
const neg = __test.mediaNegativeConstraints('ارسم قطة', en);
ok('قيود لا بشر مع القطة', /No people/.test(neg));

// فيديو بلا أي مسار متاح (لا مفاتيح): رد فوري 502 لا 202 وهمي.
// D1 وهمي بسيط يكفي لمسارات الحصة والوظيفة.
const db = {
  prepare(sql) {
    return {
      bind() { return this; },
      async first() { return null; },
      async run() { return {}; },
      async all() { return { results: [] }; },
    };
  },
  async batch() { return []; },
};
const res = await worker.fetch(new Request('https://x.test/api/video', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ prompt: 'اعمل فيديو عن قطة بتلعب' }),
}), { DB: db });
const data = await res.json().catch(() => ({}));
// بلا مفاتيح أصلًا يرفض التحقق الفوري بـ503 قبل إنشاء أي مهمة؛
// لا 202 وهمي، والعميل يعرض الخطأ/البديل المحلي فورًا.
ok('فيديو بلا مسار: رفض فوري صادق بلا مهمة وهمية',
  res.status === 503 && !data.jobId && Boolean(data.error));

console.log(`media-fix: ${passed}/${passed}`);
