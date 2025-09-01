// import { initializeApp } from "firebase/app";
// import { getMessaging, getToken } from "firebase/messaging";

// const firebaseConfig = {
//   apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//   authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
// };

// const app = initializeApp(firebaseConfig);

// let messaging = null;
// if (typeof window !== "undefined" && "serviceWorker" in navigator) {
//   messaging = getMessaging(app);
// }

// // ✅ Function to get token only once
// async function getFCMToken() {
//   if (!messaging) return null;

//   try {
//     // Already stored ah nu check pannrom
//     const existingToken = localStorage.getItem("fcm_token");
//     if (existingToken) {
//       return existingToken;
//     }

//     const token = await getToken(messaging, {
//       vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
//     });

//     if (token) {
//       localStorage.setItem("fcm_token", token);
//       return token;
//     } else {
//       return null;
//     }
//   } catch (err) {
//     console.error("❌ Error getting token:", err);
//     return null;
//   }
// }

// export { app, messaging, getFCMToken };


import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

let messaging = null;
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  messaging = getMessaging(app);
}

async function getFCMToken() {
  if (!messaging) return null;

  try {
    const existingToken = localStorage.getItem("fcm_token");
    if (existingToken) return existingToken;

    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
    });

    if (token) {
      localStorage.setItem("fcm_token", token);
      return token;
    } else {
      return null;
    }
  } catch (err) {
    console.error("❌ Error getting token:", err);
    return null;
  }
}

export { app, messaging, getFCMToken };
