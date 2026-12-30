import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import SectionHead from "@/components/SectionHead";
import MotionClip from "@/components/MotionClip";
import StepList from "@/components/StepList";
import SectorDrawing, { type Sector } from "@/components/SectorDrawing";
import { rand, servicePrices } from "@/lib/pricing";
import { ArrowRight, Check, Globe, Server } from "lucide-react";

export const metadata = pageMeta({
  title: "Solutions",
  description:
    "Websites, domains, hosting, setup of business tools, and monthly maintenance for South African businesses.",
  path: "/solutions",
});

const services = [
  {
    number: "01",
    id: "web",
    title: "Web Development & Hosting",
    summary: "Websites that are easy to update and maintain.",
    details: [
      "Next.js with TypeScript, page titles, descriptions and a sitemap",
      "Hosted on Vercel, with a preview link for every change and rollback to an earlier version",
      "DNS on Cloudflare, SSL certificate included",
      "Layouts for phone, tablet and desktop",
      "Written handover notes, and the repository belongs to you",
    ],
  },
  {
    number: "02",
    id: "domains",
    title: "Domain & Hosting Management",
    summary: "Your domains, DNS and hosting looked after in one place.",
    details: [
      "Domain lifecycle management (.com, .co.za, and specialist TLDs)",
      "DNS setup and moves to Cloudflare DNS",
      "SSL/TLS certificates that renew automatically",
      "Subdomains and permanent redirects",
      "Planned moves between registrars and DNS providers",
    ],
  },
  {
    number: "03",
    id: "infrastructure",
    title: "Digital Infrastructure for Growing Businesses",
    summary: "The accounts and tools a growing business needs, set up properly.",
    details: [
      "GitHub organisation and repositories",
      "Brevo transactional email routing and form submission pipelines",
      "MailerLite newsletter and subscriber segmentation infrastructure",
      "Passwords and keys kept out of the source code",
      "Automated CI/CD delivery pipelines with Vercel and GitHub Actions",
    ],
  },
  {
    number: "04",
    id: "support",
    title: "Ongoing Maintenance",
    summary: "Your website and domains checked and maintained every month.",
    details: [
      "Dependency auditing, framework upgrades, and security patch management",
      "Regular checks of the website, certificates and DNS",
      "Page speed checks",
      "Technical copy, content updates, and schema maintenance",
      "A short monthly report",
    ],
  },
];

const industries: { id: Sector; number: string; title: string; tag: string; desc: string }[] = [
  {
    id: "professional",
    number: "01",
    title: "Professional Services",
    tag: "Accountants · Tax Practitioners · Consultants",
    desc: "Accounting practices, tax consultancies and professional firms need a clear website and a simple way for clients to get in touch. We build websites with contact forms and enquiry workflows.",
  },
  {
    id: "property",
    number: "02",
    title: "Property & Real Estate",
    tag: "Estate Agencies · Property Managers",
    desc: "Property businesses live from enquiries. We build property websites, send each enquiry to the right person, and look after domains and DNS.",
  },
  {
    id: "saas",
    number: "03",
    title: "Technology & SaaS",
    tag: "Early-Stage Products · Software Teams",
    desc: "Software teams need a safe way to test and release changes. We set up GitHub organisations, automated builds, sign-in emails, database connections and staging environments.",
  },
  {
    id: "ngo",
    number: "04",
    title: "NGOs & Non-Profits",
    tag: "Community Organisations · Advocacy Groups",
    desc: "Community organisations need websites that members can use easily. We build sites with sign-up forms, newsletters and member emails.",
  },
  {
    id: "payroll",
    number: "05",
    title: "Payroll & HR Services",
    tag: "Payroll Outsourcing · HR Consultancies",
    desc: "Firms that handle employee data need care with access and records. We build websites and forms with encrypted connections, limited access and professional email.",
  },
];

const processSteps = [
  {
    step: "Discovery & Audit",
    desc: "We look at your domains, DNS, hosting and needs, and agree a written brief.",
  },
  {
    step: "Infrastructure Provisioning",
    desc: "We set up the repository, hosting and access before the build starts.",
  },
  {
    step: "Build & Preview",
    desc: "You get a preview link while we build, and check the site before it goes live.",
  },
  {
    step: "Launch",
    desc: "We switch the DNS, check the SSL certificate, and test every page on the live site.",
  },
  {
    step: "Maintenance",
    desc: "Regular updates and a monthly check.",
  },
];

const rates = [
  {
    Icon: Globe,
    name: "Website Engineering",
    price: servicePrices.website,
    unit: "",
    desc: "Next.js website, Cloudflare DNS, domain setup, SSL certificate and a contact form through Brevo.",
  },
  {
    Icon: Server,
    name: "Managed Hosting & Maintenance",
    price: servicePrices.hosting,
    unit: "/mo",
    desc: "Hosting on Vercel, regular checks, SSL renewal, updates and a short monthly report.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital Infrastructure"
        title="Solutions"
        sub="Websites, domains, hosting and the tools around them, built and looked after by one responsible person."
        drawing="hosting"
      />

      {/* Core Infrastructure Services */}
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHead eyebrow="Pillar 01: Digital Infrastructure" title="Web and hosting infrastructure you never have to think about">
            <p>
              Good technology works quietly in the background. We keep the setup simple, so that it is easy to maintain and to hand over.
            </p>
          </SectionHead>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {services.map((s) => (
              <Panel key={s.number} id={s.id} title={s.title} mark={s.number}>
                <p className="font-semibold text-onyx-950">{s.summary}</p>
                <ul className="mt-3 space-y-2.5">
                  {s.details.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-spring-800" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Link Banner to AI & Automation */}
      <section className="dark-grid bg-onyx-900 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 border border-spring-500/25 px-2.5 py-1 rounded">
              Pillar 02: Intelligent Automation
            </span>
            <h2 className="text-2xl font-bold text-onyx-50 mt-4 mb-2">Looking for AI agents &amp; n8n workflows?</h2>
            <p className="text-base text-onyx-100 max-w-2xl leading-relaxed">
              See how we use workflows and AI agents for enquiries, documents and deadline reminders, starting from R18,000.
            </p>
          </div>
          <Link
            href="/ai-automation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            Explore AI &amp; Automation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Sector Solutions (Consolidated from /industries) */}
      <section id="industries" className="page-grid scroll-mt-20 bg-mist px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="Sector Solutions" title="Infrastructure tailored to your sector">
            <p>What we build for different kinds of organisations in South Africa.</p>
          </SectionHead>

          <div className="space-y-4 sm:space-y-6">
            {industries.map((ind) => (
              <div
                key={ind.id}
                id={ind.id}
                className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl border border-onyx-700 overflow-hidden bg-onyx-900"
              >
                <div className="relative h-40 sm:h-56 lg:h-auto lg:col-span-2 bg-onyx-900">
                  <SectorDrawing sector={ind.id} />
                  <span className="absolute top-4 left-4 text-3xl font-extrabold text-white/20 select-none">
                    {ind.number}
                  </span>
                </div>

                <div className="lg:col-span-3 bg-mint-50 p-5 sm:p-8">
                  <span className="inline-block text-xs font-semibold text-spring-900 bg-mint-200/70 px-3 py-1 rounded uppercase tracking-wide">
                    {ind.tag}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-onyx-950 dark:text-onyx-50">{ind.title}</h3>
                  <p className="mt-2 text-base text-onyx-700 leading-relaxed">{ind.desc}</p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 dark:text-spring-400 hover:text-onyx-950 transition-colors"
                  >
                    Discuss your sector requirements
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center mb-8 sm:mb-12">
            <div className="[&>div]:mb-0">
              <SectionHead dark eyebrow="Our Process" title="You see a change before your visitors do">
                <p>
                  Every project follows the same five steps. While we build, you get a preview link, and you check the site before it goes live. Later changes get a preview link too.
                </p>
              </SectionHead>
            </div>
            <MotionClip
              name="change-preview-live"
              alt="Example: a restaurant website changes from a winter menu to a summer menu. The owner sees a preview, approves it, and then it goes live."
              about="a change that is approved before it goes live"
              sizes="(max-width: 1024px) 92vw, 600px"
            />
          </div>

          <StepList steps={processSteps} />
        </div>
      </section>

      {/* Pricing */}
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead center eyebrow="Commercial Baseline" title="Transparent service rates">
            <p>
              Starting prices. We quote larger work after a first conversation. Qzenta is not VAT registered. No VAT is charged.
            </p>
          </SectionHead>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {rates.map((r) => (
              <div key={r.name} className="overflow-hidden rounded-2xl border border-mint-200 bg-mint-50">
                <div className="dark-grid bg-onyx-900 p-5 sm:p-7">
                  <h3 className="flex items-center gap-2.5 text-sm font-bold text-spring-400">
                    <r.Icon className="h-5 w-5" aria-hidden="true" />
                    {r.name}
                  </h3>
                  <p className="mt-3 text-3xl font-extrabold text-white">
                    Starting at {rand(r.price)}
                    {r.unit && <span className="text-base font-normal text-onyx-100">{r.unit}</span>}
                  </p>
                </div>
                <p className="p-5 text-base leading-relaxed text-onyx-700 sm:p-7">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 text-center">
            <Link
              href="/pricing"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-onyx-950 px-6 py-3.5 text-sm font-semibold text-spring-400 transition-colors hover:bg-onyx-800"
            >
              Build your own price
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <NextStep
        title="Ready to build on a solid foundation?"
        text="Tell us what you need and we'll suggest a way to do it."
        primary={{ href: "/contact", label: "Get in Touch" }}
        secondary={{ href: "/portfolio", label: "See our projects" }}
      />
    </>
  );
}
