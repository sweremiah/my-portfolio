import {
  WorkflowStatusBadge,
  mapWorkStatus,
} from "@/components/ui/workflow-status";
import { currentWork } from "@/data/currentWork";

export default function GitHubActivity() {
  return (
    <section
      id="building"
      className="scroll-mt-20 px-4 py-9 sm:px-6 sm:py-10"
      aria-labelledby="activity-heading"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2
          id="activity-heading"
          className="text-lg font-semibold tracking-[-0.025em] text-ink"
        >
          Building lately
        </h2>
        <span className="font-mono text-xs text-muted tabular-nums">
          {currentWork.length} active
        </span>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {currentWork.map((project) => (
          <li
            key={project.title}
            className="card-surface flex flex-col justify-between rounded-lg p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold tracking-[-0.015em] text-ink">
                {project.title}
              </h3>
              <WorkflowStatusBadge
                state={mapWorkStatus(project.status)}
                label={project.status}
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted">
              {project.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
