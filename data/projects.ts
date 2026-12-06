import type { Category } from "./categories";

export type ProjectStatus = "in-progress" | "planned";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  title: string;
  detail: string;
}

export interface ProjectSection {
  eyebrow: string;
  title: string;
  body: string[];
  items?: string[];
}

export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  category: Category;
  featured?: boolean;
  status?: ProjectStatus;
  timeframe?: string;
  /** Client or org marks shown beside the title on the home rows */
  logos?: { src: string; alt: string; className?: string }[];
  client?: string;
  role: string;
  team?: string;
  stack: string[];
  problem: string;
  built: string[];
  outcome: string[];
  links: ProjectLink[];
  metrics?: ProjectMetric[];
  galleryTitle?: string;
  gallery?: ProjectGalleryItem[];
  caseStudySections?: ProjectSection[];
  limitations?: string[];
  /**
   * PLACEHOLDER: set `image` to a real screenshot path once you have one,
   * e.g. image: "/projects/days-ice-cream.png" (drop the file in /public/projects/).
   * Until then the card/detail pages render a designed placeholder visual.
   */
  image?: string;
  imageAlt?: string;
  /** Preserve the complete screenshot in home rows and case-study heroes. */
  imageAspect?: string;
  /** Optional seamless background when a non-16:9 poster must stay uncropped in card grids. */
  imageContainBg?: string;
  /**
   * Optional silent walkthrough clip (see scripts/process-videos.ps1). When set,
   * cards and the case-study hero loop it in view instead of the still.
   * `videoSmall` is the 800px encode used by cards; `video` is the 1280px one.
   */
  video?: string;
  videoSmall?: string;
  videoPoster?: string;
  /** CSS aspect-ratio of the clip, e.g. "1280 / 576"; hero frames adopt it so the whole frame shows */
  videoAspect?: string;
  /** For research projects: anchor on /research with the full narrative */
  researchAnchor?: string;
}

export const projects: Project[] = [
  // ── Research ────────────────────────────────────────────────
  {
    slug: "jobs-vs-wages",
    title: "Jobs vs. Wages",
    oneLiner:
      "Does having a job guarantee a living wage? A 52-state economic analysis built on MySQL, PHP, and Google Charts.",
    category: "research",
    timeframe: "IUSE Scholars Academy · 2025-26 academic year",
    role: "Solo researcher, advised by Prof. Paolien Wang",
    stack: ["MySQL", "SQL", "PHP", "Google Charts"],
    problem:
      "Employment rates are treated as a proxy for economic health, but do jobs alone actually predict income? This project tested that assumption across all 52 U.S. states and territories.",
    built: [
      "A MySQL database architecture with three purpose-built data marts: state_data, state_summary, and gny_county_data",
      "An ETL pipeline from the SimpleMaps uszips 2022 dataset (52 states and territories), aggregating 33,000 ZIP-level records into 3,203 county rows",
      "A PHP + Google Charts visualization layer producing bar and scatter charts",
      "Pearson correlation analysis across four socioeconomic attributes",
      "A full student research journal and Excel analysis workbook documenting the methodology",
    ],
    outcome: [
      "Unemployment rate explains only ~14% of income variation (r = −0.3753), so a job alone is a weak predictor of wages",
      "Poverty rate is a far stronger predictor (r = −0.7366)",
      "College education rate is the strongest predictor of income (r = 0.7872)",
      "Puerto Rico identified as the primary statistical outlier",
      "Presented at the GMiS Research Posters Competition",
    ],
    links: [
      // PLACEHOLDER: add a GitHub repo link here if/when you make one public, e.g.
      // { label: "View code on GitHub", href: "https://github.com/YOUR-GITHUB-USERNAME/jobs-vs-wages" },
    ],
    image: "/research/jobs-vs-wages-poster.png",
    imageAlt: "Jobs vs. Wages research poster with the study's charts and findings",
    imageAspect: "4 / 3",
    imageContainBg: "#ecdac2",
    researchAnchor: "/research#jobs-vs-wages",
  },
  {
    slug: "debate-coach",
    title: "Debate Coach",
    oneLiner:
      "How do different AI coaching configurations shape argumentation? A within-subjects HCI study that uncovered a 100% citation fabrication rate.",
    category: "research",
    featured: true,
    timeframe: "CRA UR2PhD · 2025-26 academic year",
    role: "Team researcher",
    team: "With Kiana Nunez and Matthew Ngoy · faculty mentor Dr. Yan Ma · grad mentor Karina Ponze",
    stack: ["GPT-4o-mini", "HCI study design", "Within-subjects methodology"],
    problem:
      "AI coaching tools are being handed to students with little evidence about how their configuration changes the advice, or the risks. This study compared three configurations of the same model head-to-head.",
    built: [
      "A within-subjects study design testing three AI coaching conditions on argumentation",
      "Three GPT-4o-mini configurations: vanilla, prompted devil's advocate, and fine-tuned",
      "A structured evaluation of coaching output quality, including citation verification",
    ],
    outcome: [
      "100% citation fabrication rate identified in Condition C (the fine-tuned configuration): every citation it produced was fabricated",
      "Presented at the UR2PhD conference showcase in New Orleans",
    ],
    links: [
      // PLACEHOLDER: add a GitHub repo or paper/poster link here when shareable.
    ],
    image: "/projects/debate-coach.jpg",
    imageAspect: "16 / 10",
    imageAlt:
      "The Debate Coach research poster on its easel at the UR2PhD showcase in New Orleans, the Mississippi river through the window behind it",
    researchAnchor: "/research#debate-coach",
  },
  {
    slug: "summer-data-code-visualization",
    title: "Java Execution Visualizer",
    oneLiner:
      "An AI-assisted interactive Java execution visualizer for undergraduate CS education, with a live stack and heap renderer.",
    category: "research",
    featured: true,
    status: "in-progress",
    timeframe: "CRA UR2PhD-REU · June 2026 to present",
    role: "Undergraduate Research Fellow, advised by Dr. Yan Ma",
    stack: ["Java", "JDI", "Google Gemini"],
    problem:
      "Students learning Java have to hold the stack and the heap in their heads from static course materials. This project renders execution as it happens, and tests whether seeing it actually helps.",
    built: [
      "A trace-ingestion pipeline that parses JDI and java jail execution traces",
      "A live stack and heap renderer that draws reference arrows between values",
      "Google Gemini integration producing trace-aligned explanations of each step",
      "An IRB-approved pilot study measuring learning outcomes and cognitive load against static materials",
    ],
    outcome: [
      "In progress: the pilot study is running, and results will be published here once the data is in",
    ],
    links: [],
    image: "/projects/java-execution-visualizer-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "Java Execution Visualizer showing code, stack, object memory, and reference arrows",
    researchAnchor: "/research#summer-visualization",
  },

  // ── Freelance / Client Work ─────────────────────────────────
  {
    slug: "days-ice-cream",
    logos: [{ src: "/work-experience/days-logo.webp", alt: "Day’s Ice Cream" }],
    title: "Day's Ice Cream",
    oneLiner:
      "A live production site for a family-run ice cream shop, with a custom admin edit mode so the owner updates content himself.",
    category: "freelance",
    featured: true,
    timeframe: "Mar 2026 to May 2026",
    client: "Day's Ice Cream (family-owned shop)",
    role: "Freelance designer & developer (solo)",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    problem:
      "A family ice cream business needed a real web presence, one the owner could keep current himself without calling a developer every time the menu changed.",
    built: [
      "A complete marketing site designed and built from scratch in Next.js + TypeScript",
      "A custom admin edit mode backed by Supabase, so non-technical owners update live site content straight from a relational database",
      "Fully responsive layout built with Tailwind CSS",
      "Production deployment on Vercel with a custom domain",
    ],
    outcome: [
      "Live in production at daysicecream.com, handling 600+ monthly visitors",
      "The owner updates all site content independently, with no developer intervention",
    ],
    links: [
      { label: "Visit the live site", href: "https://daysicecream.com" },
      // PLACEHOLDER: add a GitHub repo link here if you make the code public.
    ],
    image: "/projects/days-ice-cream-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "Day's Ice Cream homepage: the hero with the shop logo over a counter of cones",
  },
  {
    slug: "adzio",
    logos: [{ src: "/work-experience/adzio-logo.webp", alt: "Adzio" }],
    title: "Adzio",
    oneLiner:
      "An agency website built for Anton Veliu with custom GSAP sequences and animated controls.",
    category: "freelance",
    featured: true,
    timeframe: "Feb 2026 to Aug 2026",
    client: "Adzio",
    role: "Website developer",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Custom animation systems",
    ],
    problem:
      "An agency site has to prove its own pitch: if the site selling web work doesn't feel premium, nothing else matters.",
    built: [
      "The live agency website with custom GSAP animation sequences",
      "A bespoke animated button and interaction system built from scratch",
    ],
    outcome: [
      "Live agency site in production",
    ],
    links: [{ label: "Visit the live site", href: "https://adzio.io" }],
    image: "/projects/adzio-hero.webp",
    imageAspect: "1917 / 1078",
    imageAlt: "Adzio homepage: Get Seen and Booked Every Month beside the showreel player",
  },
  {
    slug: "tedis-hair-studio",
    logos: [{ src: "/work-experience/tedi-logo-alpha.webp", alt: "Tedi’s Hair Studio" }],
    title: "Tedi's Hair Studio",
    oneLiner:
      "A digital storefront for a private, appointment-only barber studio in Matawan, NJ: services, gallery, reviews, merch, and booking in one place.",
    category: "freelance",
    client: "Tedi's Hair Studio, Matawan NJ",
    role: "Freelance designer & developer (solo)",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "Booksy integration"],
    problem:
      "The studio had a Booksy page and an Instagram, and nothing that was its own. It needed a home that presents the brand, the work, and the reviews, and sends people straight to book.",
    built: [
      "A brand system and site designed from scratch for the studio",
      "Services with pricing and durations, each with a direct Booksy booking action",
      "A gallery of cuts, a live Instagram feed, and 176 five-star reviews surfaced on the site",
      "A shirt archive for the studio's merch",
      "Hours, location inside Bellazio Collective, and contact details",
      "Deployed on Cloudflare Workers via OpenNext",
    ],
    outcome: ["Live in production at tedishairstudio.com"],
    links: [{ label: "Visit the live site", href: "https://tedishairstudio.com" }],
    image: "/projects/tedis-hair-studio-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "Tedi's Hair Studio homepage: Personal private cuts over the Matawan studio interior, with a Book Now button",
  },
  {
    slug: "aio-training",
    logos: [{ src: "/work-experience/aio-logo.webp", alt: "AIO Training" }],
    title: "AIO Training",
    oneLiner:
      "A full-stack fitness booking platform that replaced manual scheduling, shipped in two weeks and live in production.",
    category: "freelance",
    featured: true,
    timeframe: "June 2026 to July 2026",
    client: "AIO Training (fitness training business)",
    role: "Freelance developer (solo)",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "Vercel"],
    problem:
      "Sessions were being scheduled by hand. The business needed trainers to publish real-time availability and clients to book and pay for sessions themselves, with no one in the middle.",
    built: [
      "A full-stack booking platform replacing the manual scheduling process",
      "Real-time availability publishing for trainers, with clients booking directly against it",
      "Integrated payment processing so clients pay for sessions at the point of booking",
      "A Supabase schema architected for user profiles and session management",
      "Production deployment on Vercel at trainingaio.com",
    ],
    outcome: [
      "Shipped within 2 weeks and delivered, live in production at trainingaio.com",
      "The business runs its own bookings and payments end to end, with no developer in the loop",
    ],
    links: [{ label: "Visit the live site", href: "https://trainingaio.com" }],
    image: "/projects/aio-training-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "AIO Training homepage: Build Your Athlete's Next Level over a batting cage",
  },

  {
    slug: "deaf-shark-coffee",
    logos: [{ src: "/work-experience/deaf-logo.webp", alt: "Deaf Shark Coffee" }],
    title: "Deaf Shark Coffee",
    oneLiner:
      "A custom ordering and account system for a Union NJ coffee roaster, cold-pitched in person and now past 100 users and $1,500 in orders.",
    category: "freelance",
    featured: true,
    timeframe: "Aug to Sep 2026",
    client: "Deaf Shark Coffee, Union NJ",
    role: "Freelance designer & developer (solo)",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    problem:
      "A roaster with a storefront and no way to take an order online. This was the first client I walked into cold, with no introduction and no connection: I explained what a custom ordering and account system would do for the shop, and they let me build it.",
    built: [
      "A custom online ordering flow, from the menu carousel through add-to-order and checkout",
      "An account creation and sign-in system so regulars keep their details and order history",
      "Hero, menu, story, events, visit, and apply pages across the full site",
    ],
    outcome: [
      "Over 100 users registered since launch",
      "Over $1,500 in revenue generated for the business through the site",
      "First client won by cold outreach rather than a personal connection",
    ],
    links: [{ label: "Visit the live site", href: "https://deafsharkcoffee.com" }],
    image: "/projects/deaf-shark-coffee-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "Deaf Shark Coffee homepage: Coffee from El Salvador, Roasted in Union, beside the Chicken Pesto sandwich carousel",
  },

  // ── Hackathons & Leadership ─────────────────────────────────
  {
    slug: "logged",
    title: "Logged",
    oneLiner:
      "A social media diary for movies, shows, books, albums, and games, with personal logs, discovery, and a yearly Wrapped recap.",
    category: "leadership",
    role: "Full-stack developer",
    stack: ["Python", "Flask", "Jinja2", "MySQL / MariaDB", "HTML", "CSS"],
    problem:
      "A simple watchlist says what someone finished, but leaves out their progress, opinions, and the connections between different kinds of media. Logged brings those details into one personal diary.",
    built: [
      "Account registration and session-based login with passwords hashed using Werkzeug",
      "A five-category catalog for movies, television shows, books, music, and games, with search and live suggestions",
      "Diary entries with status, rating, review, and completion date; game entries can also record platform and hours played",
      "Profiles with a personal Top 4, follows, a social activity feed, and a backlog",
      "Statistics for genres and creators plus a yearly Wrapped summary of media activity",
      "A submission queue where an administrator approves or rejects titles before they appear publicly",
    ],
    outcome: [
      "Built a Flask and Jinja2 application backed by a relational MySQL / MariaDB schema",
      "Organized database access in a dedicated module using parameterized SQL queries",
      "Prepared a catalog import of 250 titles across the five media categories and demo data for local presentation",
    ],
    links: [],
    image: "/projects/logged-login.webp",
    imageAspect: "1917 / 1078",
    imageAlt: "Logged login page with a dark collage of film, book, and game covers behind the sign-in form",
    caseStudySections: [
      {
        eyebrow: "The diary",
        title: "A log can say more than finished.",
        body: [
          "Each entry records where a title stands in the user's life: Want To, In Progress, Finished, or Dropped. Ratings, reviews, dates, and media-specific details make the diary useful for reflection as well as tracking.",
        ],
      },
      {
        eyebrow: "The community",
        title: "Personal history meets discovery.",
        body: [
          "Profiles surface a personal Top 4 and diary. Following other users brings their recent logs into an activity feed, while search and category browsing make it easier to find the next title.",
        ],
      },
      {
        eyebrow: "The system",
        title: "A catalog with a review path.",
        body: [
          "Submitted titles remain out of the public catalog until an administrator approves them. The app uses Flask routes and Jinja2 templates, with parameterized queries in a separate database module and a relational schema for users, titles, logs, follows, favorites, and submissions.",
        ],
      },
    ],
    limitations: [
      "The documented setup runs locally with Flask and XAMPP; no public deployment is linked.",
    ],
  },
  {
    slug: "sonder-figbuild",
    title: "Sonder · FigBuild 2026",
    oneLiner:
      "A speculative identity-presence experience for people with DID and plurality, designed during Figma's three-day FigBuild 2026 designathon.",
    category: "leadership",
    timeframe: "FigBuild 2026 · Three-day designathon",
    client: "Figma · FigBuild 2026",
    role: "Designer & prototyper",
    team: "Vincent Pronel, Kiana Nunez, Matthew Ngoy & Karina Ponze",
    stack: ["Figma", "Interactive prototyping", "Trauma-informed design", "UX concepting"],
    problem:
      "Conventional memory-based tracking can break down across dissociative barriers, while clinical support is not always available in the moment. Sonder explores how an interface could help a plural system recognize who is present, communicate internal state, and move through moments of uncertainty with less friction.",
    built: [
      "A navigable prototype spanning onboarding, identity selection, sensory calibration, and a five-question grounding flow",
      "A visual language of deep-space gradients, cyan and violet light, glass panels, and restrained motion that makes the speculative technology feel coherent",
      "Feature concepts for biometric switch awareness, light-field interface depth, internal system management, and alter orientation",
      "A future-facing framing around Identity Presence: perceiving and understanding who within a plural system is present at a given moment",
    ],
    outcome: [
      "Completed and presented a cohesive team prototype within the three-day FigBuild deadline",
      "Turned a sensitive, abstract prompt into a clear interaction model without presenting speculative concepts as shipped medical technology",
      "Did not win the competition, but produced a distinctive end-to-end concept the team was proud to publish",
    ],
    links: [{ label: "Explore the live prototype", href: "https://pseudo-tint-27343815.figma.site/" }],
    metrics: [
      { value: "3", label: "days to prototype" },
      { value: "4", label: "team members" },
      { value: "5", label: "grounding prompts" },
      { value: "4", label: "feature concepts" },
    ],
    image: "/projects/sonder-cover.jpg",
    imageAspect: "1917 / 1078",
    imageAlt: "Sonder launch screen: the mirrored logo, the tagline See The Selves Within, and entry buttons on a deep blue and violet grid",
    galleryTitle: "Inside the Sonder experience.",
    gallery: [
      {
        src: "/projects/sonder/landing.png",
        alt: "Sonder prototype landing screen with a glowing mirrored logo on a deep blue and violet grid",
        title: "A cinematic first impression",
        detail: "The launch screen establishes the speculative system with a dark spatial grid, a soft violet glow, and the custom mirrored Sonder mark.",
      },
      {
        src: "/projects/sonder/grounding.png",
        alt: "Sonder grounding flow asking how the user feels with eight selectable emotional states",
        title: "Grounding before identification",
        detail: "When someone is unsure who is present, a five-step question flow begins with emotional state and offers multiple low-pressure answers.",
      },
    ],
    caseStudySections: [
      {
        eyebrow: "Concept",
        title: "Designing around Identity Presence.",
        body: [
          "The central idea is not another profile switcher. Sonder frames Identity Presence as an awareness layer: a way to sense, name, and communicate who is present within a plural system at a given moment.",
          "That framing gave the team a consistent question for every screen: does this interaction reduce uncertainty and support self-understanding, or does it add another demand?",
        ],
        items: ["Choose or create an identity", "Calibrate relevant perceptions", "Use grounding questions when unsure", "Review speculative system-support features"],
      },
      {
        eyebrow: "Interaction design",
        title: "A calm path through uncertainty.",
        body: [
          "The prototype avoids forcing an immediate answer. Someone can identify an existing self, begin a new identity profile, or choose “I'm not sure” and move into a guided grounding sequence.",
          "Progress indicators, plain-language prompts, large response targets, and reversible steps make the experience legible even when attention or certainty is limited.",
        ],
      },
      {
        eyebrow: "Visual system",
        title: "Making speculative technology feel tangible.",
        body: [
          "The UI combines luminous cyan and violet accents with a dark coordinate grid, glass-like panels, restrained bloom, and a mirrored logo built around keyhole imagery. The result feels futuristic without becoming visually chaotic.",
          "Feature panels clearly describe biometric detection and light-field ideas as future concepts inside the prototype—not capabilities the team actually shipped.",
        ],
      },
    ],
  },
  {
    slug: "howtoob",
    title: "HowToob",
    oneLiner:
      "A full-stack instructional video platform built by five developers to prove an object-oriented design—not just ship another video feed.",
    category: "leadership",
    timeframe: "Spring 2026",
    client: "Object Oriented Analysis and Design · Kean University",
    role: "Frontend / UI lead · Database / Persistence",
    team: "Five-person development team",
    stack: [
      "Python",
      "Flask",
      "Flask-SQLAlchemy",
      "Flask-Login",
      "SQLite",
      "React",
      "Vite",
      "Chart.js",
      "CSS Modules",
    ],
    problem:
      "YouTube is optimized for entertainment and discovery, so structured learning on it is accidental. HowToob treats each upload as a lesson—with progress, skill categories, subscriptions, creator analytics, and a comprehension quiz—while keeping the implementation faithful to the domain, class, sequence, and use-case models the course actually graded.",
    built: [
      "The complete 7,700-line React interface: design tokens, layout shell, reusable component library, feed, search, authentication, watch experience, Creator Studio, and quiz flow",
      "A layered Flask REST API where Blueprint controllers hand business rules to services before SQLAlchemy models touch persistence",
      "Role-gated viewer, creator, and admin paths with Flask-Login sessions, protected routes, and tiered creator subscriptions",
      "Video upload and local streaming, threaded comments, like toggles, watch progress, and paginated server-side search",
      "Database schema, ORM relationships, cascade rules, composite uniqueness constraints, seed scripts, and isolated test fixtures",
    ],
    outcome: [
      "32 passing pytest integration tests across authentication, video CRUD, pagination, search, threaded comments, likes, and subscriptions",
      "A working end-to-end course application backed by submitted OOAD artifacts and demonstrated through staged milestones",
      "Clear team ownership: I led the frontend and shared database/persistence work while teammates owned backend subsystems, authentication/RBAC, QA, and integration",
    ],
    links: [],
    metrics: [
      { value: "5", label: "developers" },
      { value: "7.7K", label: "lines of UI" },
      { value: "28", label: "backend modules" },
      { value: "32/32", label: "tests passing" },
    ],
    image: "/projects/howtoob/home.png",
    imageAspect: "16 / 10",
    imageAlt: "HowToob home feed with a continue-learning hero, category filters, and tutorial cards",
    galleryTitle: "One system, across every learning moment.",
    gallery: [
      {
        src: "/projects/howtoob/watch.png",
        alt: "HowToob lesson watch page with video controls, lesson details, comments, and related tutorials",
        title: "The watch experience",
        detail: "The largest UI surface: player, social actions, quiz entry, threaded comments, and a related-video rail.",
      },
      {
        src: "/projects/howtoob/creator-dashboard.png",
        alt: "HowToob Creator Studio analytics dashboard with views, subscribers, and Chart.js graphs",
        title: "Creator Studio",
        detail: "Lifetime metrics with seven-day view trends and four-week subscriber charts rendered through Chart.js.",
      },
      {
        src: "/projects/howtoob/quiz.png",
        alt: "HowToob comprehension quiz with progress, lettered answers, and lesson navigation",
        title: "Lesson quiz",
        detail: "A per-video comprehension flow with progress state, answer selection, and a documented mock question source.",
      },
      {
        src: "/projects/howtoob/register.png",
        alt: "HowToob registration screen with role selection and account validation",
        title: "Role-aware registration",
        detail: "Client validation and server errors, with viewer or creator selection determining the path through the product.",
      },
    ],
    caseStudySections: [
      {
        eyebrow: "The course constraint",
        title: "The application was the proof, not the point.",
        body: [
          "Object Oriented Analysis and Design is a software-design course. The graded work was the use-case model, domain model, class diagram, sequence diagrams, and the argument that the running code matched those decisions.",
          "That made a layered architecture worth the extra ceremony: routes never talk directly to the database, module boundaries mirror team ownership, and each milestone moves from documentation toward working software.",
        ],
        items: [
          "Controller: Blueprint routes parse and validate requests",
          "Service: AuthService, VideoService, and SocialService hold business rules",
          "Model: SQLAlchemy entities own persistence and relationships",
          "Storage: SQLite plus local video and thumbnail files",
        ],
      },
      {
        eyebrow: "My ownership",
        title: "The full product surface and the data beneath it.",
        body: [
          "I led the frontend: the entire React application, visual system, shared components, responsive shell, routing, contexts, feeds, watch page, forms, analytics, and quiz flow.",
          "I also shared database and persistence ownership: schema design, ORM models, relationship behavior, database constraints, and the seed and test-data scripts used during demos.",
        ],
        items: [
          "React 18 SPA with route-level code splitting",
          "AuthContext and ProgressContext instead of a global store",
          "CSS Modules backed by a two-file token system",
          "SQLAlchemy cascades and composite unique constraints",
        ],
      },
      {
        eyebrow: "OO principles in code",
        title: "Concrete structure instead of vocabulary on a slide.",
        body: [
          "Passwords are encapsulated behind hashing methods; controllers depend on service interfaces rather than ORM details; every entity presents a uniform to_dict() interface; and role checks live behind one ordered hierarchy and decorator.",
          "The Comment model is self-referential for threaded replies, while Video composes comments and likes with delete-orphan cascades. Invariants such as one like per user and video are enforced in the schema instead of left to hopeful application logic.",
        ],
      },
    ],
    limitations: [
      "Profile, Settings, Playlists, Watch History, and Subscription pages remain placeholders",
      "Quiz questions use a documented mock source; generation was left as a team decision",
      "Subscription pricing has no payment backend",
      "The admin blueprint exists but is not registered in the application factory",
      "Creator analytics use presentation data rather than a computed event table",
      "The current application is desktop-first and still needs a full responsive pass",
    ],
  },
  {
    slug: "wicys-kean-website",
    logos: [
      { src: "/work-experience/wicys-logo.webp", alt: "WiCyS" },
      { src: "/about/education/kean.png", alt: "Kean University", className: "brightness-0" },
    ],
    title: "WiCyS Kean Chapter Website",
    oneLiner:
      "The official Kean University WiCyS chapter site: events, a semester photo gallery, a resource hub, and a content editor the e-board runs without code.",
    category: "leadership",
    featured: true,
    timeframe: "Jan 2026 to present",
    role: "Lead Web Developer, WiCyS Kean e-board",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Keystatic", "Neon Postgres", "Vercel"],
    problem:
      "The Kean Women in CyberSecurity chapter needs an official web home for events, membership, and visibility on campus.",
    built: [
      "Event listings that move from upcoming to past automatically, with add-to-calendar buttons and recaps",
      "A photo gallery organized by semester and category, with a full-screen viewer",
      "E-board roster, alumni page, Capture the Flag page, and beginner-friendly resources",
      "Contact and e-board interest forms stored in Postgres, visible only to signed-in admins",
      "A Keystatic content editor so board members update the site without code",
      "Uploaded images resized and served as AVIF or WebP; skip link, keyboard navigation, reduced-motion support",
    ],
    outcome: [
      "Live at wicyskean.me as the chapter's official site",
      "Maintained continuously since January 2026",
    ],
    links: [{ label: "Visit the live site", href: "https://wicyskean.me" }],
    image: "/projects/wicys-kean-hero.png",
    imageAspect: "1917 / 1078",
    imageAlt: "WiCyS Kean University chapter homepage with the Kean University campus hero",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | undefined;
  next: Project | undefined;
} {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : projects[projects.length - 1],
    next: i < projects.length - 1 ? projects[i + 1] : projects[0],
  };
}

/* Home page shows three full-width case-study rows, sides alternating.
   Everything else lives on /projects and the research page. */
const featuredOrder = ["deaf-shark-coffee", "wicys-kean-website", "aio-training"];
export const featuredProjects = featuredOrder
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));
