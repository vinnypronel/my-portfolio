"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { tracks } from "@/data/tracks";
import { Reveal } from "@/components/Reveal";

/**
 * The three service tracks. Each card leads with a still from the work it is
 * claiming, all three at one ratio and one treatment so the row reads as a
 * set rather than three unrelated pictures.
 */
export function Tracks() {
  const [engaged, setEngaged] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  return (
    <div className="mt-14 grid gap-4 lg:grid-cols-3">
      {tracks.map((track, i) => {
        const on = engaged === track.index;
        return (
          <Reveal key={track.index} delay={i * 0.1} className="h-full">
            <Link
              href={track.href}
              onMouseEnter={() => setEngaged(track.index)}
              onMouseLeave={() => setEngaged((c) => (c === track.index ? null : c))}
              onFocus={() => setEngaged(track.index)}
              onBlur={() => setEngaged((c) => (c === track.index ? null : c))}
              className="group relative isolate flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-[6px] border border-line bg-ink-900 p-7 transition-colors duration-500 hover:border-line-strong lg:min-h-[34rem]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-fg-faint">{track.index}</span>
                  <span
                    aria-hidden
                    className="font-mono text-xl text-fg-faint transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    &#8599;
                  </span>
                </div>

                {/* object-top keeps the crop on the part of a page that
                    carries the brand, since every source is a wide capture
                    being shown in a shallower box. */}
                <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[4px] bg-void">
                  <Image
                    src={track.image}
                    alt={track.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 90vw, 86vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="mt-8">
                <h3 className="display-md font-semibold text-fg">{track.title}</h3>
                <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-fg-soft">
                  {track.blurb}
                </p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                  {track.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
