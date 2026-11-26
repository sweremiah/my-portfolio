"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import LoadingIndicator from "@/components/LoadingIndicator";

type DayEntry = { date: string; count: number; level: number };

const DOT_PALETTE = [
  "var(--heatmap-0)",
  "var(--heatmap-1)",
  "var(--heatmap-2)",
  "var(--heatmap-3)",
  "var(--heatmap-4)",
];

const CELL_PX = 14;
const DAY_MS = 86_400_000;

function isValidDay(value: unknown): value is DayEntry {
  if (!value || typeof value !== "object") return false;
  const d = value as DayEntry;
  return (
    typeof d.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(d.date) &&
    Number.isFinite(Date.parse(d.date)) &&
    Number.isInteger(d.count) &&
    d.count >= 0 &&
    Number.isInteger(d.level) &&
    d.level >= 0 &&
    d.level <= 4
  );
}

const fullDateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const shortMonthFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

export default function ContributionHeatmap() {
  const [days, setDays] = useState<DayEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState<{
    date: string;
    count: number;
    x: number;
    y: number;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/github-contributions", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Feed error");
        const payload: unknown = await res.json();
        const list = (payload as { contributions?: unknown })?.contributions;
        if (
          !Array.isArray(list) ||
          !list.length ||
          list.length > 380 ||
          !list.every(isValidDay)
        ) {
          throw new Error("Invalid contribution payload");
        }
        if (!controller.signal.aborted) {
          setDays([...list].sort((a, b) => a.date.localeCompare(b.date)));
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  const grid = useMemo(() => {
    if (!days?.length) return null;
    const byDate = new Map(days.map((d) => [d.date, d]));
    const firstMs = Date.parse(`${days[0].date}T00:00:00Z`);
    const lastMs = Date.parse(`${days[days.length - 1].date}T00:00:00Z`);
    const startWeekday = new Date(firstMs).getUTCDay();
    const spanDays = startWeekday + Math.round((lastMs - firstMs) / DAY_MS) + 1;
    const weekCols = Math.ceil(spanDays / 7);
    const gridOriginMs = firstMs - startWeekday * DAY_MS;

    const weeks: Array<Array<DayEntry | null>> = [];
    const monthHeaders: Array<{ label: string; col: number; span: number }> = [];
    const rawMonths: Array<{ label: string; col: number }> = [];

    for (let w = 0; w < weekCols; w++) {
      const col: Array<DayEntry | null> = [];
      for (let r = 0; r < 7; r++) {
        const idx = w * 7 + r;
        const iso = new Date(gridOriginMs + idx * DAY_MS)
          .toISOString()
          .slice(0, 10);
        const entry = byDate.get(iso) ?? null;
        col.push(entry);
        if (entry && (iso === days[0].date || iso.endsWith("-01"))) {
          if (!rawMonths.length || w - rawMonths[rawMonths.length - 1].col >= 3) {
            rawMonths.push({
              label: shortMonthFmt.format(new Date(`${iso}T00:00:00Z`)),
              col: w,
            });
          }
        }
      }
      weeks.push(col);
    }

    for (let i = 0; i < rawMonths.length; i++) {
      const nextCol = rawMonths[i + 1]?.col ?? weekCols;
      monthHeaders.push({
        label: rawMonths[i].label,
        col: rawMonths[i].col,
        span: Math.max(1, nextCol - rawMonths[i].col),
      });
    }

    const total = days.reduce((acc, d) => acc + d.count, 0);
    return { weeks, weekCols, monthHeaders, total };
  }, [days]);

  useEffect(() => {
    if (scrollerRef.current && grid) {
      scrollerRef.current.scrollLeft = scrollerRef.current.scrollWidth;
    }
  }, [grid]);

  if (failed) {
    return (
      <p className="text-xs text-muted content-reveal">
        GitHub activity is temporarily unavailable.{" "}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
        >
          View contributions on GitHub ↗
        </a>
      </p>
    );
  }

  if (!grid) {
    return <LoadingIndicator variant="section" label="Loading GitHub activity…" />;
  }

  function inspectCell(target: HTMLElement, entry: DayEntry) {
    const box = containerRef.current?.getBoundingClientRect();
    if (!box) return;
    const rect = target.getBoundingClientRect();
    setHovered({
      date: entry.date,
      count: entry.count,
      x: rect.left - box.left + rect.width / 2,
      y: rect.top - box.top,
    });
  }

  const leadingOffset = grid.monthHeaders[0]?.col ?? 0;

  return (
    <figure
      ref={containerRef}
      onMouseLeave={() => setHovered(null)}
      className="relative content-reveal"
    >
      <div
        ref={scrollerRef}
        onScroll={() => setHovered(null)}
        tabIndex={0}
        role="region"
        aria-label="GitHub daily contribution calendar"
        className="overflow-x-auto pb-1.5 [scrollbar-width:thin]"
      >
        <div style={{ width: grid.weekCols * CELL_PX }} className="mx-auto">
          {/* Month labels */}
          <div
            aria-hidden="true"
            className="mb-1.5 flex h-4 items-center font-mono text-[10px] text-muted"
          >
            {leadingOffset > 0 && (
              <div style={{ width: leadingOffset * CELL_PX }} className="shrink-0" />
            )}
            {grid.monthHeaders.map((m) => (
              <div
                key={`${m.label}-${m.col}`}
                style={{ width: m.span * CELL_PX }}
                className="shrink-0"
              >
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          {/* Circular dot columns */}
          <div className="flex">
            {grid.weeks.map((col, wIdx) => (
              <div
                key={wIdx}
                className="flex flex-col"
                style={{
                  animation: "dot-wave-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both",
                  animationDelay: `${Math.min(wIdx * 6, 320)}ms`,
                }}
              >
                {col.map((cell, rIdx) => {
                  if (!cell) {
                    return (
                      <span
                        key={rIdx}
                        aria-hidden="true"
                        className="flex h-[14px] w-[14px] items-center justify-center"
                      />
                    );
                  }
                  const formatted = fullDateFmt.format(
                    new Date(`${cell.date}T00:00:00Z`)
                  );
                  const ariaText = `${formatted}: ${cell.count} ${
                    cell.count === 1 ? "contribution" : "contributions"
                  }`;
                  const highContrastText =
                    cell.level >= 3
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-900 dark:text-zinc-100";

                  return (
                    <button
                      key={cell.date}
                      type="button"
                      aria-label={ariaText}
                      onMouseEnter={(e) => inspectCell(e.currentTarget, cell)}
                      onFocus={(e) => inspectCell(e.currentTarget, cell)}
                      onBlur={() => setHovered(null)}
                      className="group flex h-[14px] w-[14px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink"
                    >
                      <span
                        style={{ backgroundColor: DOT_PALETTE[cell.level] }}
                        className={`inline-flex h-[11px] w-[11px] items-center justify-center rounded-full font-mono text-[6.5px] font-semibold leading-none tabular-nums transition-transform duration-150 group-hover:scale-125 group-hover:ring-1 group-hover:ring-ink/50 ${
                          cell.count > 0 ? highContrastText : ""
                        }`}
                      >
                        {cell.count > 0 && cell.count < 100 ? cell.count : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gliding Tooltip */}
      {hovered && (
        <div
          role="tooltip"
          style={{
            left: `clamp(68px, ${hovered.x}px, calc(100% - 68px))`,
            top: Math.max(0, hovered.y - 8),
          }}
          className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-mono text-[11px] text-surface shadow-md transition-[left,top,opacity] duration-150 ease-out"
        >
          <span>
            {fullDateFmt.format(new Date(`${hovered.date}T00:00:00Z`))} ·{" "}
            <strong className="font-semibold tabular-nums">
              {hovered.count}
            </strong>{" "}
            {hovered.count === 1 ? "commit" : "contributions"}
          </span>
        </div>
      )}

      {/* Legend & Total */}
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[11px] text-muted">
        <span className="tabular-nums">
          {grid.total} contributions · past year
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span>Less</span>
          {DOT_PALETTE.map((color) => (
            <i
              key={color}
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
          <span>More</span>
        </span>
      </figcaption>
    </figure>
  );
}
