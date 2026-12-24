import Link from "next/link";
import { readNext } from "@/lib/internal-links";

export function ReadNext({ path }: { path: string }) {
  const next = readNext(path);
  if (!next?.links.length) return null;
  return (
    <nav aria-labelledby="read-next" className="mt-10 rounded-xl border border-border bg-card p-5">
      <h2 id="read-next" className="text-lg font-bold">Read next: {next.topic}</h2>
      <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {next.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-accent underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
