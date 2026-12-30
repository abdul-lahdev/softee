"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/art/photo";
import { Reveal, RisingHeading } from "@/components/reveal";
import { stats, tools } from "@/lib/content";
import { site } from "@/lib/site";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const shapes = [
  "bg-marigold rounded-panel lg:rounded-tl-[8rem]",
  "bg-white rounded-full max-sm:rounded-panel",
  "bg-lilac rounded-full max-sm:rounded-panel",
  "bg-sky rounded-panel lg:rounded-br-[8rem]",
];

export function WhoWeAre() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "center 0.6"] });

  return (
    <section
      ref={ref}
      id="about"
      className="overflow-x-clip rounded-panel bg-mist py-20 lg:rounded-[4rem] lg:py-28"
    >
      <div className="shell grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
        <div>
          <RisingHeading
            text="Who we are"
            className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
          />
          <p className="mt-7 font-display text-[clamp(1.4rem,2.1vw,2rem)] font-medium leading-[1.35] tracking-[-0.02em]">
            {site.name} is a software house that builds custom websites,
            <Capsule progress={scrollYProgress} from={0} src="/images/studio.jpg" />
            CMS, CRM and LMS platforms, and the brands around them.
            <Capsule progress={scrollYProgress} from={0.35} src="/images/pottery.jpg" />
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pine-soft">
            Small projects with a fixed scope follow Waterfall: one plan, one price, one
            launch date. Large products that keep changing run on Agile and Scrum, in short
            sprints with something working at the end of each.
          </p>
          <Link href="/about" className="group mt-8 inline-flex items-center gap-2 border-b-2 border-pine pb-1 font-medium">
            More about us
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:gap-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className={`flex min-h-44 flex-col-reverse items-center justify-center p-5 text-center lg:min-h-60 ${shapes[i]}`}
            >
              <dt className="mt-1 leading-snug">{stat.label}</dt>
              <dd className="font-display text-[clamp(2.75rem,5vw,4.75rem)] font-bold leading-none tracking-[-0.05em]">
                <Count to={stat.value} />
                {stat.suffix}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>

      <div className="shell mt-16 lg:mt-20">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-pine/15 pt-8 text-pine-soft">
          <p>We build with</p>
          <ul className="flex flex-wrap gap-x-8 lg:flex-1 lg:justify-between gap-y-2 font-display text-xl font-semibold tracking-tight lg:text-2xl">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The real number is in the markup. It counts up once when scrolled to. */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n));
      },
    });
    return () => controls.complete();
  }, [inView, reduced, to]);

  return <span ref={ref}>{to}</span>;
}

function Capsule({ progress, from, src }: { progress: MotionValue<number>; from: number; src: string }) {
  const reduced = useReducedMotion();
  // The capsule keeps its width, so the paragraph never re-wraps while scrolling.
  const hidden = useTransform(progress, [from, from + 0.5], [reduced ? 0 : 100, 0]);
  const clipPath = useMotionTemplate`inset(0 ${hidden}% 0 0 round 99px)`;

  return (
    <span className="relative mx-[0.25em] inline-block h-[0.95em] w-[2.5em] overflow-hidden rounded-full bg-lilac align-[-0.12em]">
      <motion.span style={{ clipPath }} className="absolute inset-0">
        <Photo src={src} sizes="120px" />
      </motion.span>
    </span>
  );
}
