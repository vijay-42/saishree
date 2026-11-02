"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useNextAarti } from "./AartiDay";

/** One-line "next aarti" indicator for the header strip. Times are approximate. */
export function NextAarti({ className }: { className?: string }) {
  const next = useNextAarti();
  return (
    <Link
      href="/shirdi-travel-guide#aarti"
      title="Approximate times. See the full aarti schedule"
      className={cn("inline-flex items-center gap-2 transition-colors", className)}
    >
      <span aria-hidden="true" className="relative flex size-2">
        <span className="ping-soft absolute inset-0 rounded-full bg-gold/60" />
        <span className="relative size-2 rounded-full bg-gold" />
      </span>
      {next ? (
        <span>
          Next aarti: {next.name} <span className="opacity-75">in about {next.inText}</span>
        </span>
      ) : (
        <span>Daily aarti times</span>
      )}
    </Link>
  );
}
