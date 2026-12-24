'use strict';
const $ = (s) => document.querySelector(s);
const STORE_KEY = 'ai_assistant_app_v1';
const BYOK_KEY = 'aimio_byok_v1'; // منفصل تمامًا عن state عشان المفتاح ما يتزامنش للخادم أبدًا
const SUGGESTIONS = [
  { mode: 'chat', title: 'أفكار محتوى', desc: '5 أفكار فيديوهات يوتيوب تجيب مشاهدات',
    prompt: 'اديني 5 أفكار فيديوهات يوتيوب تجيب مشاهدات',
    icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.3-1 2.1h-5c0-.8-.3-1.6-1-2.1A6 6 0 0 1 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
  { mode: 'chat', title: 'كتابة إعلان', desc: 'سكريبت إعلان قصير لمنتج ملابس يبيع بسرعة',
    prompt: 'اكتب لي سكريبت إعلان قصير لمنتج ملابس',
    icon: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17zM13.5 6.5l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
  { mode: 'image', title: 'إنشاء صورة', desc: 'قطة برتقالية لابسة نظارة شمس على الشاطئ وقت الغروب',
    prompt: 'قطة برتقالية لابسة نظارة شمس على الشاطئ وقت الغروب، إضاءة سينمائية دافئة',
    icon: '<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path d="M4 18l5.5-5 4 3.5L17 13l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' },
  { mode: 'video', title: 'إنشاء فيديو', desc: 'كرة زجاجية بتتدحرج بسرعة على مسار خشبي في غابة',
    prompt: 'كرة زجاجية بتتدحرج بسرعة على مسار خشبي متعرج في غابة خضراء، لقطة تتبع سلسة',
    icon: '<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>' },
];

let state = defaultState(); // الضيف جلسة مؤقتة: لا نقرأ أي حالة محفوظة محليًا
let pendingImage = null; // dataURL بعد التصغير
let pendingVideo = null; // {url, name} معاينة فيديو مرفق
let pendingFile = null; // {name, size, type, text?} ملف مرفق
let sending = false;
let appConfig = null;
let currentUser = null;
let currentUsage = null;
let syncTimer = null;
let googleInitTries = 0;
let currentMode = 'chat';

/* BYOK: مفتاح المستخدم في متصفحه فقط (localStorage)، لا يدخل state ولا المزامنة. */
function loadByok() {
  try { return JSON.parse(localStorage.getItem(BYOK_KEY) || 'null') || {}; }
  catch { return {}; }
}
function saveByok(byok) {
  try {
    if (byok && byok.apiKey) localStorage.setItem(BYOK_KEY, JSON.stringify(byok));
    else localStorage.removeItem(BYOK_KEY);
  } catch { /* تجاهل */ }
}
function activeByok() {
  const b = loadByok();
  return b.apiKey ? b : null;
}

function defaultState() {
  return {
    conversations: [],
    activeId: null,
    memory: '',
    settings: { assistantName: '', persona: '', userName: '', theme: '' },
  };
}
function save(sync = true) {
  if (!currentUser) {
    // الضيف: لا يُكتب شيء في localStorage؛ دردشاته تعيش في الجلسة فقط
    // وتختفي مع إغلاق/تحديث الصفحة حتى يسجّل دخوله.
    try { localStorage.removeItem(STORE_KEY); } catch { /* تجاهل */ }
    return;
  }
  try {
    const slim = JSON.parse(JSON.stringify(state, (key, value) =>
      (key === 'video' || key === 'generatedImage' || key === 'userVideo' ? undefined : value)));
    localStorage.setItem(STORE_KEY, JSON.stringify(slim));
  }
  catch { /* امتلأت مساحة التخزين — المزامنة مع الحساب هي الأساس */ }
  if (sync) scheduleSync();
}

/* مزامنة الحالة مع الخادم للمستخدم المسجل (debounce بعد التغييرات). */
function scheduleSync() {
  if (!currentUser) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushState, 800);
}
async function pushState() {
  if (!currentUser) return;
  try {
    // ملفات الوسائط المولّدة كبيرة: لا تتزامن بين الأجهزة (نزّلها للاحتفاظ بها).
    const slim = JSON.parse(JSON.stringify(state, (key, value) =>
      (key === 'video' || key === 'generatedImage' || key === 'userVideo' ? undefined : value)));
    await fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: slim }),
    });
  } catch { /* هنحاول تاني مع التغيير الجاي */ }
}
async function pullOrPushState() {
  if (!currentUser) return;
  try {
    const res = await fetch('/api/state');
    if (!res.ok) return;
    const data = await res.json();
    if (data.state && Array.isArray(data.state.conversations)) {
      state = { ...defaultState(), ...data.state,
        settings: { ...defaultState().settings, ...(data.state.settings || {}) } };
      save(false); applyTheme(); renderAll();
    } else if (state.conversations.length || state.memory.trim()) {
      await pushState(); save(false); renderAll(); // أول دخول: نتبنّى جلسة الضيف الحالية في حسابه
    }
  } catch { /* المزامنة اختيارية، المحلي شغال */ }
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function activeChat() { return state.conversations.find((c) => c.id === state.activeId) || null; }
function assistantName() { return state.settings.assistantName.trim() || window.__appName || 'AIMIO AI'; }

function newChat() {
  const chat = { id: uid(), title: 'محادثة جديدة', createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
  state.conversations.unshift(chat);
  state.activeId = chat.id;
  save(); renderAll(); closeSidebarMobile();
  $('#input').focus();
}

function renderChatList() {
  const q = $('#searchInput').value.trim();
  const list = $('#chatList');
  list.innerHTML = '';
  const chats = state.conversations.filter((c) =>
    !q || c.title.includes(q) || c.messages.some((m) => (m.content || '').includes(q)));
  if (!chats.length) {
    list.innerHTML = '<p class="muted" style="text-align:center">مفيش محادثات لسه</p>';
    return;
  }
  for (const chat of chats) {
    const row = document.createElement('div');
    row.className = 'chat-item' + (chat.id === state.activeId ? ' active' : '');
    const title = document.createElement('button');
    title.className = 't'; title.textContent = chat.title; title.title = chat.title;
    title.onclick = () => { state.activeId = chat.id; save(); renderAll(); closeSidebarMobile(); };
    const rename = document.createElement('button');
    rename.className = 'mini'; rename.textContent = 'تسمية'; rename.title = 'إعادة تسمية';
    rename.onclick = () => {
      const name = prompt('اسم المحادثة:', chat.title);
      if (name && name.trim()) { chat.title = name.trim().slice(0, 80); save(); renderAll(); }
    };
    const del = document.createElement('button');
    del.className = 'mini'; del.textContent = 'حذف'; del.title = 'حذف';
    del.onclick = () => {
      if (!confirm(`تحذف محادثة «${chat.title}»؟`)) return;
      state.conversations = state.conversations.filter((c) => c.id !== chat.id);
      if (state.activeId === chat.id) state.activeId = state.conversations[0]?.id || null;
      save(); renderAll();
    };
    row.append(title, rename, del);
    list.appendChild(row);
  }
}


/* تحويل Markdown بسيط وآمن لردود المساعد: تعقيم HTML أولًا ثم
   العريض والمائل والكود والعناوين والقوائم، فلا تظهر ** كنص. */
function escapeHtml(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
function inlineMd(t) {
  return escapeHtml(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
}
function renderMarkdown(text) {
  const lines = String(text || '').split(/\r?\n/);
  let html = ''; let list = null;
  const closeList = () => { if (list) { html += list === 'ul' ? '</ul>' : '</ol>'; list = null; } };
  for (const raw of lines) {
    const line = raw.trim();
    const ul = line.match(/^[-*•]\s+(.*)$/);
    const ol = line.match(/^\d+[.)]\s+(.*)$/);
    const head = line.match(/^#{1,4}\s+(.*)$/);
    if (ul || ol) {
      const kind = ul ? 'ul' : 'ol';
      if (list !== kind) { closeList(); html += '<' + kind + '>'; list = kind; }
      html += '<li>' + inlineMd((ul || ol)[1]) + '</li>';
    } else if (head) {
      closeList(); html += '<strong class="md-head">' + inlineMd(head[1]) + '</strong>';
    } else if (!line) {
      closeList(); html += '<br>';
    } else {
      closeList(); html += inlineMd(line) + '<br>';
    }
  }
  closeList();
  return html.replace(/(<br>)+$/, '');
}

function renderMessages() {
  const chat = activeChat();
  const box = $('#messages');
  box.innerHTML = '';
  const has = chat && chat.messages.length;
  $('#welcome').style.display = has ? 'none' : '';
  box.style.display = has ? '' : 'none';
  $('#chatTitle').textContent = chat ? chat.title : 'محادثة جديدة';
  if (!has) return;
  for (const m of chat.messages) box.appendChild(messageEl(m));
  box.scrollTop = box.scrollHeight;
}

function messageEl(m) {
  const el = document.createElement('div');
  el.className = 'msg ' + m.role + (m.error ? ' error' : '');
  if (m.role === 'assistant') {
    const av = document.createElement('img');
    av.className = 'avatar msg-avatar';
    av.src = 'avatar.webp?v=12';
    av.alt = '';
    av.width = 36; av.height = 36;
    el.appendChild(av);
  }
  if (m.image || m.generatedImage) {
    const img = document.createElement('img');
    img.src = m.generatedImage || m.image;
    img.alt = m.generatedImage ? 'صورة مولّدة' : 'صورة مرفقة';
    el.appendChild(img);
  }
  if (m.attachmentName) {
    const chip = document.createElement('div');
    chip.className = 'msg-attachment';
    chip.textContent = m.attachmentName;
    el.appendChild(chip);
  }
  if (m.video || m.userVideo) {
    const vid = document.createElement('video');
    vid.src = m.video || m.userVideo;
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    el.appendChild(vid);
  }
  const text = document.createElement('div');
  text.className = 'msg-text';
  if (m.role === 'assistant' && !m.error) text.innerHTML = renderMarkdown(m.content);
  else text.textContent = m.content;
  el.appendChild(text);
  if (m.role === 'assistant' && !m.error) {
    const actions = document.createElement('div');
    actions.className = 'msg-actions';
    if (m.generatedImage || m.video) {
      const dl = document.createElement('a');
      dl.textContent = m.video ? 'تحميل الفيديو' : 'تحميل الصورة';
      dl.href = m.video || m.generatedImage;
      dl.download = m.video ? 'aimio-video.mp4' : 'aimio-image.png';
      actions.appendChild(dl);
    }
    const copy = document.createElement('button');
    copy.textContent = 'نسخ';
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(m.content); copy.textContent = 'اتنسخ'; }
      catch { copy.textContent = 'تعذّر النسخ'; }
      setTimeout(() => { copy.textContent = 'نسخ'; }, 1600);
    };
    const speak = document.createElement('button');
    speak.textContent = 'اسمع';
    speak.onclick = () => speakText(m.content, speak);
    actions.append(copy, speak);
    el.appendChild(actions);
  }
  return el;
}

function speakText(text, btn) {
  if (!('speechSynthesis' in window)) { alert('القراءة الصوتية مش مدعومة في المتصفح ده.'); return; }
  if (speechSynthesis.speaking) { speechSynthesis.cancel(); btn.textContent = 'اسمع'; return; }
  const u = new SpeechSynthesisUtterance(text.replace(/[#*_>`]/g, ''));
  u.lang = 'ar-EG';
  const ar = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith('ar'));
  if (ar) u.voice = ar;
  u.onend = u.onerror = () => { btn.textContent = 'اسمع'; };
  btn.textContent = 'وقّف';
  speechSynthesis.speak(u);
}

function systemPrompt() {
  const s = state.settings;
  const lines = [
    `أنت «${assistantName()}»، مساعد ذكاء اصطناعي ودود ومفيد.`,
    'اتكلم بلغة المستخدم، ولو كتب بالمصري رد بالمصري الطبيعي.',
    'كن واضحًا ومباشرًا، ونظّم الردود الطويلة بعناوين ونقاط عند الحاجة.',
  ];
  if (s.userName.trim()) lines.push(`اسم المستخدم: ${s.userName.trim()}`);
  if (s.persona.trim()) lines.push(`تعليمات إضافية من المستخدم: ${s.persona.trim()}`);
  if (state.memory.trim()) lines.push(`ملاحظات محفوظة عن المستخدم (ذاكرة):\n${state.memory.trim()}`);
  return lines.join('\n');
}

function setMode(mode) {
  currentMode = ['chat', 'image', 'video'].includes(mode) ? mode : 'chat';
  const chip = $('#modeChip');
  if (chip) {
    chip.hidden = currentMode === 'chat';
    $('#modeChipLabel').textContent = currentMode === 'image' ? 'إنشاء صورة' : 'إنشاء فيديو';
  }
  const input = $('#input');
  input.placeholder = currentMode === 'image'
    ? 'اوصف الصورة اللي عايزها بالتفصيل…'
    : currentMode === 'video'
      ? 'اوصف الفيديو القصير اللي عايزه بالتفصيل…'
      : 'اكتب رسالتك...';
  renderModeHint();
}
function renderModeHint() {
  const hint = $('#modeHint');
  if (!hint) return;
  const media = appConfig && appConfig.media;
  if (currentMode === 'chat') { hint.textContent = ''; return; }
  const label = currentMode === 'image' ? 'الصورة' : 'الفيديو';
  const ready = media && (currentMode === 'image' ? media.imageReady : media.videoReady);
  if (currentMode === 'image' && media && media.freeClassicImage && !activeByok()) {
    hint.textContent = 'اوصف الصورة اللي عايزها، وممكن تاخد شوية وقت.';
    return;
  }
  if (media && !media.enabled) {
    hint.textContent = `إنشاء ${label} مش متاح دلوقتي.`;
  } else if (!ready && !activeByok()) {
    hint.textContent = `إنشاء ${label} مش متاح دلوقتي.`;
  } else if (activeByok()) {
    hint.textContent = 'بمفتاحك الخاص: الاستخدام على حسابك انت.';
  } else if (currentUser && currentUsage) {
    const u = currentMode === 'image' ? currentUsage.images : currentUsage.videos;
    hint.textContent = u ? `المتبقي النهاردة: ${u.remaining} من ${u.limit}` : '';
  } else if (media) {
    const limit = currentMode === 'image' ? media.imageDailyLimit : media.videoDailyLimit;
    hint.textContent = `حدك اليومي: ${limit} ${currentMode === 'image' ? 'صورة' : 'فيديو'} في اليوم.`;
  }
}

async function sendMedia(kind, prompt) {
  if (sending) return;
  if (appConfig && appConfig.requireLogin && !currentUser) {
    alert('لازم تسجل دخول بحساب جوجل الأول عشان تنشئ صور أو فيديو. هتلاقي زر تسجيل الدخول في القائمة الجانبية.');
    $('#sidebar').classList.add('open'); $('#scrim').hidden = false;
    return;
  }
  if (!activeChat()) newChat();
  const chat = activeChat();
  chat.messages.push({ role: 'user', content: (kind === 'image' ? 'طلب صورة: ' : 'طلب فيديو: ') + prompt });
  if (chat.messages.length === 1) chat.title = prompt.slice(0, 48);
  chat.updatedAt = Date.now();
  save(); renderAll();

  sending = true;
  $('#sendBtn').disabled = true;
  const wait = document.createElement('div');
  wait.className = 'msg assistant';
  const waitInner = document.createElement('div');
  waitInner.className = 'media-wait';
  const spinner = document.createElement('span');
  spinner.className = 'spinner';
  const waitText = document.createElement('span');
  waitText.textContent = kind === 'image'
    ? 'جارٍ إنشاء الصورة… استنى لحظة.'
    : 'جارٍ إنشاء الفيديو… استنى لحظة وخليك في الصفحة.';
  const waitAvatar = document.createElement('img');
  waitAvatar.className = 'avatar msg-avatar avatar-typing';
  waitAvatar.src = 'avatar-laptop.webp?v=12'; waitAvatar.alt = '';
  waitAvatar.width = 36; waitAvatar.height = 36;
  wait.appendChild(waitAvatar);
  document.body.classList.add('avatar-typing');
  waitInner.append(spinner, waitText);
  wait.appendChild(waitInner);
  $('#messages').appendChild(wait);
  $('#messages').scrollTop = $('#messages').scrollHeight;

  const byok = activeByok();
  try {
    if (kind === 'image') {
      const res = await fetch('/api/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, ...(byok ? { byok } : {}) }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.usage) { currentUsage = data.usage; renderAuth(); }
      if (!res.ok) throw new Error(data.error || 'تعذّر إنشاء الصورة. حاول تاني.');
      chat.messages.push({
        role: 'assistant',
        content: 'دي صورتك جاهزة. نزّلها عشان تحتفظ بيها بجودتها.',
        generatedImage: data.image.dataUrl,
      });
    } else {
      const res = await fetch('/api/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, ...(byok ? { byok } : {}) }),
      });
      const data = await res.json().catch(() => ({}));
      if (data.usage) { currentUsage = data.usage; renderAuth(); }
      if (!res.ok) throw new Error(data.error || 'تعذّر بدء إنشاء الفيديو. حاول تاني.');
      // استطلاع حالة الوظيفة حتى تجهز أو تفشل (حد أقصى ~6 دقائق)
      let done = null;
      for (let i = 0; i < 90 && !done; i++) {
        await new Promise((r) => setTimeout(r, 4000));
        const sres = await fetch('/api/video/status?id=' + encodeURIComponent(data.jobId));
        const sdata = await sres.json().catch(() => ({}));
        if (sdata.usage) { currentUsage = sdata.usage; renderAuth(); }
        if (!sres.ok) throw new Error(sdata.error || 'تعذّرت متابعة حالة الفيديو.');
        if (sdata.status === 'done') done = sdata;
        else if (sdata.status === 'error') throw new Error(sdata.error || 'تعذّر إنشاء الفيديو.');
      }
      if (!done) throw new Error('إنشاء الفيديو أخد وقت أطول من المعتاد. حاول تاني بعد شوية.');
      chat.messages.push({
        role: 'assistant',
        content: 'ده الفيديو جاهز. نزّله عشان تحتفظ بيه، لأنه مش بيتزامن بين الأجهزة.',
        video: done.video.dataUrl,
      });
    }
  } catch (e) {
    chat.messages.push({ role: 'assistant', content: e.message, error: true });
  } finally {
    sending = false;
    document.body.classList.remove('avatar-typing');
    $('#sendBtn').disabled = false;
    chat.updatedAt = Date.now();
    save(); renderAll(); renderModeHint();
  }
}

async function send(text) {
  if (sending) return;
  if (currentMode !== 'chat') {
    if (!text.trim()) {
      alert(currentMode === 'image' ? 'اكتب وصف الصورة اللي عايزها الأول.' : 'اكتب وصف الفيديو اللي عايزه الأول.');
      return;
    }
    return sendMedia(currentMode, text.trim());
  }
  if (!text.trim() && !pendingImage && !pendingVideo && !pendingFile) return;
  if (appConfig && appConfig.requireLogin && !currentUser) {
    alert('لازم تسجل دخول بحساب جوجل الأول عشان تستخدم المحادثة. هتلاقي زر تسجيل الدخول في القائمة الجانبية.');
    $('#sidebar').classList.add('open'); $('#scrim').hidden = false;
    return;
  }
  if (!activeChat()) newChat();
  const chat = activeChat();
  const attachNote = pendingVideo ? `\n[أرفق المستخدم فيديو: ${pendingVideo.name}]`
    : pendingFile ? `\n[أرفق المستخدم ملفًا: ${pendingFile.name}${pendingFile.text ? `\nمحتوى الملف:\n${pendingFile.text}` : ''}]` : '';
  const userMsg = { role: 'user',
    content: (text.trim() || (pendingImage ? 'إيه اللي في الصورة دي؟' : pendingVideo ? 'ده الفيديو اللي أرفقته.' : 'ده الملف اللي أرفقته.')) + attachNote,
    image: pendingImage || undefined,
    userVideo: pendingVideo ? pendingVideo.url : undefined,
    attachmentName: pendingFile ? pendingFile.name : undefined };
  chat.messages.push(userMsg);
  if (chat.messages.length === 1) chat.title = userMsg.content.slice(0, 48);
  chat.updatedAt = Date.now();
  pendingImage = null; pendingVideo = null; pendingFile = null;
  renderAttach(); save(); renderAll();

  sending = true;
  $('#sendBtn').disabled = true;
  const typing = document.createElement('div');
  typing.className = 'msg assistant typing';
  typing.innerHTML = '<img class="avatar msg-avatar avatar-typing avatar-laptop-sm" src="avatar-laptop.webp?v=12" alt="" width="36" height="36"><i></i><i></i><i></i>';
  document.body.classList.add('avatar-typing');
  $('#messages').appendChild(typing);
  $('#messages').scrollTop = $('#messages').scrollHeight;

  const history = chat.messages.filter((m) => !m.error).slice(-20).map((m) => {
    if (m.image && m.role === 'user') {
      return { role: m.role, content: [
        { type: 'text', text: m.content },
        { type: 'image_url', image_url: { url: m.image } },
      ] };
    }
    return { role: m.role, content: m.content };
  });

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'system', content: systemPrompt() }, ...history],
        ...(activeByok() ? { byok: activeByok() } : {}),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (data.usage) { currentUsage = data.usage; renderAuth(); }
    if (!res.ok) throw new Error(data.error || 'حصل خطأ غير متوقع. حاول تاني.');
    chat.messages.push({ role: 'assistant', content: data.reply });
  } catch (e) {
    chat.messages.push({ role: 'assistant', content: e.message, error: true });
  } finally {
    sending = false;
    document.body.classList.remove('avatar-typing');
    $('#sendBtn').disabled = false;
    chat.updatedAt = Date.now();
    save(); renderAll();
  }
}

function renderAttach() {
  const has = pendingImage || pendingVideo || pendingFile;
  $('#attachPreview').hidden = !has;
  const img = $('#attachImg'); const vid = $('#attachVideo'); const label = $('#attachLabel');
  img.hidden = !pendingImage;
  if (pendingImage) img.src = pendingImage;
  vid.hidden = !pendingVideo;
  if (pendingVideo) { if (vid.src !== pendingVideo.url) vid.src = pendingVideo.url; }
  else { vid.pause(); vid.removeAttribute('src'); vid.load(); }
  label.textContent = pendingImage ? 'صورة مرفقة بالرسالة'
    : pendingVideo ? `فيديو مرفق: ${pendingVideo.name}`
    : pendingFile ? `ملف مرفق: ${pendingFile.name}` : '';
}
function clearAttach() {
  if (pendingVideo && pendingVideo.url.startsWith('blob:')) URL.revokeObjectURL(pendingVideo.url);
  pendingImage = null; pendingVideo = null; pendingFile = null;
  renderAttach();
}

/** تصغير الصورة قبل الإرسال/الحفظ لتقليل الحجم. */
function processImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const max = 1024;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function applyTheme() {
  const saved = state.settings.theme;
  const dark = saved ? saved === 'dark' : true; // الداكن النيوني هو الافتراضي
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
function renderBrand() {
  $('#brandName').textContent = assistantName();
  document.title = assistantName();
  const name = state.settings.userName.trim();
  $('#welcomeTitle').textContent = name ? `أهلًا بيك يا ${name}` : 'أهلًا بيك';
}
function renderAll() { renderChatList(); renderMessages(); renderBrand(); }
function closeSidebarMobile() { $('#sidebar').classList.remove('open'); $('#scrim').hidden = true; }

/* ---- تسجيل دخول جوجل ---- */
function renderAuth() {
  const guestNote = $('#guestNote'); if (guestNote) guestNote.hidden = !!currentUser;
  const note = $('#authNote');
  const userBox = $('#userBox');
  const usageBox = $('#usageBox');
  if (currentUser) {
    $('#googleBtn').style.display = 'none';
    note.hidden = true;
    userBox.hidden = false;
    $('#userName').textContent = currentUser.name || currentUser.email;
    const pic = $('#userPic');
    if (currentUser.picture) { pic.src = currentUser.picture; pic.hidden = false; }
    else pic.hidden = true;
    usageBox.textContent = activeByok()
      ? 'بتستخدم مفتاحك الخاص، والاستخدام بيتحسب على حسابك انت.'
      : currentUsage
        ? `المتبقي النهاردة: ${currentUsage.remaining} رسالة` +
          (currentUsage.images ? ` · ${currentUsage.images.remaining} صورة` : '') +
          (currentUsage.videos ? ` · ${currentUsage.videos.remaining} فيديو` : '') +
          ''
        : '';
    renderModeHint();
    return;
  }
  userBox.hidden = true;
  $('#googleBtn').style.display = '';
  note.hidden = false;
  if (!appConfig) {
    note.textContent = 'جارٍ التحقق من تسجيل الدخول…';
    usageBox.textContent = '';
  } else if (!appConfig.googleClientId) {
    note.textContent = 'سجل دخول بحساب جوجل عشان محادثاتك تتزامن وتتحفظ في حسابك.';
    usageBox.textContent = '';
  } else {
    note.textContent = appConfig.requireLogin
      ? 'سجل دخول بحساب جوجل عشان تستخدم المحادثة وتتزامن محادثاتك.'
      : 'سجل دخول بحساب جوجل عشان محادثاتك تتزامن وتتحفظ في حسابك.';
    const media = appConfig.media;
    usageBox.textContent = `حدك اليومي: ${appConfig.freeDailyLimit} رسالة` +
      (media ? ` و${media.imageDailyLimit} صورة و${media.videoDailyLimit} فيديو` : '') + ' في اليوم.';
  }
  renderModeHint();
}
async function onGoogleCredential(response) {
  try {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: response.credential }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'تعذّر تسجيل الدخول.');
    currentUser = data.user;
    currentUsage = data.usage || null;
    if (!state.settings.userName && currentUser.name) state.settings.userName = currentUser.name;
    save(false); renderAuth(); renderAll();
    await pullOrPushState();
  } catch (e) {
    alert(e.message);
  }
}
function initGoogleButton() {
  if (!appConfig || !appConfig.googleClientId || currentUser) return;
  if (!(window.google && google.accounts && google.accounts.id)) {
    if (++googleInitTries < 50) setTimeout(initGoogleButton, 200);
    else $('#authNote').textContent = 'تعذّر تحميل زر تسجيل دخول جوجل. تأكد من الاتصال وحاول تحدّث الصفحة.';
    return;
  }
  google.accounts.id.initialize({ client_id: appConfig.googleClientId, callback: onGoogleCredential });
  google.accounts.id.renderButton($('#googleBtn'), {
    type: 'standard', theme: 'outline', size: 'large',
    text: 'signin_with', shape: 'pill', locale: 'ar',
  });
}
$('#logoutBtn').onclick = async () => {
  try { await pushState(); } catch { /* آخر مزامنة قبل الخروج */ }
  try { await fetch('/api/auth/logout', { method: 'POST' }); } catch { /* تجاهل */ }
  currentUser = null; currentUsage = null;
  state = defaultState(); // كل حياته محفوظة في حسابه، والشاشة ترجع ضيفًا نظيفًا
  try { localStorage.removeItem(STORE_KEY); } catch { /* تجاهل */ }
  if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect();
  applyTheme(); renderAuth(); renderAll(); initGoogleButton();
};

// ---- الأحداث ----
$('#newChatBtn').onclick = newChat;
const newChatTopBtn = $('#newChatTopBtn');
if (newChatTopBtn) newChatTopBtn.onclick = newChat;
$('#searchInput').oninput = renderChatList;
$('#openSidebar').onclick = () => { $('#sidebar').classList.add('open'); $('#scrim').hidden = false; };
$('#closeSidebar').onclick = closeSidebarMobile;
$('#scrim').onclick = closeSidebarMobile;
$('#themeBtn').onclick = () => {
  state.settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  save(); applyTheme();
};

const input = $('#input');
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 150) + 'px';
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#composer').requestSubmit(); }
});
$('#composer').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value;
  input.value = ''; input.style.height = 'auto';
  send(text);
});

async function handleImageFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) { alert('اختار ملف صورة.'); return; }
  try { clearAttach(); pendingImage = await processImage(file); renderAttach(); input.focus(); }
  catch { alert('تعذّر قراءة الصورة دي.'); }
}
$('#imageInput').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; handleImageFile(f); });
$('#cameraInput').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; handleImageFile(f); });
$('#videoInput').addEventListener('change', (e) => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (!file.type.startsWith('video/')) { alert('اختار ملف فيديو.'); return; }
  clearAttach();
  pendingVideo = { url: URL.createObjectURL(file), name: file.name };
  renderAttach(); input.focus();
});
$('#fileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (file.type.startsWith('image/')) return handleImageFile(file);
  clearAttach();
  pendingFile = { name: file.name, size: file.size, type: file.type };
  if (/^(text\/|application\/(json|xml))/.test(file.type) || /\.(txt|md|csv|json|xml|html|js|css)$/i.test(file.name)) {
    try { pendingFile.text = (await file.text()).slice(0, 8000); } catch { /* اسم الملف يكفي */ }
  }
  renderAttach(); input.focus();
});
$('#removeAttach').onclick = clearAttach;

/* قائمة زر + بروح Muse */
const plusBtn = $('#plusBtn'); const plusMenu = $('#plusMenu');
function closePlusMenu() { plusMenu.hidden = true; plusBtn.setAttribute('aria-expanded', 'false'); plusBtn.classList.remove('open'); }
plusBtn.onclick = (e) => {
  e.stopPropagation();
  const open = plusMenu.hidden;
  plusMenu.hidden = !open;
  plusBtn.setAttribute('aria-expanded', String(open));
  plusBtn.classList.toggle('open', open);
};
document.addEventListener('click', (e) => { if (!plusMenu.hidden && !plusMenu.contains(e.target)) closePlusMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePlusMenu(); });
plusMenu.querySelectorAll('.plus-item').forEach((b) => {
  b.onclick = () => {
    closePlusMenu();
    const a = b.dataset.action;
    if (a === 'create-image') { setMode('image'); input.focus(); }
    else if (a === 'create-video') { setMode('video'); input.focus(); }
    else if (a === 'add-image') $('#imageInput').click();
    else if (a === 'add-video') $('#videoInput').click();
    else if (a === 'camera') $('#cameraInput').click();
    else if (a === 'attach-file') $('#fileInput').click();
  };
});
$('#modeChipCancel').onclick = () => { setMode('chat'); input.focus(); };

const micBtn = $('#micBtn');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRec) {
  micBtn.title = 'الإدخال الصوتي مش مدعوم في المتصفح ده';
  micBtn.onclick = () => alert('الإدخال الصوتي مش مدعوم في المتصفح ده. جرّب Chrome.');
} else {
  const rec = new SpeechRec();
  rec.lang = 'ar-EG';
  rec.interimResults = true;
  let listening = false;
  rec.onresult = (e) => {
    input.value = [...e.results].map((r) => r[0].transcript).join('');
    input.dispatchEvent(new Event('input'));
  };
  rec.onend = () => { listening = false; micBtn.classList.remove('listening'); };
  rec.onerror = () => { listening = false; micBtn.classList.remove('listening'); };
  micBtn.onclick = () => {
    if (listening) { rec.stop(); return; }
    try { rec.start(); listening = true; micBtn.classList.add('listening'); } catch { /* بدأ بالفعل */ }
  };
}

$('#settingsBtn').onclick = () => {
  const byok = loadByok();
  $('#setByokKey').value = byok.apiKey || '';
  $('#setAssistantName').value = state.settings.assistantName;
  $('#setUserName').value = state.settings.userName;
  $('#setPersona').value = state.settings.persona;
  $('#settingsDialog').showModal();
};
$('#deleteByok').onclick = () => {
  saveByok(null);
  $('#setByokKey').value = '';
  renderAuth();
  alert('اتحذف مفتاحك من المتصفح.');
};
$('#saveSettings').onclick = () => {
  saveByok({ apiKey: $('#setByokKey').value.trim() });
  state.settings.assistantName = $('#setAssistantName').value.trim();
  state.settings.userName = $('#setUserName').value.trim();
  state.settings.persona = $('#setPersona').value.trim();
  save(); renderAll(); renderAuth();
};
$('#memoryBtn').onclick = () => {
  $('#memoryText').value = state.memory;
  $('#memoryDialog').showModal();
};
$('#saveMemory').onclick = () => { state.memory = $('#memoryText').value.trim(); save(); };

const sug = $('#suggestions');
for (const s of SUGGESTIONS) {
  const b = document.createElement('button');
  b.className = 'suggest-card';
  const icon = document.createElement('span');
  icon.className = 's-icon';
  icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg>`;
  const body = document.createElement('span');
  const title = document.createElement('span');
  title.className = 's-title';
  title.textContent = s.title;
  const desc = document.createElement('span');
  desc.className = 's-desc';
  desc.textContent = s.desc;
  body.append(title, desc);
  b.append(icon, body);
  b.onclick = () => {
    // بطاقتا الصورة والفيديو تفعّلان وضعهما تلقائيًا قبل الإرسال
    setMode(s.mode);
    send(s.prompt);
  };
  sug.appendChild(b);
}

// ---- بدء التشغيل ----
applyTheme();
renderAll();
fetch('/api/config').then((r) => r.json()).then(async (cfg) => {
  appConfig = cfg;
  window.__appName = cfg.appName;
  $('#demoBanner').hidden = true;
  $('#freeBanner').hidden = true;
  renderBrand(); renderAuth(); renderModeHint(); initGoogleButton();
  try {
    const me = await (await fetch('/api/me')).json();
    if (me.user) {
      currentUser = me.user;
      currentUsage = me.usage || null;
      renderAuth();
      await pullOrPushState();
    }
  } catch { /* بدون جلسة */ }
}).catch(() => {
  $('#authNote').textContent = 'تعذّر الوصول للخادم للتحقق من تسجيل الدخول.';
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* PWA اختياري */ });
}
