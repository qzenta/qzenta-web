export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Set when facts in the article were checked again */
  updated?: string;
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
2. Each change has to pass its tests. Tests use made-up companies and people, never real personal data.
3. A person approves a change. Passing a test is not enough.
4. We keep the licence notices and name the projects we use.

## Where we are today

The software is in development. It is not available to buy, and it is not used for a real payroll. There is no release date.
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

Here is a checklist. You need no technical knowledge for it. You can also [answer it online](/tools/ownership-checklist) and get a message for your supplier.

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
      "Running a small or medium business is hard enough without juggling domains, hosting, email and security. Here is what needs attention, how often, and what a partner should do for you.",
    date: "2026-05-20",
    updated: "2026-12-30",
    readTime: "4 min read",
    content: `
Managing a growing business means wearing many hats. But when your hat collection includes "domain registrar troubleshooter", "SSL certificate renewer" and "mystery email bounce investigator", something has gone wrong.

The technology behind your website and email is not a one-time setup task. It needs regular attention, renewals on time, and someone who knows how the pieces fit together.

## The hidden cost of doing it yourself

Most owners underestimate the time it takes. One wrong DNS record can take your website or your email offline, and a correction can take hours to reach everyone. When an SSL certificate runs out, visitors see a browser warning instead of your home page.

These are not rare cases. They happen where nobody is watching for them.

## What needs attention, and how often

- **Every month:** updates to the website and its building blocks, and a check that the contact form still sends.
- **Twice a year:** a look at who still has access, and which logins can go.
- **Once a year:** the domain renewal, and whether the payment card on that account still works.
- **All the time:** a certificate that renews by itself, and a backup you have tried to restore.

## What a dedicated IT partner actually does

A good partner does not only fix things when they break. They:

- Set things up correctly from the first day
- Watch renewals, outages and security issues
- Plan moves so that any downtime stays short
- Keep the number of tools and accounts small
- Write down how it all works, in your name and not in theirs

## The cost argument

Compare two numbers. The first is what a month of having your systems looked after costs. The second is what one day without your website or your email would cost you. If the second number is larger, the decision is simple.

Before you sign with anyone, ask whose name is on the accounts. Our checklist on [domains, code and logins](/insights/who-owns-your-domain-code-and-logins) helps with that.
    `.trim(),
  },
  {
    slug: "cloudflare-free-website-security",
    title: "Cloudflare: The Free Tool That Makes Your Website Faster and Safer",
    excerpt:
      "Cloudflare can manage your DNS, and it can also stand between your visitors and your website. Those are two different things. Here is what the free plan gives you in each case.",
    date: "2026-05-20",
    updated: "2026-12-30",
    readTime: "4 min read",
    content: `
Cloudflare has a free plan that suits many small businesses. It does two separate jobs, and it helps to know which one you are using.

## Two jobs, one account

**DNS only.** Cloudflare answers the question "where is this website?" and the visitor then goes straight to your server. You get fast, reliable DNS and a clear place to manage it. Cloudflare does not cache or filter that traffic.

**Proxy on.** Every request goes through Cloudflare first. It can answer from a copy near the visitor, which makes the site faster, and it can stop harmful traffic before it reaches your server.

You choose this for each DNS record. In the dashboard, an orange cloud means the proxy is on.

## What the free plan gives you

- **DNS management** for your whole domain, in both cases
- **CDN:** images and other fixed files kept near your visitors, with the proxy on
- **DDoS protection:** floods of false requests are absorbed, with the proxy on
- **SSL/TLS:** a free certificate for your domain, with the proxy on

## When DNS only is the better choice

Some hosts already bring their own network and certificate. Vercel is one of them. It recommends that visitors connect to it directly, so the records in Cloudflare are set to DNS only. This website is hosted on Vercel, with its DNS on Cloudflare.

If your website runs on an ordinary web server, turning the proxy on usually makes sense.

## How the move works

1. Add your domain to Cloudflare.
2. Cloudflare scans your present DNS records. The scan does not always find everything, so compare the list with your old provider, above all the email records.
3. If DNSSEC is on at your registrar, switch it off first. Otherwise the domain can become unreachable.
4. Change the nameservers at your registrar to the two that Cloudflare gives you.
5. Wait. The change can take up to 24 hours.

## Registering the domain itself

Cloudflare also sells domain names at cost price, without a markup. That works for .com and many others. It does not cover .co.za, so keep those with a South African registrar and point only the nameservers to Cloudflare.

At Qzenta, DNS on Cloudflare is a standard part of every setup we deliver.
    `.trim(),
  },
  {
    slug: "registration-to-go-live-south-africa",
    title: "From Registration to Go-Live: Building Your Digital Presence in South Africa",
    excerpt:
      "The six steps that take a South African business from a domain name to a live website that search engines can find, in the order that saves you work.",
    date: "2026-05-20",
    updated: "2026-12-30",
    readTime: "5 min read",
    content: `
Getting a South African business online involves more moving parts than most founders expect. This is the full journey in six steps, from the domain name to a live website that search engines can find.

## Step 1: Domain registration

You need a domain name. Both a .co.za and a .com are worth registering if the names are available. The .co.za shows that you are local. The .com leaves room for later.

Register in the name of your company, not in the name of your web designer. Axxess and Afrihost are common local options for .co.za. Cloudflare sells .com domains at cost price, but it does not offer .co.za.

## Step 2: DNS setup

Point the nameservers of your domain to Cloudflare. Its free plan gives you fast, reliable DNS in one place. The change can take up to 24 hours, so do it before you are in a hurry.

## Step 3: Hosting and deployment

Vercel is a good choice for company websites and web applications. It publishes directly from GitHub, gives every change a preview link, and can go back to an earlier version in seconds. Its free plan is meant for personal projects, so a business should plan for a paid one.

Vercel also brings its own certificate and network. Set its records in Cloudflare to DNS only.

## Step 4: Email setup

An address such as you@yourcompany.co.za tells people that the business is real. There are three different jobs, and they need different tools:

- **A mailbox** to read and answer from, such as Google Workspace or Microsoft 365. This is a paid service.
- **Forwarding** to an inbox you already have. Cloudflare Email Routing does this for free. It receives and forwards, but you do not answer from it.
- **Automatic messages**, such as those from a contact form. Brevo has a free plan with 300 emails a day.

Set the SPF, DKIM and DMARC records that your mail provider gives you. Without them your messages can land in spam.

## Step 5: SEO foundations

Before you launch, check that:

- Every page has its own title and description
- You have a sitemap, and it is submitted to Google Search Console
- Your robots.txt does not block the pages you want found
- The main content shows within 2.5 seconds on a phone, which is Google's mark for a good page

## Step 6: Go live

- The certificate is active, and the address opens with https
- Every page opens, and old addresses lead to the new ones
- A test message through the contact form arrives
- Search Console and your visitor statistics are running
- Your privacy policy names the tools you use

Follow the order above and each step prepares the next one. Done in a hurry, the same list turns into months of fixing things that could have been right from the start.
    `.trim(),
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
