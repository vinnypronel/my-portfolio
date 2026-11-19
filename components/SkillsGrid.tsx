import { skillGroups } from "@/data/skills";

const iconNames: Record<string, string> = {
  JavaScript: "javascript", TypeScript: "typescript", PHP: "php", Python: "python", React: "react", "Next.js": "nextdotjs", "Tailwind CSS": "tailwindcss", "Node.js / Express": "nodedotjs", MySQL: "mysql", "Supabase (Postgres)": "supabase", "Git / GitHub": "github", Figma: "figma", Vercel: "vercel", "Google Charts": "google", "Framer Motion": "framer", GSAP: "greensock",
};

const localIcons: Record<string, string> = {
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
    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
      {skillGroups.map((group, index) => {
        const exploring = group.label === "Currently exploring";
        return (
          <div key={group.label} className={`border-t border-line pt-5 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index === skillGroups.length - 1 ? "sm:max-lg:col-span-2" : ""}`}>
            <h3 className={`eyebrow ${exploring ? "text-accent" : ""}`}>{group.label}</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {group.skills.map((skill) => {
                const iconName = iconNames[skill];
                const src = localIcons[skill] ?? (iconName && `https://cdn.simpleicons.org/${iconName}`);

                return (
                  <li key={skill} className="flex items-center gap-3 rounded border border-line bg-ink-900/60 px-3 py-2.5 text-sm text-fg">
                    {src && <img src={src} alt="" width={20} height={20} className="size-5 shrink-0 object-contain opacity-85" />}
                    <span>{skill}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
