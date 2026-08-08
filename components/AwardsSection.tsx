"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { X } from "lucide-react";

export default function AwardsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleAwards = showAll ? awards : awards.slice(0, 3);
  const selectedAward = awards.find((a) => a.id === selectedId);

  return (
    <section id="awards" className="py-16">
      <p className="section-label">04 — Recognition</p>
      <h2 className="section-heading">Awards & competitions</h2>

      <div className="flex flex-col">
        {visibleAwards.map((a) => (
          <button
            key={a.id}
            onClick={() => setSelectedId(a.id)}
            className="group w-full text-left py-4 border-t border-neutral-900 bg-transparent border-x-0 border-b-0 cursor-pointer flex items-start gap-4 sm:gap-8 transition-colors hover:bg-neutral-950/50 px-0"
          >
            <span className="font-mono text-[11px] text-neutral-600 w-28 flex-shrink-0 pt-0.5">
              {a.period}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-neutral-300 group-hover:text-white transition-colors">
                {a.title}
              </p>
              <p className="text-[12px] text-neutral-600 mt-0.5">{a.company}</p>
            </div>
          </button>
        ))}
        <div className="border-t border-neutral-900" />
      </div>

      {awards.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-6 font-mono text-[12px] text-neutral-500 hover:text-neutral-300 transition-colors bg-transparent border-none cursor-pointer"
        >
          {showAll ? "Show less" : `View all ${awards.length} →`}
        </button>
      )}

      <AnimatePresence>
        {selectedId && selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ background: "rgba(0, 0, 0, 0.85)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl rounded-lg border border-neutral-800 bg-neutral-950 p-6 sm:p-8 relative overflow-y-auto max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-5 right-5 p-1.5 text-neutral-500 hover:text-neutral-200 transition-colors bg-transparent border-none cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="pr-8 mb-4">
                <h3 className="text-lg font-semibold text-neutral-100">{selectedAward.title}</h3>
                <p className="font-mono text-[12px] text-neutral-500 mt-1">
                  {selectedAward.fullcompany} · {selectedAward.period}
                </p>
              </div>

              <p className="text-[13px] leading-relaxed text-neutral-400 mb-6">
                {parseBold(
                  Array.isArray(selectedAward.description)
                    ? selectedAward.description.join(" ")
                    : selectedAward.description
                )}
              </p>

              {selectedAward.image && (
                <img
                  src={selectedAward.image}
                  alt={selectedAward.title}
                  className="w-full rounded-md border border-neutral-800 object-cover"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
