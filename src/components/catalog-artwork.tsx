"use client";
import { useState } from "react";
import type { CatalogKind } from "@/lib/catalog-evidence";
import { catalogArtwork } from "@/lib/catalog-artwork";
import { SafeImage } from "./safe-image";
import { CatalogPlaceholder } from "./catalog-placeholder";
import styles from "./catalog-ui.module.css";

export function CatalogArtwork({
  kind,
  entry,
  sizes,
  priority = false,
  showLabel = true,
}: {
  kind: CatalogKind;
  entry: Parameters<typeof catalogArtwork>[1] & { category?: string };
  sizes: string;
  priority?: boolean;
  showLabel?: boolean;
}) {
  const art = catalogArtwork(kind, entry);
  const [unavailableSrc, setUnavailableSrc] = useState("");
  // No image matched to this exact entry: show the class icon instead.
  if (!art) return <CatalogPlaceholder kind={kind} name={entry.name} category={entry.category} compact={!priority} />;
  const unavailable = unavailableSrc === art.src;
  return (
    <>
      <SafeImage
        src={unavailable ? "" : art.src}
        alt={unavailable ? "Image unavailable" : art.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{
          objectFit:
            kind === "weapons" && !art.contextual ? "contain" : "cover",
        }}
        onError={() => setUnavailableSrc(art.src)}
      />
      {showLabel && (
        <span className={styles.imageTag}>
          {unavailable ? "Image unavailable" : art.label}
        </span>
      )}
    </>
  );
}
