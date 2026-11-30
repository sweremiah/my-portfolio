"use client";

import type { ReactNode } from "react";
import type { LandingTab } from "@/lib/landingTabs";

type LandingIntroProps = {
  activeTab: LandingTab;
  bio: ReactNode;
  resume: ReactNode;
};

export default function LandingIntro({
  activeTab,
  bio,
  resume,
}: LandingIntroProps) {
  return (
    <div className="content-reveal">
      {activeTab === "resume" ? resume : bio}
    </div>
  );
}
