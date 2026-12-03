import { NextResponse } from "next/server";
import { site } from "@/data/site";

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    return NextResponse.json(
      { ok: false, reason: "email-service-not-configured" },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid-json" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, reason: "invalid-fields" }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  // Honeypot, checked here too: bots that post straight to the API skip the
  // client check. Answer "ok" so they don't retry.
  if (fields.company) return NextResponse.json({ ok: true });

  const str = (v: unknown, max: number) =>
    (typeof v === "string" ? v : "").trim().slice(0, max);
  // Strip line breaks from anything that lands in an email header.
  const name = str(fields.name, 200).replace(/[\r\n]+/g, " ");
  const email = str(fields.email, 200);
  const message = str(fields.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: "invalid-fields" }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `${message}\n\n${name} (${email})`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("Resend rejected the portfolio contact request", res.status);
  } catch (error) {
    console.error("Resend contact request failed", error instanceof Error ? error.name : "UnknownError");
  }

  return NextResponse.json({ ok: false, reason: "send-failed" }, { status: 502 });
}
