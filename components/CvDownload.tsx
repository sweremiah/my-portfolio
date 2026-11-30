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
        className="tactile-surface inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium text-ink disabled:cursor-wait disabled:opacity-60"
      >
        <Download size={13} aria-hidden="true" className="text-muted" />
        <span>{loading ? "Generating CV…" : "Download CV"}</span>
      </button>
      {error && (
        <span role="alert" className="text-xs text-red-500">
          Unable to generate CV. Please try again.
        </span>
      )}
    </span>
  );
}
