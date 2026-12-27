{
(function () {
'use strict';
function _rand(seed, i) {
const v = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453;
return v - Math.floor(v);
}
function _sceneSeed(scene) {
const s = String(scene.type || '') + '|' + String(scene.title || '') + '|' +
String(scene.subtitle || '') + '|' + String(scene.color || '');
let h = 2166136261;
for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
return (h >>> 0) % 100000 / 997;
}
function _shade(hex, amt) {
if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return hex;
const c = [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + amt)));
return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
function _rgba(hex, a) {
if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return 'rgba(255,255,255,' + a + ')';
const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
}
function _wrap(v, span) { return ((v % span) + span) % span; }
function _cloud(ctx, x, y, s, color, alpha) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.beginPath(); ctx.ellipse(x, y, 58 * s, 19 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x - 34 * s, y + 5 * s, 36 * s, 14 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 36 * s, y + 4 * s, 40 * s, 15 * s, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 4 * s, y - 13 * s, 34 * s, 16 * s, 0, 0, 7); ctx.fill();
ctx.restore();
}
function _cloudLayer(ctx, W, H, t, seed, dark) {
const k = W / 854;
for (let i = 0; i < 5; i++) {
const speed = 6 + _rand(seed, i * 3 + 1) * 11;
const x = _wrap(_rand(seed, i * 3) * (W + 340) + t * speed, W + 340) - 170;
const y = H * (0.07 + _rand(seed, i * 3 + 2) * 0.2);
const s = (0.55 + _rand(seed, i * 7 + 4) * 0.75) * k;
_cloud(ctx, x, y, s, dark ? '#3b4a6b' : '#ffffff', dark ? 0.42 : 0.78);
}
}
function _birds(ctx, W, H, t, seed, color) {
ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
for (let i = 0; i < 5; i++) {
const speed = 20 + _rand(seed, i * 5 + 1) * 16;
const x = _wrap(_rand(seed, i * 5) * (W + 160) + t * speed, W + 160) - 80;
const y = H * (0.12 + _rand(seed, i * 5 + 2) * 0.22) + Math.sin(t * 1.7 + i * 2.1) * 7;
const s = 9 + _rand(seed, i * 5 + 3) * 8, flap = Math.sin(t * 7.5 + i * 1.9) * s * 0.5;
ctx.lineWidth = Math.max(1.8, s * 0.17);
ctx.beginPath();
ctx.moveTo(x - s, y - flap);
ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.55 - flap * 0.4, x, y);
ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.55 - flap * 0.4, x + s, y - flap);
ctx.stroke();
}
ctx.restore();
}
function _sparkle(ctx, x, y, s, alpha, color) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.beginPath();
ctx.moveTo(x, y - s);
ctx.quadraticCurveTo(x + s * 0.18, y - s * 0.18, x + s, y);
ctx.quadraticCurveTo(x + s * 0.18, y + s * 0.18, x, y + s);
ctx.quadraticCurveTo(x - s * 0.18, y + s * 0.18, x - s, y);
ctx.quadraticCurveTo(x - s * 0.18, y - s * 0.18, x, y - s);
ctx.fill(); ctx.restore();
}
function _particles(ctx, W, H, t, seed, kind, color) {
const base = ctx.globalAlpha, count = 32;
for (let i = 0; i < count; i++) {
const r1 = _rand(seed, i * 4), r2 = _rand(seed, i * 4 + 1), r3 = _rand(seed, i * 4 + 2);
let x, y;
if (kind === 'leaf' || kind === 'petal' || kind === 'flake') {
x = _wrap(r1 * W + Math.sin(t * 1.3 + i * 1.7) * 26 + t * 9, W + 40) - 20;
y = _wrap(r2 * (H + 50) + t * (26 + r3 * 34), H + 50) - 25;
} else if (kind === 'dust') {
x = _wrap(r1 * (W + 80) + t * (26 + r3 * 38), W + 80) - 40;
y = H * (0.45 + r2 * 0.5) + Math.sin(t * 1.8 + i) * 9;
} else { 
x = _wrap(r1 * W + Math.sin(t * 0.7 + i * 2.3) * 18, W);
y = _wrap(r2 * H - t * (7 + r3 * 13), H);
}
const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.9 + i * 1.37));
if (i % 6 === 0 && (kind === 'sparkle' || kind === 'firefly')) {
_sparkle(ctx, x, y, 5 + r3 * 6, tw * 0.9, color);
continue;
}
ctx.globalAlpha = base * tw * (kind === 'flake' ? 0.55 : 0.85);
ctx.fillStyle = color;
if (kind === 'firefly') { 
ctx.globalAlpha = base * tw * 0.22;
ctx.beginPath(); ctx.arc(x, y, 7 + r3 * 5, 0, 7); ctx.fill();
ctx.globalAlpha = base * tw;
}
ctx.beginPath();
if (kind === 'leaf' || kind === 'petal')
ctx.ellipse(x, y, 6 + r3 * 5, 3.4 + r3 * 2.6, t * 1.6 + i, 0, 7);
else
ctx.arc(x, y, kind === 'flake' ? 2.6 + r3 * 3.2 : 1.6 + r3 * 2.4, 0, 7);
ctx.fill();
}
ctx.globalAlpha = base;
}
function _grassForeground(ctx, W, H, t, seed, dark, flowers) {
const base = ctx.globalAlpha;
ctx.save(); ctx.lineCap = 'round';
for (let i = 0; i < 44; i++) {
const x = _rand(seed, i * 3) * W, h = 15 + _rand(seed, i * 3 + 1) * 30;
const sway = Math.sin(t * 1.7 + i * 0.9) * 5;
ctx.strokeStyle = dark ? (i % 2 ? '#14532d' : '#0f4028') : (i % 2 ? '#22c55e' : '#16a34a');
ctx.globalAlpha = base * (0.55 + _rand(seed, i * 3 + 2) * 0.45);
ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(x, H + 2);
ctx.quadraticCurveTo(x + sway * 0.4, H - h * 0.6, x + sway, H - h);
ctx.stroke();
}
if (flowers) {
const cols = ['#f472b6', '#facc15', '#ffffff', '#c084fc', '#fb923c'];
for (let i = 0; i < 16; i++) {
const x = _rand(seed, 200 + i * 3) * W, y = H - 4 - _rand(seed, 201 + i * 3) * 26;
ctx.globalAlpha = base * 0.95; ctx.fillStyle = cols[i % cols.length];
ctx.beginPath(); ctx.arc(x + Math.sin(t * 1.7 + i) * 3, y, 3.2, 0, 7); ctx.fill();
}
}
ctx.restore(); ctx.globalAlpha = base;
}
function _mist(ctx, W, H, t, seed, yFrac, alpha) {
for (let i = 0; i < 4; i++) {
const x = _wrap(_rand(seed, 300 + i * 3) * (W + 420) + t * (8 + i * 4), W + 420) - 210;
_cloud(ctx, x, H * yFrac + Math.sin(t * 0.6 + i * 2) * 6, 2.1 + _rand(seed, 301 + i * 3), '#ffffff', alpha);
}
}
function _vignette(ctx, W, H) {
ctx.save(); ctx.shadowBlur = 0;
const g = ctx.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.42, W / 2, H * 0.52, Math.max(W, H) * 0.74);
g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.36)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
const top = ctx.createLinearGradient(0, 0, 0, H * 0.2);
top.addColorStop(0, 'rgba(0,0,0,.24)'); top.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = top; ctx.fillRect(0, 0, W, H * 0.2);
ctx.restore();
}
function _miniHeart(ctx, x, y, s, color, alpha) {
ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
ctx.translate(x, y); ctx.scale(s, s);
ctx.beginPath(); ctx.moveTo(0, 30);
ctx.bezierCurveTo(-46, 2, -37, -33, -17, -33);
ctx.bezierCurveTo(-5, -33, 0, -22, 0, -14);
ctx.bezierCurveTo(0, -22, 5, -33, 17, -33);
ctx.bezierCurveTo(37, -33, 46, 2, 0, 30);
ctx.fill(); ctx.restore();
}
function _foreground(ctx, W, H, scene, t, seed) {
const type = scene.type, base = ctx.globalAlpha;
ctx.save(); ctx.shadowBlur = 0;
if (type === 'sea') {
ctx.strokeStyle = 'rgba(224,242,254,.8)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
for (let i = 0; i < 14; i++) {
const x = _wrap(_rand(seed, i * 3) * (W + 90) + t * (16 + i * 2), W + 90) - 45;
const y = H * (0.7 + _rand(seed, i * 3 + 1) * 0.26);
ctx.globalAlpha = base * (0.3 + _rand(seed, i * 3 + 2) * 0.5);
ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 17, y - 7, x + 34, y); ctx.stroke();
}
ctx.globalAlpha = base;
const bx = W * 0.13 + Math.sin(t * 0.45) * 16, by = H * 0.8 + Math.sin(t * 1.9) * 4;
ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(bx, by - 62); ctx.lineTo(bx, by + 4); ctx.stroke();
ctx.fillStyle = '#f8fafc';
ctx.beginPath(); ctx.moveTo(bx + 4, by - 58); ctx.lineTo(bx + 4, by - 4); ctx.lineTo(bx + 40, by - 4); ctx.fill();
ctx.fillStyle = scene.color || '#fbbf24';
ctx.beginPath(); ctx.moveTo(bx - 4, by - 48); ctx.lineTo(bx - 4, by - 4); ctx.lineTo(bx - 31, by - 4); ctx.fill();
ctx.fillStyle = '#92400e';
ctx.beginPath(); ctx.moveTo(bx - 46, by); ctx.lineTo(bx + 46, by);
ctx.lineTo(bx + 32, by + 19); ctx.lineTo(bx - 32, by + 19); ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,.4)';
ctx.beginPath(); ctx.ellipse(bx, by + 26, 40, 4, 0, 0, 7); ctx.fill();
_particles(ctx, W, H, t, seed, 'sparkle', '#bae6fd');
} else if (type === 'city') {
ctx.fillStyle = 'rgba(5,8,20,.88)'; ctx.fillRect(0, H * 0.925, W, H * 0.075);
ctx.fillStyle = 'rgba(250,204,21,.85)';
const off = _wrap(t * 110, 72);
for (let x = -72 + off; x < W; x += 72) ctx.fillRect(x, H * 0.962, 36, 4);
for (let i = 0; i < 4; i++) { 
const x = W * (0.1 + i * 0.27), y = H * 0.925;
ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 52); ctx.stroke();
ctx.fillStyle = 'rgba(253,230,138,.2)';
ctx.beginPath(); ctx.arc(x, y - 56, 24, 0, 7); ctx.fill();
ctx.fillStyle = '#fde68a';
ctx.beginPath(); ctx.arc(x, y - 56, 6, 0, 7); ctx.fill();
}
for (let i = 0; i < 3; i++) { 
const dir = i % 2 ? -1 : 1;
const x = dir > 0 ? _wrap(_rand(seed, i * 7) * (W + 220) + t * 190, W + 220) - 110
: W + 110 - _wrap(_rand(seed, i * 7) * (W + 220) + t * 160, W + 220);
ctx.strokeStyle = dir > 0 ? 'rgba(254,249,195,.9)' : 'rgba(248,113,113,.9)';
ctx.lineWidth = 4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, H * (0.945 + i * 0.02)); ctx.lineTo(x + dir * 54, H * (0.945 + i * 0.02)); ctx.stroke();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
} else if (type === 'forest') {
_particles(ctx, W, H, t, seed, 'leaf', '#4ade80');
_particles(ctx, W, H, t + 40, seed + 9, 'firefly', '#fde68a');
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'space' || type === 'orb') {
for (const [fx, fy, col] of [[0.24, 0.3, 'rgba(99,102,241,.30)'], [0.78, 0.72, 'rgba(168,85,247,.26)']]) {
const g = ctx.createRadialGradient(W * fx, H * fy, 8, W * fx, H * fy, W * 0.34);
g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
const ph = (t % 7) / 7; 
if (ph < 0.16) {
const p = ph / 0.16, x = W * (0.18 + p * 0.55), y = H * (0.1 + p * 0.3);
ctx.strokeStyle = 'rgba(224,242,254,.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 92, y - 48); ctx.stroke();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#e9d5ff');
} else if (type === 'moon') {
_mist(ctx, W, H, t, seed, 0.82, 0.1);
_particles(ctx, W, H, t, seed, 'firefly', '#fde68a');
_grassForeground(ctx, W, H, t, seed, true, false);
} else if (type === 'sun' || type === 'sky' || type === 'farm' || type === 'school') {
_particles(ctx, W, H, t, seed, type === 'school' ? 'petal' : 'pollen',
type === 'school' ? '#f9a8d4' : '#fde68a');
if (type === 'farm') for (let i = 0; i < 3; i++) { 
const x = W * (0.2 + i * 0.28) + Math.sin(t * 0.8 + i * 2.4) * 46;
const y = H * (0.52 + i * 0.1) + Math.sin(t * 2.2 + i * 3) * 15;
const flap = 0.45 + Math.abs(Math.sin(t * 11 + i * 2)) * 0.55;
ctx.fillStyle = ['#f472b6', '#38bdf8', '#c084fc'][i];
ctx.beginPath(); ctx.ellipse(x - 9 * flap, y, 10 * flap, 6.5, -0.5, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 9 * flap, y, 10 * flap, 6.5, 0.5, 0, 7); ctx.fill();
ctx.fillStyle = '#1f2937'; ctx.fillRect(x - 1.6, y - 8, 3.2, 16);
}
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'mountain') {
_mist(ctx, W, H, t, seed, 0.42, 0.16);
_mist(ctx, W, H, t + 30, seed + 5, 0.68, 0.11);
_particles(ctx, W, H, t, seed, 'sparkle', '#e0f2fe');
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'heart') {
for (let i = 0; i < 10; i++) {
const x = _rand(seed, i * 3) * W + Math.sin(t * 1.1 + i * 2) * 16;
const y = H + 36 - _wrap(_rand(seed, i * 3 + 1) * (H + 90) + t * (22 + _rand(seed, i * 3 + 2) * 26), H + 90);
_miniHeart(ctx, x, y, 0.34 + _rand(seed, i * 5) * 0.5,
['#f472b6', '#fb7185', '#c084fc'][i % 3], 0.5 + _rand(seed, i * 7) * 0.45);
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fbcfe8');
} else if (type === 'desert') {
_particles(ctx, W, H, t, seed, 'dust', '#fcd9a0');
const x = _wrap(t * 58, W + 140) - 70; 
const y = H * 0.9 - Math.abs(Math.sin(t * 3.2)) * 15;
ctx.strokeStyle = 'rgba(146,64,14,.85)'; ctx.lineWidth = 2.6;
ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.stroke();
for (let i = 0; i < 5; i++) {
const a = t * 3.4 + i * Math.PI * 2 / 5;
ctx.beginPath();
ctx.moveTo(x + Math.cos(a) * 17, y + Math.sin(a) * 17);
ctx.quadraticCurveTo(x, y, x + Math.cos(a + 2.2) * 17, y + Math.sin(a + 2.2) * 17);
ctx.stroke();
}
} else if (type === 'river') {
_particles(ctx, W, H, t, seed, 'sparkle', '#bae6fd');
ctx.strokeStyle = '#1e8a4c'; ctx.lineWidth = 4; ctx.lineCap = 'round';
for (let i = 0; i < 12; i++) { 
const x = (i < 6 ? W * 0.03 + i * 13 : W * 0.97 - (i - 6) * 13);
const sway = Math.sin(t * 1.6 + i * 1.3) * 6, h = 52 + _rand(seed, i * 3) * 44;
ctx.beginPath(); ctx.moveTo(x, H);
ctx.quadraticCurveTo(x + sway * 0.4, H - h * 0.6, x + sway, H - h); ctx.stroke();
ctx.fillStyle = '#7c4a21';
ctx.beginPath(); ctx.ellipse(x + sway, H - h - 9, 4.4, 12, sway * 0.02, 0, 7); ctx.fill();
}
_grassForeground(ctx, W, H, t, seed, false, true);
} else if (type === 'rain') {
ctx.strokeStyle = 'rgba(186,230,253,.75)'; ctx.lineWidth = 2.2;
for (let i = 0; i < 16; i++) { 
const p = (t * 1.35 + _rand(seed, i * 3)) % 1;
const x = _rand(seed, i * 3 + 1) * W, y = H * (0.9 + _rand(seed, i * 3 + 2) * 0.09);
ctx.globalAlpha = base * (1 - p) * 0.8;
ctx.beginPath(); ctx.ellipse(x, y, 6 + p * 30, (6 + p * 30) * 0.26, 0, 0, 7); ctx.stroke();
}
ctx.globalAlpha = base;
_mist(ctx, W, H, t, seed, 0.86, 0.09);
} else if (type === 'snow') {
_particles(ctx, W, H, t, seed, 'flake', '#ffffff'); 
_particles(ctx, W, H, t + 25, seed + 4, 'sparkle', '#ffffff');
} else if (type === 'mosque') {
for (let i = 0; i < 9; i++) { 
const x = W * (0.16 + i * 0.085);
const y = H * 0.6 + Math.sin(i / 8 * Math.PI) * H * 0.045 + Math.sin(t * 1.8 + i) * 3;
const flick = 0.75 + 0.25 * Math.sin(t * 5 + i * 2.7);
ctx.fillStyle = 'rgba(251,191,36,' + (0.16 * flick) + ')';
ctx.beginPath(); ctx.arc(x, y, 21, 0, 7); ctx.fill();
ctx.fillStyle = '#fbbf24';
ctx.beginPath(); ctx.arc(x, y, 5.4, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(253,230,138,.55)'; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x, y - 6); ctx.stroke();
}
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
} else if (type === 'rocket') {
for (let i = 0; i < 26; i++) { 
const p = (t * (0.55 + _rand(seed, i * 3) * 0.6) + _rand(seed, i * 3 + 1)) % 1;
const x = W / 2 + (_rand(seed, i * 3 + 2) - 0.5) * W * (0.1 + p * 0.34);
const y = H * (0.96 - p * 0.42);
ctx.globalAlpha = base * (1 - p);
ctx.fillStyle = ['#fdba74', '#fde68a', '#ffffff'][i % 3];
ctx.beginPath(); ctx.arc(x, y, 2 + (1 - p) * 2.6, 0, 7); ctx.fill();
}
ctx.globalAlpha = base;
for (let i = 0; i < 6; i++) { 
const p = (t * 0.4 + i / 6) % 1, dir = i % 2 ? 1 : -1;
_cloud(ctx, W / 2 + dir * (50 + p * W * 0.3), H * (0.9 - p * 0.05),
0.7 + p * 1.5, '#cbd5e1', 0.34 * (1 - p));
}
_particles(ctx, W, H, t, seed, 'sparkle', '#e9d5ff');
} else {
_particles(ctx, W, H, t, seed, 'sparkle', '#fde68a');
}
ctx.restore(); ctx.globalAlpha = base;
}
function _clamp01(v) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }
function _ease(v) { v = _clamp01(v); return v * v * (3 - 2 * v); }
function _lerp(a, b, p) { return a + (b - a) * p; }
function _styleKind(scene) {
const s = String((scene && scene.style) || '').toLowerCase();
if (s === 'neon' || s.includes('نيون')) return 'neon';
if (s === 'anime' || s.includes('انمي') || s.includes('أنمي')) return 'anime';
if (s === 'watercolor' || s.includes('مائي')) return 'watercolor';
if (s === 'pixel' || s.includes('بكسل') || s.includes('بيكسل')) return 'pixel';
if (s === 'golden' || s.includes('ذهبي') || s.includes('دهبي')) return 'golden';
if (s === 'minimal' || s.includes('بسيط')) return 'minimal';
if (s === 'cartoon' || s.includes('كرتون')) return 'cartoon';
return 'natural';
}
function _characterKind(scene) {
const c = String((scene && scene.character) || '').trim().toLowerCase();
if (!c || c === 'none' || c === 'null') return null;
const aliases = {
boy: 'boy', 'ولد': 'boy', girl: 'girl', 'بنت': 'girl', child: 'child', 'طفل': 'child',
man: 'man', 'رجل': 'man', woman: 'woman', 'امرأة': 'woman', 'امراه': 'woman',
robot: 'robot', 'روبوت': 'robot', cat: 'cat', 'قط': 'cat', 'قطة': 'cat',
dog: 'dog', 'كلب': 'dog', person: 'person', character: 'person', 'شخصية': 'person',
horse: 'horse', 'حصان': 'horse', lion: 'lion', 'أسد': 'lion', 'اسد': 'lion',
bird: 'bird', 'عصفور': 'bird', dragon: 'dragon', 'تنين': 'dragon',
camel: 'camel', 'جمل': 'camel', elephant: 'elephant', 'فيل': 'elephant',
fish: 'fish', 'سمكة': 'fish', 'سمكه': 'fish', butterfly: 'butterfly', 'فراشة': 'butterfly',
};
return aliases[c] || 'person';
}
function _applyCamera(ctx, W, H, scene, sp) {
const cam = String(scene.camera || '').toLowerCase().replace(/_/g, '-')
.replace('zoomin', 'zoom-in').replace('zoomout', 'zoom-out')
.replace('panleft', 'pan-left').replace('panright', 'pan-right');
const p = _ease(sp);
let scale = 1, tx = 0;
if (scene.shot === 'close-up') scale = 1.28;
else if (scene.shot === 'aerial') { scale = 1.08; tx = _lerp(W * 0.05, -W * 0.05, p); }
else if (scene.shot === 'wide-shot') scale = 0.96;
if (cam === 'zoom-in') scale = _lerp(1.03, 1.2, p);
else if (cam === 'zoom-out') scale = _lerp(1.2, 1.03, p);
else if (cam === 'pan-left') { scale = 1.13; tx = _lerp(W * 0.04, -W * 0.04, p); }
else if (cam === 'pan-right') { scale = 1.13; tx = _lerp(-W * 0.04, W * 0.04, p); }
ctx.translate(W / 2 + tx, H / 2);
ctx.scale(scale, scale);
ctx.translate(-W / 2, -H / 2);
}
function _subtitleLayout(subtitle) {
const words = String(subtitle || '').split(/\s+/).filter(Boolean);
const lines = [];
let line = [], len = 0;
words.forEach((word, index) => {
if (line.length && len + 1 + word.length > 46) { lines.push(line); line = []; len = 0; }
len += (line.length ? 1 : 0) + word.length;
line.push({ word, index });
});
if (line.length) lines.push(line);
return { words, lines };
}
function _styleWash(ctx, W, H, scene, style, t) {
if (style === 'natural') return;
const base = ctx.globalAlpha;
ctx.save();
if (style === 'neon') {
ctx.fillStyle = 'rgba(2,0,26,.3)'; ctx.fillRect(0, 0, W, H);
const cols = ['#22d3ee', '#e879f9', '#818cf8'];
ctx.lineCap = 'round';
for (let i = 0; i < 3; i++) { 
const y = H * (0.7 + i * 0.09);
ctx.globalAlpha = base * (0.4 + 0.25 * Math.abs(Math.sin(t * 2 + i * 1.4)));
ctx.strokeStyle = cols[i]; ctx.lineWidth = 2.4;
ctx.shadowBlur = 14; ctx.shadowColor = cols[i];
ctx.beginPath(); ctx.moveTo(W * 0.04, y); ctx.lineTo(W * 0.96, y); ctx.stroke();
}
ctx.shadowBlur = 10;
for (let i = 0; i < 7; i++) { 
ctx.globalAlpha = base * 0.3;
ctx.strokeStyle = cols[i % 3]; ctx.shadowColor = cols[i % 3]; ctx.lineWidth = 1.6;
ctx.beginPath(); ctx.moveTo(W / 2, H * 0.7);
ctx.lineTo(W * (0.02 + i * 0.16), H); ctx.stroke();
}
} else if (style === 'anime') {
ctx.fillStyle = 'rgba(125,211,252,.12)'; ctx.fillRect(0, 0, W, H);
ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
for (let i = 0; i < 16; i++) { const x = (i * 97 + t * 130) % (W + 160) - 80;
ctx.beginPath(); ctx.moveTo(x, (i * 53) % H); ctx.lineTo(x - 70, (i * 53) % H + 46); ctx.stroke(); }
} else if (style === 'watercolor') {
const cols = ['rgba(56,189,248,.16)','rgba(244,114,182,.14)','rgba(250,204,21,.13)','rgba(74,222,128,.13)'];
for (let i = 0; i < 12; i++) { ctx.fillStyle = cols[i % 4];
ctx.beginPath(); ctx.ellipse((i * 173) % W, (i * 89) % H, 90 + (i % 3) * 36, 42 + (i % 4) * 12, i, 0, 7); ctx.fill(); }
ctx.fillStyle = 'rgba(255,247,237,.10)'; ctx.fillRect(0, 0, W, H);
} else if (style === 'pixel') {
const cols = ['#38bdf8','#f472b6','#facc15','#22c55e','#ffffff'];
for (let i = 0; i < 90; i++) { ctx.globalAlpha = base * (0.10 + (i % 5) * 0.05); ctx.fillStyle = cols[i % 5];
ctx.fillRect(((i * 137) % Math.max(1, W - 16)), ((i * 83) % Math.max(1, H - 16)), 16, 16); }
} else if (style === 'golden') {
ctx.fillStyle = 'rgba(245,158,11,.16)'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#fde68a';
for (let i = 0; i < 34; i++) { ctx.globalAlpha = base * (0.35 + 0.6 * Math.abs(Math.sin(t * 2 + i)));
ctx.beginPath(); ctx.arc((i * 113) % W, (i * 67) % H, 2.4, 0, 7); ctx.fill(); }
} else if (style === 'minimal') {
ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(0, 0, W, H);
ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.36, 0, 7); ctx.stroke();
} else { 
ctx.fillStyle = 'rgba(255,140,0,.1)'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = 'rgba(0,170,255,.07)'; ctx.fillRect(0, 0, W, H * 0.55);
ctx.fillStyle = 'rgba(255,255,255,.5)';
for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
ctx.globalAlpha = base * (0.35 - r * 0.07);
ctx.beginPath(); ctx.arc(26 + c * 22 + (r % 2) * 11, 26 + r * 22, 4.6 - r * 0.7, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(W - 26 - c * 22 - (r % 2) * 11, 26 + r * 22, 4.6 - r * 0.7, 0, 7); ctx.fill();
}
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _styleFrame(ctx, W, H, style, t) {
if (style === 'natural') return;
const base = ctx.globalAlpha;
ctx.save();
if (style === 'neon') {
const g = ctx.createLinearGradient(0, 0, W, H);
g.addColorStop(0, '#22d3ee'); g.addColorStop(0.5, '#818cf8'); g.addColorStop(1, '#e879f9');
ctx.strokeStyle = g; ctx.lineWidth = 3;
ctx.shadowBlur = 16 + Math.sin(t * 3) * 5; ctx.shadowColor = '#22d3ee';
ctx.beginPath(); ctx.rect(10, 10, W - 20, H - 20); ctx.stroke();
ctx.globalAlpha = base * 0.65; ctx.lineWidth = 1.4; ctx.shadowColor = '#e879f9';
ctx.beginPath(); ctx.rect(18, 18, W - 36, H - 36); ctx.stroke();
} else if (style === 'golden') {
ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 5; ctx.shadowBlur = 14; ctx.shadowColor = '#f59e0b';
ctx.beginPath(); ctx.rect(10, 10, W - 20, H - 20); ctx.stroke();
ctx.strokeStyle = 'rgba(255,247,204,.85)'; ctx.lineWidth = 2;
ctx.beginPath(); ctx.rect(19, 19, W - 38, H - 38); ctx.stroke();
} else if (style === 'anime' || style === 'watercolor' || style === 'pixel' || style === 'minimal') {
ctx.strokeStyle = style === 'anime' ? '#f9a8d4' : style === 'pixel' ? '#22c55e' : 'rgba(255,255,255,.75)';
ctx.lineWidth = style === 'pixel' ? 8 : 3;
ctx.beginPath(); ctx.rect(8, 8, W - 16, H - 16); ctx.stroke();
} else { 
ctx.strokeStyle = '#111827'; ctx.lineWidth = 10;
ctx.beginPath(); ctx.rect(5, 5, W - 10, H - 10); ctx.stroke();
ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.rect(14, 14, W - 28, H - 28); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _drawCharacter(ctx, W, H, scene, t, sp, groundY, style) {
const kind = _characterKind(scene);
if (!kind) return;
const base = ctx.globalAlpha, k = H / 480;
const x = _lerp(W * 0.15, W * 0.85, _ease(sp));
const walk = Math.sin(t * 9);
const animal = ['cat', 'dog', 'horse', 'lion', 'camel', 'elephant'].includes(kind);
const flying = kind === 'bird' || kind === 'dragon' || kind === 'butterfly' || kind === 'fish';
const hop = Math.abs(Math.sin(t * 4.5)) * (animal ? 11 : 6) * k;
const outline = style === 'cartoon' ? '#111827' : style === 'neon' ? '#67e8f9' : null;
ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
if (style === 'neon') { ctx.shadowBlur = 15; ctx.shadowColor = '#22d3ee'; }
const fillStroke = color => {
ctx.fillStyle = color; ctx.fill();
if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = 3 * k; ctx.stroke(); }
};
const limb = (x1, y1, x2, y2, color, w) => {
if (outline) {
ctx.strokeStyle = outline; ctx.lineWidth = (w + 3.4) * k;
ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
ctx.strokeStyle = color; ctx.lineWidth = w * k;
ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
};
ctx.globalAlpha = base * 0.35; ctx.fillStyle = '#000'; ctx.shadowBlur = 0;
ctx.beginPath();
ctx.ellipse(x, groundY + 5 * k, (animal ? 40 : flying ? 30 : 25) * k * (1 - Math.min(0.35, hop / (34 * k))), 6 * k, 0, 0, 7);
ctx.fill(); ctx.globalAlpha = base;
if (style === 'neon') { ctx.shadowBlur = 15; ctx.shadowColor = '#22d3ee'; }
if (animal) {
const u = k, bodyY = groundY - hop - 32 * u;
const fur = kind === 'cat' ? '#f59e0b' : '#b45309';
const wag = Math.sin(t * 7) * 9 * u;
limb(x - 30 * u, bodyY - 4 * u, x - 52 * u, bodyY - 26 * u + wag, fur, 7); 
for (const [lx, ph] of [[-22, 0], [-12, Math.PI], [16, Math.PI], [26, 0]])
limb(x + lx * u, bodyY + 10 * u, x + lx * u + Math.sin(t * 9 + ph) * 11 * u, groundY - hop, fur, 7);
ctx.beginPath(); ctx.ellipse(x, bodyY, 34 * u, 18 * u, 0, 0, 7); fillStroke(fur);
if (kind === 'dog') { 
ctx.beginPath(); ctx.ellipse(x - 8 * u, bodyY - 4 * u, 13 * u, 9 * u, 0.4, 0, 7);
ctx.fillStyle = '#92400e'; ctx.fill();
} else { 
ctx.strokeStyle = 'rgba(146,64,14,.7)'; ctx.lineWidth = 3.4 * u;
for (const sx of [-16, -4, 8]) {
ctx.beginPath(); ctx.moveTo(x + sx * u, bodyY - 15 * u);
ctx.lineTo(x + (sx + 3) * u, bodyY + 2 * u); ctx.stroke();
}
}
const hx = x + 40 * u, hy = bodyY - 16 * u;
if (kind === 'cat') for (const ex of [-11, 9]) { 
ctx.beginPath(); ctx.moveTo(hx + ex * u - 6 * u, hy - 10 * u);
ctx.lineTo(hx + ex * u, hy - 26 * u); ctx.lineTo(hx + ex * u + 7 * u, hy - 9 * u);
ctx.closePath(); fillStroke(fur);
} else { 
ctx.beginPath(); ctx.ellipse(hx - 12 * u, hy - 2 * u, 7 * u, 15 * u, 0.35, 0, 7);
fillStroke('#92400e');
}
ctx.beginPath(); ctx.arc(hx, hy, 17 * u, 0, 7); fillStroke(fur);
ctx.beginPath(); ctx.ellipse(hx + 14 * u, hy + 6 * u, 10 * u, 7 * u, 0, 0, 7);
fillStroke(kind === 'cat' ? '#fde68a' : '#d6a05a');
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 6 * u, hy - 4 * u, 2.6 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(hx + 22 * u, hy + 3 * u, 3 * u, 0, 7); ctx.fill();
ctx.strokeStyle = scene.color || '#ef4444'; ctx.lineWidth = 5 * u; 
ctx.beginPath(); ctx.arc(hx - 8 * u, hy + 8 * u, 12 * u, 0.4, 2.4); ctx.stroke();
} else if (['horse', 'lion', 'camel', 'elephant'].includes(kind)) {
const u = k * (kind === 'elephant' ? 1.12 : 1);
const gallop = kind === 'horse' ? Math.abs(Math.sin(t * 7)) * 10 * u : hop * 0.4;
const bodyY = groundY - gallop - 52 * u;
const coat = { horse: '#8a5a33', lion: '#d99a3d', camel: '#c99a5b', elephant: '#94a3b8' }[kind];
const dark = { horse: '#5b3413', lion: '#92400e', camel: '#8a5a33', elephant: '#64748b' }[kind];
const speed = kind === 'horse' ? 11 : 7;
limb(x - 44 * u, bodyY - 6 * u, x - 66 * u, bodyY - 34 * u + Math.sin(t * 6) * 8 * u, dark, 8); 
for (const [lx, ph] of [[-34, 0], [-20, Math.PI], [26, Math.PI], [40, 0]])
limb(x + lx * u, bodyY + 16 * u, x + lx * u + Math.sin(t * speed + ph) * (kind === 'horse' ? 20 : 11) * u, groundY - gallop, dark, kind === 'elephant' ? 13 : 9);
ctx.beginPath(); ctx.ellipse(x, bodyY, 52 * u, 27 * u, 0, 0, 7); fillStroke(coat);
if (kind === 'camel') for (const hx of [-20, 14]) { 
ctx.beginPath(); ctx.ellipse(x + hx * u, bodyY - 30 * u, 17 * u, 15 * u, 0, Math.PI, 0); fillStroke(coat);
}
if (kind === 'horse') { 
ctx.beginPath(); ctx.roundRect(x - 18 * u, bodyY - 34 * u, 36 * u, 18 * u, 7 * u);
fillStroke(scene.color || '#6366f1');
}
const hx = x + 58 * u, hy = bodyY - (kind === 'lion' ? 22 : 38) * u;
if (kind === 'lion') { 
for (let i = 0; i < 12; i++) {
const a = i * Math.PI / 6;
ctx.beginPath();
ctx.moveTo(hx + Math.cos(a) * 24 * u, hy + Math.sin(a) * 24 * u);
ctx.lineTo(hx + Math.cos(a + 0.26) * 40 * u, hy + Math.sin(a + 0.26) * 40 * u);
ctx.lineTo(hx + Math.cos(a + 0.52) * 24 * u, hy + Math.sin(a + 0.52) * 24 * u);
ctx.closePath(); fillStroke(dark);
}
}
if (kind === 'horse' || kind === 'camel') { 
limb(x + 38 * u, bodyY - 14 * u, hx - 6 * u, hy + 8 * u, coat, 20);
limb(x + 30 * u, bodyY - 22 * u, hx - 14 * u, hy - 2 * u, dark, 8);
}
ctx.beginPath(); ctx.ellipse(hx, hy, (kind === 'elephant' ? 30 : 24) * u, (kind === 'elephant' ? 28 : 18) * u, kind === 'horse' || kind === 'camel' ? 0.4 : 0, 0, 7);
fillStroke(coat);
if (kind === 'elephant') { 
ctx.beginPath(); ctx.ellipse(hx - 16 * u, hy, 17 * u, 24 * u, 0.15, 0, 7); fillStroke(dark);
const sway = Math.sin(t * 3.2) * 9 * u;
limb(hx + 24 * u, hy + 4 * u, hx + 40 * u + sway, hy + 42 * u, coat, 13);
limb(hx + 40 * u + sway, hy + 42 * u, hx + 34 * u + sway, hy + 62 * u, coat, 10);
ctx.beginPath(); ctx.moveTo(hx + 16 * u, hy + 16 * u);
ctx.quadraticCurveTo(hx + 36 * u, hy + 26 * u, hx + 40 * u, hy + 14 * u);
ctx.lineTo(hx + 24 * u, hy + 10 * u); ctx.closePath(); fillStroke('#fff7ed');
}
if (kind === 'horse' || kind === 'camel') { 
ctx.beginPath(); ctx.moveTo(hx - 8 * u, hy - 16 * u); ctx.lineTo(hx - 2 * u, hy - 32 * u);
ctx.lineTo(hx + 6 * u, hy - 15 * u); ctx.closePath(); fillStroke(coat);
ctx.beginPath(); ctx.ellipse(hx + 20 * u, hy + 10 * u, 13 * u, 8 * u, 0.4, 0, 7); fillStroke(dark);
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 8 * u, hy - 6 * u, 3 * u, 0, 7); ctx.fill();
} else if (flying) {
const u = k;
const bob = Math.sin(t * (kind === 'butterfly' ? 6 : 3.4)) * 10 * u;
const cy = groundY - (kind === 'fish' ? 90 : 150) * u + bob;
const flap = Math.sin(t * (kind === 'butterfly' ? 16 : kind === 'bird' ? 13 : 7));
if (kind === 'fish') {
const wag = Math.sin(t * 8) * 12 * u;
ctx.beginPath(); ctx.moveTo(x - 40 * u, cy); ctx.lineTo(x - 74 * u, cy - 26 * u + wag);
ctx.lineTo(x - 66 * u, cy); ctx.lineTo(x - 74 * u, cy + 26 * u + wag); ctx.closePath();
fillStroke('#ea580c');
ctx.beginPath(); ctx.ellipse(x, cy, 50 * u, 28 * u, 0, 0, 7); fillStroke('#fb923c');
ctx.beginPath(); ctx.ellipse(x + 12 * u, cy + 8 * u, 30 * u, 15 * u, 0, 0, 7);
ctx.fillStyle = '#fed7aa'; ctx.fill();
for (const sx of [-22, -2, 18]) {
ctx.strokeStyle = 'rgba(154,52,18,.65)'; ctx.lineWidth = 5 * u;
ctx.beginPath(); ctx.moveTo(x + sx * u, cy - 24 * u);
ctx.quadraticCurveTo(x + (sx + 10) * u, cy, x + sx * u, cy + 24 * u); ctx.stroke();
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(x + 30 * u, cy - 8 * u, 4 * u, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(186,230,253,.9)'; ctx.lineWidth = 2.6 * u;
for (const [bx, by, br] of [[62, -26, 6], [76, -48, 8], [66, -72, 5]]) {
ctx.beginPath(); ctx.arc(x + bx * u, cy + by * u, br * u, 0, 7); ctx.stroke();
}
} else if (kind === 'butterfly') {
const wing = scene.color || '#ec4899', spread = 0.45 + Math.abs(flap) * 0.75;
for (const dir of [-1, 1]) {
ctx.beginPath(); ctx.ellipse(x + dir * 34 * u * spread, cy - 14 * u, 36 * u * spread, 22 * u, dir * -0.5, 0, 7);
fillStroke(wing);
ctx.beginPath(); ctx.ellipse(x + dir * 28 * u * spread, cy + 16 * u, 28 * u * spread, 17 * u, dir * 0.5, 0, 7);
fillStroke('#a855f7');
ctx.beginPath(); ctx.arc(x + dir * 38 * u * spread, cy - 16 * u, 6 * u, 0, 7);
ctx.fillStyle = '#fff'; ctx.fill();
}
ctx.beginPath(); ctx.ellipse(x, cy, 7 * u, 30 * u, 0, 0, 7); fillStroke('#1f2937');
limb(x - 3 * u, cy - 30 * u, x - 20 * u, cy - 48 * u, '#1f2937', 3);
limb(x + 3 * u, cy - 30 * u, x + 20 * u, cy - 48 * u, '#1f2937', 3);
} else {
const dragon = kind === 'dragon';
const body = dragon ? '#16a34a' : '#38bdf8', dark = dragon ? '#14532d' : '#0369a1';
const wingY = cy - 18 * u - flap * (dragon ? 26 : 18) * u;
ctx.beginPath(); 
ctx.moveTo(x - 6 * u, cy - 8 * u);
ctx.quadraticCurveTo(x - 52 * u, wingY - 34 * u, x - 96 * u, wingY - 8 * u);
ctx.quadraticCurveTo(x - 52 * u, cy - 2 * u, x - 6 * u, cy + 8 * u);
ctx.closePath(); fillStroke(dark);
limb(x - 38 * u, cy + 4 * u, x - 82 * u, cy + (dragon ? 16 : 4) * u + Math.sin(t * 5) * 6 * u, dark, dragon ? 11 : 7); 
ctx.beginPath(); ctx.ellipse(x, cy, (dragon ? 54 : 40) * u, (dragon ? 25 : 21) * u, -0.12, 0, 7);
fillStroke(body);
ctx.beginPath(); 
ctx.moveTo(x + 2 * u, cy - 10 * u);
ctx.quadraticCurveTo(x - 34 * u, wingY - 44 * u, x - 78 * u, wingY - 20 * u);
ctx.quadraticCurveTo(x - 34 * u, cy - 4 * u, x + 6 * u, cy + 6 * u);
ctx.closePath(); fillStroke(dragon ? '#22c55e' : '#7dd3fc');
const hx = x + (dragon ? 58 : 42) * u, hy = cy - (dragon ? 22 : 18) * u;
ctx.beginPath(); ctx.arc(hx, hy, (dragon ? 21 : 17) * u, 0, 7); fillStroke(body);
if (dragon) {
for (const dx of [-8, 8]) {
ctx.beginPath(); ctx.moveTo(hx + dx * u, hy - 16 * u);
ctx.lineTo(hx + (dx - 4) * u, hy - 34 * u); ctx.lineTo(hx + (dx + 8) * u, hy - 14 * u);
ctx.closePath(); fillStroke('#fde68a');
}
const fire = 0.7 + Math.abs(Math.sin(t * 6)) * 0.6; 
ctx.beginPath(); ctx.moveTo(hx + 18 * u, hy + 4 * u);
ctx.quadraticCurveTo(hx + 52 * u * fire, hy, hx + 62 * u * fire, hy + 12 * u);
ctx.quadraticCurveTo(hx + 40 * u, hy + 14 * u, hx + 18 * u, hy + 12 * u);
ctx.closePath(); fillStroke('#f97316');
} else {
ctx.beginPath(); ctx.moveTo(hx + 14 * u, hy - 3 * u); ctx.lineTo(hx + 36 * u, hy + 3 * u);
ctx.lineTo(hx + 14 * u, hy + 9 * u); ctx.closePath(); fillStroke('#f59e0b');
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(hx + 6 * u, hy - 4 * u, 3 * u, 0, 7); ctx.fill();
}
} else if (kind === 'robot') {
const u = k, feetY = groundY - hop;
const metal = '#cbd5e1', dark = '#475569', accent = scene.color || '#38bdf8';
limb(x - 10 * u, feetY - 30 * u, x - 10 * u + walk * 13 * u, feetY, dark, 9);
limb(x + 10 * u, feetY - 30 * u, x + 10 * u - walk * 13 * u, feetY, dark, 9);
limb(x - 24 * u, feetY - 66 * u, x - 34 * u - walk * 9 * u, feetY - 38 * u, metal, 9);
limb(x + 24 * u, feetY - 66 * u, x + 34 * u + walk * 9 * u, feetY - 38 * u, metal, 9);
ctx.beginPath(); ctx.roundRect(x - 25 * u, feetY - 76 * u, 50 * u, 50 * u, 12 * u);
fillStroke(metal);
ctx.beginPath(); ctx.arc(x, feetY - 52 * u, 9 * u + Math.sin(t * 5) * 1.6 * u, 0, 7);
fillStroke(accent);
const hy = feetY - 76 * u;
ctx.beginPath(); ctx.roundRect(x - 24 * u, hy - 42 * u, 48 * u, 40 * u, 11 * u);
fillStroke('#e2e8f0');
limb(x, hy - 42 * u, x, hy - 58 * u, dark, 4); 
ctx.beginPath(); ctx.arc(x, hy - 62 * u, 5.5 * u, 0, 7);
fillStroke(Math.sin(t * 6) > 0 ? '#f87171' : '#7f1d1d');
ctx.fillStyle = '#0891b2';
ctx.beginPath(); ctx.arc(x - 10 * u, hy - 24 * u, 5 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(x + 10 * u, hy - 24 * u, 5 * u, 0, 7); ctx.fill();
ctx.strokeStyle = dark; ctx.lineWidth = 3 * u;
ctx.beginPath(); ctx.moveTo(x - 9 * u, hy - 11 * u); ctx.lineTo(x + 9 * u, hy - 11 * u); ctx.stroke();
} else {
const scaleF = kind === 'child' ? 0.68 : kind === 'boy' || kind === 'girl' ? 0.84 : 1;
const u = k * scaleF, feetY = groundY - hop;
const hipY = feetY - 36 * u, shoulderY = hipY - 38 * u;
const headR = 16 * u, headCY = shoulderY - headR - 5 * u;
const skin = '#f2c49b', hair = kind === 'woman' || kind === 'girl' ? '#5b3413' : '#2f2118';
const shirt = { boy: '#2563eb', girl: '#ec4899', child: '#f59e0b', man: '#0f766e', woman: '#9333ea', person: scene.color || '#6366f1' }[kind];
const pants = '#334155', dress = kind === 'girl' || kind === 'woman';
limb(x, hipY, x + walk * 16 * u, feetY, dress ? skin : pants, 10);
limb(x, hipY, x - walk * 16 * u, feetY, dress ? skin : pants, 10);
ctx.fillStyle = '#111827'; 
ctx.beginPath(); ctx.ellipse(x + walk * 16 * u + 4 * u, feetY - 2 * u, 8 * u, 4 * u, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x - walk * 16 * u + 4 * u, feetY - 2 * u, 8 * u, 4 * u, 0, 0, 7); ctx.fill();
limb(x - 13 * u, shoulderY + 7 * u, x - 20 * u - walk * 10 * u, hipY - 2 * u, shirt, 9);
limb(x + 13 * u, shoulderY + 7 * u, x + 20 * u + walk * 10 * u, hipY - 2 * u, shirt, 9);
if (dress) {
ctx.beginPath(); ctx.moveTo(x - 14 * u, shoulderY);
ctx.lineTo(x + 14 * u, shoulderY); ctx.lineTo(x + 26 * u, hipY + 16 * u);
ctx.lineTo(x - 26 * u, hipY + 16 * u); ctx.closePath(); fillStroke(shirt);
} else {
ctx.beginPath(); ctx.roundRect(x - 15 * u, shoulderY, 30 * u, 42 * u, 11 * u);
fillStroke(shirt);
}
if (dress) { 
ctx.beginPath(); ctx.roundRect(x - headR - 4 * u, headCY - headR, (headR + 4 * u) * 2, 48 * u, 13 * u);
fillStroke(hair);
if (kind === 'girl') { ctx.beginPath(); ctx.arc(x, headCY - headR - 5 * u, 8 * u, 0, 7); fillStroke(hair); }
}
ctx.beginPath(); ctx.arc(x, headCY, headR, 0, 7); fillStroke(skin);
if (!dress) { 
ctx.beginPath(); ctx.arc(x, headCY - 2 * u, headR, Math.PI * 1.02, Math.PI * 1.98);
ctx.closePath(); fillStroke(hair);
}
if (kind === 'boy') { 
ctx.beginPath(); ctx.arc(x, headCY - 3 * u, headR + 1 * u, Math.PI, 0); ctx.closePath();
fillStroke('#ef4444');
ctx.beginPath(); ctx.ellipse(x + headR + 5 * u, headCY - 4 * u, 11 * u, 4 * u, 0, 0, 7);
fillStroke('#ef4444');
}
if (kind === 'man') { 
ctx.globalAlpha = base * 0.85;
ctx.beginPath(); ctx.ellipse(x + 3 * u, headCY + 10 * u, 11 * u, 8 * u, 0, 0, 7);
ctx.fillStyle = hair; ctx.fill(); ctx.globalAlpha = base;
}
ctx.fillStyle = '#111827';
ctx.beginPath(); ctx.arc(x + 5 * u, headCY, 2.2 * u, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(x + 12 * u, headCY, 2.2 * u, 0, 7); ctx.fill();
ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2.4 * u;
ctx.beginPath(); ctx.arc(x + 8 * u, headCY + 5 * u, 6 * u, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function _drawSubtitle(ctx, W, H, scene, layout, sp, style, boxH) {
const { words, lines } = layout;
if (!lines.length) return;
const base = ctx.globalAlpha;
const current = Math.min(words.length - 1, Math.floor(_clamp01(sp) * words.length));
const visible = Math.min(3, lines.length);
const curLine = lines.findIndex(l => l.some(w => w.index === current));
const startLine = curLine < 0 ? 0 : Math.max(0, Math.min(curLine - 1, lines.length - visible));
const shown = lines.slice(startLine, startLine + visible);
ctx.fillStyle = style === 'neon' ? 'rgba(4,0,32,.72)' : 'rgba(0,0,0,.55)';
ctx.beginPath(); ctx.roundRect(46, H - boxH - 22, W - 92, boxH, 14); ctx.fill();
if (style !== 'natural') {
ctx.strokeStyle = style === 'neon' ? '#22d3ee' : '#111827';
ctx.lineWidth = style === 'neon' ? 2 : 4;
if (style === 'neon') { ctx.shadowBlur = 12; ctx.shadowColor = '#22d3ee'; }
ctx.beginPath(); ctx.roundRect(46, H - boxH - 22, W - 92, boxH, 14); ctx.stroke();
ctx.shadowBlur = 0;
}
const measure = ctx.measureText
? w => ctx.measureText(w).width
: w => String(w).length * 14;
ctx.textAlign = 'center';
shown.forEach((line, li) => {
const y = H - boxH + 14 + (li + 1) * 36 - 22;
ctx.font = 'bold 27px system-ui,sans-serif'; 
const widths = line.map(({ word }) => measure(word));
const space = Math.max(6, measure(' '));
const total = widths.reduce((a, w) => a + w, 0) + space * (line.length - 1);
let right = W / 2 + total / 2; 
line.forEach((item, wi) => {
const w = widths[wi], cxw = right - w / 2;
if (item.index === current) {
ctx.globalAlpha = base;
ctx.fillStyle = style === 'neon' ? '#e879f9' : '#fde047';
if (style === 'neon') { ctx.shadowBlur = 14; ctx.shadowColor = '#e879f9'; }
ctx.beginPath(); ctx.roundRect(cxw - w / 2 - 7, y - 27, w + 14, 36, 10); ctx.fill();
ctx.shadowBlur = 0;
ctx.font = 'bold 27px system-ui,sans-serif';
ctx.fillStyle = style === 'neon' ? '#fff' : '#1f2937';
} else {
ctx.font = '25px system-ui,sans-serif';
ctx.globalAlpha = base * (item.index < current ? 0.95 : 0.38);
ctx.fillStyle = '#fff';
}
ctx.fillText(item.word, cxw, y);
right -= w + space;
});
});
ctx.globalAlpha = base; ctx.shadowBlur = 0;
}
function drawScene(ctx, W, H, scene, t, progress, fade, sceneProgress) {
scene = scene || {};
t = Number(t) || 0;
const sp = _clamp01(sceneProgress !== undefined ? sceneProgress
: scene.sceneProgress !== undefined ? scene.sceneProgress
: scene.progress !== undefined ? scene.progress : progress);
const fadeA = fade === undefined ? 1 : _clamp01(fade);
const style = _styleKind(scene);
const layout = _subtitleLayout(scene.subtitle);
const boxH = Math.min(3, layout.lines.length) * 36 + 18;
const groundY = layout.lines.length ? H - boxH - 30 : H * 0.9;
const palettes = {
sea: ['#0a1e46', '#1e5aa0'], sky: ['#183c8c', '#78b4f0'], city: ['#080a28', '#321e5a'],
forest: ['#0a3228', '#286e46'], space: ['#020210', '#180a3c'], moon: ['#04061a', '#1e1b4b'],
sun: ['#3c1e5a', '#f0823c'], mountain: ['#101e46', '#5a78b4'], heart: ['#1e0628', '#6e1446'],
orb: ['#04061a', '#1e1b4b'], desert: ['#7c2d12', '#f59e0b'], river: ['#0c4a6e', '#38bdf8'],
rain: ['#1e293b', '#475569'], snow: ['#334e7a', '#b8d4f0'], farm: ['#1d6fb8', '#aee2ff'],
school: ['#2563eb', '#93c5fd'], mosque: ['#1e1b4b', '#7c3a5a'], rocket: ['#020210', '#1e2a5a'],
volcano: ['#1c0a06', '#7c2d12'], underwater: ['#082f49', '#0369a1'], island: ['#0c4a6e', '#38bdf8'],
castle: ['#1e1b4b', '#5b3a6e'], train: ['#123524', '#3f7d5a'], autumn: ['#431407', '#b45309'],
pyramids: ['#7c2d12', '#f2c14e'], plane: ['#183c8c', '#78b4f0'], library: ['#241610', '#6b4423'],
market: ['#451a03', '#b45309'], garden: ['#052e16', '#16a34a'], laboratory: ['#0f172a', '#155e75'],
harbor: ['#082f49', '#0369a1'], workshop: ['#292524', '#92400e'], stadium: ['#052e16', '#15803d'],
};
const [top, bottom] = palettes[scene.type] || palettes.orb;
const seed = _sceneSeed(scene);
ctx.save();
_applyCamera(ctx, W, H, scene, sp);
const g = ctx.createLinearGradient(0, 0, 0, H);
g.addColorStop(0, top); g.addColorStop(0.58, bottom); g.addColorStop(1, _shade(bottom, -36));
ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
ctx.globalAlpha = fadeA;
const glowX = scene.type === 'sea' ? W * 0.8 : W / 2;
const glowY = ['sun', 'heart', 'space', 'orb', 'moon'].includes(scene.type) ? H * 0.46 : H * 0.24;
const glow = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, W * 0.58);
glow.addColorStop(0, _rgba(scene.color || '#6366f1', 0.3));
glow.addColorStop(1, 'rgba(0,0,0,0)');
ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
if (['space', 'moon', 'city', 'orb', 'heart', 'mosque', 'rocket'].includes(scene.type)) {
for (let i = 0; i < 90; i++) {
ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.6 * Math.abs(Math.sin(t * 1.6 + i))) + ')';
ctx.beginPath(); ctx.arc((i * 97) % W, (i * 57) % (H * 0.72), 1 + (i % 3) * 0.7, 0, 7); ctx.fill();
}
}
if (['sea', 'sky', 'city', 'forest', 'moon', 'sun', 'mountain', 'desert', 'river', 'snow', 'farm', 'school', 'mosque', 'island', 'castle', 'train', 'autumn', 'volcano', 'pyramids', 'plane', 'market', 'garden', 'harbor', 'stadium'].includes(scene.type))
_cloudLayer(ctx, W, H, t, seed, ['city', 'moon', 'mosque'].includes(scene.type));
if (['sea', 'sky', 'forest', 'sun', 'mountain', 'desert', 'river', 'farm', 'school', 'island', 'autumn', 'train', 'garden', 'harbor'].includes(scene.type))
_birds(ctx, W, H, t, seed, ['sky', 'farm', 'school', 'sun', 'desert'].includes(scene.type)
? 'rgba(30,41,59,.6)' : 'rgba(255,255,255,.72)');
const cx = W / 2, cy = H / 2 - 26, pulse = 1 + Math.sin(t * 2.4) * 0.05;
ctx.save(); ctx.shadowBlur = 42; ctx.shadowColor = scene.color || '#6366f1';
if (scene.type === 'sea') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.8, H * 0.24, 40, 0, 7); ctx.fill();
ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.66 + Math.sin(x / 46 + t * 2.2) * 10);
ctx.lineTo(W, H); ctx.fill();
} else if (scene.type === 'sky') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.2, 38, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(255,255,255,.92)';
for (let i = 0; i < 6; i++) {
const clx = ((i * 173 + t * (10 + i * 3)) % (W + 240)) - 120, cly = H * (0.12 + (i % 3) * 0.13);
ctx.beginPath(); ctx.ellipse(clx, cly, 72, 24, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx + 40, cly - 14, 48, 20, 0, 0, 7); ctx.fill();
}
ctx.shadowBlur = 0; ctx.fillStyle = '#22783c'; ctx.fillRect(0, H * 0.86, W, H * 0.14);
} else if (scene.type === 'city') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.16, 27, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
let x = -8, i = 0;
while (x < W) {
const w = 58 + ((i * 53) % 56), h = H * (0.34 + ((i * 37) % 42) / 100);
ctx.fillStyle = '#161c34'; ctx.fillRect(x, H - h, w, h);
for (let wy = 16; wy < h - 18; wy += 24) for (let wx = 9; wx < w - 14; wx += 19) {
if ((i + wy + wx) % 3) { ctx.fillStyle = 'rgba(253,224,130,.92)'; ctx.fillRect(x + wx, H - h + wy, 10, 13); }
}
x += w + 7; i++;
}
} else if (scene.type === 'forest') {
ctx.shadowBlur = 0; ctx.fillStyle = '#14532d'; ctx.fillRect(0, H * 0.84, W, H * 0.16);
for (let i = 0; i < 8; i++) {
const x = (i + 0.5) * W / 8, h = H * (0.36 + (i % 3) * 0.09), sway = Math.sin(t * 1.2 + i) * 3;
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 6, H * 0.84 - h * 0.5, 12, h * 0.52);
ctx.fillStyle = i % 2 ? '#22c55e' : '#16a34a';
ctx.beginPath(); ctx.arc(x + sway, H * 0.84 - h, 46 + (i % 3) * 10, 0, 7); ctx.fill();
}
} else if (scene.type === 'space') {
const og = ctx.createRadialGradient(cx - 28, cy - 28, 8, cx, cy, 92 * pulse);
og.addColorStop(0, '#bae6fd'); og.addColorStop(0.55, scene.color || '#6366f1'); og.addColorStop(1, '#4c1d95');
ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, 82 * pulse, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(196,181,253,.95)'; ctx.lineWidth = 6;
ctx.beginPath(); ctx.ellipse(cx, cy, 158, 40, -0.24 + Math.sin(t) * 0.04, 0, 7); ctx.stroke();
ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(W * 0.15, H * 0.24, 21, 0, 7); ctx.fill();
} else if (scene.type === 'moon') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx, cy, 68 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = top; ctx.beginPath(); ctx.arc(cx - 31, cy - 17, 57 * pulse, 0, 7); ctx.fill();
} else if (scene.type === 'sun') {
ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(cx, cy + 52 + Math.sin(t) * 7, 72 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#1e1b4b'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
} else if (scene.type === 'mountain') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W * 0.36, H * 0.3); ctx.lineTo(W * 0.72, H); ctx.fill();
ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.moveTo(W * 0.36, H); ctx.lineTo(W * 0.72, H * 0.2); ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(W * 0.65, H * 0.33); ctx.lineTo(W * 0.72, H * 0.2); ctx.lineTo(W * 0.79, H * 0.33); ctx.fill();
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.15, H * 0.18, 33, 0, 7); ctx.fill();
} else if (scene.type === 'desert') {
ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.22, 46 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.3, H * 0.52, W * 0.55, H * 0.86, W, H * 0.62); ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.35, H * 0.72 + Math.sin(t * 0.8) * 4, W * 0.65, H * 0.98, W, H * 0.8);
ctx.lineTo(W, H); ctx.fill();
ctx.strokeStyle = 'rgba(180,83,9,.55)'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(W * 0.08, H * 0.88);
ctx.bezierCurveTo(W * 0.4, H * 0.78, W * 0.7, H * 0.94, W * 0.95, H * 0.88); ctx.stroke();
const px = W * 0.14, py = H * 0.86;
ctx.fillStyle = '#15803d';
ctx.beginPath(); ctx.roundRect(px - 9, py - 92, 18, 92, 9); ctx.fill();
ctx.beginPath(); ctx.roundRect(px - 34, py - 66, 14, 34, 7); ctx.fill();
ctx.beginPath(); ctx.roundRect(px - 34, py - 40, 28, 13, 6); ctx.fill();
ctx.beginPath(); ctx.roundRect(px + 20, py - 78, 14, 38, 7); ctx.fill();
ctx.beginPath(); ctx.roundRect(px + 6, py - 52, 28, 13, 6); ctx.fill();
} else if (scene.type === 'river') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.16, 34, 0, 7); ctx.fill();
ctx.fillStyle = '#1e7a46'; ctx.fillRect(0, H * 0.42, W, H * 0.58);
ctx.strokeStyle = '#0ea5e9'; ctx.lineCap = 'round'; ctx.lineWidth = 118;
ctx.beginPath(); ctx.moveTo(cx + Math.sin(t * 0.7) * 14, H * 0.4);
ctx.bezierCurveTo(cx - W * 0.22, H * 0.58, cx + W * 0.2, H * 0.72, cx - W * 0.05, H + 30); ctx.stroke();
ctx.strokeStyle = 'rgba(186,230,253,.85)'; ctx.lineWidth = 7;
ctx.setLineDash([26, 34]); ctx.lineDashOffset = -t * 90;
for (const off of [-34, 0, 34]) {
ctx.beginPath(); ctx.moveTo(cx + off, H * 0.42);
ctx.bezierCurveTo(cx - W * 0.22 + off, H * 0.58, cx + W * 0.2 + off, H * 0.72, cx - W * 0.05 + off, H + 20); ctx.stroke();
}
ctx.setLineDash([]);
for (let i = 0; i < 6; i++) {
const x = (i % 3) * W * 0.13 + W * 0.07 + (i > 2 ? W * 0.62 : 0);
const base = H * (0.62 + (i % 3) * 0.13), sway = Math.sin(t * 1.3 + i) * 3;
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 5, base - 44, 10, 46);
ctx.fillStyle = i % 2 ? '#22c55e' : '#16a34a';
ctx.beginPath(); ctx.arc(x + sway, base - 72, 36 + (i % 3) * 7, 0, 7); ctx.fill();
}
} else if (scene.type === 'rain') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#334155'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
ctx.fillStyle = 'rgba(125,211,252,.5)';
for (let i = 0; i < 5; i++) {
ctx.beginPath(); ctx.ellipse(W * (0.14 + i * 0.19), H * 0.93, 52 + (i % 2) * 18, 8, 0, 0, 7); ctx.fill();
}
ctx.strokeStyle = 'rgba(186,230,253,.75)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
ctx.beginPath();
for (let i = 0; i < 110; i++) {
const rx = ((i * 61 + t * 130) % (W + 60)) - 30;
const ry = (i * 83 + t * 520) % H;
ctx.moveTo(rx, ry); ctx.lineTo(rx - 7, ry + 20);
}
ctx.stroke();
for (let i = 0; i < 5; i++) {
const clx = ((i * 211 + t * (14 + i * 4)) % (W + 280)) - 140, cly = H * (0.1 + (i % 2) * 0.1);
ctx.fillStyle = i % 2 ? '#475569' : '#64748b';
ctx.beginPath(); ctx.ellipse(clx, cly, 96, 30, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx + 52, cly - 18, 62, 26, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(clx - 56, cly - 12, 54, 22, 0, 0, 7); ctx.fill();
}
} else if (scene.type === 'snow') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.moveTo(0, H);
ctx.bezierCurveTo(W * 0.3, H * 0.76, W * 0.7, H * 0.9, W, H * 0.8); ctx.lineTo(W, H); ctx.fill();
for (let i = 0; i < 7; i++) {
const x = (i + 0.5) * W / 7, base = H * 0.86, h = H * (0.34 + (i % 3) * 0.08);
ctx.fillStyle = '#7c4a21'; ctx.fillRect(x - 5, base - 22, 10, 24);
for (let k = 0; k < 3; k++) {
const wdt = 58 - k * 14, yy = base - 16 - k * h * 0.27;
ctx.fillStyle = '#166534'; ctx.beginPath();
ctx.moveTo(x - wdt / 2, yy); ctx.lineTo(x, yy - h * 0.42); ctx.lineTo(x + wdt / 2, yy); ctx.fill();
ctx.fillStyle = 'rgba(248,250,252,.9)'; ctx.beginPath();
ctx.moveTo(x - wdt * 0.2, yy - h * 0.3); ctx.lineTo(x, yy - h * 0.42); ctx.lineTo(x + wdt * 0.2, yy - h * 0.3); ctx.fill();
}
}
ctx.fillStyle = 'rgba(255,255,255,.95)';
for (let i = 0; i < 130; i++) {
const fx = ((i * 53 + Math.sin(t * 1.4 + i) * 22) % W + W) % W;
const fy = (i * 71 + t * (46 + (i % 5) * 13)) % H;
ctx.beginPath(); ctx.arc(fx, fy, 1.8 + (i % 3), 0, 7); ctx.fill();
}
} else if (scene.type === 'farm') {
ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(W * 0.14, H * 0.18, 40 * pulse, 0, 7); ctx.fill();
ctx.shadowBlur = 0;
ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.56, W, H * 0.44);
ctx.strokeStyle = 'rgba(21,101,52,.65)'; ctx.lineWidth = 5;
for (let i = -6; i <= 6; i++) {
ctx.beginPath(); ctx.moveTo(cx + i * 26, H * 0.56); ctx.lineTo(cx + i * 118, H); ctx.stroke();
}
ctx.fillStyle = 'rgba(250,204,21,.85)';
for (let i = 0; i < 42; i++) {
const gx = (i * 97) % W, gy = H * 0.62 + ((i * 57) % (H * 0.3));
ctx.beginPath(); ctx.arc(gx + Math.sin(t * 2 + i) * 2, gy, 3.4, 0, 7); ctx.fill();
}
const bx = W * 0.68, by = H * 0.56;
ctx.fillStyle = '#b91c1c'; ctx.fillRect(bx, by - 108, 150, 108);
ctx.fillStyle = '#7f1d1d'; ctx.beginPath();
ctx.moveTo(bx - 14, by - 108); ctx.lineTo(bx + 75, by - 168); ctx.lineTo(bx + 164, by - 108); ctx.fill();
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx + 52, by - 66, 46, 66);
ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.moveTo(bx + 52, by - 66); ctx.lineTo(bx + 98, by); ctx.moveTo(bx + 98, by - 66); ctx.lineTo(bx + 52, by); ctx.stroke();
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx + 60, by - 138, 30, 28);
ctx.fillStyle = '#92400e';
ctx.fillRect(0, H * 0.72, W * 0.6, 7); ctx.fillRect(0, H * 0.79, W * 0.6, 7);
for (let x = 14; x < W * 0.6; x += 54) ctx.fillRect(x, H * 0.69, 9, H * 0.14);
} else if (scene.type === 'school') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.88, H * 0.15, 32, 0, 7); ctx.fill();
ctx.fillStyle = '#2f9e5f'; ctx.fillRect(0, H * 0.84, W, H * 0.16);
const bw = W * 0.52, bx = cx - bw / 2, by = H * 0.34, bh = H * 0.5;
ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx, by, bw, bh);
ctx.fillStyle = '#b45309'; ctx.beginPath();
ctx.moveTo(bx - 26, by); ctx.lineTo(cx, by - H * 0.17); ctx.lineTo(bx + bw + 26, by); ctx.fill();
ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, by - H * 0.17); ctx.lineTo(cx, by - H * 0.3); ctx.stroke();
ctx.fillStyle = scene.color || '#6366f1'; ctx.beginPath();
ctx.moveTo(cx, by - H * 0.3);
ctx.quadraticCurveTo(cx + 30, by - H * 0.3 + Math.sin(t * 6) * 6, cx + 58, by - H * 0.27 + Math.sin(t * 6 + 1) * 7);
ctx.quadraticCurveTo(cx + 30, by - H * 0.245 + Math.sin(t * 6) * 5, cx, by - H * 0.235);
ctx.fill();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, by + 34, 21, 0, 7); ctx.fill();
ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(cx, by + 34); ctx.lineTo(cx, by + 20);
ctx.moveTo(cx, by + 34); ctx.lineTo(cx + 12, by + 40); ctx.stroke();
ctx.fillStyle = '#7dd3fc';
for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
if (r === 1 && c === 2) continue;
ctx.fillRect(bx + 34 + c * (bw - 68) / 4 - 19, by + 74 + r * 74, 38, 46);
}
ctx.fillStyle = '#92400e';
ctx.beginPath(); ctx.roundRect(cx - 27, by + bh - 92, 54, 92, [24, 24, 0, 0]); ctx.fill();
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + 15, by + bh - 44, 4.5, 0, 7); ctx.fill();
for (const x of [W * 0.13, W * 0.87]) {
ctx.fillStyle = '#92400e'; ctx.fillRect(x - 6, H * 0.84 - 52, 12, 54);
ctx.fillStyle = '#16a34a'; ctx.beginPath();
ctx.arc(x + Math.sin(t * 1.2 + x) * 3, H * 0.84 - 88, 44, 0, 7); ctx.fill();
}
} else if (scene.type === 'mosque') {
ctx.shadowBlur = 0;
ctx.fillStyle = '#14102e'; ctx.fillRect(0, H * 0.86, W, H * 0.14);
const baseY = H * 0.86, bw = W * 0.44, bx = cx - bw / 2;
for (const mx of [W * 0.19, W * 0.81]) {
ctx.fillStyle = '#e7d8b7'; ctx.fillRect(mx - 15, H * 0.34, 30, baseY - H * 0.34);
ctx.fillRect(mx - 24, H * 0.44, 48, 13);
ctx.fillStyle = '#0f766e'; ctx.beginPath();
ctx.moveTo(mx - 21, H * 0.34); ctx.lineTo(mx, H * 0.17); ctx.lineTo(mx + 21, H * 0.34); ctx.fill();
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(mx, H * 0.155, 5, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(253,224,130,.95)';
ctx.beginPath(); ctx.roundRect(mx - 7, H * 0.52, 14, 30, [7, 7, 0, 0]); ctx.fill();
}
ctx.fillStyle = '#efe0bd'; ctx.fillRect(bx, H * 0.58, bw, baseY - H * 0.58);
ctx.fillStyle = '#0f766e'; ctx.beginPath();
ctx.arc(cx, H * 0.58, W * 0.135, Math.PI, 0); ctx.fill();
ctx.fillRect(bx - 8, H * 0.58 - 6, bw + 16, 10);
ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, H * 0.58 - W * 0.135); ctx.lineTo(cx, H * 0.58 - W * 0.135 - 30); ctx.stroke();
const hy = H * 0.58 - W * 0.135 - 44;
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(cx, hy, 15, 0, 7); ctx.fill();
ctx.fillStyle = top; ctx.beginPath(); ctx.arc(cx - 7, hy - 4, 12.5, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(253,224,130,.95)';
for (let c = 0; c < 5; c++) {
if (c === 2) continue;
const wx = bx + 42 + c * (bw - 84) / 4;
ctx.beginPath(); ctx.roundRect(wx - 14, H * 0.66, 28, 52, [14, 14, 0, 0]); ctx.fill();
}
ctx.fillStyle = '#134e4a';
ctx.beginPath(); ctx.roundRect(cx - 25, baseY - 84, 50, 84, [25, 25, 0, 0]); ctx.fill();
} else if (scene.type === 'rocket') {
ctx.shadowBlur = 0;
const ph = (t % 6) / 6; 
const ry = H * 0.64 - ph * H * 0.34;
ctx.fillStyle = '#1e293b'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
ctx.fillStyle = '#475569'; ctx.fillRect(cx - 90, H * 0.855, 180, 14);
for (let i = 0; i < 9; i++) {
const sx = cx + (i - 4) * 34 + Math.sin(t * 2 + i) * 8;
const sr = 20 + ph * 46 + (i % 3) * 9;
ctx.fillStyle = 'rgba(203,213,225,' + (0.5 - ph * 0.28) + ')';
ctx.beginPath(); ctx.ellipse(sx, H * 0.87, sr, sr * 0.45, 0, 0, 7); ctx.fill();
}
const fl = 58 + Math.sin(t * 26) * 14 + ph * 30;
ctx.fillStyle = '#f97316'; ctx.beginPath();
ctx.moveTo(cx - 24, ry + 72); ctx.lineTo(cx, ry + 72 + fl); ctx.lineTo(cx + 24, ry + 72); ctx.fill();
ctx.fillStyle = '#fde047'; ctx.beginPath();
ctx.moveTo(cx - 13, ry + 72); ctx.lineTo(cx, ry + 72 + fl * 0.62); ctx.lineTo(cx + 13, ry + 72); ctx.fill();
ctx.fillStyle = '#dc2626';
ctx.beginPath(); ctx.moveTo(cx - 30, ry + 26); ctx.lineTo(cx - 62, ry + 78); ctx.lineTo(cx - 28, ry + 74); ctx.fill();
ctx.beginPath(); ctx.moveTo(cx + 30, ry + 26); ctx.lineTo(cx + 62, ry + 78); ctx.lineTo(cx + 28, ry + 74); ctx.fill();
ctx.fillStyle = '#f1f5f9'; ctx.beginPath();
ctx.moveTo(cx - 32, ry + 74);
ctx.bezierCurveTo(cx - 36, ry - 10, cx - 18, ry - 66, cx, ry - 96);
ctx.bezierCurveTo(cx + 18, ry - 66, cx + 36, ry - 10, cx + 32, ry + 74);
ctx.fill();
ctx.fillStyle = '#dc2626'; ctx.beginPath();
ctx.moveTo(cx - 19, ry - 58);
ctx.bezierCurveTo(cx - 12, ry - 80, cx, ry - 96, cx, ry - 96);
ctx.bezierCurveTo(cx, ry - 96, cx + 12, ry - 80, cx + 19, ry - 58);
ctx.quadraticCurveTo(cx, ry - 46, cx - 19, ry - 58); ctx.fill();
ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx, ry - 22, 15, 0, 7); ctx.fill();
ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4; ctx.stroke();
ctx.fillStyle = scene.color || '#6366f1'; ctx.fillRect(cx - 32, ry + 44, 64, 13);
} else if (scene.type === 'volcano') {
ctx.fillStyle = '#44403c'; ctx.beginPath();
ctx.moveTo(cx - 230, groundY); ctx.lineTo(cx - 52, cy - 88); ctx.lineTo(cx + 52, cy - 88); ctx.lineTo(cx + 230, groundY); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.ellipse(cx, cy - 88, 54, 13, 0, 0, 7); ctx.fill();
ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 9; ctx.lineCap = 'round';
for (let i = -1; i <= 1; i++) {
ctx.beginPath(); ctx.moveTo(cx + i * 26, cy - 84);
ctx.quadraticCurveTo(cx + i * 74 + Math.sin(t * 2 + i) * 8, cy + 30, cx + i * 128, groundY - 4); ctx.stroke();
}
ctx.fillStyle = 'rgba(214,211,209,.75)';
for (let i = 0; i < 7; i++) {
const sy = cy - 112 - ((t * 26 + i * 34) % 150), sx = cx + Math.sin(t + i * 1.7) * 22 + (cy - sy) * 0.22;
ctx.beginPath(); ctx.arc(sx, sy, 15 + i * 3.4, 0, 7); ctx.fill();
}
ctx.fillStyle = '#fbbf24';
for (let i = 0; i < 16; i++) {
const ey = cy - 92 - ((t * 90 + i * 47) % 190), ex = cx + Math.sin(i * 2.4 + t * 3) * (18 + (cy - ey) * 0.35);
ctx.beginPath(); ctx.arc(ex, ey, 2.6, 0, 7); ctx.fill();
}
} else if (scene.type === 'underwater') {
ctx.fillStyle = 'rgba(186,230,253,.16)';
for (let i = 0; i < 5; i++) {
ctx.beginPath(); ctx.moveTo(W * (0.12 + i * 0.19), 0); ctx.lineTo(W * (0.2 + i * 0.19), 0);
ctx.lineTo(W * (0.3 + i * 0.19), H); ctx.lineTo(W * (0.1 + i * 0.19), H); ctx.closePath(); ctx.fill();
}
ctx.fillStyle = '#0e7490'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 16) ctx.lineTo(x, groundY + 16 + Math.sin(x / 60) * 9);
ctx.lineTo(W, H); ctx.fill();
const fishCols = ['#f59e0b', '#ec4899', '#22d3ee', '#a3e635', '#f472b6', '#facc15'];
for (let i = 0; i < 9; i++) {
const dir = i % 2 ? -1 : 1;
const fx = dir > 0 ? ((i * 149 + t * (26 + i * 4)) % (W + 130)) - 65 : W + 65 - ((i * 173 + t * (22 + i * 4)) % (W + 130));
const fy = H * (0.24 + (i % 5) * 0.11) + Math.sin(t * 2 + i) * 9;
ctx.fillStyle = fishCols[i % fishCols.length];
ctx.beginPath(); ctx.ellipse(fx, fy, 21, 10, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.moveTo(fx - dir * 19, fy); ctx.lineTo(fx - dir * 34, fy - 10); ctx.lineTo(fx - dir * 34, fy + 10); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#082f49'; ctx.beginPath(); ctx.arc(fx + dir * 12, fy - 2, 2.4, 0, 7); ctx.fill();
}
ctx.strokeStyle = 'rgba(224,242,254,.85)'; ctx.lineWidth = 2;
for (let i = 0; i < 18; i++) {
const bx = (i * 83) % W, by = H - ((t * (24 + i * 3) + i * 61) % H);
ctx.beginPath(); ctx.arc(bx + Math.sin(t * 2 + i) * 6, by, 3 + (i % 4) * 1.7, 0, 7); ctx.stroke();
}
ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 7; ctx.lineCap = 'round';
for (let i = 0; i < 5; i++) {
const px = W * (0.08 + i * 0.21), py = groundY + 22;
ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 8, py - 34, px - 4, py - 58); ctx.stroke();
ctx.beginPath(); ctx.moveTo(px + 16, py); ctx.quadraticCurveTo(px + 24, py - 24, px + 34, py - 40); ctx.stroke();
}
} else if (scene.type === 'island') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.2, 38, 0, 7); ctx.fill();
ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.64 + Math.sin(x / 48 + t * 2) * 8);
ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#fcd34d'; ctx.beginPath(); ctx.ellipse(cx, H * 0.7, 215, 40, 0, 0, 7); ctx.fill();
ctx.strokeStyle = '#92400e'; ctx.lineWidth = 11; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(cx - 8, H * 0.68); ctx.quadraticCurveTo(cx + 16, H * 0.5, cx + 52, H * 0.36); ctx.stroke();
ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 8;
for (let i = 0; i < 7; i++) {
const a = -0.25 - i * 0.42 + Math.sin(t * 1.6 + i) * 0.05;
ctx.beginPath(); ctx.moveTo(cx + 52, H * 0.36);
ctx.quadraticCurveTo(cx + 52 + Math.cos(a) * 66, H * 0.36 + Math.sin(a) * 52 - 22,
cx + 52 + Math.cos(a) * 116, H * 0.36 + Math.sin(a) * 84 + 26); ctx.stroke();
}
ctx.fillStyle = '#78350f';
ctx.beginPath(); ctx.arc(cx + 40, H * 0.385, 9, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(cx + 63, H * 0.39, 9, 0, 7); ctx.fill();
} else if (scene.type === 'castle') {
ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(W * 0.85, H * 0.16, 27, 0, 7); ctx.fill();
ctx.fillStyle = '#334155'; ctx.fillRect(0, groundY, W, H - groundY);
ctx.fillStyle = '#64748b';
ctx.fillRect(cx - 128, cy - 30, 256, groundY - cy + 30);
ctx.fillRect(cx - 178, cy - 96, 74, groundY - cy + 96);
ctx.fillRect(cx + 104, cy - 96, 74, groundY - cy + 96);
ctx.fillRect(cx - 40, cy - 138, 80, 112);
ctx.fillStyle = '#475569';
for (let i = 0; i < 6; i++) ctx.fillRect(cx - 128 + i * 46, cy - 48, 24, 20);
ctx.fillStyle = '#7c3aed';
[[cx - 141, cy - 96], [cx + 141, cy - 96], [cx, cy - 138]].forEach(function (p) {
ctx.beginPath(); ctx.moveTo(p[0] - 48, p[1]); ctx.lineTo(p[0], p[1] - 74); ctx.lineTo(p[0] + 48, p[1]); ctx.closePath(); ctx.fill();
});
ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3;
ctx.beginPath(); ctx.moveTo(cx, cy - 212); ctx.lineTo(cx, cy - 178); ctx.stroke();
ctx.fillStyle = '#ef4444';
ctx.beginPath(); ctx.moveTo(cx, cy - 212);
ctx.quadraticCurveTo(cx + 26, cy - 206 + Math.sin(t * 5) * 4, cx + 48, cy - 198);
ctx.quadraticCurveTo(cx + 24, cy - 192, cx, cy - 186); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#1e293b';
ctx.beginPath(); ctx.moveTo(cx - 30, groundY); ctx.lineTo(cx - 30, cy + 52);
ctx.quadraticCurveTo(cx, cy + 12, cx + 30, cy + 52); ctx.lineTo(cx + 30, groundY); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#fde68a';
[[cx - 141, cy - 40], [cx + 141, cy - 40], [cx, cy - 92], [cx - 78, cy + 26], [cx + 78, cy + 26]].forEach(function (p) {
ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill();
});
} else if (scene.type === 'train') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 34, 0, 7); ctx.fill();
ctx.fillStyle = '#166534'; ctx.beginPath(); ctx.moveTo(0, H * 0.66);
for (let x = 0; x <= W; x += 22) ctx.lineTo(x, H * 0.66 - Math.abs(Math.sin(x / 130 + t * 0.7)) * 42);
ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
const ty = groundY - 74, tx = cx - 250 + Math.sin(t * 0.9) * 14;
ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.roundRect(tx, ty, 430, 66, 12); ctx.fill();
ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.roundRect(tx + 352, ty - 34, 92, 100, 10); ctx.fill();
ctx.fillStyle = '#bae6fd';
for (let i = 0; i < 7; i++) ctx.fillRect(tx + 22 + i * 48, ty + 14, 32, 26);
ctx.fillRect(tx + 368, ty - 20, 56, 30);
ctx.fillStyle = '#facc15'; ctx.fillRect(tx, ty + 50, 430, 8);
ctx.fillStyle = 'rgba(226,232,240,.8)';
for (let i = 0; i < 6; i++) {
const sy = ty - 58 - ((t * 34 + i * 26) % 110), sx = tx + 396 - (ty - sy) * 0.55;
ctx.beginPath(); ctx.arc(sx, sy, 11 + i * 2.6, 0, 7); ctx.fill();
}
ctx.fillStyle = '#111827';
for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(tx + 46 + i * 72, groundY - 6, 17, 0, 7); ctx.fill(); }
ctx.strokeStyle = '#9ca3af'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.moveTo(0, groundY + 14); ctx.lineTo(W, groundY + 14); ctx.stroke();
ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 7;
for (let x = -((t * 150) % 64); x < W; x += 64) {
ctx.beginPath(); ctx.moveTo(x, groundY + 6); ctx.lineTo(x, groundY + 24); ctx.stroke();
}
} else if (scene.type === 'autumn') {
ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.2, 36, 0, 7); ctx.fill();
ctx.fillStyle = '#7c2d12'; ctx.fillRect(0, groundY, W, H - groundY);
const leafCols = ['#f97316', '#dc2626', '#f59e0b', '#b45309', '#ea580c'];
for (let i = 0; i < 6; i++) {
const px = W * (0.1 + i * 0.16), ph = H * (0.34 + (i % 3) * 0.05);
ctx.strokeStyle = '#5b3413'; ctx.lineWidth = 10; ctx.lineCap = 'round';
ctx.beginPath(); ctx.moveTo(px, groundY); ctx.quadraticCurveTo(px + 8, groundY - ph * 0.6, px - 4, groundY - ph); ctx.stroke();
for (let j = 0; j < 7; j++) {
ctx.fillStyle = leafCols[(i + j) % leafCols.length];
ctx.beginPath();
ctx.arc(px + Math.sin(j * 2.3 + i) * 44, groundY - ph - 12 + Math.cos(j * 1.9) * 30, 27 - (j % 3) * 5, 0, 7);
ctx.fill();
}
}
for (let i = 0; i < 26; i++) {
const lx = (i * 67 + t * (18 + (i % 5) * 6)) % (W + 40) - 20;
const ly = ((i * 53 + t * (26 + (i % 4) * 9)) % (H * 0.92));
ctx.save(); ctx.translate(lx + Math.sin(t * 2 + i) * 14, ly); ctx.rotate(t * 1.8 + i);
ctx.fillStyle = leafCols[i % leafCols.length];
ctx.beginPath(); ctx.ellipse(0, 0, 9, 5, 0, 0, 7); ctx.fill(); ctx.restore();
}
} else if (scene.type === 'pyramids') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.2, 38, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#e8c98a'; ctx.fillRect(0, H * 0.78, W, H * 0.22);
const pyr = (x, base, w, h, c) => { ctx.fillStyle = c; ctx.beginPath();
ctx.moveTo(x - w / 2, base); ctx.lineTo(x, base - h); ctx.lineTo(x + w / 2, base); ctx.closePath(); ctx.fill();
ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(x, base - h); ctx.lineTo(x + w / 2, base); ctx.lineTo(x, base); ctx.closePath(); ctx.fill(); };
pyr(W * 0.38, H * 0.84, W * 0.52, H * 0.56, '#d9a960');
pyr(W * 0.72, H * 0.84, W * 0.38, H * 0.4, '#c99a52');
pyr(W * 0.14, H * 0.84, W * 0.26, H * 0.27, '#e0b36a');
ctx.fillStyle = '#c99a52'; ctx.beginPath(); ctx.ellipse(W * 0.8, H * 0.88, 58, 17, 0, 0, 7); ctx.fill();
ctx.beginPath(); ctx.arc(W * 0.88, H * 0.8, 17, 0, 7); ctx.fill();
} else if (scene.type === 'plane') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.18, 36, 0, 7); ctx.fill();
ctx.save(); ctx.translate(cx + Math.sin(t * 0.8) * 18, cy + Math.sin(t * 1.7) * 9); ctx.rotate(-0.07);
ctx.shadowBlur = 18; ctx.fillStyle = '#f8fafc';
ctx.beginPath(); ctx.ellipse(0, 0, 230, 40, 0, 0, 7); ctx.fill();
ctx.fillStyle = scene.color || '#6366f1';
ctx.beginPath(); ctx.moveTo(-228, 0); ctx.lineTo(-252, -58); ctx.lineTo(-196, -60); ctx.lineTo(-158, -6); ctx.closePath(); ctx.fill();
ctx.beginPath(); ctx.moveTo(-28, 18); ctx.lineTo(-136, 116); ctx.lineTo(-60, 120); ctx.lineTo(64, 24); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#38bdf8';
for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.arc(-148 + i * 29, -12, 8.5, 0, 7); ctx.fill(); }
ctx.restore(); ctx.shadowBlur = 0; ctx.fillStyle = '#22783c'; ctx.fillRect(0, H * 0.88, W, H * 0.12);
} else if (scene.type === 'library') {
ctx.shadowBlur = 0; ctx.fillStyle = '#241610'; ctx.fillRect(0, 0, W, H);
const cols = ['#dc2626','#2563eb','#16a34a','#f59e0b','#7c3aed','#0ea5e9','#ec4899'];
for (let sh = 0; sh < 3; sh++) { const x = W * (0.06 + sh * 0.33);
ctx.fillStyle = '#4a2f1a'; ctx.fillRect(x, H * 0.14, W * 0.26, H * 0.68);
for (let r = 0; r < 4; r++) { ctx.fillStyle = '#2b1a0e'; ctx.fillRect(x + 8, H * (0.2 + r * 0.16), W * 0.26 - 16, 6);
for (let i = 0; i < 9; i++) { ctx.fillStyle = cols[(i + r + sh) % 7];
ctx.fillRect(x + 14 + i * (W * 0.024), H * (0.2 + r * 0.16) - 42, W * 0.017, 42); } } }
ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.ellipse(cx, H * 0.88, 92, 20, 0, 0, 7); ctx.fill();
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, H * 0.74, 15 + Math.sin(t * 3) * 2, 0, 7); ctx.fill();
} else if (scene.type === 'market') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 34, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#78350f'; ctx.fillRect(0, H * 0.82, W, H * 0.18);
const cols = ['#dc2626','#f59e0b','#16a34a','#2563eb','#ec4899'];
for (let i = 0; i < 5; i++) { const x = W * (0.04 + i * 0.19), w = W * 0.16;
ctx.fillStyle = '#451a03'; ctx.fillRect(x, H * 0.48, w, H * 0.34);
ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.moveTo(x - 8, H * 0.48); ctx.lineTo(x + w / 2, H * 0.34); ctx.lineTo(x + w + 8, H * 0.48); ctx.closePath(); ctx.fill();
for (let j = 0; j < 6; j++) { ctx.fillStyle = cols[(i + j) % 5]; ctx.beginPath(); ctx.arc(x + 18 + j * (w - 30) / 5, H * 0.68 + (j % 2) * 16, 10, 0, 7); ctx.fill(); } }
} else if (scene.type === 'garden') {
ctx.fillStyle = '#fef0aa'; ctx.beginPath(); ctx.arc(W * 0.84, H * 0.18, 36, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#14532d'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
const cols = ['#ef4444','#ec4899','#facc15','#a855f7','#fb923c','#fff'];
for (let i = 0; i < 42; i++) { const x = (i * 89) % W, y = H * (0.74 + ((i * 37) % 20) / 100);
ctx.strokeStyle = '#22c55e'; ctx.beginPath(); ctx.moveTo(x, y + 22); ctx.lineTo(x, y); ctx.stroke();
ctx.fillStyle = cols[i % 6]; for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI * 2;
ctx.beginPath(); ctx.arc(x + Math.cos(a) * 8, y + Math.sin(a) * 8, 6, 0, 7); ctx.fill(); }
ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
for (let i = 0; i < 5; i++) { const x = W * (0.16 + i * 0.17) + Math.sin(t * 2 + i) * 16, y = H * (0.3 + (i % 3) * 0.1) + Math.cos(t * 3 + i) * 8;
ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.ellipse(x - 11, y, 13, 8, -0.6, 0, 7); ctx.fill();
ctx.beginPath(); ctx.ellipse(x + 11, y, 13, 8, 0.6, 0, 7); ctx.fill(); }
} else if (scene.type === 'laboratory') {
ctx.shadowBlur = 0; ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#164e63'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
const cols = ['#22d3ee','#4ade80','#f472b6','#facc15','#a78bfa'];
for (let i = 0; i < 5; i++) { const x = W * (0.14 + i * 0.18), y = H * 0.76;
ctx.strokeStyle = 'rgba(224,242,254,.9)'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(x - 12, y - 150); ctx.lineTo(x - 12, y - 70); ctx.lineTo(x - 42, y); ctx.lineTo(x + 42, y); ctx.lineTo(x + 12, y - 70); ctx.lineTo(x + 12, y - 150); ctx.stroke();
ctx.fillStyle = cols[i]; ctx.globalAlpha = fadeA * 0.82;
ctx.beginPath(); ctx.moveTo(x - 30, y - 8); ctx.lineTo(x - 14, y - 58); ctx.lineTo(x + 14, y - 58); ctx.lineTo(x + 30, y - 8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = fadeA;
for (let j = 0; j < 5; j++) { ctx.fillStyle = 'rgba(255,255,255,.85)';
ctx.beginPath(); ctx.arc(x + Math.sin(t * 3 + i + j) * 14, y - 18 - ((t * 28 + j * 17) % 42), 3.5, 0, 7); ctx.fill(); } }
} else if (scene.type === 'harbor') {
ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(W * 0.16, H * 0.2, 36, 0, 7); ctx.fill();
ctx.shadowBlur = 0; ctx.fillStyle = '#0369a1'; ctx.beginPath(); ctx.moveTo(0, H);
for (let x = 0; x <= W; x += 14) ctx.lineTo(x, H * 0.68 + Math.sin(x / 48 + t * 2) * 8);
ctx.lineTo(W, H); ctx.fill();
ctx.fillStyle = '#f8fafc'; ctx.fillRect(W * 0.84, H * 0.3, 34, H * 0.42);
ctx.fillStyle = '#dc2626'; ctx.fillRect(W * 0.84, H * 0.42, 34, 22); ctx.fillRect(W * 0.84, H * 0.58, 34, 22);
ctx.fillStyle = 'rgba(253,224,71,.5)'; ctx.beginPath(); ctx.moveTo(W * 0.84 + 17, H * 0.3); ctx.lineTo(W * 0.55, H * 0.2); ctx.lineTo(W * 0.55, H * 0.42); ctx.closePath(); ctx.fill();
for (let i = 0; i < 3; i++) { const x = W * (0.18 + i * 0.22) + Math.sin(t * 1.4 + i) * 10, y = H * (0.72 + (i % 2) * 0.07);
ctx.fillStyle = ['#b45309','#2563eb','#dc2626'][i]; ctx.beginPath();
ctx.moveTo(x - 58, y); ctx.lineTo(x + 58, y); ctx.lineTo(x + 36, y + 26); ctx.lineTo(x - 36, y + 26); ctx.closePath(); ctx.fill();
ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 74); ctx.stroke();
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x, y - 74); ctx.lineTo(x, y - 6); ctx.lineTo(x + 42, y - 6); ctx.closePath(); ctx.fill(); }
} else if (scene.type === 'workshop') {
ctx.shadowBlur = 0; ctx.fillStyle = '#292524'; ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, H * 0.16, 20 + Math.sin(t * 4) * 2, 0, 7); ctx.fill();
ctx.fillStyle = 'rgba(245,158,11,.18)'; ctx.beginPath(); ctx.moveTo(cx, H * 0.16); ctx.lineTo(cx - W * 0.34, H * 0.82); ctx.lineTo(cx + W * 0.34, H * 0.82); ctx.closePath(); ctx.fill();
ctx.fillStyle = '#92400e'; ctx.fillRect(W * 0.14, H * 0.66, W * 0.72, 24);
ctx.fillRect(W * 0.18, H * 0.7, 22, H * 0.2); ctx.fillRect(W * 0.78, H * 0.7, 22, H * 0.2);
ctx.fillStyle = '#d97706'; ctx.fillRect(W * 0.34, H * 0.58, W * 0.32, 22);
ctx.strokeStyle = '#e7e5e4'; ctx.lineWidth = 7;
for (let i = 0; i < 4; i++) { const x = W * (0.2 + i * 0.2);
ctx.beginPath(); ctx.moveTo(x, H * 0.3); ctx.lineTo(x, H * 0.46); ctx.stroke();
ctx.fillStyle = '#a8a29e'; ctx.fillRect(x - 16, H * 0.24, 32, 14); }
} else if (scene.type === 'stadium') {
ctx.shadowBlur = 0; ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 0, W, H * 0.42);
for (let i = 0; i < 220; i++) { ctx.fillStyle = ['#f8fafc','#facc15','#38bdf8','#f472b6'][i % 4];
ctx.beginPath(); ctx.arc((i * 67) % W, H * 0.08 + ((i * 41) % Math.floor(H * 0.3)), 3.4, 0, 7); ctx.fill(); }
ctx.fillStyle = '#15803d'; ctx.fillRect(0, H * 0.42, W, H * 0.58);
ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4;
ctx.beginPath(); ctx.moveTo(cx, H * 0.42); ctx.lineTo(cx, H); ctx.stroke();
ctx.beginPath(); ctx.ellipse(cx, H * 0.72, 92, 42, 0, 0, 7); ctx.stroke();
const bx = cx + Math.sin(t * 1.8) * W * 0.24, by = H * 0.78 + Math.abs(Math.sin(t * 4)) * -18;
ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx, by, 24, 0, 7); ctx.fill();
ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(bx, by, 8, 0, 7); ctx.fill();
for (const lx of [W * 0.08, W * 0.92]) { ctx.fillStyle = '#fef9c3'; ctx.shadowBlur = 30; ctx.shadowColor = '#fef9c3';
ctx.beginPath(); ctx.arc(lx, H * 0.1, 17, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
} else if (scene.type === 'heart') {
ctx.fillStyle = '#e11d63'; ctx.translate(cx, cy); ctx.scale(pulse, pulse);
ctx.beginPath(); ctx.moveTo(0, 92); ctx.bezierCurveTo(-145, 8, -116, -102, -53, -102);
ctx.bezierCurveTo(-14, -102, 0, -68, 0, -43); ctx.bezierCurveTo(0, -68, 14, -102, 53, -102);
ctx.bezierCurveTo(116, -102, 145, 8, 0, 92); ctx.fill();
} else {
const og = ctx.createRadialGradient(cx - 30, cy - 30, 9, cx, cy, 96 * pulse);
og.addColorStop(0, '#bae6fd'); og.addColorStop(0.55, scene.color || '#6366f1'); og.addColorStop(1, '#4c1d95');
ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, 86 * pulse, 0, 7); ctx.fill();
ctx.strokeStyle = 'rgba(167,139,250,.95)'; ctx.lineWidth = 5;
ctx.beginPath(); ctx.ellipse(cx, cy, 152, 40, -0.27 + Math.sin(t) * 0.05, 0, 7); ctx.stroke();
}
ctx.restore();
ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
(scene.props || []).forEach(function (prop) {
ctx.save(); ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
if (prop === 'balloons') { const cols = ['#ef4444','#38bdf8','#facc15','#ec4899','#22c55e'];
for (let i = 0; i < 6; i++) { const x = W * (0.12 + i * 0.15), y = H * 0.24 + Math.sin(t * 1.6 + i) * 12;
ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.quadraticCurveTo(x - 10, y + 74, x + 4, y + 112); ctx.stroke();
ctx.fillStyle = cols[i % 5]; ctx.beginPath(); ctx.ellipse(x, y, 27, 35, 0, 0, 7); ctx.fill(); } }
if (prop === 'rainbow') { const cols = ['#ef4444','#f97316','#facc15','#22c55e','#38bdf8','#8b5cf6'];
ctx.lineWidth = 13; cols.forEach(function (c, i) { ctx.strokeStyle = c; ctx.globalAlpha = fadeA * 0.72;
ctx.beginPath(); ctx.arc(cx, H * 0.9, Math.min(W, H) * (0.62 - i * 0.045), Math.PI, 0); ctx.stroke(); }); }
if (prop === 'lanterns') { for (let i = 0; i < 6; i++) { const x = W * (0.1 + i * 0.16), y = H * 0.13 + (i % 2) * 22;
ctx.strokeStyle = 'rgba(253,230,138,.85)'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.stroke();
ctx.fillStyle = '#f59e0b'; ctx.shadowBlur = 22; ctx.shadowColor = '#f59e0b';
ctx.beginPath(); ctx.roundRect(x - 17, y, 34, 52, 13); ctx.fill(); ctx.shadowBlur = 0;
ctx.fillStyle = '#fff7cc'; ctx.beginPath(); ctx.arc(x, y + 26, 8, 0, 7); ctx.fill(); } }
if (prop === 'fireworks') { const cols = ['#f472b6','#38bdf8','#facc15','#4ade80'];
for (let i = 0; i < 5; i++) { const x = W * (0.16 + i * 0.17), y = H * (0.18 + (i % 3) * 0.1);
ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 3;
for (let j = 0; j < 12; j++) { const a = j / 12 * Math.PI * 2, r = 34 + Math.sin(t * 3 + i) * 7;
ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9);
ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } } }
ctx.restore(); ctx.globalAlpha = fadeA;
});
_foreground(ctx, W, H, scene, t, seed);
_styleWash(ctx, W, H, scene, style, t);
ctx.globalAlpha = fadeA;
_drawCharacter(ctx, W, H, scene, t, sp, groundY, style);
ctx.restore(); 
ctx.globalAlpha = fadeA; ctx.shadowBlur = 0;
_vignette(ctx, W, H);
ctx.globalAlpha = fadeA;
_styleFrame(ctx, W, H, style, t);
ctx.globalAlpha = fadeA; ctx.textAlign = 'center';
ctx.font = 'bold 34px system-ui,sans-serif';
if (style === 'cartoon') {
ctx.strokeStyle = '#111827'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
ctx.strokeText(scene.title || '', cx, 52);
}
ctx.fillStyle = '#fff';
ctx.shadowBlur = style === 'neon' ? 22 : 14;
ctx.shadowColor = style === 'neon' ? '#e879f9' : scene.color || '#6366f1';
ctx.fillText(scene.title || '', cx, 52);
ctx.shadowBlur = 0;
ctx.fillStyle = 'rgba(255,255,255,.3)';
ctx.beginPath(); ctx.roundRect(cx - 42, 63, 84, 5, 3); ctx.fill();
ctx.fillStyle = style === 'neon' ? '#22d3ee' : style === 'cartoon' ? '#facc15' : scene.color || '#38bdf8';
if (sp > 0) { ctx.beginPath(); ctx.roundRect(cx - 42, 63, 84 * sp, 5, 3); ctx.fill(); }
ctx.globalAlpha = fadeA;
_drawSubtitle(ctx, W, H, scene, layout, sp, style, boxH);
ctx.globalAlpha = fadeA;
ctx.fillStyle = style === 'neon' ? '#e879f9' : style === 'cartoon' ? '#facc15' : '#38bdf8';
ctx.fillRect(0, H - 5, W * _clamp01(progress === undefined ? sp : progress), 5);
ctx.globalAlpha = 1; ctx.shadowBlur = 0;
}
let _layerA = null, _layerB = null;
function _layer(which, W, H) {
let c = which ? _layerB : _layerA;
if (!c) {
c = document.createElement('canvas');
if (which) _layerB = c; else _layerA = c;
}
if (c.width !== W) c.width = W;
if (c.height !== H) c.height = H;
return c;
}
function _drawTransition(ctx, W, H, prev, next, prevT, nextT, overall, p, nextSp) {
const type = ['fade', 'slide', 'zoom', 'wipe'].includes(next.transition)
? next.transition : 'fade';
const a = _layer(0, W, H), b = _layer(1, W, H);
drawScene(a.getContext('2d'), W, H, prev, prevT, overall, 1, 1);
drawScene(b.getContext('2d'), W, H, next, nextT, overall, 1, nextSp);
const e = _ease(p);
ctx.save(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
if (type === 'fade') {
ctx.drawImage(a, 0, 0);
ctx.globalAlpha = e;
ctx.drawImage(b, 0, 0);
} else if (type === 'slide') {
ctx.drawImage(a, -e * W, 0);
ctx.drawImage(b, (1 - e) * W, 0);
} else if (type === 'zoom') {
const drawScaled = (img, s, alpha) => {
ctx.save(); ctx.globalAlpha = alpha;
ctx.translate(W / 2, H / 2); ctx.scale(s, s);
ctx.drawImage(img, -W / 2, -H / 2);
ctx.restore();
};
drawScaled(a, 1 + 0.14 * e, 1 - e);
drawScaled(b, 0.86 + 0.14 * e, e);
} else { 
ctx.drawImage(a, 0, 0);
ctx.save();
ctx.beginPath(); ctx.rect(0, 0, W * e, H); ctx.clip();
ctx.drawImage(b, 0, 0);
ctx.restore();
ctx.strokeStyle = next.color || '#38bdf8'; ctx.lineWidth = 4;
ctx.shadowBlur = 12; ctx.shadowColor = next.color || '#38bdf8';
ctx.beginPath(); ctx.moveTo(W * e, 0); ctx.lineTo(W * e, H); ctx.stroke();
}
ctx.restore(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
}
const EXPORT_LIMITS = { maxBrowserSec: 180, partSec: 90, padSec: 0.4, ttsTimeoutMs: 22000, ttsConcurrency: 3 };
function estimateNarrationSec(text) {
const words = String(text || '').split(/\s+/).filter(Boolean).length;
if (!words) return 0;
const pauses = (String(text).match(/[.!؟?،؛]/g) || []).length * 0.25;
return Math.round((words / 2.1 + pauses + 0.3) * 10) / 10;
}
function assemblyPlan(plan, actualVoiceSec) {
const actual = actualVoiceSec || {};
let cursor = 0;
const scenes = ((plan && plan.scenes) || []).map((s, i) => {
const narration = s.narration || s.subtitle || '';
const est = estimateNarrationSec(narration);
const voiceSec = actual[i] != null ? actual[i] : est;
const seconds = Math.round(Math.max(s.seconds || 5, voiceSec ? voiceSec + EXPORT_LIMITS.padSec : 0) * 10) / 10;
const out = Object.assign({}, s, { index: i, narration, narrationEstSec: est, voiceSec,
seconds, startSec: Math.round(cursor * 10) / 10 });
cursor += seconds;
return out;
});
const totalSec = Math.round(cursor * 10) / 10;
const parts = [];
let part = [], partTotal = 0;
for (const s of scenes) {
if (part.length && partTotal + s.seconds > EXPORT_LIMITS.partSec) {
parts.push({ scenes: part, seconds: Math.round(partTotal * 10) / 10 });
part = []; partTotal = 0;
}
part.push(s); partTotal += s.seconds;
}
if (part.length) parts.push({ scenes: part, seconds: Math.round(partTotal * 10) / 10 });
const exportParts = [];
let exportSec = 0;
for (const p of parts) {
if (exportParts.length && exportSec + p.seconds > EXPORT_LIMITS.maxBrowserSec) break;
exportParts.push(p); exportSec += p.seconds;
if (exportSec >= EXPORT_LIMITS.maxBrowserSec) break;
}
return { scenes, totalSec, parts, partCount: parts.length, exportParts,
exportSec: Math.round(exportSec * 10) / 10,
truncated: exportParts.length < parts.length };
}
function speak(text) {
if (window.AimioVoice) { window.AimioVoice.speak(text, { interrupt: false }); return; }
return;
}
function fetchWithTimeout(url, opts, ms) {
const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
const timer = controller ? setTimeout(() => { try { controller.abort(); } catch (e) {} }, ms) : null;
return fetch(url, Object.assign({}, opts, controller ? { signal: controller.signal } : {}))
.finally(() => { if (timer) clearTimeout(timer); });
}
async function exportViaServer(plan) {
const r = await fetchWithTimeout('/api/video', {
method: 'POST', headers: { 'content-type': 'application/json' },
body: JSON.stringify({ plan }),
}, 120000);
if (!r.ok) throw new Error('server render failed');
const blob = await r.blob();
if (!blob.size) throw new Error('empty');
return { url: URL.createObjectURL(blob), ext: 'mp4', audioInFile: false,
note: 'MP4 متوافق مع الموبايل (من غير صوت داخل الملف)' };
}
async function fetchVoiceBuffers(scenes, audioCtx, onProgress) {
const buffers = new Array(scenes.length).fill(null);
let next = 0, done = 0;
async function worker() {
while (next < scenes.length) {
const i = next++;
const text = scenes[i].narration || scenes[i].subtitle || '';
if (text) {
try {
const r = await fetchWithTimeout('/api/tts', {
method: 'POST', headers: { 'content-type': 'application/json' },
body: JSON.stringify({ text }),
}, EXPORT_LIMITS.ttsTimeoutMs);
if (!r.ok) throw new Error('tts-' + r.status);
const buf = await r.arrayBuffer();
if (!buf || buf.byteLength < 100) throw new Error('tts-empty');
buffers[i] = await audioCtx.decodeAudioData(buf.slice(0));
} catch (e) { buffers[i] = null; }
}
done++;
if (onProgress) onProgress(done, scenes.length);
}
}
const workers = [];
for (let w = 0; w < Math.min(EXPORT_LIMITS.ttsConcurrency, scenes.length); w++) workers.push(worker());
await Promise.all(workers);
return buffers;
}
async function exportViaRecorder(plan, voiceOn, onProgress) {
const dims = plan.aspect === 'story' ? [540, 960] : plan.aspect === 'square' ? [720, 720] : [854, 480];
const W = dims[0], H = dims[1], canvas = document.createElement('canvas');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const mime = ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4',
'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
if (!mime) throw new Error('المتصفح لا يدعم تصدير الفيديو');
let audioCtx = null, buffers = null, muxedCount = 0;
if (voiceOn) {
const AC = window.AudioContext || window.webkitAudioContext;
if (AC) {
try {
audioCtx = new AC();
if (audioCtx.resume) await audioCtx.resume();
buffers = await fetchVoiceBuffers(plan.scenes, audioCtx, (d, n) => {
if (onProgress) onProgress({ stage: 'voice', done: d, total: n,
pct: Math.round(d / Math.max(1, n) * 25) });
});
muxedCount = buffers.filter(Boolean).length;
} catch (e) { buffers = null; muxedCount = 0; }
}
}
const actual = {};
if (buffers) buffers.forEach((b, i) => { if (b) actual[i] = b.duration; });
const assembly = assemblyPlan(plan, actual);
const exportScenes = assembly.exportParts.reduce((a, p) => a.concat(p.scenes), []);
const total = assembly.exportSec;
const videoStream = canvas.captureStream(30);
let stream = videoStream, audioDest = null;
if (muxedCount && audioCtx && audioCtx.createMediaStreamDestination) {
audioDest = audioCtx.createMediaStreamDestination();
stream = new MediaStream(videoStream.getVideoTracks().concat(audioDest.stream.getAudioTracks()));
}
const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4_000_000,
audioBitsPerSecond: 128_000 });
const chunks = []; rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
const done = new Promise(r => { rec.onstop = r; });
const watchdog = setTimeout(() => { try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {} },
(total + 30) * 1000);
rec.start(1000);
const recStartCtx = audioCtx ? audioCtx.currentTime + 0.15 : 0;
if (audioDest && buffers) {
let offset = 0;
exportScenes.forEach(scene => {
const b = buffers[scene.index];
if (b) {
const src = audioCtx.createBufferSource();
src.buffer = b;
src.connect(audioDest);
try { src.connect(audioCtx.destination); } catch (e) {}
src.start(recStartCtx + offset);
}
offset += scene.seconds;
});
}
let elapsed = 0;
for (let idx = 0; idx < exportScenes.length; idx++) {
const scene = exportScenes[idx];
const prev = idx > 0 ? exportScenes[idx - 1] : null;
const prevStart = prev ? elapsed - prev.seconds : 0;
if (voiceOn && !(buffers && buffers[scene.index])) speak(scene.narration || scene.subtitle);
const start = performance.now();
await new Promise(resolve => {
(function frame(now) {
const local = Math.min(scene.seconds, Math.max(0, (now - start) / 1000));
const overall = total > 0 ? (elapsed + local) / total : 1;
const sp = scene.seconds > 0 ? local / scene.seconds : 1;
const transDur = prev ? Math.min(0.5, scene.seconds * 0.45) : 0;
if (prev && local < transDur) {
_drawTransition(ctx, W, H, prev, scene,
prevStart + prev.seconds + local, elapsed + local,
overall, local / transDur, sp);
} else {
let fade = 1;
if (idx === 0) fade = Math.min(fade, local / 0.4);
if (idx === exportScenes.length - 1)
fade = Math.min(fade, Math.max(0, (scene.seconds - local) / 0.4));
drawScene(ctx, W, H, scene, elapsed + local, overall, fade, sp);
}
if (onProgress) onProgress({ stage: 'record', scene: idx + 1,
totalScenes: exportScenes.length, pct: 25 + Math.round(overall * 75) });
if (local < scene.seconds) requestAnimationFrame(frame); else resolve();
})(start);
});
elapsed += scene.seconds;
}
clearTimeout(watchdog);
try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
await done;
if (audioCtx && audioCtx.close) { try { await audioCtx.close(); } catch (e) {} }
const ext = mime.includes('mp4') ? 'mp4' : 'webm';
const audioInFile = muxedCount > 0;
const notes = [ext === 'mp4' ? 'MP4 من المتصفح' : 'WebM (متصفحك لا يدعم MP4 مباشرة)'];
if (voiceOn && audioInFile && muxedCount >= exportScenes.length)
notes.push('الصوت متركّب داخل الملف نفسه');
else if (voiceOn && audioInFile)
notes.push('الصوت داخل الملف لمعظم المشاهد (' + muxedCount + ' من ' + exportScenes.length + ')');
else if (voiceOn)
notes.push('الصوت اتسمع أثناء المعاينة بس ومش داخل الملف، لأن صوت الجهاز اللحظي المتصفح ما يقدرش يلتقطه');
if (assembly.truncated)
notes.push('ده أول ' + assembly.exportSec + ' ثانية من ' + assembly.totalSec +
' ثانية (' + assembly.partCount + ' أجزاء)؛ التصدير على الجهاز حدّه ' +
EXPORT_LIMITS.maxBrowserSec + ' ثانية في المرة وبياخد وقت قريب من مدة الفيديو، فالباقي يحتاج مدة أقصر أو تصدير منفصل');
return { url: URL.createObjectURL(new Blob(chunks, { type: mime })), ext,
audioInFile, assembly, note: notes.join(' — ') };
}
async function makeVideo(plan, bubble) {
const note = document.createElement('div');
const status = document.createElement('div');
status.style.cssText = 'color:#93c5fd;margin-top:6px';
note.innerHTML = '<div class="circle"></div>';
note.appendChild(status);
bubble.appendChild(note);
const voiceOn = plan.voice || window.AIMIO_VOICE;
const setStatus = txt => { status.textContent = txt; };
setStatus('بصنع الفيديو محليًا: ' + plan.scenes.length + ' مشهد...');
let result = null;
if (!voiceOn && ['localhost', '127.0.0.1'].includes(location.hostname)) {
try { result = await exportViaServer(plan); }
catch (e) { result = null; }
}
if (!result) {
try {
result = await exportViaRecorder(plan, voiceOn, p => {
if (p.stage === 'voice') setStatus('بجهّز صوت المشاهد (' + p.done + '/' + p.total + ') — ' + p.pct + '%');
else setStatus('بصدّر المشهد ' + p.scene + ' من ' + p.totalScenes + ' — ' + p.pct + '%');
});
} catch (e) { note.textContent = 'تعذر تصدير الفيديو في المتصفح ده.'; return; }
}
const attrs = result.audioInFile
? 'controls autoplay playsinline'
: 'controls autoplay muted loop playsinline';
note.innerHTML = '<video src="' + result.url + '" ' + attrs +
' style="width:100%;border-radius:14px;margin-top:8px"></video>' +
'<a href="' + result.url + '" download="amxo-video.' + result.ext +
'" style="color:#7dd3fc">تنزيل الفيديو (' + result.note + ')</a>';
}
window.AimioVideoEngine = { makeVideo, drawScene, assemblyPlan, estimateNarrationSec, EXPORT_LIMITS };
})();
}
{
(function () {
'use strict';
var synth = window.speechSynthesis || null;
var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var recognition = null, listening = false, speaking = false;
var els = {};
var VOICE_PROFILES = {
natural: { id: 'natural', label: 'طبيعي', rate: 0.95, pitch: 0.82, description: 'رجالي طبيعي هادئ' },
calm: { id: 'calm', label: 'هادئ', rate: 0.87, pitch: 0.76, description: 'أبطأ وأعمق' },
enthusiastic: { id: 'enthusiastic', label: 'حماسي', rate: 1.03, pitch: 0.88, description: 'حماسي من غير حدة' },
formal: { id: 'formal', label: 'رسمي', rate: 0.92, pitch: 0.80, description: 'رسمي ومتزن وعميق' },
fast: { id: 'fast', label: 'سريع', rate: 1.12, pitch: 0.85, description: 'سرعة عالية بنبرة رجالية' }
};
function currentVoiceProfile() {
try {
var saved = localStorage.getItem('aimio-voice-profile') || '';
if (VOICE_PROFILES[saved]) return VOICE_PROFILES[saved];
} catch (e) {   }
return VOICE_PROFILES.natural;
}
function setVoiceProfile(id) {
if (!VOICE_PROFILES[id]) id = 'natural';
try { localStorage.setItem('aimio-voice-profile', id); } catch (e) {   }
return VOICE_PROFILES[id];
}
var DIALECTS = [
['ar-eg', 'مصري'], ['ar-sa', 'سعودي'], ['ar-ae', 'إماراتي'], ['ar-kw', 'كويتي'],
['ar-qa', 'قطري'], ['ar-bh', 'بحريني'], ['ar-om', 'عماني'], ['ar-ye', 'يمني'],
['ar-iq', 'عراقي'], ['ar-sy', 'سوري'], ['ar-lb', 'لبناني'], ['ar-jo', 'أردني'],
['ar-ps', 'فلسطيني'], ['ar-ma', 'مغربي'], ['ar-dz', 'جزائري'], ['ar-tn', 'تونسي'],
['ar-ly', 'ليبي'], ['ar-sd', 'سوداني'], ['ar', 'فصحى']
];
var FEMALE_VOICE_NAMES = ('salma hoda zeina fatma fatima mariam maryam laila layla leila amina ' +
'noura nora hala rana dina sara sarah yasmin amira farida heba hiba mona rasha samira ' +
'aisha khadija zainab nadia shadia wafa asma basma ghada hanan reem rima dima maya lina ' +
'abeer najla arwa raghad layan jana lama dana zaynab maysa donia dunya sireen amany eman iman ' +
'marwa shaymaa shaimaa doaa duaa israa esraa nermeen nermin wafaa alaa nour noor farah ' +
'سلمى هدى زينة فاطمة مريم ليلى أمينة نورة هالة رنا دينا سارة ياسمين أميرة فريدة هبة منى رشا سميرة عائشة خديجة زينب نادية شادية وفاء أسماء بسمة غادة حنان ريم ريما ديما مايا لينا عبير نجلاء أروى رغد ليان جنى لمى دانا').split(' ');
var MALE_VOICE_NAMES = ('naayf nayef shakir hamdan hamed maged majed majid tarik tarek tariq ahmed ahmad ' +
'mohamed mohammed muhammad omar omarvoice ali khalid hassan hussein ibrahim youssef yusuf karim ' +
'samir nabil adel hossam wael sherif amr mahmoud mustafa mostafa saeed ziad rami fadi bassam ' +
'jamil walid waleed hani mazen tamer ehab ashraf ayman osama hatem fahd faisal sultan turki ' +
'bandar rashid saif hamza bilal anas iyad laith samer hisham imad ghassan marwan nasser mansour ' +
'talal yasser zakaria zayd salim bassel fares karam adham raed raedvoice tarekvoice ' +
'نايف شاكر حمدان حامد ماجد طارق أحمد محمد عمر علي خالد حسن حسين إبراهيم يوسف كريم سمير نبيل عادل حسام وائل شريف عمرو محمود مصطفى سعيد زياد رامي فادي بسام جميل وليد هاني مازن تامر إيهاب أشرف أيمن أسامة حاتم فهد فيصل سلطان تركي بندر راشد سيف حمزة بلال أنس إياد ليث سامر هشام عماد غسان مروان ناصر منصور طلال ياسر زكريا زيد سالم').split(' ');
function classifyVoice(v) {
v = v || {};
var lang = String(v.lang || '').toLowerCase().replace(/_/g, '-');
var name = String(v.name || '');
var dialect = 'عربي', dialectOrder = DIALECTS.length;
for (var i = 0; i < DIALECTS.length; i++) {
if (lang === DIALECTS[i][0]) { dialect = DIALECTS[i][1]; dialectOrder = i; break; }
}
var isNatural = /natural|neural|premium|enhanced|wavenet|studio/i.test(name);
var tokens = name.toLowerCase().split(/[^a-z\u0600-\u06FF]+/).filter(Boolean);
var female = tokens.indexOf('female') !== -1 || tokens.indexOf('woman') !== -1 ||
tokens.some(function (t) { return FEMALE_VOICE_NAMES.indexOf(t) !== -1; });
var male = tokens.indexOf('male') !== -1 || tokens.indexOf('man') !== -1 ||
tokens.some(function (t) { return MALE_VOICE_NAMES.indexOf(t) !== -1; });
var gender = (female && !male) ? 'female' : ((male && !female) ? 'male' : null);
var genderLabel = gender ? ('يُرجح ' + (gender === 'female' ? 'أنثى' : 'ذكر')) : '';
var quality = isNatural ? 'طبيعي' : 'عادي';
var parts = [dialect, quality];
if (genderLabel) parts.push(genderLabel);
return {
name: name, lang: v.lang || '', normalizedLang: lang,
dialect: dialect, dialectOrder: dialectOrder,
quality: quality, isNatural: isNatural,
gender: gender, genderLabel: genderLabel,
label: parts.join(' • ')
};
}
function voiceTuning(voice, profile) {
profile = profile || VOICE_PROFILES.natural;
var gender = voice ? classifyVoice(voice).gender : null;
var pitch = profile.pitch, rate = profile.rate;
if (gender === 'female') { pitch = Math.max(0.55, pitch * 0.72); rate = rate * 0.94; }
else if (!gender) { pitch = Math.max(0.62, pitch * 0.82); rate = rate * 0.97; }
return {
rate: Math.round(rate * 1000) / 1000,
pitch: Math.round(pitch * 1000) / 1000,
gender: gender
};
}
function pickVoice(voices, savedChoice) {
var arabic = (voices || []).filter(function (v) {
return v && v.lang && String(v.lang).toLowerCase().replace('_', '-').indexOf('ar') === 0;
});
if (!arabic.length) return null;
if (savedChoice && String(savedChoice).indexOf('device:') === 0) {
var wanted = String(savedChoice).slice(7);
var picked = arabic.filter(function (v) { return (v.name + '|' + v.lang) === wanted; })[0];
if (picked && classifyVoice(picked).gender === 'male') return picked;
}
function score(v) {
var lang = String(v.lang || '').toLowerCase().replace('_', '-');
var name = String(v.name || '').toLowerCase();
var gender = classifyVoice(v).gender;
var s = 0;
if (gender === 'male') s += 300;
else if (gender === 'female') s -= 300;
if (lang === 'ar-eg') s += 60;
else if (lang.indexOf('ar-') === 0) s += 40;
else s += 30;
if (/natural|neural|premium|enhanced|human|wavenet|studio/.test(name)) s += 35;
if (/compact|espeak|robot|synthetic|legacy/.test(name)) s -= 60;
if (v.default) s += 5;
if (v.localService) s += 3;
return s;
}
var males = arabic.filter(function (v) { return classifyVoice(v).gender === 'male'; });
if (!males.length) return null;
return males.slice().sort(function (a, b) { return score(b) - score(a); })[0];
}
var continuousMode = false;
try { continuousMode = localStorage.getItem('aimio-voice-continuous') === '1'; } catch (e) {   }
var continuousActive = false, awaitingReply = false, emptyStreak = 0;
var muted = false, lastTranscript = '', lastStatus = '';
function emitState() {
try {
window.dispatchEvent(new CustomEvent('aimio-voice-state', { detail: {
listening: listening, speaking: speaking, muted: muted,
continuous: continuousMode && continuousActive, transcript: lastTranscript, status: lastStatus
} }));
} catch (e) {   }
}
var silenceTimer = null, autoListenTimer = null;
var speechSeq = 0, activeSpeechId = 0;
var recognitionState = null;
function status(text) {
lastStatus = text || '';
if (els.status) els.status.textContent = lastStatus;
emitState();
}
function clearSilenceTimer() {
if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
}
function clearAutoListenTimer() {
if (autoListenTimer) { clearTimeout(autoListenTimer); autoListenTimer = null; }
}
function abortCurrentRecognition() {
stopRecorder(true);
var state = recognitionState;
if (!recognition || !state || state.settled) return;
state.suppress = true; 
try {
if (recognition.abort) recognition.abort();
else recognition.stop();
} catch (e) {   }
setListeningUI(false);
setTimeout(function () { if (!state.settled && state.finish) state.finish(); }, 600);
}
function endContinuousSession(opts) {
opts = opts || {};
var wasActive = continuousActive;
continuousActive = false;
awaitingReply = false;
emptyStreak = 0;
clearSilenceTimer();
clearAutoListenTimer();
if (opts.abortListening && wasActive) abortCurrentRecognition();
}
function scheduleAutoListen(delay) {
clearAutoListenTimer();
if (!continuousMode || !continuousActive) return;
autoListenTimer = setTimeout(function () {
autoListenTimer = null;
if (continuousMode && continuousActive && !muted && !listening && !speaking && !awaitingReply) {
startListening({ auto: true });
}
}, delay || 350);
}
function setContinuous(on) {
continuousMode = !!on;
try { localStorage.setItem('aimio-voice-continuous', continuousMode ? '1' : '0'); } catch (e) {   }
if (!continuousMode) endContinuousSession({ abortListening: true });
return continuousMode;
}
function isContinuous() { return continuousMode; }
function bestArabicVoice() {
if (!synth) return null;
var choice = '';
try { choice = localStorage.getItem('aimio-voice-choice') || ''; } catch (e) {   }
return pickVoice(synth.getVoices() || [], choice);
}
function cleanForSpeech(text) {
var t = String(text || '');
var hadCode = /```/.test(t);
t = t.replace(/```[\s\S]*?```/g, ' ');
t = t.replace(/https?:\/\/\S+/g, ' ');
t = t.replace(/<[^>]+>/g, ' ');
t = t.replace(/\(المصدر:[^)]*\)/g, ' ');
t = t.replace(/AIMIO AI/gi, 'امكسو').replace(/AIMO AI/gi, 'امكسو').replace(/AMXO AI/gi, 'امكسو').replace(/AIMIO/gi, 'امكسو').replace(/AIMO/gi, 'امكسو').replace(/AMXO/gi, 'امكسو');
t = t.replace(/([0-9٠-٩]+(?:[.,][0-9٠-٩]+)?)\s*%/g, '$1 في المية');
t = t.replace(/×/g, ' في ').replace(/÷/g, ' على ').replace(/=/g, ' يساوي ');
t = t.replace(/[♥❤💪✨🎨🎬🎙️🧠✅⚠️✉️⚖️😄❤️]/g, ' ');
t = t.replace(/[#*_`>|~•·]/g, ' ');
t = t.replace(/^\s*\d+\)\s*/gm, '');
t = t.replace(/\s+/g, ' ').trim();
if (hadCode) t = (t ? t + '. ' : '') + 'الكود جاهز قدامك في المحادثة.';
return t.slice(0, 1200);
}
function splitSentences(text) {
var rawParts = text.match(/[^.!؟?…\n]+[.!؟?…]*/g) || [text];
var parts = [];
rawParts.forEach(function (p) {
p = p.trim();
if (!p) return;
if (p.length <= 190) { parts.push(p); return; }
var buf = '';
p.split(/(?<=،)|(?<=,)|(?<=؛)/).forEach(function (seg) {
seg = seg.trim();
if (!seg) return;
if (buf && (buf + ' ' + seg).length > 170) { parts.push(buf); buf = seg; }
else buf = buf ? buf + ' ' + seg : seg;
});
if (buf) parts.push(buf);
});
var out = [], buf = '';
parts.forEach(function (p) {
if (buf && (buf.length >= 12 || (buf + ' ' + p).trim().length > 180)) { out.push(buf.trim()); buf = p; }
else buf = (buf + ' ' + p).trim();
});
if (buf.trim()) out.push(buf.trim());
return out;
}
function setSpeakingUI(on) {
speaking = on; emitState();
if (els.stop) els.stop.hidden = !on;
if (els.barLong) {
els.barLong.classList.toggle('speaking', on);
if (els.barLabel && !listening) els.barLabel.textContent = on ? 'AMXO بيتكلم...' : 'محادثة صوتية';
}
if (on && voiceScreenActive()) status('AMXO بيتكلم...');
else if (on) status('');
else if (!listening) status('');
}
 
var audioCtx = null, currentSource = null, currentAudioEl = null;
var currentAudioUrl = null, ttsAborts = [];
var speechGen = 0, pendingSpeech = 0;
var speechChain = Promise.resolve();
function ensureAudioCtx() {
try {
var AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
if (!audioCtx) audioCtx = new AC();
if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume();
return audioCtx;
} catch (e) { return null; }
}
function stopServerAudio() {
ttsAborts.forEach(function (c) { try { c.abort(); } catch (e) {} });
ttsAborts = [];
if (currentSource) {
var src = currentSource; currentSource = null;
try { src.onended = null; src.stop(); } catch (e) {}
try { src.disconnect(); } catch (e) {}
}
if (currentAudioEl) {
try { currentAudioEl.pause(); currentAudioEl.removeAttribute('src'); currentAudioEl.load(); } catch (e) {}
currentAudioEl = null;
}
if (currentAudioUrl) {
try { URL.revokeObjectURL(currentAudioUrl); } catch (e) {}
currentAudioUrl = null;
}
}
function chunkForServer(clean) {
var sentences = splitSentences(clean), chunks = [], buf = '';
function limit() { return chunks.length === 0 ? 70 : 220; }
function cutLong(text) {
while (text.length > limit()) {
var lim = limit(), head = text.slice(0, lim);
var cut = Math.max(head.lastIndexOf('،'), head.lastIndexOf(','),
head.lastIndexOf('؛'), head.lastIndexOf(' '));
if (cut < lim * 0.4) cut = head.lastIndexOf(' ');
if (cut <= 0) break; 
chunks.push(text.slice(0, cut + 1).trim());
text = text.slice(cut + 1).trim();
}
return text;
}
sentences.forEach(function (sen) {
if (buf && (buf + ' ' + sen).length > limit()) { chunks.push(buf); buf = sen; }
else buf = buf ? buf + ' ' + sen : sen;
buf = cutLong(buf);
});
if (buf) chunks.push(buf);
return chunks;
}
var serverAudioCache = {};
var serverAudioCacheKeys = [];
var STATIC_PHRASES = {
'اهلا حبيبي انا سامعك اتكلم وانا هرد عليك صوت': '/voice/greeting.mp3',
'انا امكسو انشاني وطورني احمد مصطفي': null  
};
function staticPhraseKey(text) {
return String(text || '')
.replace(/[\u064B-\u0652\u0670]/g, '')
.replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
.replace(/AIMO AI/gi, 'امكسو').replace(/AMXO AI/gi, 'امكسو').replace(/AIMO/gi, 'امكسو').replace(/AMXO/gi, 'امكسو')
.replace(/[،؛؟.…!]/g, ' ')
.replace(/[^\u0600-\u06FF0-9 ]/g, ' ')
.replace(/\s+/g, ' ').trim();
}
function staticPhraseUrl(text) {
return STATIC_PHRASES[staticPhraseKey(text)] || null;
}
function fetchStaticChunk(url) {
if (serverAudioCache[url]) return Promise.resolve(serverAudioCache[url]);
return fetch(url).then(function (res) {
if (!res.ok) throw new Error('static-http-' + res.status);
return res.arrayBuffer();
}).then(function (buf) {
if (!buf || buf.byteLength < 100) throw new Error('static-empty');
var got = { buf: buf, type: 'audio/mpeg' };
serverAudioCache[url] = got;
return got;
});
}
function cacheServerAudio(text, got) {
if (!text || text.length > 160 || !got || !got.buf) return;
if (!serverAudioCache[text]) {
serverAudioCacheKeys.push(text);
if (serverAudioCacheKeys.length > 24) delete serverAudioCache[serverAudioCacheKeys.shift()];
}
serverAudioCache[text] = got;
}
var sharedAudioEl = null;
function primeAudioElement() {
try {
if (typeof Audio === 'undefined') return null;
if (!sharedAudioEl) {
sharedAudioEl = new Audio();
sharedAudioEl.preload = 'auto';
sharedAudioEl.playsInline = true;
}
if (!sharedAudioEl.__amxoPrimed) {
sharedAudioEl.__amxoPrimed = true;
sharedAudioEl.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
var pr = sharedAudioEl.play();
if (pr && pr.catch) pr.catch(function () { sharedAudioEl.__amxoPrimed = false; });
}
return sharedAudioEl;
} catch (e) { return null; }
}
function unlockAudio() {
primeAudioElement();
var ctx = ensureAudioCtx();
if (!ctx || !ctx.createBuffer || !ctx.createBufferSource) return false;
try {
var src = ctx.createBufferSource();
src.buffer = ctx.createBuffer(1, 1, 22050);
src.connect(ctx.destination);
src.start(0);
return true;
} catch (e) { return false; }
}
function preloadServerVoice(text) {
var clean = cleanForSpeech(text);
if (!clean || serverAudioCache[clean]) return Promise.resolve(!!serverAudioCache[clean]);
return fetchServerChunk(clean, speechGen).then(function () { return true; })
.catch(function () { return false; });
}
var GREETING_TEXT = 'أهلًا حبيبي، أنا سامعك. اتكلم وأنا هرد عليك صوت.';
function preloadGreeting() {
return fetchStaticChunk('/voice/greeting.mp3')
.then(function () { return true; })
.catch(function () { return false; });
}
function speakGreeting(opts) {
return speak(GREETING_TEXT, opts || {});
}
function playAudioBuffer(buf, gen) {
return new Promise(function (resolve, reject) {
var ctx = ensureAudioCtx();
if (!ctx || !ctx.decodeAudioData) { reject(new Error('no-audio-context')); return; }
var settled = false;
function fail(e) { if (!settled) { settled = true; reject(e || new Error('audio-failed')); } }
function start(decoded) {
if (settled) return;
if (gen !== speechGen) { settled = true; resolve(false); return; }
if (ctx.state && ctx.state !== 'running') { fail(new Error('audio-context-suspended')); return; }
var src = ctx.createBufferSource();
src.buffer = decoded;
src.connect(ctx.destination);
currentSource = src;
var guard = setTimeout(function () {
if (currentSource === src) currentSource = null;
try { src.stop(); } catch (e) {}
fail(new Error('audio-ended-timeout'));
}, Math.max(4000, ((decoded && decoded.duration) || 10) * 1000 + 3000));
src.onended = function () {
clearTimeout(guard);
if (currentSource === src) currentSource = null;
if (!settled) { settled = true; resolve(true); }
};
try { src.start(0); } catch (e) { clearTimeout(guard); fail(e); }
}
function decode() {
try {
ctx.decodeAudioData(buf.slice(0), start,
function (e) { fail(e || new Error('decode-failed')); });
} catch (e) { fail(e); }
}
if (ctx.state === 'suspended' && ctx.resume) {
var resumed = false;
var resumeGuard = setTimeout(function () {
if (!resumed) { resumed = true; fail(new Error('audio-resume-timeout')); }
}, 1500);
Promise.resolve(ctx.resume()).then(function () {
if (resumed) return;
resumed = true; clearTimeout(resumeGuard); decode();
}, function () {
if (!resumed) { resumed = true; clearTimeout(resumeGuard); fail(new Error('audio-resume-failed')); }
});
} else decode();
});
}
function playAudioElement(buf, type, gen) {
return new Promise(function (resolve, reject) {
if (typeof Audio === 'undefined' || typeof Blob === 'undefined') {
reject(new Error('no-audio-element')); return;
}
var blob = new Blob([buf], { type: type || 'audio/wav' });
var url = URL.createObjectURL(blob);
var el = primeAudioElement() || new Audio();
try { el.pause(); } catch (e) {}
el.src = url;
currentAudioEl = el; currentAudioUrl = url;
var settled = false;
function ownsElement() { return currentAudioEl === el && currentAudioUrl === url; }
var guard = setTimeout(function () {
if (settled) return;
settled = true;
if (ownsElement()) { try { el.pause(); } catch (e) {} }
reject(new Error('audio-element-timeout'));
}, 30000);
function done(ok, err) {
if (settled) return;
settled = true; clearTimeout(guard);
if (ownsElement()) {
currentAudioEl = null;
try { el.removeAttribute('src'); el.load(); } catch (e) {}
}
if (currentAudioUrl === url) { try { URL.revokeObjectURL(url); } catch (e) {} currentAudioUrl = null; }
if (err) reject(err); else resolve(ok);
}
el.onended = function () { done(true); };
el.onerror = function () { done(false, new Error('audio-element-failed')); };
var p = el.play();
if (p && p.catch) p.catch(function (e) {
if (gen === speechGen) done(false, e); else done(false);
});
});
}
var ttsCooldownUntil = 0; 
function fetchServerChunkOnce(text, gen, timeoutMs) {
if (typeof fetch === 'undefined') return Promise.reject(new Error('no-fetch'));
if (serverAudioCache[text]) return Promise.resolve(serverAudioCache[text]);
var staticUrl = staticPhraseUrl(text);
if (staticUrl) return fetchStaticChunk(staticUrl);
if (Date.now() < ttsCooldownUntil) {
var cooled = new Error('tts-http-429'); cooled.status = 429;
return Promise.reject(cooled);
}
var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
if (controller) ttsAborts.push(controller);
var timer = controller ? setTimeout(function () {
try { controller.abort(); } catch (e) {}
}, timeoutMs || 20000) : null;
return fetch('/api/tts', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ text: text }),
signal: controller ? controller.signal : undefined
}).then(function (res) {
if (!res.ok) {
if (res.status === 429) ttsCooldownUntil = Date.now() + 60000;
var httpErr = new Error('tts-http-' + res.status);
httpErr.status = res.status;
throw httpErr;
}
var type = (res.headers && res.headers.get) ? res.headers.get('content-type') : '';
return res.arrayBuffer().then(function (buf) { return { buf: buf, type: type }; });
}).then(function (got) {
if (timer) clearTimeout(timer);
ttsAborts = ttsAborts.filter(function (c) { return c !== controller; });
if (!got.buf || got.buf.byteLength < 100) throw new Error('tts-empty');
cacheServerAudio(text, got);
return got;
}).catch(function (e) {
if (timer) clearTimeout(timer);
ttsAborts = ttsAborts.filter(function (c) { return c !== controller; });
throw e;
});
}
function fetchServerChunk(text, gen, opts) {
opts = opts || {};
return fetchServerChunkOnce(text, gen, opts.timeoutMs).catch(function (e) {
if (gen !== speechGen) throw e;
if (e && (e.status === 429 || e.status === 503)) throw e;
if (opts.first) throw e; 
return fetchServerChunkOnce(text, gen, opts.timeoutMs);
});
}
function playFetchedChunk(got, gen) {
if (gen !== speechGen) return Promise.resolve(false);
return playAudioBuffer(got.buf, gen).catch(function () {
if (gen !== speechGen) return false;
return playAudioElement(got.buf, got.type, gen);
});
}
function playServerChunk(text, gen) {
return fetchServerChunk(text, gen).then(function (got) {
return playFetchedChunk(got, gen);
});
}
function speakDevice(clean, gen, done) {
if (!synth) { status('الصوت الرجالي مش متاح دلوقتي، هرد عليك كتابة.'); done(false); return; }
var voice = bestArabicVoice();
if (!voice) { status('الصوت الرجالي مش متاح دلوقتي، هرد عليك كتابة.'); done(false); return; } 
var profile = voiceTuning(voice, currentVoiceProfile());
var sentences = splitSentences(clean);
if (!sentences.length) { done(false); return; }
try { if (synth.resume) synth.resume(); } catch (e) {}
var finished = false;
var guard = setTimeout(function () {
if (finished) return;
finished = true;
if (gen !== speechGen) { done(false); return; }
try { synth.cancel(); } catch (e) {}
done(true);
}, Math.min(60000, 6000 + clean.length * 180));
sentences.forEach(function (sentence, i) {
var u = new SpeechSynthesisUtterance(sentence);
u.lang = voice && voice.lang ? voice.lang : 'ar-EG';
if (voice) u.voice = voice;
u.rate = profile.rate;
u.pitch = profile.pitch;
u.volume = 1;
u.onend = u.onerror = function () {
if (i === sentences.length - 1 && !finished) {
finished = true; clearTimeout(guard); done(gen === speechGen);
}
};
synth.speak(u);
});
}
function speak(text, opts) {
opts = opts || {};
var clean = cleanForSpeech(text);
if (!clean) return false;
if (typeof fetch === 'undefined' && !synth) {
status('متصفحك لا يدعم الرد الصوتي. جرّب متصفحًا حديثًا.');
return false;
}
unlockAudio(); 
if (opts.interrupt !== false) {
speechGen++; 
pendingSpeech = 0;
stopServerAudio();
if (synth) synth.cancel();
speechChain = Promise.resolve();
}
var gen = speechGen;
pendingSpeech++;
setSpeakingUI(true); 
var doneCalled = false;
function finish(ok) {
if (doneCalled) return;
doneCalled = true;
pendingSpeech = Math.max(0, pendingSpeech - 1);
if (gen === speechGen && pendingSpeech === 0) setSpeakingUI(false);
if (gen === speechGen && opts.onDone) opts.onDone();
}
function run() {
if (gen !== speechGen) { finish(false); return Promise.resolve(); }
var chunks = chunkForServer(clean);
var inFlight = 0, waiters = [];
function limited(task) {
return new Promise(function (resolve) {
function runTask() {
if (gen !== speechGen) { resolve(null); return; } 
inFlight++;
task().then(function (v) {
inFlight--;
if (waiters.length) waiters.shift()();
resolve(v);
}, function (e) {
inFlight--;
if (waiters.length) waiters.shift()();
resolve(Promise.reject(e));
});
}
if (inFlight < 2) runTask(); else waiters.push(runTask);
});
}
var fetched = chunks.map(function (chunk, idx) {
return limited(function () {
return fetchServerChunk(chunk, gen,
idx === 0 ? { first: true, timeoutMs: 7000 } : { timeoutMs: 20000 });
}).then(
function (got) { return { ok: true, got: got }; },
function () { return { ok: false }; });
});
var playedAny = false;
var chain = Promise.resolve(true);
fetched.forEach(function (pending) {
chain = chain.then(function (alive) {
if (!alive || gen !== speechGen) return false;
return pending.then(function (res) {
if (gen !== speechGen) return false;
if (!res.ok) { if (playedAny) status('الصوت وقف في النص، الرد الكامل مكتوب قدامك.'); return playedAny ? true : false; }
return playFetchedChunk(res.got, gen).then(function (played) {
if (played) playedAny = true;
return true;
}, function () {
if (playedAny) status('الصوت وقف في النص، الرد الكامل مكتوب قدامك.');
return playedAny ? true : false;
});
});
});
});
return chain.then(function () {
if (gen !== speechGen) { finish(false); return; }
if (playedAny) { finish(true); return; }
speakDevice(clean, gen, finish);
});
}
speechChain = speechChain.then(run, run);
return true;
}
function stopSpeaking(opts) {
opts = opts || {};
speechGen++; 
pendingSpeech = 0;
speechChain = Promise.resolve();
stopServerAudio();
if (synth) synth.cancel();
setSpeakingUI(false);
if (!opts.keepContinuous) endContinuousSession({ abortListening: true });
}
function setListeningUI(on) {
listening = on; emitState();
if (els.mic) {
els.mic.classList.toggle('listening', on);
els.mic.setAttribute('aria-pressed', on ? 'true' : 'false');
els.mic.title = on ? 'بسمعك... اضغط للإيقاف' : 'اتكلم مع AMXO';
}
if (els.barLong) {
els.barLong.classList.toggle('listening', on);
els.barLong.setAttribute('aria-pressed', on ? 'true' : 'false');
els.barLong.title = on ? 'بسمعك... اضغط للإيقاف' : 'محادثة صوتية';
}
if (on) status('بسمعك... اتكلم بالعربي أو المصري.');
else if (!speaking) status('');
}
function chooseTranscript(result) {
if (!result || !result.length) return '';
var best = '', bestScore = -1;
for (var i = 0; i < result.length; i++) {
var alt = result[i] || {};
var text = String(alt.transcript || '').trim();
if (!text) continue;
var arabic = (text.match(/[\u0600-\u06FF]/g) || []).length;
var score = (alt.confidence || 0) * 100 + Math.min(45, arabic * 3) - i * 2;
if (score > bestScore) { bestScore = score; best = text; }
}
return best;
}

var recorderState = null;
var recorderPending = false, recorderGen = 0;
var chatGen = 0;
var preferRecorder = false;
function recorderSupported() {
return typeof navigator !== 'undefined' && !!(navigator.mediaDevices &&
navigator.mediaDevices.getUserMedia) &&
typeof MediaRecorder !== 'undefined';
}
function pickRecorderMime() {
var candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4',
'audio/ogg;codecs=opus', 'audio/ogg'];
for (var i = 0; i < candidates.length; i++) {
try {
if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(candidates[i])) {
return candidates[i];
}
} catch (e) {   }
}
return '';
}
function stopRecorder(suppress) {
if (suppress) { recorderGen++; recorderPending = false; }
var st = recorderState;
if (!st || st.settled) return;
st.suppress = !!suppress;
if (st.pollTimer) { clearInterval(st.pollTimer); st.pollTimer = null; }
if (st.capTimer) { clearTimeout(st.capTimer); st.capTimer = null; }
try { if (st.rec && st.rec.state !== 'inactive') st.rec.stop(); } catch (e) {}
setTimeout(function () { finishRecorder(st); }, 900);
}
function releaseRecorder(st) {
if (st.pollTimer) { clearInterval(st.pollTimer); st.pollTimer = null; }
if (st.capTimer) { clearTimeout(st.capTimer); st.capTimer = null; }
if (st.stream) {
try { st.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
st.stream = null;
}
if (st.audioCtx) {
try { st.audioCtx.close(); } catch (e) {}
st.audioCtx = null;
}
}
function submitHeardText(msg, session) {
emptyStreak = 0;
lastTranscript = msg; emitState();
if (session && continuousActive) awaitingReply = true;
if (els.form) {
if (els.input) els.input.value = msg;
if (els.form.requestSubmit) els.form.requestSubmit();
else els.form.dispatchEvent(new Event('submit', { cancelable: true }));
return true;
}
if (session) endContinuousSession();
return false;
}
function heardNothing(session) {
if (session && continuousActive) {
emptyStreak++;
if (emptyStreak < 2) {
status('ما سمعتش كلام، هحاول أسمعك مرة كمان...');
scheduleAutoListen(400);
} else {
endContinuousSession();
status('وقفت المحادثة المستمرة عشان ما سمعتش كلام مرتين. اضغط المايك لما تحب نكمل.');
}
} else {
status('ما سمعتش حاجة. قرّب من المايك وحاول تاني.');
}
}
function blobToBase64(blob) {
return new Promise(function (resolve, reject) {
var reader = new FileReader();
reader.onload = function () {
var url = String(reader.result || '');
resolve(url.slice(url.indexOf(',') + 1));
};
reader.onerror = function () { reject(new Error('read-failed')); };
reader.readAsDataURL(blob);
});
}
function transcribeRecording(blob, mimeType) {
return blobToBase64(blob).then(function (audio) {
var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
var timer = controller ? setTimeout(function () {
try { controller.abort(); } catch (e) {}
}, 35000) : null;
return fetch('/api/stt', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ audio: audio, mimeType: mimeType }),
signal: controller ? controller.signal : undefined
}).then(function (res) {
if (timer) clearTimeout(timer);
return res.json().catch(function () { return null; }).then(function (data) {
if (res.ok && data && typeof data.text === 'string' && data.text.trim()) {
return data.text.trim();
}
var err = new Error((data && data.error) || 'stt-failed');
err.status = res.status;
throw err;
});
}, function (e) {
if (timer) clearTimeout(timer);
throw e;
});
});
}
function finishRecorder(st) {
if (!st || st.settled) return;
st.settled = true;
if (recorderState === st) recorderState = null;
releaseRecorder(st);
if (!(recognitionState && !recognitionState.settled)) setListeningUI(false);
if (st.suppress) {
if (continuousMode && continuousActive && !muted && !speaking &&
!awaitingReply && voiceScreenActive()) scheduleAutoListen(250);
return;
}
if (st.suppress) return;
var blob = st.chunks && st.chunks.length
? new Blob(st.chunks, { type: st.mimeType || 'audio/webm' }) : null;
if (!blob || blob.size < 1200 || (!st.heardSpeech && !st.noVad)) { heardNothing(st.session); return; }
status('سمعتك، بجهّز ردك...');
transcribeRecording(blob, (st.mimeType || 'audio/webm').split(';')[0])
.then(function (text) {
if (st.chatGen !== chatGen) return;
if (st.session && !continuousActive) return; 
submitHeardText(text, st.session);
})
.catch(function (e) {
if (st.chatGen !== chatGen) return;
if (e && e.status === 422) { heardNothing(st.session); return; }
if (st.session) endContinuousSession();
status((e && e.message && /[؀-ۿ]/.test(e.message))
? e.message
: 'حصلت مشكلة وأنا بسمعك. حاول تاني أو اكتب رسالتك.');
});
}
function startRecordingFallback(session) {
if (!recorderSupported()) {
if (session) endContinuousSession();
status('متصفحك لا يدعم السماع الصوتي. جرّب متصفحًا حديثًا، أو اكتب رسالتك.');
return;
}
if (recorderPending || (recorderState && !recorderState.settled)) return;
recorderPending = true;
var gen = ++recorderGen;
navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
if (gen !== recorderGen) {
try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
return;
}
recorderPending = false;
if (muted || (session && !continuousActive)) {
try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
return;
}
var mimeType = pickRecorderMime();
var rec;
try {
rec = mimeType ? new MediaRecorder(stream, { mimeType: mimeType })
: new MediaRecorder(stream);
} catch (e) {
try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (err) {}
if (session) endContinuousSession();
status('تعذّر تشغيل المايك. حاول تاني.');
return;
}
var st = {
rec: rec, stream: stream, chunks: [], session: session,
mimeType: rec.mimeType || mimeType || 'audio/webm',
settled: false, suppress: false, heardSpeech: false, noVad: false, suspendedPolls: 0,
lastLoudAt: Date.now(), startedAt: Date.now(),
pollTimer: null, capTimer: null, audioCtx: null
};
recorderState = st;
st.chatGen = chatGen;
rec.ondataavailable = function (e) {
if (e.data && e.data.size) st.chunks.push(e.data);
};
rec.onstop = function () { finishRecorder(st); };
rec.onerror = function () { finishRecorder(st); };
try {
var AC = window.AudioContext || window.webkitAudioContext;
if (AC) {
st.audioCtx = new AC();
if (st.audioCtx.resume) { try { st.audioCtx.resume(); } catch (e) {} }
var source = st.audioCtx.createMediaStreamSource(stream);
var analyser = st.audioCtx.createAnalyser();
analyser.fftSize = 512;
source.connect(analyser);
var buf = new Uint8Array(analyser.fftSize);
st.pollTimer = setInterval(function () {
if (st.settled) return;
if (st.audioCtx && st.audioCtx.state !== 'running') {
st.suspendedPolls++;
if (st.suspendedPolls > 8) {
st.noVad = true;
if (Date.now() - st.startedAt > 12000) stopRecorder(false);
return;
}
} else st.suspendedPolls = 0;
analyser.getByteTimeDomainData(buf);
var sum = 0;
for (var i = 0; i < buf.length; i++) {
var v = (buf[i] - 128) / 128;
sum += v * v;
}
var rms = Math.sqrt(sum / buf.length);
var now = Date.now();
if (rms > 0.035) { st.heardSpeech = true; st.lastLoudAt = now; }
if (st.heardSpeech && now - st.lastLoudAt > 1600) stopRecorder(false);
else if (!st.heardSpeech && now - st.startedAt > 8000) stopRecorder(false);
}, 120);
} else st.noVad = true;
} catch (e) { st.noVad = true; }
st.capTimer = setTimeout(function () { stopRecorder(false); }, st.noVad ? 12000 : 30000);
try { rec.start(250); } catch (e) { finishRecorder(st); return; }
setListeningUI(true);
status('بسمعك... اتكلم، وهبعت كلامك بعد ما تسكت شوية.');
}).catch(function () {
if (gen !== recorderGen) return;
recorderPending = false;
if (session) endContinuousSession();
setListeningUI(false);
status('المايك مقفول. اسمح للتطبيق باستخدام المايك وحاول تاني.');
});
}
function startListening(opts) {
var auto = !!(opts && opts.auto); 
if (listening && recorderState && !recorderState.settled) {
stopRecorder(false); return; 
}
if (listening && recognitionState && !recognitionState.settled) {
clearSilenceTimer(); recognition && recognition.stop(); return;
}
if (listening) setListeningUI(false); 
if (auto && !(continuousMode && continuousActive)) return;
if (recorderPending) {
if (!auto) { clearAutoListenTimer(); stopRecorder(true); status('وقفت السماع.'); }
return;
}
if (muted) { status('الميكروفون مكتوم. شيل الكتم عشان أكلمك.'); return; }
if (continuousMode && !auto) {
continuousActive = true;
emptyStreak = 0;
}
var session = continuousMode && continuousActive;
awaitingReply = false;
stopSpeaking({ keepContinuous: true });
if (!Recognition || preferRecorder) { startRecordingFallback(session); return; }
recognition = new Recognition();
var rec = recognition;
rec.lang = 'ar-EG';
rec.interimResults = true;
rec.continuous = session;
rec.maxAlternatives = 3;
var state = {
finalText: '', lastTranscript: '', settled: false,
suppress: false, error: '', errorTimer: null, finish: null
};
recognitionState = state;
state.chatGen = chatGen;
function finish() {
if (state.settled) return;
if (recognitionState && recognitionState !== state) {
state.settled = true;
if (state.errorTimer) { clearTimeout(state.errorTimer); state.errorTimer = null; }
if (state.capTimer) { clearTimeout(state.capTimer); state.capTimer = null; }
return;
}
state.settled = true;
if (state.errorTimer) { clearTimeout(state.errorTimer); state.errorTimer = null; }
if (state.capTimer) { clearTimeout(state.capTimer); state.capTimer = null; }
clearSilenceTimer();
if (recognitionState === state) recognitionState = null;
if (!(recorderState && !recorderState.settled)) setListeningUI(false);
if (state.suppress) {
if (state.statusAfter) status(state.statusAfter);
return;
}
if (state.chatGen !== chatGen) return;
var msg = (session
? (state.finalText || state.lastTranscript || '')
: (state.finalText || (els.input && els.input.value) || '')).trim();
if (!msg && state.statusAfter) status(state.statusAfter);
if (msg) {
emptyStreak = 0;
if (session && continuousActive) awaitingReply = true;
if (els.form) {
if (els.input) els.input.value = msg;
if (els.form.requestSubmit) els.form.requestSubmit();
else els.form.dispatchEvent(new Event('submit', { cancelable: true }));
} else if (session) {
endContinuousSession();
}
} else if (session && continuousActive) {
emptyStreak++;
if (emptyStreak < 2) {
status('ما سمعتش كلام، هحاول أسمعك مرة كمان...');
scheduleAutoListen(400);
} else {
endContinuousSession();
status('وقفت المحادثة المستمرة عشان ما سمعتش كلام مرتين. اضغط المايك لما تحب نكمل.');
}
}
}
state.finish = finish;
rec.onresult = function (e) {
if (state.settled) return;
var interim = '', gotFinal = false;
for (var i = e.resultIndex; i < e.results.length; i++) {
var transcript = chooseTranscript(e.results[i]);
if (e.results[i].isFinal) {
state.finalText += transcript;
if (transcript.trim()) gotFinal = true;
} else interim += transcript;
}
state.lastTranscript = (state.finalText + interim).trim(); lastTranscript = state.lastTranscript; emitState();
if (els.input) els.input.value = state.lastTranscript;
if (session && state.lastTranscript) {
emptyStreak = 0;
clearSilenceTimer();
silenceTimer = setTimeout(function () {
silenceTimer = null;
if (state.settled || !continuousActive) return;
try { rec.stop(); } catch (err) { finish(); }
setTimeout(finish, 700);
}, gotFinal ? 1400 : 2000);
}
};
rec.onerror = function (e) {
state.error = e.error || '';
if (session) {
if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
state.suppress = true;
state.statusAfter = 'المايك مقفول. اسمح للمتصفح باستخدام المايك وحاول تاني.';
endContinuousSession();
setListeningUI(false);
status(state.statusAfter);
} else if (e.error === 'no-speech' || e.error === 'aborted') {
if (!state.errorTimer) state.errorTimer = setTimeout(finish, 800);
} else if ((e.error === 'network' || e.error === 'service-not-allowed') &&
recorderSupported() && !state.lastTranscript) {
preferRecorder = true;
state.suppress = true;
setListeningUI(false);
startRecordingFallback(session);
} else {
state.statusAfter = 'حصلت مشكلة في السماع. حاول تاني أو اكتب رسالتك.';
endContinuousSession();
setListeningUI(false);
status(state.statusAfter);
}
return;
}
setListeningUI(false);
if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
status('المايك مقفول. اسمح للمتصفح باستخدام المايك وحاول تاني.');
} else if (e.error === 'no-speech') {
status('ما سمعتش حاجة. قرّب من المايك وحاول تاني.');
} else if (e.error !== 'aborted') {
status('حصلت مشكلة في السماع. حاول تاني أو اكتب رسالتك.');
}
};
rec.onend = finish;
try {
rec.start();
state.capTimer = setTimeout(function () {
if (state.settled) return;
try { rec.stop(); } catch (err) {}
setTimeout(finish, 700);
}, 30000);
setListeningUI(true);
if (session) status('بسمعك... اتكلم، وهبعت كلامك بعد ما تسكت شوية.');
} catch (err) {
state.settled = true;
if (recognitionState === state) recognitionState = null;
setListeningUI(false);
if (session) endContinuousSession();
status('تعذّر تشغيل المايك. حاول تاني.');
}
}
function setMuted(on) {
muted = !!on;
if (muted) { clearSilenceTimer(); clearAutoListenTimer(); abortCurrentRecognition(); status('الميكروفون مكتوم.'); } 
else {
status('الميكروفون شغال، بسمعك.');
if (continuousMode && voiceScreenActive()) continuousActive = true;
if (continuousMode && continuousActive && !speaking && !awaitingReply) scheduleAutoListen(250);
}
emitState();
return muted;
}
function endSession() {
chatGen++;
muted = false;
endContinuousSession({ abortListening: true });
abortCurrentRecognition();
stopSpeaking();
lastTranscript = '';
emitState();
}
function resetForNewChat(opts) {
awaitingReply = false;
emptyStreak = 0;
muted = false;
lastTranscript = '';
lastStatus = '';
ttsCooldownUntil = 0;
clearSilenceTimer();
clearAutoListenTimer();
if (!(opts && opts.keepSession)) chatGen++;
if (!(opts && opts.keepSession)) { abortCurrentRecognition(); stopSpeaking(); }
emitState();
}
function voiceScreenActive() {
try {
var screen = document.getElementById('voiceScreen');
return !!(screen && !screen.hidden);
} catch (e) { return false; }
}
function speakEnabled() {
return voiceScreenActive();
}
function speakReply(text) {
if (speakEnabled()) {
if (listening || recorderPending) {
clearSilenceTimer();
clearAutoListenTimer();
abortCurrentRecognition();
awaitingReply = true;
}
var started = speak(text, {
onDone: function () {
if (continuousMode && continuousActive) {
awaitingReply = false;
scheduleAutoListen(350);
}
}
});
if (started) return;
}
if (continuousMode && continuousActive && awaitingReply) {
awaitingReply = false;
scheduleAutoListen(600);
}
}
function init() {
els.mic = document.getElementById('mic');
els.input = document.getElementById('in');
els.form = document.getElementById('f');
els.toggle = document.getElementById('speakToggle');
els.stop = document.getElementById('stopVoice');
els.status = document.getElementById('voiceStatus');
els.barLong = document.getElementById('voiceSend');
els.barSmall = null;
els.barLabel = null;
if (els.toggle) {
els.toggle.checked = true;
try { localStorage.removeItem('aimio-speak-replies'); } catch (e) {}
els.toggle.onchange = function () {
try { localStorage.setItem('aimio-speak-replies', els.toggle.checked ? '1' : '0'); } catch (e) {}
if (!els.toggle.checked) stopSpeaking();
};
}
if (els.mic) els.mic.onclick = function () { startListening(); };
if (els.stop) els.stop.onclick = function () { stopSpeaking(); };
if (synth && synth.onvoiceschanged !== undefined) {
synth.onvoiceschanged = function () { bestArabicVoice(); };
synth.getVoices();
}
if (!Recognition && els.mic) {
els.mic.title = 'السماع الصوتي غير مدعوم في المتصفح ده';
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
window.AimioVoice = {
speak: speak,
speakReply: speakReply,
voiceScreenActive: voiceScreenActive,
stop: stopSpeaking,
startListening: startListening,
bestArabicVoice: bestArabicVoice,
cleanForSpeech: cleanForSpeech,
chooseTranscript: chooseTranscript,
splitSentences: splitSentences,
chunkForServer: chunkForServer,
unlockAudio: unlockAudio,
preloadServerVoice: preloadServerVoice,
preloadGreeting: preloadGreeting,
speakGreeting: speakGreeting,
staticPhraseUrl: staticPhraseUrl,
classifyVoice: classifyVoice,
pickVoice: pickVoice,
voiceTuning: voiceTuning,
VOICE_PROFILES: VOICE_PROFILES,
getVoiceProfile: currentVoiceProfile,
setVoiceProfile: setVoiceProfile,
setContinuous: setContinuous,
isContinuous: isContinuous,
isContinuousActive: function () { return continuousActive; },
setMuted: setMuted,
isMuted: function () { return muted; },
endSession: endSession,
resetForNewChat: resetForNewChat,
isListening: function () { return listening; },
isMicPending: function () { return recorderPending; },
isSpeaking: function () { return speaking; },
recognitionSupported: !!Recognition,
recorderSupported: recorderSupported(),
transcribeRecording: transcribeRecording,
synthesisSupported: !!synth
};
})();
(function () {
'use strict';
var KEY = 'aimio-voice-choice';
function choice() {
try {
var saved = localStorage.getItem(KEY);
return (!saved || saved === 'ahmed') ? 'server' : saved;
} catch (e) { return 'server'; }
}
function save(value) {
try { localStorage.setItem(KEY, value); } catch (e) {   }
}
function arabicVoices() {
if (!window.speechSynthesis) return [];
return (speechSynthesis.getVoices() || []).filter(function (v) {
return v.lang && v.lang.toLowerCase().replace('_', '-').indexOf('ar') === 0;
});
}
function classify(v) {
if (window.AimioVoice && window.AimioVoice.classifyVoice) {
return window.AimioVoice.classifyVoice(v);
}
return { dialect: 'عربي', dialectOrder: 99, quality: 'عادي', isNatural: false, genderLabel: '', label: 'عربي • عادي' };
}
function savedProfile() {
var profiles = (window.AimioVoice && window.AimioVoice.VOICE_PROFILES) || {};
try {
var id = localStorage.getItem('aimio-voice-profile') || 'natural';
if (profiles[id]) return profiles[id];
} catch (e) {   }
return profiles.natural || { rate: 0.95, pitch: 0.82 };
}
var testSeq = 0, lastTestBtn = null;
function restoreTestBtn() {
if (lastTestBtn) {
lastTestBtn.disabled = false;
lastTestBtn.textContent = '▶ تجربة';
lastTestBtn = null;
}
}
function testVoice(v, btn) {
if (!window.speechSynthesis || !v || classify(v).gender !== 'male') return; 
if (window.AimioVoice && window.AimioVoice.stop) window.AimioVoice.stop();
else speechSynthesis.cancel();
restoreTestBtn();
var seq = ++testSeq;
lastTestBtn = btn;
btn.disabled = true;
btn.textContent = '▶ بيجرّب...';
var profile = (window.AimioVoice && window.AimioVoice.voiceTuning)
? window.AimioVoice.voiceTuning(v, savedProfile()) : savedProfile();
var u = new SpeechSynthesisUtterance('أهلًا بيك في AMXO، أنا جاهز أساعدك.');
u.voice = v;
u.lang = v.lang || 'ar-EG';
u.rate = profile.rate;
u.pitch = profile.pitch;
u.volume = 1;
u.onend = u.onerror = function () {
if (seq === testSeq) restoreTestBtn();
};
speechSynthesis.speak(u);
}
function fillDeviceVoices() {
var box = document.getElementById('deviceVoices');
if (!box) return;
var current = choice();
var voices = arabicVoices().filter(function (v) { return classify(v).gender === 'male'; }); 
box.innerHTML = '';
if (!voices.length) {
var p = document.createElement('p');
p.className = 'voices-empty';
p.textContent = 'صوت AMXO الرجالي من الخادم، ومفيش صوت رجالي على جهازك دلوقتي.';
box.appendChild(p);
return;
}
var groups = {}, groupNames = [];
voices.forEach(function (v) {
var c = classify(v);
if (!groups[c.dialect]) {
groups[c.dialect] = { order: c.dialectOrder, items: [] };
groupNames.push(c.dialect);
}
groups[c.dialect].items.push({ voice: v, info: c });
});
groupNames.sort(function (a, b) { return groups[a].order - groups[b].order; });
groupNames.forEach(function (dialect) {
var items = groups[dialect].items.slice().sort(function (a, b) {
if (a.info.isNatural !== b.info.isNatural) return a.info.isNatural ? -1 : 1;
return String(a.voice.name).localeCompare(String(b.voice.name), 'ar');
});
var title = document.createElement('div');
title.className = 'voice-group-title';
title.textContent = dialect + ' (' + items.length + ')';
title.style.cssText = 'font-weight:700;margin:12px 0 6px;opacity:.9';
box.appendChild(title);
items.forEach(function (item) {
var v = item.voice, c = item.info;
var value = 'device:' + v.name + '|' + v.lang;
var row = document.createElement('div');
row.className = 'voice-row';
row.style.cssText = 'display:flex;align-items:center;gap:8px;margin:4px 0';
var label = document.createElement('label');
label.style.cssText = 'display:flex;align-items:center;gap:6px;flex:1;cursor:pointer;min-width:0';
var radio = document.createElement('input');
radio.type = 'radio'; radio.name = 'aimioVoice'; radio.value = value;
radio.checked = current === value;
radio.onchange = function () { if (radio.checked) save(value); };
var span = document.createElement('span');
span.textContent = v.name + ' (' + v.lang + ')';
var meta = document.createElement('span');
meta.className = 'voice-meta';
meta.textContent = c.quality + (c.genderLabel ? ' • ' + c.genderLabel : '');
meta.style.cssText = 'opacity:.7;font-size:.85em;white-space:nowrap';
label.appendChild(radio); label.appendChild(span); label.appendChild(meta);
var test = document.createElement('button');
test.type = 'button';
test.className = 'voice-test';
test.textContent = '▶ تجربة';
test.title = 'اسمع الصوت ده من غير ما تغيّر اختيارك';
test.style.cssText = 'flex:none;border:1px solid currentColor;background:transparent;color:inherit;' +
'border-radius:999px;padding:2px 10px;cursor:pointer;font-size:.85em';
test.onclick = function (ev) {
if (ev) { ev.preventDefault(); ev.stopPropagation(); }
testVoice(v, test);
};
row.appendChild(label); row.appendChild(test);
box.appendChild(row);
});
});
}
function buildExtras(panel) {
if (document.getElementById('aimioVoiceExtras')) return;
var wrap = document.createElement('div');
wrap.id = 'aimioVoiceExtras';
wrap.className = 'voices-extras';
var profiles = (window.AimioVoice && window.AimioVoice.VOICE_PROFILES) || {};
var profileIds = Object.keys(profiles);
if (profileIds.length) {
var title = document.createElement('div');
title.className = 'voice-group-title';
title.textContent = 'أسلوب الصوت';
title.style.cssText = 'font-weight:700;margin:12px 0 2px;opacity:.9';
wrap.appendChild(title);
var hint = document.createElement('div');
hint.textContent = 'بيتطبق على أي صوت تختاره.';
hint.style.cssText = 'opacity:.7;font-size:.85em;margin-bottom:6px';
wrap.appendChild(hint);
var currentProfile = savedProfile().id || 'natural';
profileIds.forEach(function (id) {
var profile = profiles[id];
var label = document.createElement('label');
label.className = 'voice-profile-row';
label.style.cssText = 'display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer';
var radio = document.createElement('input');
radio.type = 'radio'; radio.name = 'aimioVoiceProfile'; radio.value = id;
radio.checked = currentProfile === id;
radio.onchange = function () {
if (!radio.checked) return;
if (window.AimioVoice && window.AimioVoice.setVoiceProfile) {
window.AimioVoice.setVoiceProfile(id);
} else {
try { localStorage.setItem('aimio-voice-profile', id); } catch (e) {   }
}
};
var span = document.createElement('span');
span.textContent = profile.label + (profile.description ? ' — ' + profile.description : '');
label.appendChild(radio); label.appendChild(span);
wrap.appendChild(label);
});
}
var contLabel = document.createElement('label');
contLabel.className = 'voice-continuous-row';
contLabel.style.cssText = 'display:flex;align-items:center;gap:6px;margin:12px 0 2px;cursor:pointer;font-weight:700';
var cont = document.createElement('input');
cont.type = 'checkbox';
cont.id = 'aimioVoiceContinuous';
cont.checked = (window.AimioVoice && window.AimioVoice.isContinuous)
? window.AimioVoice.isContinuous()
: (function () {
try { return localStorage.getItem('aimio-voice-continuous') === '1'; } catch (e) { return false; }
})();
cont.onchange = function () {
if (window.AimioVoice && window.AimioVoice.setContinuous) {
window.AimioVoice.setContinuous(cont.checked);
} else {
try { localStorage.setItem('aimio-voice-continuous', cont.checked ? '1' : '0'); } catch (e) {   }
}
};
var contSpan = document.createElement('span');
contSpan.textContent = 'محادثة صوتية مستمرة';
contLabel.appendChild(cont); contLabel.appendChild(contSpan);
wrap.appendChild(contLabel);
var contHint = document.createElement('div');
contHint.textContent = 'ابدأ بالمايك أو الشريط، وبعد رد AMXO هيسمعك تاني لوحده. ' +
'للإيقاف اضغط الشريط الصغير أو إيقاف الصوت أو شيل العلامة.';
contHint.style.cssText = 'opacity:.7;font-size:.85em;margin-bottom:6px';
wrap.appendChild(contHint);
var box = document.getElementById('deviceVoices');
if (box && box.parentNode && panel.contains(box)) box.parentNode.insertBefore(wrap, box);
else panel.appendChild(wrap);
}
function init() {
var btn = document.getElementById('voicesBtn');
var panel = document.getElementById('voicesPanel');
if (!btn || !panel) return;
buildExtras(panel);
btn.onclick = function () {
panel.hidden = !panel.hidden;
btn.setAttribute('aria-expanded', panel.hidden ? 'false' : 'true');
if (!panel.hidden) fillDeviceVoices();
};
fillDeviceVoices();
if (window.speechSynthesis && speechSynthesis.onvoiceschanged !== undefined) {
var prev = speechSynthesis.onvoiceschanged;
speechSynthesis.onvoiceschanged = function () { if (prev) prev(); fillDeviceVoices(); };
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
window.AimioVoices = { choice: choice, classifyVoice: classify, testVoice: testVoice };
})();
}