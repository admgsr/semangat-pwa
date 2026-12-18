const CACHE_NAME = "semangat-network-v3";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  // SEMANGAT memakai sesi login Google Apps Script.
  // Jangan cache halaman, redirect, cookie, atau data aplikasi.
  // Semua permintaan diteruskan langsung ke jaringan.
});