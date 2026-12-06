"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { categoryMeta } from "@/data/categories";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./featured-project-carousel.module.css";

const featured = projects.filter((project) => project.featured).slice(0, 3);
const ROTATION_MS = 6500;

type SlideState = {
  index: number;
  previous: number | null;
  direction: 1 | -1;
  transitionId: number;
};

export function FeaturedProjectCarousel() {
  const [slide, setSlide] = useState<SlideState>({
    index: 0,
    previous: null,
    direction: 1,
    transitionId: 0,
  });
  const [paused, setPaused] = useState(false);
  const project = featured[slide.index];
  const previousProject = slide.previous !== null ? featured[slide.previous] : null;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlide((current) => ({
        index: (current.index + 1) % featured.length,
        previous: current.index,
        direction: 1,
        transitionId: current.transitionId + 1,
      }));
    }, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, slide.transitionId]);

  const move = (direction: 1 | -1) => {
    setSlide((current) => ({
      index: (current.index + direction + featured.length) % featured.length,
      previous: current.index,
      direction,
      transitionId: current.transitionId + 1,
    }));
  };

  const goTo = (targetIndex: number) => {
    setSlide((current) => {
      if (targetIndex === current.index) return current;
      return {
        index: targetIndex,
        previous: current.index,
        direction: targetIndex > current.index ? 1 : -1,
        transitionId: current.transitionId + 1,
      };
    });
  };

  const enterClass =
    slide.previous === null
      ? ""
      : slide.direction === 1
        ? styles.enterFromRight
        : styles.enterFromLeft;

  const exitClass =
    slide.direction === 1 ? styles.exitToLeft : styles.exitToRight;

  return (
    <aside
      className={styles.carousel}
      aria-label="Featured projects"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className={styles.topline}>
        <span className="eyebrow">Selected work</span>
        <div className={styles.tabs} role="tablist" aria-label="Choose featured project">
          {featured.map((item, itemIndex) => {
            const isActive = itemIndex === slide.index;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => goTo(itemIndex)}
                aria-label={`Show ${item.title}`}
              >
                {isActive && (
                  <span
                    key={slide.transitionId}
                    className={`${styles.tabFill} ${paused ? styles.tabFillPaused : ""}`}
                    style={{ animationDuration: `${ROTATION_MS}ms` }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.previous}`}
        onClick={() => move(-1)}
        aria-label="Previous featured project"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 5 8 12 15 19" />
        </svg>
      </button>

      <div className={styles.visual}>
        {previousProject && (
          <div
            key={`out-${slide.transitionId}`}
            className={`${styles.slide} ${styles.slideOutgoing} ${exitClass}`}
            aria-hidden="true"
          >
            <ProjectVisual project={previousProject} variant="card" sizes="(min-width: 1024px) 44vw, 92vw" />
          </div>
        )}
        <div
          key={`in-${slide.transitionId}`}
          className={`${styles.slide} ${enterClass}`}
        >
          <Link href={`/projects/${project.slug}`} className={styles.imageLink} aria-label={`View ${project.title} case study`}>
            <ProjectVisual project={project} variant="card" priority={slide.index === 0} sizes="(min-width: 1024px) 44vw, 92vw" />
          </Link>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={() => move(1)}
        aria-label="Next featured project"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 5 16 12 9 19" />
        </svg>
      </button>

      <div className={styles.copy} key={`${project.slug}-copy`}>
        <p className={styles.category}>{categoryMeta[project.category].label}</p>
        <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
        <p className={styles.description}>{project.oneLiner}</p>
      </div>
    </aside>
  );
}
