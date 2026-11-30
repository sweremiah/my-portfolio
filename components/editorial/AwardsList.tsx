"use client";

import { motion } from "framer-motion";
import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function AwardsList() {
  return (
    <ul aria-label="Recognition and awards" className="m-0 list-none p-0">
      {awards.map((award, idx) => (
        <motion.li
          key={award.id}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.38,
            delay: idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={idx > 0 ? "border-t border-line" : undefined}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 gap-y-1 px-5 py-4 transition-colors hover:bg-soft/30 sm:px-6">
            <div className="min-w-0">
              <p className="m-0 text-[14.5px] font-medium leading-[1.4] tracking-[-0.012em] text-ink">
                {award.title}
              </p>
              <p className="mt-0.5 text-[13px] leading-[1.6] text-muted">
                {parseBold(award.description[0] ?? "")}
              </p>
            </div>

            <span className="whitespace-nowrap pt-0.5 text-right font-mono text-[11.5px] text-muted tabular-nums">
              <span className="hidden sm:inline">{award.company} · </span>
              <span>{award.period}</span>
            </span>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
