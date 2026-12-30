"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";

/** Appears after the first screen. The ring fills as the page is read. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.8));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          // Lenis is off when the visitor prefers reduced motion, so jump instead.
          onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0))}
          className="group fixed bottom-5 right-5 z-40 grid size-14 cursor-pointer place-items-center rounded-full bg-white text-pine shadow-[0_0.75rem_2rem_-0.5rem_rgb(12_42_35/0.45)] lg:bottom-8 lg:right-8"
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 56 56" aria-hidden className="absolute inset-0 -rotate-90">
            <motion.circle
              cx="28"
              cy="28"
              r="25.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <span className="grid size-10 place-items-center rounded-full bg-marigold">
            <ArrowUp
              aria-hidden
              className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
