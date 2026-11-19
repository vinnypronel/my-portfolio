"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AmbientVideo } from "@/components/video/AmbientVideo";
import styles from "./about-timeline.module.css";

export type Milestone = {
  when: string;
  title: string;
  what: string;
} & (
  | {
      image: {
        src: string;
        alt: string;
        contain?: boolean;
        logo?: { src: string; width: number; height: number };
      };
      video?: string;
    }
  | { graphic: "computer" | "storefront" | "graduation" }
);

function MilestoneArt({ milestone, active }: { milestone: Milestone; active: boolean }) {
  if ("image" in milestone) {
    const { src, alt, contain, logo } = milestone.image;
    return (
      <>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 42vw, (min-width: 640px) 80vw, 90vw"
          className={contain ? styles.contained : styles.photo}
        />
        {logo && (
          <Image
            {...logo}
            alt=""
            sizes="(min-width: 671px) 15vw, 28vw"
            className={styles.photoLogo}
          />
        )}
        {active && milestone.video && (
          <AmbientVideo
            src={milestone.video}
            poster={src}
            className="absolute inset-0"
          />
        )}
      </>
    );
  }

  return (
    <div className={styles[milestone.graphic]} aria-hidden="true">
      {milestone.graphic === "computer" && (
        <div><span>My first PC</span><strong>$250</strong></div>
      )}
      {milestone.graphic === "storefront" && (
        <div className={styles.codeWindow}>
          <div className={styles.codeTab}>index.html</div>
          <div className={styles.codeBody}>
            <span>&lt;main&gt;</span>
            <span className={styles.codeIndent}>&lt;h1&gt;<b>Storefront</b>&lt;/h1&gt;</span>
            <span>&lt;/main&gt;</span>
          </div>
        </div>
      )}
      {milestone.graphic === "graduation" && <strong>B.S. <span>→</span> M.S.</strong>}
    </div>
  );
}

export function AboutTimeline({ milestones }: { milestones: readonly Milestone[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown": next = (active + 1) % milestones.length; break;
      case "ArrowLeft":
      case "ArrowUp": next = (active + milestones.length - 1) % milestones.length; break;
      case "Home": next = 0; break;
      case "End": next = milestones.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  }

  function onDisplayPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const display = event.currentTarget;
    const bounds = display.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    display.style.setProperty("--display-x", `${-y * 7}deg`);
    display.style.setProperty("--display-y", `${x * 7}deg`);
  }

  function onDisplayPointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--display-x");
    event.currentTarget.style.removeProperty("--display-y");
  }

  return (
    <section aria-labelledby={`${id}-title`} className={styles.timeline}>
      <h2 id={`${id}-title`} className={styles.heading}>From a $250 PC to <em>production.</em></h2>

      <div className={styles.interactive}>
        <div className={styles.rail} role="tablist" aria-label="Timeline milestones" onKeyDown={onTabKeyDown}>
          {milestones.map(({ when }, index) => (
            <button
              key={when}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              {when}
            </button>
          ))}
        </div>

        {milestones.map((milestone, index) => (
          <div
            key={milestone.when}
            className={styles.panel}
            id={`${id}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            tabIndex={0}
            hidden={index !== active}
          >
            <div className={styles.display} onPointerMove={onDisplayPointerMove} onPointerLeave={onDisplayPointerLeave}>
              <div className={styles.bezel}>
                <div className={styles.screen}>
                  <MilestoneArt milestone={milestone} active={index === active} />
                </div>
              </div>
            </div>
            <div className={styles.story}>
              <p className={styles.eyebrow}>{milestone.when}</p>
              <h3>{milestone.title}</h3>
              <p className={styles.detail}>{milestone.what}</p>
            </div>
          </div>
        ))}
      </div>

      <noscript>
        <style>{`.${styles.interactive}{display:none}`}</style>
        <ol className={styles.fallback}>
          {milestones.map(({ when, title, what }) => (
            <li key={when}><h3>{when} · {title}</h3><p>{what}</p></li>
          ))}
        </ol>
      </noscript>
    </section>
  );
}
