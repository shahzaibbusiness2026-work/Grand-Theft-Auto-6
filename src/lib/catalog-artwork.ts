import type { CatalogKind } from "./catalog-evidence";
import type { ReviewedCatalogImage } from "./catalog-image-evidence";

export function catalogArtwork(
  _kind: CatalogKind,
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
      fit: entry.reviewedImage.fit ?? "cover",
    };
  }

  return null;
}
