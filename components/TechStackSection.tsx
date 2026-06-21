"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techStack } from "@/data/portfolio";
import { ChevronDown } from "lucide-react";

export default function TechStackSection() {
  const [openId, setOpenId] = useState<string>("");

  const stackEntries = Object.entries(techStack).map(([category, items]) => ({
    id: category.toLowerCase(),
    category,
    items,
    count: `${items.length} ${items.length === 1 ? 'Skill' : 'Skills'}`
  }));

  return (
    <section>
      <div className="rounded-2xl card">
        <div className="px-6 py-5" style={{ borderBottom: "1px solid var(--border)" }}>
          <h2 className="section-header">
            Tech Stack
          </h2>
        </div>
        <div className="p-6 flex flex-col gap-3">
          {stackEntries.map((entry) => {
            const isOpen = openId === entry.id;
            return (
              <div
                key={entry.id}
                className="rounded-xl overflow-hidden transition-all duration-200 cursor-pointer"
                style={{
                  border: `1px solid ${isOpen ? "var(--border-2)" : "var(--border)"}`,
                  background: "var(--surface-2)",
                }}
                onClick={() => setOpenId(isOpen ? "" : entry.id)}
              >
                <div className="p-4 grid gap-4" style={{ gridTemplateColumns: "64px 1fr" }}>
                  {/* Label */}
                  <div className="timeline-label" style={{ paddingTop: "2px" }}>
                    {entry.category.toUpperCase()}
                  </div>

                  {/* Info */}
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-heading text-ink mb-2">
                          {entry.category} Stack
                        </p>
                        <span
                          className="inline-block px-2 py-0.5 rounded-md text-xs font-medium mb-1.5"
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            background: "var(--gold-light)",
                            border: "1px solid #e6d48a",
                            color: "var(--gold)",
                          }}
                        >
                          {entry.count}
                        </span>
                        <p className="text-caption">
                          Technologies & Tools
                        </p>
                      </div>
                      <motion.span
                        className="flex-shrink-0 mt-1"
                        style={{ color: "var(--ink-3)" }}
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown size={18} />
                      </motion.span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                            <div className="flex flex-wrap gap-2">
                              {entry.items.map((item, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 rounded-md text-xs font-medium transition-colors tag"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
