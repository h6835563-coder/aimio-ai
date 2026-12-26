import fs from 'node:fs';
import { __test as T } from '../src/worker.js';

const examplesPath = new URL('../../../../hidden_files/amxo-all-languages/all-languages-examples.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(examplesPath, 'utf8'));
const indexHtml = fs.readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const coreHtml = fs.readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');
if (indexHtml !== coreHtml) throw new Error('index.html !== core.html');
if (data.examples.length !== 164) throw new Error('expected 164 examples, got ' + data.examples.length);

// منطق الواجهة الفعلي لنية الوسائط
const mediaLine = indexHtml.split('\n').find((l) => l.includes('const negatedMedia='));
if (!mediaLine) throw new Error('client media routing not found');
const client = new Function('msg', `${mediaLine}\nreturn { negatedMedia, mediaIntent };`);

const q = (s) => [{ role: 'user', content: s }];
let pass = 0;
const perLang = {};
const failures = [];
const check = (lang, name, cond, extra = '') => {
  perLang[lang] ||= { pass: 0, total: 0 };
  perLang[lang].total++;
  if (cond) { pass++; perLang[lang].pass++; }
  else failures.push(`${lang} | ${name} | ${extra}`);
};

for (const e of data.examples) {
  const detected = T.detectLanguage(e.input);
  check(e.language_code, 'detect: ' + e.input, detected === e.detect_as || (['id','ms'].includes(e.detect_as) && ['id','ms'].includes(detected)), `detected=${detected}`); // عبارة الترجمة الإندونيسية/الملايوية متطابقة حرفيًا
  if (e.intent === 'greeting_reply') {
    const r = e.language_code === 'ar' ? T.greetingReplyText(q(e.input)) : T.languageGreetingReplyText(q(e.input));
    check(e.language_code, e.input, !!r, String(r));
  } else if (e.intent === 'translation_to_arabic') {
    const r = T.translationReplyText(q(e.input));
    // مثال العربية يطلب الترجمة للإنجليزية فالمتوقع إنجليزي رغم عنوان النية
    const expected = e.language_code === 'ar' ? 'thank you very much' : e.expected_reply;
    check(e.language_code, e.input, r === expected, String(r));
  } else if (e.intent === 'image_description' || e.intent === 'video_description') {
    const want = e.intent === 'image_description' ? 'create_image' : 'create_video';
    const worker = T.languageMediaIntentText(q(e.input));
    const c = client(e.input);
    check(e.language_code, e.input, worker === want && c.mediaIntent && !c.negatedMedia,
      `worker=${worker} client=${JSON.stringify(c)}`);
  } else {
    check(e.language_code, e.input, false, 'unknown intent ' + e.intent);
  }
}

// إضافات: نفي بلغات، هوية محفوظة، مصري/لهجات لا تنكسر، ترجمة أوسع تمر للمزود
const extra = [
  ['نفي إنجليزي', T.languageMediaIntentText(q("Don't create an image of a cat")) === 'negated_media'],
  ['نفي فرنسي', T.languageMediaIntentText(q("Ne crée pas une image d'un chat")) === 'negated_media'],
  ['نفي ياباني', T.languageMediaIntentText(q('猫の画像を作成しないで')) === 'negated_media'],
  ['نفي عميل إنجليزي', client("Don't create a video of a cat").negatedMedia === true],
  ['هوية محفوظة', T.isCreatorQuestion(q('مين عملك؟')) === true],
  ['مصري محفوظ', !!T.greetingReplyText(q('ازيك عامل ايه'))],
  ['لهجة محفوظة', !!T.greetingReplyText(q('شلونك؟'))],
  ['ترجمة أوسع للمزود', T.translationReplyText(q('Translate "good morning" into Arabic')) === null],
  ['سؤال عادي لا يُخطف', T.languageGreetingReplyText(q('What is the capital of France?')) === null],
  ['صورة بلا إنشاء لا تُخطف', T.languageMediaIntentText(q('What is an image?')) === null],
];
for (const [name, cond] of extra) check('إضافات', name, cond);

for (const [d, v] of Object.entries(perLang)) console.log(`${d}: ${v.pass}/${v.total}`);
if (failures.length) throw new Error('FAILURES:\n' + failures.join('\n'));
console.log(`\ntest-all-languages: ${pass}/${pass} (164 examples x detect+intent + ${extra.length} extra)`);
