"use client";

import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function Providers({ children }: { children: ReactNode }) {
  return <TooltipProvider delayDuration={250}>{children}</TooltipProvider>;
}
