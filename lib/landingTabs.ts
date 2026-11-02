export const landingTabs = ["bio", "resume"] as const;
export type LandingTab = typeof landingTabs[number];
export const tabLabels: Record<LandingTab, string> = {
  bio: "Bio", resume: "Background",
};
export function parseLandingTab(value: string | null | undefined): LandingTab {
  if (["experience", "projects", "awards", "stack", "education"].includes(value ?? "")) return "resume";
  return landingTabs.find((tab) => tab === value) ?? "bio";
}
export function landingTabHref(tab: LandingTab) {
  return tab === "bio" ? "/" : `/?tab=${tab}`;
}
