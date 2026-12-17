import { EDITOR, PUBLICATION } from "./site-identity";

/** Older rows carry the collective "Editorial Team" byline; the site has one
 * writer, so those are credited to the founder. Other names keep their own
 * credit. Done in code, not the CMS: editing rows moves updated_at and would
 * switch off the dated revisions in published-*-revisions.ts. */
export function authorIdentity(value?: string | null) {
  const name = value?.trim() || PUBLICATION.teamName;
  const collective = /team|editorial|staff/i.test(name);
  if (collective || name === EDITOR.name) {
    return { name: EDITOR.name, collective: false, path: EDITOR.path, role: EDITOR.role };
  }
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return {
    name,
    collective: false,
    path: `/team#${id}`,
    role: "Contributor credit; biography unverified",
  };
}
