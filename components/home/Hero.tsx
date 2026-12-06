"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import { site } from "@/data/site";
import { Reveal, RevealLines } from "@/components/Reveal";
import { ShowcaseLink } from "@/components/work-experience/ShowcaseLink";
import { HeroSocials } from "./HeroSocials";
import { PortraitDistortion } from "./PortraitDistortion";


/**
 * A focused introduction: one person, one portrait, and one clear offer.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-void [--stack-header-h:0px]">
      <motion.div
        style={{ y: copyY }}
        className="container-site pt-14 pb-12 sm:pt-28 sm:pb-16"
      >
        <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
          <div className="order-2 lg:order-1">
            <Reveal immediate delay={0.2} y={16}>
              <p className="eyebrow text-fg-soft">
                <span className="text-fg">{site.fullName}</span>, CS senior at{" "}
                {site.school}, {site.location}
              </p>
            </Reveal>
            <RevealLines immediate delay={0.35} as="h1" className="display-xl mt-8 max-w-[24ch] font-semibold text-fg" lines={["I design, build, study,", "and ship software."]} />
            <Reveal immediate delay={0.5} y={16}>
              <p className="prose-measure mt-8 max-w-[46ch]">
                <span className="ink-strong">Five production sites</span> for paying clients,{" "}
                <span className="ink-serif">two research studies</span> presented at national
                conferences, and a <span className="ink-chroma">one-person practice</span> I
                started from nothing.
              </p>
              <p className="prose-measure mt-4 max-w-[46ch]">
                Graduating <span className="ink-mono">May 2027</span>, then a one-year{" "}
                <span className="ink-code">MS</span>. Open to{" "}
                <span className="ink-serif">summer 2027 internships</span> and{" "}
                <span className="ink-strong">new grad software roles</span>.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <ShowcaseLink href="/projects">See the work</ShowcaseLink>
              <Link href="/resume" className="btn btn-ghost hover:border-fg hover:text-fg">
                Resume
              </Link>
            </div>
          </div>
          <Reveal immediate delay={0.25} y={16} className="order-1 lg:order-2">
            {/* justify-between pins the icon column to the left edge of this
                grid cell, which lands it in the middle of the white space
                between the copy and the portrait. Below lg there is no gap to
                fill, so column-reverse drops the row under the portrait
                instead of squeezing it alongside. */}
            <div className="flex flex-col-reverse items-center gap-7 lg:flex-row lg:justify-between lg:gap-9">
              <HeroSocials />
              <PortraitDistortion alt={`Portrait of ${site.fullName}`} />
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
