"use client";

import { useState } from "react";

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

  return <span><button className="resume-download" type="button" onClick={download} disabled={loading}>{loading ? "Generating CV…" : "CV ↓"}</button>{error && <span role="alert"> Unable to generate CV. Please try again.</span>}</span>;
}
