"use client";

import { motion } from "motion/react";
import { Check, Play } from "lucide-react";
import { Photo } from "./photo";

const lessons = ["Clay and tools", "Centring", "Pulling walls", "Glazing"];

/** A course player: lessons tick off while the progress bar fills. */
export function LmsArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="relative w-[34em]">
          <div className="relative h-[19em] overflow-hidden rounded-[2em] bg-pine shadow-[0_2em_4em_-1.8em_rgb(18_56_47/0.5)]">
            <Photo src="/images/pottery.jpg" />
            <span className="absolute left-1/2 top-[42%] grid size-[4.6em] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white">
              <Play className="size-[1.8em] fill-pine" />
            </span>
          </div>
          <div className="relative mx-[1.8em] -mt-[4.5em] rounded-[1.8em] bg-white p-[1.5em] shadow-[0_2em_4em_-1.8em_rgb(18_56_47/0.5)]">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-[1.7em] font-semibold tracking-tight">Pottery for beginners</p>
              <span className="text-pine-soft">4 lessons</span>
            </div>
            <div className="mt-[0.9em] h-[0.7em] overflow-hidden rounded-full bg-mist">
              <motion.div
                className="h-full origin-left rounded-full bg-pine"
                animate={{ scaleX: [0.06, 0.25, 0.5, 0.75, 1, 1, 0.06] }}
                transition={{ duration: 9, times: [0, 0.14, 0.32, 0.5, 0.68, 0.94, 1], repeat: Infinity }}
              />
            </div>
            <ul className="mt-[1.1em] grid grid-cols-2 gap-[0.8em]">
              {lessons.map((lesson, i) => {
                const at = 0.14 + i * 0.18;
                return (
                  <li key={lesson} className="flex items-center gap-[0.7em] rounded-full bg-mist p-[0.5em] font-medium">
                    <span className="relative grid size-[2em] place-items-center rounded-full bg-white">
                      <motion.span
                        className="absolute inset-0 grid place-items-center rounded-full bg-marigold"
                        animate={{ scale: [0, 0, 1, 1, 0] }}
                        transition={{ duration: 9, times: [0, at - 0.03, at, 0.94, 1], repeat: Infinity }}
                      >
                        <Check className="size-[1.1em]" strokeWidth={3} />
                      </motion.span>
                    </span>
                    {lesson}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
