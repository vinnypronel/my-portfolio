"use client";

import { useEffect, useRef } from "react";

/**
 * The route clip darkens to night mid-loop for the Rayquaza duel. The page
 * behind it cannot know that, so the top of the hero stayed bright while the
 * clip went dark. This drives a tint over the hero from the clip's own
 * currentTime, using the same beats the compositor used.
 *
 * Seconds, from the 256-frame loop at 29.863fps:
 *   1.88 dusk starts · 2.95 full night · 5.63 the knockback · 6.63 dawn · 8.57 loop
 */
const DUSK = 1.875;
const NIGHT = 2.947;
const KNOCK = 5.626;
const LIFT = 6.63;

function easeInOut(t: number) {
  return t * t * (3 - 2 * t);
}

function nightAt(time: number, duration: number) {
  if (!duration) return 0;
  const t = time % duration;
  if (t < DUSK) return 0;
  if (t < NIGHT) return easeInOut((t - DUSK) / (NIGHT - DUSK));
  if (t < KNOCK) return 1;
  if (t < LIFT) return 1 - 0.6 * ((t - KNOCK) / (LIFT - KNOCK));
  return 0.4 * (1 - easeInOut((t - LIFT) / (duration - LIFT)));
}

export function HeroNightSky({ className }: { className?: string }) {
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sky.current;
    const video = el?.parentElement?.querySelector("video");
    if (!el || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      el.style.opacity = String(nightAt(video.currentTime, video.duration || 0) * 0.55);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div ref={sky} className={className} aria-hidden="true" />;
}
