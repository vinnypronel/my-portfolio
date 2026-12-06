"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import styles from "./scroll-word-carousel.module.css";

const lines = [
  { text: <>Baseball is easily my <em>favorite sport.</em></>, className: styles.rowBlue },
  { text: <>The <span className={styles.logoWord}><img src="/hobbies/yankees-ny-mark.svg" alt="" aria-hidden="true" />Yankees</span> have always been my favorite team.</>, className: styles.rowWarm },
  { text: <>With the <span className={styles.logoWord}><img src="/hobbies/giants-ny.png" alt="" aria-hidden="true" />Giants</span> taking over in the fall.</>, className: styles.rowBlue },
  { text: <>The details matter more than <strong>the highlight.</strong></>, className: styles.rowGreen },
  { text: <>Still learning, <em>still showing up.</em></>, className: styles.rowWarm },
];

function ScrollLine({ line, index, progress }: { line: typeof lines[number]; index: number; progress: MotionValue<number> }) {
  const end = Math.max(1, index) / lines.length;
  // The text column is capped, so its width cannot clear a wide viewport.
  const x = useTransform(progress, [end - 0.14, end], [index === 0 ? "0vw" : "100vw", "0vw"]);
  return <motion.p className={`${styles.line} ${line.className}`} style={{ x, opacity: 1 }}>{line.text}</motion.p>;
}

export function ScrollWordCarousel() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const videoOpacity = 1;
  const videoScale = useTransform(scrollYProgress, [0.2, 0.32, 0.62, 0.75], [0.86, 1, 1, 0.92]);

  return (
    <section id="baseball" ref={ref} className={styles.section} aria-label="Why baseball matters to Vincent">
      <div className={styles.stickyStage}>
        <div className={styles.content}>
          <p className={styles.opener}>Here’s a little more about myself.</p>
          <div className={styles.lineField} aria-live="polite">
            {lines.map((line, index) => <ScrollLine key={index} line={line} index={index} progress={scrollYProgress} />)}
          </div>
          <motion.figure className={styles.videoCard} style={{ opacity: videoOpacity, scale: videoScale }}>
            <video autoPlay muted loop playsInline poster="/hobbies/judge-ump-cam.webp" aria-label="Baseball game footage">
              <source src="/hobbies/judge-ump-cam.mp4" type="video/mp4" />
            </video>
            <figcaption>Night game energy · Bronx, NY</figcaption>
          </motion.figure>
          <p className={styles.scrollHint}>Keep scrolling <span aria-hidden="true">↓</span></p>
        </div>
      </div>
    </section>
  );
}
