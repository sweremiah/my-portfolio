"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Volume2, VolumeX } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import CommandMenu from "@/components/CommandMenu";
import { useSound } from "@/components/SoundProvider";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/portfolio";

function getManilaTime(): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export default function TopNav() {
  const [manilaTime, setManilaTime] = useState<string>("");
  const { enabled: soundEnabled, toggleSound } = useSound();

  useEffect(() => {
    const update = () => setManilaTime(getManilaTime());
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0 overflow-visible bg-transparent">
      <div className="flex items-center justify-between gap-2 px-5 py-3 sm:px-6">
        {/* Left: Manila, Philippines + live PH time */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex min-h-[34px] min-w-0 items-center gap-2 rounded-full bg-[#FAF7F2]/75 px-3 text-[13px] text-muted no-underline backdrop-blur-md transition-colors hover:text-ink dark:bg-[#14110F]/65"
        >
          <span className="truncate font-medium text-ink">
            {profile.location}
          </span>
          {manilaTime && (
            <>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span className="shrink-0 font-mono text-[12px] text-muted tabular-nums">
                {manilaTime}
              </span>
            </>
          )}
        </Link>

        {/* Right: Quiet utility cluster (Search ⌘K, LinkedIn, Theme) */}
        <div className="pointer-events-auto inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#FAF7F2]/75 p-0.5 backdrop-blur-md dark:bg-[#14110F]/65">
          <CommandMenu variant="bar" />

          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
              >
                <FaLinkedinIn size={13.5} aria-hidden="true" />
              </a>
            </TooltipTrigger>
            <TooltipContent>LinkedIn</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
                aria-pressed={soundEnabled}
                className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
              >
                {soundEnabled ? (
                  <Volume2 size={14} aria-hidden="true" />
                ) : (
                  <VolumeX size={14} aria-hidden="true" />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent>
              {soundEnabled ? "Mute sounds" : "Enable sounds"}
            </TooltipContent>
          </Tooltip>

          <ThemeToggle variant="bar" />
        </div>
      </div>
    </header>
  );
}
