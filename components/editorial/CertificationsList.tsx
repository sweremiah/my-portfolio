"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";
import { SiPython } from "react-icons/si";
import {
  AnimatedAwardIcon,
  SeeAllButton,
} from "@/components/editorial/AnimatedIcons";
import { useSound } from "@/components/SoundProvider";
import { certifications } from "@/data/portfolio";

function extractYear(period: string): string {
  const years = Array.from(new Set(period.match(/\b\d{4}\b/g) ?? []));
  return years.length > 0 ? years.join(" – ") : period;
}

const certBrandHover: Record<string, string> = {
  "python-essentials-2":
    "group-hover:text-[#3776AB] dark:group-hover:text-[#4B8BBE]",
  "python-essentials-1":
    "group-hover:text-[#3776AB] dark:group-hover:text-[#4B8BBE]",
  "introduction-to-cybersecurity":
    "group-hover:text-[#047857] dark:group-hover:text-[#34D399]",
};

function CertificationIcon({
  id,
  active,
  size = 14,
}: {
  id: string;
  active: boolean;
  size?: number;
}) {
  const reduced = useReducedMotion();
  const animate = active && !reduced;

  if (id.includes("python")) {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          animate
            ? { scale: [1, 1.14, 1], rotate: [0, -8, 6, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <SiPython size={size} aria-hidden="true" />
      </motion.span>
    );
  }

  if (id.includes("cybersecurity")) {
    return (
      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          animate
            ? { y: [0, -1.5, 0], rotate: [0, -10, 8, 0], scale: [1, 1.1, 1] }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <Lock size={size} strokeWidth={1.75} aria-hidden="true" />
      </motion.span>
    );
  }

  return <AnimatedAwardIcon active={active} size={size} />;
}

export default function CertificationsList({
  expandable = false,
}: {
  expandable?: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const { play } = useSound();
  const reduced = useReducedMotion();

  const initialCerts = certifications.filter((cert) => cert.homepage).slice(0, 3);
  const hasMore = certifications.length > initialCerts.length;
  const visibleCerts = expanded ? certifications : initialCerts;

  return (
    <div>
      <ul aria-label="Certifications" className="m-0 list-none space-y-0.5 p-0">
        {visibleCerts.map((cert, idx) => {
          const isHovered = hoveredId === cert.id;
          const hoverColor = certBrandHover[cert.id] ?? "group-hover:text-ink";
          const rowContent = (
            <span className="flex w-full min-w-0 items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={`flex w-4 shrink-0 items-center justify-center text-muted transition-colors duration-200 ${hoverColor}`}
                >
                  <CertificationIcon id={cert.id} active={isHovered} size={14} />
                </span>
                <span className="truncate text-[13px] leading-[1.4]">
                  <span
                    className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 ${hoverColor}`}
                  >
                    {cert.title}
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
                  <span aria-hidden="true" className="mx-1 text-muted/60">
                    ~
                  </span>
                  <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                    {cert.issuer}
                  </span>
                </span>
              </span>
              {expanded && (
                <span className="shrink-0 font-mono text-[11.5px] text-muted tabular-nums">
                  {extractYear(cert.period)}
                </span>
              )}
            </span>
          );

          return (
            <motion.li
              key={cert.id}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => {
                setHoveredId(cert.id);
                play("seal", idx);
              }}
              onMouseLeave={() => setHoveredId(null)}
            >
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => play("click")}
                  aria-label={`${cert.title} by ${cert.issuer}, opens credential in a new tab`}
                  className="group -mx-2 flex cursor-pointer items-center rounded-md px-2 py-1.5 text-inherit no-underline transition-colors hover:bg-soft/45"
                >
                  {rowContent}
                </a>
              ) : (
                <div className="group -mx-2 flex cursor-default items-center rounded-md px-2 py-1.5">
                  {rowContent}
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>

      {expandable && hasMore && (
        <div className="mt-2.5">
          <SeeAllButton
            icon="award"
            label="See all certs"
            expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            compact
          />
        </div>
      )}
    </div>
  );
}
