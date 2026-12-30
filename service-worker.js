// SEMANGAT PWA
// Intentionally do not cache app pages, Google Apps Script responses,
// authentication redirects, patient data, or financial transactions.
const SW_VERSION = "semangat-shell-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // Remove only caches owned by this PWA, if any exist.
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith("semangat-shell-") && key !== SW_VERSION)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

// No fetch handler: requests go directly to the network.
// This avoids caching authenticated or sensitive application content.
