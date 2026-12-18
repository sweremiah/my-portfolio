"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type CopyEmailButtonProps = {
  email: string;
  label?: string;
  variant?: "primary" | "subtle";
};

export default function CopyEmailButton({
  email,
  label = "Copy email",
  variant = "primary",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <Button
      type="button"
      onClick={handleCopy}
      variant={variant === "primary" ? "primary" : "outline"}
      size={variant === "primary" ? "md" : "sm"}
      className={variant === "subtle" ? "font-mono text-xs text-muted hover:text-ink" : undefined}
    >
      {copied ? (
        <Check size={14} aria-hidden="true" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      <span>{copied ? "Copied" : label}</span>
    </Button>
  );
}
