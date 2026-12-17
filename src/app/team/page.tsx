import Link from "next/link";
import { SiteShell } from "@/components/shells";
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT } from "@/lib/page-metadata";
export const metadata = {
  title: "Shah Zaib, Founder and Editor",
  description:
    "Who runs Taish Gaming: Shah Zaib chooses, source-checks, edits and approves every GTA 6 guide and news article on the site, and handles corrections.",
  alternates: { canonical: "/team" },
  openGraph: {
    type: "website",
    url: "/team",
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_IMAGE_ALT }],
    title: "Shah Zaib, Founder and Editor of Taish Gaming",
    description:
      "Shah Zaib source-checks, edits and approves every GTA 6 guide and news article on Taish Gaming.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shah Zaib, Founder and Editor of Taish Gaming",
    description:
      "Shah Zaib source-checks, edits and approves every GTA 6 guide and news article on Taish Gaming.",
  },
};
export default function Page() {
  return (
    <SiteShell>
      <article className="container-site max-w-3xl py-12 space-y-6 leading-relaxed">
        <span id="editorial-team" aria-hidden="true" />
        <h1 id="shah-zaib" className="font-display text-4xl font-bold">
          Shah Zaib, founder and editor
        </h1>
        <p>
          Taish Gaming is an independent, one-person fan publication about Grand
          Theft Auto VI, based in Pakistan. Shah Zaib founded it and is responsible
          for every guide and news article on the site: he chooses the topics,
          checks the sources, and edits and approves each piece before it goes
          live. Articles once credited to the &ldquo;Taish Gaming Editorial
          Team&rdquo; are his work as well.
        </p>
        <h2 className="text-2xl font-bold">How he works</h2>
        <p>
          He checks each article against its sources before publishing: Rockstar
          announcements and patch notes first, then documented gameplay from
          established outlets. Claims carry evidence labels, conflicting reports
          are flagged rather than settled by guesswork, and corrections are
          logged on the corrections page. Drafting tools, including AI
          assistance, get the same source review as everything else, as the{" "}
          <Link href="/editorial-policy" className="underline">
            editorial policy
          </Link>{" "}
          explains. He does not have firsthand access to
          Rockstar Games, review copies or inside information, and no article on
          this site should be read as claiming otherwise.
        </p>
        <p>
          Readers can reach the publication through our{" "}
          <Link href="/contact" className="underline">
            contact form
          </Link>
          . Please include the article URL when asking about its sourcing or
          authorship.
        </p>
        <p>
          Taish Gaming is not affiliated with Rockstar Games or Take-Two
          Interactive. GTA names, artwork and trademarks belong to their
          respective owners.
        </p>
      </article>
    </SiteShell>
  );
}
