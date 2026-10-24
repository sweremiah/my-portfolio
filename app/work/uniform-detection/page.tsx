import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import ProjectExplorer from "@/components/ProjectExplorer";
import StoryGallery from "@/components/StoryGallery";
import { temporaryStoryImages } from "@/data/companyStories";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Uniform Detection & Smart Gate — Jeremiah Manalang",
  alternates: { canonical: "/work/uniform-detection" },
  openGraph: { title: "Uniform Detection & Smart Gate — Jeremiah Manalang", url: "/work/uniform-detection" },
};

export default function ProjectPage() {
  const project = projects.find((item) => item.id === "uniform-detection");
  if (!project) notFound();

  // Edit this project's content and images here; the layout is shared.
  return (
    <StoryArticle title={project.title} period={project.period} path="/work/uniform-detection">
      <div className="story-prose">
        <p className="entry-subtitle">{project.company} · {project.category}</p>
        <p>{project.summary}</p>
      </div>

      <StoryGallery images={[temporaryStoryImages[0]]} layout="feature" />

      <section className="story-prose" aria-labelledby="contribution-heading">
        <h2 id="contribution-heading">My contribution</h2>
        <p>{project.contribution}</p>
      </section>

      <section className="story-prose" aria-labelledby="result-heading">
        <h2 id="result-heading">The result</h2>
        <p>{project.result}</p>
      </section>

      {project.caseStudy && (
        <dl className="case-study">
          {Object.entries(project.caseStudy).map(([label, description]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      )}

      <StoryGallery images={temporaryStoryImages} />

      <ProjectExplorer projectId={project.id} />

      <p className="entry-stack">{project.stack.join(" · ")}</p>
      {project.isPrivate ? (
        <p className="entry-note">Company project · Source code is confidential.</p>
      ) : project.link && (
        <p><a href={project.link} target="_blank" rel="noreferrer">View project ↗</a></p>
      )}

    </StoryArticle>
  );
}

