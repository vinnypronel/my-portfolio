export interface SkillGroup {
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "Java", "PHP", "SQL", "Python"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "GSAP", "Framer Motion"],
  },
  {
    label: "Backend & Data",
    skills: [
      "Node.js / Express",
      "Flask",
      "MySQL",
      "Supabase (Postgres)",
      "Cloudflare D1",
      "Cloudflare R2",
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      "Git / GitHub",
      "Figma",
      "Vercel",
      "Docker",
      "Sanity.io",
      "Google Charts",
      "FileZilla",
    ],
  },
];
