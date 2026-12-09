import { kiana, yanMa } from "./research";

// Fill in image (public path) and linkedin (full URL) as profiles arrive.
// Null images render initials. Null links leave the credit as plain text.
export const timelinePeople: {name: string; image: string | null; linkedin: string | null}[] = [
  yanMa, kiana,
  { name: "Anton Veliu", image: null, linkedin: null },
  { name: "Prof. Paolien Wang", image: null, linkedin: null },
  { name: "Dr. Ching-yu Huang", image: "/timeline/huang.jpg", linkedin: null },
  { name: "Gissell Torres", image: null, linkedin: null },
  { name: "Demetrius Hernandez", image: "/timeline/demetrius.png", linkedin: "https://www.linkedin.com/in/demetrius-hernandez/" },
];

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
  logo?: string;
  /** Internal route or external URL */
  href?: string;
  /** Link label, when the destination needs naming */
  hrefLabel?: string;
  website?: string;
  instagram?: string;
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
        logo: "/about/education/kean.png",
        body:
          "Came to Kean for computer engineering, missed the application window, and got placed in computer science without knowing what it was. Stayed because I do not quit anything academically.",
      },
      {
        when: "Fall 2023 · ID 1400",
        kind: "education",
        title: "First programming class",
        logo: "/about/education/kean.png",
        body:
          "Computing in Modern Society, a Python elective. The first class where I wrote code at all, and the first time a program did something because I told it to.",
      },
      {
        when: "TECH 1010",
        kind: "project",
        title: "A storefront in plain HTML",
        logo: "/about/education/kean.png",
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
        logo: "/about/education/kean.png",
        body: "First of two Dean's List semesters at Kean.",
      },
    ],
  },
  {
    year: "2025",
    summary: "Second Dean's List semester, and getting paid for this started.",
    entries: [
      {
        when: "Fall 2025",
        kind: "honor",
        title: "Dean's List",
        logo: "/about/education/kean.png",
        body: "Second Dean's List semester.",
      },
      {
        when: "Christmas Eve 2025",
        kind: "client",
        title: "The first paying client",
        logo: "/work-experience/days-logo.webp",
        body:
          "At a family party my cousin mentioned he had just bought an ice cream shop. I offered to build the site for free and he paid me anyway. Day's Ice Cream became the first client, and that is where the client work starts.",
        website: "https://daysicecream.com",
        instagram: "https://www.instagram.com/daysicecream/",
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
        logo: "/work-experience/wicys-logo.webp",
        body:
          "E-board role building and maintaining the chapter's official site: events that roll over automatically, a semester photo gallery, a resource hub, and a Keystatic editor the board runs without touching code.",
        href: "/projects/wicys-kean-website",
        hrefLabel: "WiCyS Kean Chapter Website",
      },
      {
        when: "Jan 2026 to present",
        kind: "leadership",
        title: "Peer mentor and tutor, Code Samurai",
        logo: "/about/education/kean.png",
        body:
          "Mentoring and tutoring fellow computer science students at Kean, from first-year fundamentals through the courses that tend to thin the major out.",
      },
      {
        when: "Feb 2026",
        kind: "research",
        title: "Testing an AI debate coach",
        logo: "/about/education/ur2phd.png",
        body:
          "A within-subjects HCI study of an AI debate coach that found a 100% citation fabrication rate in one condition.",
        href: "/projects/debate-coach",
        hrefLabel: "Debate Coach",
      },
      {
        when: "Feb to Aug 2026",
        kind: "client",
        title: "Adzio",
        logo: "/work-experience/adzio-logo.webp",
        body:
          "Built the Adzio website for Anton Veliu, including custom GSAP animations and interactive buttons.",
        href: "/projects/adzio",
        hrefLabel: "Adzio",
        website: "https://adzio.io",
        instagram: "https://www.instagram.com/adzio.io/",
      },
      {
        when: "Mar to May 2026",
        kind: "client",
        title: "Day's Ice Cream",
        logo: "/work-experience/days-logo.webp",
        body:
          "A live production site for the family-run shop, with a custom admin edit mode so the owner updates content himself.",
        href: "/projects/days-ice-cream",
        hrefLabel: "Day's Ice Cream",
        website: "https://daysicecream.com",
        instagram: "https://www.instagram.com/daysicecream/",
      },
      {
        when: "Spring 2026",
        kind: "research",
        title: "CRA UR2PhD",
        logo: "/about/education/ur2phd.png",
        body:
          "Undergraduate research training through CAHSI and the Computing Research Association, with faculty mentor Dr. Yan Ma.",
      },
      {
        when: "Spring 2026",
        kind: "education",
        title: "CodePath TIP103",
        logo: "/about/education/codepath.png",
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
        logo: "/projects/sonder-logo-gradient.png",
        body:
          "A three-day designathon. Our team prototyped Sonder, a trauma-informed identity hub for people with dissociative identity disorder, and placed.",
        href: "/projects/sonder-figbuild",
        hrefLabel: "Sonder",
      },
      {
        when: "April 2026",
        kind: "event",
        title: "UR2PhD Research Conference and Showcase",
        logo: "/about/education/ur2phd.png",
        body: "Presented our Debate Coach study in New Orleans, Louisiana. We compared how different AI coaching approaches shaped the arguments and citations students received.",
        href: "/projects/debate-coach",
        hrefLabel: "Explore Debate Coach",
      },
      {
        when: "June 2026 to present",
        kind: "research",
        title: "UR2PhD-REU fellowship",
        logo: "/about/education/ur2phd.png",
        body:
          "Competitively selected and funded at $8,000, working with Dr. Yan Ma and Kiana Nunez to build an AI-assisted Java execution visualizer that shows the stack and heap as a program runs.",
        href: "/projects/summer-data-code-visualization",
        hrefLabel: "Java Execution Visualizer",
      },
      {
        when: "June to July 2026",
        kind: "client",
        title: "AIO Training",
        logo: "/work-experience/aio-logo.webp",
        body:
          "A full-stack booking platform that replaced manual scheduling, shipped in two weeks, with trainers publishing real-time availability and clients paying at the point of booking.",
        href: "/projects/aio-training",
        hrefLabel: "AIO Training",
        website: "https://trainingaio.com",
        instagram: "https://www.instagram.com/trainingaio/",
      },
      {
        when: "Summer 2026",
        kind: "research",
        title: "IUSE Scholars Academy",
        logo: "/about/education/nsf.png",
        body:
          "Data-driven economic research advised by Prof. Paolien Wang, which became Jobs vs. Wages, a 52-state analysis built on MySQL, PHP and Google Charts.",
        href: "/projects/jobs-vs-wages",
        hrefLabel: "Jobs vs. Wages",
      },
      {
        when: "Jul 6 to 30, 2026",
        kind: "leadership",
        title: "Data Visualization and Analytics Intern, GSSRP",
        logo: "/about/education/kean.png",
        body:
          "Led daily labs under Dr. Ching-yu Huang, teaching five high school students SQL, PHP, MySQL, JavaScript and Google Charts, from raw datasets to deployed database-driven sites.",
      },
      {
        when: "Aug to Sep 2026",
        kind: "client",
        title: "Deaf Shark Coffee",
        logo: "/work-experience/deaf-logo.webp",
        body:
          "Walked into the Union NJ roaster with no introduction and pitched a custom ordering and account system. Past 100 registered users and $1,500 in orders since launch.",
        href: "/projects/deaf-shark-coffee",
        hrefLabel: "Deaf Shark Coffee",
        website: "https://deafsharkcoffee.com",
        instagram: "https://www.instagram.com/deafsharkcoffee/",
      },
      {
        when: "Aug to Oct 2026",
        kind: "client",
        title: "Tedi's Hair Studio",
        logo: "/work-experience/tedi-logo.webp",
        body:
          "A booking site on Next.js, TypeScript and Cloudflare Workers with a Booksy integration.",
        href: "/projects/tedis-hair-studio",
        hrefLabel: "Tedi's Hair Studio",
        website: "https://tedishairstudio.com",
        instagram: "https://www.instagram.com/tedishairstudio/",
      },
      {
        when: "Sep 17–19, 2026",
        kind: "event",
        title: "GMiS 2026 in Albuquerque",
        logo: "/affiliations/gmis.png",
        body: "Presented Jobs vs. Wages in the Research Posters Competition at the Great Minds in STEM conference in Albuquerque, New Mexico.",
        href: "/projects/jobs-vs-wages",
        hrefLabel: "Explore Jobs vs. Wages",
      },
      {
        when: "Sep to Dec 19, 2026",
        kind: "research",
        title: "Independent study: Java Execution Visualizer",
        logo: "/about/education/kean.png",
        body:
          "Continuing the REU work as an independent study, extending the visualizer and preparing a pilot study with 40 students.",
        href: "/projects/summer-data-code-visualization",
        hrefLabel: "Java Execution Visualizer",
      },
      {
        when: "Oct 16, 2026",
        kind: "event",
        title: "PhDforFree, co-host",
        logo: "/work-experience/wicys-logo.webp",
        body:
          "Co-hosted a WiCyS event on getting to a PhD without paying for it, with Demetrius Hernandez as guest speaker.",
      },
      {
        when: "Dec 1, 2026 to present",
        kind: "client",
        title: "Botte CPA LLC",
        logo: "/timeline/botte.png",
        body: "I’m building a website for Botte CPA LLC, an accounting firm.",
      },
      {
        when: "Dec 1, 2026 to present",
        kind: "leadership",
        title: "Web Developer, NextGen Cyber",
        logo: "/affiliations/nextgen-cyber.png",
        body: "Joined NextGen Cyber as a web developer.",
        confirm: true,
      },
      {
        when: "Dec 2026",
        kind: "project",
        title: "Logged",
        body:
          "A tracker for movies, shows, books, music and games, built with Gissell Torres. It uses a Flask and Jinja2 app over a MariaDB schema of nine tables with validation triggers, a 250-title catalog, and Stats and Wrapped queries.",
        href: "/projects/logged",
        hrefLabel: "Explore Logged",
        confirm: true,
      },
    ],
  },
  {
    year: "2027",
    summary: "What is next.",
    entries: [
      {
        when: "Feb 17–20, 2027",
        kind: "event",
        title: "SIGCSE TS 2027",
        logo: "/timeline/sigcse.png",
        body: "Upcoming ACM Technical Symposium on Computer Science Education in Sacramento, California.",
        href: "https://2027.sigcse-ts.acm.org/",
        hrefLabel: "Conference website",
      },
      {
        when: "May 2027",
        kind: "education",
        title: "Graduation, then a master's",
        logo: "/about/education/kean.png",
        body:
          "B.S. in Computer Science from Kean, then a one-year master's. Open to summer 2027 internships and new grad software roles.",
      },
    ],
  },
];
