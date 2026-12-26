// AMXO voice like giants (sequential item 4): mic-only mute, new-chat
// kills listening+speech, visible unavailable-male status, never female,
// orb barge-in, first-chunk speed, short voice replies, امكسو pronunciation,
// no Ahmed sample / «صوت أحمد» anywhere user-facing.
import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const core = readFileSync(new URL('../../public/core.html', import.meta.url), 'utf8');
const worker = readFileSync(new URL('../src/worker.js', import.meta.url), 'utf8');
const server = readFileSync(new URL('../../server.js', import.meta.url), 'utf8');
const voice = readFileSync(new URL('../../../aimio-core/public/voice.js', import.meta.url), 'utf8');
const engine = readFileSync(new URL('../../../aimio-core/public/video-engine.js', import.meta.url), 'utf8');
const appjs = readFileSync(new URL('../../public/app.js', import.meta.url), 'utf8');

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) pass++; else { fail++; console.log('FAIL', name); } };
const body = (src, start, end) => {
  const i = src.indexOf(start); if (i < 0) return '';
  const j = src.indexOf(end, i + start.length);
  return j < 0 ? src.slice(i) : src.slice(i, j);
};

// P1 duplicate close id
ok('exactly one vsClose', (ui.match(/id="vsClose"/g) || []).length === 1);
ok('exactly one vstClose', (ui.match(/id="vstClose"/g) || []).length === 1);
ok('index equals core', ui === core);

// P2 mute is mic-only; unmute never races a pending reply
const setMuted = body(voice, 'function setMuted', 'function endSession');
ok('setMuted exists', !!setMuted);
ok('mute does not stop speech', !setMuted.includes('stopSpeaking'));
ok('mute aborts recognition', setMuted.includes('abortCurrentRecognition()'));
ok('unmute guards awaitingReply', setMuted.includes('!awaitingReply'));
ok('scheduleAutoListen guards awaitingReply',
  /function scheduleAutoListen[\s\S]*?!awaitingReply/.test(voice));

// P3 new chat kills recognition + speech; voice open keeps session
const reset = body(voice, 'function resetForNewChat', 'function voiceScreenActive');
ok('reset aborts recognition', reset.includes('abortCurrentRecognition()'));
ok('reset stops speaking', reset.includes('stopSpeaking()'));
ok('reset keepSession opt-out', reset.includes('opts.keepSession'));
ok('voice open uses keepSession', ui.includes('resetForNewChat({keepSession:true})'));
ok('new chat plain reset', ui.includes('AimioVoice.resetForNewChat()'));

// P4 unavailable male voice shows status, never silent, never female
ok('status carried in state event', voice.includes('status: lastStatus'));
ok('speakDevice no-synth status', voice.includes("if (!synth) { status('الصوت الرجالي مش متاح"));
ok('speakDevice no-male status', voice.includes("if (!voice) { status('الصوت الرجالي مش متاح"));
ok('partial chunk status', voice.includes('الصوت وقف في النص'));
ok('vsPaint status branch', ui.includes('else if(state.status)vsStatus.textContent=state.status;'));
ok('pickVoice male-only', /if \(!males\.length\) return null;/.test(voice));

// P5 female leak paths closed
ok('video-engine no any-arabic fallback', !/getVoices\(\)\.find/.test(engine));
ok('app.js male-only speakText', appjs.includes('الصوت الرجالي مش متاح') && appjs.includes('female|woman'));
ok('picker male-only', voice.includes("arabicVoices().filter(function (v) { return classify(v).gender === 'male'; })"));
ok('testVoice male-only', voice.includes("classify(v).gender !== 'male') return;"));

// P6 identity/sample: old-name clip never fetched or played; no sample label
ok('identity static null client', voice.includes("'انا امكسو انشاني وطورني احمد مصطفي': null"));
ok('identity static null worker', worker.includes("'انا امكسو انشاني وطورني احمد مصطفي': null"));
ok('preload greeting only', !/preloadGreeting[\s\S]{0,600}identity\.mp3'\)/.test(voice) ||
  voice.includes('لا نجلب الملف أصلًا'));
ok('no صوت أحمد anywhere', ![ui, voice, worker, server, appjs].some(s => s.includes('صوت أحمد')));
ok('no ahmed-voice reference', ![ui, voice, worker, server, appjs].some(s => s.includes('ahmed-voice')));

// P7 orb barge-in
ok('orb is button', ui.includes('id="vsOrb" role="button"'));
ok('orb barge-in handler', ui.includes('function vsBargeIn') && ui.includes("vsOrb.addEventListener('click',vsBargeIn)"));
ok('barge-in stops then listens', /vsBargeIn[\s\S]{0,300}AimioVoice\.stop\(\)[\s\S]{0,200}startListening/.test(ui));

// P8 speed: first chunk 7s no retry; fish balanced 8s head-start race;
// voice flag short replies client+worker
ok('first chunk 7s', voice.includes("{ first: true, timeoutMs: 7000 }"));
ok('first chunk no retry', voice.includes('if (opts.first) throw e;'));
ok('fish balanced 8s', worker.includes("latency: 'balanced'") && worker.includes('}, 8000, 12 * 1024 * 1024);'));
ok('fish head-start race', worker.includes('setTimeout(resolve, 2500)') && worker.includes('Promise.any([fishPromise, delayed])'));
ok('client sends voice flag', ui.includes("voice:!!(document.getElementById('voiceScreen')"));
ok('worker voice short replies', worker.includes('voiceMode ? 350 : 1200') && worker.includes('رد قصير منطوق'));

// امكسو pronunciation + identity exact
ok('cleanForSpeech امكسو', voice.includes("replace(/AMXO/gi, 'امكسو')"));
ok('cleanTtsText امكسو', worker.includes("replace(/AMXO/gi, 'امكسو')"));
ok('identity exact in ui', ui.includes('أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.'));
ok('identity exact in worker', worker.includes('أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.'));

console.log(`voice-giants ${pass}/${pass + fail}`);
if (fail) process.exit(1);
