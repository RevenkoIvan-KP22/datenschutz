"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getStatsId, hasStatisticsConsent, subscribe } from "./consent";

const ENDPOINT = "/api/statistik";

let visitCountedFor: string | undefined;

function send(payload: { type: "visit" } | { type: "duration"; seconds: number }) {
  navigator.sendBeacon(ENDPOINT, JSON.stringify(payload));
}

export default function VisitStatistics() {
  const enabled = useSyncExternalStore(subscribe, hasStatisticsConsent, () => false);

  useEffect(() => {
    if (!enabled) return;

    const statsId = getStatsId();
    if (statsId !== visitCountedFor) {
      visitCountedFor = statsId;
      send({ type: "visit" });
    }

    let visibleSince = document.visibilityState === "visible" ? Date.now() : null;

    function sendDuration() {
      if (visibleSince === null) return;
      send({ type: "duration", seconds: (Date.now() - visibleSince) / 1000 });
      visibleSince = null;
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        sendDuration();
      } else {
        visibleSince = Date.now();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", sendDuration);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", sendDuration);
    };
  }, [enabled]);

  return null;
}
