"use client";

import { m, useScroll, useSpring } from "framer-motion";

/** Thin gold bar at the top of the window showing reading progress on long articles. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <m.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gold" />;
}
