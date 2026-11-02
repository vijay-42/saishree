import Link from "next/link";
import { MaskReveal } from "@/components/common/MaskReveal";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { ReadingProgress } from "@/components/common/ReadingProgress";
import { TableOfContents } from "@/components/common/TableOfContents";
import { SiteImage } from "@/components/common/SiteImage";
import { HeritageTimeline } from "@/components/heritage/HeritageTimeline";
import { JsonLd } from "@/components/seo/JsonLd";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";

const title = "Our Heritage | Sai Shree Hotel Shirdi";
const description =
  "The story of Bayajabai Kote, who fed Sai Baba in his early days in Shirdi, as told in Shri Sai Satcharitra — and how it inspires Sai Shree Hotel.";

export const metadata = buildMetadata({ title, description, path: "/our-heritage", image: images.heritagePainting });

const toc = [
  { id: "who-was-bayajabai-kote", label: "Who was Bayajabai Kote?" },
  { id: "how-she-served-sai-baba", label: "How did she serve Sai Baba?" },
  { id: "tatya-kote-patil", label: "Tatya Kote Patil" },
  { id: "heritage-today", label: "The heritage today" },
  { id: "sources", label: "Sources" },
];

export default function HeritagePage() {
  return (
    <>
      <ReadingProgress />
      <PageHero
        eyebrow="Our Heritage"
        title="The story of Bayajabai Kote"
        crumbs={[{ name: "Our Heritage", path: "/our-heritage" }]}
        intro={
          <p>
            Bayajabai Kote was a devotee in Shirdi who, in Sai Baba’s early years there, searched the woods every day to
            bring him food. Sai Shree Hotel stands on the road named after her, and her selfless hospitality is the
            spirit we try to honour.
          </p>
        }
      />

      <article className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <TableOfContents title="On this page" items={toc} />
          </aside>

          <div className="prose-luxe lg:col-span-8 lg:col-start-5">
            <figure className="!mt-0">
              <SiteImage image={images.heritagePainting} sizes="(min-width: 1024px) 60vw, 100vw" />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
                {images.heritagePainting.caption}
              </figcaption>
            </figure>

            <h2 id="who-was-bayajabai-kote">Who was Bayajabai Kote?</h2>
            <p>
              Bayajabai Kote was a resident of Shirdi and one of the earliest devotees of Sai Baba. She was the mother of
              Tatya Kote Patil, who became one of Baba’s closest companions. Her devotion is recorded in{" "}
              <em>Shri Sai Satcharitra</em>, the best-known account of Sai Baba’s life, written in Marathi by Govind
              Raghunath Dabholkar (Hemadpant).
            </p>

            <h2 id="how-she-served-sai-baba">How did Bayajabai Kote serve Sai Baba?</h2>
            <p>
              In the years when Sai Baba was a young fakir who wandered in the fields and woods around Shirdi, Bayajabai
              would set out every day with a basket on her head, carrying bread and vegetables. She searched the jungle
              for him, mile after mile, and when she found him she would offer the food and lovingly have him eat.
            </p>
            <p className="border-l-2 border-gold pl-6 font-serif text-2xl italic leading-snug text-navy">
              Sai Baba never forgot this service. He remembered it until his Mahasamadhi, and cared for her son
              Tatya in return.
            </p>
            <p>
              This account appears in Chapter 8 of <em>Shri Sai Satcharitra</em>. It is a story of hospitality in its
              purest form: care offered daily, without expectation, to someone the world had not yet recognised.
            </p>

            <h2 id="tatya-kote-patil">Tatya Kote Patil</h2>
            <p>
              Bayajabai’s son, Tatya Kote Patil, grew up close to Sai Baba and remained devoted to him throughout his
              life. The Satcharitra describes how, for many years, Baba, Tatya and the devotee Mhalsapati slept in the
              Dwarkamai mosque together — a sign of the closeness Baba shared with the Kote family.
            </p>

            <h2 id="heritage-today">The heritage today</h2>
            <p>
              Sai Shree Hotel stands on Bayaja Bai Kote Road in Shirdi — the road that bears her name. The hotel draws
              its identity from her family’s story: that welcoming a guest, feeding them and caring for their comfort is
              an act of devotion, not merely a service.
            </p>
            <p>
              Today Sai Shree Hotel is operated by Alaukik Hotels LLP. Whether you come to Shirdi for darshan, for a
              festival, or with family, we hope you feel something of that original welcome during your stay.{" "}
              <Link href="/rooms">Explore our rooms</Link> or <Link href="/contact#enquiry">send us an enquiry</Link>.
            </p>

            <h2 id="sources">Sources</h2>
            <ul>
              <li>
                <em>Shri Sai Satcharitra</em> by Govind R. Dabholkar (Hemadpant), English translation by N. V. Gunaji —
                Chapter 8.
              </li>
              <li>
                Shri Saibaba Sansthan Trust, Shirdi —{" "}
                <a href="https://www.sai.org.in/" target="_blank" rel="noopener noreferrer">
                  sai.org.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </article>

      <section aria-labelledby="timeline-title" className="on-dark jaali section relative overflow-hidden bg-navy-deep text-ivory">
        <div className="container-luxe relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Timeline</p>
            <h2 id="timeline-title" className="display-lg mt-5">
              <MaskReveal>
                From a basket of food to a home for pilgrims
              </MaskReveal>
            </h2>
          </div>
          <HeritageTimeline />
        </div>
      </section>


      <EnquiryCta title="Stay on the road that carries her name." />
      <JsonLd data={articleSchema({ headline: "The heritage of Sai Shree Hotel: Bayajabai Kote and Sai Baba", description, path: "/our-heritage" })} />
    </>
  );
}
