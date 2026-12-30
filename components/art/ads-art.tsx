"use client";

import { motion } from "motion/react";
import { MousePointerClick } from "lucide-react";
import { Photo } from "./photo";

const ease = [0.22, 1, 0.36, 1] as const;
const weeks = [28, 40, 36, 58, 72, 94];

/** An ad next to the enquiries it brought in, week by week. */
export function AdsArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage flex items-center justify-center gap-[1.4em]">
        <div className="w-[17em] shrink-0 rounded-[1.8em] bg-white p-[1em]">
          <div className="relative h-[15em] overflow-hidden rounded-[1.2em] bg-mist">
            <Photo src="/images/armchair.jpg" />
          </div>
          <p className="mt-[0.8em] font-display text-[1.5em] font-semibold leading-tight tracking-tight">
            The reading chair is back
          </p>
          <p className="mt-[0.3em] text-pine-soft">Sponsored</p>
          <div className="mt-[0.9em] flex items-center justify-center gap-[0.6em] rounded-full bg-marigold py-[0.8em] font-semibold">
            <MousePointerClick className="size-[1.2em]" /> Shop now
          </div>
        </div>
        <div className="flex h-[25em] w-[19em] shrink-0 flex-col rounded-[1.8em] bg-pine p-[1.4em] text-white">
          <p className="font-display text-[1.5em] font-semibold tracking-tight">Enquiries</p>
          <p className="text-white/75">Six weeks of ads</p>
          <div className="mt-auto flex h-[15em] items-end gap-[0.6em]">
            {weeks.map((height, i) => (
              <motion.span
                key={i}
                className={`flex-1 origin-bottom rounded-full ${i === weeks.length - 1 ? "bg-marigold" : "bg-lilac"}`}
                style={{ height: `${height}%` }}
                initial={{ scaleY: 0.1 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.09, ease }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
