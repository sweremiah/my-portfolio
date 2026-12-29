import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import StoryGallery from "@/components/StoryGallery";
import { temporaryStoryImages } from "@/data/companyStories";
import { projects } from "@/data/portfolio";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Uniform Detection & Smart Gate — Jeremiah Manalang",
  alternates: { canonical: "/work/uniform-detection" },
  openGraph: { title: "Uniform Detection & Smart Gate — Jeremiah Manalang", url: "/work/uniform-detection", images: [defaultOgImage] },
};

export default function ProjectPage() {
  const project = projects.find((item) => item.id === "uniform-detection");
  if (!project) notFound();

  // Edit this project's content and images here; the layout is shared.
  return (
    <StoryArticle title={project.title} period={project.period} path="/work/uniform-detection">
      <div className="story-prose">
        <p className="entry-subtitle">{project.company} · {project.category}</p>
      </div>

      <StoryGallery images={[temporaryStoryImages[0]]} layout="feature" />

      <section className="story-prose" aria-labelledby="contribution-heading">
        <h2 id="contribution-heading">My contributions</h2>
        <ul className="experience-bullets">
          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
      </section>


      <StoryGallery images={temporaryStoryImages} />


      <p className="entry-stack">{project.stack.join(" · ")}</p>
      {project.isPrivate ? (
        <p className="entry-note">Company project · Source code is confidential.</p>
      ) : project.link && (
        <p><a href={project.link} target="_blank" rel="noreferrer">View project ↗</a></p>
      )}

    </StoryArticle>
  );
}

