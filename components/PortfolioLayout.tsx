import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

type PortfolioLayoutProps = {
  children: ReactNode;
  landing?: boolean;
  activeSection?: "home" | "resume";
  hideHeader?: boolean;
};

export default function PortfolioLayout({
  children,
  activeSection,
  hideHeader = false,
}: PortfolioLayoutProps) {
  return (
    <div className="canvas-dots min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex min-h-screen max-w-[760px] flex-col border-x border-line bg-surface shadow-[0_0_40px_rgba(0,0,0,0.03)] dark:shadow-none">
        {!hideHeader && <SiteHeader activeSection={activeSection} />}
        <main id="main-content" className="flex-1 min-w-0">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
