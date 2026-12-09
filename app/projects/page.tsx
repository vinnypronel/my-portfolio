import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { FeaturedProjectCarousel } from "@/components/FeaturedProjectCarousel";
import { Reveal, RevealLines } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { categoryMeta, categoryOrder } from "@/data/categories";

export const metadata: Metadata = {
  title: "All Work",
  description:
    "Client builds, research, and hackathon and leadership work, filterable by category.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "All Work · Vincent Pronel",
    description:
      "Client builds, research, and hackathon and leadership work, filterable by category.",
    images: ["/opengraph-image"],
  },
};

/* The ?cat= filter is handled entirely inside ProjectsExplorer. Reading it
   from a server `searchParams` prop forced this route to render on demand,
   and reading it with useSearchParams would have forced a Suspense boundary
   that drops the grid out of the prerendered HTML. */
/* Counted from the data rather than written down, so the numbers cannot drift
   away from the grid underneath them. */
const tally = categoryOrder.map((key) => ({
  label: categoryMeta[key].label,
  count: projects.filter((project) => project.category === key).length,
}));

export default function ProjectsPage() {
  return (
    <div data-projects-page className="container-site pt-36 pb-8 sm:pt-44">
      <div className="grid items-start gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12">
        <div>
          <Reveal immediate>
            <p className="eyebrow">Portfolio</p>
          </Reveal>
          <RevealLines
            immediate
            delay={0.1}
            as="h1"
            className="display-xl mt-6 font-semibold text-fg"
            lines={["All Work"]}
          />
          <Reveal immediate delay={0.4}>
            <p className="prose-measure mt-8">
              Browse my <span className="ink-strong">client websites</span>,{" "}
              <span className="ink-serif">academic research</span>, and{" "}
              <span className="ink-chroma">independent and team projects</span>.
            </p>
          </Reveal>
          <Reveal immediate delay={0.5}>
            <dl className="mt-12 grid max-w-[34rem] grid-cols-3 gap-6 border-t border-line pt-6">
              {tally.map(({ label, count }) => (
                <div key={label}>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-fg-faint uppercase">
                    {label}
                  </dt>
                  <dd className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-fg">
                    {String(count).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal immediate delay={0.25}>
          <FeaturedProjectCarousel />
        </Reveal>
      </div>

      <div className="mt-16">
        <ProjectsExplorer />
      </div>
    </div>
  );
}
