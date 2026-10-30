import { ArrowRight, BookOpen, CheckCheck, Cloud, Database, Keyboard, Monitor, Smartphone } from "lucide-react";

const previews = {
  "sales-mobility-approval": {
    label: "Inventory → accountability",
    steps: [{ icon: Database, label: "Submitted counts" }, { icon: CheckCheck, label: "Department review" }, { icon: Cloud, label: "Infor M3" }],
  },
  keynergy: {
    label: "Physical input → live feedback",
    steps: [{ icon: Keyboard, label: "Key press" }, { icon: Cloud, label: "Firebase" }, { icon: Monitor, label: "Desktop" }],
  },
  "manna-app": {
    label: "Daily reading → visible progress",
    steps: [{ icon: BookOpen, label: "Read" }, { icon: Database, label: "Save locally" }, { icon: Smartphone, label: "Track progress" }],
  },
};

export default function ProjectPreview({ projectId }: { projectId: string }) {
  const preview = previews[projectId as keyof typeof previews];
  if (!preview) return null;
  return (
    <figure className="project-preview" data-project={projectId}>
      <figcaption><span>System overview</span></figcaption>
      <ol className="preview-flow">
        {preview.steps.map(({ icon: Icon, label }, index) => (
          <li key={label}>
            <span className="preview-icon"><Icon size={27} strokeWidth={1.3} aria-hidden="true" /></span>
            <span>{label}</span>
            {index < preview.steps.length - 1 && <ArrowRight className="preview-connector" size={17} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p>{preview.label}</p>
    </figure>
  );
}
