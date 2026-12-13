"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase } from "lucide-react";
import CompanyLogo from "@/components/icons/CompanyLogo";
import TechIcon from "@/components/icons/TechIcon";
import { useSound } from "@/components/SoundProvider";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

const MONTHS: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function parseMonthYear(raw: string): { year: number; month: number } | null {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "present" || cleaned === "ongoing") {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }
  const match = cleaned.match(/^([a-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const month = MONTHS[match[1]];
  const year = Number(match[2]);
  if (month === undefined || Number.isNaN(year)) return null;
  return { year, month };
}

function formatDuration(period: string): string {
  const parts = period.split(/\s*[–-]\s*/).map((part) => part.trim());
  const start = parseMonthYear(parts[0] ?? "");
  if (!start) return period.toLowerCase();

  const endRaw = parts[1];
  const end = endRaw ? parseMonthYear(endRaw) : start;
  if (!end) return period.toLowerCase();

  const totalMonths =
    (end.year - start.year) * 12 + (end.month - start.month) + 1;

  if (totalMonths <= 0) {
    return endRaw && /present|ongoing/i.test(endRaw) ? "ongoing" : "1 mo";
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) return `${years} yr ${months} mo`;
  if (years > 0) return `${years} yr`;
  return `${months} mo`;
}

function formatWorkType(type: string): string {
  const primary = type.split("·")[0]?.trim() ?? type.trim();
  return primary.toLowerCase().replace(/-/g, " ");
}

const brandHoverText: Record<string, string> = {
  wilcon: "group-hover:text-[#007F37] dark:group-hover:text-[#1CCE79]",
  "devcon-manila": "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
  "aboitiz-foods": "group-hover:text-[#C8102E] dark:group-hover:text-[#F87171]",
  "schneider-electric":
    "group-hover:text-[#239B43] dark:group-hover:text-[#3DCD58]",
};

const brandActiveText: Record<string, string> = {
  wilcon: "text-[#007F37] dark:text-[#1CCE79]",
  "devcon-manila": "text-[#7C3AED] dark:text-[#A78BFA]",
  "aboitiz-foods": "text-[#C8102E] dark:text-[#F87171]",
  "schneider-electric": "text-[#239B43] dark:text-[#3DCD58]",
};

const featuredExperience = experience.slice(0, 3);

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { play } = useSound();

  function handleToggle(id: string) {
    play("click");
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="px-5 sm:px-6">
      <ol
        aria-label="Experience, newest first"
        className="m-0 list-none space-y-0.5 p-0"
      >
        {featuredExperience.map((job, idx) => {
          const isOpen = openId === job.id;
          return (
            <li key={job.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => play("note", idx)}
                onClick={() => handleToggle(job.id)}
                className="group -mx-2 flex w-[calc(100%+1rem)] items-center justify-between gap-4 rounded-md px-2 py-1.5 text-left text-inherit transition-colors hover:bg-soft/45"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex w-5 shrink-0 items-center justify-center transition-[filter,opacity,transform] duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 ${
                      isOpen
                        ? "grayscale-0 opacity-100"
                        : "grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100"
                    }`}
                  >
                    <CompanyLogo id={job.id} size={18} />
                  </span>
                  <span className="truncate text-[14px] leading-[1.4]">
                    <span
                      className={`font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isOpen
                          ? (brandActiveText[job.id] ?? "text-ink")
                          : `text-ink ${brandHoverText[job.id] ?? ""}`
                      }`}
                    >
                      {job.company}
                    </span>
                    <span aria-hidden="true" className="mx-1.5 text-muted/60">
                      ~
                    </span>
                    <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                      {job.role}
                    </span>
                  </span>
                </span>

                <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted tabular-nums">
                  {formatWorkType(job.type)} · {formatDuration(job.period)}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key={`${job.id}-details`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-2.5 pl-[30px] pt-1">
                      <p className="m-0 text-[13.5px] leading-[1.65] text-muted">
                        {parseBold(job.bullets[0] ?? "")}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="inline-flex flex-wrap items-center gap-2">
                          {job.stack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              title={tech}
                              className="inline-flex items-center justify-center"
                            >
                              <TechIcon name={tech} size={14} />
                            </span>
                          ))}
                        </span>
                        <span className="text-[12px] text-muted tabular-nums">
                          {job.period}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>

      <div className="mt-2.5">
        <Link
          href="/experiences"
          onClick={() => play("click")}
          className="group -mx-2 inline-flex items-center gap-2.5 rounded-md px-2 py-1 text-[14px] text-ink no-underline transition-colors hover:bg-soft/45"
        >
          <span className="flex w-5 shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink">
            <Briefcase size={15} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
            See all experience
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
