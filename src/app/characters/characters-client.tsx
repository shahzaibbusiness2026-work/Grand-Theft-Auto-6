"use client";

import { useState } from "react";
import Link from "next/link";
import { SafeImage } from "@/components/safe-image";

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
        <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-10">

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Content (Text, Eyebrow, Search, Description) */}
            <div className="lg:col-span-7 space-y-4">

              <h1 className="text-foreground">GTA 6 characters</h1>

              <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                Lucia Caminos and Jason Duval lead the story. Meet them and the
                fixers, smugglers, hustlers and police around them. Each profile
                starts from what Rockstar has published, and anything beyond that
                is marked as analysis.
              </p>

              <div className="pt-2 max-w-lg">
                <FilterBar
                  placeholder="Search by name"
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
                className="group relative w-36 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden border border-pink-500/40 bg-black/60  transition-all text-left"
                title="View Lucia Caminos Profile"
              >
                <SafeImage
                  src={luciaChar?.img || "/img/taish-coastal-skyline.jpg"}
                  alt={luciaChar?.name || "Lucia Caminos"}
                  fill
                  priority
                  sizes="200px"
                  className="object-cover object-top transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 inset-x-2 text-center">
                  <span className="block text-xs font-semibold text-white/80">
                    Lead Protagonist
                  </span>
                  <strong className="text-xs sm:text-sm font-bold text-white block truncate drop-shadow">
                    {luciaChar?.name || "Lucia Caminos"}
                  </strong>
                </div>
              </Link>

              {/* Jason Spotlight */}
              <Link
                href="/characters/jason"
                className="group relative w-36 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden border border-pink-500/40 bg-black/60  transition-all text-left"
                title="View Jason Duval Profile"
              >
                <SafeImage
                  src={jasonChar?.img || "/img/taish-coastal-skyline.jpg"}
                  alt={jasonChar?.name || "Jason Duval"}
                  fill
                  priority
                  sizes="200px"
                  className="object-cover object-top transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 inset-x-2 text-center">
                  <span className="block text-xs font-semibold text-white/80">
                    Co-Protagonist
                  </span>
                  <strong className="text-xs sm:text-sm font-bold text-white block truncate drop-shadow">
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
                  ? "border-transparent bg-primary text-white font-bold"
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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {characterList
            .filter((c) => c.featured)
            .map((c, i) => (
              <Link
                key={c.id}
                href={"/characters/" + c.id}
                className={cn(
                  "group relative card-surface overflow-hidden rounded-xl border border-border hover:border-pink-500/50 transition-all duration-300 cursor-pointer",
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
                      className="object-cover object-top transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent pointer-events-none" />

                    {/* Top Badge */}
                    <div className="absolute left-3 top-3 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-black/70 border border-border text-white backdrop-blur-md">
                        {c.role}
                      </span>
                    </div>

                    {/* Hover CTA prompt */}
                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="inline-flex items-center justify-center w-full gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-white">
                        <span>View profile</span>
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Card Meta Content */}
                <div className="p-4 bg-card/95">
                  <div className="flex items-center justify-between">
                    <h3 className="text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                      {c.name}
                    </h3>
                    
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {c.desc}
                  </p>

                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* 3. ALL CHARACTERS GRID — Perfectly Proportioned Portrait Grid with Interactive Click */}
      <section id="all-characters" className="container-site pb-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-foreground">
              All Characters
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filtered.length} characters. Choose one to open the full profile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {filtered.map((c) => (
            <Link
              key={c.id}
              href={"/characters/" + c.id}
              className="group card-surface overflow-hidden rounded-xl border border-border hover:border-pink-500/50 transition-all duration-300 cursor-pointer"
            >
              {/* Natural 3:4 Aspect Ratio Image — only with the character's own image */}
              {c.img ? (
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/40">
                  <SafeImage
                    src={c.img}
                    alt={`${c.name} - GTA 6 Character`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-top transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Role badge tag */}
                  

                  {/* Hover overlay indicator */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-bold text-white bg-primary px-2.5 py-1 rounded-lg">
                      View profile
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative grid aspect-[3/4] w-full place-content-center justify-items-center gap-2 bg-[linear-gradient(160deg,#232c44,#0d1322)] text-white">
                  <span className="font-display text-4xl font-bold">
                    {c.name.replace(/[“”"()]/g, "").split(/[\s,&]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                  </span>
                  <span className="px-2 text-center text-[10px] font-semibold text-white/75">No official art yet</span>
                  
                </div>
              )}

              <div className="p-3 bg-card/95">
                <h3 className="truncate text-foreground group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                  {c.name}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground truncate">
                  {c.role}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* 5. Interactive Character Profile Detail Modal */}
    </>
  );
}
