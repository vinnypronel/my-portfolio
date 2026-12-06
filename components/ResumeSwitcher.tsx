"use client";

import { useState } from "react";
import { site } from "@/data/site";

type ResumeKey = (typeof site.resumes)[number]["key"];

export function ResumeSwitcher() {
  const [activeKey, setActiveKey] = useState<ResumeKey>(site.resumes[0].key);
  const active = site.resumes.find((resume) => resume.key === activeKey) ?? site.resumes[0];

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <p className="eyebrow">Resume</p>
        <h1 className="display-xl mt-6 font-semibold text-fg">Three versions.<br />Read them here.</h1>
        <p className="prose-measure mt-8">
          Pick the version tailored to the role: <span className="ink-strong">Software Engineering</span>,{" "}
          <span className="ink-chroma">AI &amp; ML</span>, or <span className="ink-serif">Data</span>. Every version reads inline or downloads as a{" "}
          <span className="ink-code">.PDF</span>.
        </p>

        <div className="mt-10" role="tablist" aria-label="Resume versions">
          {site.resumes.map((resume, index) => (
            <button
              key={resume.key}
              id={`resume-tab-${resume.key}`}
              type="button"
              role="tab"
              aria-selected={resume.key === active.key}
              aria-controls="resume-preview"
              onClick={() => setActiveKey(resume.key)}
              className={`group flex w-full items-center gap-5 border-t border-line py-5 text-left transition-colors last:border-b focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${resume.key === active.key ? "text-fg" : "text-fg-soft hover:text-fg"}`}
            >
              <span className="font-mono text-xs text-fg-faint">{String(index + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-base font-medium">{resume.label}</span>
              <span aria-hidden="true" className={`text-accent transition-opacity ${resume.key === active.key ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>↗</span>
            </button>
          ))}
        </div>

        <div className="mt-8" aria-live="polite">
          <p className="eyebrow">{active.label} focus</p>
          <p className="mt-4 leading-relaxed text-fg-soft">{active.blurb}</p>
          <ul className="mt-5 space-y-2 font-mono text-xs text-fg-soft">
            {active.focus.map((item) => (
              <li key={item} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-accent" />{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={active.file} download={active.downloadName} className="btn btn-primary">Download PDF</a>
          <a href={active.file} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Open PDF ↗</a>
        </div>
      </div>

      <section
        id="resume-preview"
        role="tabpanel"
        aria-labelledby={`resume-tab-${active.key}`}
        className="min-w-0 lg:col-span-8"
      >
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-4">
          <p className="eyebrow">On-page preview</p>
          <div className="flex items-baseline gap-5">
            <p className="font-mono text-xs text-fg-soft">{active.label}</p>
            <a href={active.file} download={active.downloadName} className="link-sweep font-mono text-xs tracking-[0.12em] text-fg uppercase">
              Download ↓
            </a>
          </div>
        </div>
        <iframe
          key={active.key}
          src={`${active.file}#toolbar=0&navpanes=0&view=FitH`}
          title={`${active.label} resume PDF`}
          className="w-full border border-line bg-white"
          style={{ height: "min(85svh, 1050px)" }}
        />
        <p className="mt-3 text-sm text-fg-soft">
          If your browser cannot show the PDF here, <a href={active.file} target="_blank" rel="noopener noreferrer" className="link-sweep text-fg">open it directly ↗</a>.
        </p>
      </section>
    </div>
  );
}
