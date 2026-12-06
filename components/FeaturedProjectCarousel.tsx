"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { categoryMeta } from "@/data/categories";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./featured-project-carousel.module.css";

const featured = projects.filter((project) => project.featured).slice(0, 3);
const ROTATION_MS = 6500;

export function FeaturedProjectCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const project = featured[index];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % featured.length), ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: 1 | -1) => {
    setIndex((current) => (current + direction + featured.length) % featured.length);
  };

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
        <span className={styles.counter}>{String(index + 1).padStart(2, "0")} / 03</span>
      </div>

      <div className={styles.visual} key={project.slug}>
        <Link href={`/projects/${project.slug}`} className={styles.imageLink} aria-label={`View ${project.title} case study`}>
          <ProjectVisual project={project} variant="card" priority={index === 0} sizes="(min-width: 1024px) 44vw, 92vw" />
        </Link>
        <button type="button" className={`${styles.arrow} ${styles.previous}`} onClick={() => move(-1)} aria-label="Previous featured project">
          <span aria-hidden="true">←</span>
        </button>
        <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => move(1)} aria-label="Next featured project">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className={styles.copy} key={`${project.slug}-copy`}>
        <p className={styles.category}>{categoryMeta[project.category].label}</p>
        <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
        <p className={styles.description}>{project.oneLiner}</p>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <span className={paused ? styles.progressPaused : ""} style={{ animationDuration: `${ROTATION_MS}ms` }} />
      </div>

      <div className={styles.dots} aria-label="Choose featured project">
        {featured.map((item, itemIndex) => (
          <button key={item.slug} type="button" onClick={() => setIndex(itemIndex)} aria-label={`Show ${item.title}`} aria-current={itemIndex === index ? "true" : undefined}>
            <span className={itemIndex === index ? styles.dotActive : ""} />
          </button>
        ))}
      </div>
    </aside>
  );
}
