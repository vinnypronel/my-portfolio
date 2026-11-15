/**
 * Sitewide constants. Everything marked PLACEHOLDER should be swapped
 * with real values before launch; nothing else references them directly.
 *
 * Positioning is candidate-first: Vincent is the brand, pronelweb is the
 * freelance practice he runs. The primary visitor is a hiring manager, so
 * the resume and the work lead, and client intake sits one level down.
 */
export const site = {
  /** Personal brand, used for the wordmark, titles, and OG card */
  brand: "Vincent Pronel",
  /** The freelance practice, referenced as a thing he built, not the site's name */
  studio: "pronelweb",
  handle: "@pronelweb",
  name: "Vincent",
  fullName: "Vincent Pronel",
  role: "Software engineer and researcher",
  tagline: "Software engineer and researcher",
  school: "Kean University",
  graduation: "May 2027",
  availability:
    "Graduating May 2027, then a one-year MS. Open to summer 2027 internships and new grad software roles.",
  positioning:
    "Vincent Pronel is a computer science senior at Kean University who ships production software for paying clients and runs HCI and data research presented at GMiS and UR2PhD.",
  email: "vinnypronel050@gmail.com",
  location: "New Jersey",
  // Production domain. Registered but not pointed at the deployment yet:
  // add it in the Vercel project's Domains tab, or canonical URLs, the
  // sitemap, and Open Graph cards will all point at a host that 404s.
  url: "https://pronelweb.tech",
  socials: {
    github: "https://github.com/vinnypronel",
    linkedin: "https://www.linkedin.com/in/vincent-pronel/",
    instagram: "https://www.instagram.com/pronelweb/",
  },
  /**
   * Resume variations. Software engineering is the default and the one the
   * nav, hero, and footer link to; the other two stay reachable on /resume
   * for roles that lean research or data.
   */
  resumes: [
    {
      key: "swe",
      label: "Software engineering",
      file: "/resume/Vincent-Pronel-Software-Engineering.pdf",
      downloadName: "Vincent-Pronel-Software-Engineering.pdf",
      blurb: "Full-stack delivery: five production client sites, the WiCyS chapter site, payments, and admin tooling, with the research platforms as engineering case studies.",
      focus: ["TypeScript, React, Next.js, Node.js", "Cloudflare Workers, D1, R2, Vercel, Supabase", "JDI and JavaParser tooling", "OpenAI and Gemini APIs"],
    },
    {
      key: "ai",
      label: "AI and ML",
      file: "/resume/Vincent-Pronel-AI-ML.pdf",
      downloadName: "Vincent-Pronel-AI-ML.pdf",
      blurb: "Model evaluation and human-subject studies: a GPT-4o mini fine-tuning pipeline, a three-condition evaluation framework, and an IRB-approved learning study.",
      focus: ["Supervised fine-tuning, JSONL datasets", "LLM-as-a-judge evaluation", "Prompt design, study design", "Python, TypeScript, SQL"],
    },
    {
      key: "data",
      label: "Data and databases",
      file: "/resume/Vincent-Pronel-Data.pdf",
      downloadName: "Vincent-Pronel-Data.pdf",
      blurb: "Schema design and analysis: population-weighted data marts, correlation analysis across 52 states and territories, and interactive Google Charts dashboards.",
      focus: ["SQL, MySQL, PostgreSQL, Supabase, D1", "Data marts, aggregation, normalization", "Scatter plots, trendlines, correlation matrices", "PHP, Python, JavaScript"],
    },
  ],
  resumePath: "/resume/Vincent-Pronel-Software-Engineering.pdf",
  resumeDownloadName: "Vincent-Pronel-Software-Engineering.pdf",
  /** Names shown in the hero marquee. All real clients or orgs. */
  clients: [
    "Day's Ice Cream",
    "AIO Training",
    "Adzio",
    "Tedi's Hair Studio",
    "WiCyS Kean",
    "Kean University",
  ],
} as const;
