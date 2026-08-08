"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { Lock, ExternalLink, X, ArrowUpRight } from "lucide-react";

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleProjects = showAll ? projects : projects.slice(0, 4);
  const selectedProject = projects.find((p) => p.id === selectedId);

  return (
    <section id="projects" className="py-16">
      <p className="section-label">02 — Projects</p>
      <h2 className="section-heading">Selected work</h2>

      <div className="flex flex-col gap-0">
        {visibleProjects.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedId(p.id)}
            className="group w-full text-left py-5 border-t border-neutral-900 bg-transparent border-x-0 border-b-0 cursor-pointer flex items-start gap-4 sm:gap-8 transition-colors hover:bg-neutral-950/50 px-0"
          >
            <span className="font-mono text-[11px] text-neutral-600 w-28 flex-shrink-0 pt-0.5">
              {p.period}
            </span>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[15px] font-medium text-neutral-200 group-hover:text-white transition-colors">
                  {p.title}
                </p>
                {p.isPrivate ? (
                  <Lock size={13} className="text-neutral-600 flex-shrink-0" />
                ) : (
                  <ArrowUpRight size={14} className="text-neutral-600 group-hover:text-neutral-300 transition-colors flex-shrink-0" />
                )}
              </div>
              <p className="text-[13px] text-neutral-500 mt-0.5">{p.company}</p>
              <p className="text-[13px] text-neutral-500 mt-2 line-clamp-1 leading-relaxed">
                {parseBold(Array.isArray(p.description) ? p.description[0] : p.description)}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
                {p.stack.length > 4 && (
                  <span className="tag text-neutral-600">+{p.stack.length - 4}</span>
                )}
              </div>
            </div>
          </button>
        ))}
        <div className="border-t border-neutral-900" />
      </div>

      {projects.length > 4 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-6 font-mono text-[12px] text-neutral-500 hover:text-neutral-300 transition-colors bg-transparent border-none cursor-pointer"
        >
          {showAll ? "Show less" : `View all ${projects.length} projects →`}
        </button>
      )}

      <AnimatePresence>
        {selectedId && selectedProject && (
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

              <div className="pr-8 mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-semibold text-neutral-100">{selectedProject.title}</h3>
                  {selectedProject.isPrivate && <Lock size={14} className="text-neutral-600" />}
                </div>
                <p className="font-mono text-[12px] text-neutral-500">
                  {selectedProject.company} · {selectedProject.period}
                </p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {selectedProject.description.map((desc, i) => (
                  <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-neutral-400">
                    <span className="text-neutral-600 flex-shrink-0 mt-0.5">—</span>
                    <span>{parseBold(desc)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-neutral-900">
                {selectedProject.stack.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>

              {!selectedProject.isPrivate && selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-[12px]"
                >
                  View on GitHub <ExternalLink size={14} />
                </a>
              )}
              {selectedProject.isPrivate && (
                <p className="text-[12px] text-neutral-600 font-mono">Confidential — source not available</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
