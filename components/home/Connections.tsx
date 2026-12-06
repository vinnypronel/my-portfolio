"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import styles from "./connections-carousel.module.css";

type Mark = {
  name: string;
  role: string;
  image: string;
  href: string;
  treatment?: "nextgen" | "tedi" | "kean" | "aio";
  wide?: boolean;
};

// The work people can visit and the research behind it lead the section.
const featured: Mark[] = [
  { name: "Deaf Shark Coffee", role: "Ordering and accounts", image: "/work-experience/deaf-logo.webp", href: "/projects/deaf-shark-coffee" },
  { name: "AIO Training", role: "Booking and payments", image: "/work-experience/aio-logo.webp", href: "/projects/aio-training", treatment: "aio" },
  { name: "WiCyS Kean", role: "Chapter website", image: "/work-experience/wicys-logo.webp", href: "/projects/wicys-kean-website" },
  { name: "Tedi’s Hair Studio", role: "Site and booking path", image: "/work-experience/tedi-logo-alpha.webp", href: "/projects/tedis-hair-studio" },
  { name: "Adzio", role: "Agency site", image: "/work-experience/adzio-logo.webp", href: "/projects/adzio" },
  { name: "Day’s Ice Cream", role: "Site and editing mode", image: "/work-experience/days-logo.webp", href: "/projects/days-ice-cream" },
  { name: "UR2PhD", role: "Research and REU fellow", image: "/about/education/ur2phd.png", href: "/research#debate-coach" },
];

const supporting: Mark[] = [
  { name: "CRA", role: "UR2PhD program", image: "/affiliations/cra.png", href: "https://cra.org/" },
  { name: "GMiS", role: "Research poster presenter", image: "/affiliations/gmis.png", href: "/research#jobs-vs-wages" },
  { name: "NextGen Cyber", role: "Kean student community", image: "/affiliations/nextgen-cyber.png", href: "https://dannyg26.github.io/nextgen-cyber/", treatment: "nextgen" },
  { name: "FigBuild 2026", role: "Figma community event", image: "/affiliations/figbuild-2026.png", href: "https://www.figma.com/", wide: true },
  { name: "CodePath", role: "TIP103 interview prep", image: "/about/education/codepath.png", href: "/about" },
  { name: "Code Samurai", role: "Peer mentor and tutor", image: "/about/code-samurai-horizontal.png", href: "/about", wide: true },
  { name: "Kean University", role: "Computer science", image: "/about/education/kean.png", href: "/about", treatment: "kean" },
];

const logoTreatment: Record<NonNullable<Mark["treatment"]>, string> = {
  nextgen: "[filter:url(#nextgen-logo-cutout)]",
  tedi: "invert mix-blend-multiply",
  kean: "brightness-0",
  aio: "[filter:drop-shadow(0_1px_1px_rgb(28_27_25/0.8))]",
};

function LogoSequence({ marks, duplicate }: { marks: Mark[]; duplicate?: boolean }) {
  return (
    <ul className={styles.sequence} aria-hidden={duplicate || undefined}>
      {marks.map((mark) => {
        const content = (
          <>
            <span className={`${styles.logoArt} ${mark.wide ? styles.wide : ""}`}>
              <Image
                src={mark.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 150px, 110px"
                className={`${styles.image} ${mark.treatment ? logoTreatment[mark.treatment] : ""}`}
              />
            </span>
            <span className={styles.name}>{mark.name}</span>
            <span className={styles.role}>{mark.role}</span>
          </>
        );
        return (
          <li key={mark.name} className={styles.slide}>
            {mark.href.startsWith("/") ? (
              <Link href={mark.href} tabIndex={duplicate ? -1 : undefined} className={styles.link}>{content}</Link>
            ) : (
              <a href={mark.href} target="_blank" rel="noopener noreferrer" tabIndex={duplicate ? -1 : undefined} className={styles.link}>{content}</a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function LogoRow({ marks, narrower = false }: { marks: Mark[]; narrower?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const windowElement = viewport.current;
    const moving = track.current;
    const original = sequence.current;
    if (!windowElement || !moving || !original) return;

    let lastWidth = 0;
    const measure = () => {
      const width = original.getBoundingClientRect().width;
      if (!width || width === lastWidth) return;
      lastWidth = width;
      moving.style.setProperty("--carousel-shift", `${width}px`);
      moving.style.setProperty("--carousel-duration", `${width / (narrower ? 52 : 62)}s`);
      moving.dataset.ready = "true";
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(windowElement);
    resize.observe(original);

    let intersecting = false;
    const updatePause = () => {
      moving.dataset.paused = String(!intersecting || document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      updatePause();
    }, { threshold: 0.05 });
    observer.observe(windowElement);
    document.addEventListener("visibilitychange", updatePause);
    return () => {
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePause);
    };
  }, [narrower]);

  return (
    <div
      ref={viewport}
      className={`${styles.viewport} ${narrower ? styles.narrower : ""}`}
      role="group"
      aria-label={narrower ? "Programs and community logos" : "Work and research logos"}
    >
      <div ref={track} className={`${styles.track} ${narrower ? styles.right : styles.left}`} data-paused="true">
        <div ref={(node) => { sequence.current = node?.firstElementChild as HTMLUListElement | null; }} className={styles.group}>
          <LogoSequence marks={marks} />
        </div>
        <div className={styles.group}>
          <LogoSequence marks={marks} duplicate />
        </div>
      </div>
    </div>
  );
}

/* The bottom margin is the pin: the card stays stuck while you scroll through
   it, so the next section only starts rising once you are past that point. */
export function Connections() {
  return (
    <section
      aria-labelledby="connections-title"
      className="flex min-h-svh w-full items-center py-24 sm:py-28"
    >
      <div className="container-site w-full">
        <h2 id="connections-title" className="display-lg max-w-none font-semibold text-fg lg:whitespace-nowrap">
          The communities and clients behind the work.
        </h2>
        <p className="prose-measure mt-3 max-w-none lg:whitespace-nowrap">
          <span className="ink-serif">Research communities</span> I have learned from, and the{" "}
          <span className="ink-strong">businesses and teams</span> that use{" "}
          <span className="ink-chroma">what I build</span>.
        </p>
        {/* Extract the bright lettering from the supplied NextGen square,
            keeping its original shapes while dropping the baked-in gradient. */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="nextgen-logo-cutout" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.5  1.8 1.8 1.8 0 -3.9" />
          </filter>
        </svg>
        <div className="mt-8 flex flex-col gap-8 sm:mt-10 sm:gap-10">
          <LogoRow marks={featured} />
          <LogoRow marks={supporting} narrower />
        </div>
      </div>
    </section>
  );
}
