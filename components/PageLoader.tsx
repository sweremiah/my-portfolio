"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import DeveloperCoffeeSprite, {
  getRoomVariantForPath,
} from "@/components/editorial/DeveloperCoffeeSprite";
import { profile } from "@/data/portfolio";

type LoaderPhase = "loading" | "ready" | "docking" | "done";

type DockTarget = {
  x: number;
  y: number;
  scale: number;
};

const SPRITE_BASE_WIDTH = 112;
const UNDERLINE_DURATION_MS = 460;
const DOCK_DURATION_MS = 560;
const EASE = [0.22, 1, 0.36, 1] as const;

function getRelevantImages(): HTMLImageElement[] {
  if (typeof document === "undefined") return [];
  const images = Array.from(document.querySelectorAll<HTMLImageElement>("img"));
  return images.filter((img) => {
    if (img.loading === "lazy") {
      const rect = img.getBoundingClientRect();
      return rect.top < window.innerHeight * 1.25;
    }
    return true;
  });
}

function hasPendingImages(): boolean {
  return getRelevantImages().some(
    (img) => !img.complete || img.naturalWidth === 0
  );
}

function waitForImages(): Promise<void> {
  const relevant = getRelevantImages();
  if (relevant.length === 0) return Promise.resolve();

  return Promise.all(
    relevant.map((img) => {
      if (img.complete) {
        return typeof img.decode === "function"
          ? img.decode().catch(() => undefined)
          : Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        const done = () => {
          img.removeEventListener("load", done);
          img.removeEventListener("error", done);
          resolve();
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    })
  ).then(() => undefined);
}

function measureDockTarget(spriteEl: HTMLElement | null): DockTarget | null {
  if (typeof document === "undefined" || !spriteEl) return null;
  const anchor = document.querySelector<HTMLElement>(
    '[data-developer-anchor="true"]'
  );
  if (!anchor) return null;

  const spriteRect = spriteEl.getBoundingClientRect();
  const anchorRect = anchor.getBoundingClientRect();
  if (
    spriteRect.width === 0 ||
    anchorRect.width === 0 ||
    anchorRect.height === 0
  ) {
    return null;
  }

  const spriteCenterX = spriteRect.left + spriteRect.width / 2;
  const spriteCenterY = spriteRect.top + spriteRect.height / 2;

  // Center of the seated developer inside the 112x68 DeveloperRoomHero SVG
  const targetCenterX = anchorRect.left + anchorRect.width * 0.5;
  const targetCenterY = anchorRect.top + anchorRect.height * 0.6;

  const targetWidth = anchorRect.width * 0.38;
  const scale = Math.max(0.45, Math.min(1.15, targetWidth / spriteRect.width));

  return {
    x: targetCenterX - spriteCenterX,
    y: targetCenterY - spriteCenterY,
    scale,
  };
}

export default function PageLoader() {
  const pathname = usePathname();
  const variant = getRoomVariantForPath(pathname);
  const reducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const [dockTarget, setDockTarget] = useState<DockTarget | null>(null);
  const spriteRef = useRef<HTMLDivElement | null>(null);
  const lastLoadedPathRef = useRef<string | null>(null);
  const hasCompletedInitialRef = useRef(false);
  const autoDockTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);
  const phaseRef = useRef<LoaderPhase>("loading");
  phaseRef.current = phase;

  const startDocking = useCallback(() => {
    if (phaseRef.current === "docking" || phaseRef.current === "done") return;
    hasCompletedInitialRef.current = true;

    if (autoDockTimerRef.current) {
      window.clearTimeout(autoDockTimerRef.current);
      autoDockTimerRef.current = null;
    }

    const target = reducedMotion
      ? null
      : measureDockTarget(spriteRef.current);
    setDockTarget(target);
    setPhase("docking");

    if (doneTimerRef.current) {
      window.clearTimeout(doneTimerRef.current);
    }
    doneTimerRef.current = window.setTimeout(
      () => {
        setPhase("done");
        doneTimerRef.current = null;
      },
      reducedMotion ? 160 : DOCK_DURATION_MS
    );
  }, [reducedMotion]);

  // Sync data-dev-loading on <html> so DeveloperRoomHero hides its seated character during flight
  useEffect(() => {
    if (phase === "done") {
      document.documentElement.removeAttribute("data-dev-loading");
    } else {
      document.documentElement.setAttribute("data-dev-loading", "true");
    }

    return () => {
      document.documentElement.removeAttribute("data-dev-loading");
    };
  }, [phase]);

  useEffect(() => {
    let cancelled = false;
    let minTimer: number | null = null;
    let safetyTimer: number | null = null;

    if (hasCompletedInitialRef.current && lastLoadedPathRef.current === pathname) {
      return;
    }

    const isInitial =
      !hasCompletedInitialRef.current &&
      (lastLoadedPathRef.current === null ||
        lastLoadedPathRef.current === pathname);
    lastLoadedPathRef.current = pathname;

    if (autoDockTimerRef.current) {
      window.clearTimeout(autoDockTimerRef.current);
      autoDockTimerRef.current = null;
    }
    if (doneTimerRef.current) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }

    const markReady = () => {
      if (cancelled || phaseRef.current !== "loading") return;
      setPhase("ready");

      autoDockTimerRef.current = window.setTimeout(
        () => {
          autoDockTimerRef.current = null;
          startDocking();
        },
        reducedMotion ? 120 : UNDERLINE_DURATION_MS + 140
      );
    };

    if (isInitial) {
      // Full splash on initial load (both desktop & mobile): write name -> underline -> auto-dock
      setPhase("loading");
      setDockTarget(null);

      const minDisplayMs = 1040;
      const start = performance.now();

      const finishWhenReady = () => {
        if (cancelled) return;
        const elapsed = performance.now() - start;
        const remaining = Math.max(0, minDisplayMs - elapsed);

        minTimer = window.setTimeout(() => {
          if (!cancelled) markReady();
        }, remaining);
      };

      safetyTimer = window.setTimeout(() => {
        if (!cancelled) markReady();
      }, 8000);

      const fontsReady =
        typeof document !== "undefined" && "fonts" in document
          ? document.fonts.ready.catch(() => undefined)
          : Promise.resolve();

      const windowLoaded =
        typeof document !== "undefined" && document.readyState === "complete"
          ? Promise.resolve()
          : new Promise<void>((resolve) => {
              window.addEventListener("load", () => resolve(), { once: true });
            });

      Promise.all([fontsReady, windowLoaded, waitForImages()]).then(() => {
        window.requestAnimationFrame(() => {
          if (safetyTimer) window.clearTimeout(safetyTimer);
          finishWhenReady();
        });
      });
    } else {
      // Subsequent route navigations: only show loader when the new page still has assets loading
      setDockTarget(null);

      const checkSubpageAssets = () => {
        if (cancelled) return;
        const pageNotReady =
          document.readyState !== "complete" || hasPendingImages();

        if (!pageNotReady) {
          setPhase("done");
          return;
        }

        const start = performance.now();
        setPhase("loading");
        safetyTimer = window.setTimeout(() => {
          if (!cancelled) markReady();
        }, 6000);

        waitForImages().then(() => {
          if (safetyTimer) window.clearTimeout(safetyTimer);
          if (cancelled || phaseRef.current !== "loading") return;

          const elapsed = performance.now() - start;
          const remaining = Math.max(0, 520 - elapsed);
          minTimer = window.setTimeout(() => {
            if (!cancelled) markReady();
          }, remaining);
        });
      };

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(checkSubpageAssets);
      });
    }

    return () => {
      cancelled = true;
      if (minTimer) window.clearTimeout(minTimer);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      if (autoDockTimerRef.current) {
        window.clearTimeout(autoDockTimerRef.current);
        autoDockTimerRef.current = null;
      }
      if (doneTimerRef.current) {
        window.clearTimeout(doneTimerRef.current);
        doneTimerRef.current = null;
      }
    };
  }, [pathname, reducedMotion, startDocking]);

  const isLoading = phase === "loading";
  const isReady = phase === "ready";
  const isDocking = phase === "docking";
  const showUnderline = isReady || isDocking;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="page-loader-root"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center px-6"
        >
          {/* Full-screen warm editorial backdrop */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: isDocking ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: isDocking ? 0.38 : 0.2,
              ease: EASE,
            }}
            className="pointer-events-auto absolute inset-0 bg-paper"
          />

          {/* Centered Horizontal Splash Lockup */}
          <div className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-7">
            {/* Left: Continuous coffee-drinking pixel developer that docks into DeveloperRoomHero */}
            <motion.div
              ref={spriteRef}
              initial={
                reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }
              }
              animate={
                isDocking && dockTarget
                  ? {
                      x: dockTarget.x,
                      y: dockTarget.y,
                      scale: dockTarget.scale,
                      opacity: 1,
                    }
                  : isDocking
                    ? { opacity: 0, scale: 0.92 }
                    : { x: 0, y: 0, scale: 1, opacity: 1 }
              }
              exit={{ opacity: 0 }}
              transition={
                isDocking
                  ? { duration: DOCK_DURATION_MS / 1000, ease: EASE }
                  : { duration: 0.34, ease: EASE }
              }
              style={{ width: SPRITE_BASE_WIDTH }}
              className="shrink-0"
            >
              <DeveloperCoffeeSprite
                variant={variant}
                sipping={isLoading}
                className="h-auto w-full"
              />
            </motion.div>

            {/* Right: Handwritten name reveal + load-gated underline + "> Systems Developer" */}
            <motion.div
              animate={{
                opacity: isDocking ? 0 : 1,
                y: isDocking ? -4 : 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: isDocking ? 0.22 : 0.25,
                ease: EASE,
              }}
              className="flex flex-col items-center text-center sm:items-start sm:text-left"
            >
              <span className="relative inline-block pb-1">
                <motion.span
                  initial={
                    reducedMotion
                      ? { clipPath: "inset(-10% 0% -20% 0%)" }
                      : { clipPath: "inset(-10% 100% -20% 0%)" }
                  }
                  animate={{ clipPath: "inset(-10% 0% -20% 0%)" }}
                  transition={{
                    duration: reducedMotion ? 0.15 : 0.92,
                    delay: reducedMotion ? 0 : 0.12,
                    ease: [0.35, 0, 0.2, 1],
                  }}
                  className="block whitespace-nowrap font-name text-[40px] font-bold leading-[1.04] tracking-[-0.01em] text-ink sm:text-[50px]"
                >
                  {profile.name}
                </motion.span>

                {/* Hand-drawn pen underline — ONLY animates once everything has finished loading */}
                <motion.svg
                  viewBox="0 0 240 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  initial={{
                    clipPath: "inset(-6px 100% -6px 0%)",
                    opacity: 0,
                  }}
                  animate={
                    showUnderline
                      ? { clipPath: "inset(-6px 0% -6px 0%)", opacity: 1 }
                      : { clipPath: "inset(-6px 100% -6px 0%)", opacity: 0 }
                  }
                  transition={{
                    clipPath: {
                      duration: reducedMotion
                        ? 0.1
                        : UNDERLINE_DURATION_MS / 1000,
                      ease: EASE,
                    },
                    opacity: { duration: 0.08 },
                  }}
                  className="pointer-events-none absolute -bottom-[1px] left-0 h-[8px] w-full overflow-visible text-ink/45"
                >
                  <path
                    d="M3 8.5 C 52 3.5, 118 9.8, 178 5.2 C 204 3.4, 224 6.5, 237 4.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </motion.svg>
              </span>

              <motion.span
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.34,
                  delay: reducedMotion ? 0 : 0.65,
                  ease: EASE,
                }}
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-[14px] text-muted sm:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="font-semibold text-[#007F37] dark:text-[#1CCE79]"
                >
                  &gt;
                </span>
                <span className="text-ink/85">{profile.title}</span>
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
