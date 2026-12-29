"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { MapPin, Phone, Search } from "lucide-react";
import { Photo } from "./photo";

const query = "coffee near me";

/** A local search being typed, with the client's listing arriving on top. */
export function MarketingArt() {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(query.length);

  useEffect(() => {
    if (reduced) return;
    // Type the query, then hold it before starting over.
    const timer = setTimeout(
      () => setTyped((n) => (n >= query.length ? 0 : n + 1)),
      typed === query.length ? 5500 : 95,
    );
    return () => clearTimeout(timer);
  }, [typed, reduced]);

  const done = reduced || typed === query.length;

  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="w-[min(36em,88cqw)]">
          <div className="flex h-[4em] items-center gap-[1em] rounded-full bg-white px-[1.5em] shadow-[0_1.5em_3em_-1.5em_rgb(18_56_47/0.45)]">
            <Search className="size-[1.5em]" />
            <span className="text-[1.5em]">
              {reduced ? query : query.slice(0, typed)}
              <span className="ml-[0.1em] inline-block h-[1.1em] w-[0.1em] translate-y-[0.2em] bg-pine" />
            </span>
          </div>

          <motion.div
            className="mt-[1.4em] overflow-hidden rounded-[2em] bg-pine text-white"
            initial={false}
            animate={{ opacity: done ? 1 : 0, y: done ? "0em" : "3em" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex">
              <div className="flex-1 p-[1.8em]">
                <p className="font-display text-[1.9em] font-semibold tracking-tight">Corner Roast</p>
                <p className="mt-[0.4em] text-white/75">Coffee shop, open until 7 pm</p>
                <div className="mt-[1.6em] flex gap-[0.7em]">
                  <span className="flex items-center gap-[0.5em] rounded-full bg-marigold px-[1.1em] py-[0.6em] font-medium text-pine">
                    <MapPin className="size-[1.2em]" /> Directions
                  </span>
                  <span className="flex items-center gap-[0.5em] rounded-full bg-white/15 px-[1.1em] py-[0.6em] font-medium">
                    <Phone className="size-[1.2em]" /> Call
                  </span>
                </div>
              </div>
              <div className="relative w-[12em]">
                <Photo src="/images/lattes.jpg" />
              </div>
            </div>
          </motion.div>

          {[0, 1].map((row) => (
            <div
              key={row}
              className="mt-[1em] flex items-center gap-[1.2em] rounded-[1.8em] bg-white/55 p-[1.4em]"
            >
              <span className="size-[2.6em] rounded-full bg-pine/15" />
              <span className="flex-1 space-y-[0.6em]">
                <span className={`block h-[0.8em] rounded-full bg-pine/25 ${row ? "w-[38%]" : "w-[52%]"}`} />
                <span className={`block h-[0.7em] rounded-full bg-pine/15 ${row ? "w-[60%]" : "w-[74%]"}`} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
