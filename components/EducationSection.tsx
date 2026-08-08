"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export default function EducationSection() {
  const [openId, setOpenId] = useState<string>("");

  return (
    <section id="education" className="py-16">
      <p className="section-label">03 — Education</p>
      <h2 className="section-heading">Background</h2>

      <div className="flex flex-col">
        {education.map((edu) => {
          const isOpen = openId === edu.id;
          return (
            <div key={edu.id} className="border-t border-neutral-900">
              <button
                onClick={() => setOpenId(isOpen ? "" : edu.id)}
                className="w-full text-left py-5 flex items-start gap-4 sm:gap-8 bg-transparent border-none cursor-pointer group"
              >
                <span className="font-mono text-[11px] text-neutral-600 w-28 flex-shrink-0 pt-0.5">
                  {edu.period}
                </span>

                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-medium text-neutral-200 group-hover:text-white transition-colors">
                    {edu.degree}
                  </p>
                  <p className="text-[13px] text-neutral-500 mt-0.5">
                    {edu.school} · {edu.location}
                  </p>
                  <span className="inline-block font-mono text-[10px] text-neutral-500 mt-1.5 px-2 py-0.5 border border-neutral-800 rounded">
                    {edu.honor}
                  </span>
                </div>

                <motion.span
                  className="flex-shrink-0 text-neutral-600 mt-0.5"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-0 sm:pl-[9.5rem]">
                      <ul className="flex flex-col gap-2.5">
                        {edu.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-3 text-[13px] leading-relaxed text-neutral-400">
                            <span className="flex-shrink-0 mt-2 w-1 h-1 rounded-full bg-neutral-600" />
                            <span>{parseBold(b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <div className="border-t border-neutral-900" />
      </div>
    </section>
  );
}
