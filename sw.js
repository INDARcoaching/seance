/* INDAR · Ma séance : service worker minimal, pour que l'appli s'installe sur l'écran d'accueil.
 * Il ne garde rien en cache : la page et les données viennent toujours du réseau. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
