// Luvina Inbox service worker: app shell cache + WhatsApp-style notifications.
const C = "luvina-inbox-v13";
const CORE = ["./", "index.html", "manifest.json", "icon-192.png", "/logo/luvina-wordmark-black.svg", "/logo/luvina-couture-black-champagne.svg", "vendor/recorder.min.js", "vendor/encoderWorker.min.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())) });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C && x.startsWith("luvina-inbox")).map((x) => caches.delete(x)))).then(() => self.clients.claim())) });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  // the voice recorder is a big fixed file: from the phone itself, so the mic opens at once on a slow line
  if (u.pathname.includes("/vendor/")) { e.respondWith(caches.match(r, { ignoreSearch: true }).then((c) => c || fetch(r).then((res) => { if (res && res.ok) { const cp = res.clone(); caches.open(C).then((x) => x.put(r, cp)) } return res }))); return }
  // network first, cache when offline
  // always ask the server for the newest copy (no stale browser cache), fall back to cache offline
  const fresh = r.mode === "navigate" ? new Request(r.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(r, { cache: "no-cache" });
  e.respondWith(fetch(fresh).then((res) => { if (res && res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)) } return res }).catch(() => caches.match(r, { ignoreSearch: true })));
});
self.addEventListener("push", (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {} } catch (x) { d = { title: "Luvina", body: e.data ? e.data.text() : "" } }
  e.waitUntil(self.registration.showNotification(d.title || "Luvina", {
    body: d.body || "", tag: d.tag || "inbox", renotify: true, dir: "auto", lang: "en",
    icon: "icon-192.png", badge: "icon-192.png", data: { k: d.k || null },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const k = e.notification.data && e.notification.data.k;
  const url = new URL(k ? "./#k=" + k : "./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
    for (const w of ws) { if (w.url.startsWith(self.registration.scope)) { w.focus(); if (k) w.postMessage({ k }); return } }
    return clients.openWindow(url);
  }));
});
