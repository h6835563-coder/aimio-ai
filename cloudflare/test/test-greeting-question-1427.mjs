// إصلاح 14:27 (من التدقيق الحي): تحية + سؤال حقيقي لا تُخطف برد التحية.
import { __test } from '../src/worker.js';
let pass = 0;
const ok = (n, c, extra = '') => { if (!c) throw new Error('FAIL: ' + n + ' ' + extra); pass++; console.log('✓', n); };
const r = (s) => __test.languageGreetingReplyText([{ role: 'user', content: s }]);

ok('فرنساوي تحية+سؤال يمر للمزود', r('Bonjour, quelle est la capitale de la France ?') === null, String(r('Bonjour, quelle est la capitale de la France ?')));
ok('فرنساوي تحية+سؤال بلا علامة', r('Bonjour quelle est la capitale de la France') === null);
ok('إنجليزي تحية+سؤال يمر', r('Hello, what is the capital of France?') === null);
ok('إسباني تحية+سؤال يمر', r('Hola, ¿cuál es la capital de Francia?') === null);
ok('تحية فرنساوية وحدها ثابتة', (r('Bonjour !') || '').startsWith('Bonjour'));
ok('سؤال حال فرنساوي ثابت', (r('Bonjour, comment allez-vous ?') || '').startsWith('Bonjour'));
ok('سؤال حال إنجليزي ثابت', (r('Hello, how are you?') || '').startsWith('Hello'));
ok('تحية إنجليزية وحدها ثابتة', (r('Hello!') || '').startsWith('Hello'));
console.log('greeting-question-1427: ' + pass + '/' + pass);
