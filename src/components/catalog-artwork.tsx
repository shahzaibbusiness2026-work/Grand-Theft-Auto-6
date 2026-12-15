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
  const contain = art.fit === "contain";
  return (
    <>
      {contain && !unavailable && (
        // Blurred copy of the same image fills the frame behind a contained
        // image, so tightly cropped captures don't get letterbox bars.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={art.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-xl brightness-75"
        />
      )}
      <SafeImage
        src={unavailable ? "" : art.src}
        alt={unavailable ? "Image unavailable" : art.alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectFit: contain ? "contain" : "cover", zIndex: 1 }}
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
