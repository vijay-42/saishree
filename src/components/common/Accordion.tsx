"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = { question: string; answer: string };

/**
 * Accessible accordion (WAI-ARIA pattern). Answers stay in the HTML when
 * collapsed so search engines and AI crawlers can read them.
 */
export function Accordion({ items, headingLevel = 3 }: { items: AccordionItem[]; headingLevel?: 2 | 3 }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const Heading = `h${headingLevel}` as "h2" | "h3";

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const open = openIndex === i;
        const buttonId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.question} className="border-b border-line">
            <Heading className="font-sans text-base font-normal tracking-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-xl text-navy md:text-2xl"
              >
                <span>{item.question}</span>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className={cn("size-6 shrink-0 text-gold transition-transform duration-300", open && "rotate-45")}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-luxe",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pr-10 text-[1rem] leading-8 text-ink/80">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
