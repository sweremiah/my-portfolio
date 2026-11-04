import { ReactNode } from "react";

export function parseBold(text: string): ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  );
}
