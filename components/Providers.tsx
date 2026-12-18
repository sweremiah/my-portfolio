"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageLoader from "@/components/PageLoader";
import PortfolioAnalyticsTracker from "@/components/PortfolioAnalyticsTracker";
import { SoundProvider } from "@/components/SoundProvider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <TooltipProvider delayDuration={250}>
          <PortfolioAnalyticsTracker />
          <PageLoader />
          {children}
        </TooltipProvider>
      </SoundProvider>
    </MotionConfig>
  );
}
