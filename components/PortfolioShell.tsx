import type { ReactNode } from "react";
import TopNav from "@/components/editorial/TopNav";
import Footer from "@/components/Footer";

type PortfolioShellProps = {
  children: ReactNode;
  activeSection?: "home" | "resume";
};

export default function PortfolioShell({ children }: PortfolioShellProps) {
  return (
    <div className="relative min-h-screen bg-white text-ink dark:bg-black">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Open, borderless minimalist column */}
      <div className="relative z-10">
        <div className="mx-auto flex min-h-screen w-full max-w-[740px] flex-col bg-white dark:bg-black">
          <TopNav />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
