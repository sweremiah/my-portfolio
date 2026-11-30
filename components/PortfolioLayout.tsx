import type { ReactNode } from "react";
import PortfolioShell from "@/components/PortfolioShell";

type PortfolioLayoutProps = {
  children: ReactNode;
  landing?: boolean;
  activeSection?: "home" | "resume";
  hideHeader?: boolean;
};

export default function PortfolioLayout({
  children,
  activeSection,
}: PortfolioLayoutProps) {
  return (
    <PortfolioShell activeSection={activeSection}>{children}</PortfolioShell>
  );
}
