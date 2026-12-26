import { __test as T } from '../src/worker.js';
let pass = 0;
const ok = (name, cond, extra = '') => {
  if (!cond) throw new Error('FAIL: ' + name + ' ' + extra);
  pass++; console.log('✓', name);
};

// شخص منفي لا يُحسب شخصًا مطلوبًا (تدقيق الوسائط P2-13)
ok('cat no girl: لا شخص', T.hasRequestedPerson('a cat, no girl') === false);
ok('cat without people: لا شخص', T.hasRequestedPerson('a cat without people on a beach') === false);
ok('قطة بدون بنت: لا شخص', T.hasRequestedPerson('قطة بدون بنت') === false);
ok('woman: شخص', T.hasRequestedPerson('a woman smiling') === true);
ok('cat and girl: شخص', T.hasRequestedPerson('a cat and a girl') === true);
ok('no girl but a man: شخص', T.hasRequestedPerson('no girl, but a man with a cat') === true);

// إثراء الصورة
ok('قطة بلا بنت: بلا جلد بشري', !/visible pores|realistic anatomy/.test(T.enrichImagePrompt('a cat, no girl', {})));
ok('قطة بلا بنت: صورة مفصلة', /detailed photograph/.test(T.enrichImagePrompt('a cat, no girl', {})));
ok('امرأة: جلد طبيعي', /visible pores/.test(T.enrichImagePrompt('a woman portrait', {})));
ok('شعار بلا أسلوب: تصميم مسطح لا فوتوغرافي', /flat graphic design/.test(T.enrichImagePrompt('a logo for a coffee shop', {}))
  && !/visible pores|photorealistic detailed photograph/.test(T.enrichImagePrompt('a logo for a coffee shop', {})));
ok('مخطط: بلا جلد', !/visible pores/.test(T.enrichImagePrompt('an infographic diagram about water', {})));
ok('شعار بأسلوب واقعي صريح يبقى واقعيًا', /photorealistic/.test(T.enrichImagePrompt('a logo carved in stone', { style: 'photoreal' })));

// إثراء الفيديو الواقعي
ok('فيديو بحر واقعي: بلا جلد/تشريح', !/skin texture|realistic anatomy/.test(T.enrichVideoPrompt('waves on a beach at sunset', { genre: 'realistic' })));
ok('فيديو بحر واقعي: بلا ناس', /no people/.test(T.enrichVideoPrompt('waves on a beach at sunset', { genre: 'realistic' })));
ok('فيديو رجل واقعي: جلد طبيعي', /skin texture/.test(T.enrichVideoPrompt('a man walking in a market', { genre: 'realistic' })));
ok('فيديو قطة بدون ناس واقعي: بلا جلد', !/skin texture/.test(T.enrichVideoPrompt('a cat playing, without people', { genre: 'realistic' })));
ok('فيديو انمي لم يتغير', /Japanese anime/.test(T.enrichVideoPrompt('a cat', { genre: 'anime-film' })));

console.log(`\n${pass}/${pass} passed`);
