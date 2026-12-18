"use client";

import { useEffect, useState } from "react";
import {
  AnimatedMoonIcon,
  AnimatedSunIcon,
} from "@/components/editorial/AnimatedIcons";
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
  const [hovered, setHovered] = useState(false);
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
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={label}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink active:bg-soft sm:h-[34px] sm:w-[34px]"
          >
            {mounted ? (
              dark ? (
                <AnimatedSunIcon active={hovered} size={14} />
              ) : (
                <AnimatedMoonIcon active={hovered} size={14} />
              )
            ) : (
              <span className="h-[14px] w-[14px]" aria-hidden="true" />
            )}
          </button>
        ) : variant === "tactile" ? (
          <button
            type="button"
            onClick={toggle}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={label}
            className="tactile-surface grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-muted transition-colors hover:text-ink"
          >
            {mounted ? (
              dark ? (
                <AnimatedSunIcon active={hovered} size={15} />
              ) : (
                <AnimatedMoonIcon active={hovered} size={15} />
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
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={label}
            className="text-muted hover:text-ink"
          >
            {mounted ? (
              dark ? (
                <AnimatedSunIcon active={hovered} size={15} />
              ) : (
                <AnimatedMoonIcon active={hovered} size={15} />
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
