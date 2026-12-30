"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useInView } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { ServiceArt } from "@/components/art";
import { Photo } from "@/components/art/photo";
import { RisingHeading } from "@/components/reveal";
import { coreServices, type Service } from "@/lib/services";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Six pills. One opens to show its service while the rest wait. */
export function CoreServices() {
  const ref = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const playing = !paused && !hovered && inView && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % coreServices.length), 5200);
    return () => clearTimeout(timer);
  }, [playing, active]);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  return (
    <section id="core-services" className="pb-28 pt-4 lg:pb-36">
      <div className="shell">
        <RisingHeading
          text="Our core web development services"
          className="max-w-[44rem] text-[clamp(2.25rem,4.4vw,4.25rem)] font-bold leading-[1.02]"
        />
        <div ref={ref} className="mt-10 lg:mt-14">
          <ul
            className="flex h-[48rem] flex-col gap-3 lg:h-[clamp(27rem,68vh,40rem)] lg:flex-row lg:gap-4"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={() => {
              clearTimeout(hoverTimer.current);
              setHovered(false);
            }}
          >
            {coreServices.map((service, i) => (
              <Pill
                key={service.slug}
                service={service}
                open={i === active}
                onOpen={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onHover={() => {
                  // A short wait, so crossing the row does not open every pill.
                  clearTimeout(hoverTimer.current);
                  hoverTimer.current = setTimeout(() => setActive(i), 140);
                }}
              />
            ))}
          </ul>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full py-2 pr-3 text-sm font-medium text-pine-soft hover:text-pine"
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              {paused ? "Play slideshow" : "Pause slideshow"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function Pill({
  service,
  open,
  onOpen,
  onHover,
}: {
  service: Service;
  open: boolean;
  onOpen: () => void;
  onHover: () => void;
}) {
  const { slug, name, line, icon: Icon, tone, photo } = service;

  return (
    <li
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover()}
      className={`relative min-h-14 min-w-0 basis-0 overflow-hidden transition-[flex-grow,border-radius] duration-[900ms] ease-soft motion-reduce:transition-none lg:min-w-20 ${tone} ${open ? "grow-[9] rounded-[40px]" : "grow rounded-[72px]"}`}
    >
      <div className={`absolute inset-0 transition-opacity duration-500 ${open ? "opacity-0" : ""}`}>
        <Photo src={photo} sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>

      {/* Always in the page, so every service can be read and followed by crawlers. */}
      <div
        inert={!open}
        className={`absolute inset-0 flex flex-col ${open ? "opacity-100 transition-opacity delay-300 duration-500" : "opacity-0"}`}
      >
        <div className="relative min-h-0 flex-1">{open && <ServiceArt slug={slug} />}</div>
        <div className="m-3 mt-0 flex flex-col gap-3 rounded-[1.9rem] bg-white p-5 lg:min-w-[30rem] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pl-7">
          <div>
            <h3 className="text-2xl font-semibold leading-tight">{name}</h3>
            <p className="mt-1 text-pine-soft">{line}</p>
          </div>
          <Link
            href={`/services/${slug}`}
            className="group inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full bg-pine px-5 py-3 font-medium text-white lg:self-center"
          >
            Learn more<span className="sr-only"> about {name}</span>
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="absolute inset-0 cursor-pointer rounded-[inherit] focus-visible:-outline-offset-4"
        >
          <span className="absolute bottom-1/2 left-1.5 flex translate-y-1/2 items-center gap-3 rounded-full bg-white p-1 pr-5 font-medium lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:p-0">
            <span className="grid size-9 place-items-center rounded-full lg:size-14">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="whitespace-nowrap lg:sr-only">{name}</span>
          </span>
        </button>
      )}
    </li>
  );
}
