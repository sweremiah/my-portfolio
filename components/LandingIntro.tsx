"use client";

import { useTransition, type ReactNode } from "react";
import LoadingIndicator from "@/components/LoadingIndicator";
import { useRouter } from "next/navigation";
import Header, { type LandingTab } from "@/components/Header";
import { landingTabHref } from "@/lib/landingTabs";

type LandingIntroProps = {
  activeTab: LandingTab;
  bio: ReactNode;
  experience: ReactNode;
  projects: ReactNode;
  awards: ReactNode;
  stack: ReactNode;
};

export default function LandingIntro({ activeTab, bio, experience, projects, awards, stack }: LandingIntroProps) {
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
        id="experience-panel"
        className="content-reveal"
        role="tabpanel"
        aria-labelledby="experience-tab"
        tabIndex={0}
        hidden={activeTab !== "experience"}
      >
        {experience}
      </div>
      <div id="projects-panel" className="content-reveal" role="tabpanel" aria-labelledby="projects-tab" tabIndex={0} hidden={activeTab !== "projects"}>
        {projects}
      </div>
      <div id="awards-panel" className="content-reveal" role="tabpanel" aria-labelledby="awards-tab" tabIndex={0} hidden={activeTab !== "awards"}>
        {awards}
      </div>
      <div id="stack-panel" className="content-reveal" role="tabpanel" aria-labelledby="stack-tab" tabIndex={0} hidden={activeTab !== "stack"}>
        {stack}
      </div>

    </>
  );
}
