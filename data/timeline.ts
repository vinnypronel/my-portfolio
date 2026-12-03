/**
 * Everything, in order, from the first semester at Kean to now.
 *
 * Dates come from the project, research and about data already in this repo.
 * Anything I could not source carries `confirm: true`, which renders a visible
 * PLACEHOLDER on the page so it cannot ship unnoticed.
 */

export type TimelineKind =
  | "education"
  | "client"
  | "research"
  | "leadership"
  | "event"
  | "project"
  | "honor";

export type TimelineEntry = {
  /** Display date, exactly as it should read on the page */
  when: string;
  kind: TimelineKind;
  title: string;
  body: string;
  /** Internal route or external URL */
  href?: string;
  /** Link label, when the destination needs naming */
  hrefLabel?: string;
  /** Marks a date or detail Vincent still has to supply */
  confirm?: boolean;
};

export type TimelineYear = {
  year: string;
  /** One line summing the year up, shown beside the year marker */
  summary: string;
  entries: TimelineEntry[];
};

export const kindLabel: Record<TimelineKind, string> = {
  education: "Education",
  client: "Client work",
  research: "Research",
  leadership: "Leadership",
  event: "Event",
  project: "Project",
  honor: "Honor",
};

export const timeline: TimelineYear[] = [
  {
    year: "2023",
    summary: "The wrong major, and the first thing I ever built.",
    entries: [
      {
        when: "Fall 2023",
        kind: "education",
        title: "Started at Kean University",
        body:
          "Came to Kean for computer engineering, missed the application window, and got placed in computer science without knowing what it was. Stayed because I do not quit anything academically.",
      },
      {
        when: "TECH 1010",
        kind: "project",
        title: "A storefront in plain HTML",
        body:
          "The first thing I ever built: a storefront site in HTML, CSS and JavaScript, hosted for the class. A fake shop, but it worked, and it decided the rest of this.",
      },
    ],
  },
  {
    year: "2024",
    summary: "Heads down on the fundamentals.",
    entries: [
      {
        when: "Spring 2024",
        kind: "honor",
        title: "Dean's List",
        body: "First of two Dean's List semesters at Kean.",
      },
    ],
  },
  {
    year: "2025",
    summary: "Research started, and so did getting paid for this.",
    entries: [
      {
        when: "Fall 2025",
        kind: "honor",
        title: "Dean's List",
        body: "Second Dean's List semester.",
      },
      {
        when: "2025-26 academic year",
        kind: "research",
        title: "IUSE Scholars Academy",
        body:
          "Data-driven economic research advised by Prof. Paolien Wang, which became Jobs vs. Wages, a 52-state analysis built on MySQL, PHP and Google Charts.",
        href: "/projects/jobs-vs-wages",
        hrefLabel: "Jobs vs. Wages",
      },
      {
        when: "2025-26 academic year",
        kind: "research",
        title: "CRA UR2PhD",
        body:
          "Undergraduate research training through CAHSI and the Computing Research Association, with faculty mentor Dr. Yan Ma.",
      },
      {
        when: "Christmas Eve 2025",
        kind: "client",
        title: "The first paying client",
        body:
          "At a family party my cousin mentioned he had just bought an ice cream shop. I offered to build the site for free and he paid me anyway. Day's Ice Cream became the first client, and that is where the client work starts.",
      },
    ],
  },
  {
    year: "2026",
    summary: "Six production sites, two studies, a chapter site, and a classroom of my own.",
    entries: [
      {
        when: "Jan 2026 to present",
        kind: "leadership",
        title: "Lead Web Developer, WiCyS Kean",
        body:
          "E-board role building and maintaining the chapter's official site: events that roll over automatically, a semester photo gallery, a resource hub, and a Keystatic editor the board runs without touching code.",
        href: "/projects/wicys-kean-website",
        hrefLabel: "WiCyS Kean Chapter Website",
      },
      {
        when: "Feb 2026",
        kind: "research",
        title: "Testing an AI debate coach",
        body:
          "A within-subjects HCI study of an AI debate coach that found a 100% citation fabrication rate in one condition. Presented at the UR2PhD showcase in New Orleans.",
        href: "/projects/debate-coach",
        hrefLabel: "Debate Coach",
      },
      {
        when: "Feb to Aug 2026",
        kind: "client",
        title: "Adzio",
        body:
          "Co-founded an agency with Devyn Schroeder and Anton Veliu and built its site: custom GSAP sequences, a bespoke animated button system, and the VSL production behind its outreach.",
        href: "/projects/adzio",
        hrefLabel: "Adzio",
      },
      {
        when: "Mar to May 2026",
        kind: "client",
        title: "Day's Ice Cream",
        body:
          "A live production site for the family-run shop, with a custom admin edit mode so the owner updates content himself.",
        href: "/projects/days-ice-cream",
        hrefLabel: "Day's Ice Cream",
      },
      {
        when: "Spring 2026",
        kind: "education",
        title: "CodePath TIP103",
        body: "Advanced Technical Interview Prep, completed.",
      },
      {
        when: "Spring 2026",
        kind: "project",
        title: "HowToob",
        body: "Built in the spring term alongside the client work.",
        href: "/projects/howtoob",
        hrefLabel: "HowToob",
      },
      {
        when: "FigBuild 2026",
        kind: "event",
        title: "Sonder, and a placement",
        body:
          "A three-day designathon. Our team prototyped Sonder, a trauma-informed identity hub for people with dissociative identity disorder, and placed.",
        href: "/projects/sonder-figbuild",
        hrefLabel: "Sonder",
      },
      {
        when: "June 2026 to present",
        kind: "research",
        title: "UR2PhD-REU fellowship",
        body:
          "Competitively selected and funded at $8,000, under Dr. Yan Ma, building an AI-assisted Java execution visualizer that shows the stack and heap as a program runs.",
        href: "/projects/summer-data-code-visualization",
        hrefLabel: "Java Execution Visualizer",
      },
      {
        when: "June to July 2026",
        kind: "client",
        title: "AIO Training",
        body:
          "A full-stack booking platform that replaced manual scheduling, shipped in two weeks, with trainers publishing real-time availability and clients paying at the point of booking.",
        href: "/projects/aio-training",
        hrefLabel: "AIO Training",
      },
      {
        when: "Jul 6 to 30, 2026",
        kind: "leadership",
        title: "Data Visualization and Analytics Intern, GSSRP",
        body:
          "Led daily labs under Dr. Ching-yu Huang, teaching five high school students SQL, PHP, MySQL, JavaScript and Google Charts, from raw datasets to deployed database-driven sites.",
      },
      {
        when: "Aug to Sep 2026",
        kind: "client",
        title: "Deaf Shark Coffee",
        body:
          "Walked into the Union NJ roaster with no introduction and pitched a custom ordering and account system. Past 100 registered users and $1,500 in orders since launch.",
        href: "/projects/deaf-shark-coffee",
        hrefLabel: "Deaf Shark Coffee",
      },
      {
        when: "Aug to Oct 2026",
        kind: "client",
        title: "Tedi's Hair Studio",
        body:
          "A booking site on Next.js, TypeScript and Cloudflare Workers with a Booksy integration.",
        href: "/projects/tedis-hair-studio",
        hrefLabel: "Tedi's Hair Studio",
      },
      {
        when: "Dec 1, 2026 to present",
        kind: "leadership",
        title: "Web Developer, NextGen Cyber",
        body: "PLACEHOLDER: what you build and maintain for them.",
        confirm: true,
      },
      {
        when: "PLACEHOLDER",
        kind: "event",
        title: "PhDforFree, co-host",
        body:
          "Co-hosted a WiCyS event on getting to a PhD without paying for it, with Demetrius Hernandez as guest speaker.",
        href: "https://www.linkedin.com/in/demetrius-hernandez/",
        hrefLabel: "Demetrius Hernandez",
        confirm: true,
      },
      {
        when: "Dec 2026",
        kind: "project",
        title: "Logged",
        body:
          "A tracker for movies, shows, books, music and games, built with Gissell: a Flask and Jinja2 app over a MariaDB schema of nine tables with validation triggers, a 250-title catalog, and Stats and Wrapped queries.",
        href: "https://github.com/gissell420/Logged",
        hrefLabel: "github.com/gissell420/Logged",
        confirm: true,
      },
    ],
  },
  {
    year: "2027",
    summary: "What is next.",
    entries: [
      {
        when: "May 2027",
        kind: "education",
        title: "Graduation, then a master's",
        body:
          "B.S. in Computer Science from Kean, then a one-year master's. Open to summer 2027 internships and new grad software roles.",
      },
    ],
  },
];
