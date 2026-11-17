import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { Tracks } from "@/components/home/Tracks";
import { CaseStudyRow } from "@/components/CaseStudyRow";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBlock } from "@/components/StatBlock";
import { Reveal } from "@/components/Reveal";
import { ScrubVideo } from "@/components/video/ScrubVideo";
import { featuredProjects } from "@/data/projects";
import { site } from "@/data/site";

/* Candidate-first: this used to be a client-intake explainer. It now says how
   I think about building, which is the thing a hiring manager is reading for. */
const processSteps = [
  {
    index: "01",
    title: "Design the system first",
    body: "Knowing how to shape a system matters more than writing syntax from memory. Schema, data flow, and failure cases get decided before the first component, because those are the decisions that are expensive to undo.",
  },
  {
    index: "02",
    title: "Ship it where it counts",
    body: "Every client build runs in production with real money moving through it. An ordering flow with 100 users behind it teaches you things no course project can, starting with what happens when it breaks at 7pm on a Saturday.",
  },
  {
    index: "03",
    title: "Then check whether it worked",
    body: "The research half exists for this. Designing a study, running it, and reading the result honestly is the same discipline as shipping software, and it is why I trust the things I build.",
  },
];

/* Every figure below is pulled from an outcome already recorded in data/. */
const proof = [
  { value: "600+", label: "Monthly visitors", detail: "Day's Ice Cream, live in production" },
  { value: "2 wks", label: "Brief to live", detail: "AIO Training booking platform" },
  { value: "52", label: "States and territories", detail: "Jobs vs. Wages, presented at GMiS" },
  { value: "100%", label: "Fabrication rate found", detail: "Debate Coach, presented in New Orleans" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Selected work */}
      <section className="container-site pt-28 sm:pt-36">
        <SectionHeading
          eyebrow="Selected work"
          lines={["Built to be used,", "not just looked at."]}
          link={{ label: "All work", href: "/projects" }}
        />
        {/* One lead project at full size, then the rest compact. Six equally
            large alternating rows gave every project the same weight and made
            the page very long before anyone reached the research. */}
        <div className="mt-16">
          {featuredProjects.slice(0, 1).map((project) => (
            <Reveal key={project.slug}>
              <CaseStudyRow project={project} index={0} />
            </Reveal>
          ))}

          <ul className="mt-20 grid gap-x-6 gap-y-12 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.slice(1).map((project, i) => (
              <li key={project.slug}>
                <Reveal delay={i * 0.05}>
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process, scroll-bound */}
      <div className="mt-28 sm:mt-40">
        <ScrubVideo eyebrow="How I build" steps={processSteps} />
      </div>

      {/* Tracks */}
      <section className="container-site pt-28 sm:pt-36">
        <SectionHeading eyebrow="What I do" lines={["Three tracks.", "One standard."]} />
        <Tracks />
      </section>

      {/* Proof */}
      <section className="container-site pt-28 sm:pt-36">
        <Reveal>
          <div className="grid gap-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {proof.map((s) => (
              <StatBlock key={s.label} value={s.value} label={s.label} detail={s.detail} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* About teaser */}
      <section className="container-site pt-28 sm:pt-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="How I got here" lines={["Nobody in my family", "had done this."]} />
            <Reveal delay={0.1}>
              <div className="prose-measure mt-8 flex flex-col gap-5">
                <p>
                  I am a first-generation college student. My parents never
                  went, and college was never discussed in my house. The first
                  computer that was mine was a $250 machine I built at twelve
                  out of parts I asked for at Christmas, and I learned most of
                  what I know on it.
                </p>
                <p>
                  I wanted computer engineering, missed the application window,
                  and landed in computer science without knowing what it was.
                  I never quit anything academically, so I stayed. Five paying
                  clients and two conference presentations later, I am glad the
                  form closed when it did.
                </p>
              </div>
              <Link
                href="/about"
                className="link-sweep mt-8 inline-block font-mono text-[13px] tracking-[0.08em] text-fg uppercase"
              >
                Read the whole story
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] border border-line bg-ink-800">
                <Image
                  src="/about/headshot.jpg"
                  alt={`${site.fullName}, founder of ${site.studio}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
