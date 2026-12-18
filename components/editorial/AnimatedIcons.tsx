"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useSound } from "@/components/SoundProvider";

type AnimatedIconProps = {
  active?: boolean;
  size?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function AnimatedBriefcaseIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { rotate: [0, -8, 6, 0], y: [0, -1.5, 0] } : { rotate: 0, y: 0 }}
      transition={{ duration: 0.42, ease: EASE }}
    >
      <motion.path
        d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
        animate={play ? { y: [0, -1.2, 0] } : { y: 0 }}
        transition={{ duration: 0.32, ease: EASE }}
      />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </motion.svg>
  );
}

export function AnimatedFolderKanbanIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
      <motion.path
        d="M8 10v4"
        animate={play ? { pathLength: [0.2, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0, ease: EASE }}
      />
      <motion.path
        d="M12 10v2"
        animate={play ? { pathLength: [0.2, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.07, ease: EASE }}
      />
      <motion.path
        d="M16 10v6"
        animate={play ? { pathLength: [0.2, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.14, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedTrophyIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={
        play
          ? { y: [0, -2, 0], rotate: [0, -10, 8, -4, 0], scale: [1, 1.1, 1] }
          : { y: 0, rotate: 0, scale: 1 }
      }
      transition={{ duration: 0.48, ease: EASE }}
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </motion.svg>
  );
}

export function AnimatedAwardIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { scale: [1, 1.12, 1], rotate: [0, -8, 6, 0] } : { scale: 1, rotate: 0 }}
      transition={{ duration: 0.44, ease: EASE }}
    >
      <circle cx="12" cy="8" r="6" />
      <motion.path
        d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"
        animate={play ? { y: [0, 1.2, 0] } : { y: 0 }}
        transition={{ duration: 0.38, ease: EASE }}
      />
    </motion.svg>
  );
}

export function AnimatedGraduationCapIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { y: [0, -2, 0], rotate: [0, -9, 5, 0] } : { y: 0, rotate: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <motion.path
        d="M22 10v6"
        animate={play ? { rotate: [0, 12, -10, 0] } : { rotate: 0 }}
        style={{ transformOrigin: "22px 10px" }}
        transition={{ duration: 0.48, ease: EASE }}
      />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </motion.svg>
  );
}

export function AnimatedLayoutIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <motion.path
        d="M3 9h18"
        animate={play ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.34, ease: EASE }}
      />
      <motion.path
        d="M9 21V9"
        animate={play ? { pathLength: [0.2, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.34, delay: 0.08, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedServerIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <motion.line
        x1="6"
        x2="6.01"
        y1="6"
        y2="6"
        animate={play ? { opacity: [1, 0.2, 1, 0.2, 1] } : { opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.line
        x1="6"
        x2="6.01"
        y1="18"
        y2="18"
        animate={play ? { opacity: [0.2, 1, 0.2, 1] } : { opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      />
    </svg>
  );
}

export function AnimatedWorkflowIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <motion.path
        d="M7 11v4a2 2 0 0 0 2 2h4"
        animate={play ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.rect
        width="8"
        height="8"
        x="13"
        y="13"
        rx="2"
        animate={play ? { scale: [0.9, 1.08, 1] } : { scale: 1 }}
        style={{ transformOrigin: "17px 17px" }}
        transition={{ duration: 0.36, delay: 0.1, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedCpuIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <motion.rect
        width="6"
        height="6"
        x="9"
        y="9"
        rx="1"
        animate={play ? { scale: [1, 1.22, 0.94, 1] } : { scale: 1 }}
        style={{ transformOrigin: "12px 12px" }}
        transition={{ duration: 0.45, ease: EASE }}
      />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </svg>
  );
}

export function AnimatedEyeIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { scaleY: [1, 0.18, 1] } : { scaleY: 1 }}
      style={{ transformOrigin: "12px 12px" }}
      transition={{ duration: 0.34, ease: EASE }}
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </motion.svg>
  );
}

export function AnimatedSparklesIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.path
        d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
        animate={play ? { scale: [1, 1.15, 0.95, 1], rotate: [0, 12, 0] } : { scale: 1, rotate: 0 }}
        style={{ transformOrigin: "12px 12px" }}
        transition={{ duration: 0.48, ease: EASE }}
      />
      <motion.path
        d="M20 3v4M22 5h-4"
        animate={play ? { scale: [0.7, 1.25, 1], opacity: [0.4, 1, 1] } : { scale: 1, opacity: 1 }}
        style={{ transformOrigin: "20px 5px" }}
        transition={{ duration: 0.36, delay: 0.08, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedSearchIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={
        play
          ? { x: [0, 1.2, -0.6, 0], y: [0, -1, 0], rotate: [0, -10, 6, 0] }
          : { x: 0, y: 0, rotate: 0 }
      }
      transition={{ duration: 0.44, ease: EASE }}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </motion.svg>
  );
}

export function AnimatedVolume2Icon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <motion.path
        d="M16 9a5 5 0 0 1 0 6"
        animate={
          play
            ? { opacity: [0.35, 1, 0.6, 1], x: [0, 0.8, 0] }
            : { opacity: 1, x: 0 }
        }
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.path
        d="M19.364 18.364a9 9 0 0 0 0-12.728"
        animate={
          play
            ? { opacity: [0.25, 1, 0.5, 1], x: [0, 1.2, 0] }
            : { opacity: 1, x: 0 }
        }
        transition={{ duration: 0.46, delay: 0.06, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedVolumeXIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { x: [0, -1.5, 1.5, -0.8, 0] } : { x: 0 }}
      transition={{ duration: 0.36, ease: EASE }}
    >
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <line x1="22" x2="16" y1="9" y2="15" />
      <line x1="16" x2="22" y1="9" y2="15" />
    </motion.svg>
  );
}

export function AnimatedSunIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { rotate: [0, 45], scale: [1, 1.1, 1] } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </motion.svg>
  );
}

export function AnimatedMoonIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { rotate: [0, -18, 8, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
      transition={{ duration: 0.48, ease: EASE }}
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </motion.svg>
  );
}

export function AnimatedHeartPulseIcon({
  active = false,
  size = 13,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { scale: [1, 1.15, 0.96, 1.08, 1] } : { scale: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <motion.path
        d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"
        animate={play ? { pathLength: [0.25, 1] } : { pathLength: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
      />
    </motion.svg>
  );
}

export function AnimatedClipboardCheckIcon({
  active = false,
  size = 13,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <motion.path
        d="m9 14 2 2 4-4"
        animate={play ? { pathLength: [0.1, 1], scale: [0.9, 1.08, 1] } : { pathLength: 1, scale: 1 }}
        style={{ transformOrigin: "12px 14px" }}
        transition={{ duration: 0.4, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedBoxesIcon({
  active = false,
  size = 13,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { y: [0, -1.6, 0], rotate: [0, -5, 4, 0] } : { y: 0, rotate: 0 }}
      transition={{ duration: 0.44, ease: EASE }}
    >
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
      <path d="m7 16.5-4.74-2.85" />
      <path d="m7 16.5 5-3" />
      <path d="M7 16.5v5.17" />
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
      <path d="m17 16.5-5-3" />
      <path d="m17 16.5 4.74-2.85" />
      <path d="M17 16.5v5.17" />
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
      <path d="M12 8 7.26 5.15" />
      <path d="m12 8 4.74-2.85" />
      <path d="M12 13.5V8" />
    </motion.svg>
  );
}

export function AnimatedQrCodeIcon({
  active = false,
  size = 13,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { scale: [1, 1.12, 1] } : { scale: 1 }}
      transition={{ duration: 0.38, ease: EASE }}
    >
      <rect width="5" height="5" x="3" y="3" rx="1" />
      <rect width="5" height="5" x="16" y="3" rx="1" />
      <rect width="5" height="5" x="3" y="16" rx="1" />
      <motion.path
        d="M21 16h-3a2 2 0 0 0-2 2v3"
        animate={play ? { opacity: [0.35, 1] } : { opacity: 1 }}
        transition={{ duration: 0.32, ease: EASE }}
      />
      <path d="M21 21v.01" />
      <path d="M12 7v3a2 2 0 0 1-2 2H7" />
      <path d="M3 12h.01" />
      <path d="M12 3h.01" />
      <path d="M12 16v.01" />
      <path d="M16 12h1" />
      <path d="M21 12v.01" />
      <path d="M12 21v-1" />
    </motion.svg>
  );
}

export function AnimatedFileBarChartIcon({
  active = false,
  size = 13,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <motion.path
        d="M8 18v-2"
        animate={play ? { pathLength: [0.15, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0, ease: EASE }}
      />
      <motion.path
        d="M12 18v-6"
        animate={play ? { pathLength: [0.15, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.06, ease: EASE }}
      />
      <motion.path
        d="M16 18v-4"
        animate={play ? { pathLength: [0.15, 1], y: [1.5, 0] } : { pathLength: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.12, ease: EASE }}
      />
    </svg>
  );
}

export function AnimatedArrowLeftIcon({
  active = false,
  size = 14,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { x: [0, -3, 0] } : { x: 0 }}
      transition={{ duration: 0.36, ease: EASE }}
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </motion.svg>
  );
}

export function AnimatedUsersIcon({
  active = false,
  size = 15,
}: AnimatedIconProps) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={play ? { y: [0, -1.5, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }}
      transition={{ duration: 0.42, ease: EASE }}
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <motion.path
        d="M22 21v-2a4 4 0 0 0-3-3.87"
        animate={play ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.path
        d="M16 3.13a4 4 0 0 1 0 7.75"
        animate={play ? { x: [0, 1.2, 0] } : { x: 0 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
    </motion.svg>
  );
}

export type SeeAllIconName =
  | "briefcase"
  | "folder-kanban"
  | "trophy"
  | "award"
  | "graduation-cap";

const SEE_ALL_ICON_MAP = {
  briefcase: AnimatedBriefcaseIcon,
  "folder-kanban": AnimatedFolderKanbanIcon,
  trophy: AnimatedTrophyIcon,
  award: AnimatedAwardIcon,
  "graduation-cap": AnimatedGraduationCapIcon,
} as const;

export function SeeAllLink({
  href,
  icon,
  label,
  compact = false,
}: {
  href: string;
  icon: SeeAllIconName;
  label: string;
  compact?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const { play } = useSound();
  const Icon = SEE_ALL_ICON_MAP[icon];

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => play("click")}
      className={`group -mx-2 inline-flex min-h-[40px] items-center rounded-md px-2 py-2 text-ink no-underline transition-colors hover:bg-soft/45 active:bg-soft/65 sm:min-h-0 sm:py-1 ${
        compact ? "gap-2 text-[13.5px]" : "gap-2.5 text-[14px]"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink ${
          compact ? "w-4" : "w-5"
        }`}
      >
        <Icon active={hovered} size={compact ? 14 : 15} />
      </span>
      <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
        {label}
      </span>
      <ArrowRight
        size={compact ? 14 : 15}
        aria-hidden="true"
        className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink"
      />
    </Link>
  );
}

export function SeeAllButton({
  icon,
  label,
  expandedLabel = "Show less",
  expanded,
  onClick,
  compact = false,
}: {
  icon: SeeAllIconName;
  label: string;
  expandedLabel?: string;
  expanded: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const { play } = useSound();
  const Icon = SEE_ALL_ICON_MAP[icon];

  return (
    <button
      type="button"
      aria-expanded={expanded}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => {
        play("click");
        onClick();
      }}
      className={`group -mx-2 inline-flex min-h-[40px] cursor-pointer items-center rounded-md px-2 py-2 text-ink transition-colors hover:bg-soft/45 active:bg-soft/65 sm:min-h-0 sm:py-1 ${
        compact ? "gap-2 text-[13.5px]" : "gap-2.5 text-[14px]"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center text-muted transition-colors group-hover:text-ink ${
          compact ? "w-4" : "w-5"
        }`}
      >
        <Icon active={hovered} size={compact ? 14 : 15} />
      </span>
      <span className="font-medium underline decoration-ink/45 underline-offset-4 transition-colors group-hover:decoration-ink">
        {expanded ? expandedLabel : label}
      </span>
      <ChevronDown
        size={compact ? 14 : 15}
        aria-hidden="true"
        className={`text-muted transition-transform duration-200 group-hover:text-ink ${
          expanded ? "rotate-180" : "group-hover:translate-y-0.5"
        }`}
      />
    </button>
  );
}
