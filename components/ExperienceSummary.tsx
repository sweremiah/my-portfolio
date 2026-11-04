import Link from "next/link";
import { experience } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function ExperienceSummary() {
  return (
    <div className="experience-summary">
      {experience.map((company) => (
        <article key={company.id}>
          <div className="entry-heading">
            <h2><Link href={`/companies/${company.id}?from=experience`}>{company.company}</Link></h2>
            <p className="entry-period">{company.period}</p>
          </div>
          <p className="entry-subtitle">{company.role}</p>
          <ul className="experience-bullets">
            {company.bullets.slice(0, 3).map((bullet) => (
              <li key={bullet}>{parseBold(bullet)}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
