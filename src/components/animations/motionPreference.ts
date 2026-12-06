"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

export function motionIsEnabled() {
  return !matchMedia(query).matches;
}

function subscribe(listener: () => void) {
  const preference = matchMedia(query);
  preference.addEventListener("change", listener);
  return () => preference.removeEventListener("change", listener);
}

export function useMotionEnabled() {
  return useSyncExternalStore(subscribe, motionIsEnabled, () => false);
}
