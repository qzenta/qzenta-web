/*
 * The moving clips of the website. Each scene is a function of time in seconds that returns SVG,
 * so the same drawing works in a browser preview and in the frame renderer.
 * Everything in the clips is a made-up example.
 */
const C = {
  onyx: "#07191E", panel: "#122B32", line: "#1D3D44", mute: "#5C7B81", pale: "#DCEAEA",
  green: "#02F5A1", deep: "#00734C", mint: "#D3FBEC", lime: "#BAFA38", white: "#FFFFFF",
};

const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, p) => a + (b - a) * p;
/** How far time t is between a and b, from 0 to 1. */
const at = (t, a, b) => clamp((t - a) / (b - a));
const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const settle = (p) => 1 - (1 - p) ** 3;
const r = (v) => Math.round(v * 100) / 100;

const rect = (x, y, w, h, rx, fill, rest = "") =>
  `<rect x="${r(x)}" y="${r(y)}" width="${r(Math.max(0, w))}" height="${r(Math.max(0, h))}" rx="${rx}" fill="${fill}" ${rest}/>`;
const text = (x, y, size, words, { fill = C.onyx, weight = 600, anchor = "start", opacity = 1 } = {}) =>
  `<text x="${r(x)}" y="${r(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" opacity="${r(opacity)}">${words}</text>`;
const group = (opacity, dx, dy, inner) =>
  opacity <= 0 ? "" : `<g opacity="${r(opacity)}" transform="translate(${r(dx)} ${r(dy)})">${inner}</g>`;
const tick = (x, y, size, p, fill = C.green, ink = C.onyx) =>
  p <= 0
    ? ""
    : `<g transform="translate(${r(x)} ${r(y)}) scale(${r(size * settle(p))})"><circle r="16" fill="${fill}"/><path d="M-7 .5-2 6 8-5.5" fill="none" stroke="${ink}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${r(1 - at(p, 0.35, 1))}"/></g>`;

/** Dark ground with a fine grid and a soft green light that drifts once per loop. */
function ground(t, length) {
  const a = (t / length) * Math.PI * 2;
  let grid = "";
  for (let x = 0; x <= 1280; x += 80) grid += `M${x} 0V720`;
  for (let y = 0; y <= 720; y += 80) grid += `M0 ${y}H1280`;
  return `<defs><radialGradient id="light"><stop offset="0" stop-color="${C.green}" stop-opacity=".22"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1280" height="720" fill="${C.onyx}"/>
    <ellipse cx="${r(960 + 90 * Math.cos(a))}" cy="${r(150 + 50 * Math.sin(a))}" rx="620" ry="430" fill="url(#light)"/>
    <path d="${grid}" stroke="${C.line}" stroke-opacity=".5"/>`;
}

/** One line under the picture. It rises in at a and leaves before b. */
function caption(t, a, b, words) {
  const show = settle(at(t, a, a + 0.5));
  const hide = ease(at(t, b - 0.35, b));
  return group(show * (1 - hide), 0, 18 * (1 - show) - 10 * hide, text(640, 668, 46, words, { fill: C.white, weight: 700, anchor: "middle" }));
}

/** A dashed line whose dashes travel to the right. */
const flow = (t, x1, x2, y, opacity) =>
  opacity <= 0 ? "" : `<path d="M${x1} ${y}H${x2}" stroke="${C.green}" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 16" stroke-dashoffset="${r(-t * 60)}" opacity="${r(opacity)}"/>`;

const card = (x, y, w, h) => rect(x, y + 10, w, h, 28, "#000", 'opacity=".25"') + rect(x, y, w, h, 28, C.white);

/* ---------- Clip 1: an enquiry becomes a reply that a person checks. 11 seconds. ---------- */
const PARTS = [
  { words: "a website", x: 270, y: 270, w: 200, label: "Needs", value: "Website" },
  { words: "guest house", x: 236, y: 344, w: 244, label: "For", value: "Guest house" },
  { words: "March", x: 236, y: 418, w: 132, label: "Before", value: "March" },
];
const REPLY = ["Thank you for writing.", "Which rooms and prices", "should the site show?"];

function enquiry(t) {
  const L = 11;
  const out = ease(at(t, 10.45, 10.95));
  let s = ground(t, L);

  const inn = settle(at(t, 0.1, 0.8));
  let left = card(56, 96, 540, 420);
  left += rect(92, 132, 14, 34, 4, C.lime) + text(122, 163, 38, "New enquiry", { weight: 700 });
  const lines = [["We need", 92, 312], ["for our", 92, 386], ["before", 92, 460]];
  left += `<g transform="translate(0 -42)">`;
  lines.forEach(([w, x, y], i) => (left += text(x, y, 40, w, { fill: C.mute, weight: 500, opacity: settle(at(t, 0.5 + i * 0.25, 0.9 + i * 0.25)) })));
  left += "</g>";
  PARTS.forEach((p, i) => {
    const seen = settle(at(t, 0.55 + i * 0.25, 0.95 + i * 0.25));
    const mark = ease(at(t, 1.7 + i * 0.4, 2.1 + i * 0.4));
    left += rect(p.x - 10, p.y - 40, (p.w + 20) * mark, 54, 10, C.mint);
    left += text(p.x, p.y, 40, p.words, { weight: 700, opacity: seen });
  });
  left += text(92, 484, 32, "Web form, example", { fill: C.mute, weight: 500 });
  s += group(inn * (1 - out), -50 * (1 - inn), 0, left);

  // Right card: first the details, then the reply in the same place
  const open = settle(at(t, 2.7, 3.3));
  const turn = ease(at(t, 5.6, 6.2));
  s += flow(t, 612, 668, 306, open * (1 - out));
  let right = card(684, 96, 540, 420);
  let rows = text(720, 163, 38, "Details", { weight: 700 });
  PARTS.forEach((p, i) => {
    const y = 262 + i * 82;
    const land = settle(at(t, 3.2 + i * 0.45, 3.8 + i * 0.45));
    rows += text(720, y, 36, p.label, { fill: C.mute, weight: 500 });
    rows += rect(720, y + 22, 468, 3, 1, C.pale);
    rows += text(868, y, 40, p.value, { weight: 700, opacity: land });
    rows += tick(1168, y - 13, 1.05, at(t, 3.6 + i * 0.45, 4.1 + i * 0.45), C.mint, C.deep);
  });
  right += group(1 - turn, 0, -14 * turn, rows);

  const checked = ease(at(t, 8.3, 8.8));
  let reply = text(720, 163, 38, "Reply", { weight: 700 });
  reply += rect(mix(1066, 960, checked), 126, mix(122, 228, checked), 54, 27, checked > 0.5 ? C.green : C.pale);
  reply += text(1127, 164, 32, "Draft", { anchor: "middle", opacity: 1 - at(checked, 0, 0.5) });
  reply += group(at(checked, 0.5, 1), 0, 0, text(1088, 164, 32, "Checked", { anchor: "middle", weight: 700 })) ;
  reply += tick(990, 153, 1.05, at(t, 8.5, 9), C.onyx, C.green);
  REPLY.forEach((line, i) => {
    const typed = Math.round(line.length * at(t, 6.2 + i * 0.5, 6.7 + i * 0.5));
    reply += text(720, 262 + i * 62, 40, line.slice(0, typed), { weight: 500 });
  });
  const press = Math.sin(Math.PI * at(t, 8.05, 8.45));
  reply += rect(720 + 3 * press, 436 + 2 * press, 236 - 6 * press, 60 - 4 * press, 14, checked > 0.1 ? C.mint : C.onyx, `opacity="${r(settle(at(t, 7.5, 7.9)))}"`);
  reply += text(838, 477, 32, checked > 0.1 ? "Ready to go" : "Looks right", { fill: checked > 0.1 ? C.deep : C.green, anchor: "middle", opacity: settle(at(t, 7.5, 7.9)) });
  right += group(turn, 0, 14 * (1 - turn), reply);
  s += group(open * (1 - out), 50 * (1 - open), 0, right);

  s += caption(t, 0.3, 2.75, "An enquiry comes in");
  s += caption(t, 2.8, 5.55, "The details are filled in");
  s += caption(t, 5.65, 7.95, "A reply is drafted");
  s += caption(t, 8.05, 10.9, "You check it first");
  return s;
}

/* ---------- Clip 2: a change is seen and approved before it goes live. 10 seconds. ---------- */
const sun = (x, y) => {
  let rays = "";
  for (let i = 0; i < 8; i++) rays += `<path d="M0-66V-84" transform="rotate(${i * 45})"/>`;
  return `<g transform="translate(${x} ${y}) scale(.82)" stroke="${C.onyx}" stroke-width="9" stroke-linecap="round"><circle r="42" fill="${C.onyx}"/>${rays}</g>`;
};
const flake = (x, y) => {
  let arms = "";
  for (let i = 0; i < 6; i++) arms += `<path d="M0 0V-72M-20-62 0-44 20-62" transform="rotate(${i * 60})"/>`;
  return `<g transform="translate(${x} ${y})" stroke="${C.onyx}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">${arms}</g>`;
};

/** The page of an example restaurant, in winter or in summer. */
const page = (x, summer) =>
  rect(x + 28, 196, 484, 176, 18, summer ? C.lime : C.pale) + (summer ? sun(x + 270, 284) : flake(x + 270, 284)) +
  text(x + 28, 432, 46, summer ? "Summer menu" : "Winter menu", { weight: 700 }) +
  rect(x + 28, 458, 300, 14, 7, C.pale) + rect(x + 28, 484, 220, 14, 7, C.pale);

const windowBar = (x, label, dot, live) =>
  rect(x, 96, 540, 72, 28, C.panel) + rect(x, 130, 540, 38, 0, C.panel) +
  `<circle cx="${x + 40}" cy="132" r="${dot}" fill="${live ? C.green : C.lime}"/>` +
  text(x + 64, 145, 36, label, { fill: C.white, weight: 600 });

function change(t) {
  const L = 10;
  let s = ground(t, L);
  const back = ease(at(t, 9.3, 9.9)); // the live page returns to winter for the next round
  const live = ease(at(t, 6.6, 7.6)) * (1 - back);

  let right = card(684, 96, 540, 420) + page(684, false);
  right += `<clipPath id="swap"><rect x="684" y="168" width="${r(540 * live)}" height="348"/></clipPath><g clip-path="url(#swap)">${rect(684, 168, 540, 320, 0, C.white)}${page(684, true)}</g>`;
  if (live > 0.01 && live < 0.99) right += rect(684 + 540 * live - 4, 168, 8, 340, 4, C.green);
  right += windowBar(684, "Live website", 11 + 2.5 * Math.sin((t / L) * Math.PI * 10), true);
  s += right;
  s += tick(1180, 132, 1.25, at(t, 7.5, 8) * (1 - back));

  const show = settle(at(t, 0.9, 1.5)) * (1 - ease(at(t, 9.2, 9.7)));
  const edit = ease(at(t, 2.2, 2.9));
  let left = card(56, 96, 540, 420) + group(1 - edit, 0, 0, page(56, false)) + group(edit, 0, 0, page(56, true));
  left += windowBar(56, "Preview link", 11, false);
  const ready = settle(at(t, 3.8, 4.3));
  const press = Math.sin(Math.PI * at(t, 5.2, 5.7));
  const done = t > 5.45;
  left += group(ready, 0, 0,
    rect(376 + 4 * press, 440 + 3 * press, 192 - 8 * press, 60 - 6 * press, 14, done ? C.green : C.onyx) +
    text(472, 481, 32, done ? "Approved" : "Approve", { fill: done ? C.onyx : C.green, anchor: "middle" }));
  s += group(show, -50 * (1 - show), 0, left);
  s += flow(t, 612, 668, 306, at(t, 5.6, 5.9) * (1 - at(t, 8.6, 9.1)));

  s += caption(t, 0.1, 1.95, "You ask for a change");
  s += caption(t, 2.0, 4.75, "You see it in a preview");
  s += caption(t, 4.8, 6.55, "You approve it");
  s += caption(t, 6.65, 9.6, "Then it goes live");
  return s;
}

/** start is the second whose picture is also the still: the finished state. */
export const SCENES = {
  "enquiry-to-checked-reply": { draw: enquiry, seconds: 11, start: 9.6 },
  "change-preview-live": { draw: change, seconds: 10, start: 8.4 },
};
