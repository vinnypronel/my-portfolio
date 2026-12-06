"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { createGramophone, GramophoneState, RecordPose } from "./gramophone-scene";
import styles from "./record-player.module.css";

type View = Awaited<ReturnType<typeof createGramophone>>;

export type GramophoneHandle = Pick<View, "recordPose" | "catCourier" | "needleReady">;

export function GramophoneView({
  art,
  showRecord,
  spinning,
  onLift,
  needle,
  reducedMotion,
  handleRef,
}: GramophoneState & { handleRef?: RefObject<GramophoneHandle | null> }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View | null>(null);
  const stateRef = useRef<GramophoneState>({ art, showRecord, spinning, onLift, needle, reducedMotion });
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const state = { art, showRecord, spinning, onLift, needle, reducedMotion };
    stateRef.current = state;
    viewRef.current?.update(state);
  }, [art, showRecord, spinning, onLift, needle, reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import("./gramophone-scene")
        .then(({ createGramophone }) => {
          controller.signal.throwIfAborted();
          return createGramophone(host, controller.signal, () => setReady(false));
        })
        .then((view) => {
          if (controller.signal.aborted) {
            view.dispose();
            return;
          }
          viewRef.current = view;
          if (handleRef) handleRef.current = view;
          view.update(stateRef.current);
          setReady(true);
        })
        .catch((error: unknown) => {
          if (!controller.signal.aborted) {
            console.warn("Using the gramophone poster because the 3D view is unavailable.", error);
          }
        });
    }, { rootMargin: "260px 0px" });
    observer.observe(host);
    return () => {
      controller.abort();
      observer.disconnect();
      if (handleRef) handleRef.current = null;
      viewRef.current?.dispose();
      viewRef.current = null;
    };
  }, []);

  return (
    <>
      <div className={styles.gramophonePoster} hidden={ready} aria-hidden="true">
        <Image
          src="/hobbies/gramophone.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 44vw, (min-width: 560px) 34rem, 90vw"
        />
        {art && showRecord && (
          <div className={styles.fallbackRecord}>
            <span><Image src={art} alt="" fill sizes="60px" /></span>
          </div>
        )}
      </div>
      <div
        ref={hostRef}
        role="group"
        aria-label="Turntable controls"
        data-ready={ready ? "true" : undefined}
        className={styles.gramophoneCanvas}
      />
    </>
  );
}
