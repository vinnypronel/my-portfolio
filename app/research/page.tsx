import type { Metadata } from "next";
import Image from "next/image";
import { researchNarratives } from "@/data/research";
import { ResearchFinding } from "@/components/ResearchFinding";
import { StatusBadge } from "@/components/StatusBadge";
import { Reveal, RevealLines } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Data-driven and HCI research: a 52-state economic analysis and an AI debate-coaching study that uncovered a 100% citation fabrication rate.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Research · Vincent Pronel",
    description:
      "A 52-state economic analysis and an AI debate-coaching study that uncovered a 100% citation fabrication rate.",
    images: ["/opengraph-image"],
  },
};

export default function ResearchPage() {
  return (
    <div data-research-page className="container-site pt-36 pb-8 sm:pt-44">
      <header className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,390px)] lg:items-center lg:gap-16">
        <div>
          <Reveal immediate>
            <p className="eyebrow">Research</p>
          </Reveal>
          <RevealLines
            immediate
            delay={0.1}
            as="h1"
            className="display-xl mt-6 font-semibold text-fg"
            lines={["Findings worth", "reading closely."]}
          />
          <Reveal immediate delay={0.4}>
            <p className="prose-measure mt-8">
              Two completed studies, one in <span className="ink-strong">data-driven economic analysis</span> and one
              in <span className="ink-strong">human-AI interaction</span>, plus one study{" "}
              <span className="ink-code">in progress</span>. Full methodology included,{" "}
              <span className="ink-serif">because rigor is the point</span>.
            </p>
          </Reveal>
        </div>
        <Reveal immediate delay={0.5}>
          <nav aria-label="Research sections">
            <p className="eyebrow mb-4">Explore the studies</p>
            <ol className="divide-y divide-line border-y border-line">
              {researchNarratives.map((study, index) => (
                <li key={study.id}>
                  <a href={`#${study.id}`} className="group flex gap-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    <span className="pt-1 font-mono text-xs text-fg-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-medium text-fg transition-colors group-hover:text-accent group-focus-visible:text-accent">
                        {study.title}
                      </span>
                      <span className="mt-1 block text-xs text-fg-faint">
                        {study.topic}{study.status === "in-progress" && " · In progress"}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>
      </header>

      <div className="mt-24 flex flex-col gap-28">
        {researchNarratives.map((study, n) => (
          <Reveal key={study.id}>
            <section
              id={study.id}
              aria-labelledby={`${study.id}-title`}
              className="scroll-mt-28 border-t border-line pt-10"
            >
              <div className="grid gap-12 lg:grid-cols-12">
                {/* Meta column */}
                <div className="lg:col-span-4">
                  <div className="flex flex-col gap-5 lg:sticky lg:top-28">
                    <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.18em] text-fg-faint uppercase">
                      <span className="text-fg-faint">{String(n + 1).padStart(2, "0")}</span>
                      <span>{study.program}</span>
                      {study.status === "in-progress" && <StatusBadge status="in-progress" />}
                    </div>
                    <h2 id={`${study.id}-title`} className="display-lg font-semibold text-fg">
                      {study.title}
                    </h2>
                    <dl className="flex flex-col gap-2 text-sm text-fg-soft">
                      <div>
                        <dt className="sr-only">Timeframe</dt>
                        <dd>{study.timeframe}</dd>
                      </div>
                      {study.advisor && (
                        <div>
                          <dt className="sr-only">Advisor</dt>
                          <dd className="text-fg">{study.advisor}</dd>
                        </div>
                      )}
                      {study.team && (
                        <div>
                          <dt className="sr-only">Team</dt>
                          <dd>{study.team}</dd>
                        </div>
                      )}
                      {study.teamMembers && (
                        <div className="mt-3">
                          <dt className="eyebrow">Research team</dt>
                          <dd className="mt-3">
                            <ul className="divide-y divide-line border-y border-line">
                              {study.teamMembers.map((person) => (
                                <li key={person.name}>
                                  <a
                                    href={person.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${person.name} on LinkedIn (opens in a new tab)`}
                                    className="group flex min-w-0 items-center gap-3 py-3"
                                  >
                                    <Image
                                      src={person.image}
                                      alt=""
                                      width={44}
                                      height={44}
                                      sizes="44px"
                                      className="size-11 shrink-0 rounded-full object-cover"
                                    />
                                    <span className="min-w-0">
                                      <span className="block font-medium text-fg transition-colors group-hover:text-[#0a66c2]">
                                        {person.name}
                                      </span>
                                      <span className="block text-xs text-fg-faint">{person.role}</span>
                                    </span>
                                    <SocialIcon name="linkedin" className="ml-auto size-4 shrink-0 text-[#0a66c2]" />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      )}
                      {study.presentation && (
                        <div className="mt-3 border-l border-accent pl-4">
                          <dt className="eyebrow">Presented at</dt>
                          <dd className="mt-1 text-fg">{study.presentation}</dd>
                        </div>
                      )}
                    </dl>
                    {study.poster && !study.teamMembers && (
                      <a
                        href={`#${study.id}-poster`}
                        className="group mt-6 block max-w-[18rem] border-t border-line pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                      >
                        <Image
                          src={study.poster.src}
                          alt=""
                          width={360}
                          height={270}
                          sizes="(max-width: 1024px) 100vw, 288px"
                          className="aspect-[4/3] w-full object-contain"
                        />
                        <span className="mt-3 flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-fg transition-colors group-hover:text-accent">
                          View research poster <span aria-hidden="true">↓</span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Content column */}
                <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
                  <div>
                    <p className="eyebrow">Research question</p>
                    <p className="display-md mt-4 font-medium text-fg">{study.question}</p>
                    {study.dataset && (
                      <p className="mt-5 text-sm text-fg-soft">
                        <span className="font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                          Dataset
                        </span>{" "}
                        <span className="ml-2">{study.dataset}</span>
                      </p>
                    )}
                  </div>

                  {study.methodology.length > 0 && (
                    <div>
                      <p className="eyebrow">Methodology</p>
                      <ol className="mt-5 flex flex-col divide-y divide-line border-y border-line">
                        {study.methodology.map((step, i) => (
                          <li key={step} className="flex gap-6 py-4">
                            <span className="shrink-0 font-mono text-xs text-fg-faint">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="leading-relaxed text-fg-soft">{step}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {study.findings.length > 0 && (
                    <div>
                      <p className="eyebrow">Findings</p>
                      <div className="mt-5 border-b border-line">
                        {study.findings
                          .filter((f) => f.emphasis)
                          .map((f) => (
                            <ResearchFinding key={f.label} finding={f} />
                          ))}
                        {study.findings
                          .filter((f) => !f.emphasis)
                          .map((f) => (
                            <ResearchFinding key={f.label} finding={f} />
                          ))}
                      </div>
                    </div>
                  )}

                  {study.poster && (
                    <figure id={`${study.id}-poster`} className="m-0 scroll-mt-28">
                      <p className="eyebrow">The poster</p>
                      {/* Both conference posters are 4:3. Preserve every edge,
                          then offer the full-size file for detailed reading. */}
                      <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[6px] border border-line bg-ink-900">
                        <Image
                          src={study.poster.src}
                          alt={study.poster.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                        <span>{study.poster.caption}</span>
                        <a href={study.poster.src} target="_blank" rel="noopener noreferrer" className="link-sweep text-fg">
                          Open full-size poster ↗
                        </a>
                      </figcaption>
                    </figure>
                  )}

                  {study.deliverables && (
                    <p className="border-l border-line pl-5 text-sm leading-relaxed text-fg-soft">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                        Deliverables
                      </span>
                      <br />
                      {study.deliverables}
                    </p>
                  )}

                  {study.status === "in-progress" && (
                    <p className="border-l border-accent pl-5 text-sm leading-relaxed text-fg-soft">
                      This study is active; findings will be published here once the
                      pilot study wraps.
                    </p>
                  )}
                </div>
              </div>
            </section>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
