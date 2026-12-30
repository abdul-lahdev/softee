"use client";

import { motion } from "motion/react";
import { Bot, CalendarCheck } from "lucide-react";

const duration = 9;
const appear = (at: number) => ({
  animate: { opacity: [0, 0, 1, 1, 0], y: ["1.5em", "1.5em", "0em", "0em", "0em"] },
  transition: { duration, times: [0, at, at + 0.05, 0.95, 1], repeat: Infinity },
});

/** A late-night message answered and turned into a booking. */
export function ChatArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="w-[31em] space-y-[1.1em] text-[1.12em]">
          <p className="text-center text-pine-soft">Tonight, 23:41</p>
          <p className="ml-auto w-fit rounded-[1.6em] rounded-br-[0.4em] bg-pine px-[1.4em] py-[1em] text-white">
            Can I still book for tomorrow?
          </p>
          <motion.div className="flex items-end gap-[0.8em]" {...appear(0.1)}>
            <span className="grid size-[3em] shrink-0 place-items-center rounded-full bg-marigold">
              <Bot className="size-[1.6em]" />
            </span>
            <p className="rounded-[1.6em] rounded-bl-[0.4em] bg-white px-[1.4em] py-[1em]">
              Yes. There is a table at 19:30 or at 20:15.
            </p>
          </motion.div>
          <motion.p
            className="ml-auto w-fit rounded-[1.6em] rounded-br-[0.4em] bg-pine px-[1.4em] py-[1em] text-white"
            {...appear(0.28)}
          >
            19:30, for four
          </motion.p>
          <motion.div
            className="ml-[3.8em] flex w-fit items-center gap-[1em] rounded-full bg-marigold py-[0.7em] pl-[0.7em] pr-[1.8em]"
            {...appear(0.42)}
          >
            <span className="grid size-[2.8em] place-items-center rounded-full bg-white">
              <CalendarCheck className="size-[1.4em]" />
            </span>
            <span className="font-medium">Booked, table for four</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
