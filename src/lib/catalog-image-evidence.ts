import type { CatalogKind } from "./catalog-evidence";

export interface ReviewedCatalogImage {
  src: string;
  sourceUrl: string;
  /** "contain" when the source frame is tightly cropped and must not be cut further. */
  fit?: "cover" | "contain";
}

// Video-frame captures whose subject already touches the frame edge: show the
// whole frame instead of cropping it into the card. (Walton, Allander and
// Seashark captures were removed on 15 Dec 2026: they showed only part of the
// vehicle in the dark.)
const tightFrames = new Set(["declasse-20-impaler", "vapid-caracara-4x4", "vapid-sandking-xl", "bravado-bison-1800"]);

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
    // In-game PS5 captures (29 Nov 2026, Car 1 video) — no public
    // source URL exists for these; provenance is in the evidence claims'
    // locators ("PS5 gameplay capture, Car 1 video, ..."). sourceUrl is
    // intentionally empty so no outbound link renders on the page.
    "vapid-jasons-ganado-70": { src: "/img/catalog/vapid-jasons-ganado-70.jpg", sourceUrl: "" },
    "whiffler-dashound": { src: "/img/catalog/whiffler-dashound.jpg", sourceUrl: "" },
    "bravado-bison-3800": { src: "/img/catalog/bravado-bison-3800.jpg", sourceUrl: "" },
    "coil-raiden": { src: "/img/catalog/coil-raiden.jpg", sourceUrl: "" },
    "hvy-b3000-excavator": { src: "/img/catalog/hvy-b3000-excavator.jpg", sourceUrl: "" },
    // Batch 2 (30 Nov 2026): in-game PS5 video frames (Car 1 /
    // car-and-weapon / night videos) + the user-supplied corrected collection,
    // each verified by eye against his PS5 captures. No public source URL
    // exists for these; provenance is in the evidence claims' locators.
    "vapid-shuttle": { src: "/img/catalog/vapid-shuttle.jpg", sourceUrl: "" },
    "declasse-20-impaler": { src: "/img/catalog/declasse-20-impaler.jpg", sourceUrl: "" },
    "vapid-caracara-4x4": { src: "/img/catalog/vapid-caracara-4x4.jpg", sourceUrl: "" },
    "cartright-biff": { src: "/img/catalog/cartright-biff.jpg", sourceUrl: "" },
    "nagasaki-tao": { src: "/img/catalog/nagasaki-tao.jpg", sourceUrl: "" },
    "vapid-sandking-xl": { src: "/img/catalog/vapid-sandking-xl.jpg", sourceUrl: "" },
    "bravado-bison-1800": { src: "/img/catalog/bravado-bison-1800.jpg", sourceUrl: "" },
    "ocelot-jaguar": { src: "/img/catalog/ocelot-jaguar.jpg", sourceUrl: "" },
    "pfister-astron": { src: "/img/catalog/pfister-astron.jpg", sourceUrl: "" },
    "vapid-montagne-xl": { src: "/img/catalog/vapid-montagne-xl.jpg", sourceUrl: "" },
    "karin-contender": { src: "/img/catalog/karin-contender.jpg", sourceUrl: "" },
    "willard-transient": { src: "/img/catalog/willard-transient.jpg", sourceUrl: "" },
    "vapid-montagne-pickup": { src: "/img/catalog/vapid-montagne-pickup.jpg", sourceUrl: "" },
    "sals-chino": { src: "/img/catalog/sals-chino.jpg", sourceUrl: "https://www.gtabase.com/gta-6/vehicles/sals-chino" },
    // GILF Windsor (14 Dec 2026): original artwork made for this page and
    // approved by the owner in chat before wiring; no third-party image
    // source exists, so sourceUrl is intentionally empty.
    "gilf-windsor": { src: "/img/catalog/gilf-windsor.jpg", sourceUrl: "" },
    // Image job batch 2 (27 Nov 2026): tracker.gg studio renders for the
    // fastest cars + the Devil's Rope Gauntlet. Each verified by eye as an
    // exact-subject match on 8 Dec 2026 (whole car in frame, no people,
    // no other vehicles). Tempesta + Gauntlet Hellfire held: their files
    // show other cars and people, so those pages stay non-indexable.
    "truffade-thrax": { src: "/img/catalog/truffade-thrax.jpg", sourceUrl: vehicleScans },
    "progen-emerus": { src: "/img/catalog/progen-emerus.jpg", sourceUrl: vehicleScans },
    "pegassi-vitello": { src: "/img/catalog/pegassi-vitello.jpg", sourceUrl: vehicleScans },
    "devils-rope-gauntlet": { src: "/img/catalog/devils-rope-gauntlet.jpg", sourceUrl: vehicleScans },
    // Grotti Furia: garage capture, whole car in frame, no people; no public
    // source URL on file, so no outbound link renders.
    "grotti-furia": { src: "/img/catalog/grotti-furia.jpg", sourceUrl: "" },
    // Image job batch 4b (27 Nov 2026): files + canonical img + claims were
    // added but the registry lines were never added, so all five pages 404'd
    // (found by the hourly watch 12:59 9 Dec while verifying the new
    // Bulletproof claims). Each re-checked by eye 9 Dec 2026: exact-subject
    // studio render, whole vehicle in frame, no people, no other vehicles.
    "vapid-ganado": { src: "/img/catalog/vapid-ganado.jpg", sourceUrl: vehicleScans },
    "vapid-riata": { src: "/img/catalog/vapid-riata.jpg", sourceUrl: vehicleScans },
    "buckingham-bourbon-windsor": { src: "/img/catalog/buckingham-bourbon-windsor.jpg", sourceUrl: vehicleScans },
    "vapid-cultivator-sandking": { src: "/img/catalog/vapid-cultivator-sandking.jpg", sourceUrl: vehicleScans },
    "pfister-comet-88": { src: "/img/catalog/pfister-comet-88.jpg", sourceUrl: vehicleScans },
  },
  weapons: {
    // -v2 files (17 Dec 2026): same captures, grey cut-out fill replaced with a
    // dark background, jagged edges feathered, weapon re-centred with even
    // padding; burned-in menu label removed from the Kozlov KVGA-12. No pixels
    // of the weapons themselves were changed. Originals kept beside them.
    "assassin-nipper-38": { src: "/img/catalog/assassin-nipper-38.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-assassin-nipper-38.webp" },
    "cold-war-556": { src: "/img/catalog/cold-war-556.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/c21-cold-war-556.webp" },
    "conspiracist-type-9": { src: "/img/catalog/conspiracist-type-9.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-conspiracist-type-9.webp" },
    "kolt-associates-vatra": { src: "/img/catalog/kolt-associates-vatra.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-kolt-associates-vatra.webp" },
    "the-guardian-es18": { src: "/img/catalog/the-guardian-es18.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/nov20-the-guardian-es18.webp" },
    // Batch 2 (30 Nov 2026): user-supplied corrected collection (30 Nov 2026),
    // each image verified against in-game PS5 gun-store menu frames.
    // No public source URL exists; provenance is in the evidence claims.
    "adb-fra": { src: "/img/catalog/adb-fra.jpg", sourceUrl: "" },
    "bzi-vatra": { src: "/img/catalog/bzi-vatra-v2.jpg", sourceUrl: "" },
    "deever-tech-dsg-smg": { src: "/img/catalog/deever-tech-dsg-smg-v2.jpg", sourceUrl: "" },
    "duke-1922": { src: "/img/catalog/duke-1922.jpg", sourceUrl: "" },
    "duke-556": { src: "/img/catalog/duke-556.jpg", sourceUrl: "" },
    // Fresh weapon-only crop from the PS5 capture, weapon 1 video,
    // Big Shots revolver menu, t=46.5s (stainless, vent-rib barrel, $1,800).
    // The user-supplied package's Mustang file was a pixel copy of the
    // Hawk & Little .38 photo and was deleted — never wire it.
    "duke-mustang-357": { src: "/img/catalog/duke-mustang-357.jpg", sourceUrl: "" },
    "fairview-ff-50": { src: "/img/catalog/fairview-ff-50-v2.jpg", sourceUrl: "" },
    "fairview-ff-sr": { src: "/img/catalog/fairview-ff-sr.jpg", sourceUrl: "" },
    "fairview-kalinga-50": { src: "/img/catalog/fairview-kalinga-50.jpg", sourceUrl: "" },
    "fortune-and-son-gorse-425": { src: "/img/catalog/fortune-and-son-gorse-425-v2.jpg", sourceUrl: "" },
    "girardi-az1200": { src: "/img/catalog/girardi-az1200.jpg", sourceUrl: "" },
    "girardi-es18": { src: "/img/catalog/girardi-es18.jpg", sourceUrl: "" },
    "girardi-es9": { src: "/img/catalog/girardi-es9.jpg", sourceUrl: "" },
    "girardi-super400": { src: "/img/catalog/girardi-super400.jpg", sourceUrl: "" },
    "girardi-verro": { src: "/img/catalog/girardi-verro.jpg", sourceUrl: "" },
    "goodwin-comshot-12": { src: "/img/catalog/goodwin-comshot-12.jpg", sourceUrl: "" },
    "hawk-and-little-38": { src: "/img/catalog/hawk-and-little-38.jpg", sourceUrl: "" },
    "hawk-and-little-mediator": { src: "/img/catalog/hawk-and-little-mediator.jpg", sourceUrl: "" },
    "hillinger-heathen": { src: "/img/catalog/hillinger-heathen.jpg", sourceUrl: "" },
    "black-eagle-import-m306-tmr": { src: "/img/catalog/black-eagle-import-m306-tmr-v2.jpg", sourceUrl: "" },
    "hillinger-m306": { src: "/img/catalog/hillinger-m306.jpg", sourceUrl: "" },
    "hunting-knife": { src: "/img/catalog/hunting-knife-v2.jpg", sourceUrl: "" },
    "klose-k17-mcd": { src: "/img/catalog/klose-k17-mcd.jpg", sourceUrl: "" },
    "klose-k17": { src: "/img/catalog/klose-k17.jpg", sourceUrl: "" },
    "kozlov-hind": { src: "/img/catalog/kozlov-hind.jpg", sourceUrl: "" },
    "kozlov-kvga-12": { src: "/img/catalog/kozlov-kvga-12-v2.jpg", sourceUrl: "" },
    "kozlov-kz-59": { src: "/img/catalog/kozlov-kz-59.jpg", sourceUrl: "" },
    "fortune-and-son-laird-350": { src: "/img/catalog/fortune-and-son-laird-350.jpg", sourceUrl: "" },
    "mason-and-keen-longshot": { src: "/img/catalog/mason-and-keen-longshot.jpg", sourceUrl: "" },
    "mason-and-keen-shortstraw": { src: "/img/catalog/mason-and-keen-shortstraw.jpg", sourceUrl: "" },
    "moreland-850-shotgun": { src: "/img/catalog/moreland-850-shotgun.jpg", sourceUrl: "" },
    "sand-storm-es9": { src: "/img/catalog/sand-storm-es9-v2.jpg", sourceUrl: "" },
    "schlamm-drx": { src: "/img/catalog/schlamm-drx.jpg", sourceUrl: "" },
    "schlamm-dw-9": { src: "/img/catalog/schlamm-dw-9.jpg", sourceUrl: "" },
    "scorpio-nipper-38": { src: "/img/catalog/scorpio-nipper-38-v2.jpg", sourceUrl: "" },
    "shrewsbury-drifter-shotgun": { src: "/img/catalog/shrewsbury-drifter-shotgun.jpg", sourceUrl: "" },
    "shrewsbury-hobo": { src: "/img/catalog/shrewsbury-hobo.jpg", sourceUrl: "" },
    "shrewsbury-sm-69": { src: "/img/catalog/shrewsbury-sm-69.jpg", sourceUrl: "" },
    "shrewsbury-sms-01": { src: "/img/catalog/shrewsbury-sms-01-v2.jpg", sourceUrl: "" },
    "sticky-bomb": { src: "/img/catalog/sticky-bomb-v2.jpg", sourceUrl: "" },
    "the-silver-1922": { src: "/img/catalog/the-silver-1922.jpg", sourceUrl: "" },
    "vom-feuer-vf-g1": { src: "/img/catalog/vom-feuer-vf-g1.jpg", sourceUrl: "" },
    "vom-feuer-vf5": { src: "/img/catalog/vom-feuer-vf5-v2.jpg", sourceUrl: "" },
    "wortham-w-10": { src: "/img/catalog/wortham-w-10.jpg", sourceUrl: "" },
    "wortham-w-14": { src: "/img/catalog/wortham-w-14.jpg", sourceUrl: "" },
    "wortham-wcr1": { src: "/img/catalog/wortham-wcr1-v2.jpg", sourceUrl: "" },
    "zhang-wu-type-9": { src: "/img/catalog/zhang-wu-type-9-v2.jpg", sourceUrl: "" },
    "bushcraft-knife": { src: "/img/catalog/bushcraft-knife-v2.jpg", sourceUrl: "" },
    "diving-knife": { src: "/img/catalog/diving-knife-v2.jpg", sourceUrl: "" },
    "frag-grenade": { src: "/img/catalog/frag-grenade-v2.jpg", sourceUrl: "" },
    "tallaloko-knife": { src: "/img/catalog/tallaloko-knife.jpg", sourceUrl: "https://www.gtabase.com/gta-6/weapons/tallaloko-knife" },
    // Batch 6 (image job, verified Nov 2026) — images + data were verified
    // then, but the registry lines were never added, so the four pages
    // 404'd and stayed out of the sitemap. Each file re-checked by eye
    // 9 Dec 2026 (hourly watch 04:59): exact-subject clean render, no
    // people, no other weapons. Wired live with the appearance claim's
    // own source URL.
    "donnies-h-and-l-38": { src: "/img/catalog/donnies-h-and-l-38.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/weapon-donnies-hl-38.webp" },
    "russos-1922-pistol": { src: "/img/catalog/russos-1922-pistol.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/c21-russos-1922.webp" },
    "hillinger-boomer": { src: "/img/catalog/hillinger-boomer.jpg", sourceUrl: "https://gta.exputer.com/gta-6/weapons/hillinger-boomer/" },
    "gutterball-moreland-850": { src: "/img/catalog/gutterball-moreland-850.jpg", sourceUrl: "https://meowdb.com/gta6/media/footage/gutterball-moreland-850.webp" },
  },
};

export function reviewedCatalogImage(kind: CatalogKind, slug: string) {
  if (!Object.hasOwn(reviewed[kind], slug)) return undefined;
  const image = reviewed[kind][slug];
  return kind === "weapons" || tightFrames.has(slug) ? { ...image, fit: "contain" as const } : image;
}
