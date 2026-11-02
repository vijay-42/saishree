import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MaskReveal } from "./MaskReveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  size?: "lg" | "md";
  className?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", align = "left", size = "lg", className, id }: Props) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>}
      <Tag id={id} className={cn(size === "lg" ? "display-lg" : "display-md", eyebrow && "mt-5", "text-navy [.on-dark_&]:text-ivory")}>
        <MaskReveal>{title}</MaskReveal>
      </Tag>
      {intro && <div className={cn("lead mt-6", align === "center" && "mx-auto max-w-2xl")}>{intro}</div>}
    </div>
  );
}
