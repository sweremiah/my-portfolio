"use client";

import { useState } from "react";
import { techStack } from "@/data/portfolio";

export default function TechStackSection() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="stack" className="py-8">
      <p className="section-label">05 — Stack</p>
      <h2 className="section-heading">Technologies</h2>

      <div className="flex flex-col gap-6">
        {Object.entries(techStack).map(([category, items]) => {
          const isExpanded = expanded === category;
          const visible = isExpanded ? items : items;
          // const hidden = items.length - 6;

          return (
            <div key={category}>
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-[11px] text-neutral-600 uppercase tracking-wider">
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
