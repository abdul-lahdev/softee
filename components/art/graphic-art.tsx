"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Printed pieces for one imaginary roaster: poster, bag and cards. */
export function GraphicArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="relative h-[34em] w-[38em]">
          <motion.div
            className="absolute left-0 top-0 h-[31em] w-[21em] overflow-hidden rounded-[0.6em] bg-pine text-white shadow-[0_2em_3.5em_-1.5em_rgb(18_56_47/0.55)]"
            initial={{ rotate: 0, y: "4em" }}
            animate={{ rotate: -4, y: "0em" }}
            transition={{ duration: 1, ease }}
          >
            <p className="px-[0.45em] pt-[0.4em] font-display text-[3.7em] font-bold leading-[0.88] tracking-[-0.05em]">
              Slow roast Sunday
            </p>
            <svg viewBox="0 0 210 190" className="absolute inset-x-0 bottom-0 w-full">
              <circle cx="62" cy="128" r="62" fill="#f7c53b" />
              <path d="M124 190 V112 a43 43 0 0 1 86 0 V190 Z" fill="#cdbff4" />
              <motion.circle
                cx="124" cy="62" r="24" fill="#fff"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <motion.div
            className="absolute bottom-0 right-0 h-[25em] w-[15em]"
            initial={{ y: "6em", rotate: 0 }}
            animate={{ y: "0em", rotate: 3 }}
            transition={{ duration: 1, delay: 0.1, ease }}
          >
            <svg viewBox="0 0 150 250" className="h-full w-full drop-shadow-[0_1em_1.4em_rgb(18_56_47/0.35)]">
              <path d="M10 18 H140 L146 44 V236 a10 10 0 0 1 -10 10 H14 a10 10 0 0 1 -10 -10 V44 Z" fill="#f7c53b" />
              <path d="M10 18 H140 L143 32 H7 Z" fill="#dfae22" />
              <rect x="50" y="4" width="50" height="22" rx="5" fill="#12382f" />
              <rect x="22" y="74" width="106" height="140" rx="53" fill="#fff" />
              <circle cx="75" cy="112" r="17" fill="#12382f" />
              <path d="M75 97 c-9 9 9 20 0 30" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <text x="75" y="156" textAnchor="middle" fontSize="17" fontWeight="700" fill="#12382f" style={{ fontFamily: "var(--font-display)" }}>Corner</text>
              <text x="75" y="174" textAnchor="middle" fontSize="17" fontWeight="700" fill="#12382f" style={{ fontFamily: "var(--font-display)" }}>Roast</text>
              <text x="75" y="194" textAnchor="middle" fontSize="9" fill="#12382f">250 g</text>
            </svg>
          </motion.div>

          <motion.div
            className="absolute right-[0.5em] top-[1em] flex h-[7.4em] w-[13em] flex-col justify-between rounded-[0.8em] bg-lilac p-[1.1em]"
            initial={{ x: "5em", rotate: 0 }}
            animate={{ x: "0em", rotate: 7 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <span className="flex gap-[0.4em]">
              <span className="h-[1.6em] w-[0.8em] rounded-full bg-pine" />
              <span className="size-[1.6em] rounded-full bg-white" />
            </span>
            <span className="font-display text-[1.4em] font-semibold leading-none">Corner Roast</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
