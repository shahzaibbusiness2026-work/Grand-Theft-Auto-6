"use client";

import { useState } from "react";
import Link from "next/link";
import { Activity, BookOpen, Calendar, ChevronRight, Clapperboard, Ellipsis, Film, Image as ImageIcon, Link2, MapPin, Play, Star, Target, User, Users } from "lucide-react";
import { YouTubeLite } from "@/components/youtube-lite";
import {
  OFFICIAL_TRAILERS,
  type CharacterProfileFacts,
} from "@/lib/character-profile";

type Tab = "overview" | "gallery" | "trailers" | "relationships" | "more";

const TABS: { id: Tab; label: string; icon: typeof User }[] = [
  { id: "overview", label: "Overview", icon: User },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "trailers", label: "Trailers", icon: Play },
  { id: "relationships", label: "Relationships", icon: Users },
  { id: "more", label: "More", icon: Ellipsis },
];

const INFO_ICONS: Record<string, typeof User> = {
  "Full Name": User,
  Role: Star,
  Status: Activity,
  Location: MapPin,
  Affiliation: Users,
  "Key Connection": Link2,
  "First Appearance": Clapperboard,
  "Known For": Target,
  "Voice Actor": Users,
  "First Mission": Clapperboard,
  Chapter: Calendar,
};

function Panel({
  icon: Icon,
  title,
  action,
  className,
  children,
}: {
  icon: typeof User;
  title: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#10102a]/90 ${className ?? ""}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg text-slate-900 dark:text-slate-100">{title}</h2>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function initials(name: string) {
  return name.replace(/[“”"()]/g, "").split(/[\s,&]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

/** Shown when Rockstar has published no artwork of this character. */
function InitialsCard({ name }: { name: string }) {
  return (
    <div
      role="img"
      aria-label={`${name}: no official artwork yet`}
      className="grid aspect-[3/4] w-full place-content-center justify-items-center gap-3 rounded-xl bg-[linear-gradient(160deg,#232c44,#0d1322)] text-white"
    >
      <span className="font-display text-6xl font-bold">{initials(name)}</span>
      <span className="px-4 text-center text-xs font-semibold text-white/75">No official artwork yet</span>
    </div>
  );
}

function Avatar({ name, src, size }: { name: string; src: string; size: string }) {
  return src ? (
    <img src={src} alt={name} className={`${size} shrink-0 rounded-full object-cover`} />
  ) : (
    <span aria-hidden className={`${size} grid shrink-0 place-items-center rounded-full bg-slate-700 text-sm font-bold text-white`}>
      {initials(name)}
    </span>
  );
}

export function CharacterProfileClient({
  name,
  summary,
  context,
  question,
  answer,
  related,
  facts,
}: {
  name: string;
  summary: string;
  context: string;
  question: string;
  answer: string;
  related: { label: string; href: string }[];
  facts: CharacterProfileFacts;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");
  const otherLinks = related.filter((l) => !l.href.startsWith("/characters/"));

  return (
    <div className="text-slate-900 dark:text-slate-100">
      <section className="relative overflow-hidden">
        <div className="container-site relative">
          <div className="flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:py-14">
            <div className="w-52 shrink-0 sm:w-64">
              {facts.portrait ? (
                <figure>
                  <img
                    src={facts.portrait}
                    alt={`${name} in GTA 6`}
                    style={{ objectPosition: facts.portraitCredit?.position }}
                    className="aspect-[3/4] w-full rounded-xl object-cover"
                  />
                  {facts.portraitCredit && (
                    <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                      <a href={facts.portraitCredit.href} className="underline" target="_blank" rel="noreferrer">
                        {facts.portraitCredit.credit}
                      </a>
                    </figcaption>
                  )}
                </figure>
              ) : (
                <InitialsCard name={name} />
              )}
            </div>
            <div className="min-w-0 pb-1">
              <Link
                href="/characters"
                className="text-sm font-semibold text-slate-600 underline decoration-slate-400 underline-offset-2 hover:text-slate-900 dark:text-slate-300 dark:decoration-slate-600 dark:hover:text-white"
              >
                &larr; All characters
              </Link>
              <h1 className="mt-3">
                {firstName}{" "}
                {lastName}
              </h1>
              <p className="mt-2 text-base font-medium text-slate-700 dark:text-slate-300">{facts.roleLabel}</p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-lg">
                {summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="container-site">
        <div
          role="tablist"
          aria-label="Character sections"
          className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={
                tab === id
                  ? "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white"
                  : "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
              }
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>

        <div className="pb-14 pt-6">
          {tab === "overview" && (
            <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-12">
              {/* Character Information */}
              <Panel icon={User} title="Profile" className="xl:col-span-3 xl:self-start">
                <dl className="divide-y divide-slate-100 dark:divide-white/5">
                  {facts.info.map((row) => {
                    const Icon = INFO_ICONS[row.label] ?? Film;
                    return (
                      <div key={row.label} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                        <span className="flex w-28 shrink-0 items-start gap-1.5 pt-0.5 text-[13px] font-bold text-slate-500 dark:text-slate-400">
                          <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                          {row.label}
                        </span>
                        <dd className="text-[15px] font-medium leading-snug text-slate-800 dark:text-slate-200">
                          {row.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </Panel>

              {/* Overview + traits + relationships */}
              <div className="space-y-5 xl:col-span-5">
                <Panel icon={BookOpen} title="Overview">
                  <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {context}
                  </p>
                </Panel>
                <Panel
                  icon={Users}
                  title="Relationships"
                  action={
                    <Link
                      href="/characters"
                      className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                    >
                      View all
                    </Link>
                  }
                >
                  <div className="space-y-3">
                    {facts.relationships.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/characters/${rel.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3 transition hover:border-[#FF2E9A]/50 dark:border-white/10 dark:bg-white/5 dark:hover:border-[#FF2E9A]/50"
                      >
                        <Avatar name={rel.name} src={rel.portrait} size="h-12 w-12" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-bold text-slate-900 dark:text-slate-100">
                            {rel.name}
                          </span>
                          <span className="block text-[13px] text-slate-500 dark:text-slate-400">
                            {rel.label}
                          </span>
                        </span>
                        <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden />
                      </Link>
                    ))}
                  </div>
                </Panel>
              </div>

              {/* Trailer + gallery preview */}
              <div className="space-y-5 xl:col-span-4">
                <Panel
                  icon={Play}
                  title="Trailer"
                  action={
                    <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {facts.trailer.title.replace("GTA VI — ", "")}
                    </span>
                  }
                >
                  <div className="overflow-hidden rounded-xl">
                    <YouTubeLite videoId={facts.trailer.videoId} title={facts.trailer.title} />
                  </div>
                  <p className="mt-3 text-[13px] font-semibold text-slate-500 dark:text-slate-400">
                    {facts.trailer.date}, {facts.trailer.duration}
                  </p>
                  <Link
                    href={facts.trailer.breakdownHref}
                    className="mt-1 inline-block text-[13px] font-bold text-primary hover:underline"
                  >
                    Read the breakdown
                  </Link>
                </Panel>
                <Panel
                  icon={ImageIcon}
                  title="Gallery"
                  action={
                    <button
                      onClick={() => setTab("gallery")}
                      className="text-sm font-bold text-primary hover:underline"
                    >
                      View all
                    </button>
                  }
                >
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    See character portraits and screenshots in Rockstar’s gallery.
                  </p>
                </Panel>
              </div>

            </div>
          )}

          {tab === "gallery" && (
            <div>
              <h2 className="text-slate-900 dark:text-slate-100">
                {name} pictures
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Rockstar’s gallery includes character portraits and selected scenes from GTA VI.
              </p>
              <a href="https://www.rockstargames.com/VI/media/screenshots" className="mt-4 inline-flex text-sm font-bold text-primary underline">
                Open Rockstar’s screenshot gallery
              </a>
            </div>
          )}

          {tab === "trailers" && (
            <div>
              <h2 className="text-slate-900 dark:text-slate-100">
                Official trailers
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                The two official GTA VI trailers from Rockstar Games.
              </p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {OFFICIAL_TRAILERS.map((t) => (
                  <div
                    key={t.videoId}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#10102a]/90"
                  >
                    <YouTubeLite videoId={t.videoId} title={t.title} />
                    <div className="flex items-center justify-between gap-3 px-5 py-4">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">{t.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {t.date}, {t.duration}
                        </p>
                      </div>
                      <Link
                        href={t.breakdownHref}
                        className="shrink-0 text-sm font-bold text-primary hover:underline"
                      >
                        Breakdown
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "relationships" && (
            <div>
              <h2 className="text-slate-900 dark:text-slate-100">
                People {name} knows
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Connections shown in Rockstar&rsquo;s bios and the released game.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {facts.relationships.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/characters/${rel.slug}`}
                    className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#FF2E9A]/50 dark:border-white/10 dark:bg-[#10102a]/90 dark:hover:border-[#FF2E9A]/50"
                  >
                    <Avatar name={rel.name} src={rel.portrait} size="h-16 w-16" />
                    <span>
                      <span className="block text-base font-bold text-slate-900 dark:text-slate-100">
                        {rel.name}
                      </span>
                      <span className="block text-sm text-slate-500 dark:text-slate-400">
                        {rel.label}
                      </span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/characters"
                  className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 p-4 text-sm font-bold text-slate-500 transition hover:border-[#FF2E9A]/50 hover:text-primary dark:border-white/20 dark:text-slate-400"
                >
                  View all characters
                </Link>
              </div>
            </div>
          )}

          {tab === "more" && (
            <div className="max-w-3xl space-y-5">
              <Panel icon={BookOpen} title={question}>
                <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {answer}
                </p>
              </Panel>
              {otherLinks.length > 0 && (
                <Panel icon={Link2} title="People and places to explore next">
                  <ul className="list-disc space-y-3 pl-5">
                    {otherLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          className="font-semibold text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-primary dark:text-slate-200 dark:decoration-slate-600"
                          href={link.href}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Source:{" "}
                <a
                  className="underline"
                  href="https://www.rockstargames.com/VI/only-in-leonida"
                  target="_blank"
                  rel="noreferrer"
                >
                  Rockstar Games character bios
                </a>{" "}
                and the released game, as cited in the sources list on this page. Reviewed December 15, 2026.{" "}
                <Link className="underline" href="/corrections">
                  Send a correction
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
