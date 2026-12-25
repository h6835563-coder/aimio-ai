import { __test as T } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};

let f = T.mediaNegativeConstraints('قطة بدون بنت', T.mediaFallbackEnglish('قطة بدون بنت', 'image'));
ok('قطة بدون بنت: قطة موجودة', /cat/.test(f), f);
ok('قطة بدون بنت: لا بنت كموضوع', !/and a girl/.test(f), f);
ok('قطة بدون بنت: حارس أشخاص', /No people/.test(f), f);

f = T.mediaFallbackEnglish('ثلاث قطط حمراء بتلعب على الشاطئ بدون ناس', 'image');
ok('ثلاث قطط: عدد', /three/.test(f), f);
ok('ثلاث قطط: جمع', /cats/.test(f), f);
ok('ثلاث قطط: لون', /red/.test(f), f);
ok('ثلاث قطط: فعل', /playing/.test(f), f);
ok('ثلاث قطط: شاطئ', /beach/.test(f), f);

ok('صورة آخر أسلوب واقعية', T.imageOptionsFromPrompt('مش عايزها انمي عايزها واقعية: قطة', {}).style === 'photoreal');
ok('فيديو آخر أسلوب واقعي', T.videoOptionsFromPrompt('مش عايزها انمي عايزها واقعية: قطة', {}).genre === 'realistic');
ok('تكراري واقعية قبل سياق أنمي', T.imageOptionsFromPrompt('خليها واقعية — نفس الموضوع: صورة قطة انمي', {}).style === 'photoreal');
ok('آخر ذكر أنمي يكسب', T.imageOptionsFromPrompt('صورة قطة واقعية وبعدين انمي', {}).style === 'anime');
ok('ستيك مان عادي', T.imageOptionsFromPrompt('صورة قطة ستيك مان', {}).style === 'stickman');

ok('فيديو صامت بلا تعليق مخترع', T.videoNarrationText('اعمل فيديو صامت من غير صوت عن البحر') === '');
ok('فيديو صامت بلا must NOT', !/must NOT be silent/.test(T.videoPromptWithAudio('بحر', '', true)));
ok('موسيقى بس', /Background music only/.test(T.videoPromptWithAudio('فيديو بحر موسيقى بس', '')));
ok('قطة بلا جلد بشري', !/visible pores/.test(T.enrichImagePrompt('a cat', { style: 'photoreal' })));
ok('شخص بجلد طبيعي', /visible pores/.test(T.enrichImagePrompt('a woman portrait', { style: 'photoreal' })));

console.log(`\ntest-media-negation: ${pass}/${pass}`);
