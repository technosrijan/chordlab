/* ChordLab service worker — caches the app and the piano/guitar recordings so everything runs offline. */
const CACHE = 'chordlab-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './samples/piano/45.mp3',
  './samples/piano/48.mp3',
  './samples/piano/51.mp3',
  './samples/piano/54.mp3',
  './samples/piano/57.mp3',
  './samples/piano/60.mp3',
  './samples/piano/63.mp3',
  './samples/piano/66.mp3',
  './samples/piano/69.mp3',
  './samples/piano/72.mp3',
  './samples/piano/75.mp3',
  './samples/piano/78.mp3',
  './samples/piano/81.mp3',
  './samples/piano/84.mp3',
  './samples/piano/87.mp3',
  './samples/guitar/45.mp3',
  './samples/guitar/48.mp3',
  './samples/guitar/51.mp3',
  './samples/guitar/54.mp3',
  './samples/guitar/57.mp3',
  './samples/guitar/60.mp3',
  './samples/guitar/63.mp3',
  './samples/guitar/66.mp3',
  './samples/guitar/69.mp3',
  './samples/guitar/72.mp3',
  './samples/guitar/75.mp3',
  './samples/guitar/78.mp3',
  './samples/guitar/81.mp3',
  './samples/guitar/84.mp3',
  './samples/guitar/87.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache first (instant + offline), refresh the cache in the background when online.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(key, {ignoreSearch: true});
    const net = fetch(req).then(res => { if (res && res.ok) cache.put(key, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || new Response('Offline', {status: 503});
  }));
});
