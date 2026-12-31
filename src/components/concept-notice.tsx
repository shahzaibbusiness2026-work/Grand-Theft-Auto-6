import Link from "next/link";

export function ConceptNotice({ subject }: { subject: string }) {
  return (
    <aside
      className="mb-6 rounded-xl border border-amber-600/40 bg-amber-500/10 p-4 text-sm leading-relaxed"
      aria-label="Evidence status"
    >
      <strong>Fan concept: {subject}.</strong> These were written by us before launch and
      are not from the game. Names, prices, rewards and places are made up.{" "}
      <Link href="/editorial-policy" className="font-semibold underline">
        How we check facts
      </Link>
      {" or "}
      <Link href="/corrections" className="font-semibold underline">
        send us a source
      </Link>
    </aside>
  );
}
