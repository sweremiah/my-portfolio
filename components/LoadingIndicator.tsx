type LoadingIndicatorProps = {
  label?: string;
  variant?: "inline" | "section" | "page";
};

export default function LoadingIndicator({
  label = "Loading…",
  variant = "inline",
}: LoadingIndicatorProps) {
  const heightClass =
    variant === "page"
      ? "min-h-[55vh] justify-center"
      : variant === "section"
        ? "min-h-[120px] justify-center"
        : "";

  return (
    <div
      className={`flex items-center gap-3 py-3 font-mono text-xs text-muted ${heightClass}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="loading-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>{label}</span>
    </div>
  );
}
