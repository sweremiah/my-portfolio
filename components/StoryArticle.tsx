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
        className={`px-4 py-9 sm:px-6 sm:py-10 ${className}`}
        aria-labelledby="story-title"
      >
        <header className="mb-7 border-b border-line pb-5">
          <h1
            id="story-title"
            className="text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[30px] sm:leading-[1.18]"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h1>
          <p className="mt-2 font-mono text-xs text-muted">{period}</p>
        </header>
        {children}
      </article>
    </DetailLayout>
  );
}
