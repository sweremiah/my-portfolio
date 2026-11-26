"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Blocks,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type RolodexEntry = {
  id: string;
  label: string;
  icon: LucideIcon;
  tint: string;
};

const ROLODEX_ITEMS: RolodexEntry[] = [
  { id: "laravel", label: "Laravel", icon: Layers, tint: "#ef4444" },
  { id: "vue", label: "Vue.js", icon: Blocks, tint: "#10b981" },
  { id: "nextjs", label: "Next.js", icon: Globe, tint: "var(--ink)" },
  { id: "ts", label: "TypeScript", icon: GitBranch, tint: "#3b82f6" },
  { id: "mysql", label: "MySQL & M3", icon: Database, tint: "#f59e0b" },
  { id: "iot", label: "Arduino & IoT", icon: Cpu, tint: "#14b8a6" },
  { id: "cv", label: "Python & YOLO", icon: Eye, tint: "#8b5cf6" },
  { id: "n8n", label: "Automation", icon: Workflow, tint: "#ec4899" },
];

const PILL_H = 38;
const STEP_Y = 38;
const VISIBLE_RADIUS = 2;

export default function StackRolodex() {
  const [step, setStep] = useState({ cur: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const total = ROLODEX_ITEMS.length;
  const half = Math.floor(total / 2);
  const viewportHeight = (VISIBLE_RADIUS * 2 + 1) * STEP_Y;

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      setStep((s) => ({ cur: s.cur + 1, prev: s.cur }));
    }, 2100);
    return () => clearInterval(timer);
  }, [paused, reduced]);

  function wrappedDelta(idx: number, activeStep: number) {
    const mod = (((idx - activeStep) % total) + total) % total;
    return mod > half ? mod - total : mod;
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="card-surface mb-4 flex flex-col items-center justify-between gap-4 overflow-hidden rounded-lg bg-surface-subtle/30 px-5 py-4 sm:flex-row"
    >
      <div className="text-center sm:text-left">
        <p className="text-sm font-semibold tracking-[-0.015em] text-ink">
          Core engineering toolkit
        </p>
        <p className="mt-0.5 font-mono text-xs text-muted">
          Enterprise ERP, web platforms, automation & embedded hardware
        </p>
      </div>

      <ul
        aria-label="Highlighted technologies"
        className="relative w-48 shrink-0 list-none p-0"
        style={{
          height: viewportHeight,
          maskImage:
            "linear-gradient(to bottom, transparent, black 28%, black 72%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 28%, black 72%, transparent)",
        }}
      >
        {ROLODEX_ITEMS.map((entry, idx) => {
          const d = wrappedDelta(idx, step.cur);
          const prevD = wrappedDelta(idx, step.prev);
          const jumped = Math.abs(d - prevD) > 1;
          const absD = Math.abs(d);
          const Icon = entry.icon;
          const isCenter = d === 0;

          return (
            <motion.li
              key={entry.id}
              initial={false}
              style={{
                height: PILL_H,
                top: "50%",
                marginTop: -PILL_H / 2,
                zIndex: total - absD,
              }}
              animate={{
                y: d * STEP_Y,
                scale: 1 - absD * 0.12,
                opacity: absD > VISIBLE_RADIUS ? 0 : 1 - absD * 0.42,
              }}
              transition={
                jumped || reduced
                  ? { duration: 0 }
                  : { duration: 0.46, ease: [0.22, 1, 0.36, 1] }
              }
              className={`absolute inset-x-0 mx-auto flex w-44 items-center justify-center gap-2 rounded-full border px-3.5 font-mono text-xs font-medium ${
                isCenter
                  ? "border-line-strong bg-surface text-ink shadow-sm"
                  : "border-line/60 bg-surface-subtle/60 text-muted"
              }`}
            >
              <Icon
                size={14}
                aria-hidden="true"
                style={isCenter ? { color: entry.tint } : undefined}
                className="shrink-0 transition-colors duration-300"
              />
              <span className="truncate">{entry.label}</span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
