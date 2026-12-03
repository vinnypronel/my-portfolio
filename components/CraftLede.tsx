import styles from "./craft-lede.module.css";

/**
 * Kept from the old Design section of /hobbies (removed from that page).
 * Each craft word is set in the thing it names: a code chip, the serif for
 * typography, a gradient for color, wide tracking for spacing, and a slow
 * drift for motion. Not rendered anywhere yet; drop it into any page:
 *
 *   import { CraftLede } from "@/components/CraftLede";
 *   <CraftLede />
 */
export function CraftLede({ className = "" }: { className?: string }) {
  return (
    <p className={`${styles.lede} ${className}`}>
      Even away from <span className={styles.code}>code</span>, I pay attention to{" "}
      <span className={styles.type}>typography</span>,{" "}
      <span className={styles.color}>color</span>,{" "}
      <span className={styles.spacing}>spacing</span>, and{" "}
      <span className={styles.motion}>motion</span>.
    </p>
  );
}
