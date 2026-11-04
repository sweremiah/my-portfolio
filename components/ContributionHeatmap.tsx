"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
import LoadingIndicator from "@/components/LoadingIndicator";

type Day = { date: string; count: number; level: number };
const colors = ["var(--border)", "#729c51", "#95bd62", "#b8d783", "#d9edaa"];

function isDay(value: unknown): value is Day {
  if (!value || typeof value !== "object") return false;
  const day = value as Day;
  return typeof day.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date)
    && Number.isFinite(Date.parse(day.date))
    && Number.isInteger(day.count) && day.count >= 0
    && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4;
}

export default function ContributionHeatmap() {
  const username = new URL(profile.github).pathname.split("/").filter(Boolean)[0];
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/github-contributions", { signal: controller.signal });
        if (!response.ok) throw new Error("Contribution feed unavailable");
        const data: unknown = await response.json();
        const entries = (data as { contributions?: unknown })?.contributions;
        if (!Array.isArray(entries) || !entries.length || entries.length > 378 || !entries.every(isDay)) {
          throw new Error("Invalid contribution data");
        }
        if (!controller.signal.aborted) setDays([...entries].sort((a, b) => a.date.localeCompare(b.date)));
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  if (failed) {
    return <p className="activity-note content-reveal">GitHub activity is temporarily unavailable. <a href={profile.github}>View contributions on GitHub ↗</a></p>;
  }
  if (!days) return <LoadingIndicator variant="section" label="Loading GitHub activity…" />;

  const start = Date.parse(`${days[0].date}T00:00:00Z`);
  const offset = new Date(start).getUTCDay();
  const position = (date: string) => Math.round((Date.parse(`${date}T00:00:00Z`) - start) / 86400000) + offset;
  const weeks = Math.floor(position(days[days.length - 1].date) / 7) + 1;
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const months = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

  return (
    <figure className="contribution-figure content-reveal">
      <div className="contribution-scroll" tabIndex={0} role="region" aria-label="GitHub contribution calendar; scroll horizontally on smaller screens">
        <svg width={weeks * 12 + 28} height="116" role="img" aria-labelledby="contributions-title contributions-description">
          <title id="contributions-title">{`GitHub contributions by ${username}`}</title>
          <desc id="contributions-description">{`${total} contributions from ${days[0].date} to ${days[days.length - 1].date}. Brighter squares indicate more contributions.`}</desc>
          {["Mon", "Wed", "Fri"].map((label, index) => <text key={label} x="0" y={39 + index * 24} className="heatmap-label">{label}</text>)}
          {days.map((day) => {
            const slot = position(day.date);
            const x = 28 + Math.floor(slot / 7) * 12;
            const y = 20 + slot % 7 * 12;
            return (
              <g key={day.date}>
                {day.date.endsWith("-01") && <text x={x} y="10" className="heatmap-label">{months.format(new Date(`${day.date}T00:00:00Z`))}</text>}
                <rect x={x} y={y} width="9" height="9" rx="2" fill={colors[day.level]}>
                  <title>{`${day.count} contributions on ${day.date}`}</title>
                </rect>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="contribution-caption">
        <span>{total} contributions · past year</span>
        <span className="contribution-legend" aria-hidden="true">Less {colors.map((color) => <i key={color} style={{ background: color }} />)} More</span>
      </figcaption>
    </figure>
  );
}
