"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleField } from "./ParticleField";

gsap.registerPlugin(ScrollTrigger);

export interface ScrubStep {
  index: string;
  title: string;
  body: string;
}

/**
 * Scroll-bound section. It pins for `steps.length` viewports while a canvas
 * bokeh field drifts with scroll progress and each step's copy fades through
 * in turn.
 *
 * This used to scrub a video's currentTime. It now drives ParticleField
 * instead: the clip was a 960x540 file stretched across a full-bleed
 * h-screen section and could not be fixed, because its source capped at
 * 1120x630 after the watermark crop. The canvas is sharp at any size and
 * takes its colour from the accent token. See ParticleField for the detail.
 *
 * Dropping the video also removed three pieces of scaffolding that only
 * existed to work around it: the lazy source attach, the wait on
 * loadedmetadata, and the 2.5s fallback timer that rebuilt the timeline when
 * the clip never arrived.
 *
 * Under prefers-reduced-motion the section is not pinned: the field renders a
 * single static frame and the steps stack as plain copy.
 */
export function ScrubVideo({
  eyebrow,
  steps,
}: {
  eyebrow: string;
  steps: ScrubStep[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduce) return;

    const ctx = gsap.context(() => {
      const stepEls = gsap.utils.toArray<HTMLElement>("[data-step]", section);
      // GSAP tweens this plain object; the canvas reads the ref each frame.
      const proxy = { value: 0 };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${steps.length * 100}%`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(
        proxy,
        {
          value: 1,
          onUpdate: () => {
            progressRef.current = proxy.value;
          },
        },
        0
      );

      // Each step occupies an equal slice of the pinned range.
      const slice = 1 / steps.length;
      stepEls.forEach((el, i) => {
        const start = i * slice;
        if (i > 0) {
          tl.fromTo(
            el,
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: slice * 0.25 },
            start
          );
        }
        if (i < stepEls.length - 1) {
          tl.to(el, { autoAlpha: 0, y: -24, duration: slice * 0.25 }, start + slice * 0.75);
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reduce, steps.length]);

  if (reduce) {
    return (
      <section ref={sectionRef} className="relative isolate overflow-hidden bg-dark text-dark-fg">
        <ParticleField mode="static" className="absolute inset-0 -z-10 opacity-60" />
        <div className="container-site py-24 sm:py-32">
          <p className="eyebrow !text-dark-fg-soft">{eyebrow}</p>
          <ol className="mt-10 grid gap-12 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.index}>
                <p className="font-mono text-sm text-dark-fg-soft">{s.index}</p>
                <h3 className="display-md mt-3 font-semibold">{s.title}</h3>
                <p className="prose-measure mt-4 !text-dark-fg-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate h-screen min-h-[640px] overflow-hidden bg-dark text-dark-fg"
    >
      <ParticleField progressRef={progressRef} className="absolute inset-0 -z-20" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-dark via-dark/70 to-dark/20"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-dark to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-dark to-transparent"
      />

      <div className="container-site relative flex h-full flex-col justify-center">
        <p className="eyebrow !text-dark-fg-soft">{eyebrow}</p>
        <div className="relative mt-8 min-h-[18rem]">
          {steps.map((s, i) => (
            <div
              key={s.index}
              data-step
              // `scrub-step` is the no-JS hook (see the <noscript> rule in
              // app/layout.tsx). GSAP reveals steps 2 and 3 on scrub, so
              // without JS they would stay hidden and the copy is lost.
              className="scrub-step absolute inset-x-0 top-0 max-w-3xl"
              style={i > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
            >
              <p className="font-mono text-sm text-dark-fg-soft">{s.index}</p>
              <h3 className="display-lg mt-4 font-semibold">{s.title}</h3>
              <p className="prose-measure mt-6 !text-dark-fg-soft">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Progress rail */}
        <ol
          aria-hidden
          className="absolute right-5 bottom-10 flex gap-6 font-mono text-xs text-dark-fg-soft sm:right-8 lg:right-12"
        >
          {steps.map((s) => (
            <li key={s.index}>{s.index}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
