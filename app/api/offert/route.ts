import { NextResponse } from "next/server";
import { Resend } from "resend";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const ipBucket = new Map<string, { count: number; resetAt: number }>();

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = ipBucket.get(ip);
  if (!entry || entry.resetAt < now) {
    ipBucket.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string)
  );
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRate(ip)) {
      return NextResponse.json(
        { error: "För många förfrågningar. Försök igen om en stund." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name,
      phone,
      email,
      city,
      service,
      message,
      start,
      honeypot,
    } = body as Record<string, string>;

    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !phone || !email || !city || !service || !message) {
      return NextResponse.json({ error: "Saknar obligatoriska fält." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Ogiltig e-postadress." }, { status: 400 });
    }
    if (name.length > 200 || message.length > 5000) {
      return NextResponse.json({ error: "För långt innehåll." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "offert@savedalensbyggtjanst.se";
    const toEmail =
      process.env.RESEND_TO_EMAIL || "mats@savedalensbyggtjanst.se";

    if (!apiKey) {
      console.error("Missing RESEND_API_KEY");
      return NextResponse.json(
        { error: "Skickfunktion saknas – ring 070-595 51 20 så hjälper vi dig." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const subject = `Ny offertförfrågan – ${esc(service)} i ${esc(city)}`;
    const internalHtml = `
      <h2 style="font-family:Georgia,serif">Ny offertförfrågan</h2>
      <p><strong>Namn:</strong> ${esc(name)}<br/>
         <strong>Telefon:</strong> <a href="tel:${esc(phone)}">${esc(phone)}</a><br/>
         <strong>E-post:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a><br/>
         <strong>Ort:</strong> ${esc(city)}<br/>
         <strong>Typ av projekt:</strong> ${esc(service)}<br/>
         <strong>Önskad starttid:</strong> ${esc(start || "Ej angivet")}</p>
      <h3>Beskrivning</h3>
      <p style="white-space:pre-wrap">${esc(message)}</p>
      <hr/>
      <p style="font-size:12px;color:#666">IP: ${esc(ip)} · Skickat ${new Date().toISOString()}</p>
    `;

    const customerHtml = `
      <div style="font-family:Georgia,serif;color:#161311">
        <h2 style="color:#c8521a">Tack för din förfrågan, ${esc(name)}</h2>
        <p>Vi har tagit emot din förfrågan om <strong>${esc(service)}</strong> och hör av oss inom en arbetsdag.</p>
        <p>Är det bråttom – ring oss direkt på <a href="tel:+46705955120">070-595 51 20</a>.</p>
        <hr/>
        <p><strong>Din förfrågan:</strong></p>
        <blockquote style="border-left:3px solid #c8521a;padding:0 0 0 12px;color:#4a423d;white-space:pre-wrap">${esc(message)}</blockquote>
        <p style="margin-top:30px;color:#79706a;font-size:14px">
          Sävedalens Byggtjänst AB · Mimersvägen 36D, 433 61 Sävedalen<br/>
          Org.nr 556609-0956 · F-skatt
        </p>
      </div>
    `;

    await resend.emails.send({
      from: `Sävedalens Byggtjänst <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject,
      html: internalHtml,
    });

    await resend.emails.send({
      from: `Sävedalens Byggtjänst <${fromEmail}>`,
      to: [email],
      subject: "Tack för din förfrågan – Sävedalens Byggtjänst",
      html: customerHtml,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("offert error", err);
    return NextResponse.json(
      { error: "Något gick fel. Ring 070-595 51 20." },
      { status: 500 }
    );
  }
}
