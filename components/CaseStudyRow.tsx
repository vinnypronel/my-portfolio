import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { categoryMeta } from "@/data/categories";
import { ProjectVisual } from "./ProjectVisual";
import { TechStackLogos } from "./TechStackLogos";

/** The live site, where the project has one. */
function liveSite(project: Project) {
  return project.links?.find((link) => link.href.startsWith("http"));
}

/**
 * Large alternating case-study row for the home page: oversized visual on
 * one side, title and one-liner on the other.
 *
 * The visual and the title link into the case study; the live site gets its
 * own link, so the row is a group rather than one giant anchor. Nesting an
 * anchor inside an anchor is invalid, which is why the whole row is no longer
 * wrapped in <Link>.
 */
export function CaseStudyRow({
  project,
  index,
  flip = false,
}: {
  project: Project;
  index: number;
  flip?: boolean;
}) {
  const meta = categoryMeta[project.category];
  const href = `/projects/${project.slug}`;
  const live = liveSite(project);

  return (
    <div className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        href={href}
        aria-label={`${project.title} case study`}
        className={`relative block aspect-[16/10] overflow-hidden rounded-[6px] border border-line bg-ink-800 lg:col-span-7 ${
          flip ? "lg:order-2" : ""
        }`}
        style={project.imageAspect ? { aspectRatio: project.imageAspect } : undefined}
      >
        <div className={`absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${project.imageAspect ? "" : "motion-safe:group-hover:scale-[1.04]"}`}>
          <ProjectVisual project={project} variant="hero" sizes="(max-width: 1024px) 100vw, 58vw" />
        </div>
        {/* Accent hairline sweeps across the bottom edge on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />
      </Link>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:pr-6" : "lg:pl-6"}`}>
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] text-fg-faint uppercase">
          <span className="text-fg-faint">{String(index + 1).padStart(2, "0")}</span>
          <span>{meta.shortLabel}</span>
          {project.timeframe && <span>{project.timeframe}</span>}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          {project.logos?.map((logo) => (
            <span key={logo.src} className="relative block h-9 w-auto shrink-0 sm:h-10">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={240}
                height={120}
                sizes="120px"
                className={`h-full w-auto object-contain ${logo.className ?? ""}`}
              />
            </span>
          ))}
          <h3 className="display-md min-w-0 font-semibold text-fg transition-colors duration-300 group-hover:text-accent">
            <Link href={href}>{project.title}</Link>
          </h3>
        </div>

        <p className="prose-measure mt-4">{project.oneLiner}</p>
        <div className="mt-6">
          <TechStackLogos stack={project.stack} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link
            href={href}
            className="link-sweep font-mono text-[13px] tracking-[0.08em] text-fg uppercase"
          >
            View case study
          </Link>
          {live && (
            <a
              href={live.href}
              target="_blank"
              rel="noreferrer"
              className="link-sweep font-mono text-[13px] tracking-[0.08em] text-fg-soft uppercase transition-colors hover:text-accent"
            >
              View site &#8599;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
