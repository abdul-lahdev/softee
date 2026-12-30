"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Photo } from "@/components/art/photo";
import { PillLink } from "@/components/pill-link";
import { QuoteForm } from "@/components/quote-form";

const HEADLINE = "Custom web development, CMS, CRM & AI-ready digital solutions";

/** Copy comes first in the markup, so phones and crawlers read it before the form. */
export function Hero() {
  return (
    <section id="hero" className="overflow-x-clip pb-20 pt-10 lg:pb-28 lg:pt-8">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14 xl:gap-20">
        <div className="flex flex-col lg:order-2 lg:py-3">
          <h1 className="rise text-[clamp(2.5rem,4vw,4.25rem)] font-bold leading-none">
            {HEADLINE.split(" ").map((word, i) => (
              <span key={i}>
                <span className="mask">
                  <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pine-soft">
            We design, build, and scale custom websites, CMS/CRM platforms, LMS portals,
            and brand identities tailored to grow your business.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <PillLink href="#quote">Get a free quote</PillLink>
            <a href="#case-studies" className="border-b-2 border-pine pb-0.5 font-medium">
              Explore our work
            </a>
          </div>
          <ShapeRow />
        </div>

        <div
          id="quote"
          className="scroll-mt-28 self-start rounded-panel bg-lilac p-3 lg:order-1 lg:rounded-tl-[6rem] lg:pt-9"
        >
          <p className="px-6 pb-5 pt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:px-8 lg:pl-14 lg:pt-0">
            Tell us about your project
          </p>
          <QuoteForm compact />
        </div>
      </div>
    </section>
  );
}

/** Photo shapes that trade widths as the page scrolls. */
function ShapeRow() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const shrink = useTransform(scrollY, [0, 600], [4.2, reduced ? 4.2 : 1.3]);
  const grow = useTransform(scrollY, [0, 600], [1.3, reduced ? 1.3 : 4.2]);

  return (
    <div aria-hidden className="mt-10 flex h-40 gap-3 lg:h-auto lg:min-h-36 lg:flex-1 lg:gap-4">
      <motion.div style={{ flexGrow: shrink }} className="relative min-w-0 basis-0 overflow-hidden rounded-full bg-mist">
        <Photo src="/images/studio.jpg" eager sizes="(min-width: 1024px) 34vw, 70vw" />
      </motion.div>
      <motion.div
        className="w-14 shrink-0 rounded-full bg-marigold lg:w-20"
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        style={{ flexGrow: grow }}
        className="relative min-w-0 basis-0 overflow-hidden rounded-t-[10rem] rounded-b-[2rem] bg-mist"
      >
        <Photo src="/images/coffee-hands.jpg" eager sizes="(min-width: 1024px) 34vw, 70vw" />
      </motion.div>
      <div className="aspect-square h-20 shrink-0 self-end rounded-full bg-sky max-sm:hidden lg:h-24" />
    </div>
  );
}
