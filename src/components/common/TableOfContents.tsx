"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky "On this page" list that highlights the section currently being read. */
export function TableOfContents({ title, items }: { title: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    items.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-32">
      <p className="text-[0.72rem] font-caps uppercase tracking-[0.22em] text-gold-ink">{title}</p>
      <ol className="relative mt-5 space-y-3 border-l border-line pl-5 text-sm">
        {items.map((t) => {
          const on = active === t.id;
          return (
            <li key={t.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[21px] top-0 h-full w-px bg-gold transition-transform duration-500 ease-luxe",
                  on ? "scale-y-100" : "scale-y-0",
                )}
              />
              <a
                href={`#${t.id}`}
                aria-current={on ? "location" : undefined}
                className={cn("block transition-colors duration-300", on ? "text-navy" : "text-muted hover:text-navy")}
              >
                {t.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
