"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import styles from "./portrait-frame.module.css";

export function PortraitFlight({ source, alt }: { source: RefObject<HTMLDivElement | null>; alt: string }) {
  const [mounted, setMounted] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const flight = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    const original = source.current;
    const floating = flight.current;
    const target = document.querySelector<HTMLElement>("[data-portrait-target]");
    const nextSection = original?.closest("section")?.nextElementSibling;
    if (!mounted || !original || !floating || !target || !(nextSection instanceof HTMLElement)) return;

    let frame = 0;
    let animation: Animation | null = null;
    let docked = false;
    let initialized = false;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const update = () => {
      frame = 0;
      const from = original.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      if (!from.width || !to.width) return;
      const nextTop = nextSection.getBoundingClientRect().top;
      const headerBottom = document.querySelector<HTMLElement>("[data-site-header]")?.getBoundingClientRect().bottom ?? 0;
      const visibleBottom = Math.max(headerBottom, nextTop);
      const covered = Math.max(0, window.innerHeight - Math.max(0, visibleBottom));
      if (layer.current) layer.current.style.clipPath = `inset(0 0 ${covered}px 0)`;

      const now = performance.now();
      const downSpeed = Math.max(0, (window.scrollY - lastScrollY) / Math.max(1, now - lastTime));
      lastScrollY = window.scrollY;
      lastTime = now;

      // The flight starts while a slice of the portrait is still showing, not
      // once the next card has swallowed it whole: the motion reads as the
      // photo being pushed up to the header rather than reappearing there.
      const DOCK_AT_COVERED = 0.8;
      const shouldDock = nextTop <= from.top + from.height * (1 - DOCK_AT_COVERED);
      const scale = to.width / from.width;
      const destination = shouldDock
        ? `translate3d(${to.left}px, ${to.top}px, 0) scale(${scale})`
        : `translate3d(${from.left}px, ${from.top}px, 0) scale(1)`;
      floating.style.width = `${from.width}px`;
      floating.style.height = `${from.height}px`;

      if (!initialized || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animation?.cancel();
        animation = null;
        floating.style.transform = destination;
        floating.style.visibility = shouldDock ? "visible" : "hidden";
        original.style.visibility = shouldDock ? "hidden" : "visible";
      } else if (shouldDock !== docked) {
        const current = getComputedStyle(floating).transform;
        animation?.cancel();
        floating.style.visibility = "visible";
        original.style.visibility = "hidden";
        floating.style.transform = destination;
        const duration = shouldDock
          ? nextTop <= headerBottom ? 0 : Math.min(700, Math.max(90, (nextTop - headerBottom) / Math.max(downSpeed, 0.25)))
          : 450;
        if (duration === 0) {
          animation = null;
        } else {
          const active = floating.animate(
            [{ transform: current }, { transform: destination }],
            { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
          );
          animation = active;
          active.onfinish = () => {
            if (animation !== active) return;
            animation = null;
            if (!docked) {
              floating.style.visibility = "hidden";
              original.style.visibility = "visible";
            }
          };
        }
      } else if (!animation) {
        floating.style.transform = destination;
      }
      // A fast jump must never leave the large frame over the incoming card.
      if (shouldDock && animation && nextTop <= headerBottom) animation.finish();
      docked = shouldDock;
      initialized = true;
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(original);
    observer.observe(target);
    observer.observe(nextSection);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      animation?.cancel();
      original.style.visibility = "visible";
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mounted, source]);

  if (!mounted) return null;
  return createPortal(
    <div ref={layer} className="pointer-events-none fixed inset-0 z-[61]" aria-hidden="true">
      <div ref={flight} className={`${styles.frame} pointer-events-none fixed top-0 left-0 origin-top-left invisible will-change-transform`}>
        <Image
          src="/about/headshot.jpg"
          alt={alt}
          width={1086}
          height={1448}
          sizes="(min-width: 1024px) 390px, (min-width: 640px) 280px, 220px"
          className="block h-full w-full rounded-[6px] object-cover"
        />
      </div>
    </div>,
    document.body
  );
}
