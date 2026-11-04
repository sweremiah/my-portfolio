"use client";

import { useId, useState } from "react";

export default function ProjectBullets({ bullets, title }: { bullets: string[]; title: string }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hasMore = bullets.length > 3;

  return (
    <>
      <ul id={listId} className="experience-bullets">
        {bullets.map((bullet, index) => (
          <li key={index} hidden={!expanded && index >= 3}>{bullet}</li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          className="project-more"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-label={`${expanded ? "View less" : "View more"} about ${title}`}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "View less" : `View more (${bullets.length - 3})`}
        </button>
      )}
    </>
  );
}
