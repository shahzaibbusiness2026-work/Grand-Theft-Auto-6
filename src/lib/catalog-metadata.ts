import type { Metadata } from "next";
import { catalogArtwork } from "./catalog-artwork";
import { indexReady, type CatalogKind, type EvidenceEntry } from "./catalog-evidence";
import { catalogCanonicalPath, isCatalogVariant } from "./catalog-url-state";

const catalogCovers = {
  vehicles: { url: "/img/car-purple.jpg", alt: "Editorial cover for the Taish Gaming GTA 6 vehicle catalog" },
  weapons: { url: "/img/taish-coastal-skyline.jpg", alt: "GTA 6 Trailer 1 robbery scene used as the Taish Gaming weapon catalog cover" },
};

function socialMetadata(path: string, title: string, description: string, image: { url: string; alt: string }): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function catalogListingMetadata(kind: CatalogKind, params: URLSearchParams, entries: EvidenceEntry[]): Metadata {
  const path = catalogCanonicalPath(kind, params, entries);
  const page = new URLSearchParams(path.split("?")[1]).get("page");
  const baseTitle = kind === "vehicles" ? "GTA 6 Vehicle Database" : "GTA 6 Weapons Database";
  const title = page ? `${baseTitle} – Page ${page}` : baseTitle;
  const summary = kind === "vehicles"
    ? "Browse GTA 6 cars, bikes, boats and aircraft with reviewed images. Compare documented locations, prices and in-game performance ratings."
    : "Browse GTA 6 guns and melee items with reviewed images. Compare documented locations, unlocks, shop prices and in-game ratings.";
  const description = page ? `Page ${page} of the ${baseTitle}: browse with reviewed images and compare locations, prices and ratings for every documented entry.` : summary;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata(path, title, description, catalogCovers[kind]),
    ...(isCatalogVariant(params) ? { robots: { index: false, follow: true } } : {}),
  };
}

export function catalogComparisonMetadata(kind: CatalogKind, params: URLSearchParams): Metadata {
  const path = `/compare/${kind}`;
  const title = kind === "vehicles" ? "GTA 6 Vehicle Comparison Tool" : "GTA 6 Weapon Comparison Tool";
  const description = `Compare up to four GTA 6 ${kind} side by side with reviewed images and sources for documented gameplay details. See damage, prices and locations.`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata(path, title, description, catalogCovers[kind]),
    ...(isCatalogVariant(params) || params.has("page") ? { robots: { index: false, follow: true } } : {}),
  };
}

function claimValue(entry: EvidenceEntry, field: string): string | undefined {
  return entry.claims.find((c) => c.field === field)?.value;
}

// Strip a trailing "(...)" note from a claim value: "5.0/10 (shop rating)" -> "5.0/10".
function cleanValue(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function priceAmount(value: string): string | undefined {
  return value.match(/^(\$[\d,]+)/)?.[1];
}

// Build the meta description from the entry's own verified claims, in
// priority order, capped at 155 chars. Facts are dropped from the end
// (lowest priority first) until the text fits; the honest generic tail is
// added only when it fits. Pages with no verified facts keep the generic
// template — nothing is invented to fill the space.
function detailDescription(kind: CatalogKind, entry: EvidenceEntry): string {
  const label = kind === "vehicles" ? "vehicle" : "weapon";
  const facts: string[] = [];
  if (kind === "vehicles") {
    const speed = claimValue(entry, "Speed rating");
    if (speed) facts.push(`speed rating ${cleanValue(speed)}`);
    const accel = claimValue(entry, "Acceleration rating");
    if (accel) facts.push(`acceleration ${cleanValue(accel)}`);
    const reg = claimValue(entry, "Registration cost");
    const sell = claimValue(entry, "Scanned sell value");
    const shown = claimValue(entry, "Price shown");
    if (reg && priceAmount(reg)) facts.push(`${priceAmount(reg)} to register`);
    else if (sell && priceAmount(sell)) facts.push(`sells for ${priceAmount(sell)}`);
    else if (shown) facts.push(cleanValue(shown));
    const location = claimValue(entry, "Observed location");
    if (location) facts.push(`spotted at ${cleanValue(location)}`);
    const seats = claimValue(entry, "Seating");
    if (seats) facts.push(cleanValue(seats));
  } else {
    const damage = claimValue(entry, "Damage");
    if (damage) facts.push(`damage ${cleanValue(damage)}`);
    const shown = claimValue(entry, "Price shown");
    if (shown) facts.push(cleanValue(shown));
    const mag = claimValue(entry, "Magazine size");
    const magCount = mag?.match(/^(\d+)\s+rounds/)?.[1];
    if (magCount) facts.push(`${magCount}-round magazine`);
    else if (mag) facts.push(cleanValue(mag));
    const location = claimValue(entry, "Observed location");
    if (location) facts.push(`spotted at ${cleanValue(location)}`);
    const acquisition = claimValue(entry, "Acquisition method");
    if (acquisition) facts.push(cleanValue(acquisition));
  }
  const tail = " Verified evidence and sources.";
  const head = (useFacts: string[]) =>
    useFacts.length
      ? `${entry.name} in GTA 6: ${useFacts.join("; ")}.`
      : "";
  // Pad short descriptions (few verified facts) with the entry's real
  // category plus a plain catalog line — no invented facts — to reach a
  // useful meta length. The 155-char cap is always respected.
  const padShort = (text: string): string => {
    let out = text;
    if (out.length < 120) {
      const cat = ` ${entry.category} ${label} in the GTA 6 catalog.`;
      if (out.length + cat.length <= 155) out += cat;
      else {
        const shortCat = ` ${entry.category} ${label}.`;
        if (out.length + shortCat.length <= 155) out += shortCat;
      }
    }
    if (out.length < 120) {
      const more = " See more in the catalog.";
      if (out.length + more.length <= 155) out += more;
    }
    return out;
  };
  let use = [...facts];
  while (use.length > 1 && head(use).length + tail.length > 155) use.pop();
  if (use.length) {
    const withTail = head(use) + tail;
    if (withTail.length <= 155) return padShort(withTail);
    // A single long fact (e.g. a multi-step acquisition note) must still fit:
    // cut at a word boundary and close the sentence.
    const text = head(use);
    if (text.length <= 155) return padShort(text);
    const cut = text.slice(0, 152);
    return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 100)).replace(/[;,:.\s]+$/, "")}…`;
  }
  return padShort(
    indexReady(entry)
      ? `Review the GTA 6 ${label} evidence for ${entry.name}, including where it was reported or shown.`
      : `${entry.name} is a provisional GTA 6 ${label} catalog entry. See its review status and compare with other entries in the catalog.`,
  );
}

function detailKeywords(kind: CatalogKind, entry: EvidenceEntry): string[] {
  const label = kind === "vehicles" ? "vehicle" : "weapon";
  const keywords = [
    `${entry.name} GTA 6`,
    `GTA 6 ${entry.category}`,
    `GTA 6 ${label}`,
  ];
  const hasPrice =
    claimValue(entry, "Price shown") ||
    claimValue(entry, "Registration cost") ||
    claimValue(entry, "Scanned sell value");
  if (hasPrice) keywords.push(`${entry.name} price GTA 6`);
  if (claimValue(entry, "Observed location"))
    keywords.push(`${entry.name} location GTA 6`);
  return keywords.slice(0, 6);
}

// Per-entry snippet overrides for pages with proven search demand whose
// generated title/description under-sell the verified facts on the page.
// Facts must come from the entry's own claims (14 Dec 2026 GSC review:
// Sal's Chino, 236 impressions, 0 clicks, position 8.65).
const detailSnippetOverrides: Record<string, { title: string; description: string }> = {
  "sals-chino": {
    title: "Sal's Chino in GTA 6: Ratings & Stats",
    description:
      "Sal's Chino is a standout variant of the Dundreary Chino '65 in GTA 6: speed 6.0/10, acceleration 6.6/10, 2 seats. Verified evidence and sources.",
  },
};

// Titles name what searchers look for on the page (price, location, stats),
// but only when the entry has a reviewed claim for it.
function detailTitle(kind: CatalogKind, entry: EvidenceEntry): string {
  const has = (field: string) => Boolean(claimValue(entry, field));
  const where = has("Observed location") || has("Acquisition method") || has("Spawn location");
  const price = has("Price shown") || has("Registration cost") || has("Scanned sell value");
  const stats = entry.claims.some((claim) => /rating$|^(Damage|Accuracy|Handling|Range)$/.test(claim.field));
  const parts = [
    kind === "weapons" && price ? "Price" : null,
    where ? "Location" : null,
    stats ? "Stats" : null,
  ].filter(Boolean) as string[];
  if (!parts.length) return `${entry.name} – GTA 6`;
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} & ${parts[parts.length - 1]}` : parts[0];
  const full = `${entry.name} in GTA 6: ${list}`;
  return full.length <= 60 ? full : `${entry.name} GTA 6: ${parts.slice(0, 2).join(" & ")}`;
}

export function catalogDetailMetadata(kind: CatalogKind, entry: EvidenceEntry): Metadata {
  const path = `/${kind}/${entry.slug}`;
  const override = detailSnippetOverrides[entry.slug];
  const title = override?.title ?? detailTitle(kind, entry);
  const description = override?.description ?? detailDescription(kind, entry);
  const artwork = catalogArtwork(kind, entry);
  const image = artwork && !artwork.contextual
    ? { url: artwork.src, alt: artwork.alt }
    : catalogCovers[kind];
  return {
    title: title.length + 15 > 60 ? { absolute: title } : title,
    description,
    keywords: detailKeywords(kind, entry),
    alternates: { canonical: path },
    ...socialMetadata(path, title, description, image),
    robots: {
      index: indexReady(entry),
      follow: true,
      googleBot: { index: indexReady(entry), follow: true, "max-image-preview": "large" },
    },
  };
}
