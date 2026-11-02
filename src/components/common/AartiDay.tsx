"use client";

import { m } from "framer-motion";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

/** Approximate times — the same values as the table on the travel guide. */
const AARTIS = [
  { name: "Kakad Aarti", minutes: 4 * 60 + 30, label: "~4:30 AM" },
  { name: "Madhyan Aarti", minutes: 12 * 60, label: "~12:00 noon" },
  { name: "Dhoop Aarti", minutes: 18 * 60 + 30, label: "At sunset" },
  { name: "Shej Aarti", minutes: 22 * 60 + 15, label: "~10:00–10:30 PM" },
];
const START = 4 * 60; // 4:00 AM
const END = 23 * 60; // 11:00 PM
const pct = (min: number) => ((Math.min(Math.max(min, START), END) - START) / (END - START)) * 100;

/** Minutes since midnight in Shirdi (IST), re-read every 30 s. */
const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 30_000);
  return () => clearInterval(t);
};
const istMinutes = () => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const mi = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + mi;
};

const fmtClock = (min: number) => {
  const h = Math.floor(min / 60);
  const mm = String(min % 60).padStart(2, "0");
  return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "AM" : "PM"}`;
};
const fmtIn = (diff: number) => {
  const h = Math.floor(diff / 60);
  const mi = diff % 60;
  return h > 0 ? `${h} h ${mi} min` : `${mi} min`;
};

/** Next aarti from now (IST), with minutes until it starts. `null` before hydration. */
export function useNextAarti() {
  const now = useSyncExternalStore(subscribe, istMinutes, () => -1);
  if (now < 0) return null;
  const next = AARTIS.find((a) => a.minutes > now) ?? AARTIS[0];
  return { name: next.name, inText: fmtIn((next.minutes - now + 1440) % 1440) };
}

/**
 * A day in Shirdi: the four daily aartis on a dawn-to-night bar, with the
 * current Shirdi time and a countdown to the next aarti. Clearly approximate.
 */
export function AartiDay() {
  const now = useSyncExternalStore(subscribe, istMinutes, () => -1);
  const known = now >= 0;
  const next = known ? (AARTIS.find((a) => a.minutes > now) ?? AARTIS[0]) : null;
  const diff = next && known ? (next.minutes - now + 1440) % 1440 : 0;

  return (
    <div className="not-prose my-10 border border-line bg-surface p-6 md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[0.66rem] font-caps uppercase tracking-[0.22em] text-gold-ink">A day of aartis in Shirdi</p>
          <p aria-live="polite" className="mt-2 font-serif text-2xl text-navy [font-variant-numeric:lining-nums] md:text-3xl">
            {next ? (
              <>
                Next: {next.name}{" "}
                <span className="text-gold-ink">in about {fmtIn(diff)}</span>
              </>
            ) : (
              "Daily aarti schedule"
            )}
          </p>
        </div>
        {known && (
          <p className="text-sm text-muted">
            Shirdi time now: <span className="font-semibold text-navy [font-variant-numeric:tabular-nums]">{fmtClock(now)}</span>
          </p>
        )}
      </div>

      {/* Dawn → day → dusk → night */}
      <div className="relative mt-14 mb-16">
        <div
          aria-hidden="true"
          className="h-2 w-full rounded-full"
          style={{ background: "linear-gradient(90deg,#2b3a4f 0%,#d9a46b 8%,#f3e3b5 25%,#fbf3da 50%,#f0cf8f 70%,#c9764e 79%,#3a3550 86%,#16203a 100%)" }}
        />
        <ol aria-label="Daily aartis (approximate times)">
          {AARTIS.map((a, i) => {
            const isNext = next?.name === a.name;
            return (
              <li key={a.name} className="absolute top-1 -translate-x-1/2" style={{ left: `${pct(a.minutes)}%` }}>
                <m.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i, type: "spring", stiffness: 300, damping: 18 }}
                  className={cn(
                    "absolute left-1/2 top-0 block size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface",
                    isNext ? "bg-navy ring-4 ring-gold/40" : "bg-gold",
                  )}
                />
                <span
                  className={cn(
                    "absolute top-4 w-24 text-[0.68rem] leading-tight md:w-28 md:text-xs",
                    i === 0 ? "-left-2 text-left" : i === AARTIS.length - 1 ? "-right-2 text-right" : "left-1/2 -translate-x-1/2 text-center",
                    i % 2 === 1 && "max-md:top-auto max-md:bottom-3",
                    isNext ? "font-semibold text-navy" : "text-muted",
                  )}
                >
                  {a.name}
                  <span className="block text-[0.66rem] text-gold-ink">{a.label}</span>
                </span>
              </li>
            );
          })}
        </ol>
        {known && now >= START && now <= END && (
          <span aria-hidden="true" className="absolute top-1 -translate-x-1/2" style={{ left: `${pct(now)}%` }}>
            <span className="ping-soft absolute left-1/2 top-0 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy/30" />
            <span className="absolute left-1/2 top-0 h-7 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-navy" />
          </span>
        )}
      </div>

      <p className="text-xs leading-5 text-muted">
        Approximate times; Dhoop Aarti follows sunset and timings change with the season and on festival days. Please confirm
        with the{" "}
        <a href="https://www.sai.org.in/" target="_blank" rel="noopener noreferrer" className="text-navy underline decoration-gold underline-offset-4">
          Shri Saibaba Sansthan Trust
        </a>
        .
      </p>
    </div>
  );
}
