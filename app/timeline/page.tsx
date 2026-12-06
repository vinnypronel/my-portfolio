import Image from "next/image";
import { TimelineRail } from "./TimelineRail";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, RevealLines } from "@/components/Reveal";
import { kindLabel, timeline, timelinePeople } from "@/data/timeline";
import { site } from "@/data/site";
import { SocialIcon } from "@/components/SocialLinks";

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

function displayDomain(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

function Credits({ body }: { body: string }) {
  const people = timelinePeople.filter(person => body.includes(person.name));
  if (!people.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3" aria-label="People">
      {people.map(({name, image, linkedin}) => {
        const initials = name.replace(/^(Dr|Prof)\. /, "").split(" ").map(part => part[0]).join("");
        const credit = <>
          {image ? <Image src={image} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
            : <span aria-hidden className="grid size-10 place-items-center rounded-full bg-accent/10 text-xs text-accent">{initials}</span>}
          {name}
        </>;
        return <li key={name} className="text-sm font-medium">
          {linkedin ? <a href={linkedin} target="_blank" rel="noreferrer" aria-label={name + " on LinkedIn"}
            className="inline-flex items-center gap-2 hover:text-accent">
            {credit}<span aria-hidden className="rounded-sm bg-[#0a66c2] px-1 font-bold text-white">in</span>
          </a> : <span className="inline-flex items-center gap-2">{credit}</span>}
        </li>;
      })}
    </ul>
  );
}

export default function TimelinePage() {
  return (
    <div className="pb-8">
      <section className="w-full pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="container-site">
          <p className="eyebrow">Timeline</p>
          <RevealLines
            as="h1"
            lines={["2023 to 2027"]}
            className="display-xl mt-5 font-semibold text-fg"
          />
          <Reveal delay={0.1}>
            <p className="prose-measure mt-8">
              <span className="ink-mono">{entryCount} entries</span> covering client websites, research, teaching and upcoming milestones. Graduating{" "}
              <span className="ink-mono">{site.graduation}</span>.
            </p>
          </Reveal>
        </div>
      </section>

      <TimelineRail>
        {timeline.map((year) => (
          <section
            key={year.year}
            aria-labelledby={`year-${year.year}`}
            className="w-full border-t border-line py-14 sm:py-20"
          >
            <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="self-start pl-7 sm:pl-9 lg:sticky lg:top-28 lg:col-span-3 lg:pl-0">
                <h2 id={`year-${year.year}`} className="display-md font-semibold text-fg">
                  {year.year}
                </h2>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-fg-soft">
                  {year.summary}
                </p>
              </div>

              <ol className="min-w-0 break-words lg:col-span-9">
                {year.entries.map((entry, index) => (
                  <li key={`${year.year}-${entry.title}`} className="relative z-10 pl-7 pb-12 last:pb-0 sm:pl-9">
                    <span data-marker aria-hidden="true"
                      className="absolute top-1 left-0 size-3 -translate-x-1/2 rounded-full border-2 border-line-strong bg-white data-[reached]:border-[#13294b] data-[reached]:bg-[#13294b]" />
                    <Reveal delay={Math.min(index * 0.04, 0.2)}>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
                        <span className={entry.confirm ? "text-accent" : "text-fg-soft"}>
                          {entry.when}
                        </span>
                        <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
                        <span className="text-fg-faint">{kindLabel[entry.kind]}</span>
                      </div>
                      <div className="mt-3 flex items-center gap-4">
                        {entry.logo && <Image src={entry.logo} alt="" width={84} height={48}
                          className={`h-12 w-16 shrink-0 object-contain sm:w-[84px] ${entry.logo.endsWith("/kean.png") ? "brightness-0" : ""}`} />}
                      <h3 className="min-w-0 text-[clamp(1.25rem,2vw,1.6rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                        {entry.title}
                      </h3>
                      </div>
                      <p className="prose-measure mt-3">{entry.body}</p>
                      <Credits body={entry.body} />
                      {(entry.href || entry.website || entry.instagram) && (
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px] tracking-[0.1em] text-fg uppercase">
                          {entry.website && (
                            <a href={entry.website} target="_blank" rel="noreferrer" className="underline underline-offset-4 transition-colors hover:text-accent">
                              {displayDomain(entry.website)}
                            </a>
                          )}
                          {entry.instagram && (
                            <a href={entry.instagram} target="_blank" rel="noreferrer" aria-label="View Instagram" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
                              <SocialIcon name="instagram" className="size-4" />
                              <span>Instagram</span>
                            </a>
                          )}
                          {entry.href && (
                            <Link
                              href={entry.href}
                              {...(entry.href.startsWith("http")
                                ? { target: "_blank", rel: "noreferrer" }
                                : {})}
                              className="link-sweep transition-colors hover:text-accent"
                            >
                              {entry.hrefLabel ?? "View case study"} <span aria-hidden="true">→</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ))}
      </TimelineRail>
    </div>
  );
}
