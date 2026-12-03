import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { Reveal, RevealLines } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client builds, research, and hackathon and leadership work, filterable by category.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Work · Vincent Pronel",
    description:
      "Client builds, research, and hackathon and leadership work, filterable by category.",
    images: ["/opengraph-image"],
  },
};

/* The ?cat= filter is handled entirely inside ProjectsExplorer. Reading it
   from a server `searchParams` prop forced this route to render on demand,
   and reading it with useSearchParams would have forced a Suspense boundary
   that drops the grid out of the prerendered HTML. */
export default function ProjectsPage() {
  return (
    <div className="container-site pt-36 pb-8 sm:pt-44">
      <Reveal immediate>
        <p className="eyebrow">Work</p>
      </Reveal>
      <RevealLines
        immediate
        delay={0.1}
        as="h1"
        className="display-xl mt-6 font-semibold text-fg"
        lines={["Everything,", "in one grid."]}
      />
      <Reveal immediate delay={0.4}>
        <p className="prose-measure mt-8">
          <span className="ink-strong">Client builds</span>,{" "}
          <span className="ink-serif">academic research</span>, and{" "}
          <span className="ink-code">competition work</span> side by side. Filter by
          category or scan the full archive. <span className="text-fg font-medium">Featured projects</span> always lead.
        </p>
      </Reveal>

      <div className="mt-16">
        <ProjectsExplorer />
      </div>
    </div>
  );
}
