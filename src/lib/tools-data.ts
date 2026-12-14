import { PUBLIC_TOOL_COPY } from "./public-tool-copy";
import {
  Map,
  Car,
  Crosshair,
  Trophy,
  DollarSign,
  Building2,
  Compass,
  MapPin,
  Sliders,
  ArrowRight,
  Wrench,
  Sparkles,
  Flag,
  Route,
  SunMoon,
  Split,
  HelpCircle,
  Timer,
  Zap,
  Warehouse,
  Egg,
  Gamepad2,
  Download,
} from "lucide-react";

export interface ToolItem {
  id: string;
  name: string;
  category:
    | "Maps & Exploration"
    | "Databases & Compare"
    | "Financial & Business"
    | "Combat & Loadouts"
    | "AI & Assistance"
    | "Guides & Reference";
  desc: string;
  href: string;
  badge: string;
  status: "verified" | "simulator" | "postlaunch" | "reference";
  icon: any;
  highlight?: boolean;
}

export const TOOL_STATUS_META: Record<
  ToolItem["status"],
  { label: string; note: string; badgeClass: string }
> = {
  reference: {
    label: "Evidence reference",
    note: "Editorial identifications with source-reviewed fields and explicit unknowns; no guarantee of complete game data.",
    badgeClass:
      "border-cyan-600/40 bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
  },
  verified: {
    label: "Ready",
    note: "A working reference utility; inspect the individual page for evidence limits.",
    badgeClass:
      "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",

  },
  simulator: {
    label: "Simulator",
    note: "Uses hypothetical example assumptions; values are not verified GTA VI data.",
    badgeClass:
      "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },
  postlaunch: {
    label: "Awaiting verified data",
    note: "Verified game data has not been published for this tool. Future publication requires source review.",
    badgeClass:
      "border-slate-500/40 bg-slate-500/10 text-slate-600 dark:text-slate-400",
  },
};

export const ALL_TOOLS: ToolItem[] = (
  [
    // Maps & Exploration
    {
      id: "tool-map",
      status: "simulator",
      name: "Interactive Satellite Map",
      category: "Maps & Exploration",
      desc: "Explore full Leonida satellite topography with 18 POIs, live filter markers, custom field notes, and completed location checkboxes.",
      href: "/map",
      badge: "Tool 01",
      icon: Map,
      highlight: true,
    },
    {
      id: "tool-tracker",
      status: "postlaunch",
      name: "100% Completion Guide",
      category: "Maps & Exploration",
      desc: "Browse the GTA 6 completion checklist and see which requirements belong to the main story, exploration and discovery.",
      href: "/guides/100-percent-completion-guide",
      badge: "Tool 09",
      icon: Trophy,
      highlight: true,
    },
    {
      id: "tool-collectibles",
      status: "postlaunch",
      name: "Collectibles Finder",
      category: "Maps & Exploration",
      desc: "Pinpoint hidden packages, stunt ramps, rebel radio towers, and wildlife photo locations with coordinate step-by-step guides.",
      href: "/collectibles",
      badge: "Tool 10",
      icon: Compass,
    },
    {
      id: "tool-locations",
      status: "postlaunch",
      name: "Location Finder & POIs",
      category: "Maps & Exploration",
      desc: "Directory of landmarks, gun shops, luxury estates, and underground facilities across Vice City, Port Gellhorn, and Keys.",
      href: "/locations",
      badge: "Tool 11",
      icon: MapPin,
    },
    {
      id: "tool-map-distance",
      status: "simulator",
      name: "Map Distance Calculator",
      category: "Maps & Exploration",
      desc: "Estimate travel distance, drive time, and boat time between any two Leonida locations with fastest-vehicle recommendations.",
      href: "/tools/map-distance-calculator",
      badge: "Tool 18",
      icon: Route,
      highlight: true,
    },
    {
      id: "tool-day-night",
      status: "simulator",
      name: "Day/Night Time Converter",
      category: "Maps & Exploration",
      desc: "Convert real-world time to GTA 6 in-game time and back, with sun position indicator and next sunrise/sunset presets.",
      href: "/tools/day-night-converter",
      badge: "Tool 19",
      icon: SunMoon,
      highlight: true,
    },

    // Databases & Compare
    {
      id: "tool-vehicles",
      status: "reference",
      name: "Vehicle Database",
      category: "Databases & Compare",
      desc: "Browse editorial vehicle identifications, source-reviewed fields and unknown statistics; save favorites and compare evidence.",
      href: "/vehicles",
      badge: "Tool 02",
      icon: Car,
    },
    {
      id: "tool-compare-vehicles",
      status: "reference",
      name: "Vehicle Comparison Duel",
      category: "Databases & Compare",
      desc: "Head-to-head comparison tool for 2 to 4 rides across top speed, 0–60 acceleration, handling, braking, and purchase value.",
      href: "/compare/vehicles",
      badge: "Tool 03",
      icon: Car,
      highlight: true,
    },
    {
      id: "tool-missions",
      status: "postlaunch",
      name: "Mission Database & Finder",
      category: "Databases & Compare",
      desc: "Walkthroughs, objectives, branch choices, cash rewards, and unlock trees for confirmed Lucia & Jason story and heist contracts.",
      href: "/missions",
      badge: "Tool 04",
      icon: Flag,
    },
    {
      id: "tool-weapons",
      status: "reference",
      name: "Weapon Database & Armory",
      category: "Databases & Compare",
      desc: "Tactical catalog of GTA 6 weapons with DPS, recoil, range, attachment customization options, and Ammu-Nation pricing.",
      href: "/weapons",
      badge: "Tool 07",
      icon: Crosshair,
    },
    {
      id: "tool-compare-weapons",
      status: "reference",
      name: "Weapon Comparison Duel",
      category: "Databases & Compare",
      desc: "Side-by-side firearm comparison for 2 to 4 weapons. Compare damage drop-off, bullet velocity, recoil patterns, and magazine sizes.",
      href: "/compare/weapons",
      badge: "Tool 08",
      icon: Crosshair,
    },
    {
      id: "tool-properties",
      status: "postlaunch",
      name: "Properties & Real Estate",
      category: "Databases & Compare",
      desc: "Directory of safehouses, luxury penthouses, chop shops, and nightclubs with garage storage sizes, passive earnings, and side-by-side duels.",
      href: "/properties",
      badge: "Tool 12",
      icon: Building2,
    },
    {
      id: "tool-vehicle-upgrade",
      status: "simulator",
      name: "Vehicle Upgrade Calculator",
      category: "Databases & Compare",
      desc: "Plan tuning builds across 10 vehicles: mod costs, estimated performance gains, and cost-per-performance-point breakdowns.",
      href: "/tools/vehicle-upgrade-calculator",
      badge: "Tool 15",
      icon: Wrench,
      highlight: true,
    },
    {
      id: "tool-garage-planner",
      status: "simulator",
      name: "Garage Planner",
      category: "Databases & Compare",
      desc: "Organize your vehicle collection across garages: slot tracking, over-capacity warnings, and total collection value.",
      href: "/tools/garage-planner",
      badge: "Tool 25",
      icon: Warehouse,
      highlight: true,
    },


    // Financial & Business
    {
      id: "tool-money-calc",
      status: "simulator",
      name: "Money & Goal Calculator",
      category: "Financial & Business",
      desc: "Calculate exactly how many heist runs or play hours are required to afford luxury supercars, penthouses, and nightclub upgrades.",
      href: "/tools/money-calculator",
      badge: "Tool 05",
      icon: DollarSign,
    },
    {
      id: "tool-money-maker",
      status: "simulator",
      name: "Money-Making Method Finder",
      category: "Financial & Business",
      desc: "Interactive strategy recommender. Find the highest-yield solo and squad cash methods filtered by bankroll and risk tolerance.",
      href: "/tools/money-maker",
      badge: "Tool 13",
      icon: DollarSign,
    },
    {
      id: "tool-heist-splitter",
      status: "simulator",
      name: "Heist Payout Splitter",
      category: "Financial & Business",
      desc: "Split any heist take among your crew. Set each member's cut percentage and see everyone's payout instantly.",
      href: "/tools/heist-payout-splitter",
      badge: "Tool 20",
      icon: Split,
      highlight: true,
    },

    // Combat & Loadouts
    {
      id: "tool-loadout",
      status: "simulator",
      name: "Tactical Loadout Builder",
      category: "Combat & Loadouts",
      desc: "Configure 5-slot weapon loadouts with tactical gear. Real-time firepower, accuracy, mobility, and stealth ratings with local save.",
      href: "/tools/loadout-builder",
      badge: "Tool 14",
      icon: Sliders,
      highlight: true,
    },
    {
      id: "tool-weapon-dps",
      status: "simulator",
      name: "Weapon DPS Calculator",
      category: "Combat & Loadouts",
      desc: "Compare weapons by live DPS with attachments: damage-per-magazine, time-to-empty, and a DPS bar chart.",
      href: "/tools/weapon-dps-calculator",
      badge: "Tool 24",
      icon: Zap,
      highlight: true,
    },

    // AI & Assistance
    {
      id: "tool-character-quiz",
      status: "verified",
      name: "Which GTA 6 Character Are You?",
      category: "AI & Assistance",
      desc: "Take the 8-question personality quiz and find out which GTA 6 character matches you, with a shareable result card.",
      href: "/tools/character-quiz",
      badge: "Tool 21",
      icon: HelpCircle,
      highlight: true,
    },
    {
      id: "tool-countdown-widget",
      status: "verified",
      name: "Countdown Embed Widget",
      category: "AI & Assistance",
      desc: "GTA 6 launch countdown and release-time guide, plus a free embeddable widget for your site or stream.",
      href: "/tools/countdown-widget",
      badge: "Tool 22",
      icon: Timer,
      highlight: true,
    },
    // New: the user's requested hub pages
    {
      id: "tool-achievements",
      status: "postlaunch",
      name: "Achievements & Trophies Tracker",
      category: "Maps & Exploration",
      desc: "Fan-made achievement checklist concept. Rockstar has not published GTA VI trophies or achievements; entries are fictional examples.",
      href: "/achievements",
      badge: "Tool 26",
      icon: Trophy,
      highlight: true,
    },
    {
      id: "tool-activities",
      status: "postlaunch",
      name: "Activities & Hobbies",
      category: "Maps & Exploration",
      desc: "Save fan activity ideas on this device. Playable GTA VI activities, rewards and locations have not been verified.",
      href: "/activities",
      badge: "Tool 27",
      icon: Compass,
    },
    {
      id: "tool-easter-eggs",
      status: "verified",
      name: "Easter Eggs & Hidden Details",
      category: "Databases & Compare",
      desc: "Find seven GTA 6 Easter eggs reported in the first 24 hours, with locations and directions.",
      href: "/guides/gta-6-easter-eggs-found-first-24-hours",
      badge: "Tool 28",
      icon: Egg,
    },
    {
      id: "tool-businesses",
      status: "postlaunch",
      name: "Businesses Database",
      category: "Financial & Business",
      desc: "Fan-made business concepts for Leonida. GTA VI business ownership, income and operating mechanics are not verified.",
      href: "/businesses",
      badge: "Tool 29",
      icon: Building2,
    },
    {
      id: "tool-money-guide",
      status: "postlaunch",
      name: "Money Guide",
      category: "Guides & Reference",
      desc: "Review GTA VI money claims and corrections. Confirmed payouts, earning methods and efficiency rankings are not available here.",
      href: "/money-guide",
      badge: "Tool 30",
      icon: DollarSign,
    },
    {
      id: "tool-settings-guide",
      status: "verified",
      name: "Settings Guide",
      category: "Guides & Reference",
      desc: "The full settings menu is documented from the live game. This page is a settings reference, not a tested recommendation.",
      href: "/settings-guide",
      badge: "Tool 31",
      icon: Sliders,
    },
    {
      id: "tool-controls",
      status: "verified",
      name: "Controls Reference",
      category: "Guides & Reference",
      desc: "PS5 and Xbox controls checked against the live game, with verified rows marked. Rockstar has not published an official button chart.",
      href: "/controls",
      badge: "Tool 32",
      icon: Gamepad2,
    },
    {
      id: "tool-download-time",
      status: "verified",
      name: "Download Time Calculator",
      category: "Guides & Reference",
      desc: "Estimate GTA 6 pre-load download time from your speed and game size, with realistic efficiency and storage guidance.",
      href: "/tools/download-time-calculator",
      badge: "Tool 33",
      icon: Download,
    },
  ] satisfies ToolItem[]
).map((item) => ({ ...item, desc: PUBLIC_TOOL_COPY[item.href] || item.desc }));
