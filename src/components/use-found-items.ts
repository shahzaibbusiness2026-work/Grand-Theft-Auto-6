"use client";

import { useEffect, useState } from "react";

const KEY = "taish-map-found";

/** The vehicles, weapons and collectibles the player has ticked off, kept on this device. */
export function useFoundItems() {
  const [found, setFound] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setFound(new Set(saved.filter((id): id is string => typeof id === "string")));
    } catch {
      // Nothing readable is saved: start with an empty list.
    }
  }, []);
  const toggleFound = (id: string) => {
    const next = new Set(found);
    if (!next.delete(id)) next.add(id);
    setFound(next);
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
    } catch {
      // Storage is off: the ticks last until the page closes.
    }
  };
  return [found, toggleFound] as const;
}
