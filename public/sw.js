"use strict";
/* AIMIO PWA: هيكل التطبيق على الجهاز لفتح سريع، والنت دائمًا للمعلومات الحالية.
   الصفحة: شبكة أولًا (تحديث فوري) ثم نسخة الجهاز عند انقطاع النت.
   الأيقونات والمانيفست: نسخة الجهاز أولًا. بحث النت والـAPI: شبكة فقط بلا تخزين. */
const CACHE = "aimio-pwa-v1";
const SHELL = ["./", "index.html", "core.html", "manifest.webmanifest", "icon.png", "icon-192.png", "apple-touch-icon.png", "voice/ahmed-voice.mp3", "voice/welcome.mp3"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  const isPage = e.request.mode === "navigate" || /\.(html)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (isPage) {
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put("index.html", copy));
      return res;
    }).catch(() => caches.match("index.html", { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return res;
  })));
});
