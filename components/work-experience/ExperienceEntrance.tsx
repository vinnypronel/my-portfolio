"use client";

import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { getLenis } from "@/lib/lenis";
import { DeafSharkIntro } from "./DeafSharkIntro";
import { createDeafSharkFootage, passDeafSharkFootage, playDeafSharkFootage } from "./deaf-shark-footage";
import styles from "./deaf-shark-intro.module.css";

export function ExperienceEntrance({ origin, navigate, dismiss }: {
  origin: DOMRect;
  navigate: () => void;
  dismiss: () => void;
}) {
  const overlay = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const layer = overlay.current;
    const media = layer?.querySelector<HTMLElement>("[data-intro-media]");
    if (!layer || !media) return;

    const target = media.getBoundingClientRect();
    const footage = createDeafSharkFootage();
    media.append(footage);
    playDeafSharkFootage(footage);

    const lenis = getLenis();
    const wasScrolling = lenis && !lenis.isStopped;
    if (wasScrolling) lenis.stop();
    document.documentElement.dataset.experienceEntering = "";

    const narrow = window.matchMedia("(max-width: 680px)").matches;
    const context = gsap.context(() => {
      gsap.timeline({
        onComplete: () => {
          passDeafSharkFootage(footage);
          navigate();
        },
      })
        .fromTo(media, {
          x: origin.left - target.left,
          y: origin.top - target.top,
          width: origin.width,
          height: origin.height,
          borderRadius: 4,
        }, {
          x: 0, y: 0, width: target.width, height: target.height, borderRadius: 0,
          duration: 0.64, ease: "power3.inOut",
        }, 0)
        .to(backdrop.current, { opacity: 1, duration: 0.28, ease: "power2.out" }, 0)
        .from("[data-intro-shade]", { opacity: 0, duration: 0.36 }, 0.12)
        .from("[data-intro-header]", { yPercent: -102, duration: 0.44, ease: "power3.out" }, 0.1)
        .from("[data-intro-menu]", {
          xPercent: narrow ? 0 : 105,
          yPercent: narrow ? 115 : 0,
          duration: 0.5,
          ease: "power3.out",
        }, 0.13)
        .from("[data-intro-product]", { scale: 0.82, y: 24, opacity: 0, duration: 0.4, ease: "power3.out" }, 0.22)
        .from("[data-intro-line]", {
          x: -34, y: 24, opacity: 0, stagger: 0.04, duration: 0.38, ease: "power3.out",
        }, 0.14);
    }, layer);

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("popstate", dismiss);
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("popstate", dismiss);
      window.removeEventListener("keydown", onEscape);
      context.revert();
      if (footage.parentNode === media) {
        footage.pause();
        footage.remove();
      }
      delete document.documentElement.dataset.experienceEntering;
      if (wasScrolling) lenis.start();
    };
  }, [origin, navigate, dismiss]);

  return createPortal(
    <div className={styles.overlay} ref={overlay} data-experience-entrance aria-hidden="true">
      <div className={styles.backdrop} ref={backdrop} />
      <div inert><DeafSharkIntro opening /></div>
    </div>,
    document.body,
  );
}
