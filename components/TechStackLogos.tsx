"use client";

import { useCallback, useState } from "react";
import styles from "./tech-stack-logos.module.css";

const remoteIcons: Record<string, string> = {
  "Booksy integration": "booksy",
  "Cloudflare Workers": "cloudflareworkers",
  Docker: "docker",
  Figma: "figma",
  Flask: "flask",
  "Framer Motion": "framer",
  "Google Charts": "googlecharts",
  "Google Gemini": "googlegemini",
  "GPT-4o-mini": "openai",
  GSAP: "greensock",
  Java: "openjdk",
  MySQL: "mysql",
  "Neon Postgres": "neon",
  "Next.js": "nextdotjs",
  PHP: "php",
  PostgreSQL: "postgresql",
  Python: "python",
  React: "react",
  Supabase: "supabase",
  "Tailwind CSS": "tailwindcss",
  TypeScript: "typescript",
  Vercel: "vercel",
  Vite: "vite",
};

const localIcons: Record<string, string> = {
  JDI: "/skills/java.svg",
  SQL: "/skills/database.svg",
};

const abbreviations: Record<string, string> = {
  "Custom animation systems": "FX",
  "HCI study design": "HCI",
  Keystatic: "K",
  Prototyping: "P",
  "Trauma-informed design": "TD",
  "Within-subjects methodology": "WS",
};

function fallbackLabel(name: string) {
  return abbreviations[name] ?? name.split(/\s+/).map((word) => word[0]).join("").slice(0, 3).toUpperCase();
}

function Icon({ src, label }: { src?: string; label: string }) {
  const [failed, setFailed] = useState(false);
  // An image can fail before hydration, so onError never fires; check on mount.
  const check = useCallback((node: HTMLImageElement | null) => {
    if (node && node.complete && node.naturalWidth === 0) setFailed(true);
  }, []);
  if (!src || failed) return <span className={styles.fallback}>{fallbackLabel(label)}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={check} src={src} alt="" width={22} height={22} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

/** Logo-first technology list with desktop tooltips and touch-friendly labels. */
export function TechStackLogos({ stack, limit = 4 }: { stack: string[]; limit?: number }) {
  const technologies = stack.slice(0, limit);

  return (
    <ul className={styles.list} aria-label={`Technology stack: ${technologies.join(", ")}`}>
      {technologies.map((technology) => {
        const iconName = remoteIcons[technology];
        const src = localIcons[technology] ?? (iconName ? `https://cdn.simpleicons.org/${iconName}` : undefined);

        return (
          <li key={technology} className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <Icon src={src} label={technology} />
            </span>
            <span className={styles.mobileLabel}>{technology}</span>
            <span className={styles.tooltip} role="tooltip">{technology}</span>
          </li>
        );
      })}
    </ul>
  );
}
