"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { projects } from "@/data/projects";
import { categoryMeta, categoryOrder, type Category } from "@/data/categories";
import { ProjectCard } from "./ProjectCard";

export type Filter = Category | "all";

const validFilters: Filter[] = ["all", "research", "freelance", "leadership"];

const readFilter = (search: string): Filter => {
  const cat = new URLSearchParams(search).get("cat");
  return validFilters.includes(cat as Filter) ? (cat as Filter) : "all";
};

/**
 * Filterable, animated project grid. Featured items always sort first.
 *
 * The filter is mirrored into the URL (`?cat=`) with history.pushState, so a
 * filtered view is shareable and Back steps through the filters. It is
 * deliberately NOT read with useSearchParams: that would force the page into
 * a Suspense boundary and drop the whole grid out of the prerendered HTML.
 * Reading the URL in an effect instead keeps every project in the static
 * markup, at the cost of applying a shared ?cat= one frame after hydration.
 */
export function ProjectsExplorer() {
  const reduce = useReducedMotionSafe();
  const [filter, setFilterState] = useState<Filter>("all");

  // Adopt the URL on mount, and follow Back/Forward after that.
  useEffect(() => {
    setFilterState(readFilter(window.location.search));
    const onPop = () => setFilterState(readFilter(window.location.search));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setFilter = useCallback((next: Filter) => {
    setFilterState(next);
    const url = next === "all" ? "/projects" : `/projects?cat=${next}`;
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState(null, "", url);
    }
  }, []);

  const counts = useMemo(() => {
    const base: Record<Filter, number> = {
      all: projects.length,
      research: 0,
      freelance: 0,
      leadership: 0,
    };
    for (const p of projects) base[p.category] += 1;
    return base;
  }, []);

  const visible = useMemo(() => {
    const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [filter]);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All" },
    ...categoryOrder.map((c) => ({ key: c as Filter, label: categoryMeta[c].label })),
  ];

  return (
    <div className="flex flex-col gap-12">
      {/* Text tabs: active one carries an accent underline */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line"
      >
        {tabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.key)}
              className={`relative -mb-px flex items-baseline gap-2 pb-4 font-mono text-[13px] tracking-[0.08em] uppercase transition-colors duration-300 ${
                active ? "text-fg" : "text-fg-faint hover:text-fg-soft"
              }`}
            >
              {tab.label}
              <span className="text-[10px] tabular-nums opacity-70">{counts[tab.key]}</span>
              {active && (
                <motion.span
                  layoutId="work-tab"
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>

      <section aria-labelledby="work-grid-title">
        {/* The cards are h3s. Without this the page jumps h1 to h3, which
            breaks the outline for anyone navigating by headings. */}
        <h2 id="work-grid-title" className="sr-only">
          {filter === "all" ? "All projects" : `${categoryMeta[filter as Category].label} projects`}
        </h2>
        <motion.ul layout={!reduce} className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {/* No AnimatePresence here. Exiting children never finished their
            exit animation while `layout` was set on both the list and the
            items, so filtered-out cards stayed mounted at opacity 1 and every
            project showed regardless of the active filter. Unmounting them
            immediately is the correct behaviour anyway; `layout` still
            animates the survivors into their new positions. */}
        {visible.map((project) => (
          <motion.li
            key={project.slug}
            className="reveal-anim"
            layout={!reduce}
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard project={project} />
          </motion.li>
        ))}
        </motion.ul>
      </section>
    </div>
  );
}
