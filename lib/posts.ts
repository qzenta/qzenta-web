export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: "why-we-build-business-software-on-open-source",
    title: "Why We Build Business Software on Open Source",
    excerpt:
      "We are developing accounting and payroll software for small businesses in South Africa. We did not start from an empty page. Here is why, and what that asks of us.",
    date: "2026-12-27",
    readTime: "3 min read",
    content: `
We are developing accounting and payroll software for small businesses in South Africa. We build it on open source: software whose code anyone may read, use and improve under a public licence.

## What we build on

- **Frappe Framework** is the base. It handles records, forms, users and permissions. MIT licence.
- **ERPNext** handles accounting and business records. GNU GPL v3.
- **Frappe HR** handles employees, leave and payroll. GNU GPL v3.

The credit for these projects belongs to their authors and contributors. Qzenta is independent and not affiliated with Frappe Technologies.

## Why we do not write it all ourselves

Bookkeeping has fixed rules. Every debit needs a credit. A closed month stays closed. Other people have already written these rules in code and corrected them in the open. If we wrote them again, we would make mistakes that others have already solved.

## What it means for you

- **You can look inside.** The base is public. Your accountant or your developer can read how it works.
- **You are not tied to one supplier.** Other companies and developers know the same base.
- **Your records have a known structure.** That makes it easier to take them with you.

## What open source does not do for you

Open source is not safe by itself, and it does not know every rule in South Africa. Someone has to choose the version, test each update, and check the rules for VAT and PAYE. Someone has to answer when you have a question.

That is the part we want to add: controls, testing, setup and support.

## How we work with it

1. We write down the exact version we build on.
2. We test each change with made-up companies and people, never with real personal data.
3. A person approves a change. Passing a test is not enough.
4. We keep the licence notices and name the projects we use.

## Where we are today

The software is in private testing with synthetic data. It is not available to buy, and it is not used for a real payroll. There is no release date.
    `.trim(),
  },
  {
    slug: "who-owns-your-domain-code-and-logins",
    title: "Who Owns Your Domain, Code and Logins?",
    excerpt:
      "A short checklist for business owners. Go through it before a supplier leaves, not after.",
    date: "2026-12-27",
    readTime: "3 min read",
    content: `
Your website is online and your email works. But whose name is on the accounts? Some owners only find out when a supplier leaves or an invoice stays unpaid. Then it is late to ask.

Here is a checklist. You need no technical knowledge for it.

## Your domain

- Your company is registered as the owner, not your web designer.
- You can sign in to the account where the domain is registered.
- The renewal notices go to an email address that you read.
- You know the renewal date, and who pays.

## Your website and its code

- The code is in an account that belongs to your company, or you have a full and current copy.
- The contract says in writing who owns the code. Do not assume that paying for it is enough.
- You have the original texts, pictures and logo files, and the right to use them.
- You know where the website is hosted, and who pays for it.

## Your logins

- Your company holds the main admin login for the domain, hosting, email and analytics.
- Each person has a login of their own. Nobody shares one password.
- Two-step sign-in is switched on for the admin accounts.
- When someone leaves, their access is removed on the same day.

## Three questions for your supplier

1. In whose name is our domain registered?
2. Who holds the admin login for our hosting and our email?
3. Can we have a copy of our code and our data today?

A good supplier answers these questions without trouble. If the answers are unclear, ask for the accounts to be moved to your company, and have it confirmed in writing.

## Keep one page

Write down each account, its owner, the renewal date and who has access. Leave passwords off that page. Use a password manager for those. Check the page twice a year.

## How we handle it

At Qzenta your domain, code and logins belong to you. We manage them for you.
    `.trim(),
  },
  {
    slug: "sme-dedicated-it-partner",
    title: "Why Every SME Needs a Dedicated IT Partner",
    excerpt:
      "Running a small or medium business is hard enough without juggling domains, hosting, emails, and security. Here's why outsourcing your IT infrastructure pays off.",
    date: "2026-05-20",
    readTime: "5 min read",
    content: `
Managing a growing business means wearing many hats. But when your hat collection includes "domain registrar troubleshooter," "SSL certificate renewer," and "mystery email bounce investigator," something has gone wrong.

IT infrastructure — the plumbing behind your website, email, and digital presence — is not a one-time setup task. It requires ongoing attention, timely renewals, and someone who understands how all the pieces fit together.

## The hidden cost of DIY IT

Most SME owners underestimate the time and cognitive load of managing their own tech stack. A single misconfigured DNS record can take your website offline for 24–48 hours. An expired SSL certificate can push customers to a browser warning screen before they even see your homepage.

These aren't edge cases. They happen to businesses that don't have a dedicated person watching for them.

## What a dedicated IT partner actually does

A good IT partner doesn't just "fix things when they break." They:

- Set up infrastructure correctly from day one
- Monitor for renewals, outages, and security issues
- Plan migrations so that any downtime stays short
- Keep your stack lean and cost-efficient
- Free you to focus on what you actually do

## The cost argument

The question isn't whether you can afford a dedicated IT partner. It's whether you can afford the alternative — lost sales from a broken website, lost trust from a security incident, or lost hours chasing a problem that should never have existed.

For most SMEs, the maths is simple. The cost of a structured IT relationship is a fraction of what a single preventable incident costs.
    `.trim(),
  },
  {
    slug: "cloudflare-free-website-security",
    title: "Cloudflare: The Free Tool That Makes Your Website Faster and Safer",
    excerpt:
      "Cloudflare sits between your website and the internet, blocking threats and speeding up delivery — all on a free plan that most businesses never outgrow.",
    date: "2026-05-20",
    readTime: "4 min read",
    content: `
If your website is not behind Cloudflare, you are leaving performance and security on the table — for free.

Cloudflare is a Content Delivery Network (CDN) and security platform that sits between your visitors and your web server. It proxies all traffic through its global network, which has two immediate effects: your website loads faster for users everywhere, and malicious traffic gets filtered before it ever reaches your server.

## What the free plan gives you

Cloudflare's free tier is genuinely excellent for most small businesses:

- **DDoS protection** — automatic mitigation of distributed denial-of-service attacks
- **CDN** — your static assets are cached at data centres around the world
- **SSL/TLS** — free HTTPS for your domain, managed automatically
- **DNS management** — fast, reliable DNS with a clean dashboard
- **Analytics** — traffic insights without JavaScript trackers on your site

## How DNS migration works

Moving to Cloudflare is a one-time process:

1. Add your domain to Cloudflare
2. Cloudflare scans your existing DNS records
3. You update your domain's nameservers at your registrar to point to Cloudflare
4. Within 24 hours, all traffic flows through Cloudflare

From that point, you manage DNS inside Cloudflare's dashboard — which is far cleaner than most registrar interfaces.

## The registrar cost saving

Cloudflare also operates as a domain registrar at cost price — no markup. For businesses with multiple domains, migrating registration to Cloudflare can save hundreds of rand per year compared to traditional registrars.

At Qzenta, Cloudflare is a standard part of every infrastructure setup we deliver.
    `.trim(),
  },
  {
    slug: "registration-to-go-live-south-africa",
    title: "From Registration to Go-Live: Building Your Digital Presence in South Africa",
    excerpt:
      "A practical walkthrough of everything involved in getting a South African business online — from domain registration to a live, indexed website.",
    date: "2026-05-20",
    readTime: "6 min read",
    content: `
Getting a South African business online involves more moving parts than most founders expect. This is a practical breakdown of the full journey — from registering your domain to having a live, search-engine-indexed website.

## Step 1: Domain registration

You need a domain name. For South African businesses, both a .co.za and a .com are worth registering if the names are available. The .co.za signals local presence; the .com gives you flexibility for future growth.

Register through a reputable registrar. Axxess and Afrihost are common local options. Cloudflare Registrar is the most cost-efficient for .com domains.

## Step 2: DNS setup

Once your domain is registered, point its nameservers to Cloudflare. This gives you fast, reliable DNS management and automatic DDoS protection from day one.

## Step 3: Hosting and deployment

For many South African SMEs in 2026, Vercel is a good hosting choice for web applications and marketing sites. It deploys directly from GitHub. Its free plan is meant for personal projects, so check which plan your business needs.

Pair Vercel with a GitHub repository and you have version-controlled deployments that can roll back in seconds.

## Step 4: Email setup

A business email (you@yourcompany.co.za) is non-negotiable for credibility. The most cost-efficient setup for small businesses:

- **Brevo** for transactional email (contact forms, automated notifications) — free tier is generous
- **Cloudflare Email Routing** to forward your domain email to an existing inbox — free

## Step 5: SEO foundations

Before you launch, ensure:

- Every page has a unique title and meta description
- You have a sitemap.xml submitted to Google Search Console
- Your robots.txt is correctly configured
- Your site loads in under 3 seconds on mobile

## Step 6: Go live checklist

- SSL certificate active (Cloudflare handles this automatically)
- All pages reachable and returning 200 status
- Contact form tested end-to-end
- Google Search Console set up and sitemap submitted
- Analytics configured (privacy-respecting options: Plausible, Fathom, or Cloudflare Web Analytics)

The full process, done properly, takes 2–5 business days. Done hastily, it takes months of fixing things that should have been right from the start.
    `.trim(),
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
