import Link from "next/link";
import type { KeyboardEvent } from "react";
import { experience, profile } from "@/data/portfolio";

import { landingTabs as tabs, tabLabels, type LandingTab } from "@/lib/landingTabs";
export type { LandingTab } from "@/lib/landingTabs";

type HeaderProps = {
  activeTab: LandingTab;
  onTabChange: (tab: LandingTab) => void;
};

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const storyHref = experience[0] ? `/companies/${experience[0].id}` : "/experience";

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    let nextTab: LandingTab;
    if (event.key === "Home") nextTab = "bio";
    else if (event.key === "End") nextTab = tabs[tabs.length - 1];
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const direction = event.key === "ArrowRight" ? 1 : -1;
      nextTab = tabs[(tabs.indexOf(activeTab) + direction + tabs.length) % tabs.length];
    } else return;

    event.preventDefault();
    onTabChange(nextTab);
    document.getElementById(`${nextTab}-tab`)?.focus();
  }

  return (
    <header className="site-header">
      <div className="header-identity">
      <h1 className="wordmark"><Link href="/">{profile.name}</Link></h1>
      <nav className="header-socials" aria-label="Social profiles">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" title="GitHub">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M12 .297a12 12 0 0 0-3.793 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.419-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23A11.52 11.52 0 0 1 12 6.098c1.02.005 2.047.138 3.006.404 2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.119 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.625-5.479 5.922.43.372.823 1.102.823 2.222v3.292c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
          </svg>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" title="LinkedIn">
          <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
          </svg>
        </a>
      </nav>
      </div>
      <p className="header-role">{profile.title}</p>
      <div className="section-navigation">
        <div className="landing-tabs" role="tablist" aria-label="Introduction">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`${tab}-tab`}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls={`${tab}-panel`}
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => onTabChange(tab)}
              onKeyDown={handleTabKey}
            >
              {tabLabels[tab]}
            </button>
          ))}
        </div>
        <nav aria-label="Stories and résumé">
          <Link href={`${storyHref}?view=stories&from=${activeTab}`}>Stories →</Link>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé ↗</a>
        </nav>
      </div>
    </header>
  );
}
