/**
 * Guest reviews.
 *
 * Add ONLY genuine reviews, quoted exactly, with the guest's permission or from
 * a public platform (Google, TripAdvisor, etc.) with a link to the source.
 * The "Guest Experiences" section stays hidden while this list is empty.
 * Reviews are never added to structured data (Google does not allow
 * self-serving review markup for hotels on their own site).
 */

export type Review = {
  quote: string;
  author: string;
  /** e.g. "Google review, March 2027" */
  context: string;
  sourceUrl?: string;
};

export const reviews: Review[] = [];
