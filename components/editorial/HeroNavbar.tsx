"use client";

import { motion } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa6";
import CommandMenu from "@/components/CommandMenu";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/portfolio";

export default function HeroNavbar() {
  return (
    <motion.nav
      aria-label="Quick actions"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex items-center justify-end gap-2 px-5 pt-4 sm:px-6 sm:pt-5"
    >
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
    </motion.nav>
  );
}
