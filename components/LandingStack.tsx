import { techStack } from "@/data/portfolio";

export default function LandingStack() {
  return (
    <section aria-labelledby="stack-heading">
      {/* <h2 id="stack-heading">Stack</h2> */}
      <div className="entry-list">
        {Object.entries(techStack).map(([category, technologies]) => (
          <section key={category}>
            <h3>{category}</h3>
            <ul className="stack-technologies">
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
