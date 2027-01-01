"use client";

import type { MapBaseStyle } from "./leonida-vector-map";

const STYLES = [
  { id: "satellite", label: "Satellite" },
  { id: "neon", label: "Neon night" },
  { id: "community", label: "Simple" },
] as const;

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
