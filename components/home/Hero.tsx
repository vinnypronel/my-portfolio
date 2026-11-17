"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useRef } from "react";
import { site } from "@/data/site";
import { Reveal, RevealLines } from "@/components/Reveal";
import Image from "next/image";

/**
 * A focused introduction: one person, one portrait, and one clear offer.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void">
      <motion.div
        style={{ y: copyY }}
        className="container-site flex flex-1 items-start py-20 sm:py-24"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal immediate delay={0.2} y={16}>
              <p className="eyebrow text-fg-soft">
                <span className="text-fg">{site.fullName}</span>, CS senior at{" "}
                {site.school}, {site.location}
              </p>
            </Reveal>
            <RevealLines immediate delay={0.35} as="h1" className="display-xl mt-8 max-w-[11ch] font-semibold text-fg" lines={["I build, study,", "and ship software."]} />
            <Reveal immediate delay={0.5} y={16}>
              <p className="prose-measure mt-8 max-w-[46ch]">
                Five production sites for paying clients, two research studies
                presented at national conferences, and a one-person practice I
                started from nothing. {site.availability}
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">
                See the work
              </Link>
              <Link href="/resume" className="btn btn-ghost">
                Resume
              </Link>
            </div>
          </div>
          <Reveal immediate delay={0.45} y={16} className="lg:col-span-5"><div className="relative mx-auto aspect-[1086/1448] w-full max-w-[220px] sm:max-w-[300px] lg:max-w-[390px] overflow-hidden rounded-[6px]"><Image src="/about/headshot.jpg" alt={`${site.fullName}, independent web developer`} fill priority sizes="(max-width: 1024px) 90vw, 32vw" className="object-cover object-top" /></div></Reveal>
        </div>
      </motion.div>
    </section>
  );
}
