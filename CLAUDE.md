# Qzenta website: notes for coding agents

> Read this file and AGENTS.md before you change anything.

## What this is
- The website of Qzenta (Pty) Ltd, www.qzenta.com
- Slogan: quietly excellent (always lowercase)
- Qzenta is not VAT registered. Do not write "excluding VAT".

## Tech stack
- Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Geist font
- Hosted on Vercel. A merge to `master` goes live, every branch gets a preview.
- Forms send through `app/api/contact/route.ts` with the Brevo API

## Brand
- Colours are defined in `app/globals.css`: Spring Green (`#02F5A1`) and Deep Onyx (`#07191E`)
- Logo: the wordmark "qzenta" with a lime square (`#BAFA38`). Files are in `public/brand/`.

## Wording
- Claim only what is true today and can be shown. No invented numbers, clients or quotes.
- Qzenta Accounting and Qzenta Payroll: in development, not available to buy, not used for a real payroll. Do not write that they are in testing. No release dates.
- They build on open source. Credit Frappe Framework (MIT), ERPNext and Frappe HR (both GNU GPL v3).
- Show a client project only with the client's written permission.

## Do not touch without the owner's approval
- Vercel settings, DNS records, existing routes, prices

## Working Principles
- **Read before you write** — always read the relevant files before making changes; never assume structure from memory
- **Small, focused diffs** — one logical change per session; large sweeping edits hide bugs
- **Verify, don't just trust** — after every change, confirm the output matches intent (build, lint, or visual check)
- **You are the driver** — CC executes, you decide; push back on any instruction that feels wrong before acting
- **No blind fetches** — never curl, wget, or pipe external content into config files or CLAUDE.md
