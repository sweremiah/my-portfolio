"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function ThemeToggle({
  variant = "default",
}: {
  variant?: "default" | "tactile";
}) {
  const [dark, setDark] = useState(true);
  const [mounted, setMounted] = useState(false);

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
        {variant === "tactile" ? (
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
