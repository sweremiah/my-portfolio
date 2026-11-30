"use client";

import { useRef, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/portfolio";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function HeroIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType === "touch") return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--hy", `${event.clientY - rect.top}px`);
    el.style.setProperty("--hero-hover", "1");
  }

  function handlePointerLeave() {
    const el = sectionRef.current;
    if (!el) return;
    el.style.setProperty("--hero-hover", "0");
  }

  return (
    <section
      ref={sectionRef}
      id="intro"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative scroll-mt-20 overflow-hidden bg-surface-subtle/60 px-4 pb-10 pt-5 dark:bg-surface-subtle/45 sm:px-6 sm:pb-12 sm:pt-6"
      aria-labelledby="hero-heading"
    >
      {/* Highlight wash + architectural blueprint backdrop + pointer spotlight */}
      <div
        aria-hidden="true"
        className="hero-highlight-wash pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-blueprint pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-blueprint-spotlight pointer-events-none absolute inset-0"
      />

      {/* Corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 select-none font-mono text-[10px] leading-none text-line-strong"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-2.5 select-none font-mono text-[10px] leading-none text-line-strong"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 select-none font-mono text-[10px] leading-none text-line-strong"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 select-none font-mono text-[10px] leading-none text-line-strong"
      >
        +
      </span>

      <div className="relative z-10">
        {/* Top Masthead Bar */}
        <motion.div
          initial={reduced ? false : { opacity: 0.92, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-line-strong/65 pb-5"
        >
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold tracking-[-0.02em] text-ink">
              {profile.name}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-muted">
              <MapPin size={11} aria-hidden="true" />
              <span>{profile.location}</span>
            </p>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <CommandMenu />
            <ThemeToggle />
          </div>
        </motion.div>

        {/* Primary Statement Stage */}
        <motion.div
          initial={reduced ? false : { opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.05, ease: EASE }}
          className="pt-7 sm:pt-9"
        >
          <h1
            id="hero-heading"
            className="max-w-[16ch] text-[30px] font-semibold leading-[1.06] tracking-[-0.04em] text-ink sm:text-[42px]"
            style={{ textWrap: "balance" }}
          >
            Software that makes everyday work simpler.
          </h1>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-muted">
            Most days, I manually code with AI tools, and after work I learn and
            build web projects.
          </p>

          <div className="mt-5">
            <Badge
              tone="pill"
              className="bg-surface shadow-[0_2px_8px_-4px_rgba(9,9,11,0.12)] dark:shadow-[0_2px_8px_-4px_rgba(0,0,0,0.5)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.status}
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
