import Link from "next/link";
import type { Project } from "@/data/projects";
import { CategoryTag } from "./CategoryTag";
import { StatusBadge } from "./StatusBadge";
import { ProjectVisual } from "./ProjectVisual";
import { TechStackLogos } from "./TechStackLogos";

/**
 * Work-index card: visual in a dark frame, then a title with the stack marks
 * boxed beside it, and the one-liner below. Hover scales the visual and sweeps
 * an accent hairline.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col">
      <div
        className="relative aspect-[1917/1078] overflow-hidden rounded-[6px] border border-line transition-colors duration-500 group-hover:border-line-strong"
      >
        <div className={`absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${project.imageContainBg ? "" : "motion-safe:group-hover:scale-[1.03]"}`}>
          <ProjectVisual
            project={project}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex h-6 items-center gap-4">
          <CategoryTag category={project.category} />
          {project.status && <StatusBadge status={project.status} />}
        </div>
        <p className="mt-2 h-4 truncate font-mono text-[11px] tracking-[0.12em] text-fg-faint">
          {project.timeframe}
        </p>
        <div className="mt-3 flex min-h-[2lh] items-start justify-between gap-4">
          <h3 className="line-clamp-2 text-2xl font-semibold tracking-tight text-fg transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          <div className="mr-9 shrink-0 -mt-8">
            <TechStackLogos stack={project.stack} variant="box" />
          </div>
        </div>
        <p className="mt-3 line-clamp-2 min-h-[2lh] text-sm leading-relaxed text-fg-soft">{project.oneLiner}</p>
      </div>
    </Link>
  );
}
