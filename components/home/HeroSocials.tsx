"use client";

import { createPortal } from "react-dom";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Grand_Hotel, Mona_Sans, Source_Sans_3 } from "next/font/google";
import { SocialIcon, type SocialKey } from "@/components/SocialLinks";
import { site } from "@/data/site";

/* Each label is set in the destination's own typeface.
   - Mona Sans is GitHub's, released by them under the OFL.
   - Source Sans 3 is LinkedIn's longtime brand face.
   - PLACEHOLDER: Instagram's logotype font is proprietary and cannot be
     licensed for a site like this. Grand Hotel is the usual free stand-in,
     close in spirit but not the real letterforms. Swap it only if you ever
     license the original.
   preload is off on all three: these only paint on hover, so they have no
   business competing with the hero image for the first screen. */
const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: "700",
  preload: false,
});
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: "600",
  preload: false,
});
const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

type Brand = {
  key: SocialKey;
  label: string;
  /** The destination's own colour, used for the glyph and the word on hover. */
  color: string;
  font: string;
  /** Script faces sit small for their point size, so each one is tuned. */
  size: string;
};

/**
 * The three profiles a hiring manager actually opens, in the order they tend
 * to matter: the code, the professional record, then the practice.
 */
const BRANDS: Brand[] = [
  {
    key: "github",
    label: "GitHub",
    color: "#1f2328",
    font: monaSans.className,
    size: "text-[1.6rem] tracking-[-0.01em] xl:text-[1.85rem]",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    color: "#0a66c2",
    font: sourceSans.className,
    size: "text-[1.6rem] tracking-[-0.015em] xl:text-[1.85rem]",
  },
  {
    key: "instagram",
    label: "Instagram",
    color: "#833ab4",
    font: grandHotel.className,
    size: "text-[1.9rem] xl:text-[2.2rem]",
  },
];

/**
 * Hero social column. Hovering a mark pulls the destination's name out beside
 * it, set in that site's own face and colour, while the glyph lifts.
 *
 * The word is absolutely positioned so revealing it never moves the column,
 * and it is aria-hidden because the link's own label already announces it.
 * Below xl the gap beside the portrait is narrower than the longest word
 * ("Instagram"), so the label is held back there and the glyph animation
 * carries the hover on its own.
 */
export function HeroSocials() {
  const [mounted, setMounted] = useState(false);
  const source = useRef<HTMLUListElement>(null);
  const flightLayer = useRef<HTMLDivElement>(null);
  const flying = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!mounted || !source.current) return;
    const originals = Array.from(source.current.querySelectorAll<HTMLAnchorElement>("a[data-brand]"));
    const targets = BRANDS.map(({ key }) => document.querySelector<HTMLElement>(`[data-social-target="${key}"]`));
    const nextSection = source.current.closest("section")?.nextElementSibling;
    if (targets.some((target) => !target) || !(nextSection instanceof HTMLElement)) return;

    let frame = 0;
    let initialized = false;
    let lastScrollY = window.scrollY;
    let lastUpdateTime = performance.now();
    const docked = BRANDS.map(() => false);
    const animations: (Animation | null)[] = BRANDS.map(() => null);
    const update = () => {
      frame = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const nextTop = nextSection.getBoundingClientRect().top;
      const now = performance.now();
      const deltaY = window.scrollY - lastScrollY;
      const downSpeed = Math.max(0, deltaY / Math.max(1, now - lastUpdateTime));
      lastScrollY = window.scrollY;
      lastUpdateTime = now;
      // Even a jump across the boundary cannot paint a flying link on top of
      // the incoming card. The speed adjustment below usually gets it home
      // before this clip is needed.
      if (flightLayer.current) {
        const headerBottom = document.querySelector<HTMLElement>("[data-site-header]")?.getBoundingClientRect().bottom ?? 0;
        const visibleBottom = Math.max(headerBottom, nextTop);
        const covered = Math.max(0, window.innerHeight - Math.max(0, visibleBottom));
        flightLayer.current.style.clipPath = `inset(0 0 ${covered}px 0)`;
      }
      originals.forEach((original, index) => {
        const link = flying.current[index];
        const target = targets[index];
        if (!link || !target) return;
        const from = original.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        const glyph = original.querySelector("svg")?.getBoundingClientRect();
        if (!from.width || !glyph?.width) return;

        // A faster scroll gets a longer lead and a shorter flight. Once a
        // flight starts, keep it headed to the dock until scrolling reverses.
        const lead = Math.min(160, downSpeed * 160);
        const shouldDock = (docked[index] && deltaY >= 0) || nextTop <= glyph.bottom + 24 + lead;
        const dockScale = to.width / glyph.width;
        const dockX = to.left + (to.width - from.width * dockScale) / 2;
        const dockY = to.top + (to.height - from.height * dockScale) / 2;
        const nextTransform = shouldDock
          ? `translate3d(${dockX}px, ${dockY}px, 0) scale(${dockScale})`
          : `translate3d(${from.left}px, ${from.top}px, 0) scale(1)`;

        link.style.width = `${from.width}px`;
        link.style.height = `${from.height}px`;
        link.style.visibility = "visible";
        if (!initialized || reduced) {
          animations[index]?.cancel();
          animations[index] = null;
          link.style.transform = nextTransform;
        } else if (shouldDock !== docked[index]) {
          const currentTransform = getComputedStyle(link).transform;
          animations[index]?.cancel();
          link.style.transform = nextTransform;
          const gap = Math.max(0, nextTop - from.bottom);
          const duration = shouldDock
            ? Math.min(700, Math.max(40, gap / Math.max(downSpeed, 0.05)))
            : 500;
          const animation = link.animate(
            [{ transform: currentTransform }, { transform: nextTransform }],
            { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          animations[index] = animation;
          animation.onfinish = () => { if (animations[index] === animation) animations[index] = null; };
        } else if (!animations[index]) {
          link.style.transform = nextTransform;
        }
        if (shouldDock && animations[index] && nextTop <= link.getBoundingClientRect().bottom + 2) {
          animations[index]?.finish();
        }
        docked[index] = shouldDock;
        link.toggleAttribute("data-docked", shouldDock);
      });
      initialized = true;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(source.current);
    observer.observe(nextSection);
    targets.forEach((target) => target && observer.observe(target));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      animations.forEach((animation) => animation?.cancel());
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mounted]);

  return (
    <>
      {/* The gradient the Instagram mark is actually drawn in. It lives in
          its own zero-size svg because an SVG paint server has to exist in
          the document before `fill: url(#id)` can reference it. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="25%" stopColor="#fa7e1e" />
            <stop offset="55%" stopColor="#d62976" />
            <stop offset="80%" stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      </svg>
      <ul ref={source} className="flex items-center gap-8 lg:flex-col lg:items-start lg:gap-11 xl:-translate-x-20">
        {BRANDS.map((brand) => (
          <li key={brand.key} className="relative">
            <a
              href={site.socials[brand.key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${brand.label} (opens in a new tab)`}
              data-brand={brand.key}
              className="social-link -m-2.5 block p-2.5 text-fg-soft"
              aria-hidden={mounted}
              tabIndex={mounted ? -1 : undefined}
              data-social-source=""
              style={{ "--brand": brand.color } as React.CSSProperties}
            >
              <SocialIcon
                name={brand.key}
                className="social-glyph size-9 lg:size-12 xl:size-14"
              />
              <span
                aria-hidden
                className={`social-word hidden xl:block ${brand.font} ${brand.size}`}
              >
                {brand.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
      {mounted && createPortal(
        <div ref={flightLayer} className="pointer-events-none fixed inset-0 z-[61]">
        {BRANDS.map((brand, index) => (
          <a
            key={brand.key}
            ref={(element) => { flying.current[index] = element; }}
            href={site.socials[brand.key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${brand.label} (opens in a new tab)`}
            data-brand={brand.key}
            className="social-link social-flight pointer-events-auto fixed top-0 left-0 block p-2.5 text-fg-soft"
            style={{ "--brand": brand.color, visibility: "hidden" } as React.CSSProperties}
          >
            <SocialIcon name={brand.key} className="social-glyph size-9 lg:size-12 xl:size-14" />
            <span aria-hidden className={`social-word hidden xl:block ${brand.font} ${brand.size}`}>
              {brand.label}
            </span>
          </a>
        ))}
        </div>,
        document.body
      )}
    </>
  );
}
