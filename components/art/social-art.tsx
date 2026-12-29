"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { Photo } from "./photo";

type Tile = { photo?: string; text?: string; tone?: string; round?: string; like?: boolean };

const columns: Tile[][] = [
  [
    { photo: "/images/lattes.jpg" },
    { text: "New beans on Friday", tone: "bg-marigold text-pine" },
    { photo: "/images/beans.jpg", round: "rounded-full" },
  ],
  [
    { text: "Oat or whole?", tone: "bg-pine text-white" },
    { photo: "/images/coffee-hands.jpg", like: true },
    { text: "Open late all week", tone: "bg-lilac text-pine" },
  ],
  [
    { photo: "/images/cups.jpg", round: "rounded-t-full" },
    { text: "Bring your own cup, save a dollar", tone: "bg-white text-pine" },
    { photo: "/images/pottery.jpg" },
  ],
];

/** A month of posts for a coffee shop, sliding past in three columns. */
export function SocialArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage flex justify-center gap-[1.4em]">
        {columns.map((tiles, c) => (
          <motion.div
            key={c}
            className="flex w-[13.5em] shrink-0 flex-col"
            animate={{ y: c % 2 ? ["-50%", "0%"] : ["0%", "-50%"] }}
            transition={{ duration: 34 + c * 6, repeat: Infinity, ease: "linear" }}
          >
            {/* Two copies, so the loop point lands on an identical frame. */}
            {[...tiles, ...tiles].map((tile, i) => (
              <div
                key={i}
                className={`relative mb-[1.4em] flex h-[17em] shrink-0 items-end overflow-hidden ${tile.round ?? "rounded-[2em]"} ${tile.tone ?? "bg-mist"}`}
              >
                {tile.photo && <Photo src={tile.photo} />}
                {tile.text && (
                  <p className="p-[0.7em] font-display text-[2em] font-semibold leading-[1.05] tracking-tight">
                    {tile.text}
                  </p>
                )}
                {tile.like && (
                  <motion.span
                    className="absolute bottom-[1em] right-[1em] grid size-[3.4em] place-items-center rounded-full bg-white"
                    animate={{ scale: [1, 1.18, 1, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, times: [0, 0.12, 0.3, 1] }}
                  >
                    <Heart className="size-[1.7em] fill-pine" />
                  </motion.span>
                )}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
