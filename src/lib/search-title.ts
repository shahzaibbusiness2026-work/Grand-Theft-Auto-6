import type { Metadata } from "next";

const BRAND_SUFFIX = " | Taish Gaming";

/** Drops the brand suffix when it would push the title past Google's ~60 characters. */
export function searchTitle(title: string): Metadata["title"] {
  return title.length + BRAND_SUFFIX.length > 60 ? { absolute: title } : title;
}
