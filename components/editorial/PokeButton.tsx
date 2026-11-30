"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Hand } from "lucide-react";
import { toast } from "sonner";

const POKE_STORAGE_KEY = "jere-portfolio-pokes";

const POKE_MESSAGES = [
  "You poked Jeremiah!",
  "Jeremiah poked you back!",
  "Hey there — thanks for stopping by!",
  "Poke received. Always open to a good conversation!",
];

export default function PokeButton() {
  const [pokes, setPokes] = useState(0);
  const [wiggling, setWiggling] = useState(false);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(POKE_STORAGE_KEY) || "0");
      if (Number.isFinite(saved) && saved > 0) setPokes(saved);
    } catch {
      // ignore
    }
  }, []);

  function handlePoke() {
    const next = pokes + 1;
    setPokes(next);
    setWiggling(true);
    window.setTimeout(() => setWiggling(false), 420);

    try {
      localStorage.setItem(POKE_STORAGE_KEY, String(next));
    } catch {
      // ignore
    }

    const msg = POKE_MESSAGES[(next - 1) % POKE_MESSAGES.length];
    toast(msg, {
      description:
        next === 1 ? "1 poke sent" : `${next} pokes sent this session`,
    });
  }

  return (
    <motion.button
      type="button"
      onClick={handlePoke}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.94 }}
      aria-label="Poke Jeremiah"
      className="tactile-surface inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium text-ink transition-colors hover:border-line-strong"
    >
      <motion.span
        animate={
          wiggling
            ? { rotate: [0, -18, 22, -12, 8, 0] }
            : { rotate: 0 }
        }
        transition={{ duration: 0.42, ease: "easeInOut" }}
        className="inline-flex text-accent"
        aria-hidden="true"
      >
        <Hand size={14} />
      </motion.span>
      <span>Poke</span>
      {pokes > 0 && (
        <span className="ml-0.5 font-mono text-[11px] text-muted tabular-nums">
          {pokes}
        </span>
      )}
    </motion.button>
  );
}
