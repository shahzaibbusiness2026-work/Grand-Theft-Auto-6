import Link from "next/link";
import { SiteShell } from "./shells";

export { SiteShell as AppShell, SiteShell } from "./shells";

export function PremiumCard() {
  return (
    <div className="card-carbon relative overflow-hidden rounded-xl border border-primary/40 p-5">
      <h3 className="mt-2 text-foreground">
        Every tool is free
      </h3>
      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
        Maps, comparisons, calculators and checklists. No account, no paid plan.
      </p>
      <Link
        href="/tools"
        className="btn-primary mt-4 inline-flex w-full items-center justify-center gap-1.5 py-3 text-xs font-bold"
      >
        <span>See all tools</span>
      </Link>
    </div>
  );
}

export default SiteShell;
