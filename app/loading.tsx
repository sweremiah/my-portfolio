"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/portfolio";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading page"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-white px-6 text-ink dark:bg-black"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="font-serif text-[28px] tracking-[-0.015em] text-ink sm:text-[32px]">
          {profile.name}
        </span>
        <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-soft">
          <motion.span
            aria-hidden="true"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.05,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-accent"
          />
        </div>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
          Loading
        </span>
      </div>
    </div>
  );
}
