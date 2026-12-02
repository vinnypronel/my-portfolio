"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DeafSharkIntro } from "./DeafSharkIntro";
import { ScenePeek, scenes } from "./Scenes";
import { ShowcaseLink } from "./ShowcaseLink";
import styles from "./work-experience.module.css";

gsap.registerPlugin(ScrollTrigger);

const exitHref = "/#work-showcase";
const objectMotion = {
  products: { yPercent: -7, scale: 1.035 },
  standard: { yPercent: -13, scale: 1.07 },
};

export function WorkExperience() {
  const root = useRef<HTMLDivElement>(null);
  const exit = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || event.repeat) return;
      event.preventDefault();
      exit.current?.click();
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  useLayoutEffect(() => {
    const experience = root.current;
    if (!experience) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference) and (min-height: 480px)", () => {
      experience.dataset.motion = "on";

      const stopVideos: Array<() => void> = [];
      const mobile = window.matchMedia("(max-width: 680px)");
      const chapters = experience.querySelectorAll<HTMLElement>("[data-scene]");
      chapters.forEach((chapter, index) => {
        const { id } = scenes[index];
        const stage = chapter.querySelector<HTMLElement>("[data-scene-stage]")!;
        const visual = stage.querySelector("[data-scene-visual]");
        const sceneMeta = stage.querySelector("[data-scene-meta]");
        const copy = stage.querySelector("[data-scene-copy]");
        const depth = stage.querySelector("[data-scene-depth]");
        const objects = stage.querySelectorAll<HTMLElement>("[data-scene-object]");
        const peek = stage.querySelector("[data-scene-peek]");
        const video = stage.querySelector<HTMLVideoElement>("[data-scene-video]");
        if (video) {
          let playbackTimer = 0;
          const pause = () => {
            window.clearTimeout(playbackTimer);
            video.pause();
          };
          stopVideos.push(() => {
            pause();
            delete video.dataset.playing;
          });
          ScrollTrigger.create({
            trigger: chapter,
            start: "top bottom",
            end: "bottom bottom",
            onToggle: ({ isActive }) => {
              if (!isActive) {
                pause();
                return;
              }
              playbackTimer = window.setTimeout(() => {
                const source = (mobile.matches && video.dataset.mobileSrc) || video.dataset.sceneVideo;
                if (source && video.getAttribute("src") !== source) video.src = source;
                void video.play().catch(() => { /* Keep the poster when playback is unavailable. */ });
              }, 120);
            },
          });
        }

        const local = gsap.timeline({
          scrollTrigger: {
            trigger: chapter,
            start: "top top",
            end: () => `+=${chapter.offsetHeight - stage.offsetHeight}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        if (depth) local.to(depth, { scale: 1.15, yPercent: -3, duration: 1, ease: "none" }, 0);
        if (copy) local.to(copy, { yPercent: -8, duration: 1, ease: "none" }, 0);
        objects.forEach((object) => {
          const name = object.dataset.sceneObject;
          const motion = name === "products" ? objectMotion.products : objectMotion.standard;
          local.to(object, { ...motion, duration: 1, ease: "power1.inOut" }, 0);
        });
        if (peek) local.fromTo(peek, { yPercent: 105 }, { yPercent: 0, duration: 0.22, ease: "power2.out" }, 0.16);

        // Anchor the arriving stage to the viewport while its chapter scrolls
        // into place. The dissolve runs to completion after the threshold;
        // stopping the wheel cannot leave two sites half revealed.
        const anchorStage = () => {
          gsap.set(stage, { y: -Math.max(0, chapter.getBoundingClientRect().top) });
        };
        gsap.set(stage, { autoAlpha: 0, pointerEvents: "none" });
        const entrance = gsap.timeline({ paused: true,
          onStart: () => gsap.set(stage, { pointerEvents: "auto" }),
          onReverseComplete: () => gsap.set(stage, { pointerEvents: "none" }),
        });
        entrance.to(stage, { autoAlpha: 1, duration: 0.48, ease: "power2.out" }, 0);
        if (index > 0) {
          const previousFrame = chapters[index - 1].querySelector<HTMLElement>(`.${styles.frame}`);
          if (previousFrame) entrance.to(previousFrame, {
            scale: 0.975,
            filter: "brightness(0.82)",
            transformOrigin: "center top",
            duration: 0.65,
            ease: "power2.out",
          }, 0);
        }
        // Each project's artwork determines its entrance, rather than using
        // the same shape wipe or page slide for the whole walkthrough.
        if (id === "deaf") {
          entrance.fromTo(visual, { y: 42, borderRadius: "30px 30px 0 0" },
            { y: 0, borderRadius: "0px", duration: 0.72, ease: "power3.out" }, 0);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.5, ease: "power2.out" }, 0.14);
        } else if (id === "aio") {
          entrance.fromTo(visual, { scale: 1.075, filter: "brightness(0.65)" },
            { scale: 1, filter: "brightness(1)", duration: 0.72, ease: "power3.out" }, 0);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, scale: 1.09 },
            { autoAlpha: 1, scale: 1, stagger: 0.045, duration: 0.55, ease: "power3.out" }, 0.07);
        } else if (id === "wicys") {
          entrance.fromTo(visual, { x: 54, scale: 1.025 },
            { x: 0, scale: 1, duration: 0.78, ease: "power2.out" }, 0);
          if (depth) entrance.fromTo(depth, { x: -45 }, { x: 0, duration: 0.85, ease: "power2.out" }, 0);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, x: 56 },
            { autoAlpha: 1, x: 0, stagger: 0.08, duration: 0.54, ease: "power3.out" }, 0.16);
        } else if (id === "tedi") {
          entrance.fromTo(visual, { rotation: -1.6, scale: 1.045 },
            { rotation: 0, scale: 1, duration: 0.8, ease: "power3.out" }, 0);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, y: 50 },
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.56, ease: "power2.out" }, 0.15);
        } else if (id === "adzio") {
          entrance.fromTo(visual, { scale: 0.94, y: -25, borderRadius: "24px" },
            { scale: 1, y: 0, borderRadius: "0px", duration: 0.72, ease: "power3.out" }, 0);
          const reel = stage.querySelector(`.${styles.adzioReel}`);
          if (reel) entrance.fromTo(reel, { autoAlpha: 0, x: 100, rotation: 2 },
            { autoAlpha: 1, x: 0, rotation: 0, duration: 0.64, ease: "power3.out" }, 0.14);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, x: -46 },
            { autoAlpha: 1, x: 0, stagger: 0.04, duration: 0.56, ease: "power2.out" }, 0.14);
        } else if (id === "days") {
          entrance.fromTo(visual, { y: 32, scale: 0.97, filter: "brightness(1.2)" },
            { y: 0, scale: 1, filter: "brightness(1)", duration: 0.82, ease: "power2.out" }, 0);
          if (copy) entrance.fromTo(copy.children, { autoAlpha: 0, scale: 0.88, y: 18 },
            { autoAlpha: 1, scale: 1, y: 0, stagger: 0.08, duration: 0.56, ease: "back.out(1.25)" }, 0.16);
        }
        if (sceneMeta) entrance.fromTo(sceneMeta, {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          ease: "power2.out",
        }, 0.23);
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 76%",
          end: "top top",
          invalidateOnRefresh: true,
          onEnter: () => { anchorStage(); entrance.play(); },
          onUpdate: anchorStage,
          onLeave: () => gsap.set(stage, { y: 0 }),
          onEnterBack: anchorStage,
          onLeaveBack: () => entrance.reverse(),
          onRefresh: (self) => {
            if (self.scroll() >= self.end && entrance.progress() === 0) entrance.progress(1);
          },
        });
      });

      const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        cancelAnimationFrame(refresh);
        stopVideos.forEach((stop) => stop());
        delete experience.dataset.motion;
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={root} className={styles.experience} data-work-experience data-stack-skip>
      <h1 className="sr-only">Production work, end to end</h1>
      <Link ref={exit} href={exitHref} className={styles.exit} aria-label="Exit the experience" prefetch={false}>
        <span className={styles.exitShadow} aria-hidden="true" />
        <span className={styles.exitEdge} aria-hidden="true" />
        <span className={styles.exitFront}>Exit</span>
      </Link>

      <div className={styles.introStack} data-intro-stack><DeafSharkIntro /></div>

      {scenes.map(({ id, project, role, contribution, Hero, peek }, index) => (
        <section
          key={id}
          id={index === 0 ? "showcase-scenes" : undefined}
          tabIndex={index === 0 ? -1 : undefined}
          className={`${styles.chapter} ${styles[id]}`}
          aria-label={project}
          data-scene={id}
          style={{ zIndex: index + 1 }}
        >
          <div className={styles.stage} data-scene-stage>
            <div className={styles.frame}>
              <div className={styles.sceneVisual} data-scene-visual>
                <div className={styles.hero}>
                  <Hero />
                </div>
                <div className={styles.sceneIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
                </div>
                {index === 0 && <p className={styles.scrollCue}>Scroll to explore <span aria-hidden="true">↓</span></p>}
                <div className={styles.sceneMeta} data-scene-meta>
                  <div className={styles.creditIdentity}>
                    {id === "tedi" ? (
                      <span className={`${styles.creditIcon} ${styles.creditTediLogo}`} aria-hidden="true" />
                    ) : (
                      <img
                        src={`/work-experience/${id}-${id === "aio" || id === "days" ? "logo" : "icon"}.webp`}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                        decoding="async"
                        className={`${styles.creditIcon}${id === "aio" ? ` ${styles.creditAioLogo}` : ""}${id === "days" ? ` ${styles.creditDaysLogo}` : ""}`}
                      />
                    )}
                    <div><strong>{project}</strong><span>{role}</span></div>
                  </div>
                  <p>{contribution}</p>
                </div>
                <ScenePeek peek={peek} />
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className={styles.outro}>
        <h2>Six sites, out there doing the work.</h2>
        <ShowcaseLink href={exitHref} tone="dark">Back to the portfolio</ShowcaseLink>
      </div>
    </div>
  );
}
