type LoadingIndicatorProps = {
  label?: string;
  variant?: "inline" | "section" | "page";
};

/** CSS-only so the same indicator works in server and client components. */
export default function LoadingIndicator({
  label = "Loading…",
  variant = "inline",
}: LoadingIndicatorProps) {
  return (
    <div className={`loading-indicator loading-indicator--${variant}`} role="status" aria-live="polite" aria-atomic="true">
      <span className="loading-dots" aria-hidden="true">
        <span /><span /><span />
      </span>
      <span>{label}</span>
    </div>
  );
}
