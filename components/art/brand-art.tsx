"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const slow = { duration: 7, repeat: Infinity, ease: "easeInOut" as const };

/** A brand sheet: a mark that rearranges itself, its colours and its type. */
export function BrandArt() {
  return (
    <div className="art" aria-hidden>
      <motion.div
        className="art-stage grid place-items-center"
        initial={{ scale: 0.94 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.9, ease }}
      >
        <div className="grid h-[33em] w-[37em] grid-cols-[1.5fr_1fr] grid-rows-[1.45fr_1fr] gap-[1em]">
          <div className="grid place-items-center rounded-[2.4em] bg-white">
            <svg viewBox="0 0 120 120" className="w-[13em]">
              <motion.rect
                x="8" y="8" width="48" height="48" fill="#12382f"
                animate={{ rx: [24, 6, 24] }}
                transition={slow}
              />
              <motion.rect
                x="64" y="8" width="48" height="48" fill="#f7c53b"
                animate={{ rx: [6, 24, 6] }}
                transition={slow}
              />
              <motion.rect
                x="8" y="64" width="48" height="48" fill="#cdbff4"
                animate={{ rx: [6, 24, 6] }}
                transition={slow}
              />
              <path d="M64 64 h48 v0 a48 48 0 0 1 -48 48 z" fill="#12382f" />
            </svg>
          </div>
          <div className="flex flex-col justify-between rounded-[2.4em] bg-pine p-[1.5em] text-white">
            <span className="font-display text-[7em] font-bold leading-[0.8] tracking-[-0.06em]">Aa</span>
            <span className="leading-[1.6]">
              Funnel Display
              <br />
              Bold, 700
            </span>
          </div>
          <div className="flex overflow-hidden rounded-[2.4em]">
            {["bg-marigold", "bg-lilac", "bg-pine", "bg-blush"].map((tone, i) => (
              <motion.span
                key={tone}
                className={`basis-0 ${tone}`}
                animate={{ flexGrow: [i === 0 ? 3 : 1, i === 1 ? 3 : 1, i === 3 ? 3 : 1, i === 0 ? 3 : 1] }}
                transition={slow}
              />
            ))}
          </div>
          <div className="grid place-items-center rounded-full bg-marigold">
            <span className="font-display text-[2.6em] font-bold tracking-[-0.05em]">form</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
