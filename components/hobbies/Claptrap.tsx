"use client";

import { useEffect, useRef } from "react";
import styles from "./games.module.css";

export function Claptrap() {
  const host = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pause = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const stage = host.current!, trigger = button.current!;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      try {
        const { mountClaptrap } = await import("./claptrap-model");
        if (!cancelled) dispose = mountClaptrap(stage, trigger, pause.current!);
      } catch {
        // Keep the rendered portrait if WebGL is unavailable.
      }
    }, { rootMargin: "200px" });
    observer.observe(stage);
    return () => { cancelled = true; observer.disconnect(); dispose?.(); };
  }, []);
  return (
    <figure className={styles.robot}>
      <div ref={host} className={styles.stage} role="img" aria-label="Claptrap, the yellow one-wheeled robot from Borderlands 2" />
      <div className={styles.actions}>
        <button hidden ref={button} className={styles.wave} type="button">Wave to Claptrap <span aria-hidden>↗</span></button>
        <button hidden ref={pause} className={styles.wave} type="button">Pause</button>
      </div>
    </figure>
  );
}
