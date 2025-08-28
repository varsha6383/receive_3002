"use client";

import { useState } from "react";
import { messaging, getToken } from "@/app/lib/firebase";
import { onMessage } from "firebase/messaging";

export default function UserPage() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Ask permission
      const permission = await data.requestPermission();
      if (permission !== "granted") {
        setStatus("❌ Notification permission denied");
        return;
      }

      // Get FCM Token
      const token = await getToken(messaging, {
        vapidKey:
          "BMcKq-HPjoQ7gqUYtc_z3zvbnd4Kavm-qSkfUPveL0VwqKvEmaXdD4SWvg0DpM0HMNznlbswUW5YHaX2Nw6cx-M",
      });

      if (!token) {
        setStatus("❌ Failed to get token");
        return;
      }

      // Save token to backend
      const res = await fetch("http://localhost:3000/api/subscribe", {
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

      // Foreground messages (log only, no popup!)
      onMessage(messaging, (payload) => {
        console.log("📩 Foreground message:", payload);
        setStatus(`🔔 Message received: ${payload?.notification?.title}`);
      });
    } catch (err) {
      setStatus("❌ Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🙋 User Login (3002)</h1>
      <form
        onSubmit={handleLogin}
        style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 300 }}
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
