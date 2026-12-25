import { __test as T } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};

// كل بُعد مطلوب لازم يتحول لمقاس مدعوم فعليًا، لا أبعاد حرة مرفوضة
const GPT = ['1024x1024', '1536x1024', '1024x1536'];
for (const aspect of Object.keys(T.IMAGE_ASPECTS)) {
  const s = T.openaiImageSize({ aspect }, 'gpt-image-1');
  ok(`gpt-image-1 ${aspect} مدعوم`, GPT.includes(s), s);
}
ok('square مربع', T.openaiImageSize({ aspect: 'square' }, 'gpt-image-1') === '1024x1024');
ok('wide أفقي', T.openaiImageSize({ aspect: 'wide' }, 'gpt-image-1') === '1536x1024');
ok('banner أفقي لا 1536x658', T.openaiImageSize({ aspect: 'banner' }, 'gpt-image-1') === '1536x1024');
ok('story رأسي', T.openaiImageSize({ aspect: 'story' }, 'gpt-image-1') === '1024x1536');
ok('a4 رأسي لا 1240x1754', T.openaiImageSize({ aspect: 'a4' }, 'gpt-image-1') === '1024x1536');
ok('portrait رأسي', T.openaiImageSize({ aspect: 'portrait' }, 'gpt-image-1') === '1024x1536');
ok('landscape أفقي', T.openaiImageSize({ aspect: 'landscape' }, 'gpt-image-1') === '1536x1024');
ok('بلا خيارات مربع', T.openaiImageSize(null, 'gpt-image-1') === '1024x1024');
ok('بُعد مجهول مربع', T.openaiImageSize({ aspect: 'zzz' }, 'gpt-image-1') === '1024x1024');
ok('dall-e-3 أفقي', T.openaiImageSize({ aspect: 'wide' }, 'dall-e-3') === '1792x1024');
ok('dall-e-3 رأسي', T.openaiImageSize({ aspect: 'story' }, 'dall-e-3') === '1024x1792');
ok('dall-e-3 مربع', T.openaiImageSize({ aspect: 'square' }, 'dall-e-3') === '1024x1024');

console.log(`\n${pass}/${pass} PASS`);
