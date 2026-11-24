"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DeafSharkCarousel } from "./DeafSharkCarousel";
import { ShowcaseLink } from "./ShowcaseLink";
import { returnToPortfolio } from "./return-to-portfolio";
import { getLenis } from "@/lib/lenis";
import {
  createDeafSharkFootage,
  deafSharkFootage,
  takeDeafSharkFootage,
} from "./deaf-shark-footage";
import styles from "./deaf-shark-intro.module.css";

export function DeafSharkIntro({ opening = false }: { opening?: boolean }) {
  const router = useRouter();
  const hero = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const footage = useRef<HTMLVideoElement | undefined>(undefined);

  useEffect(() => {
    if (opening || !media.current || !hero.current) return;
    const container = media.current;
    const visual = hero.current;
    const stack = visual.closest<HTMLElement>("[data-intro-stack]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    footage.current ??= takeDeafSharkFootage();
    let trigger: ScrollTrigger | undefined;
    let frame = 0;
    let progress = 0;

    const seek = () => {
      frame = 0;
      const video = footage.current;
      if (!video || video.readyState < HTMLMediaElement.HAVE_METADATA || !Number.isFinite(video.duration)) return;
      video.currentTime = Math.min(progress * video.duration, Math.max(0, video.duration - 0.04));
      video.dataset.playing = "true";
    };

    const scheduleSeek = (nextProgress: number) => {
      progress = nextProgress;
      if (!frame) frame = requestAnimationFrame(seek);
    };

    const setup = () => {
      trigger?.kill();
      trigger = undefined;
      cancelAnimationFrame(frame);
      frame = 0;

      if (motion.matches || !stack) {
        footage.current?.pause();
        footage.current?.remove();
        return;
      }

      const video = footage.current ??= createDeafSharkFootage();
      video.pause();
      video.loop = false;
      video.preload = "auto";
      if (video.parentNode !== container) container.append(video);
      video.addEventListener("loadedmetadata", seek, { once: true });

      trigger = ScrollTrigger.create({
        trigger: stack,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: ({ progress: nextProgress }) => scheduleSeek(nextProgress),
      });
      scheduleSeek(trigger.progress);
    };

    setup();
    motion.addEventListener("change", setup);
    return () => {
      trigger?.kill();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", setup);
      footage.current?.removeEventListener("loadedmetadata", seek);
      footage.current?.pause();
      footage.current?.remove();
    };
  }, [opening]);

  function scrollToShowcase(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = getLenis();
    const firstScene = document.getElementById("showcase-scenes");
    if (!lenis || !firstScene) return;

    const link = event.currentTarget;
    event.preventDefault();
    if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
    lenis.scrollTo(firstScene, {
      duration: 0.8,
      onComplete: () => { if (document.activeElement === link) firstScene.focus({ preventScroll: true }); },
    });
  }

  return (
    <section className={styles.intro} aria-label="Deaf Shark Coffee storefront">
      <header className={styles.masthead} data-intro-header>
        <div className={styles.mastheadStart}>
          <ShowcaseLink
            className={styles.back}
            href="/#work-showcase"
            ariaLabel="Back to the portfolio"
            tone="dark"
            compact
            icon="back"
            prefetch
            onNavigate={(event) => {
              const intro = hero.current?.closest("section");
              if (!intro || !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              event.preventDefault();
              void returnToPortfolio(intro, () => router.push("/#work-showcase", { scroll: false }));
            }}
          >Back</ShowcaseLink>
          <div className={styles.brand}>
            <img src="/work-experience/deaf-icon.webp" width={96} height={65} alt="" />
            <span>Deaf Shark Coffee</span>
          </div>
        </div>
        <a className={styles.visit} href="https://deafsharkcoffee.com">Visit the storefront <span aria-hidden="true">↗</span></a>
      </header>

      <div className={styles.hero} ref={hero}>
        <div className={styles.media} ref={media} data-intro-media aria-hidden="true">
          <img src={`${deafSharkFootage}.webp`} alt="" width={1248} height={810} />
        </div>
        <div className={styles.shade} data-intro-shade aria-hidden="true" />
        <div className={styles.copy} data-intro-copy>
          <h2>
            <span data-intro-line>Coffee from</span>
            <span data-intro-line>El Salvador,</span>
            <em data-intro-line>Roasted in Union</em>
          </h2>
          <div className={styles.actions} data-intro-line>
            <a className={styles.proceed} href="#showcase-scenes" onClick={scrollToShowcase}>
              Scroll to explore <span aria-hidden="true">↓</span>
            </a>
            <a className={styles.viewSite} href="https://deafsharkcoffee.com" target="_blank" rel="noreferrer">
              View site <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <DeafSharkCarousel active={!opening} />
    </section>
  );
}
