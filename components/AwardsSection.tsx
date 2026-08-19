"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export default function AwardsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visibleAwards = showAll ? awards : awards.slice(0, 3);

  return (
    <section id="awards" className="py-16 sm:py-20">
      <p className="section-label">04 — Recognition</p>
      <h2 className="section-heading">Awards & competitions</h2>

      <div className="flex flex-col border-b border-white/10">
        {visibleAwards.map((a) => {
          const isSelected = selectedId === a.id;

          return (
            <div key={a.id} className={`border-t border-white/10 transition-colors ${isSelected ? "bg-[#d8ff62]/[0.045]" : "hover:bg-white/[0.025]"}`}>
              <button
                onClick={() => setSelectedId(isSelected ? null : a.id)}
                aria-expanded={isSelected}
                className="group w-full text-left py-5 px-0 sm:px-5 bg-transparent border-none cursor-pointer flex items-start gap-4 sm:gap-8"
              >
                <span className="font-mono text-[10px] tracking-wide text-[#6f766c] w-28 flex-shrink-0 pt-1">{a.period}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-semibold text-[#dfe3d9] group-hover:text-[#d8ff62] transition-colors">{a.title}</p>
                  <p className="text-[12px] text-[#8f968b] mt-1">{a.company}</p>
                </div>
                <motion.span animate={{ rotate: isSelected ? 180 : 0 }} className="text-[#8f968b] group-hover:text-[#d8ff62] transition-colors mt-1">
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: "easeInOut" }} className="overflow-hidden">
                    <div className="pb-7 pl-0 sm:pl-[11.5rem] sm:pr-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a9cd42] mb-3">{a.fullcompany}</p>
                      <p className="text-[13px] leading-relaxed text-[#c2c8bb] mb-5">{parseBold(a.description.join(" "))}</p>
                      {a.image && <img src={a.image} alt={a.title} className="w-full max-w-lg rounded-xl border border-white/10 object-cover shadow-lg" />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {awards.length > 3 && (
        <button onClick={() => setShowAll(!showAll)} className="mt-7 font-mono text-[11px] tracking-wide text-[#a9afa2] hover:text-[#d8ff62] transition-colors bg-transparent border-none cursor-pointer">
          {showAll ? "Show less" : `View all ${awards.length} →`}
        </button>
      )}
    </section>
  );
}
