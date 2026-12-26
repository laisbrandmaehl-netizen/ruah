/* Zeigt Elihu, wenn eine Seite ohne Internet geöffnet wird. Es wird nur die Offline-Seite gespeichert. */
const CACHE = 'ruah-offline-v4'
const FILES = ['/404.html', '/404.js', '/404.css', '/404-elihu.js', '/fonts.css', '/favicon.png']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => fetch(f, { cache: 'reload' }).then(async (r) =>
    // auch bei Status 404 speichern, als normale Antwort
    c.put(f, new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })))))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(async () => {
      const page = await caches.match('/404.html', { ignoreSearch: true })
      const html = (await page.text()).replace('<body>', '<body data-offline>')
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    }))
  } else if (FILES.includes(new URL(req.url).pathname)) {
    e.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })))
  }
})
