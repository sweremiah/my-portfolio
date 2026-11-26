"use client";

import { Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ImageModal({
  src,
  title,
  label = "View image",
}: {
  src: string;
  title: string;
  label?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="subtle" size="sm" className="h-7 font-mono text-[11px]">
          <ImageIcon size={12} aria-hidden="true" />
          <span>{label}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[min(92vw,860px)] p-0">
        <div className="border-b border-line px-4 py-3 pr-12">
          <DialogTitle className="truncate font-mono text-xs font-medium text-ink">
            {title}
          </DialogTitle>
        </div>
        <div className="bg-surface-subtle/40 p-3 sm:p-4">
          {/* Images have different natural dimensions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            className="mx-auto block max-h-[75vh] max-w-full rounded-md border border-line object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
