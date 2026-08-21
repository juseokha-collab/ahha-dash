// AHHA 대시보드 PWA 래퍼 — 셸(껍데기)만 캐시. 실제 앱 데이터(script.google.com)는 항상 네트워크.
const CACHE = 'ahha-shell-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // 같은 출처(래퍼 셸)만 캐시 우선 → 오프라인에서도 껍데기는 열림
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  }
  // 그 외(google.com 앱/시세 등)는 가로채지 않고 그대로 네트워크
});
