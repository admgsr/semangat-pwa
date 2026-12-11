self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

// SEMANGAT memuat login, token, pasien, dan transaksi dari Apps Script.
// Service worker ini tidak menyimpan halaman atau data pengguna ke cache.
// Semua request diteruskan langsung melalui jaringan.