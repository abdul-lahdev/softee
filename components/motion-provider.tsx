"use client";

import { MotionConfig } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ReactLenis } from "lenis/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {!reduced && (
        <ReactLenis root options={{ lerp: 0.12, anchors: true }} />
      )}
      {children}
    </MotionConfig>
  );
}
