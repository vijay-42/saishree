import { reviews } from "@/data/reviews";

/** Genuine guest reviews only. Renders nothing until reviews are added to src/data/reviews.ts. */
export function GuestReviews() {
  if (reviews.length === 0) return null;
  return (
    <section aria-labelledby="reviews-title" className="section">
      <div className="container-luxe">
        <p className="eyebrow">Guest reviews</p>
        <h2 id="reviews-title" className="display-lg mt-5 text-navy">
          In Our Guests’ Words
        </h2>
        <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.quote}>
              <figure className="h-full border-t border-gold pt-8">
                <blockquote className="font-serif text-2xl leading-snug text-navy">“{r.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-muted">
                  — {r.author}, {r.sourceUrl ? <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-4">{r.context}</a> : r.context}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
