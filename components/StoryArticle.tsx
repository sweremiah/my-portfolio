import type { ReactNode } from "react";
import DetailLayout from "@/components/DetailLayout";

type StoryArticleProps = {
  title: string;
  period: string;
  path: string;
  children: ReactNode;
  className?: string;
};

export default function StoryArticle({ title, period, path, children, className = "" }: StoryArticleProps) {
  return (
    <DetailLayout activePath={path} articleNavigation>
      <article className={`company-article ${className}`} aria-labelledby="story-title">
        <header className="company-article-header">
          <h1 id="story-title">{title}</h1>
          <p className="company-dates">{period}</p>
        </header>
        {children}
      </article>
    </DetailLayout>
  );
}
