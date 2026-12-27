import { NextRequest, NextResponse } from "next/server";
import {
  cleanLine,
  cleanText,
  isRandomLetters,
  isRandomMessage,
  isUsableEmail,
  returnSlot,
  takeSlot,
  turnstileAccepts,
  turnstileIsOn,
} from "@/lib/formChecks";

const MIN_MS = 3000;

/** Answers like a sent message, but sends nothing. The log line holds no personal data. */
function drop(reason: string) {
  console.log(`Contact form: message not sent (${reason})`);
  return NextResponse.json({ success: true });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Name, email and subject go into mail headers, so each stays on one line
  const name = cleanLine(body.name, 120);
  const email = cleanLine(body.email, 200);
  const subject = cleanLine(body.subject, 200);
  const message = cleanText(body.message, 10000);

  if (cleanLine(body.reference, 200)) return drop("hidden field filled in");

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!isUsableEmail(email)) {
    return NextResponse.json(
      { error: "Please check your email address. We need one that we can reply to." },
      { status: 400 }
    );
  }
  if (typeof body.elapsed !== "number") {
    return NextResponse.json({ error: "Please reload the page and send your message again." }, { status: 400 });
  }
  if (body.elapsed < MIN_MS) return drop("sent too fast");
  if (isRandomMessage(message)) return drop("random letters");
  // A company name typed as one word can look random too, so the sender gets to see this one
  if (isRandomLetters(name)) {
    return NextResponse.json({ error: "Please write the name with spaces, so that we can read it." }, { status: 400 });
  }

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";

  if (turnstileIsOn() && !(await turnstileAccepts(body.turnstileToken, ip))) {
    return NextResponse.json(
      { error: "The security check did not finish. Please try again, or write to info@qzenta.com." },
      { status: 400 }
    );
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("BREVO_API_KEY is not set");
    return NextResponse.json({ error: "Server configuration error." }, { status: 500 });
  }

  if (ip && !takeSlot(ip)) {
    return NextResponse.json(
      { error: "We already have several messages from you. Please try again in 15 minutes, or write to info@qzenta.com." },
      { status: 429 }
    );
  }

  const payload = {
    sender: { email: "noreply@qzenta.com", name: "Qzenta Contact Form" },
    to: [{ email: "daniel@qzenta.com", name: "Qzenta" }],
    replyTo: { email, name },
    subject: subject ? `[Qzenta] ${subject}` : `[Qzenta] New enquiry from ${name}`,
    htmlContent: `
      <div style="font-family:sans-serif;max-width:600px">
        <h2 style="color:#00734C">New contact form submission, Qzenta</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px 0;color:#6b7280;width:100px">Name</td><td style="padding:8px 0;color:#111">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7280">Email</td><td style="padding:8px 0;color:#111">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7280">Subject</td><td style="padding:8px 0;color:#111">${escapeHtml(subject || "none")}</td></tr>
        </table>
        <hr style="margin:16px 0;border:none;border-top:1px solid #e5e7eb"/>
        <p style="color:#6b7280;margin:0 0 8px">Message:</p>
        <p style="color:#111;white-space:pre-wrap">${escapeHtml(message)}</p>
      </div>
    `,
  };

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  }).catch(() => null);

  if (!res?.ok) {
    if (ip) returnSlot(ip);
    const err = res ? await res.text().catch(() => "Unknown error") : "No answer";
    console.error("Brevo API error:", err);
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
