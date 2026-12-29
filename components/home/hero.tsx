"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { services } from "@/lib/services";
import { ServiceArt } from "@/components/art";
import { Photo } from "@/components/art/photo";
import { PillLink } from "@/components/pill-link";

const ease = [0.22, 1, 0.36, 1] as const;
const HEADLINE = "Websites, apps and marketing from one team";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headlineX = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const introX = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "30%"]);

  return (
    <section ref={ref} className="overflow-x-clip pb-20 pt-10 lg:pb-28 lg:pt-14">
      <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <motion.div style={{ x: headlineX }} className="lg:max-w-[62rem]">
          <h1 className="rise text-[clamp(2.75rem,4.7vw,5rem)] font-bold leading-[0.98]">
            {HEADLINE.split(" ").map((word, i) => (
              <span key={i}>
                <span className="mask">
                  <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
        </motion.div>
        <motion.div style={{ x: introX }} className="max-w-sm shrink-0 lg:max-w-xs lg:pb-2">
          <p className="text-lg leading-relaxed text-pine-soft">
            We design it, build it and bring people to it. You deal with the same
            people from the first call onwards.
          </p>
          <PillLink href="/contact" className="mt-6">
            Get a quote
          </PillLink>
        </motion.div>
      </div>
      <ShapeBand />
    </section>
  );
}

/** Five soft shapes. One opens to show its service while the rest wait as pills. */
function ShapeBand() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const playing = !paused && !hovered && inView && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % services.length), 5200);
    return () => clearTimeout(timer);
  }, [playing, active]);

  return (
    <div ref={ref} className="shell mt-10 lg:mt-14">
      <ul
        className="flex h-[41rem] flex-col gap-3 lg:h-[clamp(24rem,54vh,36rem)] lg:flex-row lg:gap-4"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {services.map((service, i) => (
          <Shape
            key={service.slug}
            service={service}
            open={i === active}
            onOpen={() => {
              setActive(i);
              setPaused(true);
            }}
          />
        ))}
      </ul>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="mt-4 inline-flex items-center gap-2 rounded-full py-2 pr-3 text-sm font-medium text-pine-soft hover:text-pine"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? "Play slideshow" : "Pause slideshow"}
        </button>
      )}
    </div>
  );
}

function Shape({
  service,
  open,
  onOpen,
}: {
  service: (typeof services)[number];
  open: boolean;
  onOpen: () => void;
}) {
  const { slug, name, icon: Icon, tone, photo } = service;

  return (
    <motion.li
      className={`relative min-h-14 min-w-0 basis-0 overflow-hidden lg:min-w-24 ${tone}`}
      initial={false}
      animate={{ flexGrow: open ? 9 : 1, borderRadius: open ? 40 : 72 }}
      transition={{ duration: 0.9, ease }}
    >
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <Photo src={photo} eager sizes="(min-width: 1024px) 40vw, 100vw" />
      </motion.div>

      {open ? (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className="absolute inset-x-0 bottom-16 top-0 lg:bottom-12">
            <ServiceArt slug={slug} />
          </div>
          <Link
            href={`/services/${slug}`}
            className="group absolute bottom-3 left-3 flex items-center gap-4 rounded-full bg-white py-1.5 pl-5 pr-1.5 font-medium lg:bottom-5 lg:left-5"
          >
            {name}
            <span className="grid size-10 place-items-center rounded-full bg-pine text-white">
              <ArrowUpRight
                aria-hidden
                className="size-5 transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </Link>
        </motion.div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          className="absolute inset-0 rounded-[inherit] focus-visible:-outline-offset-4"
        >
          <span className="absolute bottom-1/2 left-1.5 flex translate-y-1/2 items-center gap-3 rounded-full bg-white p-1 pr-5 font-medium lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:p-0">
            <span className="grid size-9 place-items-center rounded-full lg:size-14">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="whitespace-nowrap lg:sr-only">{name}</span>
          </span>
        </button>
      )}
    </motion.li>
  );
}
