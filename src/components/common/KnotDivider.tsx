import { cn } from "@/lib/utils";

/**
 * The site's signature divider: two gold hairlines meeting a small knot,
 * echoing the diamond knot in the Sai Shree logo.
 */
export function KnotDivider({ className, align = "center" }: { className?: string; align?: "center" | "left" }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-3 text-gold", align === "center" ? "justify-center" : "justify-start", className)}
    >
      {align === "center" && <span className="h-px w-12 bg-current opacity-60" />}
      <KnotMark className="size-4" />
      <span className="h-px w-12 bg-current opacity-60" />
    </div>
  );
}

/** Small diamond knot. Inherits colour from `currentColor`. */
export function KnotMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={className}>
      <path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" />
      <path d="M12 6.5 17.5 12 12 17.5 6.5 12Z" />
      <path d="M12 6.5v-5M12 22.5v-5M6.5 12h-5M22.5 12h-5" strokeWidth="0.9" />
    </svg>
  );
}
