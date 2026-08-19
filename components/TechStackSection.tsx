"use client";

import { useState } from "react";
import { techStack } from "@/data/portfolio";

export default function TechStackSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="stack" className="py-16 sm:py-20">
      <p className="section-label">05 — Stack</p>
      <h2 className="section-heading">Technologies</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
        {Object.entries(techStack).map(([category, items]) => {
          const isExpanded = expanded === category;
          const visible = isExpanded ? items : items;
          // const hidden = items.length - 6;

          return (
            <div key={category}>
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-[10px] text-[#a9cd42] uppercase tracking-[0.16em]">
                  {category}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visible.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
