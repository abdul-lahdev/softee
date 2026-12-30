"use client";

import { motion } from "motion/react";
import { GripVertical, Image as ImageIcon, MapPin, Type } from "lucide-react";
import { Photo } from "./photo";

const blocks = [
  { icon: ImageIcon, label: "Cover photo" },
  { icon: Type, label: "Trip title" },
  { icon: MapPin, label: "Route and dates" },
];

const loop = { duration: 8, times: [0, 0.3, 0.42, 0.85, 1], repeat: Infinity, ease: "easeInOut" as const };

/** An editor on the left. Swapping two blocks also swaps them on the page. */
export function CmsArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage flex items-center justify-center gap-[1.6em]">
        <div className="w-[15em] shrink-0 rounded-[1.8em] bg-white p-[1.3em] shadow-[0_2em_4em_-1.8em_rgb(18_56_47/0.45)]">
          <p className="font-display text-[1.5em] font-semibold tracking-tight">Edit trip</p>
          <div className="mt-[1.1em] space-y-[0.8em]">
            {blocks.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                className={`relative flex h-[3.6em] items-center gap-[0.7em] rounded-[1.1em] px-[0.8em] font-medium ${i === 1 ? "z-10 bg-marigold" : "bg-mist"}`}
                animate={
                  i === 0
                    ? undefined
                    : { y: i === 1 ? ["0em", "0em", "4.4em", "4.4em", "0em"] : ["0em", "0em", "-4.4em", "-4.4em", "0em"] }
                }
                transition={loop}
              >
                <GripVertical className="size-[1.1em] opacity-50" />
                <Icon className="size-[1.2em]" />
                {label}
              </motion.div>
            ))}
          </div>
          <div className="mt-[1.3em] flex items-center justify-between">
            <span className="text-pine-soft">Saved</span>
            <span className="rounded-full bg-pine px-[1.3em] py-[0.6em] font-medium text-white">Publish</span>
          </div>
        </div>

        <div className="h-[32em] w-[19em] shrink-0 overflow-hidden rounded-[1.8em] bg-white shadow-[0_2em_4em_-1.8em_rgb(18_56_47/0.45)]">
          <div className="relative h-[15em]">
            <Photo src="/images/bike.jpg" />
          </div>
          <div className="relative p-[1.4em]">
            <motion.p
              className="flex h-[2.6em] items-center font-display text-[2em] font-semibold leading-[1.02] tracking-tight"
              animate={{ y: ["0em", "0em", "2.2em", "2.2em", "0em"] }}
              transition={loop}
            >
              Lakes by bike
            </motion.p>
            <motion.div
              className="flex h-[4.4em] items-center gap-[0.6em]"
              animate={{ y: ["0em", "0em", "-5.2em", "-5.2em", "0em"] }}
              transition={loop}
            >
              <span className="rounded-full bg-lilac px-[1em] py-[0.5em]">4 days</span>
              <span className="rounded-full bg-mist px-[1em] py-[0.5em]">From May</span>
            </motion.div>
            <div className="mt-[0.4em] rounded-full bg-pine py-[0.9em] text-center font-semibold text-white">
              Ask about this trip
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
