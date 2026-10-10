import Link from "next/link";
import ClientContributionHeatmap from "@/components/ClientContributionHeatmap";
import { currentWork } from "@/data/currentWork";

export default function GitHubActivity() {
  return (
    <section className="github-activity" aria-labelledby="activity-heading">
      <h2 id="activity-heading">Building lately</h2>
      <div className="current-work">
        <h3 className="activity-label">Currently working on</h3>
        <ul>
          {currentWork.map((project) => (
            <li key={project.title}>
              <div className="current-work-heading">
                <Link href={project.href}>{project.title}</Link>
                <span className="work-status">{project.status}</span>
              </div>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="activity-contributions">
        <h3 className="activity-label">GitHub contributions</h3>
        <ClientContributionHeatmap />
      </div>
    </section>
  );
}
