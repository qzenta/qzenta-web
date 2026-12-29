// Draws every clip frame by frame in a browser and saves it to public/motion as an MP4 and a WebP still.
// Needs FFmpeg on the PATH and Chrome or Chromium. Set BROWSER to its path if Chrome is not found.
//   node motion/render.mjs                         all clips
//   node motion/render.mjs change-preview-live     one clip
//   node motion/render.mjs change-preview-live 2.5 one picture of that second, as /tmp/<name>-2.5.png
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { SCENES } from "./scenes.mjs";

const here = import.meta.dirname;
const out = path.join(here, "../public/motion");
const font = readFileSync(process.env.FONT ?? path.join(here, "../app/fonts/geist-latin-variable.woff2")).toString("base64");
const FPS = 30;
const [only, second] = process.argv.slice(2);
if (only && !SCENES[only]) throw new Error(`No clip called "${only}". Clips: ${Object.keys(SCENES).join(", ")}`);

const html = `<!doctype html><style>@font-face{font-family:Geist;font-weight:100 900;src:url(data:font/woff2;base64,${font})}body{margin:0}</style>
<svg id="clip" viewBox="0 0 1280 720" width="1280" height="720" style="display:block" font-family="Geist, sans-serif" letter-spacing="-.01em"></svg>`;

function ffmpeg(args) {
  const child = spawn("ffmpeg", ["-y", "-loglevel", "error", ...args], { stdio: ["pipe", "inherit", "inherit"] });
  const done = once(child, "close").then(([code]) => {
    if (code !== 0) throw new Error(`ffmpeg stopped with code ${code}`);
  });
  return { stdin: child.stdin, done };
}

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  ...(process.env.BROWSER ? { executablePath: process.env.BROWSER } : { channel: "chrome" }),
  args: ["--force-color-profile=srgb", "--no-sandbox"],
});

async function render(name, { draw, seconds, start }) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.setContent(html);
  await page.evaluate(() => Promise.all([500, 600, 700].map((weight) => document.fonts.load(`${weight} 40px Geist`))));
  const picture = async (t, options = { type: "png" }) => {
    await page.evaluate((svg) => {
      document.getElementById("clip").innerHTML = svg;
    }, draw(t));
    return page.screenshot(options);
  };
  if (second !== undefined) {
    await picture(Number(second), { path: `/tmp/${name}-${second}.png` });
    return;
  }

  const file = path.join(out, name);
  const video = ffmpeg([
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-tune", "animation",
    // Extra bits for the dark ground, where a soft light turns into bands otherwise
    "-x264-params", "aq-mode=3:aq-strength=1.2",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-movflags", "+faststart", "-an", `${file}.mp4`,
  ]);
  for (let frame = 0; frame < seconds * FPS; frame++) {
    // Frame 0 is the finished picture. The clip runs round to it again.
    const png = await picture((frame / FPS + start) % seconds);
    if (frame === 0) {
      const still = ffmpeg(["-f", "image2pipe", "-c:v", "png", "-i", "-", "-c:v", "libwebp", "-quality", "82", `${file}.webp`]);
      still.stdin.end(png);
      await still.done;
    }
    if (!video.stdin.write(png)) await once(video.stdin, "drain");
  }
  video.stdin.end();
  await video.done;
  console.log("rendered", name);
}

try {
  for (const [name, scene] of Object.entries(SCENES)) if (!only || only === name) await render(name, scene);
} finally {
  await browser.close();
}
