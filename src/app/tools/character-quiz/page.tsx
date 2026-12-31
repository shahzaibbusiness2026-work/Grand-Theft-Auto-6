import { SiteShell } from "@/components/shells";
import { serializeJsonLd } from "@/lib/utils";
import { CharacterQuizClient } from "./character-quiz-client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/page-metadata";

export const metadata: Metadata = {
    openGraph: pageOpenGraph("/tools/character-quiz"),
  title: "Which GTA 6 Character Are You?",
  description: "Take the GTA 6 personality quiz and find out which character matches you — Lucia, Jason, Brian, Cal, Boobie or Raul — and get your Leonida result.",

  alternates: { canonical: "/tools/character-quiz" },
};

export default function CharacterQuizPage() {
  return (
        <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://www.taishgaming.com/" },
                  { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.taishgaming.com/tools" },
                  { "@type": "ListItem", position: 3, name: "Which GTA 6 Character Are You? \u2014 Personality Quiz", item: "https://www.taishgaming.com/tools/character-quiz" },
                ],
              }
            ],
          }),
        }}
      />
      <div className="container-site py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/tools" className="hover:text-primary transition-colors">Tools</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-bold">Character Quiz</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 max-w-2xl">
<h1 className="text-foreground">GTA 6 character quiz</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Eight questions about what you would do in Vice City. Your answers match you with Lucia, Jason, Brian, Cal, Boobie or Raul. It takes about two minutes.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            We made this quiz for fun. It is not from the game or from Rockstar. Your answers stay on your device.
          </p>
        </div>

        <CharacterQuizClient />
      </div>
    </SiteShell>
  );
}
