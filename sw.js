/* Service worker: deja la app disponible sin internet.
   Sube el número de VERSION cada vez que cambies archivos, para que los móviles se actualicen. */
const VERSION = "v13";
const CACHE = "tarjetas-" + VERSION;
const ARCHIVOS = ["./", "./index.html", "./tarjetas.js", "./examen.js", "./casos_extra.js", "./manifest.webmanifest",
  "./icono-192.png", "./icono-512.png", "./icono-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Archivos propios: primero la red (para recibir cambios) y, si no hay internet, la copia guardada.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;   // imágenes de Wikipedia: sin tocar
  e.respondWith(
    fetch(req).then(res => {
      const copia = res.clone();
      caches.open(CACHE).then(c => c.put(req, copia));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
  );
});
