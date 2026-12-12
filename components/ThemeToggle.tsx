"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSound } from "@/components/SoundProvider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ThemeToggle({
  variant = "default",
}: {
  variant?: "default" | "tactile" | "bar";
}) {
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { play } = useSound();

  useEffect(() => {
    setMounted(true);
    const sync = () =>
      setDark(document.documentElement.classList.contains("dark"));
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    play("toggle", next);
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore
    }
  }

  const label = mounted
    ? dark
      ? "Switch to light mode"
      : "Switch to dark mode"
    : "Toggle theme";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {variant === "bar" ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
          >
            {mounted ? (
              dark ? (
                <Sun size={14} aria-hidden="true" />
              ) : (
                <Moon size={14} aria-hidden="true" />
              )
            ) : (
              <span className="h-[14px] w-[14px]" aria-hidden="true" />
            )}
          </button>
        ) : variant === "tactile" ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className="tactile-surface grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-muted transition-colors hover:text-ink"
          >
            {mounted ? (
              dark ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )
            ) : (
              <span className="h-[15px] w-[15px]" aria-hidden="true" />
            )}
          </button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggle}
            aria-label={label}
            className="text-muted hover:text-ink"
          >
            {mounted ? (
              dark ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )
            ) : (
              <span className="h-[15px] w-[15px]" aria-hidden="true" />
            )}
          </Button>
        )}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
