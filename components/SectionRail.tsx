"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/cn";

export type SectionRailItem = {
  id: string;
  label: string;
  detail?: string;
};

const WAVE_SCALES = [1, 0.78, 0.62, 0.46];

function WaveTick({ scale, active }: { scale: number; active: boolean }) {
  const reduced = useReducedMotion();
  const springScale = useSpring(scale, {
    stiffness: 260,
    damping: 28,
    mass: 0.8,
  });

  useEffect(() => {
    if (reduced) {
      springScale.jump(scale);
    } else {
      springScale.set(scale);
    }
  }, [scale, reduced, springScale]);

  return (
    <motion.span
      aria-hidden="true"
      style={{ scaleX: springScale }}
      className={cn(
        "block h-0.5 w-full origin-left rounded-full transition-colors duration-200",
        active ? "bg-ink" : "bg-muted/35 group-hover:bg-muted"
      )}
    />
  );
}

export default function SectionRail({
  items,
  className,
}: {
  items: SectionRailItem[];
  className?: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;

    const update = () => {
      const threshold = window.innerHeight * 0.36;
      const targets = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);
      if (!targets.length) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (nearBottom) {
        setActiveId(targets[targets.length - 1].id);
        return;
      }

      const passed = targets.filter(
        (el) => el.getBoundingClientRect().top <= threshold
      );
      setActiveId((passed[passed.length - 1] ?? targets[0]).id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  return (
    <nav
      aria-label="Page sections"
      className={cn(
        "fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-2.5 xl:flex",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-0 border-l border-dashed border-line-strong/70"
      />
      {items.map((item, idx) => {
        const isCurrent = item.id === activeId;
        const dist = Math.abs(activeIdx - idx);
        const scale = WAVE_SCALES[Math.min(dist, WAVE_SCALES.length - 1)];

        return (
          <Tooltip key={item.id}>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label={item.label}
                aria-current={isCurrent ? "location" : undefined}
                onClick={() => jumpTo(item.id)}
                className="group -my-1 flex w-12 cursor-pointer items-center py-1.5 pl-0.5 focus-visible:outline-none"
              >
                <WaveTick scale={scale} active={isCurrent} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={10}>
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-xs font-medium">{item.label}</span>
                {item.detail && (
                  <span className="font-mono text-[10px] opacity-75">
                    {item.detail}
                  </span>
                )}
              </div>
            </TooltipContent>
          </Tooltip>
        );
      })}
    </nav>
  );
}
