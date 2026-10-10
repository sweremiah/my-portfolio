import type { Metadata } from "next";
import StoryArticle from "@/components/StoryArticle";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export const metadata: Metadata = {
  title: "DEVCON Manila — Jeremiah Manalang",
  alternates: { canonical: "/companies/devcon-manila" },
};

export default function CompanyPage() {
  const company = experience.find((item) => item.id === "devcon-manila")!;
  return (
    <StoryArticle title={company.company} period={company.period} path="/companies/devcon-manila">
      <div className="story-prose">
        <p>I’m a {company.role} in DEVCON Manila’s Technology Office.</p>
        {company.bullets.map((bullet) => <p key={bullet}>{parseBold(bullet)}</p>)}
      </div>
    </StoryArticle>
  );
}
