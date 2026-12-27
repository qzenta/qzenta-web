/** Checks for messages that come in through the website forms. Server side only. */

const CONTROL_CHARS = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u2028-\u202E\u2060\uFEFF]/g;

/** One line of text: control characters out, spaces joined, length limited. */
export function cleanLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").replace(CONTROL_CHARS, "").trim().slice(0, max);
}

/** Text with line breaks: control characters out, length limited. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS, "").trim().slice(0, max);
}

// Reserved for tests and examples (RFC 2606 and RFC 6761), so nobody can get a reply there
const RESERVED_DOMAIN = /(^|\.)(example\.(com|net|org)|test|example|invalid|localhost|local)$/;

/** True for an address we could send a reply to. */
export function isUsableEmail(email: string): boolean {
  const match = /^[^\s@<>(),;:"\\[\]]+@([^\s@]+)$/.exec(email);
  if (!match) return false;
  const domain = match[1].toLowerCase();
  if (RESERVED_DOMAIN.test(domain)) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false;
  if (!labels.every((label) => /^[\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?$/u.test(label))) return false;
  return labels[labels.length - 1].length >= 2 && labels[labels.length - 2].length >= 2;
}

/**
 * True for one long word of random letters, such as "qXwRtZkLpMnBv".
 * Kept narrow on purpose: only a single unaccented word of 12 letters or more.
 * Names, sentences and company names written as one word pass.
 */
export function isRandomLetters(text: string): boolean {
  if (!/^[A-Za-z]{12,}$/.test(text)) return false;
  // A real word shows up as five small letters in a row, as in "McDonaldMcGregor"
  if (/[a-z]{5}/.test(text)) return false;
  let switches = 0;
  for (let i = 1; i < text.length; i++) {
    if (/[A-Z]/.test(text[i]) !== /[A-Z]/.test(text[i - 1])) switches++;
  }
  return switches / (text.length - 1) >= 0.35;
}

/** The same, and also a long word with next to no vowels. For the message field only. */
export function isRandomMessage(text: string): boolean {
  if (isRandomLetters(text)) return true;
  if (!/^[A-Za-z]{12,}$/.test(text)) return false;
  const vowels = text.match(/[aeiouy]/gi)?.length ?? 0;
  return vowels / text.length < 0.15;
}

const WINDOW_MS = 15 * 60 * 1000;
const MAX_IN_WINDOW = 3;
const sentBy = new Map<string, number[]>();

/**
 * Counts messages per IP address and returns false once the limit is reached.
 * The count lives in the memory of one server instance, so it slows down
 * repeated messages but is no hard limit. Nothing is stored or logged.
 */
export function takeSlot(ip: string, now = Date.now()): boolean {
  for (const [key, times] of sentBy) {
    const recent = times.filter((time) => now - time < WINDOW_MS);
    if (recent.length) sentBy.set(key, recent);
    else sentBy.delete(key);
  }
  const times = sentBy.get(ip) ?? [];
  if (times.length >= MAX_IN_WINDOW) return false;
  sentBy.set(ip, [...times, now]);
  return true;
}

/** Gives the last slot back when the message could not be sent. */
export function returnSlot(ip: string): void {
  sentBy.get(ip)?.pop();
}

/** True when Turnstile is switched on: both keys are set. */
export function turnstileIsOn(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY);
}

/** Asks Cloudflare whether the token from the widget is valid. */
export async function turnstileAccepts(token: unknown, ip: string): Promise<boolean> {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        secret: process.env.TURNSTILE_SECRET_KEY,
        response: token,
        ...(ip ? { remoteip: ip } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    const result = await res.json();
    return result.success === true;
  } catch {
    return false;
  }
}
