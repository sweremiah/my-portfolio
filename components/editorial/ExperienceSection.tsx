"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SeeAllLink } from "@/components/editorial/AnimatedIcons";
import MarginNote from "@/components/editorial/MarginNote";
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
const OPEN_EXPERIENCE_EVENT = "portfolio:open-experience";

export function ExperienceJumpLink({
  experienceId,
  className,
  children,
}: {
  experienceId: string;
  className?: string;
  children: ReactNode;
}) {
  const { play } = useSound();

  function handleHover() {
    play("brush");
  }

  function handleClick() {
    play("click");
    window.dispatchEvent(
      new CustomEvent<{ id: string }>(OPEN_EXPERIENCE_EVENT, {
        detail: { id: experienceId },
      })
    );
  }

  return (
    <a
      href="#experience"
      onMouseEnter={handleHover}
      onFocus={handleHover}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}

export default function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { play } = useSound();

  useEffect(() => {
    function onOpenExperience(event: Event) {
      const customEvent = event as CustomEvent<{ id?: string }>;
      if (customEvent.detail?.id) {
        setOpenId(customEvent.detail.id);
      }
    }

    window.addEventListener(OPEN_EXPERIENCE_EVENT, onOpenExperience);
    return () =>
      window.removeEventListener(OPEN_EXPERIENCE_EVENT, onOpenExperience);
  }, []);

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
            <li key={job.id} className="relative">
              {job.id === "wilcon" && (
                <MarginNote
                  side="right"
                  line1="Currently"
                  line2="work here :)"
                />
              )}
              <button
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => play("note", idx)}
                onClick={() => handleToggle(job.id)}
                className="group -mx-2 flex w-[calc(100%+1rem)] flex-col items-start gap-1 rounded-md px-2 py-2 text-left text-inherit transition-colors hover:bg-soft/45 active:bg-soft/65 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5"
              >
                <span className="flex w-full min-w-0 items-start gap-2.5 sm:w-auto sm:items-center">
                  <span className="mt-0.5 flex w-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:mt-0">
                    <CompanyLogo id={job.id} size={18} />
                  </span>
                  <span className="min-w-0 flex-1 text-[14px] leading-[1.4] sm:truncate">
                    <span
                      className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isOpen
                          ? `drawn-underline-open ${brandActiveText[job.id] ?? "text-ink"}`
                          : `text-ink ${brandHoverText[job.id] ?? ""}`
                      }`}
                    >
                      {job.company}
                      <svg
                        viewBox="0 0 200 10"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-[1px] left-0 h-[6px] w-full overflow-visible"
                      >
                        <path
                          d="M2 6.5 C 34 2.5, 68 8.2, 104 4.8 C 138 1.8, 168 7.2, 198 4.2"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          pathLength={1}
                          className="drawn-underline-path"
                        />
                      </svg>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-1.5 hidden text-muted/60 sm:inline"
                    >
                      ~
                    </span>
                    <span className="block font-normal text-muted transition-colors duration-200 group-hover:text-ink/80 sm:inline">
                      {job.role}
                    </span>
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`mt-1 shrink-0 text-muted/70 transition-transform duration-200 sm:hidden ${
                      isOpen ? "rotate-180 text-ink" : ""
                    }`}
                  />
                </span>

                <span className="flex shrink-0 items-center gap-1.5 pl-[30px] whitespace-nowrap text-left text-[12px] text-muted tabular-nums sm:pl-0 sm:text-right sm:text-[12.5px]">
                  <span>
                    {formatWorkType(job.type)} · {formatDuration(job.period)}
                  </span>
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`hidden shrink-0 text-muted/60 transition-transform duration-200 group-hover:text-ink sm:inline-block ${
                      isOpen ? "rotate-180 text-ink" : ""
                    }`}
                  />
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
        <SeeAllLink
          href="/experiences"
          icon="briefcase"
          label="See all experience"
        />
      </div>
    </div>
  );
}
