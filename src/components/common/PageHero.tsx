import type { CSSProperties, ReactNode } from "react";
import { KnotDivider } from "./KnotDivider";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Crumb } from "@/lib/schema";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
};

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Typographic page header used on inner pages (no photo required), with a staggered entrance. */
export function PageHero({ eyebrow, title, intro, crumbs, children }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-ivory pt-32 pb-16 md:pt-44 md:pb-24">
      <div className="container-luxe relative">
        <div className="enter-fade" style={d(0)}>
          <Breadcrumbs items={crumbs} />
        </div>
        <p className="eyebrow enter mt-10" style={d(0.06)}>
          {eyebrow}
        </p>
        <h1 className="display-xl enter mt-6 max-w-4xl text-navy" style={d(0.12)}>
          {title}
        </h1>
        {intro && (
          <div className="lead enter mt-8 max-w-2xl" style={d(0.24)}>
            {intro}
          </div>
        )}
        <div className="enter-fade mt-12" style={d(0.36)}>
          <KnotDivider align="left" />
        </div>
        {children}
      </div>
    </header>
  );
}
