"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import CompanyLogo from "@/components/icons/CompanyLogo";
import { useSound } from "@/components/SoundProvider";
import { education } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

const schoolBrandHover: Record<string, string> = {
  adu: "group-hover:text-[#0038A8] dark:group-hover:text-[#60A5FA]",
  ipsa: "group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF]",
};

const schoolBrandActive: Record<string, string> = {
  adu: "text-[#0038A8] dark:text-[#60A5FA]",
  ipsa: "text-[#0F766E] dark:text-[#2DD4BF]",
};

export default function EducationSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { play } = useSound();

  function handleToggle(id: string) {
    play("click");
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="px-5 sm:px-6">
      <ul aria-label="Education" className="m-0 list-none space-y-0.5 p-0">
        {education.map((edu, idx) => {
          const isOpen = openId === edu.id;
          return (
            <li key={edu.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => play("note", 6 + idx)}
                onClick={() => handleToggle(edu.id)}
                className="group -mx-2 flex w-[calc(100%+1rem)] items-center justify-between gap-4 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-soft/45"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex w-5 shrink-0 items-center justify-center transition-[filter,opacity,transform] duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${
                      isOpen
                        ? "grayscale-0 opacity-100"
                        : "grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100"
                    }`}
                  >
                    <CompanyLogo id={edu.id} size={18} />
                  </span>
                  <span className="truncate text-[14px] leading-[1.4]">
                    <span
                      className={`font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isOpen
                          ? (schoolBrandActive[edu.id] ?? "text-ink")
                          : `text-ink ${schoolBrandHover[edu.id] ?? ""}`
                      }`}
                    >
                      {edu.school}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-muted/60">
                      ~
                    </span>
                    <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                      {edu.degree}
                    </span>
                  </span>
                </span>

                <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted tabular-nums">
                  {edu.period}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={`${edu.id}-details`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-2.5 pl-[30px] pt-1">
                      <p className="m-0 text-[13.5px] leading-[1.65] text-muted">
                        {parseBold(edu.bullets[0] ?? "")}
                      </p>
                      <p className="mt-2 m-0 text-[12px] text-muted tabular-nums">
                        {edu.honor} · {edu.location}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="mt-2.5">
        <Link
          href="/college"
          onClick={() => play("click")}
          className="group -mx-2 inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-[14px] text-ink no-underline transition-colors hover:bg-soft/45"
        >
          <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
            <GraduationCap size={15} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
            See all happenings
          </span>
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
          />
        </Link>
      </div>
    </div>
  );
}
