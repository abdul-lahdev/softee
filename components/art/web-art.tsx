"use client";

import { motion } from "motion/react";
import { MousePointer2, Search, ShoppingBag } from "lucide-react";
import { Photo } from "./photo";

const products = [
  { name: "Tall stool", price: "$90", src: "/images/stool.jpg" },
  { name: "Reading lamp", price: "$140", src: "/images/lamp.jpg" },
  { name: "Armchair", price: "$420", src: "/images/armchair.jpg" },
];

/** A furniture store being scrolled inside a browser window. */
export function WebArt() {
  return (
    <div className="art" aria-hidden>
      <div className="art-stage grid place-items-center">
        <div className="relative flex h-[31em] w-[min(50em,88cqw)] flex-col overflow-hidden rounded-[1.4em] bg-white shadow-[0_2em_5em_-1.5em_rgb(18_56_47/0.35)]">
          <div className="flex h-[2.6em] shrink-0 items-center gap-[0.5em] bg-pine px-[1.1em]">
            <span className="size-[0.7em] rounded-full bg-marigold" />
            <span className="size-[0.7em] rounded-full bg-lilac" />
            <span className="size-[0.7em] rounded-full bg-white/70" />
            <span className="ml-[1em] h-[1.3em] w-[16em] rounded-full bg-white/15" />
          </div>
          <div className="relative flex-1 overflow-hidden">
            <motion.div
              className="absolute inset-x-0 top-0"
              animate={{ y: ["0em", "0em", "-16em", "-16em", "0em"] }}
              transition={{
                duration: 11,
                times: [0, 0.2, 0.42, 0.82, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="relative h-[24em] bg-blush">
                <Photo src="/images/sofa.jpg" eager sizes="(min-width: 1024px) 50vw, 90vw" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[1.6em] py-[1.2em]">
                  <span className="font-display text-[1.5em] font-bold tracking-tight">halden</span>
                  <span className="flex items-center gap-[1.2em]">
                    <span>Sofas</span>
                    <span>Chairs</span>
                    <span>Lighting</span>
                    <Search className="size-[1.2em]" />
                    <ShoppingBag className="size-[1.2em]" />
                  </span>
                </div>
                <p className="absolute left-[0.7em] top-[2.1em] font-display text-[2.4em] font-semibold leading-[1.02] tracking-tight">
                  Sofas made to be sat on
                </p>
              </div>
              <div className="grid grid-cols-3 gap-[1.2em] p-[1.6em]">
                {products.map((p) => (
                  <div key={p.name}>
                    <div className="relative h-[13em] overflow-hidden rounded-[1.2em] bg-mist">
                      <Photo src={p.src} />
                    </div>
                    <div className="mt-[0.7em] flex justify-between font-medium">
                      <span>{p.name}</span>
                      <span>{p.price}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <motion.span
            className="absolute left-[62%] top-[48%]"
            animate={{ x: ["0em", "4em", "-9em", "-9em", "0em"], y: ["0em", "6em", "3em", "2em", "0em"] }}
            transition={{ duration: 11, times: [0, 0.2, 0.5, 0.82, 1], repeat: Infinity, ease: "easeInOut" }}
          >
            <MousePointer2 className="size-[2.4em] fill-pine text-white" />
          </motion.span>
        </div>
      </div>
    </div>
  );
}
