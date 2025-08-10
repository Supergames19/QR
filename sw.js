// Nama cache unik. Ubah nama ini jika Anda memperbarui file di dalam cache.
const CACHE_NAME = 'qr-generator-pro-v1';

// Daftar file yang akan di-cache saat instalasi.
const urlsToCache = [
  '/', // Ini merujuk ke index.html di root
  'index.html',
  'manifest.json',
  'https://cdn.jsdelivr.net/npm/qrcode/build/qrcode.min.js',
  'icons/icon-192.png',
  'icons/icon-512.png'
];

// Event 'install': dijalankan saat service worker pertama kali di-install.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Event 'fetch': dijalankan setiap kali browser meminta file (misalnya gambar, skrip, html).
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Jika file ditemukan di cache, kembalikan dari cache.
        if (response) {
          return response;
        }
        // Jika tidak, ambil dari jaringan (internet).
        return fetch(event.request);
      }
    )
  );
});