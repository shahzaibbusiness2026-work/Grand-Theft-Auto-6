"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  MapPin,
  Car,
  Crosshair,
  Target,
  Building2,
  Coins,
  Layers,
  Sparkles,
  BookOpen,
  Newspaper,
  Users,
  Bookmark,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { dashboardToolPath } from "@/lib/player-navigation";

interface CompanionSidebarProps {
  onItemClick?: () => void;
  className?: string;
  collapsed?: boolean;
}

const NAV_ITEMS = [
  {
    href: "/dashboard/garage",
    label: "My Garage & Wishlist",
    icon: Car,
    color: "text-gold-light bg-gold/10 border-gold/25",
  },
  {
    href: "/dashboard/session",
    label: "Plan My Next Session",
    icon: Target,
    color: "text-gold-light bg-gold/10 border-gold/25",
  },
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutGrid,
    color:
      "text-gold-light group-hover:text-amber-300 light:text-gold-dark bg-gold/10 border-gold/25",
  },
  {
    href: "/dashboard/saved",
    label: "Saved Items",
    icon: Bookmark,
    color: "text-gold-light bg-gold/10 border-gold/25",
  },
  {
    href: "/dashboard/goals",
    label: "Goals & Notes",
    icon: Target,
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    href: "/dashboard/progress",
    label: "My Progress",
    icon: Target,
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    href: "/dashboard/settings",
    label: "Account & Privacy",
    icon: Settings,
    color: "text-sky-400 bg-sky-500/10 border-sky-500/25",
  },
  {
    href: "/dashboard/collections",
    label: "Collections & Comparisons",
    icon: Layers,
    color: "text-sky-400 bg-sky-500/10 border-sky-500/25",
  },
  {
    href: "/map",
    label: "Interactive Map",
    icon: MapPin,
    color:
      "text-cyan-400 group-hover:text-cyan-300 light:text-cyan-600 bg-cyan-500/10 border-cyan-500/25",
  },
  {
    href: "/vehicles",
    label: "Vehicles",
    icon: Car,
    color:
      "text-gold-light group-hover:text-amber-300 light:text-gold-dark bg-gold/10 border-gold/25",
  },
  {
    href: "/dashboard/locations",
    label: "Locations",
    icon: MapPin,
    color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
  },
  {
    href: "/weapons",
    label: "Weapons",
    icon: Crosshair,
    color:
      "text-rose-400 group-hover:text-rose-300 light:text-rose-600 bg-rose-500/10 border-rose-500/25",
  },
  {
    href: "/missions",
    label: "Missions",
    icon: Target,
    color:
      "text-emerald-400 group-hover:text-emerald-300 light:text-emerald-600 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    href: "/properties",
    label: "Properties",
    icon: Building2,
    color:
      "text-purple-400 group-hover:text-purple-300 light:text-purple-600 bg-purple-500/10 border-purple-500/25",
  },
  {
    href: "/tools",
    label: "My Tools",
    icon: Coins,
    color:
      "text-yellow-400 group-hover:text-yellow-300 light:text-yellow-600 bg-yellow-500/10 border-yellow-500/25",
  },
  {
    href: "/tools/loadout-builder",
    label: "Loadout Builder",
    icon: Layers,
    color:
      "text-sky-400 group-hover:text-sky-300 light:text-sky-600 bg-sky-500/10 border-sky-500/25",
  },
  {
    href: "/collectibles",
    label: "Collectibles",
    icon: Sparkles,
    color:
      "text-fuchsia-400 group-hover:text-fuchsia-300 light:text-fuchsia-600 bg-fuchsia-500/10 border-fuchsia-500/25",
  },
  {
    href: "/guides",
    label: "Guides",
    icon: BookOpen,
    color:
      "text-orange-400 group-hover:text-orange-300 light:text-orange-600 bg-orange-500/10 border-orange-500/25",
  },
  {
    href: "/news",
    label: "News",
    icon: Newspaper,
    color:
      "text-indigo-400 group-hover:text-indigo-300 light:text-indigo-600 bg-indigo-500/10 border-indigo-500/25",
  },
];

export function CompanionSidebar({
  onItemClick,
  className,
  collapsed = false,
}: CompanionSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "player-sidebar flex h-full flex-col justify-between border-r border-white/[0.08] dark:border-white/[0.08] border-slate-200 bg-[#04060d] dark:bg-[#04060d] text-slate-200 dark:text-slate-200 select-none overflow-y-auto no-scrollbar transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64",
        className,
      )}
    >
      {/* Top Branding */}
      <div className={cn("p-5 pb-3", collapsed && "flex justify-center px-0")}>
        <Link
          href="/"
          onClick={onItemClick}
          className="group inline-flex flex-col leading-none focus:outline-none"
          title={collapsed ? "Taish Gaming — home" : undefined}
        >
          {collapsed ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 via-pink-600 to-violet-500 font-display text-sm font-black text-white shadow-md shadow-pink-500/20">
              TG
            </span>
          ) : (
            <>
              <span className="bg-gradient-to-r from-white via-white to-gold-light bg-clip-text text-transparent font-display text-[22px] font-black tracking-tight drop-shadow-[0_0_16px_rgba(201,168,106,0.35)]">
                TAISH GAMING
              </span>
              <span className="mt-0.5 font-mono text-xs font-black uppercase tracking-[0.14em] text-[#00F0FF] opacity-90 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]">
                PLAYER WORKSPACE
              </span>
            </>
          )}
        </Link>
      </div>

      {!collapsed && (
        <>
          <div className="mx-5 mt-4 h-px bg-gradient-to-r from-pink-500/40 via-white/10 to-transparent" />
          {/* Navigation list */}
          <p className="px-5 pt-4 pb-1 font-mono text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
            Navigate
          </p>
        </>
      )}
      <nav className={cn("flex-1 space-y-1 px-3 py-2", collapsed && "pt-4")}>
        {NAV_ITEMS.map((original) => {
          const item = { ...original, href: dashboardToolPath(original.href) };
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              aria-current={isActive ? "page" : undefined}
              href={item.href}
              onClick={onItemClick}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200",
                collapsed && "justify-center px-0",
                isActive
                  ? "bg-gradient-to-r from-pink-500/20 via-pink-500/10 to-transparent text-white font-bold shadow-sm border border-pink-500/30"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100",
              )}
            >
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg border transition-all duration-200 shrink-0",
                  isActive
                    ? "bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-500/40 shadow-sm scale-105"
                    : cn(
                        "group-hover:scale-110 group-hover:shadow-[0_0_8px_rgba(255,255,255,0.15)]",
                        item.color,
                      ),
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section: Neon Art (the GO PRO upsell card was removed — everything on the site is free) */}
      {!collapsed && (
      <div className="p-3.5 space-y-4">
        {/* Neon script & palm decoration */}
        <div className="relative flex flex-col items-center justify-center py-2 select-none pointer-events-none opacity-90 overflow-hidden">
          <svg
            className="absolute -bottom-4 right-1 h-20 w-20 text-gold/[0.08]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C12 2 10.5 5.5 8 8C5.5 10.5 2 12 2 12C2 12 5.5 13.5 8 16C10.5 18.5 12 22 12 22C12 22 13.5 18.5 16 16C18.5 13.5 22 12 22 12C22 12 18.5 10.5 16 8C13.5 5.5 12 2 12 2Z" />
          </svg>
          <span
            className="font-serif italic text-base tracking-wide text-gold-light drop-shadow-[0_0_10px_rgba(201,168,106,0.7)]"
            style={{
              fontFamily: "'Brush Script MT', 'Pacifico', cursive, sans-serif",
            }}
          >
            Vice City
          </span>
          <span
            className="font-serif italic text-lg tracking-wider text-gold-light -mt-1 drop-shadow-[0_0_12px_rgba(201,168,106,0.8)]"
            style={{
              fontFamily: "'Brush Script MT', 'Pacifico', cursive, sans-serif",
            }}
          >
            Lives Again
          </span>
          <span className="mt-2 font-mono text-[10px] font-black uppercase tracking-[0.35em] text-slate-500">
            Taish Gaming
          </span>
        </div>
      </div>
      )}
    </aside>
  );
}
