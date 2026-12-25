"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => undefined;
}

function getYear() {
  return String(new Date().getFullYear());
}

function getServerYear() {
  return "2026";
}

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return <>{year}</>;
}
