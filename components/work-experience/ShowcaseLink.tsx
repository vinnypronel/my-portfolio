import Link from "next/link";
import type { ComponentProps, Ref } from "react";
import styles from "./showcase-link.module.css";

type ShowcaseLinkProps = {
  href: string;
  children: string;
  className?: string;
  tone?: "accent" | "dark";
  ref?: Ref<HTMLAnchorElement>;
  onNavigate?: ComponentProps<typeof Link>["onNavigate"];
  prefetch?: boolean;
  compact?: boolean;
  icon?: "back";
  ariaLabel?: string;
};

export function ShowcaseLink({ href, children, className, tone, ref, onNavigate, prefetch, compact, icon, ariaLabel }: ShowcaseLinkProps) {
  return (
    <Link
      ref={ref}
      href={href}
      prefetch={onNavigate ? false : prefetch}
      onNavigate={onNavigate}
      data-route-transition-off={onNavigate ? "" : undefined}
      data-tone={tone}
      data-compact={compact || undefined}
      data-icon={icon}
      aria-label={ariaLabel}
      data-press
      className={className ? `${styles.link} ${className}` : styles.link}
    >
      <span className={styles.topKey} aria-hidden="true" />
      {icon === "back" && <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg>}
      <span className={styles.label}>{children}</span>
      <span className={styles.bottomKey} aria-hidden="true" />
      <span className={styles.bottomKeySmall} aria-hidden="true" />
    </Link>
  );
}

type ShowcaseButtonProps = ComponentProps<"button"> & {
  children: string;
  tone?: "accent" | "dark";
  compact?: boolean;
};

export function ShowcaseButton({
  children,
  className,
  tone,
  compact,
  type = "button",
  ...rest
}: ShowcaseButtonProps) {
  return (
    <button
      type={type}
      data-tone={tone}
      data-compact={compact || undefined}
      data-press
      className={className ? `${styles.link} ${className}` : styles.link}
      {...rest}
    >
      <span className={styles.topKey} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
      <span className={styles.bottomKey} aria-hidden="true" />
      <span className={styles.bottomKeySmall} aria-hidden="true" />
    </button>
  );
}
