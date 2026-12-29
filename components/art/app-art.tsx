"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Bike, Clock, House, MapPin, User } from "lucide-react";
import { Photo } from "./photo";

const route = "M42 262 C 60 205, 118 214, 126 168 S 96 112, 148 92 S 196 70, 190 44";

/** A bike hire app: a route being drawn, and the bike waiting at the end. */
export function AppArt() {
  const reduced = useReducedMotion();

  return (
    <div className="art" aria-hidden>
      <div className="art-stage flex items-center justify-center gap-[2.4em]">
        <Phone className="mt-[4em] hidden @min-[30rem]:block">
          <div className="relative h-[19em] bg-pine">
            <Photo src="/images/bike.jpg" />
          </div>
          <div className="space-y-[0.9em] p-[1.3em]">
            <p className="font-display text-[1.7em] font-semibold tracking-tight">City bike</p>
            <div className="flex gap-[0.6em]">
              <span className="rounded-full bg-mist px-[0.9em] py-[0.4em]">7 gears</span>
              <span className="rounded-full bg-mist px-[0.9em] py-[0.4em]">Lights on</span>
            </div>
            <div className="rounded-full bg-marigold py-[0.9em] text-center font-semibold">
              Unlock this bike
            </div>
          </div>
        </Phone>

        <Phone className="@min-[30rem]:-mt-[4em]">
          <svg viewBox="0 0 230 330" className="absolute inset-0 h-full w-full bg-[#e3ebe6]" preserveAspectRatio="xMidYMin slice">
            <g stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round">
              <path d="M-10 118 L250 60" />
              <path d="M-10 214 L250 150" />
              <path d="M66 -10 L104 340" />
              <path d="M170 -10 L206 340" />
              <path d="M-10 296 L250 236" />
            </g>
            <path d="M-10 20 C 40 40, 34 92, -10 98 Z" fill="#a9cfe0" />
            <rect x="122" y="178" width="60" height="50" rx="14" fill="#bcd6c6" />
            <motion.path
              d={route}
              fill="none"
              stroke="#12382f"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 2.6, delay: 0.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.4 }
              }
            />
            <circle cx="42" cy="262" r="9" fill="#12382f" stroke="#fff" strokeWidth="4" />
          </svg>
          <motion.span
            className="absolute left-[73%] top-[4%] grid size-[3.2em] place-items-center rounded-full bg-marigold"
            animate={{ y: ["0em", "-0.5em", "0em"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin className="size-[1.7em]" />
          </motion.span>
          <div className="absolute inset-x-0 bottom-0 rounded-t-[1.8em] bg-white p-[1.3em]">
            <p className="font-display text-[1.5em] font-semibold tracking-tight">Harbour dock</p>
            <p className="mt-[0.2em] flex items-center gap-[0.4em] text-pine-soft">
              <Clock className="size-[1.1em]" /> 4 min walk, 3 bikes left
            </p>
            <div className="mt-[1.1em] flex justify-around border-t border-line pt-[1em]">
              <House className="size-[1.6em]" />
              <Bike className="size-[1.6em]" />
              <User className="size-[1.6em]" />
            </div>
          </div>
        </Phone>
      </div>
    </div>
  );
}

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[18em] shrink-0 rounded-[2.9em] bg-pine-deep p-[0.6em] shadow-[0_2em_4em_-1.5em_rgb(18_56_47/0.5)] ${className}`}>
      <div className="relative h-[33em] overflow-hidden rounded-[2.4em] bg-white">
        {children}
        <span className="absolute left-1/2 top-[0.7em] h-[1.2em] w-[5em] -translate-x-1/2 rounded-full bg-pine-deep" />
      </div>
    </div>
  );
}
