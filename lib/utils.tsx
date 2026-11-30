import { ReactNode } from "react";

export function parseBold(text: string): ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  );
}

export function isExternalUrl(value?: string): boolean {
  return typeof value === "string" && /^https?:\/\//i.test(value.trim());
}

export function extractProjectYear(period: string): string {
  const matches = period.match(/\b(20\d{2})\b/g);
  if (!matches || matches.length === 0) return "Other";
  return matches[matches.length - 1];
}
