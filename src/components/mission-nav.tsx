import Link from "next/link";
import { missionPosition } from "@/lib/story-missions";

/** Previous and next story mission, only when those walkthroughs exist. */
export function MissionNav({ slug }: { slug: string }) {
  const position = missionPosition(slug);
  if (!position) return null;
  const { mission, previous, next } = position;
  const link = "font-semibold text-accent underline";
  return (
    <nav aria-label="Story missions" className="mt-8 rounded-xl border border-border bg-card p-5 text-sm">
      <p className="text-muted-foreground">Chapter {mission.chapter}, mission {mission.number}</p>
      <ul className="mt-2 space-y-2">
        {previous && <li>Previous: <Link className={link} href={previous.href!}>{previous.label}</Link></li>}
        {next && <li>Next: <Link className={link} href={next.href!}>{next.label}</Link></li>}
        <li><Link className={link} href="/missions">All GTA 6 missions in order</Link></li>
      </ul>
    </nav>
  );
}
