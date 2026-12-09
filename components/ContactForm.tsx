"use client";

import { useRef, useState, type FormEvent } from "react";
import { ShowcaseButton } from "@/components/work-experience/ShowcaseLink";
import { site } from "@/data/site";

type FormStatus = "idle" | "sending" | "sent" | "unavailable";
type FieldErrors = { name?: string; email?: string; message?: string };

/**
 * Contact form. Posts to /api/contact (Resend-ready; see the route file).
 *
 * Three failure modes are kept apart, because they need different responses:
 *  - the visitor mistyped something: fix it here, no mail app
 *  - the email service is not configured (503) or the send failed (502):
 *    nothing the visitor can fix, so offer the mail app as a way through
 *  - the request never landed: treated as the service being unreachable
 *
 * The mail app is offered as a link the visitor chooses, never a redirect
 * fired at them. A redirect loses the page, and with it everything they
 * typed. Here the message stays in the textarea in every failure case.
 */
export function ContactForm({ context = [] }: { context?: { label: string; value: string }[] } = {}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const draft = useRef({ name: "", email: "", message: "" });

  // Deliberately permissive. The server applies the real check; this only
  // catches the obvious slip before a pointless round trip.
  const looksLikeEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    // Honeypot: bots fill it, humans never see it
    const company = String(data.get("company") ?? "");
    if (company) return;

    const next: FieldErrors = {};
    if (!name) next.name = "Please add your name.";
    if (!email) next.email = "Please add your email.";
    else if (!looksLikeEmail(email)) next.email = "That email address does not look right.";
    // With answers in hand the note is optional: the summary is the message.
    if (!message && context.length === 0) next.message = "Please add a message.";

    setFieldErrors(next);
    if (Object.keys(next).length > 0) {
      // Drive focus from `next`, not from the DOM. Querying for
      // [aria-invalid] here reads the markup from before React has
      // re-rendered, so it never matches and focus goes nowhere.
      const first = (["name", "email", "message"] as const).find((k) => next[k]);
      if (first) form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    const summary = context.map((answer) => `${answer.label} ${answer.value}`).join("\n");
    const body = summary ? [summary, message].filter(Boolean).join("\n\n") : message;

    draft.current = { name, email, message: body };
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: body, company }),
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }

      if (res.status === 400) {
        // The visitor can fix this, so keep them here and say so.
        setStatus("idle");
        setFieldErrors({ email: "Please check your details and try again." });
        return;
      }

      setStatus("unavailable");
      setFormError(
        res.status === 503
          ? "Email delivery is not switched on yet, so this form could not send."
          : "The message could not be sent just now."
      );
    } catch {
      setStatus("unavailable");
      setFormError("The message could not be sent, the request did not get through.");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-l border-accent pl-6">
        <p className="display-md font-semibold text-fg">Message sent.</p>
        <p className="mt-3 text-fg-soft">Thanks for reaching out. I&rsquo;ll get back to you soon.</p>
      </div>
    );
  }

  const { name, email, message } = draft.current;
  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Portfolio enquiry from ${name || "a visitor"}`
  )}&body=${encodeURIComponent(
    message ? `${message}\n\n${name} (${email})` : ""
  )}`;

  const describedBy = (field: keyof FieldErrors) =>
    fieldErrors[field] ? `${field}-error` : undefined;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="eyebrow">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={200}
            readOnly={status === "sending"}
            autoComplete="name"
            className="field"
            placeholder="Your name"
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          {fieldErrors.name && (
            <p id="name-error" className="mt-1 text-sm text-accent">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="eyebrow">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            readOnly={status === "sending"}
            autoComplete="email"
            className="field"
            placeholder="you@example.com"
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-sm text-accent">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="eyebrow">
          {context.length > 0 ? "Anything else (optional)" : "Message"}
        </label>
        <textarea
          id="message"
          name="message"
          required={context.length === 0}
          maxLength={5000}
          readOnly={status === "sending"}
          rows={5}
          className="field resize-y"
          placeholder={context.length > 0 ? "Any detail that helps me answer properly." : "A role, a research collaboration, or a site for your business. Whichever it is, tell me what you need."}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={describedBy("message")}
        />
        {fieldErrors.message && (
          <p id="message-error" className="mt-1 text-sm text-accent">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {status === "unavailable" && formError && (
        <div role="alert" className="border-l border-accent pl-5">
          <p className="text-sm text-fg">{formError}</p>
          <p className="mt-2 text-sm leading-relaxed text-fg-soft">
            Your message is still here, nothing was lost. You can{" "}
            <a href={mailtoHref} className="link-sweep text-fg underline-offset-4">
              send it from your own email app
            </a>{" "}
            instead, or write to {site.email} directly.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <ShowcaseButton type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </ShowcaseButton>
        <a
          href={`mailto:${site.email}`}
          className="link-sweep font-mono text-[12px] tracking-[0.12em] text-fg-soft uppercase hover:text-fg"
        >
          or email directly
        </a>
      </div>
    </form>
  );
}
