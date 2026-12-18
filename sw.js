// Lexicon home-screen app worker.
// Own files: cache first, refreshed in the background, so the app opens offline and instantly.
// Everything else (Wiktionary, translation lookups): straight to the network, never cached.
const SHELL = 'lexicon-shell-v46';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(['./', './reader.min.js', './lexicon-meles.mjs', './lexicon-translate.mjs', './lexicon-translate-worker.mjs', './lexicon-progress.mjs', './lexicon-overhaul.css', './lexicon-book.css', './lexicon-wayfinder.css', './lexicon-editorial.css', './lexicon-folio.css', './lexicon-material.css', './lexicon-dictionary.js', './dictionary.css', './dictionary/forms.dat', ...'abcdefghijklmnopqrstuvwxyz_'.split('').map(l=>'./dictionary/'+l+'.dict'), './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.svg'].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('lexicon-shell-') && k !== SHELL) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const hit = await cache.match(r, { ignoreSearch: true });
    // cache: 'no-cache' asks the server every time, so a stale browser copy never lands in the shell cache
    const net = fetch(r.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) cache.put(r, res.clone());
      return res;
    }).catch(() => hit || cache.match('./'));
    return hit || net;
  })());
});

/* ───────────── Streak reminders ─────────────
   The page mirrors { lastActiveDate, currentStreak, reminders } into IndexedDB 'lexicon-kv' (store 'kv').
   Checked on periodic sync (installed Chromium apps) and whenever the page asks; tapped reminders
   focus an open Lexicon window or open one. A Web Push payload ({ title, body, tag, url }) shows as is. */
function kv(mode, fn) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('lexicon-kv', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction('kv', mode);
      const out = fn(tx.objectStore('kv'));
      tx.oncomplete = () => { db.close(); resolve(out && out.result); };
      tx.onerror = () => reject(tx.error);
    };
  });
}
const kvGet = (k) => kv('readonly', (s) => s.get(k));
const kvSet = (k, v) => kv('readwrite', (s) => s.put(v, k));
const localISO = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const mins = (hhmm) => { const [h, m] = String(hhmm).split(':').map(Number); return h * 60 + (m || 0); };

async function checkReminders() {
  const st = await kvGet('reminderState');
  if (!st || !st.reminders || !st.reminders.on) return;
  const today = localISO();
  if (st.lastActiveDate === today) return;
  const now = new Date();
  const m = now.getHours() * 60 + now.getMinutes();
  const sent = (await kvGet('reminderSent')) || {};
  const streak = st.currentStreak || 0;
  const slots = [{ tag: 'lexicon-daily-' + st.reminders.time.replace(':', ''), at: st.reminders.time, title: 'Lexicon', body: 'Day ' + (streak + 1) + ' awaits — 2 minutes of French & Spanish to lock in your streak.' }];
  if (st.reminders.risk) slots.push({ tag: 'lexicon-risk-' + st.reminders.riskTime.replace(':', ''), at: st.reminders.riskTime, title: 'Streak at risk', body: 'Complete 1 puzzle or 5 cards before midnight to save your ' + streak + '-day run.' });
  for (const s of slots) {
    const key = today + ':' + s.tag;
    if (m < mins(s.at) || sent[key]) continue;
    await self.registration.showNotification(s.title, { body: s.body, tag: s.tag, icon: './icon-192.png', badge: './icon-192.png', data: { url: './?go=today', target: 'today' } });
    sent[key] = true;
  }
  const keep = {};
  for (const k in sent) if (k.startsWith(today)) keep[k] = true;
  await kvSet('reminderSent', keep);
}

self.addEventListener('periodicsync', (e) => { if (e.tag === 'lexicon-reminders') e.waitUntil(checkReminders()); });

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'SYNC_REMINDER_STATE') e.waitUntil(kvSet('reminderState', d.state).then(checkReminders));
  else if (d.type === 'CHECK_REMINDERS') e.waitUntil(checkReminders());
});

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Lexicon', { body: d.body || '', tag: d.tag || 'lexicon-push', icon: './icon-192.png', badge: './icon-192.png', data: { url: d.url || './?go=today', target: d.target || 'today' } }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const data = e.notification.data || {};
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) {
        await w.focus();
        w.postMessage({ type: 'OPEN', target: data.target || 'today' });
        return;
      }
    }
    await self.clients.openWindow(data.url || './');
  })());
});
