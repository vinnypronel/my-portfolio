import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject, getAdjacentProjects } from "@/data/projects";
import { site } from "@/data/site";
import { CategoryTag } from "@/components/CategoryTag";
import { StatusBadge } from "@/components/StatusBadge";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal, RevealLines } from "@/components/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · ${site.brand}`,
      description: project.oneLiner,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(slug);

  const metaRows = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Team", value: project.team },
    { label: "Timeframe", value: project.timeframe },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  return (
    <article>
      {/* Header */}
      <header className="container-site grid items-center gap-10 pt-36 sm:pt-44 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <div>
          <Reveal immediate>
            <Link
              href="/projects"
              className="link-sweep font-mono text-[12px] tracking-[0.12em] text-fg-faint uppercase hover:text-fg"
            >
              All work
            </Link>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <CategoryTag category={project.category} full />
              {project.status && <StatusBadge status={project.status} />}
            </div>
          </Reveal>
          <RevealLines
            immediate
            delay={0.1}
            as="h1"
            className="display-xl mt-6 max-w-[14ch] font-semibold text-fg"
            lines={[project.title]}
          />
          <Reveal immediate delay={0.35}>
            <p className="prose-measure mt-8 text-xl">{project.oneLiner}</p>
          </Reveal>
        </div>

        {/* Hero visual sits beside the title instead of spanning the page */}
        <Reveal immediate delay={0.45}>
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-line bg-ink-800"
            style={project.videoAspect || project.imageAspect ? { aspectRatio: project.videoAspect ?? project.imageAspect } : undefined}
          >
            <ProjectVisual project={project} variant="hero" priority sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </Reveal>
      </header>

      {project.metrics && project.metrics.length > 0 && (
        <Reveal className="container-site mt-14">
          <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="border-r border-line px-4 py-5 even:border-r-0 sm:px-6 sm:py-7 sm:even:border-r sm:last:border-r-0">
                <dd className="text-[clamp(1.8rem,4vw,3.5rem)] leading-none font-semibold tracking-[-0.05em] text-fg">
                  {metric.value}
                </dd>
                <dt className="mt-2 font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      <div className="container-site mt-20 grid gap-16 lg:grid-cols-12">
        {/* Meta sidebar */}
        <aside className="lg:col-span-4">
          <Reveal>
            <dl className="flex flex-col gap-6 border-t border-line pt-6 lg:sticky lg:top-28">
              {metaRows.map((row) => (
                <div key={row.label}>
                  <dt className="eyebrow">{row.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg">{row.value}</dd>
                </div>
              ))}
              <div>
                <dt className="eyebrow">Stack</dt>
                <dd className="mt-2 font-mono text-xs leading-loose tracking-[0.06em] text-fg-soft">
                  {project.stack.join("  /  ")}
                </dd>
              </div>
              {project.links.length > 0 && (
                <div>
                  <dt className="eyebrow">Links</dt>
                  <dd className="mt-2 flex flex-col gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-sweep w-fit text-sm text-fg hover:text-accent"
                      >
                        {link.label} &#8599;
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
        </aside>

        {/* Body */}
        <div className="flex flex-col gap-16 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <section>
              <p className="eyebrow">The problem</p>
              <p className="display-md mt-5 font-medium text-fg">{project.problem}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <p className="eyebrow">What was built</p>
              <ul className="mt-6 flex flex-col divide-y divide-line border-y border-line">
                {project.built.map((item, i) => (
                  <li key={item} className="flex gap-6 py-4 text-[1.0625rem] leading-relaxed text-fg-soft">
                    <span className="shrink-0 font-mono text-xs text-fg-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <p className="eyebrow">Outcome</p>
              <ul className="mt-6 flex flex-col gap-4">
                {project.outcome.map((item) => (
                  <li key={item} className="flex gap-4 text-[1.0625rem] leading-relaxed text-fg">
                    <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {project.researchAnchor && (
            <Reveal>
              <Link
                href={project.researchAnchor}
                className="group flex items-center justify-between gap-4 rounded-[6px] border border-line p-6 transition-colors duration-300 hover:border-accent"
              >
                <div>
                  <p className="font-mono text-[12px] tracking-[0.12em] text-fg uppercase">
                    Full research narrative
                  </p>
                  <p className="mt-1.5 text-sm text-fg-soft">
                    Methodology, findings, and presentation history on the Research page.
                  </p>
                </div>
                <span aria-hidden className="font-mono text-xl text-fg-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
                  &#8594;
                </span>
              </Link>
            </Reveal>
          )}
        </div>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <section className="container-site mt-28" aria-labelledby="product-gallery-title">
          <Reveal>
            <p className="eyebrow">Inside the product</p>
            <h2 id="product-gallery-title" className="display-lg mt-4 max-w-[18ch] font-semibold text-fg">
              {project.galleryTitle ?? "Inside the product."}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2">
            {project.gallery.map((item, index) => (
              <Reveal key={item.src} delay={(index % 2) * 0.08}>
                <figure>
                  <div className="relative aspect-video overflow-hidden rounded-[6px] border border-line bg-ink-900">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1440px) 690px, (min-width: 768px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-4 border-t border-line pt-4">
                    <h3 className="text-lg font-semibold text-fg">{item.title}</h3>
                    <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-fg-soft">{item.detail}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {project.caseStudySections && project.caseStudySections.length > 0 && (
        <div className="container-site mt-28 flex flex-col gap-24">
          {project.caseStudySections.map((section) => (
            <Reveal key={section.title}>
              <section className="grid gap-8 border-t border-line pt-7 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <p className="eyebrow">{section.eyebrow}</p>
                  <h2 className="display-md mt-4 max-w-[15ch] font-semibold text-fg">{section.title}</h2>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <div className="flex max-w-[62ch] flex-col gap-5 text-[1.0625rem] leading-[1.75] text-fg-soft">
                    {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  {section.items && (
                    <ul className="mt-8 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
                      {section.items.map((item) => (
                        <li key={item} className="bg-void p-4 text-sm leading-relaxed text-fg">{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      )}

      {project.limitations && project.limitations.length > 0 && (
        <Reveal className="container-site mt-28">
          <section className="rounded-[8px] bg-dark px-5 py-8 text-dark-fg sm:px-8 sm:py-10 lg:px-12">
            <p className="font-mono text-[11px] tracking-[0.16em] text-dark-accent uppercase">Current limitations</p>
            <div className="mt-5 grid gap-8 lg:grid-cols-12">
              <h2 className="display-md max-w-[13ch] font-semibold lg:col-span-4">What is not finished yet.</h2>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                {project.limitations.map((item) => (
                  <li key={item} className="border-t border-dark-line pt-3 text-sm leading-relaxed text-dark-fg-soft">{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>
      )}

      {/* Next project */}
      {next && (
        <Reveal className="container-site mt-32">
          <Link href={`/projects/${next.slug}`} className="group block border-t border-line pt-8">
            <p className="eyebrow">Next project</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <h2 className="display-xl font-semibold text-fg transition-colors duration-300 group-hover:text-accent">
                {next.title}
              </h2>
              <span
                aria-hidden
                className="font-mono text-4xl text-fg-faint transition-all duration-500 group-hover:translate-x-2 group-hover:text-accent"
              >
                &#8594;
              </span>
            </div>
          </Link>
        </Reveal>
      )}
    </article>
  );
}
