// AMXO voice + reply-in-new-chat fix (Ahmed report 2026-12-25):
// voice screen silently did nothing before chunks loaded, fallback
// «لخبطة لحظية» replies poisoned history and repeated in a new chat,
// oversized attached images killed the whole reply, and a new/voice
// message was silently dropped while a previous generation was stuck.
import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../../public/index.html', import.meta.url), 'utf8');
const worker = readFileSync(new URL('../src/worker.js', import.meta.url), 'utf8');
const voice = readFileSync(new URL('../../../aimio-core/public/voice.js', import.meta.url), 'utf8');

let pass = 0, fail = 0;
const ok = (name, cond) => { if (cond) pass++; else { fail++; console.log('FAIL', name); } };

// Voice open: no silent return, waits for chunks, shows status
ok('openVoiceScreen not silent no-op', !ui.includes("if(!window.AimioVoice)return;\nvoiceScreen.hidden=false;"));
ok('voice screen shows preparing status', ui.includes('بجهّز الصوت'));
ok('voice open awaits AimoReady', ui.includes('await Promise.race([window.AimoReady') && ui.includes('voiceOpenSeq'));
ok('close invalidates pending open', ui.includes('voiceOpenSeq++;'));
ok('speakReply guarded everywhere', ui.includes('function speakReplySafe') &&
  (ui.match(/AimioVoice\.speakReply\(/g) || []).length === 1);
ok('speakReplySafe not recursive', !ui.includes('AimioVoice.speakReply)speakReplySafe'));

// New chat reset
ok('resetChatState resets voice session', ui.includes('AimioVoice.resetForNewChat()'));
ok('resetChatState clears draft', ui.includes("input.value='';try{const _v=document.getElementById('vsInput')"));
ok('voice resetForNewChat exported', voice.includes('resetForNewChat: resetForNewChat'));
ok('voice reset clears cooldown+awaiting+mute',
  /function resetForNewChat\(opts\) \{[\s\S]*?awaitingReply = false;[\s\S]*?muted = false;[\s\S]*?ttsCooldownUntil = 0;/s.test(voice));
ok('stuck listening flag reset', voice.includes('حالة معلقة من جلسة سابقة'));

// Primed shared audio element (Android autoplay)
ok('primeAudioElement exists', voice.includes('function primeAudioElement()'));
ok('unlockAudio primes element', /function unlockAudio\(\) \{\s*primeAudioElement\(\);/.test(voice));
ok('playAudioElement reuses primed element', voice.includes('var el = primeAudioElement() || new Audio();'));

// Reply retries / history cleaning (client)
ok('client strips fallback from history', ui.includes('isFallbackText') && ui.includes('!isFallbackText(m.text)'));
ok('client dedupes consecutive user msgs', ui.includes('hist[i-1].content!==m.content'));
ok('client does not retry fallback/demo', ui.includes('if(data&&(data.demo||data.fallback))return'));
ok('client per-attempt timeout', ui.includes('attemptHist===minimal?12000:16000'));
ok('client minimal-history attempt', ui.includes('const minimal=[{role:'));
ok('client image compressed to server limit', ui.includes('imgUrl.length<=1800000') && !ui.includes('6000000'));
ok('new message supersedes stuck generation', ui.includes('if(generating)stopGeneration(null);'));
ok('no لخبطة fallback bubble in ui', !ui.includes('حصلت لخبطة لحظية، اكتب رسالتك') &&
  !ui.includes('وصلتني رسالتك وحصلت لخبطة'));

// Worker: strip poisoned history + minimal text-only second pass
ok('worker strips fallback assistant turns', worker.includes('sanitizedRaw') &&
  worker.includes('حصلت لخبطة لحظية|النت مش متاح'));
ok('worker attemptOne takes msgs', worker.includes('const attemptOne = async (provider, externalSignal, msgs)'));
ok('worker minimal second pass', worker.includes('محاولة أخيرة بسياق صغير نصي فقط'));
ok('worker no retry on quota', worker.includes("lastStatus !== 429 && lastStatus !== 402"));
ok('worker image minimal pass honest', worker.includes('من غير ادعاء أنك رأيتها'));
ok('identity unchanged', worker.includes('أنا AMXO AI، أنشأني وطوّرني أحمد مصطفى.'));

console.log(`voice-newchat ${pass}/${pass + fail}`);
process.exit(fail ? 1 : 0);
