"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import TechIcon from "@/components/icons/TechIcon";
import { useSound } from "@/components/SoundProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { techStack } from "@/data/portfolio";

const tools = Object.values(techStack).flat();

export default function LanguagesToolsList() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const { play } = useSound();
  const reduced = useReducedMotion();

  return (
    <TooltipProvider delayDuration={400} skipDelayDuration={0}>
      <div className="px-5 pt-1 sm:px-6">
        <ul
          aria-label="Languages and tools"
          className="m-0 flex list-none flex-wrap items-center gap-x-3 gap-y-2.5 p-0 sm:gap-x-4 sm:gap-y-3.5"
        >
          {tools.map((tool, idx) => {
            const isSelected = selectedTool === tool;

            return (
              <motion.li
                key={tool}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.015, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center justify-center"
              >
                <Tooltip delayDuration={400}>
                <TooltipTrigger asChild>
                  <motion.button
                    type="button"
                    aria-label={tool}
                    aria-pressed={isSelected}
                    onMouseEnter={() => play("note", idx)}
                    onFocus={() => play("note", idx)}
                    onClick={() => {
                      play("note", idx);
                      setSelectedTool((prev) => (prev === tool ? null : tool));
                    }}
                    whileHover={reduced ? undefined : { y: -2, scale: 1.15 }}
                    whileFocus={reduced ? undefined : { y: -2, scale: 1.15 }}
                    whileTap={reduced ? undefined : { scale: 0.94 }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 22,
                    }}
                    className={`inline-flex cursor-pointer items-center justify-center rounded-md p-1.5 transition-[filter,opacity,background-color] duration-300 ease-out sm:p-0.5 ${
                      isSelected
                        ? "bg-soft/80 grayscale-0 opacity-100"
                        : "grayscale-0 opacity-100 hover:grayscale-0 hover:opacity-100 focus-visible:grayscale-0 focus-visible:opacity-100 sm:grayscale sm:opacity-55"
                    }`}
                  >
                    <TechIcon name={tool} size={19} />
                  </motion.button>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={6}>
                  {tool}
                </TooltipContent>
              </Tooltip>
            </motion.li>
          );
        })}
      </ul>

      {/* Selected tool label pill (click/tap any icon on mobile or desktop) */}
      <AnimatePresence>
        {selectedTool && (
          <motion.div
            key={selectedTool}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-2.5 flex items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft/75 px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink">
              <TechIcon name={selectedTool} size={13} />
              <span>{selectedTool}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </TooltipProvider>
  );
}
