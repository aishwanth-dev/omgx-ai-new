import { NextResponse } from "next/server";

/**
 * Enquiry delivery. The EmailJS account runs in strict mode, so every call
 * must carry the private key — which therefore lives only here, on the
 * server (EMAILJS_PRIVATE_KEY in .env.local), never in the browser bundle.
 */
export const runtime = "nodejs";

const ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
const CFG = {
  serviceId: process.env.EMAILJS_SERVICE_ID || "service_9hpjj0q",
  publicKey: process.env.EMAILJS_PUBLIC_KEY || "ehXae-xSQLsI4Hlb2",
  privateKey: process.env.EMAILJS_PRIVATE_KEY || "",
  notifyTemplate: process.env.EMAILJS_NOTIFY_TEMPLATE || "template_s3v35xt",
  autoReplyTemplate: process.env.EMAILJS_AUTOREPLY_TEMPLATE || "template_7dsm5it",
};

const FIELDS = ["name", "email", "company", "category", "budget", "industry", "description", "time"] as const;
type Params = Record<(typeof FIELDS)[number] | "reply_to", string>;

const LIMIT: Record<string, number> = { description: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Small in-memory throttle: 5 enquiries per address per 10 minutes. */
const hits = new Map<string, number[]>();
function throttled(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 5;
}

async function send(templateId: string, params: Params) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: CFG.serviceId,
      template_id: templateId,
      user_id: CFG.publicKey,
      accessToken: CFG.privateKey,
      template_params: params,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text().catch(() => "")}`);
}

export async function POST(req: Request) {
  if (!CFG.privateKey) {
    console.error("[enquiry] EMAILJS_PRIVATE_KEY is not set");
    return NextResponse.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const p = {} as Params;
  for (const f of FIELDS) {
    const v = typeof body[f] === "string" ? (body[f] as string).trim() : "";
    p[f] = v.slice(0, LIMIT[f] ?? 300);
  }
  p.reply_to = p.email;

  if (!p.name || !p.company || !EMAIL.test(p.email) || p.description.length < 20) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (throttled(`${ip}|${p.email.toLowerCase()}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  try {
    await send(CFG.notifyTemplate, p);
  } catch (e) {
    console.error("[enquiry] notify failed:", e);
    return NextResponse.json({ error: "The enquiry could not be delivered." }, { status: 502 });
  }

  let autoReplySent = true;
  try {
    await send(CFG.autoReplyTemplate, p);
  } catch (e) {
    autoReplySent = false;
    console.error("[enquiry] auto-reply failed:", e);
  }
  return NextResponse.json({ ok: true, autoReplySent });
}
