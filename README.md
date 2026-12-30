# Qzenta — www.qzenta.com

Website of Qzenta (Pty) Ltd: websites, hosting and automation for growing South African businesses.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS 4 · Vercel · Cloudflare · Brevo

---

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

---

## Environment Variables

Copy `.env.local` and fill in your values:

| Variable | Description |
|---|---|
| `BREVO_API_KEY` | Brevo API key — get from app.brevo.com → Settings → API Keys |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, no spaces (e.g. `27821234567`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional. Site key of the Cloudflare Turnstile widget for the forms |
| `TURNSTILE_SECRET_KEY` | Optional. Secret key of the same widget. Turnstile is off until both keys are set |

---

## Pages

| Route | File |
|---|---|
| `/` | `app/page.tsx` |
| `/solutions` | `app/solutions/page.tsx` |
| `/ai-automation` | `app/ai-automation/page.tsx` |
| `/pricing` | `app/pricing/page.tsx`, prices in `lib/pricing.ts` |
| `/tools` | `app/tools/page.tsx` |
| `/tools/ownership-checklist` | `app/tools/ownership-checklist/page.tsx`, questions in `lib/ownershipChecklist.ts` |
| `/business-software` | `app/business-software/page.tsx` |
| `/how-we-build` | `app/how-we-build/page.tsx` |
| `/open-source` | `app/open-source/page.tsx` |
| `/products` | `app/products/page.tsx` |
| `/portfolio` | `app/portfolio/page.tsx` |
| `/about` | `app/about/page.tsx` |
| `/contact` | `app/contact/page.tsx` |
| `/insights` | `app/insights/page.tsx` |
| `/insights/[slug]` | `app/insights/[slug]/page.tsx` |
| `/privacy` | `app/privacy/page.tsx` |
| `/popia` | `app/popia/page.tsx` |
| `/terms` | `app/terms/page.tsx` |

---

## Blog Posts

Blog content lives in `lib/posts.ts` as static data. To add a new post:

1. Add a new entry to the `posts` array in `lib/posts.ts`
2. The post is automatically available at `/insights/[slug]`
3. Add a drawing for the slug in `components/PostGraphic.tsx`
4. The sitemap updates automatically on the next build

Inside the text, `**words**` is bold and `[words](/page)` links to a page of this site.

---

## Contact Form (Brevo)

The contact form at `/contact` submits to `POST /api/contact`.

The API route (`app/api/contact/route.ts`) sends an email via the Brevo HTTP API. The assessment form uses the same route.

---

## Deployment (Vercel)

1. Push to `github.com/qzenta/qzenta-web`
2. Import the repo in Vercel (vercel.com/new)
3. Add environment variables in Vercel project settings
4. Deploy — Vercel deploys on every push to `master`, and builds a preview for every other branch
