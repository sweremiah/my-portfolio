"use client";

import type { ReactNode } from "react";
import { useSound } from "@/components/SoundProvider";
import type { SoundKind } from "@/lib/sound";

type HoverSoundProps = {
  children: ReactNode;
  className?: string;
  kind?: SoundKind;
  pitchOffset?: number;
  as?: "li" | "div";
};

export default function HoverSound({
  children,
  className,
  kind = "tick",
  pitchOffset = 0,
  as = "li",
}: HoverSoundProps) {
  const { play } = useSound();

  if (as === "div") {
    return (
      <div
        className={className}
        onMouseEnter={() => play(kind, pitchOffset)}
      >
        {children}
      </div>
    );
  }

  return (
    <li className={className} onMouseEnter={() => play(kind, pitchOffset)}>
      {children}
    </li>
  );
}
