import Link from "next/link";
import { AartiDay } from "@/components/common/AartiDay";
import { EnquiryCta } from "@/components/common/EnquiryCta";
import { PageHero } from "@/components/common/PageHero";
import { ReadingProgress } from "@/components/common/ReadingProgress";
import { SiteImage } from "@/components/common/SiteImage";
import { TableOfContents } from "@/components/common/TableOfContents";
import { JsonLd } from "@/components/seo/JsonLd";
import { attractions } from "@/data/attractions";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/schema";

const title = "Shirdi Travel Guide: Sai Baba Temple, Aarti & Darshan Tips";
const description =
  "Plan your Shirdi pilgrimage: Sai Baba’s history, the Samadhi Mandir and sacred sites, daily aartis, festivals, how to reach Shirdi and practical darshan tips.";

export const metadata = buildMetadata({ title: "Shirdi Travel Guide: Temple, Aarti & Darshan Tips", description, path: "/shirdi-travel-guide" });

const toc = [
  { id: "about-shirdi", label: "Why is Shirdi important?" },
  { id: "sai-baba", label: "Who was Sai Baba of Shirdi?" },
  { id: "sacred-sites", label: "Sacred sites to visit" },
  { id: "aarti", label: "Daily aarti schedule" },
  { id: "festivals", label: "Festivals & the Thursday palkhi" },
  { id: "reach", label: "How to reach Shirdi" },
  { id: "tips", label: "Tips for your visit" },
];

export default function TravelGuidePage() {
  return (
    <>
      <ReadingProgress />
      <PageHero
        eyebrow="Shirdi Travel Guide"
        title="A Shirdi guide for pilgrims"
        crumbs={[{ name: "Shirdi Travel Guide", path: "/shirdi-travel-guide" }]}
        intro={
          <p>
            Shirdi, in the Ahilyanagar (formerly Ahmednagar) district of Maharashtra, is the town where Sai Baba lived
            and where his Samadhi rests. This guide covers the essentials for visiting — from the temple complex and
            daily aartis to travel and practical tips.
          </p>
        }
      />

      <article className="section">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <TableOfContents title="In this guide" items={toc} />
          </aside>

          <div className="prose-luxe lg:col-span-8 lg:col-start-5">
            <h2 id="about-shirdi" className="!mt-0">Why is Shirdi important?</h2>
            <p>
              Shirdi is one of India’s most visited pilgrimage towns. Devotees of every faith come to the Shri Saibaba
              Sansthan temple complex for darshan at the Samadhi Mandir, where Sai Baba’s mortal remains rest, and to
              visit the places associated with his life. Sai Baba’s teachings of faith, patience, compassion and unity
              continue to draw pilgrims from across India and the world.
            </p>

            <h2 id="sai-baba">Who was Sai Baba of Shirdi?</h2>
            <p>
              Sai Baba was a saint who arrived in Shirdi as a young man in the mid-1800s and lived there for the rest
              of his life. His origins are not known with certainty. He was first seen sitting beneath a neem tree — the
              place now called Gurusthan — and later made the old mosque, Dwarkamai, his home. Revered by both Hindus and
              Muslims, he took Mahasamadhi in Shirdi on 15 October 1918, on the day of Vijayadashami.
            </p>
            <p>
              Among his earliest devotees was Bayajabai Kote, who fed him daily when he wandered the woods around
              Shirdi. <Link href="/our-heritage">Read her story</Link>.
            </p>

            <h2 id="sacred-sites">Which sacred sites should I visit in Shirdi?</h2>
            <figure>
              <SiteImage image={images.samadhiMandir} sizes="(min-width: 1024px) 60vw, 100vw" />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
                {images.samadhiMandir.caption}
              </figcaption>
            </figure>
            <ul>
              {attractions.map((a) => (
                <li key={a.name}>
                  <strong>{a.name}</strong> — {a.summary}
                </li>
              ))}
            </ul>
            <p>
              The Shri Saibaba Sansthan complex also includes meditation spaces and the Sansthan’s Prasadalaya (dining
              hall) for devotees.
            </p>

            <h2 id="aarti">What are the aarti timings at the Shirdi Sai Baba temple?</h2>
            <p>The Samadhi Mandir follows a daily cycle of four aartis.</p>
            <AartiDay />
            <p>Approximate times:</p>
            <div className="not-prose overflow-x-auto">
              <table className="w-full border-collapse text-left text-[0.98rem]">
                <caption className="sr-only">Daily aartis at the Samadhi Mandir, Shirdi (approximate)</caption>
                <thead>
                  <tr className="border-b border-gold text-[0.72rem] uppercase tracking-[0.18em] text-muted">
                    <th scope="col" className="py-3 pr-6 font-semibold">Aarti</th>
                    <th scope="col" className="py-3 font-semibold">Approximate time</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Kakad Aarti", "Early morning, around 4:30 AM"],
                    ["Madhyan Aarti", "Midday, around 12:00 noon"],
                    ["Dhoop Aarti", "At sunset (time varies through the year)"],
                    ["Shej Aarti", "Late night, around 10:00–10:30 PM"],
                  ].map(([name, time]) => (
                    <tr key={name} className="border-b border-line">
                      <th scope="row" className="py-3 pr-6 font-serif text-lg font-medium text-navy">{name}</th>
                      <td className="py-3">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted">
              Timings change with the season and on festival days. Always check the current schedule with the{" "}
              <a href="https://www.sai.org.in/" target="_blank" rel="noopener noreferrer">Shri Saibaba Sansthan Trust</a>{" "}
              before you plan.
            </p>

            <h2 id="festivals">What festivals are celebrated in Shirdi?</h2>
            <p>
              Shirdi’s three major festivals are <strong>Ram Navami</strong> (March–April), <strong>Guru Purnima</strong>{" "}
              (usually June–July) and <strong>Vijayadashami</strong> (September–October), when Sai Baba’s Punyatithi is
              observed. These draw very large crowds, so book your stay well in advance.
            </p>
            <p>
              Every Thursday, a <strong>palkhi (palanquin) procession</strong> moves between the Samadhi Mandir,
              Dwarkamai and Chavadi, accompanied by devotional singing.
            </p>

            <h2 id="reach">How do I reach Shirdi?</h2>
            <ul>
              <li><strong>By air:</strong> Shirdi Airport has domestic flights to several Indian cities.</li>
              <li><strong>By train:</strong> Sainagar Shirdi is the town’s railway station, with direct trains from several cities.</li>
              <li><strong>By road:</strong> Regular state and private buses and taxis connect Shirdi with Mumbai, Pune, Nashik and other cities.</li>
            </ul>
            <p>
              See our <Link href="/location">location page</Link> for directions to Sai Shree Hotel.
            </p>

            <h2 id="tips">Tips for a peaceful visit</h2>
            <ul>
              <li>Book darshan and aarti passes through the official Shri Saibaba Sansthan channels only.</li>
              <li>Thursdays, weekends, public holidays and festival days are the busiest — allow extra time.</li>
              <li>Dress modestly and be ready to leave footwear and large bags outside the temple.</li>
              <li>Keep phones and valuables secure; follow Sansthan security instructions.</li>
              <li>
                Arrange your accommodation early for festivals —{" "}
                <Link href="/contact#enquiry">enquire about rooms at Sai Shree Hotel</Link>.
              </li>
            </ul>
          </div>
        </div>
      </article>

      <EnquiryCta />
      <JsonLd data={articleSchema({ headline: title, description, path: "/shirdi-travel-guide" })} />
    </>
  );
}
