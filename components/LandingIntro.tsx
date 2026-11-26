"use client";

import { useEffect, useState, type ReactNode } from "react";
import SectionRail, { type SectionRailItem } from "@/components/SectionRail";
import type { LandingTab } from "@/lib/landingTabs";

type LandingIntroProps = {
  activeTab: LandingTab;
  bio: ReactNode;
  resume: ReactNode;
};

const homeRailItems: SectionRailItem[] = [
  { id: "intro", label: "Introduction", detail: "Overview & key metrics" },
  { id: "building", label: "Building lately", detail: "Active work in flight" },
  { id: "selected-projects", label: "Selected work", detail: "Featured case studies" },
  { id: "experience", label: "Experience", detail: "Roles & organizations" },
  { id: "stack", label: "Tech stack", detail: "Tools & languages" },
  { id: "contributions", label: "GitHub activity", detail: "Yearly commit calendar" },
  { id: "contact", label: "Contact", detail: "Channels & résumé" },
];

const backgroundSections = [
  ["summary", "Summary"],
  ["stack", "Stack"],
  ["projects", "Projects"],
  ["background-experience", "Experience"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["awards", "Awards"],
] as const;

const resumeRailItems: SectionRailItem[] = backgroundSections.map(
  ([id, label]) => ({ id, label })
);

export default function LandingIntro({
  activeTab,
  bio,
  resume,
}: LandingIntroProps) {
  const [activeSection, setActiveSection] = useState("summary");

  useEffect(() => {
    if (activeTab !== "resume") return;
    const update = () => {
      const threshold = window.innerHeight * 0.3;
      const sections = backgroundSections
        .map(([id]) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const current = atBottom
        ? sections.at(-1)
        : sections
            .filter((section) => section.getBoundingClientRect().top <= threshold)
            .at(-1);
      setActiveSection(current?.id ?? "summary");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [activeTab]);

  if (activeTab === "resume") {
    return (
      <div className="content-reveal">
        <SectionRail items={resumeRailItems} />
        <nav
          aria-label="Background sections"
          className="sticky top-[57px] z-30 flex items-center gap-1 overflow-x-auto border-b border-line bg-surface/90 px-4 py-2 backdrop-blur-md sm:px-6"
        >
          {backgroundSections.map(([id, label]) => {
            const isCurrent = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isCurrent ? "location" : undefined}
                className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isCurrent
                    ? "bg-ink text-surface font-medium"
                    : "text-muted hover:bg-surface-hover hover:text-ink"
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>
        {resume}
      </div>
    );
  }

  return (
    <div className="content-reveal">
      <SectionRail items={homeRailItems} />
      {bio}
    </div>
  );
}
