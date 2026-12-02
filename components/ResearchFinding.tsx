import type { ResearchFindingData } from "@/data/research";

/** An editorial finding row with a divider instead of a card. */
export function ResearchFinding({ finding }: { finding: ResearchFindingData }) {
  return (
    <figure className="grid gap-4 border-t border-line py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 sm:py-7">
      <figcaption>
        {finding.emphasis && <p className="eyebrow text-accent">Key finding</p>}
        <h3 className={`${finding.emphasis ? "mt-3 text-xl sm:text-2xl" : "text-lg sm:text-xl"} font-semibold text-fg`}>
          {finding.label}
        </h3>
        <p className={`max-w-[58ch] leading-relaxed text-fg-soft ${finding.emphasis ? "mt-3 text-[1.0625rem]" : "mt-2 text-sm"}`}>
          {finding.detail}
        </p>
      </figcaption>
      <p className={`${finding.emphasis ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"} whitespace-nowrap font-mono font-medium text-fg sm:pt-1`}>
        {finding.value}
      </p>
    </figure>
  );
}
