/* INDAR · Ma séance : service worker minimal, pour que l'appli s'installe et reçoive les rappels du bilan.
 * Il ne garde rien en cache : la page et les données viennent toujours du réseau. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.showNotification('Ton bilan de la semaine t\'attend', {
    body: '2 minutes, avant lundi 9 h.', icon: 'icon-192.png', tag: 'bilan', renotify: true, lang: 'fr'
  }));
});

/* Touche la notification : l'appli s'ouvre sur le bilan (ou revient au premier plan si elle est déjà ouverte). */
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    var c = l.filter(function (x) { return x.url.indexOf(self.registration.scope) === 0; })[0];
    if (c) { c.postMessage({ indar: 'bilan' }); return c.focus(); }
    return self.clients.openWindow('./?b=1');
  }));
});
