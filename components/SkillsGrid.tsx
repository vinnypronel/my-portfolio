import { skillGroups } from "@/data/skills";

// Local SVGs from Simple Icons 16.39.0 (CC0).
const iconNames: Record<string, string> = {
  JavaScript: "javascript", TypeScript: "typescript", PHP: "php", Python: "python", React: "react", "Next.js": "nextdotjs", "Tailwind CSS": "tailwindcss", "Node.js / Express": "nodedotjs", MySQL: "mysql", "Supabase (Postgres)": "supabase", "Git / GitHub": "github", Figma: "figma", Vercel: "vercel", "Google Charts": "google", "Framer Motion": "framer", GSAP: "greensock",
};

const localIcons: Record<string, string> = {
  Java: "/skills/java.svg",
  Flask: "/skills/flask.svg",
  Docker: "/skills/docker.svg",
  "Cloudflare D1": "/skills/cloudflare.svg",
  "Cloudflare R2": "/skills/cloudflare.svg",
  SQL: "/skills/database.svg",
  C: "/skills/c.svg",
  "Sanity.io": "/skills/sanity.svg",
  FileZilla: "/skills/filezilla.svg",
  "Claude Code": "/skills/claude-code.svg",
  Antigravity: "/skills/antigravity.svg",
  "Agentic dev workflows": "/skills/workflow.svg",
};

/** Categorized skills with visual marks so the stack reads at a glance. */
export function SkillsGrid() {
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {skillGroups.map((group) => (
          <div key={group.label} className="border-t border-line pt-4">
            <h3 className="eyebrow">{group.label}</h3>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {group.skills.map((skill) => {
                const iconName = iconNames[skill];
                const src = localIcons[skill] ?? (iconName && `/skills/${iconName}.svg`);

                return (
                    <li key={skill} className="flex items-center gap-2.5 border-b border-line px-0 py-2.5 text-[13px] text-fg">
                    {src && <img src={src} alt="" width={18} height={18} className="size-[18px] shrink-0 object-contain opacity-85" />}
                    <span>{skill}</span>
                  </li>
                );
              })}
            </ul>
          </div>
      ))}
    </div>
  );
}
