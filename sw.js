const CACHE = 'touchdrawer-2.0.0-a8744c05b1bc';
const CORE = ['./index.html', './dist/style.min.css', './dist/script.min.js', './manifest.json', './imgs/logo.svg', './imgs/logo-192x192.png', './imgs/logo-512x512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('touchdrawer-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin)
    return; e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { if (res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
} return res; }).catch(err => { if (e.request.mode === 'navigate')
    return caches.match('./index.html'); throw err; }))); });
