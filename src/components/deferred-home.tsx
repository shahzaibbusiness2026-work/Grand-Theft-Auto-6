"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Character } from "@/lib/data";
const Cast = dynamic(
  () => import("./protagonists-showcase").then((m) => m.ProtagonistsShowcase),
  { ssr: false },
);
export function DeferredHome({
  characters,
}: {
  characters?: Character[];
}) {
  const node = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!node.current) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={node}>
      {visible ? (
        <Cast characters={characters} />
      ) : (
        <p className="container-site py-8">
          <Link href="/characters" className="underline">
            Explore character profiles
          </Link>
        </p>
      )}
    </div>
  );
}
