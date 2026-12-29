import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import StoryArticle from "@/components/StoryArticle";
import { projects } from "@/data/portfolio";
import { defaultOgImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Manna Bible Reading Tracker — Jeremiah Manalang",
  alternates: { canonical: "/work/manna-app" },
  openGraph: { title: "Manna Bible Reading Tracker — Jeremiah Manalang", url: "/work/manna-app", images: [defaultOgImage] },
};

export default function ProjectPage() {
  const project = projects.find((item) => item.id === "manna-app");
  if (!project) notFound();

  // Edit this project's content and images here; the layout is shared.
  return (
    <StoryArticle title={project.title} period={project.period} path="/work/manna-app">
      <div className="story-prose">
        <p className="entry-subtitle">{project.company} · {project.category}</p>
      </div>
      <figure className="project-screenshot">
        <Image src="/images/projects/manna.png" alt="Manna reading tracker showing a reading streak, overall progress, and currently reading books" width={946} height={2047} sizes="(max-width: 600px) 100vw, 300px" />
        <figcaption>Manna’s mobile reading dashboard</figcaption>
      </figure>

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

