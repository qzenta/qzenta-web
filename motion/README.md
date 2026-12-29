# Motion clips

Source of the short silent clips in `public/motion`. The website build does not use this folder.

| Clip | Where it shows | Length |
|---|---|---|
| `enquiry-to-checked-reply` | Home page, after "Sound familiar?" | 11 s |
| `change-preview-live` | Solutions, Our Process | 10 s |

`render.mjs` draws each frame in a browser, and FFmpeg joins the frames into a video. Frame 0 is the finished picture. The same frame is saved as the `.webp` still, so a page shows the still first and the video takes over without a jump. `components/MotionClip.tsx` plays them.

## Change a clip

1. Edit `scenes.mjs`. Each scene is a function of time in seconds that returns SVG.
2. Look at one moment: `node motion/render.mjs change-preview-live 2.5`
3. Write the files to `public/motion`: `node motion/render.mjs`

It needs Chrome, FFmpeg and the font file `app/fonts/geist-latin-variable.woff2`. Set `FONT` to use a font file from another place.

Everything in the clips is a made-up example. Show no real customer and no function that does not exist.

## Licences

| Tool | Licence |
|---|---|
| Playwright | Apache 2.0 |
| FFmpeg, with x264 | GPL 2 or later |

FFmpeg runs on the computer that makes the clips. It is not shipped with the website.
