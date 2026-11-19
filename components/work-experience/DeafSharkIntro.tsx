"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { ShowcaseLink } from "./ShowcaseLink";
import { returnToPortfolio } from "./return-to-portfolio";
import { getLenis } from "@/lib/lenis";
import {
  createDeafSharkFootage,
  deafSharkFootage,
  playDeafSharkFootage,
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
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    footage.current ??= takeDeafSharkFootage();
    let visible = false;

    function update() {
      if (motion.matches || !visible) {
        footage.current?.pause();
        if (motion.matches) footage.current?.remove();
        return;
      }
      const video = footage.current ??= createDeafSharkFootage();
      if (video.parentNode !== container) container.append(video);
      playDeafSharkFootage(video);
    }

    if (footage.current && !motion.matches) container.append(footage.current);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.02;
      update();
    }, { threshold: 0.02 });
    observer.observe(visual);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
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
          <a className={styles.proceed} href="#showcase-scenes" onClick={scrollToShowcase} data-intro-line>
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <figure className={styles.menu} data-intro-menu>
        <p className={styles.category}>Sandwiches</p>
        <div className={styles.product} data-intro-product>
          <img
            src="/work-experience/deaf-pesto.webp"
            alt="Deaf Shark Coffee’s chicken pesto sandwich"
            width={460}
            height={460}
          />
        </div>
        <figcaption className={styles.productName}>Chicken Pesto</figcaption>
      </figure>
    </section>
  );
}
