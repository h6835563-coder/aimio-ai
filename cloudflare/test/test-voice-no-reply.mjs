import assert from 'node:assert';
import fs from 'node:fs';
const voice = fs.readFileSync(new URL('../../../aimio-core/public/voice.js', import.meta.url), 'utf8');
const page = fs.readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
// interim-only recognition must still submit after silence
ok(voice.includes('session && state.lastTranscript'), 'silence timer on interim too');
ok(voice.includes('gotFinal ? 1400 : 2000'), 'interim silence window');
ok(voice.includes('setTimeout(finish, 700)'), 'finish even if onend never fires');
ok(voice.includes('state.capTimer'), 'listen cap');
ok(page.includes('startAfterGreet') && page.includes('setTimeout(startAfterGreet,12000)'), 'greeting watchdog starts listening');
ok(/renderDrawer\(\);speakReplySafe\(text\);/.test(page), 'error fallback reply is spoken');
console.log(`voice-no-reply ${n}/${n}`);
