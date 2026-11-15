import { site } from "@/data/site";

/**
 * Resume block. Candidate-first: the software engineering version is the
 * answer to "what are you", so it gets the page. The AI/ML and data cuts stay
 * downloadable underneath for roles that lean that way, but they no longer
 * sit as three equal tabs, which read as hedging.
 *
 * Files live in public/resume/ and are listed in data/site.ts; the first
 * entry is the default. No client state, so this ships no JS.
 */
export function ResumeSwitcher() {
  const [primary, ...secondary] = site.resumes;

  return (
    <div>
      <p className="eyebrow">{primary.label}</p>
      <p className="prose-measure mt-5">{primary.blurb}</p>

      <ul className="mt-6 flex flex-col gap-2 font-mono text-[12px] tracking-[0.06em] text-fg-soft">
        {primary.focus.map((f) => (
          <li key={f} className="flex gap-3">
            <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-accent" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={primary.file} download={primary.downloadName} className="btn btn-primary">
          Download PDF
        </a>
        <a
          href={primary.file}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Open in new tab
        </a>
      </div>

      <div className="mt-12 border-t border-line pt-6">
        <p className="eyebrow">Also available</p>
        <ul className="mt-5 flex flex-col divide-y divide-line border-y border-line">
          {secondary.map((r) => (
            <li key={r.key} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-4">
              <span className="text-sm text-fg">{r.label}</span>
              <a
                href={r.file}
                download={r.downloadName}
                className="footer-link font-mono text-[11px] tracking-[0.14em] uppercase"
              >
                Download PDF
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
