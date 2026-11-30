import type { ReactNode } from "react";
import DetailLayout from "@/components/DetailLayout";

type StoryArticleProps = {
  title: string;
  period: string;
  path: string;
  children: ReactNode;
  className?: string;
};

export default function StoryArticle({
  title,
  period,
  path,
  children,
  className = "",
}: StoryArticleProps) {
  return (
    <DetailLayout activePath={path} articleNavigation>
      <article
        className={`px-5 py-7 sm:px-6 sm:py-8 ${className}`}
        aria-labelledby="story-title"
      >
        <header className="mb-7 border-b border-dashed border-line pb-5">
          <h1
            id="story-title"
            className="m-0 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-ink sm:text-[36px]"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h1>
          <p className="mt-2 font-mono text-[11.5px] text-muted tabular-nums">
            {period}
          </p>
        </header>
        {children}
      </article>
    </DetailLayout>
  );
}
