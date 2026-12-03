import type { CatalogKind } from "./catalog-evidence";
import { getWorldMedia } from "./world-media";
import type { ReviewedCatalogImage } from "./catalog-image-evidence";

export function catalogArtwork(
  kind: CatalogKind,
  entry: { id: string; name: string; reviewedImage?: ReviewedCatalogImage },
) {
  if (entry.reviewedImage) {
    return {
      src: entry.reviewedImage.src,
      alt: `${entry.name} in Grand Theft Auto VI`,
      label: "Reviewed item image",
      caption: "The image shows this item in GTA VI.",
      sourceUrl: entry.reviewedImage.sourceUrl,
      contextual: false,
    };
  }

  // The boxing shot documents an activity. Model cards require an item-matched image.
  if (kind !== "weapons" || entry.id !== "unarmed-combat") return null;
  const media = getWorldMedia("/activities")!;
  return {
    src: media.src,
    alt: media.alt,
    label: "Official boxing scene",
    caption: "Lucia boxing in official GTA VI footage.",
    sourceUrl: media.sourceUrl,
    contextual: true,
  };
}
