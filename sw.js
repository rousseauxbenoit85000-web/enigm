importScripts('./precache.js');
const scope = new URL(self.registration.scope);
const prefix = 'enigm:' + scope.pathname + ':';
const cacheName = prefix + RELEASE;
const files = new Set(PRECACHE.map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Bound concurrent downloads and require every resource before activation.
    try {
      for (let i = 0; i < PRECACHE.length; i += 8) {
        await cache.addAll(PRECACHE.slice(i, i + 8).map(path => new Request(new URL(path, scope), {cache: 'reload'})));
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function cachedResponse(key, request) {
  const cached = await (await caches.open(cacheName)).match(key);
  if (!cached) return fetch(request);
  const range = request.headers.get('Range');
  if (!range) return cached;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return cached;
  const blob = await cached.blob();
  const length = blob.size;
  const start = match[1] ? Number(match[1]) : Math.max(0, length - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), length - 1) : length - 1;
  if (start >= length || end < start) {
    return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + length}});
  }
  return new Response(blob.slice(start, end + 1), {status: 206, headers: {
    'Accept-Ranges': 'bytes',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + length,
    'Content-Length': String(end - start + 1),
    'Content-Type': cached.headers.get('Content-Type') || 'application/octet-stream',
  }});
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  url.search = '';
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  if (files.has(url.href)) event.respondWith(cachedResponse(url.href, event.request));
});