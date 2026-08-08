import { ReactNode } from "react";

export function parseBold(text: string): ReactNode[] {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-neutral-200">
        {part}
      </strong>
    ) : (
      part
    )
  );
}
