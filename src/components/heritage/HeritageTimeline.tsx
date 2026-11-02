"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

/** Facts only — each entry is documented on the Heritage page and its sources. */
const milestones = [
  {
    when: "Mid-1800s",
    title: "A young fakir arrives",
    text: "Sai Baba is first seen in Shirdi as a young ascetic beneath a neem tree — the place now known as Gurusthan.",
  },
  {
    when: "His early years",
    title: "Bayajabai’s daily search",
    text: "Bayajabai Kote walks into the woods each day with a basket of bread and vegetables, searching until she finds him and lovingly feeds him (Shri Sai Satcharitra, Chapter 8).",
  },
  {
    when: "The years that follow",
    title: "Tatya, a son of the house",
    text: "Her son, Tatya Kote Patil, becomes one of Baba’s closest companions. Baba remembers Bayajabai’s service until his Mahasamadhi and cares for Tatya in return.",
  },
  {
    when: "15 October 1918",
    title: "Mahasamadhi",
    text: "Sai Baba takes Mahasamadhi in Shirdi on Vijayadashami. His Samadhi Mandir today welcomes devotees from around the world.",
  },
  {
    when: "Today",
    title: "Sai Shree Hotel",
    text: "On the road that carries Bayajabai Kote’s name, Sai Shree Hotel welcomes guests in the spirit of her selfless hospitality.",
  },
];

export function HeritageTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative mt-16 md:mt-20">
      {/* Track + animated gold progress line */}
      <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-ivory/15 md:left-1/2" />
      <m.span aria-hidden="true" style={{ scaleY }} className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gold md:left-1/2" />

      {milestones.map((ms, i) => {
        const right = i % 2 === 1;
        return (
          <li key={ms.title} className="relative grid pb-14 pl-12 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
            <m.span
              aria-hidden="true"
              className="absolute left-0 top-1.5 size-[15px] rounded-full border border-gold bg-navy md:left-1/2 md:-translate-x-1/2"
              initial={{ scale: 0.6, backgroundColor: "#132a4a" }}
              whileInView={{ scale: 1, backgroundColor: "#c5a46d" }}
              viewport={{ margin: "0px 0px -45% 0px", once: true }}
              transition={{ duration: 0.6 }}
            />
            <m.div
              data-reveal=""
              className={right ? "md:col-start-2" : "md:pr-4 md:text-right"}
              initial={{ opacity: 0, x: right ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-caps text-[0.72rem] uppercase tracking-[0.22em] text-gold-soft">{ms.when}</p>
              <h3 className="mt-3 font-serif text-3xl text-ivory">{ms.title}</h3>
              <p className="mt-3 text-[0.98rem] leading-7 text-ivory/75">{ms.text}</p>
            </m.div>
          </li>
        );
      })}
    </ol>
  );
}
