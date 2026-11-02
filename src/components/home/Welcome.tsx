import { KnotMark } from "@/components/common/KnotDivider";
import { Reveal } from "@/components/common/Reveal";

/**
 * Short welcome right after the hero: two sentences in large type and a sign-off.
 * TODO(hotel): replace "The Sai Shree team" with the owner's or manager's name if they'd like to sign it.
 */
export function Welcome() {
  return (
    <section aria-label="Welcome" className="pb-20 pt-24 lg:pb-28 lg:pt-36">
      <Reveal className="container-luxe">
        <div className="mx-auto max-w-4xl text-center">
          <KnotMark className="mx-auto size-6 text-gold" />
          <p className="mt-8 font-serif text-[1.65rem] leading-[1.35] text-navy md:text-[2.25rem] md:leading-[1.3]">
            We’re a hotel on Bayaja Bai Kote Road, named after the devotee who fed Sai Baba in his first years in
            Shirdi. Most of our guests come for darshan, so we keep things simple: a clean room, a calm place to rest,
            and people you can call.
          </p>
          <p className="mt-8 font-caps text-[0.8rem] uppercase tracking-[0.22em] text-gold-ink">The Sai Shree team</p>
        </div>
      </Reveal>
    </section>
  );
}
