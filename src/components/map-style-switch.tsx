"use client";

import { useEffect, useState } from "react";
import type { MapBaseStyle } from "./leonida-vector-map";

const KEY = "taish-map-style";
const STYLES = [
  { id: "satellite", label: "Day" },
  { id: "neon", label: "Neon night" },
  { id: "community", label: "Simple" },
] as const;

/** The chosen look, remembered on this device. */
export function useMapStyle() {
  const [style, setStyle] = useState<MapBaseStyle>("satellite");
  useEffect(() => {
    try {
      const saved = STYLES.find(({ id }) => id === localStorage.getItem(KEY));
      if (saved) setStyle(saved.id);
    } catch {
      // Storage is off: the map opens in its normal look.
    }
  }, []);
  const choose = (next: MapBaseStyle) => {
    setStyle(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // The choice still applies until the page closes.
    }
  };
  return [style, choose] as const;
}

export function MapStyleSwitch({ value, onChange, className = "" }: { value: MapBaseStyle; onChange: (next: MapBaseStyle) => void; className?: string }) {
  return (
    <div role="group" aria-label="Map style" className={`flex rounded-xl border border-white/15 bg-[#0b1620]/90 p-1 ${className}`}>
      {STYLES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => onChange(id)}
          className={`min-h-10 rounded-lg px-3 text-[13px] font-semibold ${value === id ? "bg-white text-slate-900" : "text-white hover:bg-white/15"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
