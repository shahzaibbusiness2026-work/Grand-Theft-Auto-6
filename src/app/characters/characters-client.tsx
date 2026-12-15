"use client";

import { useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import { Play, Star, ArrowRight, Sparkles, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

import { SectionHeader } from "@/components/section-header";
import { FilterBar } from "@/components/filter-bar";
import type { Character } from "@/lib/data";
import { cn } from "@/lib/utils";

const PILLS = [
  "All Characters",
  "Main Characters",
  "Supporting",
  "Antagonists",
  "Law Enforcement",
  "Civilians",
];

interface CharactersClientProps {
  initialCharacters?: Character[];
}

export function CharactersClient({ initialCharacters }: CharactersClientProps) {
  const [pill, setPill] = useState("All Characters");
  const [searchQuery, setSearchQuery] = useState("");
  const roleForPill: Record<string, string> = {
    "All Characters": "All Roles",
    "Main Characters": "Protagonist",
    Civilians: "Civilian",
  };
  const pillForRole: Record<string, string> = {
    "All Roles": "All Characters",
    Protagonist: "Main Characters",
    Civilian: "Civilians",
  };

  const characterList = initialCharacters ?? [];

  const luciaChar = characterList.find((c) => c.id === "lucia");
  const jasonChar = characterList.find((c) => c.id === "jason");

  const filtered = characterList.filter((c) => {
    // Role filter
    let roleMatch = true;
    if (pill === "Main Characters") roleMatch = c.role === "Protagonist";
    else if (pill === "Antagonists") roleMatch = c.role === "Antagonist";
    else if (pill === "Law Enforcement")
      roleMatch = c.role === "Law Enforcement";
    else if (pill === "Civilians") roleMatch = c.role === "Civilian";
    else if (pill === "Supporting") roleMatch = c.role === "Supporting";

    // Search query filter
    let searchMatch = true;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      searchMatch =
        c.name.toLowerCase().includes(q) ||
        (c.alias && c.alias.toLowerCase().includes(q)) ||
        c.desc.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q);
    }

    return roleMatch && searchMatch;
  });

  return (
    <>
      {/* 1. HERO BANNER — Clean Split Layout (No Text Overlap, Natural Portrait Proportions) */}

      <section className="container-site pt-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/5 dark:from-[#0B1020] dark:via-[#141C2E] dark:to-[#0B1020] p-6 sm:p-10 shadow-2xl">
          {/* Ambient Lighting */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (Text, Eyebrow, Search, Description) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/40 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-pink-400 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                GTA 6 FULL CAST
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-foreground leading-tight">
                GTA 6 Characters: Meet the People of <span className="text-primary">Leonida</span>
              </h1>

              <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                Profiles based on Rockstar&apos;s official character
                information, trailers and clearly labelled analysis. Lucia
                Caminos and Jason Duval lead the story — a couple pulled back
                into crime in Vice City and the Leonida Keys — and the pages
                below cover the people around them: fixers, smugglers,
                hustlers and law enforcement. Each profile starts from what
                Rockstar has actually published — official bios, trailer
                footage and the Leonida introductions — and anything beyond
                that is labelled as analysis or speculation, never presented
                as fact. Use the filters to browse by role, or search for a
                name.
              </p>

              <div className="pt-2 max-w-lg">
                <FilterBar
                  placeholder="Search characters, aliases, or roles..."
                  onSearch={setSearchQuery}
                  onSelect={(_, role) => setPill(pillForRole[role] || role)}
                  selects={[
                    {
                      label: "Role",
                      value: roleForPill[pill] || pill,
                      options: [
                        "All Roles",
                        "Protagonist",
                        "Antagonist",
                        "Supporting",
                        "Law Enforcement",
                        "Civilian",
                      ],
                    },
                  ]}
                />
              </div>
            </div>

            {/* Right Content: Dual Protagonist Spotlight Frame (Lucia & Jason in Natural 3:4 Aspect Ratio) */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end gap-3 sm:gap-4">
              {/* Lucia Spotlight */}
              <Link
                href="/characters/lucia"
                className="group relative w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-pink-500/40 bg-black/60 shadow-xl hover:shadow-[0_0_25px_rgba(236,72,153,0.35)] transition-all hover:scale-105 text-left"
                title="View Lucia Caminos Profile"
              >
                <SafeImage
                  src={luciaChar?.img || "/img/taish-coastal-skyline.jpg"}
                  alt={luciaChar?.name || "Lucia Caminos"}
                  fill
                  priority
                  sizes="200px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 inset-x-2 text-center">
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-pink-400 block">
                    Lead Protagonist
                  </span>
                  <strong className="text-xs sm:text-sm font-black text-white block truncate drop-shadow">
                    {luciaChar?.name || "Lucia Caminos"}
                  </strong>
                </div>
              </Link>

              {/* Jason Spotlight */}
              <Link
                href="/characters/jason"
                className="group relative w-36 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border border-cyan-500/40 bg-black/60 shadow-xl hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all hover:scale-105 text-left"
                title="View Jason Duval Profile"
              >
                <SafeImage
                  src={jasonChar?.img || "/img/taish-coastal-skyline.jpg"}
                  alt={jasonChar?.name || "Jason Duval"}
                  fill
                  priority
                  sizes="200px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 inset-x-2 text-center">
                  <span className="text-xs font-mono font-black uppercase tracking-wider text-cyan-400 block">
                    Co-Protagonist
                  </span>
                  <strong className="text-xs sm:text-sm font-black text-white block truncate drop-shadow">
                    {jasonChar?.name || "Jason Duval"}
                  </strong>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
          {PILLS.map((p) => (
            <button
              key={p}
              onClick={() => setPill(p)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-all",
                pill === p
                  ? "border-transparent bg-gradient-to-r from-pink-700 to-purple-700 text-white font-bold shadow-md shadow-pink-500/25"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-border",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* 2. FEATURED CHARACTERS — Perfectly Proportioned 3:4 Portrait Cards with Interactive Click */}
      <section className="container-site py-8">
        <SectionHeader
          title="Featured Characters"
          viewAllHref="#all-characters"
          viewAllLabel="View All Characters"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {characterList
            .filter((c) => c.featured)
            .map((c, i) => (
              <Link
                key={c.id}
                href={"/characters/" + c.id}
                className={cn(
                  "group relative card-surface overflow-hidden rounded-2xl border border-border hover:border-pink-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.2)] cursor-pointer",
                  i === 0 && "border-pink-500/60",
                )}
              >
                {/* Perfectly Proportioned 3:4 Aspect Ratio Image Box — only with the character's own image */}
                {c.img ? (
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/40">
                    <SafeImage
                      src={c.img}
                      alt={`${c.name} - GTA 6 Character (${c.role})`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent pointer-events-none" />

                    {/* Top Badge */}
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-500 text-foreground shadow-md shadow-pink-500/40">
                        <Star className="h-3 w-3 fill-current" />
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-black/70 border border-border text-white backdrop-blur-md">
                        {c.role}
                      </span>
                    </div>

                    {/* Hover CTA prompt */}
                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="inline-flex items-center justify-center w-full gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-3 py-2 text-xs font-bold text-white shadow-lg shadow-pink-500/30">
                        <span>View Dossier</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Card Meta Content */}
                <div className="p-4 bg-card/95">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                      {c.name}
                    </h3>
                    {c.alias && (
                      <span className="flex items-center gap-1.5">
                        <span
                          title="Editorial nickname, not an official Rockstar alias"
                          className="text-xs font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 dark:bg-cyan-950/40 border border-cyan-500/30 px-2 py-0.5 rounded"
                        >
                          &ldquo;{c.alias}&rdquo;
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground border border-border rounded-full px-1.5 py-0.5">
                          Editorial label
                        </span>
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {c.desc}
                  </p>

                  {c.specialty && (
                    <div className="mt-3 pt-2.5 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                      <Shield className="w-3.5 h-3.5 text-pink-700 dark:text-pink-300 shrink-0" />
                      <span className="truncate">{c.specialty}</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* 3. ALL CHARACTERS GRID — Perfectly Proportioned Portrait Grid with Interactive Click */}
      <section id="all-characters" className="container-site pb-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold uppercase tracking-wider text-foreground">
              All Characters
            </h2>
            <p className="mt-1 text-xs font-mono text-pink-700 dark:text-pink-300">
              {filtered.length} Characters Found • Click any card for full
              dossier
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-muted-foreground">Filter:</span>
            <span className="text-xs font-mono font-bold text-muted-foreground bg-muted/40 border border-border px-3 py-1.5 rounded-lg">
              {pill}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {filtered.map((c) => (
            <Link
              key={c.id}
              href={"/characters/" + c.id}
              className="group card-surface overflow-hidden rounded-xl border border-border hover:border-pink-500/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]"
            >
              {/* Natural 3:4 Aspect Ratio Image — only with the character's own image */}
              {c.img ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/40">
                  <SafeImage
                    src={c.img}
                    alt={`${c.name} - GTA 6 Character`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Role badge tag */}
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-xs font-mono font-black uppercase tracking-wider bg-black/70 border border-border text-white backdrop-blur-md">
                    {c.role}
                  </span>

                  {/* Hover overlay indicator */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-bold text-white bg-pink-600 px-2.5 py-1 rounded-lg shadow-lg">
                      Dossier &rarr;
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative grid aspect-[3/4] w-full place-content-center justify-items-center gap-2 bg-[radial-gradient(circle_at_50%_35%,#ff2e9a,#5b21b6_55%,#10102a)] text-white">
                  <span className="font-display text-4xl font-black">
                    {c.name.replace(/[“”"()]/g, "").split(/[\s,&]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                  </span>
                  <span className="px-2 text-center text-[10px] font-semibold uppercase tracking-wide text-white/75">No official art yet</span>
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-xs font-mono font-black uppercase tracking-wider bg-black/70 border border-border text-white">
                    {c.role}
                  </span>
                </div>
              )}

              <div className="p-3 bg-card/95">
                <h3 className="truncate font-display text-[13px] font-bold text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                  {c.name}
                </h3>
                <p className="mt-0.5 text-xs font-mono text-pink-700 dark:text-pink-300 truncate">
                  {c.role}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. STORIES BANNER */}
      <section className="container-site pb-10">
        <div className="card-surface grid gap-6 p-6 lg:grid-cols-2 lg:items-center rounded-3xl border border-border">
          <div className="relative h-56 overflow-hidden rounded-2xl">
            <SafeImage
              src="/img/boat.jpg"
              alt="Vice City Character Stories"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/40 transition-transform hover:scale-110">
              <Play className="h-5 w-5 fill-current" />
            </span>
          </div>
          <div>
            <p className="section-eyebrow text-pink-700 dark:text-pink-300">
              Character Stories
            </p>
            <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-wider leading-snug text-foreground">
              Every Character Has <br /> A Story
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Dive deeper into their background, relationships, and impact on
              the criminal underworld of GTA 6.
            </p>
            <Button
              href="/news"
              className="mt-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold"
            >
              Explore Character Stories <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 5. Interactive Character Profile Detail Modal */}
    </>
  );
}
