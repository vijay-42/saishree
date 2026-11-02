"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Heading text fades up gently when it scrolls into view.
 * Wrap the *contents* of a heading so the heading element and its text stay
 * in the HTML for search engines and screen readers.
 */
export function MaskReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <m.span
      className="block"
      data-reveal=""
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.span>
  );
}
