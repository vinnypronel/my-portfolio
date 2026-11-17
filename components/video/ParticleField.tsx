"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Canvas bokeh field. Replaces the generated particle clip that used to sit
 * behind the scrub section.
 *
 * Why canvas: the clip was a 960x540 file stretched across a full-bleed
 * h-screen section, a 2x upscale on a 1080p display, and its source capped at
 * 1120x630 after the watermark crop. A canvas renders at the device pixel
 * ratio, so it is sharp at 1920, on a retina laptop, and at 4K, for about 3KB
 * instead of 2.7MB. It also takes its colour from --color-accent, so it can
 * never drift out of sync with the theme the way a pre-graded clip does.
 *
 * The field is deterministic: every particle's position is a pure function of
 * (seed, elapsed time, progress). Scrubbing backwards retraces exactly, which
 * a video seek only approximates.
 */

const COUNT = 175;
const LAYERS = 3;
/** Sprite bitmap size in CSS px. Drawn scaled, so this is a quality budget. */
const SPRITE_PX = 128;

/** Small deterministic PRNG, so the layout is identical on every render. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const m = hex.trim().replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const n = Number.parseInt(full, 16);
  return Number.isNaN(n) ? [216, 162, 74] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * One particle bitmap. `ring` biases brightness toward the rim, which is what
 * makes an out-of-focus highlight read as bokeh rather than as a blurred dot.
 */
function makeSprite(rgb: [number, number, number], ring: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = SPRITE_PX;
  c.height = SPRITE_PX;
  const g = c.getContext("2d");
  if (!g) return c;
  const r = SPRITE_PX / 2;
  const [red, grn, blu] = rgb;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  if (ring) {
    grad.addColorStop(0, `rgba(${red},${grn},${blu},0.34)`);
    grad.addColorStop(0.55, `rgba(${red},${grn},${blu},0.44)`);
    grad.addColorStop(0.84, `rgba(${red},${grn},${blu},0.78)`);
    grad.addColorStop(0.97, `rgba(${red},${grn},${blu},0.14)`);
    grad.addColorStop(1, `rgba(${red},${grn},${blu},0)`);
  } else {
    grad.addColorStop(0, `rgba(${red},${grn},${blu},1)`);
    grad.addColorStop(0.28, `rgba(${red},${grn},${blu},0.5)`);
    grad.addColorStop(0.65, `rgba(${red},${grn},${blu},0.12)`);
    grad.addColorStop(1, `rgba(${red},${grn},${blu},0)`);
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, SPRITE_PX, SPRITE_PX);
  return c;
}

interface Particle {
  /** normalised 0..1 home position */
  x: number;
  y: number;
  /** drawn diameter in CSS px */
  size: number;
  layer: number;
  sprite: number;
  alpha: number;
  phase: number;
  speed: number;
}

const TAU = Math.PI * 2;

function buildParticles(): Particle[] {
  const rand = mulberry32(0x5eed1);
  return Array.from({ length: COUNT }, () => {
    const layer = Math.floor(rand() * LAYERS);
    const depth = (layer + 1) / LAYERS;

    // Far layer is mostly sharp pinpoints. Without a population of genuinely
    // bright small specks the field flattens into uniform mid-grey blobs and
    // stops reading as "glowing particles" at all.
    if (layer === 0 && rand() > 0.34) {
      return {
        x: rand(),
        y: rand(),
        size: 2 + rand() * 5,
        layer,
        sprite: rand() > 0.3 ? 0 : 2,
        alpha: 0.55 + rand() * 0.45,
        phase: rand() * TAU,
        speed: 0.06 + rand() * 0.22,
      };
    }

    // Everything else is defocused: bigger, softer, dimmer with depth.
    const size = 8 + rand() * 14 + depth * depth * 62;
    return {
      x: rand(),
      y: rand(),
      size,
      layer,
      sprite: rand() > 0.22 ? 1 : 2,
      alpha: (0.22 + rand() * 0.46) * (1.1 - depth * 0.4),
      phase: rand() * TAU,
      speed: 0.06 + rand() * 0.22,
    };
  });
}

export function ParticleField({
  progressRef,
  mode = "animated",
  className = "",
}: {
  /** 0..1, written by whatever drives the scrub. Read every frame. */
  progressRef?: RefObject<number>;
  mode?: "animated" | "static";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const accent = getComputedStyle(document.documentElement)
      // The field is additive, so it only reads on a dark ground. It lives in
      // the one deliberately dark section, where the accent is amber: teal
      // only reaches 3.73:1 there, amber reaches 7.92:1.
      .getPropertyValue("--color-dark-accent")
      .trim();
    const rgb = hexToRgb(accent || "#d8a24a");
    // A touch of near-white keeps the field from reading as a single flat hue.
    const sprites = [
      makeSprite(rgb, false),
      makeSprite(rgb, true),
      makeSprite([246, 240, 228], false),
    ];
    const particles = buildParticles();

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    /** Wrap with a margin so sprites slide off instead of popping. */
    const wrap = (v: number, span: number, pad: number) => {
      const range = span + pad * 2;
      return (((v + pad) % range) + range) % range - pad;
    };

    const draw = (elapsed: number) => {
      const progress = progressRef?.current ?? 0;
      ctx.clearRect(0, 0, w, h);
      // Additive: overlapping highlights build up, which is what sells glow
      // against a near-black background.
      ctx.globalCompositeOperation = "lighter";

      for (const p of particles) {
        const depth = (p.layer + 1) / LAYERS;
        const pad = p.size;
        const drift = elapsed * p.speed;
        const x = wrap(
          p.x * w + Math.cos(drift + p.phase) * 26 * depth + progress * w * 0.4 * depth,
          w,
          pad
        );
        const y = wrap(
          p.y * h + Math.sin(drift * 0.78 + p.phase) * 18 * depth - progress * h * 0.22 * depth,
          h,
          pad
        );
        // Slow breath on brightness, offset per particle so it never pulses
        // in unison.
        const twinkle = 0.82 + Math.sin(drift * 1.7 + p.phase * 2) * 0.18;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * twinkle));
        ctx.drawImage(sprites[p.sprite], x - p.size / 2, y - p.size / 2, p.size, p.size);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    if (mode === "static") {
      draw(0);
      const ro = new ResizeObserver(() => {
        resize();
        draw(0);
      });
      ro.observe(parent);
      return () => ro.disconnect();
    }

    // Animate only while the section is actually on screen.
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let elapsed = 0;

    const frame = (now: number) => {
      // Clamp dt so a backgrounded tab does not jump the field on return.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      draw(elapsed);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "100px" }
    );
    io.observe(parent);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => resize());
    ro.observe(parent);

    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [progressRef, mode]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
