"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import styles from "./record-player.module.css";

export type Track = {
  title: string;
  artist: string;
  duration: string;
  art: string;
  spotifyId: string;
  /** Primary + backup YouTube IDs for full-length track playback. */
  youtubeIds: [string, string];
  /** Direct AAC fallback stream if YouTube is blocked by an extension/network. */
  previewUrl: string;
  /** Optional local full-track MP3/M4A path (e.g. "/hobbies/audio/team.mp3"). */
  audioSrc?: string;
};

/* ---------- Minimal YouTube IFrame Player API types ---------- */

type YTPlayer = {
  loadVideoById: (videoId: string, startSeconds?: number) => void;
  cueVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setVolume: (volume: number) => void;
  unMute: () => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement,
    opts: {
      width?: string | number;
      height?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: (e: { data: number; target: YTPlayer }) => void;
      };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace | null> | null = null;
function loadYouTubeApi(timeoutMs = 3000): Promise<YTNamespace | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytApiPromise) {
    ytApiPromise = new Promise<YTNamespace | null>((resolve) => {
      const timer = window.setTimeout(() => resolve(null), timeoutMs);
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        window.clearTimeout(timer);
        resolve(window.YT ?? null);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timer);
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }
  return ytApiPromise;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* Tonearm angles (deg): parked, lead-in groove, run-out groove. */
const ARM_REST = 0;
const ARM_START = 28;
const ARM_END = 45;

type Arm = "rest" | "cued";
type Mode = "yt" | "audio";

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
  docked,
  onToggle,
  onSeek,
  onClose,
}: {
  track: Track;
  playing: boolean;
  progress: number;
  docked: boolean;
  onToggle: () => void;
  onSeek: (ratio: number) => void;
  onClose: () => void;
}) {
  const handleBarClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio);
  };

  return (
    <div className={styles.widgetCard} data-playing={playing ? "" : undefined} data-docked={docked ? "" : undefined}>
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

      <div className={styles.widgetBody}>
        <div className={styles.widgetStatusRow}>
          <span className={styles.eq} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span>{playing ? "Now spinning" : "On the platter"}</span>
        </div>
        <strong className={styles.widgetTitle}>
          {track.title}, <span className={styles.widgetBy}>By {track.artist}</span>
        </strong>
      </div>

      <div className={styles.widgetActions}>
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
          <button
            type="button"
            className={styles.widgetDismiss}
            onClick={onClose}
            aria-label="Stop music and close player"
            title="Stop"
          >
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3.5 3.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <div
        className={styles.widgetProgress}
        onClick={handleBarClick}
        role="slider"
        tabIndex={-1}
        aria-label="Seek position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}

export function RecordPlayer({ tracks }: { tracks: Track[] }) {
  const reduce = useReducedMotionSafe();
  const [mounted, setMounted] = useState(false);

  const [current, setCurrent] = useState<number | null>(null);
  const [ejecting, setEjecting] = useState<number | null>(null);
  const [inFlight, setInFlight] = useState<number | null>(null);
  const [arm, setArm] = useState<Arm>("rest");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDocked, setIsDocked] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const ytHostRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const ytReadyPromiseRef = useRef<Promise<YTPlayer | null> | null>(null);
  const ytAttemptRef = useRef<0 | 1>(0);
  const modeRef = useRef<Mode>("yt");

  const audioRef = useRef<HTMLAudioElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const widgetSourceRef = useRef<HTMLDivElement>(null);
  const widgetTargetRef = useRef<HTMLDivElement>(null);
  const widgetFlightRef = useRef<HTMLDivElement>(null);
  const vinylRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tokenRef = useRef(0);
  const currentRef = useRef<number | null>(null);
  currentRef.current = current;
  const playingRef = useRef(false);
  playingRef.current = playing;
  const scheduleFlightRef = useRef<(() => void) | null>(null);

  useEffect(() => setMounted(true), []);

  const fallbackToAudio = useCallback(
    (index: number) => {
      modeRef.current = "audio";
      const audio = audioRef.current;
      if (!audio) return;
      audio.src = tracks[index].audioSrc ?? tracks[index].previewUrl;
      audio.currentTime = 0;
      void audio.play().catch(() => {});
    },
    [tracks],
  );

  /* Initialize hidden full-length YouTube player once the user nears #music. */
  const ensureYtPlayer = useCallback((): Promise<YTPlayer | null> => {
    if (ytReadyPromiseRef.current) return ytReadyPromiseRef.current;
    ytReadyPromiseRef.current = loadYouTubeApi(3000).then((YT) => {
      if (!YT || !ytHostRef.current) return null;
      return new Promise<YTPlayer | null>((resolve) => {
        const mount = document.createElement("div");
        ytHostRef.current?.appendChild(mount);
        const safety = window.setTimeout(() => resolve(null), 3500);
        try {
          new YT.Player(mount, {
            width: 200,
            height: 200,
            playerVars: {
              autoplay: 0,
              controls: 0,
              disablekb: 1,
              fs: 0,
              iv_load_policy: 3,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin,
            },
            events: {
              onReady: (e) => {
                window.clearTimeout(safety);
                e.target.unMute();
                e.target.setVolume(100);
                ytPlayerRef.current = e.target;
                resolve(e.target);
              },
              onStateChange: (e) => {
                if (modeRef.current !== "yt") return;
                // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
                if (e.data === 1) {
                  setPlaying(true);
                } else if (e.data === 2) {
                  setPlaying(false);
                } else if (e.data === 0) {
                  setPlaying(false);
                  setProgress(0);
                  setArm("rest");
                }
              },
              onError: (e) => {
                const idx = currentRef.current;
                if (idx === null || modeRef.current !== "yt") return;
                if (ytAttemptRef.current === 0) {
                  ytAttemptRef.current = 1;
                  e.target.loadVideoById(tracks[idx].youtubeIds[1]);
                } else {
                  fallbackToAudio(idx);
                }
              },
            },
          });
        } catch {
          window.clearTimeout(safety);
          resolve(null);
        }
      });
    });
    return ytReadyPromiseRef.current;
  }, [fallbackToAudio, tracks]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          void ensureYtPlayer();
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [ensureYtPlayer]);

  /* Poll YouTube playback position while full-track audio is spinning. */
  useEffect(() => {
    if (!playing || modeRef.current !== "yt") return;
    const id = window.setInterval(() => {
      const p = ytPlayerRef.current;
      if (!p || modeRef.current !== "yt") return;
      const dur = p.getDuration?.() ?? 0;
      const cur = p.getCurrentTime?.() ?? 0;
      if (dur > 0) setProgress(Math.min(1, cur / dur));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      ytPlayerRef.current?.destroy();
      ytPlayerRef.current = null;
      ytReadyPromiseRef.current = null;
    },
    [],
  );

  const track = current !== null ? tracks[current] : null;
  const hasTrack = track !== null;

  /* HeroSocials-style scroll flight: while a track is active, scrolling away
     from the turntable flies the Spotify widget from beneath the deck over to
     the right side of the screen, and scrolling back flies it home. */
  useLayoutEffect(() => {
    const source = widgetSourceRef.current;
    const target = widgetTargetRef.current;
    const floating = widgetFlightRef.current;
    const deck = deckRef.current;
    if (!mounted || !hasTrack || !source || !target || !floating || !deck) {
      scheduleFlightRef.current = null;
      setIsDocked(false);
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
      const to = target.getBoundingClientRect();
      const deckRect = deck.getBoundingClientRect();
      if (!from.width || !to.width) return;

      const headerBottom =
        document.querySelector<HTMLElement>("[data-site-header]")?.getBoundingClientRect().bottom ?? 72;

      const scrolledAway = deckRect.bottom < headerBottom + 40 || deckRect.top > window.innerHeight - 60;
      const shouldDock = scrolledAway && (playingRef.current || docked);

      const width = shouldDock ? to.width : from.width;
      const nextTransform = shouldDock
        ? `translate3d(${to.left}px, ${to.top}px, 0)`
        : `translate3d(${from.left}px, ${from.top}px, 0)`;

      floating.style.width = `${width}px`;
      floating.style.visibility = "visible";

      if (!initialized || reduced) {
        animation?.cancel();
        animation = null;
        floating.style.transform = nextTransform;
      } else if (shouldDock !== docked) {
        const currentTransform = getComputedStyle(floating).transform;
        animation?.cancel();
        floating.style.transform = nextTransform;
        const active = floating.animate(
          [
            { transform: currentTransform, width: `${docked ? to.width : from.width}px` },
            { transform: nextTransform, width: `${width}px` },
          ],
          { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        animation = active;
        active.onfinish = () => {
          if (animation === active) animation = null;
        };
      } else if (!animation) {
        floating.style.transform = nextTransform;
      }

      if (docked !== shouldDock) {
        docked = shouldDock;
        setIsDocked(shouldDock);
      }
      initialized = true;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scheduleFlightRef.current = schedule;

    const observer = new ResizeObserver(schedule);
    observer.observe(source);
    observer.observe(target);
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

  /* Fly a copy of the card's vinyl onto the platter. */
  const flyToPlatter = useCallback(
    async (index: number) => {
      const from = vinylRefs.current[index]?.getBoundingClientRect();
      const slot = slotRef.current;
      if (!from || !slot) return;

      let to = slot.getBoundingClientRect();
      const onScreen = (r: DOMRect) => r.top >= 0 && r.bottom <= window.innerHeight;

      const clone = document.createElement("div");
      clone.className = styles.flyRecord;
      const label = document.createElement("img");
      label.src = tracks[index].art;
      label.alt = "";
      clone.appendChild(label);

      if (!onScreen(to) || !onScreen(from)) {
        slot.scrollIntoView({ behavior: "smooth", block: "center" });
        await sleep(650);
        to = slot.getBoundingClientRect();
        Object.assign(clone.style, {
          left: `${to.left}px`,
          top: `${to.top}px`,
          width: `${to.width}px`,
          height: `${to.height}px`,
        });
        document.body.appendChild(clone);
        await clone.animate(
          [
            { transform: "translateY(-30%) scale(1.15)", opacity: 0 },
            { transform: "translateY(0) scale(1)", opacity: 1 },
          ],
          { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" },
        ).finished;
        clone.remove();
        return;
      }

      Object.assign(clone.style, {
        left: `${from.left}px`,
        top: `${from.top}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
      });
      document.body.appendChild(clone);
      const dx = to.left - from.left;
      const dy = to.top - from.top;
      const s = to.width / from.width;
      const lift = Math.min(160, Math.abs(dx) * 0.25 + 60);
      await clone.animate(
        [
          { transform: "translate(0,0) scale(1) rotate(0deg)", filter: "drop-shadow(0 10px 18px rgb(0 0 0 / .45))" },
          {
            offset: 0.55,
            transform: `translate(${dx * 0.55}px, ${dy * 0.55 - lift}px) scale(${1 + (s - 1) * 0.55 + 0.08}) rotate(220deg)`,
            filter: "drop-shadow(0 40px 40px rgb(0 0 0 / .4))",
          },
          { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(360deg)`, filter: "drop-shadow(0 4px 6px rgb(0 0 0 / .5))" },
        ],
        { duration: 950, easing: "cubic-bezier(.45,.05,.25,1)", fill: "forwards" },
      ).finished;
      clone.remove();
    },
    [tracks],
  );

  const togglePlay = useCallback(() => {
    if (currentRef.current === null) return;
    if (modeRef.current === "yt" && ytPlayerRef.current) {
      const st = ytPlayerRef.current.getPlayerState?.();
      if (st === 1) {
        ytPlayerRef.current.pauseVideo();
      } else {
        setArm("cued");
        ytPlayerRef.current.playVideo();
      }
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setArm("cued");
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const seek = useCallback((ratio: number) => {
    if (currentRef.current === null) return;
    setProgress(ratio);
    if (modeRef.current === "yt" && ytPlayerRef.current) {
      const dur = ytPlayerRef.current.getDuration?.() ?? 0;
      if (dur > 0) ytPlayerRef.current.seekTo(dur * ratio, true);
      return;
    }
    const audio = audioRef.current;
    if (audio && audio.duration > 0) {
      audio.currentTime = audio.duration * ratio;
    }
  }, []);

  const select = useCallback(
    async (index: number) => {
      const token = ++tokenRef.current;
      const alive = () => tokenRef.current === token;

      // Same record already on the platter: toggle play / pause.
      if (index === currentRef.current) {
        togglePlay();
        return;
      }

      ytPlayerRef.current?.pauseVideo?.();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = tracks[index].audioSrc ?? tracks[index].previewUrl;
        audio.currentTime = 0;
      }

      const ytPromise = tracks[index].audioSrc ? Promise.resolve(null) : ensureYtPlayer();

      setEjecting(null);
      setInFlight(null);
      setPlaying(false);
      setProgress(0);

      if (currentRef.current !== null) {
        setArm("rest");
        await sleep(reduce ? 0 : 450);
        if (!alive()) return;
        setCurrent(null);
      }

      if (!reduce) {
        setEjecting(index);
        await sleep(360);
        if (!alive()) return;
        setInFlight(index);
        setEjecting(null);
        await flyToPlatter(index);
        if (!alive()) return;
      }

      setInFlight(null);
      setCurrent(index);

      await sleep(reduce ? 0 : 200);
      if (!alive()) return;
      setArm("cued");
      await sleep(reduce ? 0 : 650);
      if (!alive()) return;

      const yt = await ytPromise;
      if (!alive()) return;

      if (yt && !tracks[index].audioSrc) {
        modeRef.current = "yt";
        ytAttemptRef.current = 0;
        yt.unMute();
        yt.setVolume(100);
        yt.loadVideoById(tracks[index].youtubeIds[0]);
        window.setTimeout(() => {
          if (!alive() || modeRef.current !== "yt") return;
          const st = yt.getPlayerState?.();
          if (st !== 1 && st !== 2 && st !== 3) {
            fallbackToAudio(index);
          }
        }, 3200);
      } else {
        fallbackToAudio(index);
      }
    },
    [ensureYtPlayer, fallbackToAudio, flyToPlatter, reduce, togglePlay, tracks],
  );

  const stop = useCallback(() => {
    tokenRef.current++;
    ytPlayerRef.current?.stopVideo?.();
    audioRef.current?.pause();
    if (audioRef.current) audioRef.current.currentTime = 0;
    setEjecting(null);
    setInFlight(null);
    setPlaying(false);
    setProgress(0);
    setIsDocked(false);
    setArm("rest");
    setTimeout(() => setCurrent(null), reduce ? 0 : 450);
  }, [reduce]);

  const armAngle = arm === "rest" ? ARM_REST : ARM_START + (ARM_END - ARM_START) * progress;

  return (
    <div ref={sectionRef} className={styles.layout}>
      {/* Hidden 200×200 host for full-length YouTube audio playback */}
      <div ref={ytHostRef} className={styles.ytHiddenHost} aria-hidden="true" />

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => {
          if (modeRef.current === "audio") setPlaying(true);
        }}
        onPause={() => {
          if (modeRef.current === "audio") setPlaying(false);
        }}
        onTimeUpdate={(e) => {
          if (modeRef.current !== "audio") return;
          const el = e.currentTarget;
          if (el.duration > 0) setProgress(Math.min(1, el.currentTime / el.duration));
        }}
        onEnded={() => {
          if (modeRef.current !== "audio") return;
          setPlaying(false);
          setProgress(0);
          setArm("rest");
        }}
      />

      <div className={styles.deckColumn}>
        <div ref={deckRef} className={styles.deck} data-playing={playing && arm === "cued" ? "" : undefined}>
          <div className={styles.plinth}>
            <div className={styles.platter}>
              <div ref={slotRef} className={styles.recordSlot}>
                {track && (
                  <button
                    type="button"
                    className={styles.record}
                    onClick={togglePlay}
                    aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
                  >
                    <span className={styles.recordSpin}>
                      <span className={styles.recordLabel}>
                        <Image src={track.art} alt="" fill sizes="160px" />
                      </span>
                    </span>
                    <span className={styles.recordSheen} aria-hidden="true" />
                  </button>
                )}
                <span className={styles.spindle} aria-hidden="true" />
              </div>
            </div>

            <div className={styles.armBase} aria-hidden="true">
              <span className={styles.counterweight} />
            </div>
            <div
              className={styles.tonearm}
              style={{ "--arm": `${armAngle}deg` } as CSSProperties}
              data-moving={arm === "cued" && progress === 0 ? "" : undefined}
              aria-hidden="true"
            >
              <span className={styles.headshell} />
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
              <button type="button" className={styles.stopButton} onClick={stop} disabled={current === null}>
                Lift
              </button>
            </div>
          </div>
        </div>

        {!track ? (
          <div className={styles.nowPlaying} aria-live="polite">
            <span className={styles.nowLabel}>Turntable</span>
            <strong>Click any album sleeve to spin it</strong>
          </div>
        ) : (
          <div ref={widgetSourceRef} className={styles.widgetSlot} aria-hidden="true">
            <WidgetInner
              track={track}
              playing={playing}
              progress={progress}
              docked={false}
              onToggle={togglePlay}
              onSeek={seek}
              onClose={stop}
            />
          </div>
        )}
      </div>

      <ol className={styles.crate}>
        {tracks.map((t, index) => {
          const onDeck = current === index || inFlight === index;
          return (
            <li key={t.title}>
              <button
                type="button"
                className={styles.card}
                onClick={() => select(index)}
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
                      sizes="(min-width: 1024px) 22vw, (min-width: 560px) 45vw, 80vw"
                    />
                    {current === index && <span className={styles.badge}>{playing ? "Spinning" : "On deck"}</span>}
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
                <span className={styles.meta}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{t.title}</strong>
                    <small>{t.artist}</small>
                  </span>
                  <time>{t.duration}</time>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {mounted &&
        track &&
        createPortal(
          <>
            <div ref={widgetTargetRef} className={styles.widgetDockTarget} aria-hidden="true" />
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
                docked={isDocked}
                onToggle={togglePlay}
                onSeek={seek}
                onClose={stop}
              />
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
