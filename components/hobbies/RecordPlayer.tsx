"use client";

import { createPortal, flushSync } from "react-dom";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GramophoneView } from "./GramophoneView";
import type { GramophoneHandle } from "./GramophoneView";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import styles from "./record-player.module.css";
import standLayouts from "./record-stand-layout.json";
import { vinylTextureUrl } from "./vinyl-texture";

export type Track = {
  title: string;
  artist: string;
  duration: string;
  art: string;
  spotifyId: string;
  previewUrl?: string;
  streamUrl?: string;
  streamLabel?: string;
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
  const hasPreview = Boolean(track.audioSrc || track.previewUrl);
  const statusText = playbackError ? "Unavailable" : playing ? "Now spinning" : hasPreview ? "Paused" : "Clean edit linked";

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
              disabled={!hasPreview}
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
                  max={1000}
                  value={Math.round(progress * 1000)}
                  disabled={!canSeek}
                  aria-label={`Seek position in ${track.title}`}
                  onChange={(event) => onSeek(event.currentTarget.valueAsNumber / 1000)}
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
            disabled={!hasPreview}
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
              disabled={!hasPreview}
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
            href={track.streamUrl ?? `https://open.spotify.com/track/${track.spotifyId}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.spotifyLink}
            aria-label={`Open ${track.title} by ${track.artist} on ${track.streamLabel ?? "Spotify"}`}
            title={`Open in ${track.streamLabel ?? "Spotify"}`}
          >
            {track.streamUrl ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.spotifyIcon}>
                <path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : <SpotifyMark className={styles.spotifyIcon} />}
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
            max={1000}
            value={Math.round(progress * 1000)}
            disabled={!canSeek}
            aria-label={`Seek position in ${track.title}`}
            onChange={(event) => onSeek(event.currentTarget.valueAsNumber / 1000)}
          />
        </div>
      )}
    </div>
  );
}

export function RecordPlayer({ tracks, room }: { tracks: Track[]; room: HTMLElement | null }) {
  const standSlots = standLayouts[3];
  const [vinylSurface, setVinylSurface] = useState<string>();
  useEffect(() => { setVinylSurface(vinylTextureUrl()); }, []);
  const [hoveredAlbum, setHoveredAlbum] = useState<number | null>(null);
  const [focusedAlbum, setFocusedAlbum] = useState<number | null>(null);
  const reduce = useReducedMotionSafe();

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
  const [expanded, setExpanded] = useState(false);

  const [canSeek, setCanSeek] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const gramophoneRef = useRef<GramophoneHandle | null>(null);
  const vinylRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const recordFlightRef = useRef<Animation | null>(null);
  const slideTimerRef = useRef(0);
  const platterRef = useRef<number | null>(null);
  const landedRef = useRef(false);
  const tokenRef = useRef(0);
  const selectedRef = useRef<number | null>(null);
  const isCueing = cueingIndex !== null;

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
      clone.style.backgroundImage = `url(${vinylTextureUrl()})`;
      const label = document.createElement("img");
      label.src = tracks[index].art;
      label.alt = "";
      clone.appendChild(label);

      let keyframes: Keyframe[];
      let durationMs: number;
      const box = arc ? home : new DOMRect(to.left, to.top, to.width, to.width);
      const sy = to.height / box.width;
      if (arc) {
        const startX = home.left + home.width / 2;
        const startY = home.top + home.height / 2;
        const endX = to.left + to.width / 2;
        const endY = to.top + to.height / 2;
        const lift = Math.min(150, Math.abs(endX - startX) * .22 + 50);
        // One continuous cubic arc, centred on the disc rather than its corner.
        keyframes = Array.from({ length: 61 }, (_, i) => {
          const t = i / 60, u = 1 - t;
          const x = u*u*u*startX + 3*u*u*t*(startX+(endX-startX)*.35) + 3*u*t*t*endX + t*t*t*endX;
          const y = u*u*u*startY + 3*u*u*t*(startY-lift) + 3*u*t*t*(endY-lift*.3) + t*t*t*endY;
          const width = home.width + (to.width-home.width)*t;
          const height = home.height + (to.height-home.height)*t;
          return {
            offset: t,
            transform: `translate(${x-(box.left+box.width/2)}px, ${y-(box.top+box.width/2)}px) scale(${width/box.width}, ${height/box.width}) rotate(${(360+angle)*t}deg)`,
          };
        });
        if (!toPlatter) keyframes = keyframes.reverse().map((frame, i) => ({ ...frame, offset: i/60 }));
        durationMs = 1000;
      } else {
        const centreOffset = (to.height - box.width) / 2;
        const above = { transform: `translateY(${centreOffset - 80}px) scale(1.1, ${sy * 1.1}) rotate(${angle}deg)`, opacity: 0 };
        const seated = { transform: `translateY(${centreOffset}px) scale(1, ${sy}) rotate(${angle}deg)`, opacity: 1 };
        keyframes = toPlatter ? [above, seated] : [seated, above];
        durationMs = 600;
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

      const room = deckRef.current?.closest(`.${styles.layout}`);
      const platforms = Array.from(room?.querySelectorAll<HTMLElement>(`.${styles.catPlatform}`) ?? [])
        .filter((platform) => platform.getBoundingClientRect().width > 0);
      if (!reduce && gramophoneRef.current && platforms.length) {
        const { retrieveRecord } = await import("./cat-courier");
        if (!isCurrent()) return;
        const carriedHome = await retrieveRecord(
          gramophoneRef.current,
          sleeve,
          platforms,
          tracks[index].art,
          isCurrent,
          () => {
            vinyl.style.opacity = "0";
            landedRef.current = false;
            setLanded(false);
            placeRecord(null, false);
          },
          () => settleVinyls(),
          "to-sleeve",
        );
        if (carriedHome || !isCurrent() || platterRef.current !== index) return;
      }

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
      // The arm parks immediately when a record is removed.
      if (!isCurrent()) return;
      await returnHome(prev, isCurrent);
    },
    [placeRecord, reduce, returnHome],
  );

  const playAudio = useCallback(async (audio: HTMLAudioElement, token: number) => {
    flushSync(() => setArm("cued"));
    // Observe the rendered arm position, including on slow or paused frames.
    while (tokenRef.current === token && gramophoneRef.current?.needleReady() === false) {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    }
    if (tokenRef.current !== token || !landedRef.current || !audio.isConnected) return;
    setPlaybackError(false);
    void audio.play().catch(() => {
      if (tokenRef.current === token) setPlaybackError(true);
    });
  }, []);

  const resumeAfterLift = useRef<number | null>(null);
  const onLift = useCallback((up: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (up) {
      resumeAfterLift.current = audio.paused ? null : tokenRef.current;
      audio.pause();
      setPlaying(false);
    } else {
      const token = resumeAfterLift.current;
      resumeAfterLift.current = null;
      if (token === tokenRef.current && landedRef.current) {
        requestAnimationFrame(() => {
          if (token === tokenRef.current && audio.isConnected) void playAudio(audio, token);
        });
      }
    }
  }, [playAudio]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || current === null || isCueing || !(tracks[current].audioSrc || tracks[current].previewUrl)) return;
    if (audio.paused) {
      void playAudio(audio, tokenRef.current);
    } else {
      audio.pause();
    }
  }, [current, isCueing, playAudio, tracks]);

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

      audio.pause();
      setPlaybackError(false);
      const audioSource = tracks[index].audioSrc ?? tracks[index].previewUrl;
      if (audioSource) {
        audio.src = audioSource;
        audio.load();
      } else {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        setPlaybackError(false);
      }

      const prev = landedRef.current ? platterRef.current : null;
      const oldSleeve = prev === null ? null : vinylRefs.current[prev]?.previousElementSibling;
      const previous = prev !== null && oldSleeve instanceof HTMLElement
        ? { sleeve: oldSleeve, art: tracks[prev].art, pickup: () => placeRecord(null, false) }
        : undefined;
      if (reduce || !previous) await clearPlatter(isCurrent);
      if (!isCurrent()) return;

      if (!reduce) {
        const sleeve = vinylRefs.current[index]?.previousElementSibling as HTMLElement | undefined;
        const room = deckRef.current?.closest(`.${styles.layout}`);
        const platforms = Array.from(room?.querySelectorAll<HTMLElement>(`.${styles.catPlatform}`) ?? []).filter(p => p.getBoundingClientRect().width);
        if (sleeve && gramophoneRef.current && platforms.length) {
          const { retrieveRecord } = await import("./cat-courier");
          if (!isCurrent()) return;
          const handled = await retrieveRecord(gramophoneRef.current, sleeve, platforms, tracks[index].art, isCurrent,
            () => placeRecord(index, false), () => placeRecord(index, true), "to-player", previous);
          if (!isCurrent()) return;
          if (handled) {
            placeRecord(index, true);
            setCurrent(index);
            if (audioSource) await playAudio(audio, token);
            if (isCurrent()) setCueingIndex(null);
            return;
          }
        }
        if (previous) await clearPlatter(isCurrent);
        if (!isCurrent()) return;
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
              await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
            },
          });
          if (!isCurrent()) return;
        }
      }

      placeRecord(index, true);
      setCurrent(index);
      if (audioSource) await playAudio(audio, token);
      if (isCurrent()) setCueingIndex(null);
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
    setExpanded(false);
    setArm("rest");
    await clearPlatter(() => tokenRef.current === token);
  }, [clearPlatter, settleVinyls]);

  const activeIndex = current ?? cueingIndex;
  const displayIndex = activeIndex ?? hoveredAlbum ?? focusedAlbum;
  const displayAlbum = displayIndex === null ? null : tracks[displayIndex];

  const widgetRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const widget = widgetRef.current;
    if (!widget) return;
    let pinned: boolean | undefined;
    let bounce: Animation | undefined;
    const position = () => {
      const anchor = anchorRef.current?.getBoundingClientRect();
      const curtain = room && document.getElementById("entertainment")?.getBoundingClientRect();
      const dock = !anchor || !anchor.width || anchor.bottom > innerHeight + 2 ||
        anchor.top < 68 || (curtain && curtain.top <= innerHeight + 1) ||
        (room && room.getBoundingClientRect().bottom < innerHeight - 2);
      if (!dock && anchor) {
        bounce?.cancel();
        widget.style.right = document.documentElement.clientWidth - anchor.right + "px";
        widget.style.bottom = innerHeight - anchor.bottom + "px";
        widget.style.width = anchor.width + "px";
      } else if (!pinned) {
        const from = widget.getBoundingClientRect();
        widget.style.right = widget.style.bottom = widget.style.width = "";
        if (pinned === false && !reduce) {
          const to = widget.getBoundingClientRect();
          bounce = widget.animate([
            { transform: `translate(${from.right-to.right}px, ${from.bottom-to.bottom}px)`, easing: "ease-in" },
            { transform: "translateX(12px)", offset: .65, easing: "ease-out" },
            { transform: "translateX(-5px)", offset: .85, easing: "ease-in-out" },
            { transform: "none" },
          ], { duration: 460 });
        }
      }
      pinned = Boolean(dock);
    };
    position();
    window.addEventListener("scroll", position, { passive: true });
    window.addEventListener("resize", position);
    return () => {
      bounce?.cancel();
      window.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
    };
  }, [room, track, reduce]);

  const scene = (
    <div className={styles.layout}>
      <div className={styles.roomBackdrop} aria-hidden="true" />
      <div className={styles.wallGallery} aria-label="Framed album art on the listening room wall">
        <figure className={`${styles.wallFrame} ${styles.wallFrameLeft}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hobbies/beerbongs-bentleys-frame.avif" alt="Post Malone beerbongs & bentleys yellow CD artwork" />
        </figure>
        <figure className={`${styles.wallFrame} ${styles.wallFrameMiddle}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hobbies/sinatra-frame.jpg" alt="Frank Sinatra Nothing But the Best album artwork" />
        </figure>
        <figure className={`${styles.wallFrame} ${styles.wallFrameRight}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hobbies/death-of-a-bachelor-frame.jpg" alt="Panic! at the Disco Death of a Bachelor album artwork" />
        </figure>
      </div>
      <div className={styles.catTree} aria-hidden="true">
        <div className={styles.catPlatform} data-level="0" />
        <div className={styles.catPlatform} data-level="1" />
      </div>
      <div className={styles.deckColumn}>
        <div ref={deckRef} className={styles.deck} data-playing={playing && arm === "cued" ? "" : undefined}>
          <div className={styles.gramophoneStage}>
            <GramophoneView
              art={platter !== null ? tracks[platter].art : undefined}
              showRecord={landed}
              onLift={onLift}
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
        </div>
      </div>

      <div className={styles.collection}>
      <div className={styles.recordStand}>
        <Image src="/hobbies/record-stand.webp" alt="" fill unoptimized loading="eager" sizes="(min-width: 1024px) 48vw, 95vw" aria-hidden="true" />
      <ol className={styles.standRecords} aria-label="Record collection">
        {tracks.map((t, index) => {
          // Reflect each row and its projection, preserving reading order and artwork.
          const slot = standSlots[index - index % 3 + 2 - index % 3];
          const [a, b, c, d] = slot.matrix;
          const onDeck = platter === index;
          const shelfRow = Math.floor(index / 3);
          return (
            <li
              key={`${t.artist}-${t.title}`}
              className={styles.standSlot}
              data-slot={index}
              style={{
                left: `${100 - slot.left - a * slot.width}%`,
                top: `${slot.top + b * slot.width}%`,
                width: `${slot.width}%`,
                transform: `matrix(${[a, -b, -c, d, 0, 0].join(",")})`,
                zIndex: shelfRow * 2 + 1,
              }}
            >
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
                    style={vinylSurface ? { backgroundImage: `url(${vinylSurface})` } : undefined}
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
        {[
          "inset(19% 0 66% 0)",
          "inset(37% 0 48% 0)",
          "inset(56% 0 29% 0)",
          "inset(74% 0 11% 0)",
        ].map((clipPath, tier) => (
          <Image
            key={clipPath}
            className={styles.standFront}
            style={{ zIndex: tier * 2 + 2, clipPath }}
            src="/hobbies/record-stand-front.webp"
            alt=""
            fill
            unoptimized
            loading="eager"
            sizes="(min-width: 1024px) 48vw, 95vw"
            aria-hidden="true"
          />
        ))}
        {[0, 1, 2, 3].map(row => (
          <svg key={row} className={styles.rackLedge} viewBox="0 0 100 100"
            style={{ zIndex: row * 2 + 2 }} aria-hidden="true">
            <defs>
              <linearGradient id={`oak-${row}`}>
                <stop stopColor="#997554" />
                <stop offset=".45" stopColor="#d5b493" />
                <stop offset="1" stopColor="#ab8869" />
              </linearGradient>
            </defs>
            <g transform={`translate(${24 - row * 4.19} ${20.6 + row * 18.39}) skewY(5)`}>
              <path fill="#62452e" d="M4 0h57v1.35l-6 5H-2V5Z" />
              <path fill={`url(#oak-${row})`} d="M4 0h57l-6 5H-2Z" />
              <path fill="#936e50" d="M-2 5h57v1H-2Z" />
              <path stroke="#e0bd99" strokeWidth=".22" d="M-2 5h57" />
              <path data-rail={row} d="M1 2.5h57" fill="none" />
            </g>
          </svg>
        ))}
      </div>
      <div className={styles.albumCaption} aria-live="polite" aria-atomic="true">
        {displayAlbum && track ? (
          <div ref={anchorRef} className={styles.widgetFlight} aria-hidden />
        ) : (
          <><strong>Pick a record</strong><span>Select an album to play it on the gramophone.</span></>
        )}
      </div>
      </div>

    </div>
  );
  return <>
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

      {room && createPortal(scene, room)}
      {track && (<div ref={widgetRef} className={styles.floatingPlayer} role="region" aria-label="Now playing">
            <WidgetInner
              track={track}
              playing={playing}
              progress={progress}
              currentTime={currentTime}
              duration={duration}
              canSeek={canSeek}
              playbackError={playbackError}
              docked
              expanded={expanded}
              onToggle={togglePlay}
              onToggleExpand={() => setExpanded((v) => !v)}
              onSeek={seek}
              onClose={stop}
            />
          </div>)}
  </>;
}
