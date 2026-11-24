"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject, type TouchEvent } from "react";
import styles from "./deaf-shark-intro.module.css";

const slides = [
  { id: "strawberry-matcha", category: "Beverages", name: "Strawberry Matcha", price: "$7.75", video: "/work-experience/deaf-featured-strawberry-matcha.mp4", poster: "/work-experience/deaf-featured-strawberry-matcha.webp" },
  { id: "ocean-blend-bag", category: "Coffee Beans", name: "Ocean Blend", price: "$8.25", video: "/work-experience/deaf-featured-ocean-blend.mp4", poster: "/work-experience/deaf-featured-ocean-blend.png" },
  { id: "chicken-pesto", category: "Sandwiches", name: "Chicken Pesto", price: "$7.75", video: "/work-experience/deaf-featured-chicken-pesto.mp4", poster: "/work-experience/deaf-featured-chicken-pesto.jpg" },
] as const;

function useVisibleVideo(videoRef: RefObject<HTMLVideoElement | null>, src: string | undefined, paused = false) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const updatePlayback = () => {
      if (!inView || document.hidden || motion.matches || paused) { video.pause(); return; }
      if (video.getAttribute("src") !== src) video.setAttribute("src", src);
      if (video.paused) void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.05;
      updatePlayback();
    }, { threshold: 0.05 });
    observer.observe(video);
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, [videoRef, src, paused]);
}

export function DeafSharkCarousel({ active = true }: { active?: boolean }) {
  const [index, setIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<"next" | "prev">("next");
  const [soundOn, setSoundOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const touchCurrentRef = useRef<{ x: number; y: number } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const justSwipedRef = useRef(false);
  const slide = slides[index];

  useVisibleVideo(videoRef, active ? slide.video : undefined, !active);

  const select = useCallback((next: number, direction: "next" | "prev") => {
    setSwipeDirection(direction);
    setSoundOn(false);
    setIndex((next + slides.length) % slides.length);
  }, []);
  const goToNextSlide = useCallback(() => select(index + 1, "next"), [index, select]);
  const goToPrevSlide = useCallback(() => select(index - 1, "prev"), [index, select]);

  useEffect(() => {
    if (!active || soundOn) return;
    const timer = window.setInterval(goToNextSlide, 5000);
    return () => window.clearInterval(timer);
  }, [active, soundOn, index, goToNextSlide]);

  const markSwipe = () => {
    justSwipedRef.current = true;
    window.setTimeout(() => { justSwipedRef.current = false; }, 250);
  };
  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
    touchCurrentRef.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchMove = (event: TouchEvent) => {
    const touch = event.touches[0];
    touchCurrentRef.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchCurrentRef.current) return;
    const deltaX = touchCurrentRef.current.x - touchStartRef.current.x;
    const deltaY = touchCurrentRef.current.y - touchStartRef.current.y;
    const deltaTime = Date.now() - touchStartRef.current.time;
    touchStartRef.current = null;
    touchCurrentRef.current = null;
    if (Math.abs(deltaX) >= 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.1 && deltaTime < 1200) {
      markSwipe();
      if (deltaX < 0) goToNextSlide(); else goToPrevSlide();
    }
  };
  const handlePointerDown = (event: PointerEvent) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY, time: Date.now() };
  };
  const handlePointerUp = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !pointerStartRef.current) return;
    const deltaX = event.clientX - pointerStartRef.current.x;
    const deltaY = event.clientY - pointerStartRef.current.y;
    const deltaTime = Date.now() - pointerStartRef.current.time;
    pointerStartRef.current = null;
    if (Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.1 && deltaTime < 1200) {
      markSwipe();
      if (deltaX < 0) goToNextSlide(); else goToPrevSlide();
    }
  };
  const playWithSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setSoundOn(true);
    void video.play().catch(() => {});
  };

  return (
    <figure
      className={styles.menu}
      data-intro-menu
      aria-live="polite"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => { touchStartRef.current = null; touchCurrentRef.current = null; }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStartRef.current = null; }}
      onClickCapture={(event) => {
        if (!justSwipedRef.current) return;
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <div key={`${slide.id}-category`} className={`${styles.category} ${styles.textSwipe} ${swipeDirection === "prev" ? styles.swipePrev : ""}`}>{slide.category}</div>

      <div key={slide.id} className={`${styles.visualContainer} ${styles.visualSwipe} ${swipeDirection === "prev" ? styles.swipePrev : ""}`} data-intro-product>
        <div className={styles.videoWrap}>
          <video ref={videoRef} muted={!soundOn} loop playsInline preload="none" poster={slide.poster} className={styles.featuredVideo} />
          {!soundOn && <button type="button" className={styles.videoPlay} onClick={playWithSound} aria-label={`Play ${slide.name} video with sound`} title="Play video with sound"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></button>}
        </div>
      </div>

      <button type="button" className={`${styles.slideArrow} ${styles.previous}`} aria-label="Previous featured video" onClick={goToPrevSlide}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      <button type="button" className={`${styles.slideArrow} ${styles.next}`} aria-label="Next featured video" onClick={goToNextSlide}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" /></svg></button>

      <figcaption className={styles.caption}>
        <div key={`${slide.id}-caption`} className={`${styles.productText} ${styles.textSwipe} ${swipeDirection === "prev" ? styles.swipePrev : ""}`}><strong>{slide.name}</strong></div>
        <a className={styles.addButton} href="https://deafsharkcoffee.com/menu" target="_blank" rel="noreferrer" aria-label={`Add ${slide.name} to order`}><span>Add to order · {slide.price}</span></a>
      </figcaption>

      <div className={styles.dots} aria-label="Featured products">
        {slides.map((product, dotIndex) => {
          const isActive = dotIndex === index;
          return <button key={product.id} type="button" className={isActive ? styles.dotActive : undefined} onClick={() => select(dotIndex, dotIndex >= index ? "next" : "prev")} aria-label={`Show ${product.name}`} aria-pressed={isActive}><span className={styles.dotMark} aria-hidden="true">{isActive && <span key={`${product.id}-timer`} className={styles.dotFill} />}</span></button>;
        })}
      </div>
    </figure>
  );
}
