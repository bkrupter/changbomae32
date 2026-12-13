self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });

// Never store authentication or applicant responses on the device.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || !['/admin', '/admin.html'].includes(new URL(event.request.url).pathname)) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>연결 확인</title><body style="font-family:system-ui,sans-serif;padding:2rem;color:#172740"><h1>인터넷 연결이 필요합니다</h1><p>연결을 확인한 후 다시 열어 주세요.</p></body></html>',
    {status: 503, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}}
  )));
});
