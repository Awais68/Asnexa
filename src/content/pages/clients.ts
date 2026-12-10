/**
 * Real, published client reviews.
 *
 * These are distinct from the `testimonials` in pages/home.ts, which are
 * labelled example wording and must keep that label. Everything here was
 * written by a client on a platform that verifies the engagement, so it
 * carries a source and a rating and needs no disclaimer.
 *
 * Only first names appear, which is how the platforms publish them. Do not
 * add a quote here without a review to point at.
 */
export type ClientReview = {
  quote: string;
  /** First name as the platform shows it, or the platform itself. */
  name: string;
  role: string;
  source: "Fiverr" | "Upwork";
  /** Out of 5. */
  rating: number;
};

export const clientReviews: ClientReview[] = [
  {
    quote:
      "Highly satisfied with the N8N automation project. The workflows are clean, reliable, and easy to manage. Communication was consistent, and delivery was on time.",
    name: "Joseph",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Excellent developer! He seamlessly added warranty claim forms and made key changes to my existing Next.js project. Delivered fast, clean code, and perfect results. Highly recommended!",
    name: "Matthew",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Amazing experience! Very professional, respectful, and cooperative. Clear communication, quick replies, and easy to understand requirements made the project smooth from start to finish.",
    name: "Sufyan",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "The professionalism of work, documentation, high understanding, and language fluency are superior, which elevates him to the highest level. His deep expertise in coding makes him an integral part of my team.",
    name: "Meg",
    role: "Client, Fiverr",
    source: "Fiverr",
    rating: 5,
  },
  {
    quote:
      "Excellent job with AI integration and RAG-based chatbot development. Highly skilled, professional, and delivered quality work on time. Communication was smooth. Highly recommended!",
    name: "Upwork client",
    role: "Client, Upwork",
    source: "Upwork",
    rating: 5,
  },
  {
    quote: "Knowledgeable and easy to work with. Highly dependable. Thanks!",
    name: "Upwork client",
    role: "Client, Upwork",
    source: "Upwork",
    rating: 5,
  },
];

export const clientsSay = {
  eyebrow: "Client reviews",
  title: "What Clients Say",
  intro:
    "Verified five-star reviews left by clients on Fiverr and Upwork. Real engagements, rated by the people they shipped for.",
};
