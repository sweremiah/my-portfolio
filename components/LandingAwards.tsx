import { awards } from "@/data/portfolio";
import { parseBold } from "@/lib/utils";
import ImageModal from "@/components/ImageModal";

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
              <ImageModal src={award.image} title={award.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
