import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import type { Character } from "@/lib/data";

// Roles, first missions and actors match the cast guide on /characters, which
// names its sources. Nothing here is guessed.
const LEADS = [
  {
    id: "jason",
    name: "Jason Duval",
    about:
      "Runs jobs for drug smugglers in the Leonida Keys. You start playing as him in Gone Fishing, the first Chapter 1 mission.",
    actor: "Dylan Rourke",
  },
  {
    id: "lucia",
    name: "Lucia Caminos",
    about:
      "Begins the game in prison and appears first in the Prologue. She joins the story outside once she is released.",
    actor: "Manni L. Perez",
  },
];

export function ProtagonistsShowcase({ characters = [] }: { characters?: Character[] }) {
  return (
    <section aria-labelledby="leads-heading" className="container-site pt-10">
      <h2 id="leads-heading">Play as Jason and Lucia</h2>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {LEADS.map((lead) => {
          const image = characters.find((c) => c.id === lead.id)?.img;
          return (
            <article key={lead.id}>
              {image && (
                <Link
                  href={`/characters/${lead.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-muted"
                >
                  <SafeImage
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </Link>
              )}
              <h3 className="mt-4">
                <Link href={`/characters/${lead.id}`} className="hover:text-primary">
                  {lead.name}
                </Link>
              </h3>
              <p className="mt-1.5 max-w-[60ch] text-muted-foreground">
                {lead.about} Played by {lead.actor}.
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
