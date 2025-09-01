
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyA-8OC5ywrW6Mo7BR50l6mFPAnRXNTuPoA",
  projectId: "notification-d6d9d",
  messagingSenderId: "244991301375",
  appId: "1:244991301375:web:5a499584a474fff6019eca",
});

const messaging = firebase.messaging();

// ✅ Background messages (only from `data`)
messaging.onBackgroundMessage((payload) => {
  console.log("📩 Background message:", payload);

  const { title, body, url } = payload.data || {};

  if (title && body) {
    self.registration.showNotification(title, {
      body,
      data: { url: url || "/" },
    });
  }
});

// ✅ Notification click
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || "/";
  event.waitUntil(clients.openWindow(targetUrl));
});
