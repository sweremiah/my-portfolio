"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { Lock, ExternalLink, ArrowUpRight, ChevronDown } from "lucide-react";

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <p className="section-label">02 — Projects</p>
      <h2 className="section-heading">Selected work</h2>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
        {visibleProjects.map((p) => {
          const isSelected = selectedId === p.id;

          return (
            <div
              key={p.id}
              className={`rounded-2xl border transition-all duration-300 ${
                isSelected
                  ? "border-[#d8ff62]/60 bg-[#d8ff62]/[0.06] shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
                  : "border-white/10 bg-white/[0.025] hover:-translate-y-1 hover:border-[#d8ff62]/50 hover:bg-[#d8ff62]/[0.055] hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
              }`}
            >
              <button
                onClick={() => setSelectedId(isSelected ? null : p.id)}
                aria-expanded={isSelected}
                className="group min-h-[220px] w-full text-left p-6 bg-transparent border-none cursor-pointer flex items-start gap-4"
              >
                <span className="font-mono text-[10px] tracking-wide text-[#8f968b] w-20 flex-shrink-0 pt-1">
                  {p.period}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-[17px] font-semibold text-[#e6eae0] group-hover:text-[#d8ff62] transition-colors">
                          {p.title}
                        </p>
                        {p.isPrivate ? (
                          <Lock size={13} className="text-[#6f766c] flex-shrink-0" />
                        ) : (
                          <ArrowUpRight size={14} className="text-[#8f968b] group-hover:text-[#d8ff62] transition-colors flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-[12px] text-[#8f968b] mt-1">{p.company}</p>
                    </div>
                    <motion.span animate={{ rotate: isSelected ? 180 : 0 }} className="text-[#8f968b] group-hover:text-[#d8ff62] transition-colors">
                      <ChevronDown size={16} />
                    </motion.span>
                  </div>
                  <p className="text-[13px] text-[#a9afa2] mt-4 line-clamp-2 leading-relaxed">
                    {parseBold(p.description[0])}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.stack.slice(0, 4).map((s) => <span key={s} className="tag">{s}</span>)}
                    {p.stack.length > 4 && <span className="tag text-[#6f766c]">+{p.stack.length - 4}</span>}
                  </div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mx-6 mb-6 pt-5 border-t border-[#d8ff62]/20">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a9cd42] mb-4">Project overview</p>
                      <ul className="space-y-3 mb-6">
                        {p.description.map((desc, i) => (
                          <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-[#c2c8bb]">
                            <span className="text-[#d8ff62] flex-shrink-0 mt-0.5">—</span>
                            <span>{parseBold(desc)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                      </div>
                      {!p.isPrivate && p.link ? (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary text-[12px]">
                          View project <ExternalLink size={14} />
                        </a>
                      ) : (
                        <p className="text-[11px] text-[#6f766c] font-mono">Confidential — source not available</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {projects.length > 4 && (
        <button onClick={() => setShowAll(!showAll)} className="mt-7 font-mono text-[11px] tracking-wide text-[#a9afa2] hover:text-[#d8ff62] transition-colors bg-transparent border-none cursor-pointer">
          {showAll ? "Show less" : `View all ${projects.length} projects →`}
        </button>
      )}
    </section>
  );
}
