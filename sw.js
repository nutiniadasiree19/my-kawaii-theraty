
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {
  event.waitUntil(
    self.registration.showNotification(
      "🎀 My Kawaii Therapy",
      {
        body: "🌸 È l'ora del tuo promemoria serale!",
        tag: "therapy-reminder"
      }
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    self.clients.openWindow(self.registration.scope)
  );
});
