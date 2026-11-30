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
      ? "min-h-[45vh] justify-center"
      : variant === "section"
        ? "min-h-[120px] justify-center"
        : "";

  return (
    <div
      className={`inline-flex items-center gap-2.5 py-2 font-mono text-[11px] tracking-[0.02em] text-muted ${heightClass}`}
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
