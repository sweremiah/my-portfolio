"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSound } from "@/components/SoundProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type RoomVariant = "home" | "office" | "workbench" | "classroom";

type DevMood = "typing" | "tapped" | "debugging" | "flashbang";

const VARIANT_LINES: Record<RoomVariant, string[]> = {
  home: [
    "Can't you see i'm debugging?!",
    "Hold on, prod is on fire!",
    "Shhh... it worked on my machine!",
    "Don't make me lose my stack trace!",
    "Wait, I almost fixed this bug!",
    "No more taps, I'm in the zone!",
  ],
  office: [
    "Can't you see i'm debugging?!",
    "Hold on, 110 branches depend on this!",
    "Shhh... Infor M3 sync is running!",
    "Wait, I'm in a sprint review!",
    "Almost cleared the approval queue!",
    "No more taps, deadline is at 5!",
  ],
  workbench: [
    "Don't bump the breadboard!",
    "Wait, the LED finally blinked!",
    "Compiling firmware, hold on!",
    "Can't you see i'm shipping this?!",
    "Shhh... testing the sensor loop!",
    "Almost wired this prototype!",
  ],
  classroom: [
    "Shhh, the professor is looking!",
    "Wait, I'm copying the board notes!",
    "Exam is tomorrow, let me study!",
    "Hold on, finishing this lab report!",
    "Don't distract me, checking my GWA!",
    "Almost done with this problem set!",
  ],
};

export default function DeveloperRoomHero({
  children,
  variant = "home",
}: {
  children: ReactNode;
  variant?: RoomVariant;
}) {
  const lines = VARIANT_LINES[variant];
  const [mood, setMood] = useState<DevMood>("typing");
  const [lampOn, setLampOn] = useState(true);
  const [tapCount, setTapCount] = useState(0);
  const [tapBurstKey, setTapBurstKey] = useState(0);
  const [debugLine, setDebugLine] = useState(lines[0]);
  const resetTimerRef = useRef<number | null>(null);
  const { play } = useSound();
  const playRef = useRef(play);
  playRef.current = play;
  const reducedMotion = useReducedMotion();

  function scheduleReset(ms: number) {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setMood("typing");
      resetTimerRef.current = null;
    }, ms);
  }

  // Detect dark -> light mode switch ("AHHHHH, MY EYESSSSS!!!")
  useEffect(() => {
    let prevDark = document.documentElement.classList.contains("dark");

    const observer = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (prevDark && !nextDark) {
        playRef.current("shout");
        setMood("flashbang");
        scheduleReset(3800);
      }
      prevDark = nextDark;
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  function handleDeveloperClick() {
    const nextTap = tapCount + 1;
    setTapCount(nextTap);
    setTapBurstKey((k) => k + 1);

    void fetch("/api/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "poke" }),
      keepalive: true,
    }).catch(() => undefined);

    if (nextTap === 1) {
      play("click");
      setMood("tapped");
      scheduleReset(850);
    } else {
      const nextLine =
        nextTap === 2
          ? lines[0]
          : (() => {
              const choices = lines.filter((line) => line !== debugLine);
              return (
                choices[Math.floor(Math.random() * choices.length)] ?? lines[0]
              );
            })();

      setDebugLine(nextLine);
      setMood("debugging");
      play("gibberish", Math.max(5, Math.min(9, Math.round(nextLine.length / 4))));
      scheduleReset(3500);
    }
  }

  const isLookingBack = mood === "debugging" || mood === "flashbang";
  const isHome = variant === "home";
  const isClassroom = variant === "classroom";
  const isOffice = variant === "office";
  const isWorkbench = variant === "workbench";

  function handleToggleLamp() {
    const next = !lampOn;
    setLampOn(next);
    play("toggle", !next);
  }

  const speechText =
    mood === "debugging"
      ? debugLine
      : mood === "flashbang"
        ? "AHHHHH, MY EYESSSSS!!!"
        : null;

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#efe8dc] dark:bg-[#100d0b]">
      {/* 100% Width Cozy Lofi Pixel-Art Room Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Room Wall Gradient tuned per variant */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isOffice
              ? "from-[#e2e6ec] via-[#eef0f3] to-[#faf7f2] dark:from-[#0e0f12] dark:via-[#14110f] dark:to-[#14110f]"
              : isWorkbench
                ? "from-[#e5ddd2] via-[#efe8de] to-[#faf7f2] dark:from-[#100d0b] dark:via-[#14110f] dark:to-[#14110f]"
                : isClassroom
                  ? "from-[#e6e1d3] via-[#f1ece0] to-[#faf7f2] dark:from-[#10100d] dark:via-[#14110f] dark:to-[#14110f]"
                  : "from-[#e7ded0] via-[#f1eadf] to-[#faf7f2] dark:from-[#0f0c0a] dark:via-[#14110f] dark:to-[#14110f]"
          }`}
        />

        {/* Subtle Wall Texture */}
        <div
          className="absolute inset-0 opacity-[0.22] dark:opacity-[0.12]"
          style={{
            backgroundImage: isWorkbench
              ? "radial-gradient(rgba(110, 95, 80, 0.28) 1px, transparent 1px)"
              : "repeating-linear-gradient(90deg, transparent 0px, transparent 30px, rgba(120, 100, 80, 0.14) 30px, rgba(120, 100, 80, 0.14) 32px)",
            backgroundSize: isWorkbench ? "12px 12px" : undefined,
          }}
        />

        {/* Room Baseboard */}
        <div className="absolute inset-x-0 bottom-[46px] h-[4px] bg-[#d8cdbc] dark:bg-[#1f1a17]" />
        <div className="absolute inset-x-0 bottom-0 h-[46px] bg-[#ebe3d6]/65 dark:bg-[#120f0d]/80" />

        {/* Room Details aligned with the 740px stage */}
        <div className="relative mx-auto h-full max-w-[740px]">
          {/* === LEFT WALL FEATURE (Window / Office Glass / Classroom Board & Window) === */}
          {isClassroom ? (
            <>
              {/* Classroom Window (Upper-Left showing hallway/campus trees & sky) */}
              <div className="absolute left-5 top-[48px] hidden h-[72px] w-[112px] sm:block">
                <svg
                  viewBox="0 0 28 18"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  <rect x="0" y="0" width="28" height="18" className="fill-[#a89074] dark:fill-[#2b241e]" />
                  {/* Day campus view */}
                  <g className="dark:hidden">
                    <rect x="2" y="2" width="24" height="14" fill="#8cc4f4" />
                    <rect x="2" y="10" width="24" height="6" fill="#c7e2fa" />
                    {/* Campus trees outside classroom */}
                    <rect x="4" y="11" width="6" height="5" fill="#5b9a63" />
                    <rect x="5" y="10" width="4" height="1" fill="#6fb377" />
                    <rect x="18" y="12" width="6" height="4" fill="#4f8957" />
                    <rect x="6" y="4" width="6" height="2" fill="#fffaf0" />
                  </g>
                  {/* Night campus view */}
                  <g className="hidden dark:block">
                    <rect x="2" y="2" width="24" height="14" fill="#13192e" />
                    <rect x="4" y="11" width="6" height="5" fill="#1b3024" />
                    <rect x="18" y="12" width="6" height="4" fill="#182920" />
                    <rect x="7" y="4" width="1" height="1" fill="#fffbeb" className="dev-star" />
                    <rect x="19" y="5" width="1" height="1" fill="#dbeafe" className="dev-star" style={{ animationDelay: "1s" }} />
                  </g>
                  {/* Louvered classroom window bars */}
                  <rect x="13" y="2" width="2" height="14" className="fill-[#a89074] dark:fill-[#2b241e]" />
                  <rect x="2" y="8" width="24" height="1" className="fill-[#a89074]/80 dark:fill-[#2b241e]" />
                  <rect x="0" y="16" width="28" height="2" className="fill-[#8f775c] dark:fill-[#382f27]" />
                </svg>
              </div>

              {/* Green Classroom Chalkboard (Center-Left Wall) */}
              <div className="absolute left-[146px] top-[50px] hidden h-[68px] w-[144px] sm:block">
                <svg
                  viewBox="0 0 36 17"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  {/* Wooden chalkboard frame */}
                  <rect x="0" y="0" width="36" height="16" className="fill-[#b68d65] dark:fill-[#382b20]" />
                  {/* Green slate surface */}
                  <rect x="2" y="2" width="32" height="12" className="fill-[#2b523b] dark:fill-[#16291e]" />
                  {/* Chalk equations & logic gate doodles */}
                  <rect x="4" y="4" width="9" height="1" fill="#f5f0e8" fillOpacity="0.8" />
                  <rect x="15" y="4" width="5" height="1" fill="#fde68a" fillOpacity="0.75" />
                  <rect x="4" y="7" width="14" height="1" fill="#f5f0e8" fillOpacity="0.65" />
                  <rect x="22" y="5" width="8" height="5" fill="none" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.6" />
                  <rect x="4" y="10" width="11" height="1" fill="#f5f0e8" fillOpacity="0.7" />
                  {/* Chalk ledge + chalk stick + eraser */}
                  <rect x="0" y="15" width="36" height="2" className="fill-[#9a7450] dark:fill-[#2b2118]" />
                  <rect x="6" y="14" width="3" height="1" fill="#f5f0e8" />
                  <rect x="25" y="14" width="4" height="1" fill="#d97706" />
                </svg>
              </div>
            </>
          ) : isOffice ? (
            <>
              {/* Modern Office Glass Window with Pixel City Skyline */}
              <div className="absolute left-5 top-[48px] hidden h-[74px] w-[164px] sm:block">
                <svg
                  viewBox="0 0 42 19"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  <rect x="0" y="0" width="42" height="19" className="fill-[#94a3b8] dark:fill-[#2a2e38]" />
                  {/* Day city skyline */}
                  <g className="dark:hidden">
                    <rect x="1" y="1" width="40" height="17" fill="#9bc7f0" />
                    <rect x="1" y="10" width="40" height="8" fill="#d2e6f9" />
                    {/* Distant office towers */}
                    <rect x="3" y="8" width="6" height="10" fill="#8ca2b8" />
                    <rect x="10" y="5" width="7" height="13" fill="#738ba3" />
                    <rect x="19" y="9" width="5" height="9" fill="#8ca2b8" />
                    <rect x="26" y="6" width="8" height="12" fill="#6b839b" />
                    <rect x="35" y="10" width="5" height="8" fill="#8ca2b8" />
                    {/* Subtle window reflections */}
                    <rect x="12" y="7" width="1" height="1" fill="#e2eef8" />
                    <rect x="14" y="7" width="1" height="1" fill="#e2eef8" />
                    <rect x="28" y="8" width="1" height="1" fill="#e2eef8" />
                    <rect x="31" y="8" width="1" height="1" fill="#e2eef8" />
                  </g>
                  {/* Night city skyline with lit office windows */}
                  <g className="hidden dark:block">
                    <rect x="1" y="1" width="40" height="17" fill="#101729" />
                    <rect x="3" y="8" width="6" height="10" fill="#1c2438" />
                    <rect x="10" y="5" width="7" height="13" fill="#182033" />
                    <rect x="19" y="9" width="5" height="9" fill="#1e273d" />
                    <rect x="26" y="6" width="8" height="12" fill="#161d2e" />
                    <rect x="35" y="10" width="5" height="8" fill="#1c2438" />
                    {/* Glowing city lights */}
                    <rect x="5" y="10" width="1" height="1" fill="#fde68a" />
                    <rect x="12" y="7" width="1" height="1" fill="#fde68a" />
                    <rect x="14" y="10" width="1" height="1" fill="#93c5fd" />
                    <rect x="12" y="13" width="1" height="1" fill="#fde68a" />
                    <rect x="21" y="11" width="1" height="1" fill="#fef3c7" />
                    <rect x="28" y="8" width="1" height="1" fill="#fde68a" />
                    <rect x="31" y="11" width="1" height="1" fill="#93c5fd" />
                    <rect x="28" y="14" width="1" height="1" fill="#fde68a" />
                    <rect x="6" y="3" width="1" height="1" fill="#ffffff" className="dev-star" />
                    <rect x="24" y="3" width="1" height="1" fill="#dbeafe" className="dev-star" style={{ animationDelay: "1.1s" }} />
                  </g>
                  {/* Glass mullions */}
                  <rect x="14" y="1" width="1" height="17" className="fill-[#94a3b8] dark:fill-[#2a2e38]" />
                  <rect x="28" y="1" width="1" height="17" className="fill-[#94a3b8] dark:fill-[#2a2e38]" />
                </svg>
              </div>

              {/* Minimal Office Wall Clock + Sprint Board (Upper-Right) */}
              <div className="absolute right-10 top-[46px] hidden h-[34px] w-[96px] sm:block">
                <svg
                  viewBox="0 0 28 10"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  {/* Pixel wall clock */}
                  <rect x="1" y="2" width="6" height="6" className="fill-[#cbd5e1] dark:fill-[#2c3240]" />
                  <rect x="2" y="3" width="4" height="4" className="fill-[#faf7f2] dark:fill-[#14110f]" />
                  <rect x="4" y="4" width="1" height="2" className="fill-[#1c1917] dark:fill-[#e2e8f0]" />
                  <rect x="4" y="5" width="2" height="1" className="fill-[#1c1917] dark:fill-[#e2e8f0]" />
                  {/* Mini Kanban / Whiteboard */}
                  <rect x="11" y="1" width="16" height="8" className="fill-[#cbd5e1] dark:fill-[#2c3240]" />
                  <rect x="12" y="2" width="14" height="6" className="fill-[#ffffff] dark:fill-[#1b1f29]" />
                  <rect x="13" y="3" width="3" height="2" fill="#60a5fa" />
                  <rect x="17" y="3" width="3" height="2" fill="#fbbf24" />
                  <rect x="21" y="3" width="3" height="2" fill="#34d399" />
                  <rect x="13" y="6" width="3" height="1" fill="#94a3b8" />
                  <rect x="17" y="6" width="3" height="1" fill="#94a3b8" />
                </svg>
              </div>
            </>
          ) : isWorkbench ? (
            <>
              {/* Maker Workshop Pegboard (Upper-Left) */}
              <div className="absolute left-5 top-[48px] hidden h-[72px] w-[148px] sm:block">
                <svg
                  viewBox="0 0 38 18"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  {/* Pegboard panel */}
                  <rect x="0" y="0" width="38" height="18" className="fill-[#c9b497] dark:fill-[#28221c]" />
                  <rect x="1" y="1" width="36" height="16" className="fill-[#d7c4aa] dark:fill-[#1f1a16]" />
                  {/* Hanging PCB / Microcontroller board */}
                  <rect x="4" y="4" width="8" height="6" fill="#15803d" />
                  <rect x="6" y="6" width="4" height="2" fill="#1c1917" />
                  <rect x="5" y="9" width="1" height="1" fill="#fbbf24" />
                  <rect x="7" y="9" width="1" height="1" fill="#fbbf24" />
                  <rect x="9" y="9" width="1" height="1" fill="#fbbf24" />
                  {/* Hanging pixel screwdriver & pliers */}
                  <rect x="17" y="4" width="2" height="4" fill="#ef4444" />
                  <rect x="17" y="8" width="1" height="6" fill="#94a3b8" />
                  <rect x="22" y="4" width="2" height="4" fill="#3b82f6" />
                  <rect x="22" y="8" width="1" height="6" fill="#94a3b8" />
                  {/* Coiled pixel jumper wires */}
                  <rect x="28" y="4" width="6" height="1" fill="#f59e0b" />
                  <rect x="28" y="6" width="6" height="1" fill="#10b981" />
                  <rect x="28" y="8" width="6" height="1" fill="#60a5fa" />
                  <rect x="28" y="10" width="6" height="1" fill="#f87171" />
                  {/* Small parts bin */}
                  <rect x="4" y="12" width="10" height="4" className="fill-[#64748b] dark:fill-[#333a47]" />
                  <rect x="6" y="13" width="6" height="1" fill="#e2e8f0" />
                </svg>
              </div>

              {/* Workshop Shelf with Raspberry Pi / Box */}
              <div className="absolute right-10 top-[46px] hidden h-[30px] w-[90px] sm:block">
                <svg
                  viewBox="0 0 27 9"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  {/* Pixel oscilloscope / multimeter box */}
                  <rect x="2" y="2" width="7" height="5" className="fill-[#475569] dark:fill-[#2c3340]" />
                  <rect x="3" y="3" width="5" height="2" fill="#10b981" />
                  {/* Component boxes */}
                  <rect x="12" y="3" width="5" height="4" className="fill-[#b45309] dark:fill-[#593319]" />
                  <rect x="19" y="2" width="5" height="5" className="fill-[#1d4ed8] dark:fill-[#1e3a6e]" />
                  <rect x="0" y="7" width="27" height="2" className="fill-[#b89f82] dark:fill-[#2d2620]" />
                </svg>
              </div>
            </>
          ) : (
            <>
              {/* Home Bedroom Pixel Window (Upper-Left) */}
              <div className="absolute left-5 top-[48px] hidden h-[72px] w-[140px] sm:block">
                <svg
                  viewBox="0 0 44 24"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  <rect x="0" y="0" width="44" height="24" className="fill-[#b89f82] dark:fill-[#2b241e]" />
                  <g className="dark:hidden">
                    <rect x="2" y="2" width="40" height="20" fill="#7cb8f0" />
                    <rect x="2" y="13" width="40" height="9" fill="#b4d9fa" />
                    <g className="dev-cloud">
                      <rect x="5" y="5" width="9" height="3" fill="#fffaf0" />
                      <rect x="7" y="4" width="5" height="1" fill="#fffaf0" />
                    </g>
                    <g className="dev-cloud" style={{ animationDelay: "-7s" }}>
                      <rect x="27" y="8" width="11" height="3" fill="#fffaf0" />
                      <rect x="29" y="7" width="6" height="1" fill="#fffaf0" />
                    </g>
                    <rect x="13" y="15" width="8" height="2" fill="#f7f1e6" />
                  </g>
                  <g className="hidden dark:block">
                    <rect x="2" y="2" width="40" height="20" fill="#13192e" />
                    <rect x="2" y="14" width="40" height="8" fill="#1b2442" />
                    <rect x="34" y="4" width="4" height="4" fill="#fde68a" />
                    <rect x="33" y="5" width="1" height="2" fill="#fde68a" />
                    <rect x="36" y="4" width="2" height="3" fill="#13192e" />
                    <rect x="6" y="5" width="1" height="1" fill="#fffbeb" className="dev-star" />
                    <rect x="14" y="8" width="1" height="1" fill="#dbeafe" className="dev-star" style={{ animationDelay: "0.8s" }} />
                    <rect x="23" y="5" width="1" height="1" fill="#fef3c7" className="dev-star" style={{ animationDelay: "1.6s" }} />
                    <rect x="9" y="15" width="1" height="1" fill="#e0e7ff" className="dev-star" style={{ animationDelay: "0.4s" }} />
                    <rect x="26" y="14" width="1" height="1" fill="#ffffff" className="dev-star" style={{ animationDelay: "1.2s" }} />
                  </g>
                  <rect x="21" y="2" width="2" height="20" className="fill-[#b89f82] dark:fill-[#2b241e]" />
                  <rect x="2" y="11" width="40" height="2" className="fill-[#b89f82] dark:fill-[#2b241e]" />
                  <rect x="0" y="22" width="44" height="2" className="fill-[#9c8266] dark:fill-[#382f27]" />
                </svg>
              </div>

              {/* Home Wall Shelf */}
              <div className="absolute right-10 top-[46px] hidden h-[30px] w-[90px] sm:block">
                <svg
                  viewBox="0 0 27 9"
                  shapeRendering="crispEdges"
                  className="h-full w-full [image-rendering:pixelated]"
                >
                  <rect x="3" y="2" width="1" height="3" className="fill-[#4d8b55] dark:fill-[#2d5a35]" />
                  <rect x="4" y="1" width="1" height="4" className="fill-[#5ea366] dark:fill-[#397042]" />
                  <rect x="5" y="2" width="1" height="3" className="fill-[#4d8b55] dark:fill-[#2d5a35]" />
                  <rect x="3" y="5" width="3" height="2" className="fill-[#c47d56] dark:fill-[#5e3e2d]" />
                  <rect x="11" y="3" width="2" height="4" className="fill-[#c06c58] dark:fill-[#4a2b25]" />
                  <rect x="13" y="2" width="2" height="5" className="fill-[#5c7d99] dark:fill-[#27384a]" />
                  <rect x="15" y="3" width="2" height="4" className="fill-[#d4a459] dark:fill-[#4f3e24]" />
                  <rect x="18" y="4" width="4" height="1" className="fill-[#8b735b] dark:fill-[#382e26]" />
                  <rect x="18" y="5" width="5" height="2" className="fill-[#6e8268] dark:fill-[#2c382a]" />
                  <rect x="0" y="7" width="27" height="2" className="fill-[#b89f82] dark:fill-[#2d2620]" />
                </svg>
              </div>
            </>
          )}

          {/* Dark-mode Monitor Light spilling onto the dark room */}
          <div className="pointer-events-none absolute -right-4 bottom-2 hidden h-[175px] w-[320px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,178,255,0.24)_0%,rgba(255,196,130,0.08)_46%,transparent_72%)] blur-xl dark:block" />

          {/* Dark-mode Warm Desk Lamp Ambient Glow (home variant) */}
          {isHome && (
            <div
              className={`pointer-events-none absolute right-2 bottom-4 hidden h-[135px] w-[170px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(253,230,138,0.22)_0%,rgba(245,158,11,0.1)_48%,transparent_76%)] blur-xl dark:block ${
                reducedMotion ? "" : "transition-opacity duration-300"
              } ${lampOn ? "opacity-100" : "opacity-0"}`}
            />
          )}
        </div>

        {/* Seamless Bottom Dissolve into #FAF7F2 / #14110F */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent via-[#faf7f2]/75 to-[#faf7f2] dark:via-[#14110f]/75 dark:to-[#14110f]" />
      </div>

      {/* Compact Aligned 740px Foreground Stage */}
      <div className="relative z-10 mx-auto flex max-w-[740px] flex-col-reverse gap-2 px-5 pb-4 pt-14 sm:h-[222px] sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6 sm:pb-5 sm:pt-14">
        {/* Left: Page Title / Name */}
        <div className="min-w-0 flex-1 pb-0.5">{children}</div>

        {/* Middle-Right: Interactive Clickable Pixel-Art Developer */}
        <div className="relative mx-auto w-[240px] shrink-0 select-none sm:mx-0 sm:-mb-2 sm:w-[278px]">
          {/* Soft whisper "Poke me!" cue while idle (lower right) */}
          <AnimatePresence>
            {mood === "typing" && (
              <motion.div
                key="whisper-poke-me"
                initial={reducedMotion ? { opacity: 0.85 } : { opacity: 0, y: 3 }}
                animate={
                  reducedMotion
                    ? { opacity: 0.85 }
                    : { opacity: [0.68, 0.96, 0.68], y: [0, -2, 0] }
                }
                exit={{ opacity: 0, scale: 0.94 }}
                transition={
                  reducedMotion
                    ? { duration: 0.2 }
                    : {
                        opacity: {
                          duration: 3.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        y: {
                          duration: 3.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-1 z-20 whitespace-nowrap rounded-full border border-dashed border-ink/25 bg-paper/90 px-2.5 py-0.5 font-name text-[14.5px] font-semibold italic leading-tight text-ink/85 shadow-sm backdrop-blur-[2px] dark:border-white/25 dark:bg-paper/85 sm:bottom-3.5 sm:right-0"
              >
                Poke me!
                <span
                  aria-hidden="true"
                  className="absolute -left-[4px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border-b border-l border-dashed border-ink/25 bg-paper/90 dark:border-white/25 dark:bg-paper/85"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Speech Bubble (open space to the left of developer, clear of TopNav) */}
          <AnimatePresence>
            {speechText && (
              <motion.div
                key={`${mood}-${debugLine}`}
                initial={{ opacity: 0, x: 6, scale: 0.92 }}
                animate={
                  mood === "flashbang"
                    ? {
                        opacity: 1,
                        x: [0, -3, 3, -2, 2, 0],
                        scale: 1,
                      }
                    : { opacity: 1, x: 0, scale: 1 }
                }
                exit={{ opacity: 0, x: 4, scale: 0.94 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                role="status"
                aria-live="polite"
                className="pointer-events-none absolute -top-1 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-md border border-ink/20 bg-paper px-2.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-md dark:border-white/15 sm:left-auto sm:right-[62%] sm:top-[24%] sm:translate-x-0"
              >
                {speechText}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[5px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-ink/20 bg-paper dark:border-white/15 sm:-right-[5px] sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:border-b-0 sm:border-r sm:border-t"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle *tap* indicator on 1st click */}
          <AnimatePresence>
            {mood === "tapped" && (
              <motion.span
                key={`tap-label-${tapBurstKey}`}
                initial={{ opacity: 0, y: 6, scale: 0.8 }}
                animate={{ opacity: [0, 1, 0], y: -10, scale: 1.05 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                aria-hidden="true"
                className="pointer-events-none absolute left-[52%] top-[18%] z-20 -translate-x-1/2 font-mono text-[10px] font-semibold text-ink/80"
              >
                *tap*
              </motion.span>
            )}
          </AnimatePresence>

          <div
            data-developer-anchor="true"
            className="relative w-full"
          >
            <svg
              viewBox="0 0 112 68"
              shapeRendering="crispEdges"
              xmlns="http://www.w3.org/2000/svg"
              className="block h-auto w-full overflow-visible [image-rendering:pixelated]"
            >
              <defs>
                <radialGradient id={`pixel-glow-${variant}`} cx="50%" cy="38%" r="54%">
                  <stop offset="0%" stopColor="#7db8ff" stopOpacity="0.48" />
                  <stop offset="50%" stopColor="#f5c28b" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#7db8ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="hero-lamp-glow" cx="50%" cy="20%" r="65%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.9" />
                  <stop offset="52%" stopColor="#f59e0b" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Monitor light cone in dark mode */}
              <ellipse
                cx={isClassroom ? 42 : 56}
                cy="30"
                rx={isClassroom ? 36 : 48}
                ry="25"
                fill={`url(#pixel-glow-${variant})`}
                className="opacity-0 transition-opacity duration-300 dark:opacity-100"
              />

              {/* === MONITORS === */}
              {isClassroom ? (
                /* Classroom: Single monitor on the left side of the desk */
                <g>
                  <rect x="33" y="34" width="4" height="7" className="fill-[#7c746c] dark:fill-[#332c27]" />
                  <rect x="29" y="40" width="12" height="2" className="fill-[#665f58] dark:fill-[#2b2521]" />
                  <rect x="18" y="12" width="34" height="22" className="fill-[#2c2826] dark:fill-[#26211e]" />
                  <rect x="19" y="13" width="32" height="20" fill="#181c28" />
                  {/* Lecture slides / code notes on single monitor */}
                  <rect x="21" y="15" width="12" height="2" fill="#93c5fd" />
                  <rect x="21" y="19" width="24" height="1" fill="#e2e8f0" fillOpacity="0.8" />
                  <rect x="21" y="22" width="20" height="1" fill="#94a3b8" />
                  <rect x="21" y="25" width="16" height="1" fill="#6ee7b7" />
                  <rect x="21" y="28" width="22" height="1" fill="#94a3b8" />
                  <rect x="44" y="27" width="1" height="3" fill="#7dd3fc" className="dev-cursor" />
                </g>
              ) : (
                /* Home / Office / Workbench: Dual monitors */
                <g>
                  <rect x="37" y="34" width="4" height="7" className="fill-[#7c746c] dark:fill-[#332c27]" />
                  <rect x="33" y="40" width="12" height="2" className="fill-[#665f58] dark:fill-[#2b2521]" />
                  <rect x="71" y="34" width="4" height="7" className="fill-[#7c746c] dark:fill-[#332c27]" />
                  <rect x="67" y="40" width="12" height="2" className="fill-[#665f58] dark:fill-[#2b2521]" />

                  {/* Left Monitor */}
                  <rect x="19" y="10" width="35" height="24" className="fill-[#2c2826] dark:fill-[#26211e]" />
                  <rect x="20" y="11" width="33" height="22" fill="#181c28" />
                  <rect x="20" y="11" width="5" height="22" fill="#121520" />
                  <rect x="27" y="14" width="10" height="1" fill="#7dd3fc" />
                  <rect x="39" y="14" width="6" height="1" fill="#c4b5fd" />
                  <rect x="29" y="17" width="14" height="1" fill="#94a3b8" />
                  <rect x="29" y="20" width="8" height="1" fill="#6ee7b7" />
                  <rect x="39" y="20" width="9" height="1" fill="#e2e8f0" />
                  <rect x="31" y="23" width="12" height="1" fill="#7dd3fc" />
                  <rect x="29" y="26" width="7" height="1" fill="#fcd34d" />
                  <rect x="38" y="26" width="5" height="1" fill="#94a3b8" />
                  <rect x="44" y="25" width="1" height="3" fill="#7dd3fc" className="dev-cursor" />
                  <rect x="27" y="29" width="9" height="1" fill="#c4b5fd" />

                  {/* Right Monitor */}
                  <rect x="58" y="10" width="35" height="24" className="fill-[#2c2826] dark:fill-[#26211e]" />
                  <rect x="59" y="11" width="33" height="22" fill="#161b26" />
                  {isWorkbench ? (
                    /* Workbench right monitor: green circuit / waveform analyzer */
                    <g>
                      <rect x="61" y="13" width="10" height="1" fill="#34d399" />
                      <rect x="61" y="18" width="4" height="1" fill="#34d399" />
                      <rect x="65" y="16" width="1" height="5" fill="#34d399" />
                      <rect x="66" y="16" width="4" height="1" fill="#34d399" />
                      <rect x="70" y="16" width="1" height="5" fill="#34d399" />
                      <rect x="71" y="20" width="4" height="1" fill="#34d399" />
                      <rect x="75" y="16" width="1" height="5" fill="#34d399" />
                      <rect x="76" y="16" width="5" height="1" fill="#34d399" />
                      <rect x="81" y="16" width="1" height="5" fill="#34d399" />
                      <rect x="82" y="20" width="6" height="1" fill="#34d399" />
                      <rect x="61" y="25" width="28" height="6" fill="#1e293b" />
                      <rect x="63" y="27" width="14" height="1" fill="#fbbf24" />
                      <rect x="63" y="29" width="10" height="1" fill="#7dd3fc" />
                    </g>
                  ) : (
                    /* Home / Office right monitor: dashboard / terminal */
                    <g>
                      <rect x="61" y="13" width="1" height="1" fill="#f87171" />
                      <rect x="63" y="13" width="1" height="1" fill="#fbbf24" />
                      <rect x="65" y="13" width="1" height="1" fill="#34d399" />
                      <rect x="61" y="16" width="14" height="1" fill="#6ee7b7" />
                      <rect x="61" y="19" width="21" height="1" fill="#94a3b8" />
                      <rect x="61" y="22" width="16" height="1" fill="#7dd3fc" />
                      <rect x="61" y="25" width="28" height="6" fill="#20283a" />
                      <rect x="63" y="27" width="10" height="1" fill="#e2e8f0" />
                      <rect x="63" y="29" width="17" height="1" fill="#7dd3fc" />
                    </g>
                  )}
                </g>
              )}

              {/* === DESK / TABLE === */}
              <rect
                x="6"
                y="42"
                width="100"
                height="4"
                className={
                  isOffice
                    ? "fill-[#cbd5e1] dark:fill-[#262a33]"
                    : "fill-[#b68d65] dark:fill-[#3b2e24]"
                }
              />
              <rect
                x="6"
                y="42"
                width="100"
                height="1"
                className={
                  isOffice
                    ? "fill-[#e2e8f0] dark:fill-[#6f8fb8]/45"
                    : "fill-[#cfa982] dark:fill-[#6f8fb8]/45"
                }
              />
              {!isOffice && (
                /* Subtle oak wood-grain dashes */
                <g>
                  <rect x="13" y="43" width="14" height="1" className="fill-[#9c7753]/55 dark:fill-[#2e241c]/80" />
                  <rect x="34" y="44" width="11" height="1" className="fill-[#9c7753]/50 dark:fill-[#2e241c]/75" />
                  <rect x="70" y="43" width="16" height="1" className="fill-[#9c7753]/55 dark:fill-[#2e241c]/80" />
                  <rect x="89" y="44" width="10" height="1" className="fill-[#9c7753]/50 dark:fill-[#2e241c]/75" />
                </g>
              )}
              {/* Front apron edge */}
              <rect
                x="6"
                y="45"
                width="100"
                height="1"
                className={
                  isOffice
                    ? "fill-[#94a3b8] dark:fill-[#1d212b]"
                    : "fill-[#9c7753] dark:fill-[#2e241c]"
                }
              />
              {/* Underside recess shadow */}
              <rect
                x="14"
                y="46"
                width="84"
                height="1"
                className={
                  isOffice
                    ? "fill-[#64748b]/45 dark:fill-[#11141a]"
                    : "fill-[#755638]/80 dark:fill-[#1a1410]"
                }
              />
              {/* Left leg with inner highlight & shadow */}
              <rect
                x="11"
                y="46"
                width="3"
                height="21"
                className={
                  isOffice
                    ? "fill-[#94a3b8] dark:fill-[#1b1e26]"
                    : "fill-[#8f6c4a] dark:fill-[#261d17]"
                }
              />
              <rect
                x="11"
                y="46"
                width="1"
                height="20"
                className={
                  isOffice
                    ? "fill-[#cbd5e1]/65 dark:fill-[#2a2f3a]"
                    : "fill-[#b68d65]/75 dark:fill-[#3b2e24]"
                }
              />
              <rect
                x="13"
                y="46"
                width="1"
                height="20"
                className={
                  isOffice
                    ? "fill-[#64748b]/60 dark:fill-[#14161c]"
                    : "fill-[#755638]/75 dark:fill-[#1a1410]"
                }
              />
              {/* Right leg with inner highlight & shadow */}
              <rect
                x="98"
                y="46"
                width="3"
                height="21"
                className={
                  isOffice
                    ? "fill-[#94a3b8] dark:fill-[#1b1e26]"
                    : "fill-[#8f6c4a] dark:fill-[#261d17]"
                }
              />
              <rect
                x="98"
                y="46"
                width="1"
                height="20"
                className={
                  isOffice
                    ? "fill-[#cbd5e1]/65 dark:fill-[#2a2f3a]"
                    : "fill-[#b68d65]/75 dark:fill-[#3b2e24]"
                }
              />
              <rect
                x="100"
                y="46"
                width="1"
                height="20"
                className={
                  isOffice
                    ? "fill-[#64748b]/60 dark:fill-[#14161c]"
                    : "fill-[#755638]/75 dark:fill-[#1a1410]"
                }
              />
              {/* Subtle floor contact shadows under legs */}
              <rect x="10" y="66" width="5" height="1" className="fill-ink/15 dark:fill-black/55" />
              <rect x="97" y="66" width="5" height="1" className="fill-ink/15 dark:fill-black/55" />

              {/* Desk Props per Variant */}
              {isClassroom ? (
                /* Open pixel notebook + pencil cup on classroom desk */
                <g>
                  {/* Open white notebook right under the developer's writing hand */}
                  <rect x="57" y="39" width="18" height="3" fill="#f8fafc" />
                  <rect x="58" y="40" width="7" height="1" fill="#94a3b8" />
                  <rect x="67" y="40" width="6" height="1" fill="#94a3b8" />
                  <rect x="65" y="39" width="2" height="3" fill="#cbd5e1" />
                  {/* Small pencil cup on right */}
                  <rect x="84" y="38" width="4" height="4" className="fill-[#64748b] dark:fill-[#363d4a]" />
                  <rect x="85" y="35" width="1" height="3" fill="#fbbf24" />
                  <rect x="87" y="36" width="1" height="2" fill="#ef4444" />
                </g>
              ) : isWorkbench ? (
                /* Hardware breadboard with blinking LED + mug + keyboard + mouse */
                <g>
                  {/* Tiny breadboard with blinking green LED on left */}
                  <rect x="13" y="39" width="12" height="3" fill="#e2e8f0" />
                  <rect x="15" y="38" width="2" height="1" fill="#10b981" className="dev-cursor" />
                  <rect x="19" y="38" width="3" height="1" fill="#ef4444" />
                  <rect x="23" y="38" width="1" height="1" fill="#3b82f6" />
                  {/* Keyboard + Mouse */}
                  <rect x="44" y="40" width="24" height="2" className="fill-[#3b3532] dark:fill-[#2c2826]" />
                  <rect x="46" y="40" width="20" height="1" className="fill-transparent dark:fill-[#7dd3fc]/65" />
                  <rect x="72" y="40" width="4" height="2" className="fill-[#4a433f] dark:fill-[#36302c]" />
                </g>
              ) : isHome ? (
                /* Home: Tiny terracotta plant + heart coffee mug + keyboard/mouse + brass desk lamp */
                <g>
                  {/* Left tiny terracotta potted plant (x = 8..13, y = 35..42) */}
                  <rect x="10" y="35" width="1" height="2" className="fill-[#4d8b55] dark:fill-[#2d5a35]" />
                  <rect x="9" y="36" width="3" height="2" className="fill-[#5ea366] dark:fill-[#3b7544]" />
                  <rect x="8" y="37" width="1" height="1" className="fill-[#4d8b55] dark:fill-[#2d5a35]" />
                  <rect x="12" y="37" width="1" height="1" className="fill-[#4d8b55] dark:fill-[#2d5a35]" />
                  <rect x="9" y="36" width="1" height="1" className="fill-[#7bbf7a] dark:fill-[#4f9458]" />
                  <rect x="8" y="38" width="5" height="1" className="fill-[#b56b43] dark:fill-[#5e3a25]" />
                  <rect x="9" y="39" width="3" height="3" className="fill-[#d4885c] dark:fill-[#784b32]" />
                  <rect x="11" y="39" width="1" height="3" className="fill-[#b56b43] dark:fill-[#5e3a25]" />

                  {/* Upgraded pixel coffee mug with tiny heart & steam (x = 16..21, y = 38..42) */}
                  <rect x="16" y="38" width="4" height="4" className="fill-[#f7f1e7] dark:fill-[#e2d9cb]" />
                  <rect x="19" y="38" width="1" height="4" className="fill-[#d7ccbc] dark:fill-[#b5a998]" />
                  <rect x="17" y="38" width="2" height="1" fill="#6f4e37" />
                  <rect x="20" y="39" width="1" height="2" className="fill-[#d6cdc0] dark:fill-[#9c8f80]" />
                  <rect x="18" y="40" width="1" height="1" fill="#c2593f" />
                  {!reducedMotion && (
                    <g>
                      <rect x="17" y="35" width="1" height="2" className="dev-steam fill-[#78716c]/60 dark:fill-[#c9bfb2]/65" />
                      <rect
                        x="19"
                        y="35"
                        width="1"
                        height="2"
                        className="dev-steam fill-[#78716c]/45 dark:fill-[#c9bfb2]/50"
                        style={{ animationDelay: "0.8s" }}
                      />
                    </g>
                  )}

                  {/* Keyboard + Mouse */}
                  <rect x="44" y="40" width="24" height="2" className="fill-[#3b3532] dark:fill-[#2c2826]" />
                  <rect x="46" y="40" width="20" height="1" className="fill-transparent dark:fill-[#7dd3fc]/65" />
                  <rect x="72" y="40" width="4" height="2" className="fill-[#4a433f] dark:fill-[#36302c]" />

                  {/* Right miniature vintage brass desk lamp (x = 93..105, y = 26..42) */}
                  <g>
                    {/* Base */}
                    <rect x="97" y="41" width="7" height="1" className="fill-[#4d433b] dark:fill-[#332c27]" />
                    <rect x="98" y="40" width="5" height="1" className="fill-[#6e5f52] dark:fill-[#4a3f37]" />
                    {/* Stem & brass joint */}
                    <rect x="101" y="29" width="1" height="11" className="fill-[#5c5046] dark:fill-[#4a3f37]" />
                    <rect x="100" y="28" width="2" height="2" fill="#d4a459" />
                    <rect x="97" y="28" width="3" height="1" className="fill-[#5c5046] dark:fill-[#4a3f37]" />
                    {/* Angled vintage brass shade facing left */}
                    <rect x="95" y="27" width="4" height="1" className="fill-[#8f652c] dark:fill-[#5e421d]" />
                    <rect x="94" y="28" width="6" height="2" className="fill-[#c9964c] dark:fill-[#8c6630]" />
                    <rect x="93" y="30" width="8" height="2" className="fill-[#c9964c] dark:fill-[#8c6630]" />
                    <rect x="94" y="28" width="2" height="2" className="fill-[#e3bc78] dark:fill-[#b88a44]" />
                    <rect x="93" y="30" width="2" height="2" className="fill-[#e3bc78] dark:fill-[#b88a44]" />
                    <rect x="99" y="30" width="2" height="2" className="fill-[#8f652c] dark:fill-[#5e421d]" />
                    {/* Bulb underneath shade */}
                    <rect
                      x="95"
                      y="32"
                      width="4"
                      height="1"
                      className={lampOn ? "fill-[#fef3c7]" : "fill-[#78716c] dark:fill-[#57534e]"}
                    />
                    {/* Warm lamp glow cone & desk highlight */}
                    <g
                      className={`pointer-events-none ${
                        reducedMotion ? "" : "transition-opacity duration-300"
                      } ${lampOn ? "opacity-[0.34] dark:opacity-[0.78]" : "opacity-0"}`}
                    >
                      <polygon
                        points="94,32 99,32 106,42 82,42"
                        fill="url(#hero-lamp-glow)"
                      />
                      <ellipse
                        cx="96.5"
                        cy="33"
                        rx="9"
                        ry="6"
                        fill="url(#hero-lamp-glow)"
                        opacity="0.5"
                      />
                      <rect
                        x="84"
                        y="42"
                        width="21"
                        height="1"
                        fill="#fde68a"
                        opacity="0.65"
                      />
                    </g>
                  </g>
                </g>
              ) : (
                /* Office: Coffee mug + keyboard + mouse */
                <g>
                  <rect x="16" y="38" width="4" height="4" className="fill-[#f5f0e8] dark:fill-[#4a4039]" />
                  <rect x="20" y="39" width="1" height="2" className="fill-[#d6cdc0] dark:fill-[#38302a]" />
                  <rect x="44" y="40" width="24" height="2" className="fill-[#3b3532] dark:fill-[#2c2826]" />
                  <rect x="46" y="40" width="20" height="1" className="fill-transparent dark:fill-[#7dd3fc]/65" />
                  <rect x="72" y="40" width="4" height="2" className="fill-[#4a433f] dark:fill-[#36302c]" />
                </g>
              )}

              {/* === PIXEL DEVELOPER === */}
              {/* Arms */}
              {mood === "flashbang" ? (
                <g>
                  <rect
                    x="43"
                    y="32"
                    width="4"
                    height="7"
                    className={
                      isClassroom
                        ? "fill-[#f1f5f9] dark:fill-[#cbd5e1]"
                        : isOffice
                          ? "fill-[#1e293b] dark:fill-[#1e2536]"
                          : "fill-[#374151] dark:fill-[#262d3d]"
                    }
                  />
                  <rect x="46" y="28" width="5" height="4" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                  <rect
                    x="65"
                    y="32"
                    width="4"
                    height="7"
                    className={
                      isClassroom
                        ? "fill-[#f1f5f9] dark:fill-[#cbd5e1]"
                        : isOffice
                          ? "fill-[#1e293b] dark:fill-[#1e2536]"
                          : "fill-[#374151] dark:fill-[#262d3d]"
                    }
                  />
                  <rect x="61" y="28" width="5" height="4" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                </g>
              ) : isClassroom ? (
                /* Classroom: Left hand steadies notebook, Right hand writes with pen */
                <>
                  <g>
                    <rect x="42" y="38" width="4" height="5" className="fill-[#f1f5f9] dark:fill-[#cbd5e1]" />
                    <rect x="45" y="40" width="6" height="3" className="fill-[#f1f5f9] dark:fill-[#cbd5e1]" />
                    <rect x="49" y="40" width="3" height="2" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                  </g>
                  <g className={isLookingBack ? undefined : "dev-arm-write"}>
                    <rect x="66" y="37" width="4" height="5" className="fill-[#f1f5f9] dark:fill-[#cbd5e1]" />
                    <rect x="62" y="39" width="6" height="3" className="fill-[#f1f5f9] dark:fill-[#cbd5e1]" />
                    <rect x="60" y="39" width="3" height="2" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                    {/* Pixel pen/pencil in writing hand */}
                    <rect x="59" y="37" width="1" height="4" fill="#fbbf24" />
                    <rect x="59" y="41" width="1" height="1" fill="#1c1917" />
                  </g>
                </>
              ) : (
                /* Home / Office / Workbench: Typing arms */
                <>
                  <g className={isLookingBack ? undefined : "dev-arm-left"}>
                    <rect
                      x="42"
                      y="38"
                      width="4"
                      height="5"
                      className={
                        isOffice
                          ? "fill-[#1e293b] dark:fill-[#1c2333]"
                          : isWorkbench
                            ? "fill-[#3f4d3b] dark:fill-[#273325]"
                            : "fill-[#374151] dark:fill-[#262d3d]"
                      }
                    />
                    <rect
                      x="45"
                      y="40"
                      width="6"
                      height="3"
                      className={
                        isOffice
                          ? "fill-[#1e293b] dark:fill-[#1c2333]"
                          : isWorkbench
                            ? "fill-[#3f4d3b] dark:fill-[#273325]"
                            : "fill-[#374151] dark:fill-[#262d3d]"
                      }
                    />
                    <rect x="49" y="40" width="3" height="2" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                  </g>
                  <g className={isLookingBack ? undefined : "dev-arm-right"}>
                    <rect
                      x="66"
                      y="38"
                      width="4"
                      height="5"
                      className={
                        isOffice
                          ? "fill-[#1e293b] dark:fill-[#1c2333]"
                          : isWorkbench
                            ? "fill-[#3f4d3b] dark:fill-[#273325]"
                            : "fill-[#374151] dark:fill-[#262d3d]"
                      }
                    />
                    <rect
                      x="61"
                      y="40"
                      width="6"
                      height="3"
                      className={
                        isOffice
                          ? "fill-[#1e293b] dark:fill-[#1c2333]"
                          : isWorkbench
                            ? "fill-[#3f4d3b] dark:fill-[#273325]"
                            : "fill-[#374151] dark:fill-[#262d3d]"
                      }
                    />
                    <rect x="60" y="40" width="3" height="2" className="fill-[#dfb495] dark:fill-[#a6836a]" />
                  </g>
                </>
              )}

              {/* Developer Character Wrapper (hidden while PageLoader docks) */}
              <g data-developer-character="true">
                {/* Developer Torso / Attire per Variant */}
                <g className={mood === "tapped" ? "translate-y-[0.5px]" : undefined}>
                {isClassroom ? (
                  /* Crisp White School Uniform Polo + Navy Collar & Lanyard */
                  <g>
                    <rect x="45" y="35" width="22" height="18" className="fill-[#f8fafc] dark:fill-[#dbe2ea]" />
                    <rect x="43" y="37" width="26" height="12" className="fill-[#f8fafc] dark:fill-[#dbe2ea]" />
                    {/* White polo collar & blue school lanyard strap */}
                    <rect x="51" y="35" width="10" height="2" fill="#e2e8f0" />
                    <rect x="52" y="35" width="1" height="5" fill="#1d4ed8" />
                    <rect x="59" y="35" width="1" height="5" fill="#1d4ed8" />
                  </g>
                ) : isOffice ? (
                  /* Formal Office Blazer + Crisp White Dress Shirt Collar */
                  <g>
                    <rect x="45" y="35" width="22" height="18" className="fill-[#1e293b] dark:fill-[#192030]" />
                    <rect x="43" y="37" width="26" height="12" className="fill-[#1e293b] dark:fill-[#192030]" />
                    <rect x="45" y="35" width="22" height="1" className="fill-transparent dark:fill-[#7dd3fc]/45" />
                    {/* Crisp white dress shirt collar peeking at neck */}
                    <rect x="52" y="34" width="8" height="2" fill="#f8fafc" />
                    {/* Blazer center back seam */}
                    <rect x="55" y="38" width="2" height="14" className="fill-[#0f172a] dark:fill-[#111622]" />
                  </g>
                ) : isWorkbench ? (
                  /* Maker Olive Studio Jacket / Tee */
                  <g>
                    <rect x="45" y="35" width="22" height="18" className="fill-[#3f4d3b] dark:fill-[#273325]" />
                    <rect x="43" y="37" width="26" height="12" className="fill-[#3f4d3b] dark:fill-[#273325]" />
                    <rect x="45" y="35" width="22" height="1" className="fill-transparent dark:fill-[#7dd3fc]/45" />
                    <rect x="52" y="35" width="8" height="2" className="fill-[#52634d] dark:fill-[#354532]" />
                  </g>
                ) : (
                  /* Home: Cozy Slate Hoodie */
                  <g>
                    <rect x="45" y="35" width="22" height="18" className="fill-[#2d3748] dark:fill-[#1f2636]" />
                    <rect x="43" y="37" width="26" height="12" className="fill-[#2d3748] dark:fill-[#1f2636]" />
                    <rect x="45" y="35" width="22" height="1" className="fill-transparent dark:fill-[#7dd3fc]/45" />
                    <rect x="50" y="35" width="12" height="3" className="fill-[#3f4c63] dark:fill-[#2c364d]" />
                    <rect x="52" y="38" width="8" height="1" className="fill-[#3f4c63] dark:fill-[#2c364d]" />
                  </g>
                )}

                {/* Neck */}
                <rect x="54" y="32" width="4" height="3" className="fill-[#dfb495] dark:fill-[#a6836a]" />

                {/* Head + Wavy Curtain-Part Hair & Thin Dark Eyeglasses */}
                {isLookingBack ? (
                  <g>
                    {/* Base face */}
                    <rect x="51" y="22.5" width="10" height="9.5" className="fill-[#d8a482] dark:fill-[#b08466]" />

                    {/* Wavy middle-parted curtain hair */}
                    <rect x="50" y="19" width="5" height="3.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="57" y="19" width="5" height="3.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="54.5" y="19.5" width="3" height="2" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    {/* Left & right curtain bangs framing the forehead with center part */}
                    <rect x="49.5" y="21" width="4.5" height="2.6" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="58" y="21" width="4.5" height="2.6" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="49" y="22.5" width="2.2" height="5.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="60.8" y="22.5" width="2.2" height="5.5" className="fill-[#1c1917] dark:fill-[#12141c]" />

                    {mood === "debugging" ? (
                      <>
                        {/* Furrowed dark brows */}
                        <rect x="51.8" y="24.5" width="2.4" height="0.8" fill="#1c1917" />
                        <rect x="54" y="25.1" width="1" height="0.7" fill="#1c1917" />
                        <rect x="57.8" y="24.5" width="2.4" height="0.8" fill="#1c1917" />
                        <rect x="57" y="25.1" width="1" height="0.7" fill="#1c1917" />
                        {/* Staring eyes behind lenses */}
                        <rect x="53" y="26.8" width="1.1" height="1.1" fill="#1c1917" />
                        <rect x="57.9" y="26.8" width="1.1" height="1.1" fill="#1c1917" />
                        {/* Thin dark-rimmed clear eyeglasses */}
                        <rect
                          x="51.3"
                          y="25.7"
                          width="3.9"
                          height="3.1"
                          rx="0.6"
                          fill="#ffffff"
                          fillOpacity="0.2"
                          stroke="#262220"
                          strokeWidth="0.6"
                        />
                        <rect
                          x="56.8"
                          y="25.7"
                          width="3.9"
                          height="3.1"
                          rx="0.6"
                          fill="#ffffff"
                          fillOpacity="0.2"
                          stroke="#262220"
                          strokeWidth="0.6"
                        />
                        <rect x="55.2" y="26.8" width="1.6" height="0.6" fill="#262220" />
                        {/* Annoyed flat mouth */}
                        <rect x="54" y="30.2" width="4" height="0.9" fill="#7c3a2d" />
                        {/* Tiny red pixel anger mark */}
                        <rect x="63.5" y="19.5" width="1" height="3" fill="#ef4444" />
                        <rect x="62.5" y="20.5" width="3" height="1" fill="#ef4444" />
                      </>
                    ) : (
                      <>
                        {/* Squinted > < eyes behind eyeglasses */}
                        <rect x="52.5" y="26.6" width="1.4" height="0.7" fill="#1c1917" />
                        <rect x="53.2" y="27.3" width="0.8" height="0.7" fill="#1c1917" />
                        <rect x="58.1" y="26.6" width="1.4" height="0.7" fill="#1c1917" />
                        <rect x="58" y="27.3" width="0.8" height="0.7" fill="#1c1917" />
                        {/* Thin dark-rimmed clear eyeglasses catching a light glint */}
                        <rect
                          x="51.3"
                          y="25.7"
                          width="3.9"
                          height="3.1"
                          rx="0.6"
                          fill="#ffffff"
                          fillOpacity="0.34"
                          stroke="#262220"
                          strokeWidth="0.6"
                        />
                        <rect
                          x="56.8"
                          y="25.7"
                          width="3.9"
                          height="3.1"
                          rx="0.6"
                          fill="#ffffff"
                          fillOpacity="0.34"
                          stroke="#262220"
                          strokeWidth="0.6"
                        />
                        <rect x="55.2" y="26.8" width="1.6" height="0.6" fill="#262220" />
                        {/* Wide shouting mouth */}
                        <rect x="54" y="30" width="4" height="1.8" fill="#7c2d12" />
                      </>
                    )}
                  </g>
                ) : (
                  <g>
                    {/* Back view: Wavy parted dark hair with fuller top/sides tapering at nape */}
                    <rect x="50" y="19.5" width="12" height="11.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="50.5" y="19" width="4.5" height="1.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="57" y="19" width="4.5" height="1.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="49" y="21.5" width="1.5" height="6.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="61.5" y="21.5" width="1.5" height="6.5" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    <rect x="51.5" y="31" width="9" height="1.2" className="fill-[#1c1917] dark:fill-[#12141c]" />
                    {/* Subtle monitor rim-light on hair in dark mode */}
                    <rect x="51" y="19.5" width="10" height="1" className="fill-transparent dark:fill-[#93c5fd]/35" />
                    {/* Subtle dark eyeglasses arms peeking at sides */}
                    <rect x="48" y="26" width="1" height="1" className="fill-[#57534e] dark:fill-[#94a3b8]" />
                    <rect x="63" y="26" width="1" height="1" className="fill-[#57534e] dark:fill-[#94a3b8]" />

                    {mood === "tapped" && (
                      <g>
                        <rect x="65" y="32" width="2" height="1" fill="#f59e0b" />
                        <rect x="67" y="34" width="2" height="1" fill="#f59e0b" />
                        <rect x="64" y="35" width="1" height="2" fill="#f59e0b" />
                      </g>
                    )}
                  </g>
                )}
              </g>
              </g>

              {/* === PIXEL CHAIR (Back View) === */}
              {isClassroom ? (
                /* Classic Wooden School Chair */
                <g>
                  <rect x="47" y="43" width="18" height="8" className="fill-[#a67c52] dark:fill-[#4a3828]" />
                  <rect x="47" y="51" width="2" height="16" className="fill-[#7c5c3b] dark:fill-[#33271c]" />
                  <rect x="63" y="51" width="2" height="16" className="fill-[#7c5c3b] dark:fill-[#33271c]" />
                  <rect x="49" y="56" width="14" height="2" className="fill-[#8f6c4a] dark:fill-[#3d2f22]" />
                </g>
              ) : (
                /* Ergonomic Office / Studio Chair */
                <g>
                  <rect x="46" y="42" width="20" height="17" className="fill-[#4a433e] dark:fill-[#27221f]" />
                  <rect x="47" y="41" width="18" height="1" className="fill-[#5c544e] dark:fill-[#332c28]" />
                  <rect x="54" y="46" width="4" height="9" className="fill-[#36312d] dark:fill-[#1a1614]" />
                  <rect x="43" y="46" width="3" height="2" className="fill-[#5c544e] dark:fill-[#332c28]" />
                  <rect x="66" y="46" width="3" height="2" className="fill-[#5c544e] dark:fill-[#332c28]" />
                  <rect x="55" y="59" width="2" height="6" className="fill-[#5c544e] dark:fill-[#332c28]" />
                  <rect x="47" y="65" width="18" height="2" className="fill-[#4a433e] dark:fill-[#2b2521]" />
                  <rect x="46" y="66" width="2" height="2" className="fill-[#2c2826] dark:fill-[#1c1816]" />
                  <rect x="64" y="66" width="2" height="2" className="fill-[#2c2826] dark:fill-[#1c1816]" />
                </g>
              )}
            </svg>

            {/* Accessible hit target: Developer character */}
            <button
              type="button"
              onClick={handleDeveloperClick}
              aria-label={
                isClassroom
                  ? "Tap the student writing at his desk"
                  : "Tap the developer coding at his desk"
              }
              title="Tap me"
              className="absolute inset-0 z-10 cursor-pointer rounded-lg border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />

            {/* Accessible hit target: Brass Desk Lamp (home variant) */}
            {isHome && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={handleToggleLamp}
                    aria-pressed={lampOn}
                    aria-label={
                      lampOn
                        ? "Turn off the pixel desk lamp"
                        : "Turn on the pixel desk lamp"
                    }
                    className="absolute left-[80%] top-[34%] z-20 h-[31%] w-[18%] cursor-pointer rounded-md border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={6}>
                  {lampOn ? "Turn lamp off" : "Turn lamp on"}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
