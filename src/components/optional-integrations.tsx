"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { CONSENT_KEY as KEY } from "@/lib/consent";

const isPrivatePage = (path: string | null) =>
  /^\/(admin|api|dashboard|login|signup|auth|unsubscribe|reset-password|forgot-password)(\/|$)/.test(path || "");

/** Saves the choice and applies it to Google Analytics straight away. */
function saveChoice(value: "granted" | "declined") {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dataLayer = window.dataLayer || [];
  // The tag reads the arguments object itself, so this cannot be an array.
  (function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  })("consent", "update", { analytics_storage: value === "granted" ? "granted" : "denied" });
  window.dispatchEvent(new Event("taish:privacy"));
}
function useConsent() {
  const [choice, setChoice] = useState<string>("declined");
  useEffect(() => {
    const update = () => {
      try {
        setChoice(localStorage.getItem(KEY) || "declined");
      } catch {
        setChoice("declined");
      }
    };
    update();
    window.addEventListener("taish:privacy", update);
    return () => window.removeEventListener("taish:privacy", update);
  }, []);
  return choice;
}
export function OptionalIntegrations({
  domain,
  adSenseId,
}: {
  domain?: string;
  adSenseId?: string;
}) {
  const choice = useConsent();
  const path = usePathname();
  const privatePage = isPrivatePage(path);
  useEffect(() => {
    if (choice !== "granted" || privatePage || !domain || window.plausible)
      return;
    const queue: unknown[][] = [];
    const stub = (
      name: string,
      options: { props: Record<string, string | number> },
    ) => {
      queue.push([name, options]);
    };
    window.plausible = Object.assign(stub, { q: queue });
  }, [choice, privatePage, domain]);
  if (choice !== "granted" || privatePage) return null;
  return (
    <>
      {domain && (
        <Script
          id="taish-plausible"
          strategy="afterInteractive"
          data-domain={domain}
          src="https://plausible.io/js/script.js"
          onReady={() => {
            window.dispatchEvent(new Event("taish:analytics-ready"));
          }}
        />
      )}
      {adSenseId && /^ca-pub-\d+$/.test(adSenseId) && (
        <Script
          id="taish-adsense"
          strategy="afterInteractive"
          src={
            "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
            encodeURIComponent(adSenseId)
          }
          crossOrigin="anonymous"
        />
      )}
    </>
  );
}
/** Asks once, until the visitor picks. The choice can be changed on /privacy. */
export function CookieBanner() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      try {
        setOpen(!localStorage.getItem(KEY));
      } catch {
        // Storage is blocked, so an answer could not be remembered.
        setOpen(false);
      }
    };
    update();
    window.addEventListener("taish:privacy", update);
    return () => window.removeEventListener("taish:privacy", update);
  }, []);
  if (!open || isPrivatePage(path) || path?.startsWith("/embed")) return null;
  const button =
    "min-h-11 flex-1 rounded-lg border border-foreground/30 px-4 text-sm font-semibold text-foreground hover:bg-muted sm:flex-none";
  return (
    <section
      aria-label="Cookie choice"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card shadow-lg"
    >
      <div className="container-site flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-foreground">
          We use Google Analytics cookies to see which pages help players. See our{" "}
          <Link href="/privacy" className="underline">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex gap-2">
          <button type="button" className={button} onClick={() => saveChoice("declined")}>
            Decline
          </button>
          <button type="button" className={button} onClick={() => saveChoice("granted")}>
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

export function PrivacyControls() {
  const choice = useConsent();
  const change = (value: "granted" | "declined") => {
    saveChoice(value);
    window.location.reload();
  };
  return (
    <section
      className="rounded-xl border border-border bg-card p-5 space-y-4"
      aria-labelledby="privacy-controls-title"
    >
      <h2 id="privacy-controls-title" className="text-2xl font-bold">
        Optional service choices
      </h2>
      <p>
        {choice === "granted"
          ? "You have allowed optional services in this browser."
          : "You have not allowed optional services in this browser."}{" "}
        Allowing them turns on Google Analytics cookies and permits configured
        Plausible and Google AdSense scripts to load on public pages. Keeping
        them off turns Google Analytics cookies off. Required storage and
        security requests continue.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => change("declined")}
          className="min-h-11 rounded-xl border border-border px-4 font-semibold"
        >
          Keep optional services off
        </button>
        <button
          type="button"
          onClick={() => change("granted")}
          className="min-h-11 rounded-xl border border-border px-4 font-semibold"
        >
          Allow optional services
        </button>
      </div>
      <p className="text-sm text-muted-foreground">
        Changing this choice reloads the page. It does not delete cookies or
        data already held by third parties; browser settings provide those
        controls.
      </p>
    </section>
  );
}
