import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { Connections } from "@/components/home/Connections";
import { Tracks } from "@/components/home/Tracks";
import { WorkExperienceEntry } from "@/components/home/WorkExperienceEntry";
import { CaseStudyRow } from "@/components/CaseStudyRow";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealLines } from "@/components/Reveal";
import { featuredProjects } from "@/data/projects";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkExperienceEntry />

      {/* Selected work */}
      <section aria-labelledby="selected-work-title" className="w-full pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pb-28">
        <div className="container-site">
          <div className="grid items-end gap-8 border-t border-line pt-7 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="eyebrow">
                01 &mdash; {String(featuredProjects.length).padStart(2, "0")} &middot; Shipped &amp; live
              </p>
              <RevealLines
                as="h2"
                id="selected-work-title"
                lines={["In use every day,", "doing real work online."]}
                className="display-lg mt-5 font-semibold text-fg"
              />
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="flex flex-col gap-3 lg:items-end lg:text-right">
                <div className="flex w-full items-center justify-between gap-4 border-b border-line pb-3 lg:max-w-[28rem]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-fg-faint uppercase">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    Archive &middot; [{String(featuredProjects.length).padStart(2, "0")}]
                  </span>
                  <Link
                    href="/projects"
                    className="link-sweep font-mono text-[12px] tracking-[0.12em] text-fg uppercase transition-colors hover:text-accent"
                  >
                    All work &#8599;
                  </Link>
                </div>

                <p
                  aria-hidden="true"
                  className="pt-1 text-[clamp(2.35rem,4.3vw,4rem)] leading-[0.96] tracking-[-0.04em] text-fg"
                >
                  <span className="font-[Georgia,'Times_New_Roman',serif] font-normal italic text-fg-soft">
                    Selected
                  </span>{" "}
                  <span className="font-display font-semibold text-fg">
                    Work<span className="text-accent">.</span>
                  </span>
                </p>
              </div>
            </Reveal>
          </div>
          {/* Every featured project gets the same full row; the visual alternates sides. */}
          <div className="mt-16 flex flex-col gap-24 sm:gap-32">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug}>
                <CaseStudyRow project={project} index={i} flip={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Connections />

      {/* Tracks */}
      <section className="w-full pt-28 pb-20 sm:pt-36 lg:pb-24">
        <div className="container-site">
          <SectionHeading eyebrow="What I do" lines={["Three tracks.", "One standard."]} />
          <Tracks />
        </div>
      </section>

      {/* About teaser */}
      <section className="w-full pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="How I got here" lines={["Nobody in my family", "had done this."]} />
            <Reveal delay={0.1}>
              <div className="prose-measure mt-8 flex flex-col gap-5">
                <p>
                  I am a <span className="ink-serif">first-generation</span> college student. My parents never
                  went, and college was never discussed in my house. The first
                  computer that was mine was a <span className="ink-code">$250 machine</span> I built at twelve
                  out of parts I asked for at Christmas, and I learned most of
                  what I know on it.
                </p>
                <p>
                  I wanted computer engineering, missed the application window,
                  and landed in <span className="ink-code">computer science</span> without knowing what it was.
                  I never quit anything academically, so I stayed.{" "}
                  <span className="ink-strong">Five paying clients</span> and{" "}
                  <span className="ink-serif">two conference presentations</span> later, I am glad the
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
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-line bg-ink-800 lg:ml-auto"
                style={{ maxWidth: "min(480px, calc((100svh - 12rem) * .75))" }}
              >
                <Image
                  src="/about/headshot.jpg"
                  alt={`${site.fullName}, founder of ${site.studio}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
