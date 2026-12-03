"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GramophoneView } from "./GramophoneView";
import type { GramophoneHandle } from "./GramophoneView";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import styles from "./record-player.module.css";
import standLayouts from "./record-stand-layout.json";

export type Track = {
  title: string;
  artist: string;
  duration: string;
  art: string;
  spotifyId: string;
  previewUrl: string;
  /** Optional local full-track MP3/M4A path (e.g. "/hobbies/audio/team.mp3"). */
  audioSrc?: string;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function formatSeconds(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}

type Arm = "rest" | "cued";

function SpotifyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="12" fill="#1ED760" />
      <path
        d="M17.27 16.57a.74.74 0 0 1-1.02.25c-2.8-1.71-6.33-2.1-10.48-1.15a.74.74 0 1 1-.33-1.45c4.54-1.04 8.44-.59 11.58 1.33.35.22.46.67.25 1.02Zm1.45-3.23a.93.93 0 0 1-1.28.31c-3.2-1.97-8.09-2.54-11.88-1.39a.93.93 0 1 1-.54-1.78c4.33-1.31 9.72-.68 13.4 1.59.44.27.58.84.3 1.27Zm.13-3.36C15.01 7.7 8.68 7.49 5.01 8.6a1.11 1.11 0 1 1-.65-2.13c4.21-1.28 11.21-1.03 15.63 1.59a1.11 1.11 0 0 1-1.14 1.92Z"
        fill="#0b0d11"
      />
    </svg>
  );
}

function WidgetInner({
  track,
  playing,
  progress,
  currentTime,
  duration,
  canSeek,
  playbackError,
  docked,
  expanded,
  onToggle,
  onToggleExpand,
  onSeek,
  onClose,
}: {
  track: Track;
  playing: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  canSeek: boolean;
  playbackError: boolean;
  docked: boolean;
  expanded: boolean;
  onToggle: () => void;
  onToggleExpand: () => void;
  onSeek: (ratio: number) => void;
  onClose: () => void;
}) {
  const isExpanded = docked && expanded;
  const elapsedLabel = formatSeconds(currentTime);
  const totalLabel = duration > 0 ? formatSeconds(duration) : track.duration;
  const statusText = playbackError ? "Unavailable" : playing ? "Now spinning" : "Paused";

  return (
    <div
      className={styles.widgetCard}
      data-playing={playing ? "" : undefined}
      data-docked={docked ? "" : undefined}
      data-expanded={isExpanded ? "" : undefined}
    >
      {/* Upward-expanding drawer when docked: rises straight up out of the bottom-right bar */}
      {docked && (
        <div className={styles.widgetDrawer} data-open={isExpanded ? "" : undefined} inert={!isExpanded || undefined}>
          <div className={styles.widgetDrawerInner}>
            <button
              type="button"
              className={styles.widgetBigArt}
              onClick={onToggle}
              aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
            >
              <Image src={track.art} alt="" fill sizes="320px" />
              <span className={styles.widgetThumbOverlay} aria-hidden="true">
                {playing ? (
                  <svg viewBox="0 0 16 16"><path d="M4.5 3h2.3v10H4.5zm4.7 0h2.3v10H9.2z" fill="currentColor" /></svg>
                ) : (
                  <svg viewBox="0 0 16 16"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor" /></svg>
                )}
              </span>
            </button>

            <div className={styles.widgetDrawerMeta}>
              <strong className={styles.widgetFullTitle}>{track.title}</strong>
              <span className={styles.widgetFullArtist}>By {track.artist}</span>
            </div>

            <div className={styles.widgetScrubber}>
              <div className={styles.widgetScrubTrack}>
                <span aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progress * 100)}
                  disabled={!canSeek}
                  aria-label={`Seek position in ${track.title}`}
                  onChange={(event) => onSeek(event.currentTarget.valueAsNumber / 100)}
                />
              </div>
              <div className={styles.widgetTimeRow}>
                <time>{elapsedLabel}</time>
                <time>{totalLabel}</time>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compact bar anchored at the bottom */}
      <div className={styles.widgetBar}>
        {!isExpanded && (
          <button
            type="button"
            className={styles.widgetThumb}
            onClick={onToggle}
            aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          >
            <Image src={track.art} alt="" fill sizes="56px" />
            <span className={styles.widgetThumbOverlay} aria-hidden="true">
              {playing ? (
                <svg viewBox="0 0 16 16"><path d="M4.5 3h2.3v10H4.5zm4.7 0h2.3v10H9.2z" fill="currentColor" /></svg>
              ) : (
                <svg viewBox="0 0 16 16"><path d="M4.5 2.8 13 8l-8.5 5.2z" fill="currentColor" /></svg>
              )}
            </span>
          </button>
        )}

        <div className={styles.widgetBody}>
          <div className={styles.widgetStatusRow}>
            <span className={styles.eq} aria-hidden="true">
              <i /><i /><i />
            </span>
            <span role="status">{statusText}</span>
          </div>
          {!isExpanded && (
            <strong className={styles.widgetTitle}>
              {track.title}, <span className={styles.widgetBy}>By {track.artist}</span>
            </strong>
          )}
        </div>

        <div className={styles.widgetActions}>
          {isExpanded && (
            <button
              type="button"
              className={styles.widgetIconBtn}
              onClick={onToggle}
              aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
              title={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3h2.3v10H4.5zm4.7 0h2.3v10H9.2z" fill="currentColor" /></svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.8 3 13 8l-8.2 5z" fill="currentColor" /></svg>
              )}
            </button>
          )}
          <a
            href={`https://open.spotify.com/track/${track.spotifyId}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.spotifyLink}
            aria-label={`Open ${track.title} by ${track.artist} on Spotify`}
            title="Open in Spotify"
          >
            <SpotifyMark className={styles.spotifyIcon} />
          </a>
          {docked && (
            <>
              <button
                type="button"
                className={styles.widgetIconBtn}
                onClick={onToggleExpand}
                aria-expanded={isExpanded}
                aria-label={isExpanded ? "Collapse player" : "Expand player"}
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? (
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3.5 5.25 7 8.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3.5 8.75 7 5.25l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className={styles.widgetIconBtn}
                onClick={onClose}
                aria-label="Stop music and close player"
                title="Stop"
              >
                <svg viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3.5 3.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>

      {!isExpanded && (
        <div className={styles.widgetProgress}>
          <span aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(progress * 100)}
            disabled={!canSeek}
            aria-label={`Seek position in ${track.title}`}
            onChange={(event) => onSeek(event.currentTarget.valueAsNumber / 100)}
          />
        </div>
      )}
    </div>
  );
}

export function RecordPlayer({ tracks }: { tracks: Track[] }) {
  const standSlots = standLayouts[3];
  const [hoveredAlbum, setHoveredAlbum] = useState<number | null>(null);
  const [focusedAlbum, setFocusedAlbum] = useState<number | null>(null);
  const reduce = useReducedMotionSafe();
  const [mounted, setMounted] = useState(false);

  const [current, setCurrent] = useState<number | null>(null);
  const [cueingIndex, setCueingIndex] = useState<number | null>(null);
  const [ejecting, setEjecting] = useState<number | null>(null);
  /* The record out of its sleeve (flying or on the platter), and whether it
     has landed so the platter shows it. */
  const [platter, setPlatter] = useState<number | null>(null);
  const [landed, setLanded] = useState(false);
  const [arm, setArm] = useState<Arm>("rest");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDocked, setIsDocked] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [canSeek, setCanSeek] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const gramophoneRef = useRef<GramophoneHandle | null>(null);
  const widgetSourceRef = useRef<HTMLDivElement>(null);
  const widgetFlightRef = useRef<HTMLDivElement>(null);
  const vinylRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const recordFlightRef = useRef<Animation | null>(null);
  const slideTimerRef = useRef(0);
  const platterRef = useRef<number | null>(null);
  const landedRef = useRef(false);
  const tokenRef = useRef(0);
  const selectedRef = useRef<number | null>(null);
  const isCueing = cueingIndex !== null;
  const playingRef = useRef(false);
  playingRef.current = playing;
  const scheduleFlightRef = useRef<(() => void) | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      tokenRef.current++;
      recordFlightRef.current?.cancel();
      window.clearTimeout(slideTimerRef.current);
      audio?.pause();
    };
  }, []);

  const track = current !== null ? tracks[current] : null;
  const hasTrack = track !== null;

  /* HeroSocials-style scroll flight:
     - Undocked: tracks widgetSourceRef under the turntable via translate3d(from.left, from.top, 0).
     - Docked: pinned via native CSS `right: 1rem; bottom: 1rem;` (`data-pinned`) so it locks
       flush into the bottom-right corner and expands straight upward when opened. */
  useLayoutEffect(() => {
    const source = widgetSourceRef.current;
    const floating = widgetFlightRef.current;
    const deck = deckRef.current;
    if (!mounted || !hasTrack || !source || !floating || !deck) {
      scheduleFlightRef.current = null;
      setIsDocked(false);
      setExpanded(false);
      return;
    }

    let frame = 0;
    let initialized = false;
    let docked = false;
    let animation: Animation | null = null;

    const update = () => {
      frame = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const from = source.getBoundingClientRect();
      const deckRect = deck.getBoundingClientRect();
      if (!from.width) return;

      const headerBottom =
        document.querySelector<HTMLElement>("[data-site-header]")?.getBoundingClientRect().bottom ?? 72;

      const scrolledAway = deckRect.bottom < headerBottom + 40 || deckRect.top > window.innerHeight - 60;
      const shouldDock = scrolledAway && (playingRef.current || docked);

      floating.style.visibility = "visible";

      if (!initialized || reduced) {
        animation?.cancel();
        animation = null;
        if (shouldDock) {
          floating.setAttribute("data-pinned", "");
          floating.style.width = "";
          floating.style.transform = "";
        } else {
          floating.removeAttribute("data-pinned");
          floating.style.width = `${from.width}px`;
          floating.style.transform = `translate3d(${from.left}px, ${from.top}px, 0)`;
        }
      } else if (shouldDock !== docked) {
        const firstRect = floating.getBoundingClientRect();
        animation?.cancel();

        if (shouldDock) {
          // Pin to bottom-right via CSS and FLIP-animate from the turntable slot into place.
          floating.setAttribute("data-pinned", "");
          floating.style.width = "";
          floating.style.transform = "";
          const lastRect = floating.getBoundingClientRect();
          const dx = firstRect.left - lastRect.left;
          const dy = firstRect.top - lastRect.top;
          const active = floating.animate(
            [
              { transform: `translate3d(${dx}px, ${dy}px, 0)`, width: `${firstRect.width}px` },
              { transform: "translate3d(0, 0, 0)", width: `${lastRect.width}px` },
            ],
            { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          animation = active;
          active.onfinish = () => {
            if (animation === active) animation = null;
          };
        } else {
          // Unpin back to top:0/left:0 and FLIP-animate from bottom-right back under the turntable.
          floating.removeAttribute("data-pinned");
          floating.style.width = `${from.width}px`;
          const destTransform = `translate3d(${from.left}px, ${from.top}px, 0)`;
          floating.style.transform = destTransform;
          const active = floating.animate(
            [
              { transform: `translate3d(${firstRect.left}px, ${firstRect.top}px, 0)`, width: `${firstRect.width}px` },
              { transform: destTransform, width: `${from.width}px` },
            ],
            { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          animation = active;
          active.onfinish = () => {
            if (animation === active) animation = null;
          };
        }
      } else if (!shouldDock && !animation) {
        floating.style.width = `${from.width}px`;
        floating.style.transform = `translate3d(${from.left}px, ${from.top}px, 0)`;
      }

      if (docked !== shouldDock) {
        docked = shouldDock;
        setIsDocked(shouldDock);
        if (!shouldDock) setExpanded(false);
      }
      initialized = true;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scheduleFlightRef.current = schedule;

    const observer = new ResizeObserver(schedule);
    observer.observe(source);
    observer.observe(deck);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      scheduleFlightRef.current = null;
      cancelAnimationFrame(frame);
      animation?.cancel();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mounted, hasTrack]);

  useEffect(() => {
    scheduleFlightRef.current?.();
  }, [playing, current]);

  const placeRecord = useCallback((index: number | null, isLanded: boolean) => {
    platterRef.current = index;
    landedRef.current = isLanded;
    setPlatter(index);
    setLanded(isLanded);
  }, []);

  /* Clear any inline styles left by an interrupted return slide. */
  const settleVinyls = useCallback(() => {
    window.clearTimeout(slideTimerRef.current);
    for (const vinyl of vinylRefs.current) {
      const sleeve = vinyl?.previousElementSibling as HTMLElement | null | undefined;
      for (const el of [vinyl, sleeve]) {
        if (!el) continue;
        el.style.transition = "";
        el.style.transform = "";
        el.style.opacity = "";
      }
    }
  }, []);

  /* Fly the sleeve's record between its pulled-out spot (`home`) and the
     platter. The record stays hidden in its sleeve while it is away, so the
     one that lands is the one that left the cover. */
  const flyRecord = useCallback(
    async (
      index: number,
      home: DOMRect,
      toPlatter: boolean,
      isCurrent: () => boolean,
      hooks: { onStart?: () => void; onLand?: () => void | Promise<void> } = {},
    ) => {
      const slot = slotRef.current;
      if (!slot) return false;
      const visible = (r: DOMRect) => r.bottom > 0 && r.top < window.innerHeight;
      const fullyVisible = (r: DOMRect) => r.top >= 0 && r.bottom <= window.innerHeight;

      // Land exactly on the 3D record (size and label angle); fall back to the
      // platter outline while the 3D view is unavailable.
      let angle = 0;
      const target = () => {
        const pose = gramophoneRef.current?.recordPose(toPlatter);
        angle = pose?.angle ?? 0;
        return pose ? new DOMRect(pose.left, pose.top, pose.width, pose.height) : slot.getBoundingClientRect();
      };
      let to = target();
      const arc = fullyVisible(to) && fullyVisible(home);
      if (toPlatter && !arc) {
        slot.scrollIntoView({ behavior: "smooth", block: "center" });
        await sleep(650);
        if (!isCurrent()) return false;
        to = target();
      } else if (!toPlatter && !arc && !visible(to)) {
        hooks.onStart?.();
        await hooks.onLand?.();
        return true;
      }

      const clone = document.createElement("div");
      clone.className = styles.flyRecord;
      const label = document.createElement("img");
      label.src = tracks[index].art;
      label.alt = "";
      clone.appendChild(label);

      let keyframes: Keyframe[];
      let durationMs: number;
      const box = arc ? home : new DOMRect(to.left, to.top, to.width, to.width);
      const sy = to.height / box.width;
      if (arc) {
        const dx = to.left - home.left;
        const dy = to.top - home.top;
        const sx = to.width / home.width;
        const lift = Math.min(160, Math.abs(dx) * 0.25 + 60);
        const mid = 1 + (sx - 1) * 0.55 + 0.08;
        const sleeveFrame = {
          transform: "translate(0px, 0px) scale(1, 1) rotate(0deg)",
          filter: "drop-shadow(0 10px 18px rgb(0 0 0 / .45))",
        };
        const platterFrame = {
          transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy}) rotate(${360 + angle}deg)`,
          filter: "drop-shadow(0 4px 6px rgb(0 0 0 / .5))",
        };
        const midFrame = {
          offset: toPlatter ? 0.55 : 0.45,
          transform: `translate(${dx * 0.55}px, ${dy * 0.55 - lift}px) scale(${mid}, ${mid}) rotate(220deg)`,
          filter: "drop-shadow(0 40px 40px rgb(0 0 0 / .4))",
        };
        keyframes = toPlatter ? [sleeveFrame, midFrame, platterFrame] : [platterFrame, midFrame, sleeveFrame];
        durationMs = toPlatter ? 950 : 900;
      } else {
        const above = { transform: `translateY(-40%) scale(1.15, ${sy * 1.15}) rotate(${angle}deg)`, opacity: 0 };
        const seated = { transform: `translateY(0) scale(1, ${sy}) rotate(${angle}deg)`, opacity: 1 };
        keyframes = toPlatter ? [above, seated] : [seated, above];
        durationMs = 520;
      }

      Object.assign(clone.style, {
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.width}px`,
        height: `${box.width}px`,
      });
      document.body.appendChild(clone);
      const animation = clone.animate(keyframes, {
        duration: durationMs,
        easing: "cubic-bezier(.45,.05,.25,1)",
        fill: "forwards",
      });
      recordFlightRef.current = animation;
      hooks.onStart?.();
      try {
        await animation.finished;
        if (!isCurrent()) return false;
        await hooks.onLand?.();
        return true;
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
        return false;
      } finally {
        clone.remove();
        if (recordFlightRef.current === animation) recordFlightRef.current = null;
      }
    },
    [tracks],
  );

  /* Lift the record off the platter, fly it back to its sleeve, then slide it in. */
  const returnHome = useCallback(
    async (index: number, isCurrent: () => boolean) => {
      const vinyl = vinylRefs.current[index];
      const sleeve = vinyl?.previousElementSibling as HTMLElement | null | undefined;
      if (!vinyl || !sleeve) {
        placeRecord(null, false);
        return;
      }
      const rest = vinyl.getBoundingClientRect();
      const slot = vinyl.closest("li")!;
      const projection = new DOMMatrix(getComputedStyle(slot).transform);
      const lift = -vinyl.offsetHeight * 0.42;
      const pulledOut = new DOMRect(rest.left + projection.c * lift, rest.top + projection.d * lift, rest.width, rest.height);

      await flyRecord(index, pulledOut, false, isCurrent, {
        onStart: () => {
          landedRef.current = false;
          setLanded(false);
        },
        onLand: () => {
          // Show the real record at the pulled-out spot, then slide it in.
          vinyl.style.transition = "none";
          vinyl.style.transform = "translateY(-42%)";
          vinyl.style.opacity = "1";
          placeRecord(null, false);
          void vinyl.offsetWidth;
          for (const el of [vinyl]) {
            el.style.transition = "transform 440ms cubic-bezier(.3, .7, .2, 1)";
            el.style.transform = "translateY(0)";
          }
          window.clearTimeout(slideTimerRef.current);
          slideTimerRef.current = window.setTimeout(settleVinyls, 480);
        },
      });
      // Interrupted mid-flight: put it straight back in its sleeve.
      if (platterRef.current === index && !landedRef.current) placeRecord(null, false);
    },
    [flyRecord, placeRecord, settleVinyls],
  );

  /* Clear the platter before a new record goes on (or on Lift). */
  const clearPlatter = useCallback(
    async (isCurrent: () => boolean) => {
      const prev = platterRef.current;
      if (prev === null) return;
      if (!landedRef.current || reduce) {
        placeRecord(null, false);
        return;
      }
      await sleep(380); // let the tonearm park first
      if (!isCurrent()) return;
      await returnHome(prev, isCurrent);
    },
    [placeRecord, reduce, returnHome],
  );

  const playAudio = useCallback((audio: HTMLAudioElement, token: number) => {
    setPlaybackError(false);
    void audio.play().catch(() => {
      if (tokenRef.current === token) setPlaybackError(true);
    });
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || current === null || isCueing) return;
    if (audio.paused) {
      setArm("cued");
      playAudio(audio, tokenRef.current);
    } else {
      audio.pause();
    }
  }, [current, isCueing, playAudio]);

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const nextTime = audio.duration * ratio;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
    setProgress(ratio);
  }, []);

  const select = useCallback(
    async (index: number) => {
      if (index === selectedRef.current) {
        togglePlay();
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;
      const token = ++tokenRef.current;
      const isCurrent = () => tokenRef.current === token;
      selectedRef.current = index;
      recordFlightRef.current?.cancel();
      settleVinyls();

      setCueingIndex(index);
      setCurrent(null);
      setArm("rest");
      setEjecting(null);
      setCanSeek(false);
      setPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setDuration(0);

      // Start playback inside the click so mobile browsers can grant audio permission.
      audio.src = tracks[index].audioSrc ?? tracks[index].previewUrl;
      playAudio(audio, token);

      await clearPlatter(isCurrent);
      if (!isCurrent()) return;

      if (!reduce) {
        setEjecting(index);
        await sleep(380);
        if (!isCurrent()) return;
        const home = vinylRefs.current[index]?.getBoundingClientRect();
        setEjecting(null);
        // Hides the sleeve's record and starts loading its label onto the platter.
        placeRecord(index, false);
        if (home) {
          await flyRecord(index, home, true, isCurrent, {
            onLand: async () => {
              placeRecord(index, true);
              await sleep(60); // let the platter record draw before the flying one goes
            },
          });
          if (!isCurrent()) return;
        }
      }

      placeRecord(index, true);
      setCurrent(index);
      setArm(audio.ended ? "rest" : "cued");
      setCueingIndex(null);
    },
    [clearPlatter, flyRecord, placeRecord, playAudio, reduce, settleVinyls, togglePlay, tracks],
  );

  const stop = useCallback(async () => {
    const token = ++tokenRef.current;
    recordFlightRef.current?.cancel();
    settleVinyls();
    selectedRef.current = null;
    audioRef.current?.pause();
    if (audioRef.current) audioRef.current.currentTime = 0;
    setCurrent(null);
    setCueingIndex(null);
    setEjecting(null);
    setPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setCanSeek(false);
    setPlaybackError(false);
    setIsDocked(false);
    setExpanded(false);
    setArm("rest");
    await clearPlatter(() => tokenRef.current === token);
  }, [clearPlatter, settleVinyls]);

  const captionIndex = hoveredAlbum ?? focusedAlbum ?? cueingIndex ?? current;
  const captionAlbum = captionIndex === null ? null : tracks[captionIndex];

  return (
    <div className={styles.layout}>
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setCanSeek(false);
          setPlaybackError(true);
        }}
        onDurationChange={(event) => {
          const { duration: d } = event.currentTarget;
          const valid = Number.isFinite(d) && d > 0;
          setCanSeek(valid);
          if (valid) setDuration(d);
        }}
        onTimeUpdate={(event) => {
          const { duration: d, currentTime: t } = event.currentTarget;
          setCurrentTime(t);
          if (Number.isFinite(d) && d > 0) {
            setDuration(d);
            setProgress(Math.min(1, t / d));
          }
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
          setCurrentTime(0);
          setArm("rest");
        }}
      />

      <div className={styles.deckColumn}>
        <div ref={deckRef} className={styles.deck} data-playing={playing && arm === "cued" ? "" : undefined}>
          <div className={styles.gramophoneStage}>
            <GramophoneView
              art={platter !== null ? tracks[platter].art : undefined}
              showRecord={landed}
              spinning={landed && playing && arm === "cued"}
              needle={arm === "cued" ? progress : null}
              reducedMotion={reduce}
              handleRef={gramophoneRef}
            />
            <div ref={slotRef} className={styles.recordSlot}>
              {track && (
                <button
                  type="button"
                  className={styles.record}
                  onClick={togglePlay}
                  aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
                />
              )}
            </div>
          </div>
          <div className={styles.controls}>
            <span className={styles.led} aria-hidden="true" />
            <span className={styles.speed}>33⅓</span>
            <button
              type="button"
              className={styles.playButton}
              onClick={togglePlay}
              disabled={current === null}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 2.8h2.8v10.4H4zm5.2 0H12v10.4H9.2z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4.2 2.6 13.4 8l-9.2 5.4z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button type="button" className={styles.stopButton} onClick={stop} disabled={current === null && !isCueing}>
              Lift
            </button>
          </div>
        </div>

        {!track ? (
          <div className={styles.nowPlaying} aria-live="polite">
            <span className={styles.nowLabel}>Turntable</span>
            <strong>{cueingIndex === null ? "Choose an album to hear a preview" : `Cueing ${tracks[cueingIndex].title}`}</strong>
          </div>
        ) : (
          <div ref={widgetSourceRef} className={styles.widgetSlot} aria-hidden="true" inert>
            <WidgetInner
              track={track}
              playing={playing}
              progress={progress}
              currentTime={currentTime}
              duration={duration}
              canSeek={canSeek}
              playbackError={playbackError}
              docked={false}
              expanded={false}
              onToggle={togglePlay}
              onToggleExpand={() => {}}
              onSeek={seek}
              onClose={stop}
            />
          </div>
        )}
      </div>

      <div className={styles.collection}>
      <div className={styles.recordStand}>
        <Image src="/hobbies/record-stand.webp" alt="" fill unoptimized loading="eager" sizes="(min-width: 1024px) 48vw, 95vw" aria-hidden="true" />
      <ol className={styles.standRecords} aria-label="Record collection">
        {tracks.map((t, index) => {
          const slot = standSlots[index];
          const onDeck = platter === index;
          return (
            <li key={`${t.artist}-${t.title}`} className={styles.standSlot} style={{ left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.width}%`, transform: `matrix(${slot.matrix.join(",")})` }}>
              <button
                type="button"
                className={styles.card}
                onClick={() => select(index)}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") setHoveredAlbum(index); }}
                onPointerLeave={() => setHoveredAlbum(null)}
                onFocus={() => setFocusedAlbum(index)}
                onBlur={() => setFocusedAlbum(null)}
                aria-pressed={current === index}
                aria-label={`${current === index ? (playing ? "Pause" : "Play") : "Spin"} ${t.title} by ${t.artist}`}
                data-ejecting={ejecting === index ? "" : undefined}
                data-on-deck={onDeck ? "" : undefined}
              >
                <span className={styles.artWrap}>
                  <span className={styles.sleeve}>
                    <Image
                      src={t.art}
                      alt={`${t.title} album artwork`}
                      fill
                      sizes="(min-width: 1024px) 13vw, 25vw"
                    />
                  </span>
                  <span
                    ref={(el) => {
                      vinylRefs.current[index] = el;
                    }}
                    className={styles.vinyl}
                    aria-hidden="true"
                  >
                    <span className={styles.vinylLabel}>
                      <Image src={t.art} alt="" fill sizes="80px" />
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
        <Image className={styles.standFront} src="/hobbies/record-stand-front.webp" alt="" fill unoptimized loading="eager" sizes="(min-width: 1024px) 48vw, 95vw" aria-hidden="true" />
      </div>
      <div className={styles.albumCaption} aria-live="polite" aria-atomic="true">
        {captionAlbum ? (
          <>
            <strong>{captionAlbum.title}</strong>
            <span>{captionAlbum.artist} · {captionAlbum.duration}{captionIndex === current ? playing ? " · Playing" : " · On deck" : ""}</span>
          </>
        ) : (
          <><strong>Pick a record</strong><span>Select an album to play it on the gramophone.</span></>
        )}
      </div>
      </div>

      {mounted &&
        track &&
        createPortal(
          <div
            ref={widgetFlightRef}
            className={styles.widgetFlight}
            style={{ visibility: "hidden" }}
            role="region"
            aria-label="Now playing"
          >
            <WidgetInner
              track={track}
              playing={playing}
              progress={progress}
              currentTime={currentTime}
              duration={duration}
              canSeek={canSeek}
              playbackError={playbackError}
              docked={isDocked}
              expanded={expanded}
              onToggle={togglePlay}
              onToggleExpand={() => setExpanded((v) => !v)}
              onSeek={seek}
              onClose={stop}
            />
          </div>,
          document.body,
        )}
    </div>
  );
}
