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
const transitionStart = 0.74;
const creditHandoff = 0.48;
const creditTravel = 24;
const masks = {
  aio: ["circle(0% at 68% 30%)", "circle(125% at 68% 30%)"],
  wicys: ["polygon(0% 70%, 0% 100%, 0% 100%, 0% 100%)", "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"],
  tedi: ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"],
  adzio: ["polygon(100% 0%, 100% 0%, 100% 35%, 100% 35%)", "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"],
  days: ["inset(0% 0% 100% 0% round 64px)", "inset(0% 0% 0% 0% round 0px)"],
};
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
        const credits = stage.querySelector("[data-scene-credits]");
        const creditCopy = stage.querySelector("[data-scene-credit-copy]");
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

        if (id === "deaf") {
          gsap.fromTo(visual, { borderRadius: "48px 48px 0 0" }, {
            borderRadius: "0px 0px 0 0", ease: "none",
            scrollTrigger: { trigger: chapter, start: "top bottom", end: "top top", scrub: true },
          });
        } else {
          const [from, to] = masks[id];
          const transition = gsap.timeline({
            scrollTrigger: {
              trigger: chapter,
              start: `top ${transitionStart * 100}%`,
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          // Align both stages with the viewport while the incoming mask opens.
          transition.fromTo(stage, { y: () => -document.documentElement.clientHeight * transitionStart }, { y: 0, ease: "none", duration: 1 }, 0);
          transition.fromTo(visual, { clipPath: from }, { clipPath: to, ease: "power1.inOut", duration: 1 }, 0);

          // Slide out the departing row’s children so arrival and departure never animate the same element.
          const departingCopy = chapters[index - 1].querySelector("[data-scene-credit-copy]");
          if (departingCopy) {
            transition.to(departingCopy.children, {
              autoAlpha: 0,
              y: -creditTravel,
              duration: 0.25,
              ease: "power1.in",
            }, creditHandoff - 0.25);
          }
          transition.fromTo(credits, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, creditHandoff);
          transition.fromTo(creditCopy, { autoAlpha: 0, y: creditTravel }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.28,
            ease: "power2.out",
          }, creditHandoff);
        }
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
                <ScenePeek peek={peek} />
              </div>
              <div className={styles.credits} data-scene-credits>
                <div className={styles.creditCopy} data-scene-credit-copy>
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
                    <p><strong>{project}</strong><span>{role}</span></p>
                  </div>
                  <p>{contribution}</p>
                </div>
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
