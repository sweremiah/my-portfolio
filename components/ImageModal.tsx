"use client";

import { useRef } from "react";

export default function ImageModal({ src, title, label = "View image" }: { src: string; title: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="award-image-link" type="button" onClick={() => dialog.current?.showModal()}>
        {label} ↗
      </button>
      <dialog
        ref={dialog}
        className="award-image-dialog"
        aria-label={`Image for ${title}`}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <button className="award-image-close" type="button" onClick={() => dialog.current?.close()} aria-label="Close image">×</button>
        {/* Images have different natural dimensions. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={title} />
      </dialog>
    </>
  );
}
