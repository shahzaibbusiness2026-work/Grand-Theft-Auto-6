import {
  Bike,
  Bomb,
  Car,
  CarFront,
  Crosshair,
  Plane,
  Sailboat,
  Ship,
  Shield,
  Swords,
  Target,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { CatalogKind } from "@/lib/catalog-evidence";

const rules: [RegExp, LucideIcon][] = [
  [/helicopter|plane|aircraft|jet|seaplane/i, Plane],
  [/jet ?ski|seashark|personal watercraft/i, Sailboat],
  [/boat|yacht|ship|watercraft|submarine/i, Ship],
  [/motorcycle|bike|scooter|moped|quad|atv/i, Bike],
  [/truck|van|bus|industrial|utility|commercial|service|emergency|military/i, Truck],
  [/super|sports|muscle|coupe|sedan|compact|suv|off-?road|car/i, CarFront],
  [/sniper|marksman|rifle|carbine/i, Target],
  [/shotgun|pistol|revolver|smg|machine|magnum/i, Crosshair],
  [/launcher|heavy|grenade|explosive|throw/i, Bomb],
  [/melee|knife|bat|blade/i, Swords],
  [/taser|stun/i, Zap],
  [/armor|armour/i, Shield],
];

export function catalogPlaceholderIcon(kind: CatalogKind, category = ""): LucideIcon {
  return rules.find(([pattern]) => pattern.test(category))?.[1] ?? (kind === "vehicles" ? Car : Crosshair);
}

/** Shown where an entry has sourced data but no image matched to that exact item yet. */
export function CatalogPlaceholder({
  kind,
  name,
  category,
  compact = false,
}: {
  kind: CatalogKind;
  name: string;
  category?: string;
  compact?: boolean;
}) {
  const Icon = catalogPlaceholderIcon(kind, category);
  return (
    <div
      role="img"
      aria-label={`${category || (kind === "vehicles" ? "Vehicle" : "Weapon")} icon. No verified GTA VI image of ${name} yet`}
      className="absolute inset-0 grid place-content-center justify-items-center gap-2 bg-[radial-gradient(circle_at_50%_40%,#1d3a4a,#101827_70%)] text-[#8fd3d0]"
    >
      <Icon size={compact ? 44 : 72} strokeWidth={1.4} aria-hidden />
      <span className={`${compact ? "text-[11px]" : "text-sm"} font-semibold   text-white/70`}>
        {category || (kind === "vehicles" ? "Vehicle" : "Weapon")}
      </span>
      {!compact && <span className="text-xs text-white/60">No verified in-game image yet</span>}
    </div>
  );
}
