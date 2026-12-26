// حارس إزالة الاسم القديم الظاهر/العام (أحمد 2026-12-26)
// المعرّفات الداخلية (تخزين/كوكي/جلوبالز/مسار قطع) مقصودة وموثقة في تقرير المرحلة.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
let pass = 0, fail = 0;
const check = (name, cond) => { if (cond) pass++; else { fail++; console.log('FAIL', name); } };

const index = read('public/index.html');
const core = read('public/core.html');
check('index=core', index === core);
check('title AMXO', index.includes('<title>AMXO AI</title>'));
check('no old download names', !index.includes('download="aimo-') && !index.includes('download="aimio-'));
check('amxo download names', index.includes('download="amxo-image') && index.includes('download="amxo-video'));
check('identity exact', index.includes('أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.'));

for (const f of ['ahmed-voice.mp3', 'welcome.mp3', 'identity.mp3']) {
  check('old voice removed ' + f, !fs.existsSync(path.join(root, 'public/voice', f)));
}
check('greeting kept', fs.existsSync(path.join(root, 'public/voice/greeting.mp3')));

check('icon aria AMXO', read('public/icon.svg').includes('aria-label="AMXO AI"'));
check('sw cache amxo', read('public/sw.js').includes('"amxo-pwa-'));
check('manifest AMXO', JSON.parse(read('public/manifest.webmanifest')).name === 'AMXO AI');
for (const p of ['public/privacy.html', 'public/terms.html']) {
  check(p + ' no old name', !/AIMO|ايمو/.test(read(p)));
}
check('app.js downloads amxo', !read('public/app.js').includes("'aimo-"));
check('render APP_NAME AMXO', read('render.yaml').includes('value: "AMXO AI"'));
check('env example AMXO', read('.env.example').includes('APP_NAME=AMXO AI'));

console.log(`remove-aimo-remaining: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
