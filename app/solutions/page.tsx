import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Websites, domains, hosting, setup of business tools, and monthly maintenance for South African businesses.",
  openGraph: { url: "https://www.qzenta.com/solutions" },
};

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

const industries = [
  {
    id: "professional",
    number: "01",
    title: "Professional Services",
    tag: "Accountants · Tax Practitioners · Consultants",
    desc: "Accounting practices, tax consultancies and professional firms need a clear website and a simple way for clients to get in touch. We build websites with contact forms and enquiry workflows.",
    cover: "https://images.unsplash.com/photo-1589666564459-93cdd3ab856a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "property",
    number: "02",
    title: "Property & Real Estate",
    tag: "Estate Agencies · Property Managers",
    desc: "Property businesses live from enquiries. We build property websites, send each enquiry to the right person, and look after domains and DNS.",
    cover: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "saas",
    number: "03",
    title: "Technology & SaaS",
    tag: "Early-Stage Products · Software Teams",
    desc: "Software teams need a safe way to test and release changes. We set up GitHub organisations, automated builds, sign-in emails, database connections and staging environments.",
    cover: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ngo",
    number: "04",
    title: "NGOs & Non-Profits",
    tag: "Community Organisations · Advocacy Groups",
    desc: "Community organisations need websites that members can use easily. We build sites with sign-up forms, newsletters and member emails.",
    cover: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "payroll",
    number: "05",
    title: "Payroll & HR Services",
    tag: "Payroll Outsourcing · HR Consultancies",
    desc: "Firms that handle employee data need care with access and records. We build websites and forms with encrypted connections, limited access and professional email.",
    cover: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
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

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital Infrastructure"
        title="Solutions"
        sub="Websites, domains, hosting and the tools around them, built and looked after by one responsible person."
        image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Server infrastructure and modern data network"
        overlay="from-[#0C2228]/92 via-[#0C2228]/75 to-[#0C2228]/45"
      />

      {/* Core Infrastructure Services */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
            Pillar 01: Digital Infrastructure
          </p>
          <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
            Web and hosting infrastructure you never have to think about
          </h2>
          <p className="mt-3 text-sm sm:text-base text-onyx-500 dark:text-onyx-300 leading-relaxed">
            Good technology works quietly in the background. We keep the setup simple, so that it is easy to maintain and to hand over.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              id={s.id}
              key={s.number}
              className="relative bg-white dark:bg-white/5 dark:backdrop-blur-sm rounded-xl p-8 border border-onyx-100 dark:border-white/10 hover:border-spring-500/40 dark:hover:border-spring-500/30 hover:shadow-[0_0_24px_rgba(2,245,161,0.08)] transition-all overflow-hidden group"
            >
              <span
                aria-hidden
                className="absolute -top-4 -right-2 text-[8rem] font-black text-spring-500/8 dark:text-spring-500/6 select-none leading-none group-hover:text-spring-500/12 transition-colors"
              >
                {s.number}
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-spring-500/10 border border-spring-500/30 text-sm font-bold text-spring-500 dark:text-spring-400 select-none">
                {s.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-onyx-950 dark:text-onyx-50">{s.title}</h3>
              <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-300">{s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.details.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-xs sm:text-sm text-onyx-500 dark:text-onyx-300">
                    <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-spring-500" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-Link Banner to AI & Automation */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 max-w-7xl mx-auto">
        <div className="bg-onyx-800 rounded-2xl p-8 sm:p-10 border border-onyx-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 border border-spring-500/25 px-2.5 py-1 rounded">
              Pillar 02: Intelligent Automation
            </span>
            <h3 className="text-xl font-bold text-onyx-50 mt-3 mb-2">
              Looking for AI agents &amp; n8n workflows?
            </h3>
            <p className="text-xs sm:text-sm text-onyx-300 max-w-2xl leading-relaxed">
              See how we use workflows and AI agents for enquiries, documents and deadline reminders, starting from R18,000.
            </p>
          </div>
          <Link
            href="/ai-automation"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            Explore AI &amp; Automation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Sector Solutions (Consolidated from /industries) */}
      <section id="industries" className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-50 dark:bg-onyx-900 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
              Sector Solutions
            </p>
            <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              Infrastructure tailored to your sector
            </h2>
            <p className="mt-3 text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">
              What we build for different kinds of organisations in South Africa.
            </p>
          </div>

          <div className="space-y-6">
            {industries.map((ind) => (
              <div
                key={ind.id}
                id={ind.id}
                className="grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white dark:bg-onyx-800 rounded-xl border border-onyx-100 dark:border-onyx-700 overflow-hidden hover:border-spring-500/40 transition-all"
              >
                <div className="relative h-44 lg:h-auto lg:col-span-2">
                  <Image
                    src={ind.cover}
                    alt={ind.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-[#0C2228]/55" />
                  <span className="absolute top-4 left-4 text-3xl font-extrabold text-white/20 select-none">
                    {ind.number}
                  </span>
                </div>

                <div className="lg:col-span-3 p-8">
                  <span className="inline-block text-xs font-semibold text-spring-400 bg-spring-500/10 px-3 py-1 rounded uppercase tracking-wide border border-spring-500/20">
                    {ind.tag}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-onyx-950 dark:text-onyx-50">{ind.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">{ind.desc}</p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-spring-500 dark:text-spring-400 hover:text-spring-600 transition-colors"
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
      <section className="px-4 sm:px-6 lg:px-8 py-20 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
              Our Process
            </p>
            <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              Disciplined delivery from brief to cutover
            </h2>
            <p className="mt-3 text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">
              Every project follows structured milestones with staging verification before production cutover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {processSteps.map((p, i) => (
              <div
                key={p.step}
                className="bg-white dark:bg-onyx-800 p-6 rounded-xl border border-onyx-100 dark:border-onyx-700"
              >
                <span className="w-8 h-8 rounded-full bg-spring-500/10 border border-spring-500/30 flex items-center justify-center text-xs font-bold text-spring-400 mb-4">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-onyx-950 dark:text-onyx-50 text-sm mb-2">{p.step}</h3>
                <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-50 dark:bg-onyx-900 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
              Commercial Baseline
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              Transparent service rates
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-onyx-500 dark:text-onyx-300">
              Starting prices. We quote larger work after a first conversation. Qzenta is not VAT registered. No VAT is charged.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white dark:bg-onyx-800 rounded-xl p-8 border border-onyx-100 dark:border-onyx-700">
              <span className="text-xs font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 px-2.5 py-1 rounded">
                Website Engineering
              </span>
              <p className="text-3xl font-extrabold text-onyx-950 dark:text-onyx-50 mt-4">
                Starting at R8,500
              </p>
              <p className="mt-2 text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                Next.js website, Cloudflare DNS, domain setup, SSL certificate and a contact form through Brevo.
              </p>
            </div>

            <div className="bg-white dark:bg-onyx-800 rounded-xl p-8 border border-spring-500/40 shadow-[0_0_24px_rgba(2,245,161,0.08)]">
              <span className="text-xs font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 px-2.5 py-1 rounded">
                Managed Hosting &amp; Maintenance
              </span>
              <p className="text-3xl font-extrabold text-onyx-950 dark:text-onyx-50 mt-4">
                Starting at R750<span className="text-base font-normal text-onyx-400">/mo</span>
              </p>
              <p className="mt-2 text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                Hosting on Vercel, regular checks, SSL renewal, updates and a short monthly report.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50">Ready to build on a solid foundation?</h2>
          <p className="mt-3 text-onyx-300 text-sm sm:text-base max-w-md mx-auto">
            Tell us what you need and we&apos;ll suggest a way to do it.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block px-8 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
