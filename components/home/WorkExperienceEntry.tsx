"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ExperienceEntrance } from "@/components/work-experience/ExperienceEntrance";
import { ShowcaseLink } from "@/components/work-experience/ShowcaseLink";
import { deafSharkFootage } from "@/components/work-experience/deaf-shark-footage";
import styles from "./work-experience-entry.module.css";

const experienceHref = "/work-experience";

export function WorkExperienceEntry() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const entry = useRef<HTMLAnchorElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const [origin, setOrigin] = useState<DOMRect>();
  const navigate = useCallback(() => router.push(experienceHref), [router]);
  const dismiss = useCallback(() => setOrigin(undefined), []);

  useEffect(() => {
    if (window.location.hash === "#work-showcase") {
      entry.current?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const headerHeight = parseFloat(getComputedStyle(element).getPropertyValue("--stack-header-h")) || 0;
      const docked = element.getBoundingClientRect().top <= headerHeight + 1;
      if (element.hasAttribute("data-docked") !== docked) {
        element.toggleAttribute("data-docked", docked);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function playPreview(event: PointerEvent<HTMLElement>) {
    const video = preview.current;
    if (!video || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!video.hasAttribute("src")) video.src = `${deafSharkFootage}.mp4`;
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) video.currentTime = 0;
    void video.play().catch(() => { /* The still remains visible when playback is unavailable. */ });
  }

  function stopPreview() {
    const video = preview.current;
    if (!video) return;
    video.pause();
    delete video.dataset.playing;
  }

  function enterExperience(event: { preventDefault: () => void }) {
    const bounds = screen.current?.getBoundingClientRect();
    if (!bounds?.width || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    setOrigin((current) => current ?? bounds);
  }

  return (
    <section ref={section} id="work-showcase" aria-labelledby="work-showcase-title" className={styles.section}>
      <div className="container-site">
        <div className={styles.layout}>
          <div className={styles.copy}>
            <h2 id="work-showcase-title" className={styles.title}>
              Production work, <em>end to end.</em>
            </h2>
            <p className={styles.description}>
              Six client sites, up close.
              <br />
              Each one running every day.
            </p>
            <ShowcaseLink
              ref={entry}
              href={experienceHref}
              className={styles.enter}
              tone="accent"
              prefetch
              onNavigate={enterExperience}
            >
              Start the walkthrough
            </ShowcaseLink>
          </div>

          <figure className={styles.figure} onPointerEnter={playPreview} onPointerLeave={stopPreview}>
            <div ref={screen} className={styles.screen} data-showcase-frame>
              <img
                src={`${deafSharkFootage}.webp`}
                width={1248}
                height={810}
                loading="lazy"
                decoding="async"
                alt="A hand holding an iced Deaf Shark Coffee cup"
              />
              <video
                ref={preview}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                disablePictureInPicture
                onPlaying={(event) => { event.currentTarget.dataset.playing = "true"; }}
              />
            </div>
            <figcaption className={styles.caption}>
              <span>Deaf Shark Coffee</span>
            </figcaption>
          </figure>
        </div>
      </div>
      {origin && <ExperienceEntrance origin={origin} navigate={navigate} dismiss={dismiss} />}
    </section>
  );
}
