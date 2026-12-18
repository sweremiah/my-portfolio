"use client";

import Link from "next/link";
import WilconLogo from "@/components/icons/WilconLogo";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { experience, profile } from "@/data/portfolio";

const currentRole = experience[0];

export default function WilconStatusBadge() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href="/experiences#wilcon"
          className="tactile-surface group inline-flex min-h-[32px] items-center gap-2 rounded-full px-3 py-1 text-[12px] text-muted no-underline"
        >
          <WilconLogo size={17} />
          <span>
            <strong className="font-medium text-ink">{profile.title}</strong>{" "}at{" "}
            <strong className="font-medium text-ink">{profile.company}</strong>
          </span>
          <span
            aria-hidden="true"
            className="inline-block text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          >
            ↗
          </span>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="start">
        {currentRole
          ? `${currentRole.role} · ${currentRole.type} · ${currentRole.location}`
          : profile.status}
      </TooltipContent>
    </Tooltip>
  );
}
