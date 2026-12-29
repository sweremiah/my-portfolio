import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import { projects } from "@/data/portfolio";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Keynergy — Jeremiah Manalang",
  alternates: { canonical: "/work/keynergy" },
  openGraph: { title: "Keynergy — Jeremiah Manalang", url: "/work/keynergy", images: [defaultOgImage] },
};

export default function ProjectPage() {
  const project = projects.find((item) => item.id === "keynergy");
  if (!project) notFound();

  // Edit this project's content and images here; the layout is shared.
  return (
    <StoryArticle title={project.title} period={project.period} path="/work/keynergy">
      <div className="story-prose">
        <p className="entry-subtitle">{project.company} · {project.category}</p>
      </div>


      <section className="story-prose" aria-labelledby="contribution-heading">
        <h2 id="contribution-heading">My contributions</h2>
        <ul className="experience-bullets">
          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
      </section>




      <p className="entry-stack">{project.stack.join(" · ")}</p>
      {project.isPrivate ? (
        <p className="entry-note">Company project · Source code is confidential.</p>
      ) : project.link && (
        <p><a href={project.link} target="_blank" rel="noreferrer">View project ↗</a></p>
      )}

    </StoryArticle>
  );
}

