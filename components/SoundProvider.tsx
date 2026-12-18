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
  isAudioUnlocked,
  playSynthesizedSound,
  unlockAudio,
  type SoundKind,
} from "@/lib/sound";

// v2 key resets any previous default-on preference so new default is OFF
const SOUND_STORAGE_KEY = "jere-portfolio-sound-v2";

type SoundContextValue = {
  enabled: boolean;
  hydrated: boolean;
  toggleSound: () => void;
  enableSound: () => void;
  play: (kind: SoundKind, option?: number | boolean) => void;
};

const SoundContext = createContext<SoundContextValue>({
  enabled: false,
  hydrated: false,
  toggleSound: () => {},
  enableSound: () => {},
  play: () => {},
});

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const enableSound = useCallback(() => {
    setEnabled(true);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, "on");
    } catch {
      // ignore
    }
    void unlockAudio().then((unlocked) => {
      if (unlocked) {
        playSynthesizedSound("tick", 2);
      }
    });
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved === "on") {
        setEnabled(true);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }

    const handleUnlock = () => {
      if (isAudioUnlocked()) return;
      void unlockAudio();
    };

    const handleVisibility = () => {
      if (!document.hidden && !isAudioUnlocked()) {
        // Re-arm unlock on next gesture if OS suspended audio while hidden
        void unlockAudio();
      }
    };

    window.addEventListener("pointerdown", handleUnlock, { passive: true });
    window.addEventListener("touchstart", handleUnlock, { passive: true });
    window.addEventListener("click", handleUnlock, { passive: true });
    window.addEventListener("keydown", handleUnlock, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("touchstart", handleUnlock);
      window.removeEventListener("click", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
      } catch {
        // ignore
      }
      if (next) {
        void unlockAudio().then((unlocked) => {
          if (unlocked) {
            playSynthesizedSound("tick", 2);
          }
        });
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
    () => ({ enabled, hydrated, toggleSound, enableSound, play }),
    [enabled, hydrated, toggleSound, enableSound, play]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
