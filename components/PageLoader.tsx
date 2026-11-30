"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";

export default function PageLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const minDisplayMs = 420;
    const start = performance.now();

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      window.setTimeout(() => {
        if (!cancelled) setReady(true);
      }, remaining);
    };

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

    // Never block indefinitely even if a third-party font or asset stalls
    const fallbackTimer = window.setTimeout(finish, 2000);

    Promise.all([fontsReady, windowLoaded]).then(() => {
      window.requestAnimationFrame(() => {
        window.clearTimeout(fallbackTimer);
        finish();
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="page-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 text-ink dark:bg-black"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-serif text-[28px] tracking-[-0.015em] text-ink sm:text-[32px]">
              {profile.name}
            </span>

            <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-soft">
              <motion.span
                aria-hidden="true"
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  repeat: Infinity,
                  duration: 1.05,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-accent"
              />
            </div>

            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              Loading assets
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
