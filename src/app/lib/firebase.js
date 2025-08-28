import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyA-8OC5ywrW6Mo7BR50l6mFPAnRXNTuPoA",
  authDomain: "notification-d6d9d.firebaseapp.com",
  projectId: "notification-d6d9d",
  storageBucket: "notification-d6d9d.firebasestorage.app",
  messagingSenderId: "244991301375",
  appId: "1:244991301375:web:5a499584a474fff6019eca",
};

const app = initializeApp(firebaseConfig);

let messaging = null;
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  messaging = getMessaging(app);
}

export { app, messaging, getToken };
