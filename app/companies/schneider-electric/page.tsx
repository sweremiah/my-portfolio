import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import StoryGallery from "@/components/StoryGallery";
import { temporaryStoryImages } from "@/data/companyStories";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Schneider Electric Philippines — Jeremiah Manalang",
  alternates: { canonical: "/companies/schneider-electric" },
  openGraph: { title: "Schneider Electric Philippines — Jeremiah Manalang", url: "/companies/schneider-electric", images: [defaultOgImage] },
};

export default function CompanyPage() {
  const company = experience.find((item) => item.id === "schneider-electric");
  if (!company) notFound();

  // Edit this page's story and images here; the layout is shared.
  return (
    <StoryArticle title={company.company} period={company.period} path="/companies/schneider-electric">
      <div className="story-prose">
        <p>
          {company.period.includes("Present") ? "I work" : "I worked"} as a{" "}
          {company.role.toLowerCase()} at {company.company.replace(/\.$/, "")}.
        </p>
        <p>{parseBold(company.bullets[0])}</p>
      </div>

      <StoryGallery images={[temporaryStoryImages[0]]} layout="feature" />

      <div className="story-prose">
        {company.bullets.slice(1).map((paragraph) => (
          <p key={paragraph}>{parseBold(paragraph)}</p>
        ))}
      </div>

      <StoryGallery images={temporaryStoryImages} />

      <section className="story-prose" aria-labelledby="reflections-heading">
        <h2 id="reflections-heading">Looking back</h2>
        <p>
          The full story is coming soon: the people, the projects, and the
          lessons from my time at {company.company.replace(/\.$/, "")}.
        </p>
      </section>

    </StoryArticle>
  );
}

