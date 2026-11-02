import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "gold" | "outline" | "outline-light" | "text" | "text-light";

const base =
  "group inline-flex items-center justify-center gap-3 min-h-12 font-caps text-[0.8rem] uppercase tracking-[0.16em] transition-colors duration-300 ease-luxe focus-visible:outline-offset-4";

const variants: Record<ButtonVariant, string> = {
  primary: "btn-sweep rounded-full bg-navy px-7 py-3.5 text-ivory [--sweep:var(--color-navy-deep)]",
  gold: "btn-sweep rounded-full bg-gold px-7 py-3.5 text-navy-deep [--sweep:var(--color-gold-soft)]",
  outline:
    "btn-sweep rounded-full border border-navy/40 px-7 py-3.5 text-navy [--sweep:var(--color-navy)] hover:border-navy hover:text-ivory focus-visible:text-ivory",
  "outline-light":
    "btn-sweep rounded-full border border-ivory/50 px-7 py-3.5 text-ivory [--sweep:var(--color-ivory)] hover:border-ivory hover:text-navy focus-visible:text-navy",
  text: "min-h-11 px-0 text-navy underline decoration-gold decoration-1 underline-offset-[0.6em] hover:decoration-2",
  "text-light": "min-h-11 px-0 text-ivory underline decoration-gold decoration-1 underline-offset-[0.6em] hover:decoration-2",
};

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: ButtonVariant;
  icon?: ReactNode;
  children: ReactNode;
  /** Analytics label, read by the global click tracker. */
  track?: string;
};

/** A link styled as a button. Internal paths use next/link; others use <a>. */
export function ButtonLink({ href, variant = "primary", icon, children, className, track, ...rest }: Props) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {icon && <span aria-hidden="true" className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5">{icon}</span>}
    </>
  );
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={classes} data-track={track} {...rest}>
        {content}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      data-track={track}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {content}
    </a>
  );
}

export const buttonClasses = (variant: ButtonVariant = "primary", className?: string) =>
  cn(base, variants[variant], className);
