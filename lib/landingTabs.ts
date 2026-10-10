export const landingTabs = ["bio", "experience", "projects", "awards"] as const;
export type LandingTab = typeof landingTabs[number];
export const tabLabels: Record<LandingTab, string> = {
  bio: "Bio", experience: "Experience", projects: "Projects", awards: "Awards",
};
export function parseLandingTab(value: string | null | undefined): LandingTab {
  return landingTabs.find((tab) => tab === value) ?? "bio";
}
export function landingTabHref(tab: LandingTab) {
  return tab === "bio" ? "/" : `/?tab=${tab}`;
}
