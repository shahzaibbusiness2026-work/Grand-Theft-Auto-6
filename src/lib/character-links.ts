// Half of the character pages had no link from any article and Google had not
// indexed them (24 Dec 2026 audit). The first plain mention of a full name now
// links to that profile. Only unambiguous full names are listed.
const CHARACTER_NAMES: readonly (readonly [RegExp, string])[] = [
  [/\bAldo M[ée]ndez\b/, "aldo-mendez"],
  [/\bKordell Grant\b/, "kordell-grant"],
  [/\bGiorgio Gallo\b/, "giorgio-gallo"],
  [/\bKenton Rees\b/, "kenton-rees"],
  [/\bDWNPLY\b/, "dwnply"],
  [/\bLori Heder\b/, "lori-heder"],
  [/\bMia Caminos\b/, "mia-caminos"],
  [/\bRaul Bautista\b/, "raul-bautista"],
  [/\bBrian Heder\b/, "brian-heder"],
  [/\bBoobie Ike\b/, "boobie-ike"],
  [/\bDre[’']Quan Priest\b/, "drequan-priest"],
  [/\bReal Dimez\b/, "real-dimez"],
  [/\bCal Hampton\b/, "cal"],
];

/** A page about the whole cast would otherwise link every name. */
const MAX_LINKS = 2;

// Existing links, images, code and bare URLs must not be touched.
const PROTECTED = /(!?\[[^\]]*\]\([^)]*\)|`[^`]*`|<[^>]*>|https?:\/\/\S+)/;

export function linkCharacterNames(content: string): string {
  let result = content;
  let added = 0;
  for (const [name, slug] of CHARACTER_NAMES) {
    if (added >= MAX_LINKS) break;
    if (!name.test(result) || result.includes(`/characters/${slug}`)) continue;
    let done = false;
    result = result.split("\n").map((line) => {
      // Headings and tables stay as they are.
      if (done || /^\s*(#|\||!|\[[^\]]*$)/.test(line) || !name.test(line)) return line;
      return line.split(PROTECTED).map((part, index) => {
        if (done || index % 2 || !name.test(part)) return part;
        done = true;
        added += 1;
        return part.replace(name, (match) => `[${match}](/characters/${slug})`);
      }).join("");
    }).join("\n");
  }
  return result;
}
