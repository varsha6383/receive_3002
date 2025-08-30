"use client";

import { useState, useEffect } from "react";
import { messaging, getFCMToken } from "@/app/lib/firebase";
import { onMessage } from "firebase/messaging";

export default function UserPage() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  // ✅ Foreground listener
  useEffect(() => {
    if (!messaging) return;

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("📩 Foreground message:", payload);
      setStatus(`🔔 Message: ${payload?.notification?.title}`);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Ask permission
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus("❌ Notification permission denied");
        return;
      }

      // ✅ Get token only once
      const token = await getFCMToken();
      if (!token) {
        setStatus("❌ Token not generated (maybe service worker not registered)");
        return;
      }
      const API = process.env.NEXT_PUBLIC_BACKEND_URL;
      // ✅ Send token only once to backend
      const res = await fetch(`${API}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, fcmToken: token }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("✅ User logged in & token saved");
      } else {
        setStatus("❌ " + data.error);
      }
    } catch (err) {
      setStatus("❌ Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🙋 User Login (3002)</h1>
      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 300,
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">Login & Register for Notifications</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
