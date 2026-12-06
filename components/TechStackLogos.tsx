"use client";

import { useCallback, useState } from "react";
import styles from "./tech-stack-logos.module.css";

const localIcons: Record<string, string> = {
  "Cloudflare Workers": "/tech/cloudflareworkers.svg",
  Docker: "/tech/docker.svg",
  Figma: "/tech/figma.svg",
  Flask: "/tech/flask.svg",
  "Framer Motion": "/tech/framer.svg",
  GSAP: "/tech/greensock.svg",
  MySQL: "/tech/mysql.svg",
  "Neon Postgres": "/tech/neon.svg",
  "Next.js": "/tech/nextdotjs.svg",
  PHP: "/tech/php.svg",
  PostgreSQL: "/tech/postgresql.svg",
  Python: "/tech/python.svg",
  React: "/tech/react.svg",
  Supabase: "/tech/supabase.svg",
  "Tailwind CSS": "/tech/tailwindcss.svg",
  TypeScript: "/tech/typescript.svg",
  Vercel: "/tech/vercel.svg",
  Vite: "/tech/vite.svg",
  "GPT-4o-mini": "/tech/openai.svg",
  "Google Charts": "/tech/google-charts.svg",
  "Google Gemini": "/tech/gemini.svg",
  Java: "/tech/java.svg",
  JDI: "/tech/jdi.svg",
  SQL: "/skills/database.svg",
  SQLite: "/tech/sqlite.svg",
  "Chart.js": "/tech/chartjs.svg",
  "HCI study design": "/tech/hci.svg",
  "Within-subjects methodology": "/tech/within-subjects.svg",
  "Custom animation systems": "/tech/animation.svg",
  "Interactive prototyping": "/tech/prototyping.svg",
  "Trauma-informed design": "/tech/trauma-informed.svg",
  "UX concepting": "/tech/ux.svg",
  "Booksy integration": "/tech/booksy.svg",
  Keystatic: "/tech/keystatic.svg",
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
export function TechStackLogos({
  stack,
  limit = 4,
  /** "box" packs the marks into a 2x2 block, for sitting beside a title */
  variant = "row",
}: { stack: string[]; limit?: number; variant?: "row" | "box" }) {
  const technologies = stack.slice(0, limit);

  return (
    <ul
      className={`${styles.list} ${variant === "box" ? styles.box : ""}`}
      aria-label={`Technology stack: ${technologies.join(", ")}`}
    >
      {technologies.map((technology) => {
        const src = localIcons[technology];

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
