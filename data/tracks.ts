/**
 * The three service tracks on the home page. The graded silk clips that used
 * to sit behind these cards are gone: they were low-resolution and blue, and
 * fought the light palette. Each card now carries a still from the work it
 * is claiming, all three at one ratio so the row reads as a set.
 */
export interface Track {
  index: string;
  title: string;
  blurb: string;
  points: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export const tracks: Track[] = [
  {
    index: "01",
    title: "Websites for businesses",
    blurb:
      "Marketing sites that owners update themselves. Designed from scratch, built in Next.js, live on a custom domain.",
    points: ["Brand system", "Custom CMS edit mode", "SEO and performance"],
    href: "/projects?cat=freelance",
    image: "/projects/deaf-shark-coffee-hero.png",
    imageAlt: "The Deaf Shark Coffee homepage, top of the page",
  },
  {
    index: "02",
    title: "Booking and product platforms",
    blurb:
      "Scheduling, payments, and accounts that replace the manual process, so the business runs without a developer in the loop.",
    points: ["Real-time availability", "Payments", "Supabase and Postgres"],
    href: "/projects/aio-training",
    /* The scheduler itself rather than the marketing page, since the claim
       here is availability and payments. Captured from the live booking
       flow at trainingaio.com with a training path selected, so the slots
       shown are the real ones. */
    image: "/projects/aio-training-booking.png",
    imageAlt:
      "The AIO Training booking flow, showing a selected training path and the available time slots for a date",
  },
  {
    index: "03",
    title: "Research and data",
    blurb:
      "HCI and data analysis work, presented at GMiS and the UR2PhD showcase. The same rigor that goes into a study goes into every build.",
    points: ["HCI study design", "Data pipelines", "Visualization"],
    href: "/research",
    image: "/research/jobs-vs-wages-poster.png",
    imageAlt: "Jobs vs. Wages research poster with charts and findings",
  },
];
