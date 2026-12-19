"use client";

import { useSyncExternalStore } from "react";
import { getLocalDateKey } from "@/lib/medication";

function subscribe(onStoreChange) {
  const interval = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(interval);
}

function getSnapshot() {
  const now = new Date();
  const label = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(now);
  return `${getLocalDateKey(now)}|${label}`;
}

function getServerSnapshot() {
  return "|";
}

export default function useToday() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [today = "", dateLabel = ""] = snapshot.split("|");
  return { today, dateLabel };
}
