import replacements from "./retired-public-images.json";

const legacySources: Readonly<Record<string, string>> = replacements;

/** Resolve local image URLs still stored in older publication records. */
export function publicImageSource(src: string): string {
  let url: URL;
  try {
    url = new URL(src, "https://www.taishgaming.com");
  } catch {
    return src;
  }
  if (url.hostname !== "www.taishgaming.com" && url.hostname !== "taishgaming.com") return src;
  return Object.hasOwn(legacySources, url.pathname) ? legacySources[url.pathname] : src;
}
