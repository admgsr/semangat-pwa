const CACHE_NAME = "semangat-shell-v1";

self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    (async function () {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter(function (name) {
            return name !== CACHE_NAME;
          })
          .map(function (name) {
            return caches.delete(name);
          })
      );
      await self.clients.claim();
    })()
  );
});

// SEMANGAT memuat login, token, pasien, dan transaksi dari Apps Script.
// Tidak ada request aplikasi atau data pengguna yang disimpan ke cache.
// Request diteruskan langsung melalui jaringan.