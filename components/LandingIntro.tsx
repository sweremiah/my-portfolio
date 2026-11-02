"use client";

import { useTransition, type ReactNode } from "react";
import LoadingIndicator from "@/components/LoadingIndicator";
import { useRouter } from "next/navigation";
import Header, { type LandingTab } from "@/components/Header";
import { landingTabHref } from "@/lib/landingTabs";

type LandingIntroProps = {
  activeTab: LandingTab;
  bio: ReactNode;
  resume: ReactNode;
};

export default function LandingIntro({ activeTab, bio, resume }: LandingIntroProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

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
          {[["summary", "Summary"], ["stack", "Stack"], ["projects", "Projects"], ["background-experience", "Experience"], ["education", "Education"], ["certifications", "Certifications"], ["awards", "Awards"]].map(([id, label]) => (
            <a key={id} href={`#${id}`}><span>{label}</span></a>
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
