import Link from "next/link";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ResumeExperience() {
  return (
    <div className="experience-summary">
      {experience.map((job) => (
        <article key={job.id} id={job.id}>
          <div className="entry-heading">
            <h3><Link href={`/experiences#${job.id}`}>{job.company}</Link></h3>
            <p className="entry-period">{job.period}</p>
          </div>
          <p className="entry-subtitle">{job.role}</p>
          <p className="entry-note">{job.type} · {job.location}</p>
          <ul className="experience-bullets">
            {job.bullets.map((bullet) => <li key={bullet}>{parseBold(bullet)}</li>)}
          </ul>
          {job.stack.length > 0 && <p className="entry-stack">{job.stack.join(" · ")}</p>}
        </article>
      ))}
    </div>
  );
}
