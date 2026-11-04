"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import LoadingIndicator from "@/components/LoadingIndicator";
import { useRouter } from "next/navigation";
import Header, { type LandingTab } from "@/components/Header";
import { landingTabHref } from "@/lib/landingTabs";

type LandingIntroProps = {
  activeTab: LandingTab;
  bio: ReactNode;
  resume: ReactNode;
};

const backgroundSections = [["summary", "Summary"], ["stack", "Stack"], ["projects", "Projects"], ["background-experience", "Experience"], ["education", "Education"], ["certifications", "Certifications"], ["awards", "Awards"]];

export default function LandingIntro({ activeTab, bio, resume }: LandingIntroProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeSection, setActiveSection] = useState("summary");

  useEffect(() => {
    if (activeTab !== "resume") return;
    const update = () => {
      const threshold = window.innerHeight * 0.3;
      const sections = backgroundSections.map(([id]) => document.getElementById(id)).filter((section): section is HTMLElement => section !== null);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? sections.at(-1) : sections.filter((section) => section.getBoundingClientRect().top <= threshold).at(-1);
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

  function changeTab(tab: LandingTab) {
    if (tab === activeTab) return;
    startTransition(() => {
      router.replace(landingTabHref(tab), { scroll: false });
    });
  }

  return (
    <>
      <Header activeTab={activeTab} onTabChange={changeTab} />
      {activeTab === "resume" && (
        <nav className="resume-navigation" aria-label="Background sections">
          {backgroundSections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}><span>{label}</span></a>
          ))}
        </nav>
      )}
      {isPending && <LoadingIndicator label="Loading section…" />}
      <div
        id="bio-panel"
        className="content-reveal"
        role="tabpanel"
        aria-labelledby="bio-tab"
        tabIndex={0}
        hidden={activeTab !== "bio"}
      >
        {bio}
      </div>
      <div
        id="resume-panel"
        className="content-reveal"
        role="tabpanel"
        aria-labelledby="resume-tab"
        tabIndex={0}
        hidden={activeTab !== "resume"}
      >
        {resume}
      </div>

    </>
  );
}
