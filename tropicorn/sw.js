// Keeps a copy of the game so it opens without a connection. A new build gets a new cache name.
const CACHE = 'tropicorn-fe5f4c91b4', FILES = ["./", "index.html", "game.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "models/frog.js", "models/trop.js", "models/frogpeep.js", "models/troppeep.js", "models/marv.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))); });
