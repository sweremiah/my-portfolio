"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SeeAllLink } from "@/components/editorial/AnimatedIcons";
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

const schoolConfettiPalette: Record<string, string[]> = {
  adu: ["#2563EB", "#F59E0B", "#60A5FA", "#FDE68A", "#93C5FD"],
  ipsa: ["#14B8A6", "#F59E0B", "#34D399", "#FDE68A", "#5EEAD4"],
};

type ConfettiPiece = {
  id: string;
  dx: number;
  peakY: number;
  endY: number;
  rotate: number;
  color: string;
  w: number;
  h: number;
  delay: number;
};

type ConfettiBurst = {
  burstId: number;
  schoolId: string;
  pieces: ConfettiPiece[];
};

function createConfettiPieces(schoolId: string, burstId: number): ConfettiPiece[] {
  const palette = schoolConfettiPalette[schoolId] ?? schoolConfettiPalette.adu;
  const count = 14;
  return Array.from({ length: count }, (_, i) => {
    const spread = (i / (count - 1) - 0.5) * 2; // -1..1
    const dx = spread * (24 + Math.random() * 26) + (Math.random() - 0.5) * 10;
    const peakY = -(18 + Math.random() * 24);
    const endY = 8 + Math.random() * 14;
    const rotate = (Math.random() > 0.5 ? 1 : -1) * (120 + Math.random() * 180);
    const isStrip = i % 3 === 0;
    return {
      id: `${burstId}-${i}`,
      dx,
      peakY,
      endY,
      rotate,
      color: palette[i % palette.length],
      w: isStrip ? 3 : 4.5,
      h: isStrip ? 6.5 : 4.5,
      delay: (i % 4) * 0.025,
    };
  });
}

export default function EducationSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [burst, setBurst] = useState<ConfettiBurst | null>(null);
  const lastBurstRef = useRef<Record<string, number>>({});
  const burstCounterRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  function triggerConfetti(schoolId: string) {
    const now = performance.now();
    const last = lastBurstRef.current[schoolId] ?? 0;
    if (now - last < 900) return;
    lastBurstRef.current[schoolId] = now;

    play("confetti");
    if (reducedMotion) return;

    burstCounterRef.current += 1;
    const burstId = burstCounterRef.current;
    setBurst({
      burstId,
      schoolId,
      pieces: createConfettiPieces(schoolId, burstId),
    });

    window.setTimeout(() => {
      setBurst((current) => (current?.burstId === burstId ? null : current));
    }, 950);
  }

  function handleHover(schoolId: string, idx: number) {
    const now = performance.now();
    const last = lastBurstRef.current[schoolId] ?? 0;
    if (now - last < 900) {
      play("note", idx);
      return;
    }
    triggerConfetti(schoolId);
  }

  function handleToggle(id: string) {
    play("click");
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        triggerConfetti(id);
      }
      return next;
    });
  }

  return (
    <div className="px-5 sm:px-6">
      <ul aria-label="Education" className="m-0 list-none space-y-0.5 p-0">
        {education.map((edu, idx) => {
          const isOpen = openId === edu.id;
          const activeBurst = burst?.schoolId === edu.id ? burst : null;

          return (
            <li key={edu.id} className="relative">
              <button
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => handleHover(edu.id, idx)}
                onClick={() => handleToggle(edu.id)}
                className="group relative -mx-2 flex w-[calc(100%+1rem)] flex-col items-start gap-1 rounded-md px-2 py-2 text-left transition-colors hover:bg-soft/45 active:bg-soft/65 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5"
              >
                <span className="flex w-full min-w-0 items-start gap-2.5 sm:w-auto sm:items-center">
                  <span className="relative mt-0.5 flex w-5 shrink-0 items-center justify-center transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3 sm:mt-0">
                    <CompanyLogo id={edu.id} size={18} />

                    {/* Graduation celebration confetti burst */}
                    {activeBurst && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 z-30"
                      >
                        {activeBurst.pieces.map((piece) => (
                          <motion.span
                            key={piece.id}
                            initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                            animate={{
                              x: [0, piece.dx * 0.65, piece.dx],
                              y: [0, piece.peakY, piece.endY],
                              opacity: [0, 1, 1, 0],
                              scale: [0.5, 1, 0.9, 0.5],
                              rotate: piece.rotate,
                            }}
                            transition={{
                              duration: 0.85,
                              delay: piece.delay,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              width: piece.w,
                              height: piece.h,
                              backgroundColor: piece.color,
                            }}
                            className="absolute block rounded-[1.5px]"
                          />
                        ))}
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 flex-1 text-[14px] leading-[1.4] sm:truncate">
                    <span
                      className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isOpen
                          ? `drawn-underline-open ${schoolBrandActive[edu.id] ?? "text-ink"}`
                          : `text-ink ${schoolBrandHover[edu.id] ?? ""}`
                      }`}
                    >
                      {edu.school}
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
                      {edu.degree}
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
                  <span>{edu.period}</span>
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
        <SeeAllLink
          href="/college"
          icon="graduation-cap"
          label="See all happenings"
        />
      </div>
    </div>
  );
}
