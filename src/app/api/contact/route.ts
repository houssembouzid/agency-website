import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { CONTACT_FORM_ON } from "@/lib/site";

// Basic in-memory rate limit (per server instance). Use Redis/Upstash for multi-instance setups.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  if (!CONTACT_FORM_ON) return NextResponse.json({ ok: false }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    // A filled honeypot also lands here; answer generically.
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { name, email, company, service, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL missing — message not emailed:", { name, email, service });
    return NextResponse.json({ ok: process.env.NODE_ENV !== "production" }, { status: process.env.NODE_ENV !== "production" ? 200 : 503 });
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Emberhive Studio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `New inquiry (${service}) from ${name}`,
    html: `<h2>New inquiry</h2>
<p><b>Name:</b> ${esc(name)}</p>
<p><b>Email:</b> ${esc(email)}</p>
<p><b>Company:</b> ${esc(company ?? "-")}</p>
<p><b>Service:</b> ${esc(service)}</p>
<p><b>Message:</b></p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
  });
  if (error) {
    console.error("[contact] send failed", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
