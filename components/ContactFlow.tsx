"use client";

import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";

/**
 * Guided contact intake.
 *
 * Instead of opening on an empty name/email/message form, the page asks what
 * the visitor wants and branches from there. Fields only appear once someone
 * has answered, so the people who do reach them have already shown intent,
 * and every answer travels with the message as context.
 *
 * The tree is data: each step is a question with options, and an option
 * either names the next step or ends the flow with `next: "form"`.
 */

type StepKey = string;

type Option = {
  label: string;
  /** Short line that carries the answer into the email */
  value?: string;
  next: StepKey | "form";
  /** Optional one-liner under the option */
  hint?: string;
};

type Step = {
  question: string;
  options: Option[];
};

const steps: Record<StepKey, Step> = {
  start: {
    question: "What brings you here?",
    options: [
      { label: "I am hiring", next: "hiring", hint: "Internship, new grad, or contract" },
      { label: "I need a site or app built", next: "build", hint: "For a business or an organisation" },
      { label: "Research collaboration", next: "research", hint: "A study, a paper, or a tool" },
      { label: "Something else", value: "Something else", next: "form" },
    ],
  },
  hiring: {
    question: "What kind of role?",
    options: [
      { label: "Summer 2027 internship", next: "hiringStage" },
      { label: "New grad, starting 2027", next: "hiringStage" },
      { label: "Contract or part-time, now", next: "hiringStage" },
      { label: "Still working that out", next: "hiringStage" },
    ],
  },
  hiringStage: {
    question: "Where are you in the process?",
    options: [
      { label: "Ready to talk this week", next: "form" },
      { label: "Screening candidates now", next: "form" },
      { label: "Early, building a shortlist", next: "form" },
    ],
  },
  build: {
    question: "What do you need built?",
    options: [
      { label: "A new site from scratch", next: "buildWhen" },
      { label: "A rebuild of something that exists", next: "buildWhen" },
      { label: "Booking, accounts, or payments", next: "buildWhen" },
      { label: "Not sure yet, I need advice", next: "buildWhen" },
    ],
  },
  buildWhen: {
    question: "When do you want it live?",
    options: [
      { label: "As soon as possible", next: "form" },
      { label: "In the next few months", next: "form" },
      { label: "No date yet, exploring", next: "form" },
    ],
  },
  research: {
    question: "What area?",
    options: [
      { label: "HCI or a user study", next: "form" },
      { label: "Data analysis and visualization", next: "form" },
      { label: "CS education", next: "form" },
      { label: "Another area", next: "form" },
    ],
  },
};

type Answer = { label: string; value: string };

export function ContactFlow() {
  const [key, setKey] = useState<StepKey | "form">("start");
  const [answers, setAnswers] = useState<Answer[]>([]);
  /** The steps walked, so Back returns the way it came rather than guessing */
  const [history, setHistory] = useState<StepKey[]>([]);

  function choose(step: StepKey, option: Option) {
    setAnswers((prev) => [
      ...prev,
      { label: steps[step].question, value: option.value ?? option.label },
    ]);
    setHistory((prev) => [...prev, step]);
    setKey(option.next);
  }

  function back() {
    setHistory((prev) => {
      const last = prev[prev.length - 1];
      if (last === undefined) return prev;
      setKey(last);
      setAnswers((a) => a.slice(0, -1));
      return prev.slice(0, -1);
    });
  }

  const step = key === "form" ? null : steps[key];
  const progress = answers.length;
  const stepCount = 4;

  return (
    <div className="relative flex flex-col gap-8">
      {progress > 0 && (
        <button
          type="button"
          onClick={back}
          className="absolute right-0 top-0 font-mono text-[12px] tracking-[0.12em] text-fg-faint uppercase transition-colors hover:text-fg"
        >
          &#8592; Back
        </button>
      )}
      {answers.length > 0 && (
        <ol className="flex flex-col gap-2 border-l border-line pl-5 pr-20" aria-label="Your answers">
          {answers.map((answer) => (
            <li key={answer.label} className="text-sm text-fg-soft">
              <span className="font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                {answer.label}
              </span>
              <span className="mt-0.5 block text-fg">{answer.value}</span>
            </li>
          ))}
        </ol>
      )}

      {step ? (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="display-md font-semibold text-fg">{step.question}</h2>
            <span className="shrink-0 font-mono text-base tracking-[0.12em] text-fg-faint">{progress + 1}/{stepCount}</span>
          </div>

          <div className="flex flex-col gap-3">
            {step.options.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => choose(key as StepKey, option)}
                className="group flex items-center justify-between gap-6 rounded-[4px] border border-line px-5 py-4 text-left transition-colors duration-200 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
              >
                <span>
                  <span className="block font-medium text-fg transition-colors duration-200 group-hover:text-accent">
                    {option.label}
                  </span>
                  {option.hint && (
                    <span className="mt-1 block text-sm text-fg-soft">{option.hint}</span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-fg-faint transition-colors duration-200 group-hover:text-accent"
                >
                  &#8594;
                </span>
              </button>
            ))}
          </div>

        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="display-md font-semibold text-fg">Where do I reach you?</h2>
            <span className="shrink-0 font-mono text-base tracking-[0.12em] text-fg-faint">{progress + 1}/{stepCount}</span>
          </div>
          <ContactForm context={answers} />
        </div>
      )}
    </div>
  );
}
