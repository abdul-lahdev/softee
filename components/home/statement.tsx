"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Photo } from "@/components/art/photo";

/** A sentence with photo capsules that fill in as you scroll through it. */
export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });

  return (
    <section ref={ref} className="rounded-panel bg-mist py-24 lg:rounded-[4rem] lg:py-36">
      <div className="shell">
        <p className="max-w-[72rem] font-display text-[clamp(1.75rem,3.9vw,3.75rem)] font-semibold leading-[1.22] tracking-[-0.03em]">
          Many businesses hire one company for the website,
          <Capsule progress={scrollYProgress} from={0} src="/images/studio.jpg" />
          another for the app,
          <Capsule progress={scrollYProgress} from={0.25} src="/images/bike.jpg" />
          and a third for the posts and ads. Nothing matches, and nobody owns the
          result. Here, the people who design it work with the people who build it
          <Capsule progress={scrollYProgress} from={0.5} src="/images/coffee-hands.jpg" />
          and the people who promote it.
        </p>
      </div>
    </section>
  );
}

function Capsule({
  progress,
  from,
  src,
}: {
  progress: MotionValue<number>;
  from: number;
  src: string;
}) {
  const reduced = useReducedMotion();
  // The capsule keeps its width, so the paragraph never re-wraps while scrolling.
  const hidden = useTransform(progress, [from, from + 0.5], [reduced ? 0 : 100, 0]);
  const clipPath = useMotionTemplate`inset(0 ${hidden}% 0 0 round 99px)`;

  return (
    <span className="relative mx-[0.22em] inline-block h-[0.85em] w-[2.3em] overflow-hidden rounded-full bg-lilac align-[-0.1em]">
      <motion.span style={{ clipPath }} className="absolute inset-0">
        <Photo src={src} sizes="180px" />
      </motion.span>
    </span>
  );
}
