import { SITE_CONFIG } from "@/lib/constants";
export const PUBLICATION = {
  name: "Taish Gaming",
  teamName: "Taish Gaming Editorial Team",
  teamPath: "/team",
  logo: "/img/taish-gaming-logo.png",
};

/** Taish Gaming is a one-person publication: every article is written,
 * sourced and edited by its founder. Shared byline for code and schema. */
export const EDITOR = {
  name: "Shah Zaib",
  id: "shah-zaib",
  role: "Founder and editor",
  path: "/team#shah-zaib",
};

export function editorSchema(origin = "https://www.taishgaming.com") {
  return {
    "@type": "Person",
    "@id": `${origin}${EDITOR.path}`,
    name: EDITOR.name,
    jobTitle: EDITOR.role,
    url: `${origin}${EDITOR.path}`,
  };
}
export function canonicalOrigin(candidate?: string | null) {
  try {
    const u = new URL(candidate || SITE_CONFIG.url);
    if (
      u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      !u.hostname.endsWith("gta6atlas.com")
    )
      return u.origin;
  } catch {}
  return SITE_CONFIG.url;
}
