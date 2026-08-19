"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string>(experience[0]?.id ?? "");

  return (
    <section id="experience" className="py-16 sm:py-20">
      <p className="section-label">01 — Experience</p>
      <h2 className="section-heading">Where I&apos;ve worked</h2>

      <div className="flex flex-col">
        {experience.map((exp) => {
          const isOpen = openId === exp.id;
          return (
            <div key={exp.id} className="border-t border-white/10 transition-colors hover:bg-white/[0.025]">
              <button
                onClick={() => setOpenId(isOpen ? "" : exp.id)}
                className="w-full text-left py-6 px-0 sm:px-5 flex items-start gap-4 sm:gap-8 bg-transparent border-none cursor-pointer group"
              >
                <span className="font-mono text-[10px] tracking-wide text-[#6f766c] w-28 flex-shrink-0 pt-1">
                  {exp.period}
                </span>

                <div className="flex-1 min-w-0">
                  <p className="text-[16px] font-semibold text-[#dfe3d9] group-hover:text-[#d8ff62] transition-colors">
                    {exp.role}
                  </p>
                  <p className="text-[13px] text-[#8f968b] mt-1">
                    {exp.company} · {exp.type}
                  </p>
                </div>

                <motion.span
                  className="flex-shrink-0 text-[#8f968b] group-hover:text-[#d8ff62] mt-1 transition-colors"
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
                    <div className="pb-7 pl-0 sm:pl-[11.5rem] sm:pr-6">
                      <ul className="flex flex-col gap-2.5 mb-5">
                        {exp.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-3 text-[13px] leading-relaxed text-[#a9afa2]">
                            <span className="flex-shrink-0 mt-2 w-1 h-1 rounded-full bg-[#a9cd42]" />
                            <span>{parseBold(b)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.stack.map((s) => (
                          <span key={s} className="tag">{s}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <div className="border-t border-white/10" />
      </div>
    </section>
  );
}
