// Service Worker: Seite auch bei schlechtem Netz öffnen (Netz zuerst, sonst Zwischenspeicher) und Push-Benachrichtigungen anzeigen
const VERSION = '1.42.0';
const CACHE = 'wexchat-v' + VERSION;
const CORE = ['./', './index.html', './manifest.webmanifest?v=1', './icon-192.png?v=1', './qr.js', './gifenc.js'];
const WEXCORE = ['wex-core.css', 'wex-base.js', 'wex-core.js'].map(f => '/wexhainis-stundentracker/core/' + f);   // gemeinsame Bausteine, schon beim ersten Öffnen sichern
// Firebase (versionierte Adresse, ändert sich nie) und Schriften: eigener Speicher, von WexUmzug, Chat und WexApps gemeinsam genutzt, übersteht Updates
const FBC = 'wex-fb', LIBS = ['app', 'auth', 'firestore'].map(x => 'https://www.gstatic.com/firebasejs/13.4.0/firebase-' + x + '.js');
const keep = (name, list, opt) => caches.open(name).then(c => Promise.all(list.map(u => (opt ? Promise.resolve() : c.match(u)).then(h => h || c.add(new Request(u, opt))).catch(() => {}))));
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(CORE)), keep(CACHE, WEXCORE, { cache: 'reload' }), keep(FBC, LIBS)]).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('wexchat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'GET' && ((u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) || u.hostname === 'fonts.gstatic.com')) {
    e.respondWith(caches.open(FBC).then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; })))); return;
  }
  if (e.request.method === 'GET' && u.hostname === 'fonts.googleapis.com') {
    e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(FBC).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request).then(r => r || Response.error()))); return;
  }
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Gesichtsfilter (./face/, etwa 7 MB): einmal laden, übersteht Updates. Neue Fassung der Dateien = neuer Name
  if (u.pathname.includes('/wexhainis-chat/face/')) { e.respondWith(caches.open('wex-face-1').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })))); return; }
  // Bewegte Emojis (./ae/): ändern sich nicht, einmal laden reicht
  if (u.pathname.includes('/wexhainis-chat/ae/wa/')) return;   // große Fassung fürs Speichern: nicht auf dem Handy behalten
  if (u.pathname.includes('/wexhainis-chat/ae/')) { e.respondWith(caches.open('wex-ae-1').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })))); return; }
  // Sprachnachricht als Text (./stt/, etwa 45 MB): genauso
  if (u.pathname.includes('/wexhainis-chat/stt/')) { e.respondWith(caches.open('wex-stt-1').then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()).catch(() => {}); return r; })))); return; }
  const core = u.pathname.startsWith('/wexhainis-stundentracker/core/');   // gemeinsame Bausteine immer frisch
  e.respondWith(fetch(e.request, core ? { cache: 'no-cache' } : undefined).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); } return r; })
    .catch(() => caches.open(CACHE).then(c => c.match(e.request)).then(r => r || caches.match(e.request)).then(r => r || (e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : null)).then(r => r || Response.error())));   // zuerst die eigene Kopie: andere Apps können ältere Bausteine haben
});
// Push (Server-Teil: functions/chat.js im Strichliste-Repo) – immer als Benachrichtigung zeigen (iOS verlangt das); gleiche Chats fassen sich zusammen (tag)
self.addEventListener('push', event => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; } catch (e) { try { p = { body: event.data.text() }; } catch (e2) {} }
  const n = p.data || p.notification || p;
  // Zugestellt-Haken: Empfang an den Server melden (functions/chat.js → chatDlv)
  const dlv = n.dlv ? fetch('https://europe-west3-wexhainis-getraenkestrichliste.cloudfunctions.net/chatDlv', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ d: n.dlv, c: n.go || '' }) }).catch(() => {}) : null;
  if (dlv) event.waitUntil(dlv);
  event.waitUntil(wexRcpt(n, 'r').then(() => self.registration.showNotification(n.title || 'We(x) Chat', { body: n.body || '', tag: n.tag || 'chat', renotify: n.silent !== '1', silent: n.silent === '1', data: { go: n.go || '' },
    icon: new URL('icon-192.png?v=1', self.registration.scope).href, badge: new URL('badge-96.png?v=1', self.registration.scope).href })).then(() => wexRcpt(n)).then(wexRcptFlush));
});
// Empfangsquittungen für Test-Pushes (Push mit rid) wie in den anderen Apps; Zugangsdaten legt die App beim Anmelden in den Cache 'wex-diag'
async function wexRcptFlush() {
  try {
    const c = await caches.open('wex-diag'), pre = self.registration.scope + '__rq/', ks = (await c.keys()).filter(k => k.url.startsWith(pre));
    for (const k of ks) {
      let x; try { x = await (await c.match(k)).json(); } catch (e) { await c.delete(k); continue; }
      try {
        const r = await fetch('https://europe-west3-' + x.p + '.cloudfunctions.net/pushReceipt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(x) });
        if (!((r.status >= 500 || r.status === 403) && Date.now() - x.g < 2 * 864e5)) await c.delete(k);
      } catch (e) { if (Date.now() - x.g > 2 * 864e5) await c.delete(k); }
    }
  } catch (e) {}
}
async function wexRcpt(n, st) {
  try {
    if (!n || !n.rid) return;
    const c = await caches.open('wex-diag'), sc = self.registration.scope, rr = await c.match(sc + '__renew'); if (!rr) return;
    const g = await rr.json(); if (!g || !g.u || !g.d || !g.s || !g.p) return;
    await c.put(sc + '__rq/' + String(n.rid) + (st ? '.r' : ''), new Response(JSON.stringify({ st: st || '', app: 'ch', u: g.u, d: g.d, s: g.s, p: g.p, rid: String(n.rid), ts: +n.ts || 0, g: Date.now() })));
  } catch (e) {}
}
// Benachrichtigung antippen: App nach vorne holen und den Chat öffnen
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const go = (event.notification.data && event.notification.data.go) || '';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(x => x.url.startsWith(self.registration.scope));
    if (c) { if (go) c.postMessage({ go }); return c.focus(); }
    return self.clients.openWindow('./' + (go ? '?go=' + encodeURIComponent(go) : ''));
  }));
});
