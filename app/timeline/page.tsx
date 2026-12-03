import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealLines } from "@/components/Reveal";
import { kindLabel, timeline } from "@/data/timeline";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Timeline",
  description:
    "Every client build, study, role and event from the first semester at Kean in 2023 to now, in order.",
  alternates: { canonical: "/timeline" },
  openGraph: {
    title: "Timeline · Vincent Pronel",
    description:
      "Every client build, study, role and event from 2023 to now, in order.",
    images: ["/opengraph-image"],
  },
};

const entryCount = timeline.reduce((total, year) => total + year.entries.length, 0);

export default function TimelinePage() {
  return (
    <>
      <section className="w-full pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="container-site">
          <p className="eyebrow">Timeline</p>
          <RevealLines
            as="h1"
            lines={["Everything, in order,", "2023 to now."]}
            className="display-xl mt-5 font-semibold text-fg"
          />
          <Reveal delay={0.1}>
            <p className="prose-measure mt-8">
              {entryCount} entries across four years: the client sites, the research,
              the chapter work, the teaching, and the places they happened. Graduating{" "}
              {site.graduation}.
            </p>
          </Reveal>
        </div>
      </section>

      {timeline.map((year) => (
        <section
          key={year.year}
          aria-labelledby={`year-${year.year}`}
          className="w-full border-t border-line py-14 sm:py-20"
        >
          <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <h2 id={`year-${year.year}`} className="display-md font-semibold text-fg">
                {year.year}
              </h2>
              <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-fg-soft">
                {year.summary}
              </p>
            </div>

            <ol className="lg:col-span-9">
              {year.entries.map((entry, index) => (
                <li key={`${year.year}-${entry.title}`} className="relative border-l border-line pl-7 pb-12 last:pb-0 sm:pl-9">
                  {/* The rail dot sits on the border, so the list reads as one thread. */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 size-2 -translate-x-1/2 rounded-full bg-accent"
                  />
                  <Reveal delay={Math.min(index * 0.04, 0.2)}>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                      <span className={entry.confirm ? "text-accent" : "text-fg-soft"}>
                        {entry.when}
                      </span>
                      <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
                      <span className="text-fg-faint">{kindLabel[entry.kind]}</span>
                    </div>
                    <h3 className="mt-3 text-[clamp(1.25rem,2vw,1.6rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                      {entry.title}
                    </h3>
                    <p className="prose-measure mt-3">{entry.body}</p>
                    {entry.href && (
                      <Link
                        href={entry.href}
                        {...(entry.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="link-sweep mt-4 inline-block font-mono text-[12px] tracking-[0.1em] text-fg uppercase transition-colors hover:text-accent"
                      >
                        {entry.hrefLabel ?? "View"}
                      </Link>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}
    </>
  );
}
