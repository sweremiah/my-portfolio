"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase, FolderKanban, Home } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/portfolio";

const navLinks = [
  {
    label: "Overview",
    href: "/",
    icon: Home,
    match: (path: string) => path === "/",
  },
  {
    label: "Experience",
    href: "/experiences",
    icon: Briefcase,
    match: (path: string) =>
      path.startsWith("/experience") || path.startsWith("/companies"),
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderKanban,
    match: (path: string) =>
      path.startsWith("/projects") || path.startsWith("/work"),
  },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-0 overflow-visible bg-transparent">
      <div className="relative flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {/* Subtle horizontal dashed rail behind the floating keycaps */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 border-t border-dashed border-line"
        />

        {/* Left: Tactile Pill + Icon Keycap Pairs */}
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {navLinks.map((item) => {
            const isActive = item.match(pathname);
            const Icon = item.icon;
            return (
              <motion.div
                key={item.href}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1"
              >
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`tactile-surface inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium no-underline transition-colors ${
                    isActive
                      ? "border-accent/40 text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_1px_3px_rgba(0,0,0,0.2)]"
                      : "text-ink/90 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>

                <Link
                  href={item.href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`tactile-surface hidden h-9 w-9 shrink-0 place-items-center rounded-[10px] no-underline transition-colors sm:grid ${
                    isActive
                      ? "border-accent/40 text-accent"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <Icon size={14} strokeWidth={1.9} />
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Right: Search, LinkedIn, Dark/Light */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.95 }}>
            <CommandMenu variant="icon" />
          </motion.div>

          <Tooltip>
            <TooltipTrigger asChild>
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn, opens in a new tab"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                className="tactile-surface grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-muted transition-colors hover:text-ink"
              >
                <FaLinkedinIn size={14} aria-hidden="true" />
              </motion.a>
            </TooltipTrigger>
            <TooltipContent>LinkedIn</TooltipContent>
          </Tooltip>

          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.95 }}>
            <ThemeToggle variant="tactile" />
          </motion.div>
        </div>
      </div>
    </header>
  );
}
