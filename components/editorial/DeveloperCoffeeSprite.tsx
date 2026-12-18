"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { RoomVariant } from "@/components/editorial/DeveloperRoomHero";

export function getRoomVariantForPath(pathname: string | null): RoomVariant {
  if (!pathname) return "home";
  if (pathname.startsWith("/experiences")) return "office";
  if (pathname.startsWith("/projects")) return "workbench";
  if (pathname.startsWith("/college")) return "classroom";
  return "home";
}

export default function DeveloperCoffeeSprite({
  variant = "home",
  sipping = true,
  className = "h-auto w-28",
}: {
  variant?: RoomVariant;
  sipping?: boolean;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const activeSip = sipping && !reducedMotion;

  const isClassroom = variant === "classroom";
  const isOffice = variant === "office";
  const isWorkbench = variant === "workbench";

  const sleeveClass = isClassroom
    ? "fill-[#f8fafc] dark:fill-[#dbe2ea]"
    : isOffice
      ? "fill-[#1e293b] dark:fill-[#192030]"
      : isWorkbench
        ? "fill-[#3f4d3b] dark:fill-[#273325]"
        : "fill-[#2d3748] dark:fill-[#1f2636]";

  return (
    <svg
      viewBox="0 0 44 38"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`block overflow-visible [image-rendering:pixelated] ${className}`}
    >
      {/* === HALF-BODY TORSO / OUTFIT PER PAGE VARIANT === */}
      {isClassroom ? (
        <g>
          <rect x="11" y="22" width="20" height="15" className="fill-[#f8fafc] dark:fill-[#dbe2ea]" />
          <rect x="9" y="24" width="24" height="13" className="fill-[#f8fafc] dark:fill-[#dbe2ea]" />
          <rect x="16" y="22" width="10" height="2" fill="#e2e8f0" />
          <rect x="17" y="22" width="1" height="8" fill="#1d4ed8" />
          <rect x="24" y="22" width="1" height="8" fill="#1d4ed8" />
        </g>
      ) : isOffice ? (
        <g>
          <rect x="11" y="22" width="20" height="15" className="fill-[#1e293b] dark:fill-[#192030]" />
          <rect x="9" y="24" width="24" height="13" className="fill-[#1e293b] dark:fill-[#192030]" />
          {/* Crisp white dress shirt & tie */}
          <rect x="17" y="22" width="8" height="8" fill="#f8fafc" />
          <rect x="20" y="23" width="2" height="7" fill="#007f37" />
        </g>
      ) : isWorkbench ? (
        <g>
          <rect x="11" y="22" width="20" height="15" className="fill-[#3f4d3b] dark:fill-[#273325]" />
          <rect x="9" y="24" width="24" height="13" className="fill-[#3f4d3b] dark:fill-[#273325]" />
          <rect x="17" y="22" width="8" height="2" fill="#52634d" />
          <rect x="20" y="24" width="2" height="13" className="fill-[#2f3b2c] dark:fill-[#1d261b]" />
        </g>
      ) : (
        <g>
          <rect x="11" y="22" width="20" height="15" className="fill-[#2d3748] dark:fill-[#1f2636]" />
          <rect x="9" y="24" width="24" height="13" className="fill-[#2d3748] dark:fill-[#1f2636]" />
          {/* Hoodie collar & strings */}
          <rect x="15" y="22" width="12" height="3" className="fill-[#3f4c63] dark:fill-[#2c364d]" />
          <rect x="18" y="25" width="1" height="5" fill="#cbd5e1" fillOpacity="0.65" />
          <rect x="23" y="25" width="1" height="5" fill="#cbd5e1" fillOpacity="0.65" />
        </g>
      )}

      {/* Neck */}
      <rect x="19" y="19" width="4" height="3" className="fill-[#d8a482] dark:fill-[#b08466]" />

      {/* === HEAD (Wavy middle-part curtain hair, dark eyeglasses & friendly smile) === */}
      <motion.g
        style={{ originX: "21px", originY: "19px" }}
        animate={
          activeSip
            ? {
                rotate: [0, 0, 3.5, 3.5, 0, 0],
                y: [0, 0, 0.7, 0.7, 0, 0],
              }
            : { rotate: 0, y: 0 }
        }
        transition={
          activeSip
            ? {
                duration: 2.1,
                times: [0, 0.18, 0.42, 0.64, 0.86, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {/* Face */}
        <rect x="16" y="9.5" width="10" height="9.5" className="fill-[#d8a482] dark:fill-[#b08466]" />

        {/* Wavy middle-parted curtain hair */}
        <rect x="15" y="6" width="5" height="3.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
        <rect x="22" y="6" width="5" height="3.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
        <rect x="19.5" y="6.5" width="3" height="2" className="fill-[#1c1917] dark:fill-[#12141c]" />
        {/* Curtain bangs framing forehead with center part */}
        <rect x="14.5" y="8" width="4.5" height="2.6" className="fill-[#1c1917] dark:fill-[#12141c]" />
        <rect x="23" y="8" width="4.5" height="2.6" className="fill-[#1c1917] dark:fill-[#12141c]" />
        <rect x="14" y="9.5" width="2.2" height="5.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
        <rect x="25.8" y="9.5" width="2.2" height="5.5" className="fill-[#1c1917] dark:fill-[#12141c]" />

        {/* Distinct dark eyebrows */}
        <rect x="16.8" y="11.6" width="2.8" height="0.7" fill="#1c1917" />
        <rect x="22.4" y="11.6" width="2.8" height="0.7" fill="#1c1917" />

        {/* Eyes behind eyeglasses */}
        <rect x="18" y="13.8" width="1.1" height="1.1" fill="#1c1917" />
        <rect x="22.9" y="13.8" width="1.1" height="1.1" fill="#1c1917" />

        {/* Thin dark-rimmed clear eyeglasses */}
        <rect
          x="16.3"
          y="12.7"
          width="3.9"
          height="3.1"
          rx="0.6"
          fill="#ffffff"
          fillOpacity="0.22"
          stroke="#262220"
          strokeWidth="0.6"
        />
        <rect
          x="21.8"
          y="12.7"
          width="3.9"
          height="3.1"
          rx="0.6"
          fill="#ffffff"
          fillOpacity="0.22"
          stroke="#262220"
          strokeWidth="0.6"
        />
        <rect x="20.2" y="13.8" width="1.6" height="0.6" fill="#262220" />

        {/* Warm smile */}
        <rect x="18.8" y="16.9" width="4.4" height="1.1" fill="#ffffff" fillOpacity="0.92" />
        <rect x="18.8" y="17.8" width="4.4" height="0.5" fill="#9a5244" />
      </motion.g>

      {/* === CONTINUOUS FRAMER MOTION COFFEE-DRINKING ARM & STEAMING MUG === */}
      <motion.g
        style={{ originX: "29px", originY: "25px" }}
        animate={
          activeSip
            ? {
                x: [0, 0, -5.2, -5.2, 0, 0],
                y: [0, 0, -5.4, -5.4, 0, 0],
                rotate: [0, 0, -14, -14, 0, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={
          activeSip
            ? {
                duration: 2.1,
                times: [0, 0.16, 0.42, 0.64, 0.88, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }
            : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {/* Right forearm holding mug */}
        <rect x="29" y="25" width="4" height="4" className={sleeveClass} />
        <rect x="28" y="24" width="3" height="2" className="fill-[#d8a482] dark:fill-[#b08466]" />

        {/* Ceramic Coffee Mug */}
        <rect x="26" y="21" width="6" height="5" className="fill-[#f5f0e8] dark:fill-[#e7dfd3]" />
        <rect x="32" y="22" width="1.5" height="3" className="fill-[#d6cfc2] dark:fill-[#a69d93]" />
        {/* Warm coffee top rim */}
        <rect x="27" y="21" width="4" height="1" fill="#6f4e37" />

        {/* Smooth rising pixel steam wisps */}
        {activeSip && (
          <g>
            <motion.rect
              x="27.2"
              y="18.5"
              width="1"
              height="2"
              className="fill-muted/65"
              animate={{ y: [1.5, -5.5], x: [0, -0.7, 0.4], opacity: [0, 0.75, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.rect
              x="29.4"
              y="18"
              width="1"
              height="2"
              className="fill-muted/55"
              animate={{ y: [1.5, -6], x: [0, 0.6, -0.4], opacity: [0, 0.65, 0] }}
              transition={{
                duration: 1.65,
                delay: 0.45,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <motion.rect
              x="30.8"
              y="18.6"
              width="1"
              height="1.8"
              className="fill-muted/45"
              animate={{ y: [1.5, -5], x: [0, 0.5, 0], opacity: [0, 0.55, 0] }}
              transition={{
                duration: 1.45,
                delay: 0.9,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          </g>
        )}
      </motion.g>
    </svg>
  );
}
