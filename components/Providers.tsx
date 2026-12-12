"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageLoader from "@/components/PageLoader";
import { SoundProvider } from "@/components/SoundProvider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <TooltipProvider delayDuration={250}>
          <PageLoader />
          {children}
        </TooltipProvider>
      </SoundProvider>
    </MotionConfig>
  );
}
