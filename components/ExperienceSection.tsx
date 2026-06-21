"use client";
import { experience } from "@/data/portfolio";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";
function parseBold(text: string) {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-[var(--ink)] font-bold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
export default function ExperienceSection() {
  return (
    <section className="relative w-full">
      {/* Blueprint Grid background element */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.02] pointer-events-none" />
      {/* Vertical Timeline Track */}
      <div className="absolute left-4 top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-[var(--accent)] to-[var(--border)] z-0" />
      {/* Timeline Items List */}
      <div className="flex flex-col gap-8 pl-10 relative z-10">
        {experience.map((exp, idx) => {
          const isCurrent = exp.period.toLowerCase().includes("present");
          
          return (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={exp.id}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div 
                className={`absolute -left-10 top-1.5 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  isCurrent 
                    ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] shadow-sm"
                    : "border-[var(--border-2)] bg-[var(--surface-2)] text-[var(--ink-3)]"
                }`}
              >
                {isCurrent ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] pulse-glow" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--ink-3)]" />
                )}
              </div>
              {/* Experience Card */}
              <div 
                className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-mid)] hover:shadow-md transition-all duration-300"
              >
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink)] flex items-center gap-2">
                      <Briefcase size={14} className="text-[var(--accent)]" />
                      {exp.role}
                    </h3>
                    <p className="text-xs font-bold text-[var(--accent)] mt-0.5"
                       style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-[10px] font-bold text-[var(--ink-3)] flex items-center gap-1.5"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <Calendar size={11} />
                      {exp.period}
                    </span>
                    <span className="text-[10px] font-bold text-[var(--ink-3)] flex items-center gap-1.5"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <MapPin size={11} />
                      {exp.location}
                    </span>
                  </div>
                </div>
                {/* Badge for Job Type */}
                <div className="mb-4">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--ink-3)] px-2 py-0.5 rounded bg-[var(--surface-2)]"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {exp.type}
                  </span>
                </div>
                {/* Achievements List */}
                <ul className="flex flex-col gap-2.5 pl-0 mb-5">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs leading-relaxed text-[var(--ink-2)] font-medium">
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--border-strong)]" />
                      <span>{parseBold(bullet)}</span>
                    </li>
                  ))}
                </ul>
                {/* Technologies used */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tag text-[9px] py-0.5 px-2">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}