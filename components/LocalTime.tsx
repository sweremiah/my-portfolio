"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return (
    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted tabular-nums">
      <Clock size={11} aria-hidden="true" />
      <span>{time} PHT</span>
    </span>
  );
}
