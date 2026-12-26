import fs from 'node:fs';
import { __test as T } from '../src/worker.js';

const examplesPath = new URL('../../../../hidden_files/amxo-all-arabic-dialects/dialect-test-examples.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(examplesPath, 'utf8'));
const indexHtml = fs.readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const coreHtml = fs.readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');

// استخراج منطق الواجهة الفعلي (لا نسخة مكررة في الاختبار)
const iterLine = indexHtml.split('\n').find((l) => l.startsWith('function isIterativeMediaRequest'));
const mediaLine = indexHtml.split('\n').find((l) => l.includes('const negatedMedia='));
if (!iterLine || !mediaLine) throw new Error('client dialect routing not found');
const client = new Function('msg', `${iterLine}\n${mediaLine}\nreturn { negatedMedia, mediaIntent, iterative: isIterativeMediaRequest(msg) };`);

const q = (s) => [{ role: 'user', content: s }];
const cfg = { timeZone: 'Africa/Cairo' };
const now = new Date('2026-12-26T05:00:00Z');
let pass = 0;
const perDialect = {};
const failures = [];
const check = (dialect, name, cond, extra = '') => {
  perDialect[dialect] ||= { pass: 0, total: 0 };
  perDialect[dialect].total++;
  if (cond) { pass++; perDialect[dialect].pass++; }
  else failures.push(`${dialect} | ${name} | ${extra}`);
};

if (indexHtml !== coreHtml) throw new Error('index.html !== core.html');
if (data.examples.length !== 168) throw new Error('expected 168 examples, got ' + data.examples.length);

for (const e of data.examples) {
  const c = client(e.input);
  const intent = T.dialectMediaIntentText(q(e.input));
  if (e.intent === 'create_image') {
    check(e.dialect, e.input, intent === 'create_image' && c.mediaIntent && !c.negatedMedia, `worker=${intent} client=${JSON.stringify(c)}`);
  } else if (e.intent === 'negated_media' || e.intent === 'negated_create_image') {
    check(e.dialect, e.input, intent === 'negated_media' && !c.mediaIntent && c.negatedMedia && !!T.dialectReplyText(q(e.input)), `worker=${intent} client=${JSON.stringify(c)}`);
  } else if (e.intent === 'greeting') {
    check(e.dialect, e.input, !!T.greetingReplyText(q(e.input)), String(T.greetingReplyText(q(e.input))));
  } else if (e.intent === 'tomorrow_date') {
    const r = T.isDateTimeQuestion(q(e.input)) ? T.dateTimeReply(cfg, 'Africa/Cairo', now, q(e.input)) : '';
    check(e.dialect, e.input, /27 ديسمبر 2026/.test(r), r);
  } else if (e.intent === 'iterative_realistic') {
    check(e.dialect, e.input, intent === 'iterative_media' && c.iterative, `worker=${intent} client=${JSON.stringify(c)}`);
  } else if (e.intent === 'current_time') {
    check(e.dialect, e.input, T.isDateTimeQuestion(q(e.input)) === true, 'not datetime');
  } else if (e.intent === 'explain_simple') {
    check(e.dialect, e.input, !!T.dialectReplyText(q(e.input)) && !c.mediaIntent, String(T.dialectReplyText(q(e.input))));
  } else {
    check(e.dialect, e.input, false, 'unknown intent ' + e.intent);
  }
}

// إضافات: هوية وقدرات وعدد وتحويل أنمي/ستيك مان وأخطاء والتباس
const extra = [
  ['هوية خليجي', T.isCreatorQuestion(q('منو سواك')) === true],
  ['هوية مغاربي', T.isCreatorQuestion(q('شكون صنعك')) === true],
  ['اسم شامي', T.isCreatorQuestion(q('شو اسمك')) === true],
  ['هوية لا تخطف شاي', T.isCreatorQuestion(q('مين عملك الشاي')) === false],
  ['قدرات خليجي', /أقدر/.test(T.capabilitiesReplyText(q('شنو تقدر تسوي')) || '')],
  ['قدرات مغاربي', /أقدر/.test(T.capabilitiesReplyText(q('واش تقدر تدير')) || '')],
  ['عدد شامي', /مساعد واحد/.test(T.assistantsReplyText(q('قديش عندك مساعد')) || '')],
  ['عدد مغاربي', /مساعد واحد/.test(T.assistantsReplyText(q('شحال عندك مساعد')) || '')],
  ['عدد كويتي', /مساعد واحد/.test(T.assistantsReplyText(q('جم عندك مساعد')) || '')],
  ['تحويل أنمي خليجي', client('سوها أنمي').iterative === true],
  ['تحويل ستيك مان مغاربي', client('ديرها ستيك مان').iterative === true],
  ['نفي أنمي لا يحوّل', client('ما بدي أنمي').iterative === false],
  ['شرح بموضوع لا يُخطف', T.dialectReplyText(q('اشرح الجاذبية ببساطة')) === null],
  ['تحية طويلة لا تُخطف', T.greetingReplyText(q('اشرح معنى السلام في الإسلام')) === null],
  ['مصري محفوظ', !!T.greetingReplyText(q('ازيك عامل ايه')) && client('عايز اعمل صورة قطة').mediaIntent],
];
for (const [name, cond] of extra) check('إضافات', name, cond);

for (const [d, v] of Object.entries(perDialect)) console.log(`${d}: ${v.pass}/${v.total}`);
if (failures.length) throw new Error('FAILURES:\n' + failures.join('\n'));
console.log(`\ntest-all-dialects: ${pass}/${pass} (168 examples + ${extra.length} extra)`);
