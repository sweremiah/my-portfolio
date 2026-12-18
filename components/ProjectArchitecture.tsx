"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ClipboardList,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  Database,
  Play,
} from "lucide-react";

const steps = [
  {
    title: "Create count tags",
    tool: "Count Tag QR",
    icon: ClipboardList,
    detail:
      "Identify the distinct items in a display, warehouse, or floorstock location, then generate the corresponding QR count tags.",
  },
  {
    title: "Branch capture",
    tool: "Vue.js",
    icon: ClipboardList,
    detail:
      "Inventory Count records the item number, QR count-tag reference, branch, and counted quantity.",
  },
  {
    title: "Keep it local",
    tool: "IndexedDB",
    icon: HardDrive,
    detail:
      "Local storage supports inventory capture when connectivity is unreliable, so branch work can continue offline.",
  },
  {
    title: "Synchronize",
    tool: "Laravel · REST APIs",
    icon: RefreshCw,
    detail:
      "After user confirmation, locally retained counts can be submitted to the departmental approval system when connectivity is available.",
  },
  {
    title: "Review & approve",
    tool: "Approval workflow",
    icon: ShieldCheck,
    detail:
      "Sales Mobility Approval routes counts to the responsible departments, which verify quantities before the final ERP handoff.",
  },
  {
    title: "Inventory update",
    tool: "Infor M3",
    icon: Database,
    detail:
      "Approved inventory data feeds inventory updates in Infor M3, with PDF and Excel exports supporting reporting.",
  },
];

export default function ProjectArchitecture() {
  const [selected, setSelected] = useState(0);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState(
    "Select any step to explore the workflow."
  );
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useReducedMotion();

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    []
  );

  useEffect(() => {
    if (reduced && timer.current) {
      clearInterval(timer.current);
      setRunning(false);
      setStatus("Motion reduced. Explore each step using the buttons.");
    }
  }, [reduced]);

  function run() {
    if (running) return;
    setSelected(0);
    if (reduced) {
      setStatus(
        "Simulated flow: count tags / capture / local storage / submission / approval / Infor M3. No real data is sent."
      );
      return;
    }
    setRunning(true);
    setStatus("Simulated inventory count started. No real data is sent.");
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      if (step < steps.length) setSelected(step);
      else {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setRunning(false);
        setStatus("Simulation complete. The count has moved through all stages.");
      }
    }, 1000);
  }

  const active = steps[selected];

  return (
    <section
      className="my-8"
      aria-labelledby="architecture-heading"
      id="architecture"
    >
      <div className="mb-4">
        <h2
          id="architecture-heading"
          className="text-base font-semibold tracking-[-0.02em] text-ink"
        >
          From branch count to inventory update
        </h2>
        <p className="mt-1 text-sm text-muted">
          Count Tag QR, Inventory Count, and Sales Mobility Approval connect
          preparation, capture, departmental review, and Infor M3.
        </p>
      </div>

      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-subtle/60 px-4 py-2.5 font-mono text-[11px] text-muted">
          <span>branch inventory / connected workflow</span>
          <span>Conceptual walkthrough</span>
        </div>

        <div
          className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-2"
          aria-label="Inventory workflow stages"
        >
          {steps.map((step, index) => {
            const isSelected = selected === index;
            const Icon = step.icon;
            return (
              <button
                key={step.title}
                type="button"
                aria-pressed={isSelected}
                aria-controls="flow-explanation"
                disabled={running}
                onClick={() => setSelected(index)}
                className={`flex items-start gap-3 rounded-md border p-3 text-left transition-colors disabled:cursor-default ${
                  isSelected
                    ? "border-ink bg-surface-subtle text-ink"
                    : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <Icon
                  size={17}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-xs font-semibold text-ink">
                      {step.title}
                    </strong>
                    <span className="font-mono text-[10px] text-muted tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <small className="mt-0.5 block font-mono text-[11px] text-muted">
                    {step.tool}
                  </small>
                </div>
              </button>
            );
          })}
        </div>

        <div className="border-t border-line bg-surface-subtle/35 p-4">
          <div id="flow-explanation">
            <p className="font-mono text-xs font-medium text-ink">
              Step 0{selected + 1} · {active.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {active.detail}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={run}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 font-mono text-xs font-medium text-surface transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
            >
              <Play size={13} aria-hidden="true" />
              <span>{running ? "Running simulation…" : "Run demo"}</span>
            </button>
            <p className="font-mono text-[11px] text-muted" role="status">
              {status}
            </p>
          </div>
        </div>
      </div>

      <details className="mt-3 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm">
        <summary className="cursor-pointer font-mono text-xs text-muted hover:text-ink">
          Read the complete flow
        </summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-muted">
          {steps.map((step) => (
            <li key={step.title}>
              <strong className="font-semibold text-ink">{step.title}:</strong>{" "}
              {step.detail}
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
