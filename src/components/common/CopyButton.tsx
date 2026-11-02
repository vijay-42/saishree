"use client";

import { AnimatePresence, m } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Copies text (e.g. the hotel address) and confirms with a small animated "Copied". */
export function CopyButton({ text, label = "Copy address", className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable: do nothing */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-[0.72rem] font-caps uppercase tracking-[0.2em] text-navy transition-colors hover:text-gold-ink",
        className,
      )}
    >
      <span className="relative inline-flex size-4">
        <AnimatePresence initial={false} mode="wait">
          <m.span
            key={copied ? "y" : "n"}
            initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            {copied ? <Check className="size-4 text-gold-ink" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          </m.span>
        </AnimatePresence>
      </span>
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}
