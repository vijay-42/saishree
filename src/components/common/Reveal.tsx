"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Subtle fade-up when content scrolls into view. Never use on above-the-fold/LCP content. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </m.div>
  );
}

/**
 * Image "curtain" reveal: a navy panel wipes away while the photo
 * settles from a slight zoom.
 */
export function ImageReveal({
  children,
  className,
  direction = "left",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right" | "up";
  delay?: number;
}) {
  const hidden = { left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)", up: "inset(100% 0 0 0)" }[direction];
  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={viewport}
      transition={{ duration: 0.9, delay, ease }}
    >
      <m.div
        className="h-full w-full"
        data-reveal=""
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1.2, delay, ease }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

/** Children marked with <StaggerItem> animate in one after another. */
export function Stagger({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const Tag = m[as];
  return (
    <Tag className={className} data-reveal="" initial="hidden" whileInView="show" viewport={viewport} variants={group}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Tag = m[as];
  return (
    <Tag className={className} data-reveal="" variants={item}>
      {children}
    </Tag>
  );
}
