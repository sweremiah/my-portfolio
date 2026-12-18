"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mic, MonitorCog } from "lucide-react";
import {
  AnimatedGraduationCapIcon,
  AnimatedTrophyIcon,
  AnimatedUsersIcon,
} from "@/components/editorial/AnimatedIcons";
import SectionHeading from "@/components/editorial/SectionHeading";
import CompanyLogo from "@/components/icons/CompanyLogo";
import { useSound } from "@/components/SoundProvider";
import { awards, education, leadershipExperience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

const schoolBrandHover: Record<string, string> = {
  adu: "group-hover:text-[#0038A8] dark:group-hover:text-[#60A5FA]",
  ipsa: "group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF]",
};

const leadershipBrandHover: Record<string, string> = {
  "ausg-sports-chairperson":
    "group-hover:text-[#D97706] dark:group-hover:text-[#FBBF24]",
  "acoes-president":
    "group-hover:text-[#0038A8] dark:group-hover:text-[#60A5FA]",
  "engineering-council-vice-president":
    "group-hover:text-[#047857] dark:group-hover:text-[#34D399]",
  "engineering-council-treasurer":
    "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
};

const awardBrandHover: Record<string, string> = {
  "sla-osa": "group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24]",
  "cpe-breadboard-2023":
    "group-hover:text-[#047857] dark:group-hover:text-[#34D399]",
  "icpep-breadboard-2023":
    "group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]",
  sla: "group-hover:text-[#0038A8] dark:group-hover:text-[#60A5FA]",
  altruhack: "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
};

function extractYear(period: string): string {
  const years = Array.from(new Set(period.match(/\b\d{4}\b/g) ?? []));
  return years.length > 0 ? years.join(" – ") : period;
}

function DrawnUnderline() {
  return (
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
  );
}

function CollegeAwardIcon({
  id,
  active,
  size = 15,
}: {
  id: string;
  active: boolean;
  size?: number;
}) {
  const reduced = useReducedMotion();
  const animate = active && !reduced;

  if (id.includes("breadboard")) {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          animate
            ? { y: [0, -1.5, 0], rotate: [0, -8, 6, 0], scale: [1, 1.1, 1] }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <MonitorCog size={size} strokeWidth={1.75} aria-hidden="true" />
      </motion.span>
    );
  }

  if (id === "altruhack") {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          animate
            ? { y: [0, -2, 0], rotate: [0, -10, 8, 0], scale: [1, 1.1, 1] }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <Mic size={size} strokeWidth={1.75} aria-hidden="true" />
      </motion.span>
    );
  }

  return <AnimatedTrophyIcon active={active} size={size} />;
}

export default function CollegeContent() {
  const [hoveredEduId, setHoveredEduId] = useState<string | null>(null);
  const [hoveredLeadId, setHoveredLeadId] = useState<string | null>(null);
  const [hoveredAwardId, setHoveredAwardId] = useState<string | null>(null);
  const { play } = useSound();

  return (
    <div className="pt-2">
      {/* 1. Education */}
      <section
        aria-labelledby="college-education-title"
        className="pt-4 scroll-mt-16"
      >
        <SectionHeading id="college-education-title" title="Education" />

        <div className="px-5 sm:px-6">
          <ul
            aria-label="Education details"
            className="m-0 list-none space-y-3 p-0"
          >
            {education.map((edu, idx) => {
              const isHovered = hoveredEduId === edu.id;
              const hoverColor =
                schoolBrandHover[edu.id] ?? "group-hover:text-ink";

              return (
                <li
                  key={edu.id}
                  onMouseEnter={() => {
                    setHoveredEduId(edu.id);
                    play("note", idx);
                  }}
                  onMouseLeave={() =>
                    setHoveredEduId((cur) => (cur === edu.id ? null : cur))
                  }
                  className="group -mx-3 flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-soft/30"
                >
                  <span className="mt-0.5 flex w-5 shrink-0 items-center justify-center grayscale-0 opacity-100 transition-[filter,opacity,transform] duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:grayscale sm:opacity-65 sm:group-hover:grayscale-0 sm:group-hover:opacity-100">
                    <CompanyLogo id={edu.id} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                        <span
                          className={`relative inline-block pb-[2px] transition-colors duration-200 ${hoverColor}`}
                        >
                          {edu.school}
                          <DrawnUnderline />
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 font-normal text-muted/60"
                        >
                          ~
                        </span>
                        <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                          {edu.degree}
                        </span>
                      </h3>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {extractYear(edu.period)}
                      </span>
                    </div>

                    <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-muted">
                      <span
                        className={`inline-flex items-center justify-center transition-colors duration-200 ${hoverColor}`}
                      >
                        <AnimatedGraduationCapIcon
                          active={isHovered}
                          size={13.5}
                        />
                      </span>
                      <span>
                        {edu.honor} · {edu.location}
                      </span>
                    </p>

                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                      {edu.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Leadership Experience */}
      <section
        aria-labelledby="college-leadership-title"
        className="pt-9 scroll-mt-16"
      >
        <SectionHeading
          id="college-leadership-title"
          title="Leadership experience"
        />

        <div className="px-5 sm:px-6">
          <ul
            aria-label="Leadership experience"
            className="m-0 list-none space-y-3 p-0"
          >
            {leadershipExperience.map((item, idx) => {
              const isHovered = hoveredLeadId === item.id;
              const hoverColor =
                leadershipBrandHover[item.id] ?? "group-hover:text-ink";

              return (
                <li
                  key={item.id}
                  onMouseEnter={() => {
                    setHoveredLeadId(item.id);
                    play("note", idx);
                  }}
                  onMouseLeave={() =>
                    setHoveredLeadId((cur) => (cur === item.id ? null : cur))
                  }
                  className="group -mx-3 flex items-start gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-soft/30"
                >
                  <span
                    className={`mt-1 flex w-5 shrink-0 items-center justify-center text-muted transition-colors duration-200 ${hoverColor}`}
                  >
                    <AnimatedUsersIcon active={isHovered} size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="m-0 text-[14.5px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                        <span
                          className={`relative inline-block pb-[2px] transition-colors duration-200 ${hoverColor}`}
                        >
                          {item.organization}
                          <DrawnUnderline />
                        </span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 font-normal text-muted/60"
                        >
                          ~
                        </span>
                        <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                          {item.role}
                        </span>
                      </h3>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {extractYear(item.period)}
                      </span>
                    </div>

                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13.5px] leading-[1.65] text-muted marker:text-line-strong">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{parseBold(bullet)}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3. Awards & Recognition */}
      <section
        aria-labelledby="college-awards-title"
        className="pt-9 scroll-mt-16"
      >
        <SectionHeading
          id="college-awards-title"
          title="Awards & recognition"
        />

        <div className="px-5 sm:px-6">
          <ul
            aria-label="College awards and recognition"
            className="m-0 list-none space-y-2 p-0"
          >
            {awards.map((award, idx) => {
              const isHovered = hoveredAwardId === award.id;
              const hoverColor =
                awardBrandHover[award.id] ?? "group-hover:text-ink";

              return (
                <li
                  key={award.id}
                  onMouseEnter={() => {
                    setHoveredAwardId(award.id);
                    play("medal", idx);
                  }}
                  onMouseLeave={() =>
                    setHoveredAwardId((cur) => (cur === award.id ? null : cur))
                  }
                  className="group -mx-3 flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-soft/30"
                >
                  <span
                    className={`mt-1 flex w-5 shrink-0 items-center justify-center text-muted transition-colors duration-200 ${hoverColor}`}
                  >
                    <CollegeAwardIcon
                      id={award.id}
                      active={isHovered}
                      size={15}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <p className="m-0 text-[14px] font-semibold leading-[1.4] text-ink">
                        <span
                          className={`relative inline-block pb-[2px] transition-colors duration-200 ${hoverColor}`}
                        >
                          {award.title}
                          <DrawnUnderline />
                        </span>
                      </p>
                      <span className="whitespace-nowrap text-[12.5px] text-muted tabular-nums">
                        {award.company} · {extractYear(award.period)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-[1.6] text-muted">
                      {parseBold(award.description[0] ?? "")}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
