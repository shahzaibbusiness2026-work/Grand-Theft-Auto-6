"use client";

import { useState } from "react";
import { MAP_EMBED_CODE } from "@/lib/map-embed";

export function MapEmbedCode() {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MAP_EMBED_CODE);
      setMessage("Code copied.");
    } catch {
      setMessage("Could not copy. Select the code and copy it yourself.");
    }
  };
  return (
    <section aria-labelledby="map-embed">
      <h2 id="map-embed" className="mt-10">Add this map to your site</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Run a GTA blog, forum or wiki? You can show this map on your own pages for free. Paste the code
        where the map should appear. It updates by itself and sets no analytics cookies for your visitors.
      </p>
      <textarea
        readOnly
        rows={6}
        aria-label="Map code"
        value={MAP_EMBED_CODE}
        onFocus={(event) => event.target.select()}
        className="mt-4 w-full rounded-lg border border-border bg-card p-3 font-mono text-xs leading-relaxed text-foreground"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copy} className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">
          Copy code
        </button>
        <span role="status" className="text-sm text-muted-foreground">{message}</span>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        To open on one place, add <code>?place=</code> and its ID from a{" "}
        “Copy link to this place” link. Please keep the map’s credit line, which also credits GTADB’s data.
      </p>
    </section>
  );
}
