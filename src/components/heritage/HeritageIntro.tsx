import { ArrowRight } from "lucide-react";
import { MaskReveal } from "@/components/common/MaskReveal";
import { ButtonLink } from "@/components/common/Button";
import { ImageReveal, Reveal } from "@/components/common/Reveal";
import { SiteImage } from "@/components/common/SiteImage";
import { images } from "@/data/images";

/** Homepage heritage introduction: image + brand story. */
export function HeritageIntro() {
  return (
    <section aria-labelledby="heritage-intro-title" className="section overflow-hidden">
      <div className="container-luxe grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <figure className="group relative">
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 h-full w-full rounded-sm border border-gold/50 md:-left-6 md:-top-6"
            />
            <ImageReveal className="relative overflow-hidden rounded-sm">
              <SiteImage
                image={images.heritagePainting}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.04]"
              />
            </ImageReveal>
            <figcaption className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">{images.heritagePainting.caption}</figcaption>
          </figure>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6">
          <p className="eyebrow">Our road</p>
          <h2 id="heritage-intro-title" className="display-lg mt-5 text-navy">
            <MaskReveal>The woman our road is named after</MaskReveal>
          </h2>
          <p className="mt-8 border-l border-gold pl-6 font-serif text-[1.45rem] leading-[1.45] text-navy md:text-[1.6rem]">
            Every day she carried a basket of food into the woods outside Shirdi and searched until she found the young
            fakir, so that he would eat.
          </p>
          <div className="mt-8 space-y-5 text-[1.0625rem] leading-8 text-ink/85">
            <p>
              Shri Sai Satcharitra records that Sai Baba never forgot this service, remembering it until his
              Mahasamadhi and caring for her son, Tatya Kote Patil.
            </p>
            <p>
              Sai Shree Hotel stands on the road that carries her name. Her care for a stranger is the standard we
              hold ourselves to.
            </p>
          </div>
          <ButtonLink href="/our-heritage" variant="text" className="mt-10" icon={<ArrowRight className="size-4" />}>
            Read her story
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
