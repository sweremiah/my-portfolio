"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa6";
import CommandMenu from "@/components/CommandMenu";
import {
  AnimatedArrowLeftIcon,
  AnimatedVolume2Icon,
  AnimatedVolumeXIcon,
} from "@/components/editorial/AnimatedIcons";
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
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [manilaTime, setManilaTime] = useState<string>("");
  const [hoveredIcon, setHoveredIcon] = useState<
    "back" | "linkedin" | "sound" | null
  >(null);
  const reduced = useReducedMotion();
  const { enabled: soundEnabled, toggleSound, play } = useSound();

  useEffect(() => {
    if (!isHome) return;
    const update = () => setManilaTime(getManilaTime());
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, [isHome]);

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0 overflow-visible bg-transparent">
      <div className="flex items-center justify-between gap-2 px-5 py-3 sm:px-6">
        {/* Left: Manila, Philippines + live PH time on home; Back button on subpages */}
        {isHome ? (
          <Link
            href="/"
            className="pointer-events-auto inline-flex min-h-[40px] min-w-0 items-center gap-2 rounded-full bg-[#FAF7F2]/75 px-3 text-[13px] text-muted no-underline backdrop-blur-md transition-colors hover:text-ink active:bg-soft dark:bg-[#14110F]/65 sm:min-h-[34px]"
          >
            <span className="truncate font-medium text-ink">
              {profile.location}
            </span>
            {manilaTime && (
              <>
                <span aria-hidden="true" className="hidden opacity-50 sm:inline">
                  ·
                </span>
                <span className="hidden shrink-0 font-mono text-[12px] text-muted tabular-nums sm:inline">
                  {manilaTime}
                </span>
              </>
            )}
          </Link>
        ) : (
          <Link
            href="/"
            onClick={() => play("click")}
            onMouseEnter={() => setHoveredIcon("back")}
            onMouseLeave={() => setHoveredIcon(null)}
            onFocus={() => setHoveredIcon("back")}
            onBlur={() => setHoveredIcon(null)}
            className="group pointer-events-auto inline-flex min-h-[40px] min-w-0 items-center gap-1.5 rounded-full bg-[#FAF7F2]/75 px-3 text-[13px] font-medium text-muted no-underline backdrop-blur-md transition-colors hover:bg-soft hover:text-ink active:bg-soft dark:bg-[#14110F]/65 sm:min-h-[34px]"
          >
            <AnimatedArrowLeftIcon
              active={hoveredIcon === "back"}
              size={14}
            />
            <span>Back</span>
          </Link>
        )}

        {/* Right: Quiet utility cluster (Search ⌘K, LinkedIn, Theme) */}
        <div className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FAF7F2]/75 p-0.5 backdrop-blur-md dark:bg-[#14110F]/65 sm:gap-0.5">
          <CommandMenu variant="bar" />

          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                onMouseEnter={() => setHoveredIcon("linkedin")}
                onMouseLeave={() => setHoveredIcon(null)}
                onFocus={() => setHoveredIcon("linkedin")}
                onBlur={() => setHoveredIcon(null)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink active:bg-soft sm:h-[34px] sm:w-[34px]"
              >
                <motion.span
                  className="inline-flex items-center justify-center"
                  animate={
                    hoveredIcon === "linkedin" && !reduced
                      ? { y: [0, -1.5, 0], rotate: [0, -8, 6, 0], scale: [1, 1.12, 1] }
                      : { y: 0, rotate: 0, scale: 1 }
                  }
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FaLinkedinIn size={13.5} aria-hidden="true" />
                </motion.span>
              </a>
            </TooltipTrigger>
            <TooltipContent>LinkedIn</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={toggleSound}
                onMouseEnter={() => setHoveredIcon("sound")}
                onMouseLeave={() => setHoveredIcon(null)}
                onFocus={() => setHoveredIcon("sound")}
                onBlur={() => setHoveredIcon(null)}
                aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
                aria-pressed={soundEnabled}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink active:bg-soft sm:h-[34px] sm:w-[34px]"
              >
                {soundEnabled ? (
                  <AnimatedVolume2Icon
                    active={hoveredIcon === "sound"}
                    size={14}
                  />
                ) : (
                  <AnimatedVolumeXIcon
                    active={hoveredIcon === "sound"}
                    size={14}
                  />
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
