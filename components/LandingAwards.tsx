import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";

export default function LandingAwards() {
  return (
    <section aria-labelledby="awards-heading">
      {/* <h2 id="awards-heading">Awards</h2> */}
      <div className="experience-summary">
        {awards.map((award) => (
          <article key={award.id}>
            <div className="entry-heading">
              <h3>{award.title}</h3>
              <p className="entry-period">{award.period}</p>
            </div>
            <p className="entry-subtitle">{award.fullcompany}</p>
            <div className="entry-content">
              {award.description.map((description) => <p key={description}>{parseBold(description)}</p>)}
              <a className="award-image-link" href={award.image} target="_blank" rel="noopener noreferrer" aria-label={`View image for ${award.title} (opens in a new tab)`}>View image ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
