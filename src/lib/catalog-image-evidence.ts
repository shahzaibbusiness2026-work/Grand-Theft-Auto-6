import type { CatalogKind } from "./catalog-evidence";

export interface ReviewedCatalogImage {
  src: string;
  sourceUrl: string;
}

const vehicleScans = "https://tracker.gg/gta6/vehicles";
const ultimateEdition = "https://www.rockstargames.com/VI/add-ons/ultimate-edition";

// Existing item-matched media from the catalog image review. A CMS image or
// an image filename by itself does not constitute item verification.
const reviewed: Record<CatalogKind, Readonly<Record<string, ReviewedCatalogImage>>> = {
  vehicles: {
    "cuban-hermes": { src: "/img/catalog/cuban-hermes.jpg", sourceUrl: vehicleScans },
    "driveshaft-hustler": { src: "/img/catalog/driveshaft-hustler.jpg", sourceUrl: vehicleScans },
    "grotti-itali-rsx": { src: "/img/catalog/grotti-itali-rsx.jpg", sourceUrl: vehicleScans },
    "purple-drank-emerus": { src: "/img/catalog/purple-drank-emerus.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-progen-purple-drank-emerus.webp" },
    "western-nightblade": { src: "/img/catalog/western-nightblade.jpg", sourceUrl: vehicleScans },
    "shitzu-squalo": { src: "/img/gta6/shitzu-squalo.jpg", sourceUrl: ultimateEdition },
    "vapid-dominator-buggy-67": { src: "/img/catalog/vapid-dominator-buggy-67.jpg", sourceUrl: vehicleScans },
    "mammoth-dodo-seaplane": { src: "/img/gta6/mammoth-dodo.webp", sourceUrl: "https://www.youtube.com/watch?v=3PiR0G3rVw8" },
    // Shahzaib's own PS5 captures (29 Nov 2026, Car 1 video) — no public
    // source URL exists for these; provenance is in the evidence claims'
    // locators ("Shahzaib's PS5 capture, Car 1 video, ..."). sourceUrl is
    // intentionally empty so no outbound link renders on the page.
    "vapid-jasons-ganado-70": { src: "/img/catalog/vapid-jasons-ganado-70.jpg", sourceUrl: "" },
    "whiffler-dashound": { src: "/img/catalog/whiffler-dashound.jpg", sourceUrl: "" },
    "bravado-bison-3800": { src: "/img/catalog/bravado-bison-3800.jpg", sourceUrl: "" },
    "coil-raiden": { src: "/img/catalog/coil-raiden.jpg", sourceUrl: "" },
    "hvy-b3000-excavator": { src: "/img/catalog/hvy-b3000-excavator.jpg", sourceUrl: "" },
  },
  weapons: {
    "assassin-nipper-38": { src: "/img/catalog/assassin-nipper-38.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-assassin-nipper-38.webp" },
    "cold-war-556": { src: "/img/catalog/cold-war-556.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/c21-cold-war-556.webp" },
    "conspiracist-type-9": { src: "/img/catalog/conspiracist-type-9.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-conspiracist-type-9.webp" },
    "kolt-associates-vatra": { src: "/img/catalog/kolt-associates-vatra.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-kolt-associates-vatra.webp" },
    "the-guardian-es18": { src: "/img/catalog/the-guardian-es18.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-the-guardian-es18.webp" },
  },
};

export function reviewedCatalogImage(kind: CatalogKind, slug: string) {
  return Object.hasOwn(reviewed[kind], slug) ? reviewed[kind][slug] : undefined;
}
