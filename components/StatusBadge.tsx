import type { ProjectStatus } from "@/data/projects";

/**
 * Status label for active or upcoming work. Plain tracked mono type with no
 * pill background or status dot; planned work stays muted.
 */
export function StatusBadge({
  status,
  label,
}: {
  status: ProjectStatus;
  /** optional label override, e.g. "Ongoing development" */
  label?: string;
}) {
  const text = label ?? (status === "in-progress" ? "In progress" : "Planned");
  const live = status === "in-progress";

  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] tracking-[0.18em] uppercase ${
        live ? "text-accent" : "text-fg-faint"
      }`}
    >
      {text}
    </span>
  );
}
