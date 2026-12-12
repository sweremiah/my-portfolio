"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  playSynthesizedSound,
  unlockAudio,
  type SoundKind,
} from "@/lib/sound";

const SOUND_STORAGE_KEY = "jere-portfolio-sound";

type SoundContextValue = {
  enabled: boolean;
  toggleSound: () => void;
  play: (kind: SoundKind, option?: number | boolean) => void;
};

const SoundContext = createContext<SoundContextValue>({
  enabled: true,
  toggleSound: () => {},
  play: () => {},
});

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved === "off") setEnabled(false);
    } catch {
      // ignore storage errors
    }

    const handleUnlock = () => unlockAudio();
    window.addEventListener("pointerdown", handleUnlock, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", handleUnlock, {
      passive: true,
      once: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
    };
  }, []);

  const toggleSound = useCallback(() => {
    unlockAudio();
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
      } catch {
        // ignore
      }
      if (next) {
        playSynthesizedSound("tick", 2);
      }
      return next;
    });
  }, []);

  const play = useCallback(
    (kind: SoundKind, option?: number | boolean) => {
      if (!enabled) return;
      playSynthesizedSound(kind, option);
    },
    [enabled]
  );

  const value = useMemo(
    () => ({ enabled, toggleSound, play }),
    [enabled, toggleSound, play]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
