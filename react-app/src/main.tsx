import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";
import { registerSW } from "virtual:pwa-register";

// Show a new version as soon as it is downloaded (fleet standard pwa-update).
// With registerType 'autoUpdate' this reloads the page once the new copy has
// taken over, so a deploy is visible on the first open instead of the second.
// It also asks for a newer version whenever the app comes back to the front,
// and every 10 minutes while it stays open.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    const check = () => {
      if (navigator.onLine) registration.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    window.setInterval(check, 10 * 60 * 1000);
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
