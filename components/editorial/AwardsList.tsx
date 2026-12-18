"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Mic, MonitorCog } from "lucide-react";
import {
  AnimatedTrophyIcon,
  SeeAllButton,
} from "@/components/editorial/AnimatedIcons";
import { useSound } from "@/components/SoundProvider";
import { awards } from "@/data/portfolio";

type AwardWithOptionalUrl = (typeof awards)[number] & {
  url?: string;
  link?: string;
};

const PREVIEW_WIDTH = 220;
const PREVIEW_HEIGHT = 165;
const CURSOR_OFFSET_X = 20;
const CURSOR_OFFSET_Y = 20;
const VIEWPORT_PADDING = 16;

const awardBrandHover: Record<string, string> = {
  "sla-osa": "group-hover:text-[#B45309] dark:group-hover:text-[#FBBF24]",
  "cpe-breadboard-2023":
    "group-hover:text-[#047857] dark:group-hover:text-[#34D399]",
  "icpep-breadboard-2023":
    "group-hover:text-[#0369A1] dark:group-hover:text-[#38BDF8]",
  sla: "group-hover:text-[#0038A8] dark:group-hover:text-[#60A5FA]",
  altruhack: "group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]",
};

function clampPreviewPosition(clientX: number, clientY: number) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  let x = clientX + CURSOR_OFFSET_X;
  if (x + PREVIEW_WIDTH + VIEWPORT_PADDING > vw) {
    x = clientX - PREVIEW_WIDTH - CURSOR_OFFSET_X;
  }
  x = Math.max(VIEWPORT_PADDING, Math.min(x, vw - PREVIEW_WIDTH - VIEWPORT_PADDING));

  let y = clientY - PREVIEW_HEIGHT - CURSOR_OFFSET_Y;
  if (y < VIEWPORT_PADDING) {
    y = clientY + CURSOR_OFFSET_Y;
  }
  y = Math.max(VIEWPORT_PADDING, Math.min(y, vh - PREVIEW_HEIGHT - VIEWPORT_PADDING));

  return { x, y };
}

function AwardIcon({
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

export default function AwardsList({
  compact = false,
  homepageOnly = false,
  expandable = false,
}: {
  compact?: boolean;
  homepageOnly?: boolean;
  expandable?: boolean;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { play } = useSound();
  const reduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, {
    stiffness: reduced ? 1000 : 320,
    damping: reduced ? 100 : 28,
    mass: 0.45,
  });
  const smoothY = useSpring(rawY, {
    stiffness: reduced ? 1000 : 320,
    damping: reduced ? 100 : 28,
    mass: 0.45,
  });

  const visibleAwards = (
    homepageOnly && !expanded
      ? awards.filter((award) => award.homepage).slice(0, 3)
      : awards
  ) as AwardWithOptionalUrl[];

  const hoveredAward = visibleAwards.find((award) => award.id === hoveredId);

  function handleItemEnter(
    awardId: string,
    idx: number,
    event: MouseEvent<HTMLLIElement>
  ) {
    const pos = clampPreviewPosition(event.clientX, event.clientY);
    if (hoveredId === null) {
      rawX.set(pos.x);
      rawY.set(pos.y);
      smoothX.jump(pos.x);
      smoothY.jump(pos.y);
    } else {
      rawX.set(pos.x);
      rawY.set(pos.y);
    }
    setHoveredId(awardId);
    play("medal", idx);
  }

  function handleListMouseMove(event: MouseEvent<HTMLUListElement>) {
    if (hoveredId === null) return;
    const pos = clampPreviewPosition(event.clientX, event.clientY);
    rawX.set(pos.x);
    rawY.set(pos.y);
  }

  const previewOverlay = mounted
    ? createPortal(
          <AnimatePresence>
            {hoveredAward?.image && (
              <motion.div
                key="award-cursor-preview"
                aria-hidden="true"
                style={{ x: smoothX, y: smoothY, width: PREVIEW_WIDTH }}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed left-0 top-0 z-50 hidden overflow-hidden rounded-lg border border-line bg-paper p-1 shadow-[0_14px_36px_rgba(0,0,0,0.22)] md:block"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-soft">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredAward.id}
                      src={hoveredAward.image}
                      alt=""
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <div className={compact ? undefined : "px-5 sm:px-6"}>
      <ul
        aria-label="Recognition and awards"
        onMouseMove={handleListMouseMove}
        onMouseLeave={() => setHoveredId(null)}
        className="m-0 list-none space-y-0.5 p-0"
      >
        {visibleAwards.map((award, idx) => {
          const displayTitle = award.short_title ?? award.title;
          const [mainTitle, placement] = displayTitle.split(/\s*(?:~|—)\s*/);
          const isHovered = hoveredId === award.id;
          const href = award.url || award.link;

          const hoverColor =
            awardBrandHover[award.id] ?? "group-hover:text-ink";

          const rowInner = (
            <>
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={`flex w-4 shrink-0 items-center justify-center text-muted transition-colors duration-200 ${hoverColor}`}
                >
                  <AwardIcon id={award.id} active={isHovered} size={14} />
                </span>
                <span
                  className={`truncate leading-[1.4] ${
                    compact ? "text-[13px]" : "text-[14px]"
                  }`}
                >
                  <span
                    className={`relative inline-block pb-[2px] font-semibold tracking-[-0.01em] text-ink transition-colors duration-200 ${hoverColor}`}
                  >
                    {mainTitle}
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
                  {placement && (
                    <>
                      <span aria-hidden="true" className="mx-1 text-muted/60">
                        ~
                      </span>
                      <span className="font-normal text-muted transition-colors duration-200 group-hover:text-ink/80">
                        {placement}
                      </span>
                    </>
                  )}
                </span>
              </span>

              {!compact && (
                <span className="shrink-0 whitespace-nowrap text-right text-[12.5px] text-muted">
                  {award.company}
                </span>
              )}
            </>
          );

          return (
            <motion.li
              key={award.id}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={(e) => handleItemEnter(award.id, idx, e)}
            >
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => play("click")}
                  className="group -mx-2 flex cursor-pointer items-center justify-between gap-2.5 rounded-md px-2 py-2 text-inherit no-underline transition-colors hover:bg-soft/45 active:bg-soft/65 sm:py-1.5"
                >
                  {rowInner}
                </a>
              ) : (
                <div className="group -mx-2 flex cursor-default items-center justify-between gap-2.5 rounded-md px-2 py-2 transition-colors hover:bg-soft/45 sm:py-1.5">
                  {rowInner}
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>

      {expandable && (
        <div className="mt-2.5">
          <SeeAllButton
            icon="trophy"
            label="See all awards"
            expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            compact={compact}
          />
        </div>
      )}

      {previewOverlay}
    </div>
  );
}
