importScripts('./js/version.js');

// Il nome della cache include la versione dell'app: cambiando APP_VERSION
// in js/version.js ad ogni push, il blocco "activate" qui sotto elimina
// automaticamente la cache della versione precedente.
const PREFISSO_CACHE = 'frigo-tracker-v';
const CACHE_NAME = PREFISSO_CACHE + APP_VERSION;
const FILE_DA_CACHARE = [
  './',
  './index.html',
  './css/style.css',
  './js/version.js',
  './js/firebase-config.js',
  './js/auth.js',
  './js/app.js',
  './js/speech.js',
  './js/suggerimenti.js',
  './js/storage.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './fonts/Baloo2.woff2',
  './fonts/Nunito.woff2'
];
const SDK_FIREBASE = 'https://www.gstatic.com/firebasejs/';
const FILE_FIREBASE = ['app', 'auth', 'firestore']
  .map(n => SDK_FIREBASE + '10.13.2/firebase-' + n + '-compat.js');   // stessa versione di index.html

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Se l'SDK non si scarica l'app si installa lo stesso: funziona in locale.
      cache.addAll(FILE_FIREBASE).catch(() => {});
      return cache.addAll(FILE_DA_CACHARE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nomi) =>
      // Solo le nostre: le altre app su dedavi97.github.io condividono lo
      // stesso spazio e le loro copie offline non vanno toccate.
      Promise.all(nomi.filter(n => n.startsWith(PREFISSO_CACHE) && n !== CACHE_NAME).map(n => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// "Rete prima": quando c'è connessione, l'utente vede sempre l'ultima
// versione pubblicata. La cache viene aggiornata di riflesso e usata
// solo come ripiego quando manca la connessione (uso offline).
// Riguarda solo i file dell'app e l'SDK: login, Firestore e foto passano oltre.
self.addEventListener('fetch', (event) => {
  const { url, method } = event.request;
  if (method !== 'GET') return;
  if (!url.startsWith(self.registration.scope) && !url.startsWith(SDK_FIREBASE)) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok || response.type === 'opaque') {
          const copia = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copia)));
        }
        return response;
      })
      .catch(() => caches.open(CACHE_NAME).then((cache) => cache.match(event.request)))
  );
});
