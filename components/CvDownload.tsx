"use client";

import { useState } from "react";
import { Download } from "lucide-react";

export default function CvDownload() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function download() {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/cv");
      if (!response.ok) throw new Error("CV generation failed");
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "jeremiah-manalang-cv.pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={download}
        disabled={loading}
        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-line-strong hover:bg-surface-hover disabled:cursor-wait disabled:opacity-60"
      >
        <Download size={13} aria-hidden="true" />
        <span>{loading ? "Generating CV…" : "Download CV"}</span>
      </button>
      {error && (
        <span role="alert" className="text-xs text-red-600 dark:text-red-400">
          Unable to generate CV. Please try again.
        </span>
      )}
    </span>
  );
}
