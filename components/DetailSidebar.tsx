"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import type { LandingTab } from "@/lib/landingTabs";
import { experience, projects } from "@/data/portfolio";
import { blogs } from "@/data/blogs";

const groups = [
  { id: "writing", label: "Writing", items: blogs.map((blog) => ({ title: blog.title, href: `/blogs/${blog.slug}` })) },
  { id: "experience", label: "Experience", items: experience.map((company) => ({ title: company.company, href: `/companies/${company.id}` })) },
  { id: "projects", label: "Projects", items: projects.map((project) => ({ title: project.title, href: `/work/${project.id === "sales-mobility-approval" ? "sales-mobility" : project.id}` })) },
];

export default function DetailSidebar({ activePath, returnTab }: { activePath: string; returnTab: LandingTab }) {
  const initialGroup = groups.findIndex((group) => group.items.some((item) => item.href === activePath));
  const [selected, setSelected] = useState(Math.max(0, initialGroup));
  const [choices, setChoices] = useState<Record<string, string>>({});

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % groups.length;
    else if (event.key === "ArrowLeft") next = (index + groups.length - 1) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`stories-${groups[next].id}-tab`)?.focus();
  }

  return (
    <section className="stories-browser" aria-labelledby="stories-heading">
      <div className="stories-toolbar">
        <h2 id="stories-heading">Stories</h2>
        <div className="stories-tabs" role="tablist" aria-label="Story categories">
          {groups.map((group, index) => (
            <button key={group.id} type="button" role="tab" id={`stories-${group.id}-tab`}
              aria-selected={selected === index} aria-controls={`stories-${group.id}-panel`}
              tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={(event) => handleKey(event, index)}>
              {group.label}
            </button>
          ))}
        </div>
      </div>
      {groups.map((group, index) => {
        const current = group.items.some((item) => item.href === activePath) ? activePath : group.items[0].href;
        const choice = choices[group.id] ?? current;
        const isReading = choice === activePath;
        return (
          <div key={group.id} role="tabpanel" id={`stories-${group.id}-panel`}
            aria-labelledby={`stories-${group.id}-tab`} hidden={selected !== index}>
            <div className="story-picker-row">
              <div className="story-picker-field">
                <label htmlFor={`story-picker-${group.id}`}>{group.label} <span> / {group.items.length} {group.items.length === 1 ? "story" : "stories"}</span></label>
                <div className="story-picker-control">
                  <select id={`story-picker-${group.id}`} value={choice}
                    onChange={(event) => setChoices((previous) => ({ ...previous, [group.id]: event.target.value }))}>
                    {group.items.map((item) => <option key={item.href} value={item.href}>{item.title}</option>)}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </div>
              </div>
              {isReading ? (
                <a className="story-picker-action" href="#main-content">Read below <ArrowDown size={15} aria-hidden="true" /></a>
              ) : (
                <Link className="story-picker-action" href={`${choice}?view=stories&from=${returnTab}`}>Read story <ArrowUpRight size={15} aria-hidden="true" /></Link>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
