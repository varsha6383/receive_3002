importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyA-8OC5ywrW6Mo7BR50l6mFPAnRXNTuPoA",
  projectId: "notification-d6d9d",
  messagingSenderId: "244991301375",
  appId: "1:244991301375:web:5a499584a474fff6019eca",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("📩 Received background message:", payload);

  const { title, body, url } = payload.data;

  // const notificationOptions = {
  //   body,
  //   icon,
  //   data: { url: click_action || "/" },
  // };

  self.registration.showNotification(title, {
    body,
    data: { url },
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  if (event.notification.data?.url) {
    event.waitUntil(clients.openWindow(event.notification.data.url));
  }
});
