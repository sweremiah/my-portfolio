"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import type { LandingTab } from "@/lib/landingTabs";
import { experience, projects } from "@/data/portfolio";
import { blogs } from "@/data/blogs";

const groups = [
  {
    id: "writing",
    label: "Writing",
    items: blogs.map((blog) => ({
      title: blog.title,
      href: `/blogs/${blog.slug}`,
    })),
  },
  {
    id: "experience",
    label: "Experience",
    items: experience.map((company) => ({
      title: company.company,
      href: `/companies/${company.id}`,
    })),
  },
  {
    id: "projects",
    label: "Projects",
    items: projects.map((project) => ({
      title: project.title,
      href: `/work/${
        project.id === "sales-mobility-approval" ? "sales-mobility" : project.id
      }`,
    })),
  },
];

export default function DetailSidebar({
  activePath,
  returnTab,
}: {
  activePath: string;
  returnTab: LandingTab;
}) {
  const initialGroup = groups.findIndex((group) =>
    group.items.some((item) => item.href === activePath)
  );
  const [selected, setSelected] = useState(Math.max(0, initialGroup));
  const [choices, setChoices] = useState<Record<string, string>>({});

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft")
      next = (index + groups.length - 1) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`stories-${groups[next].id}-tab`)?.focus();
  }

  return (
    <section
      aria-labelledby="stories-heading"
      className="border-b border-dashed border-line bg-soft/35 px-5 py-4 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="stories-heading"
          className="m-0 text-[13.5px] font-semibold tracking-[-0.01em] text-ink"
        >
          Stories
        </h2>
        <div
          className="flex items-center gap-1 rounded-[8px] border border-line bg-paper p-0.5"
          role="tablist"
          aria-label="Story categories"
        >
          {groups.map((group, index) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              id={`stories-${group.id}-tab`}
              aria-selected={selected === index}
              aria-controls={`stories-${group.id}-panel`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => handleKey(event, index)}
              className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selected === index
                  ? "bg-soft font-medium text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>

      {groups.map((group, index) => {
        const current = group.items.some((item) => item.href === activePath)
          ? activePath
          : group.items[0]?.href ?? "/";
        const choice = choices[group.id] ?? current;
        const isReading = choice === activePath;
        return (
          <div
            key={group.id}
            role="tabpanel"
            id={`stories-${group.id}-panel`}
            aria-labelledby={`stories-${group.id}-tab`}
            hidden={selected !== index}
            className="mt-3"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
              <div className="min-w-0 flex-1">
                <label
                  htmlFor={`story-picker-${group.id}`}
                  className="mb-1 block font-mono text-[11px] text-muted"
                >
                  {group.label} · {group.items.length}{" "}
                  {group.items.length === 1 ? "story" : "stories"}
                </label>
                <div className="relative">
                  <select
                    id={`story-picker-${group.id}`}
                    value={choice}
                    onChange={(event) =>
                      setChoices((previous) => ({
                        ...previous,
                        [group.id]: event.target.value,
                      }))
                    }
                    className="block w-full appearance-none rounded-[8px] border border-line bg-surface py-2 pl-3 pr-9 text-xs text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
                  >
                    {group.items.map((item) => (
                      <option key={item.href} value={item.href}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                </div>
              </div>
              {isReading ? (
                <a
                  href="#story-title"
                  className="tactile-surface inline-flex items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 font-mono text-xs text-ink"
                >
                  <span>Read below</span>
                  <ArrowDown size={13} aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={`${choice}?view=stories&from=${returnTab}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-ink px-3 py-2 font-mono text-xs font-medium text-paper transition-opacity hover:opacity-90"
                >
                  <span>Read story</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
