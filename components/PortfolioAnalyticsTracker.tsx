"use client";

import { useEffect } from "react";

const SESSION_ID_KEY = "jere-portfolio-visit-session-id";
const VIEW_RECORDED_KEY = "jere-portfolio-view-recorded";

function getOrCreateSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_ID_KEY);
    if (existing) return existing;

    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    sessionStorage.setItem(SESSION_ID_KEY, generated);
    return generated;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }
}

export default function PortfolioAnalyticsTracker() {
  useEffect(() => {
    const sessionId = getOrCreateSessionId();

    // 1. Record 1 monthly view per browser session
    let alreadyCountedView = false;
    try {
      alreadyCountedView = sessionStorage.getItem(VIEW_RECORDED_KEY) === "1";
    } catch {
      // ignore
    }

    if (!alreadyCountedView) {
      try {
        sessionStorage.setItem(VIEW_RECORDED_KEY, "1");
      } catch {
        // ignore
      }
      void fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "view" }),
        keepalive: true,
      }).catch(() => undefined);
    }

    // 2. Track active visible time on site and flush into this visit's single row
    let activeStartMs: number | null =
      document.visibilityState === "visible" ? performance.now() : null;

    const flushElapsedDuration = () => {
      if (activeStartMs === null) return;
      const elapsedSeconds = Math.round((performance.now() - activeStartMs) / 1000);
      activeStartMs = null;

      if (elapsedSeconds < 1) return;

      const payload = JSON.stringify({
        type: "duration",
        sessionId,
        seconds: elapsedSeconds,
      });

      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/stats", blob);
      } else {
        void fetch("/api/stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => undefined);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushElapsedDuration();
      } else if (document.visibilityState === "visible") {
        activeStartMs = performance.now();
      }
    };

    const handlePageHide = () => {
      flushElapsedDuration();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      flushElapsedDuration();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, []);

  return null;
}
