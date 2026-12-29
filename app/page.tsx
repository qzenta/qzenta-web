import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import {
  UserMinus,
  Clock,
  Database,
  MessageSquare,
  Globe,
  Server,
  Zap,
  Bot,
  Sparkles,
  Check,
  ArrowRight,
  Shield,
  Code2,
  GitBranch,
} from "lucide-react";
import AssessmentForm from "@/components/AssessmentForm";
import IconCard from "@/components/IconCard";
import HeroCarousel from "@/components/HeroCarousel";
import MotionClip from "@/components/MotionClip";
import ServiceTagMarquee from "@/components/ServiceTagMarquee";
import PackageCards from "@/components/PackageCards";
import { rand, servicePrices } from "@/lib/pricing";

export const metadata = pageMeta({
  title: "Qzenta | Business Technology, Software & Automation",
  description:
    "Websites, hosting, domains and workflow automation for growing businesses in South Africa. Accounting and payroll software in development.",
  path: "/",
});

/* ─── Data ─────────────────────────────────────────────────────────────── */

const foundations = [
  {
    Icon: Code2,
    title: "Direct Contact",
    desc: "Qzenta is small and led by its founder. You deal directly with the person responsible for your system.",
  },
  {
    Icon: Shield,
    title: "One Known Set of Tools",
    desc: "We build with Next.js, host on Vercel, and manage DNS on Cloudflare.",
  },
  {
    Icon: GitBranch,
    title: "Intelligent Automation",
    desc: "AI agents and n8n workflows with fixed rules where they matter. A person stays responsible and reviews the results.",
  },
  {
    Icon: Sparkles,
    title: "Full Code & Data Ownership",
    desc: "Your domain, code and logins belong to you. We manage them for you.",
  },
];

const productOverview = [
  {
    Icon: Globe,
    name: "Website Engineering",
    desc: "Websites built with Next.js, with page titles, descriptions and a sitemap for search engines.",
    price: `Starting at ${rand(servicePrices.website)}`,
    href: "/solutions#web",
  },
  {
    Icon: Server,
    name: "Hosting & Domains",
    desc: "Hosting on Vercel, domain renewals, SSL certificates and DNS.",
    price: `Starting at ${rand(servicePrices.hosting)}/mo`,
    href: "/solutions#domains",
  },
  {
    Icon: Zap,
    name: "Workflow Automation",
    desc: "n8n workflows that connect your CRM, email, WhatsApp and internal steps.",
    price: `Starting at ${rand(servicePrices.workflows)}`,
    href: "/ai-automation#workflows",
  },
  {
    Icon: Bot,
    name: "AI Agents",
    desc: "Agents for enquiries, proposal drafts and deadline reminders, with human review.",
    price: `Starting at ${rand(servicePrices.agents)}`,
    href: "/ai-automation#agents",
  },
  {
    Icon: Sparkles,
    name: "Business Software",
    desc: "Accounting and payroll software in development, built on open source. Not available to buy yet.",
    price: "In Development",
    href: "/business-software",
  },
];

const sectors = [
  "Professional Services",
  "Commercial Property",
  "Technology & SaaS",
  "Non-Profit & NGOs",
  "Legal Practices",
];

const painPoints = [
  {
    Icon: UserMinus,
    title: "Lost leads from slow follow-up",
    desc: "Enquiries go cold while your team is busy delivering client work.",
  },
  {
    Icon: Clock,
    title: "Hours wasted on manual admin",
    desc: "Repetitive data entry, scheduling, and invoice reconciliation consume valuable hours.",
  },
  {
    Icon: Database,
    title: "Disconnected business software",
    desc: "Fragmented tools cause pipeline blind spots, sync errors, and compliance risks.",
  },
  {
    Icon: MessageSquare,
    title: "Slow client response times",
    desc: "Prospective clients wait hours for answers to simple questions.",
  },
];

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Service Tag Marquee */}
      <ServiceTagMarquee />

      {/* Foundational Qualitative Pillars Strip */}
      <section className="dark-grid bg-onyx-900 border-b border-onyx-800 px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {foundations.map((f) => (
              <IconCard key={f.title} Icon={f.Icon} title={f.title} tone="dark" as="h2">
                {f.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="page-grid bg-onyx-50 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-3">
            Operational Friction
          </p>
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-onyx-950 mb-3 tracking-tight">
            Sound familiar?
          </h2>
          <p className="text-center text-base text-onyx-500 mb-6 sm:mb-10 max-w-xl mx-auto leading-relaxed">
            Most growing businesses struggle with disconnected tools, manual admin, and delayed client responses. We help with websites and workflows that fit how you work.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {painPoints.map((p) => (
              <IconCard key={p.title} Icon={p.Icon} title={p.title} tone="alert">
                {p.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      {/* One example of a workflow, as a short clip */}
      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-3">One Example</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              From an enquiry to a checked reply
            </h2>
            <p className="mt-3 text-base text-onyx-100 leading-relaxed">
              A workflow reads the enquiry, fills in the details and drafts a reply. You read the draft before it goes out.
            </p>
            <Link
              href="/ai-automation"
              className="mt-5 hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-spring-400 hover:text-spring-300 transition-colors"
            >
              See AI &amp; Automation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-3">
            <MotionClip
              name="enquiry-to-checked-reply"
              alt="Example: an enquiry for a guest house website is sorted into its details, a reply is drafted, and a person checks it."
              about="an enquiry that becomes a checked reply"
              sizes="(max-width: 1024px) 92vw, 720px"
            />
          </div>
          <Link
            href="/ai-automation"
            className="lg:hidden inline-flex items-center gap-2 text-sm font-semibold text-spring-400"
          >
            See AI &amp; Automation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Three Capabilities & Product Overview */}
      <section className="bg-white px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-3">
            Core Capabilities
          </p>
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-onyx-950 mb-3 tracking-tight">
            What we do
          </h2>
          <p className="text-center text-base text-onyx-500 mb-6 sm:mb-10 max-w-xl mx-auto leading-relaxed">
            Websites and hosting, workflow automation, and business software that is still in development.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5">
            {productOverview.map((p) => (
              <IconCard
                key={p.name}
                Icon={p.Icon}
                title={p.name}
                href={p.href}
                footer={
                  <span className="flex items-center justify-between gap-2 border-t border-onyx-100 pt-3 text-sm font-semibold">
                    <span className="text-onyx-950">{p.price}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-spring-800 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                }
              >
                {p.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiator Banner */}
      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-3">
            The Qzenta Difference
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-[1.15] tracking-tight">
            You deal directly with the person responsible for your system.
            <br className="hidden sm:block" /> We use AI tools. A person reviews the work and is responsible for it.
          </h2>
          <ul className="mt-6 sm:mt-8 grid grid-cols-1 sm:flex sm:flex-wrap sm:justify-center gap-2.5 sm:gap-3 text-left">
            {[
              "Small and led by its founder",
              "The same tools for every project",
              "Work agreed in clear steps",
              "You own your domain, code and data",
            ].map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2.5 text-sm font-semibold text-onyx-50 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl"
              >
                <Check className="h-4 w-4 shrink-0 text-spring-400" aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Packages & Engagement Models */}
      <section id="how-it-works" className="page-grid scroll-mt-20 bg-onyx-50 border-y border-onyx-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-3">
            Engagement Packages
          </p>
          <h2 className="text-center text-3xl sm:text-4xl font-bold text-onyx-950 mb-3 tracking-tight">
            Transparent pricing for defined project scopes
          </h2>
          <p className="text-center text-base text-onyx-500 mb-6 sm:mb-10">
            Qzenta is not VAT registered. No VAT is charged.
          </p>
          <PackageCards />
          <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 dark-grid rounded-2xl bg-onyx-950 p-5 sm:p-8 text-center sm:text-left">
            <div>
              <p className="text-lg font-bold text-white">Not sure which one fits?</p>
              <p className="mt-1 text-sm text-onyx-100">Switch on what you need, and see the package and the price.</p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-lg bg-spring-500 px-6 py-3.5 text-sm font-semibold text-onyx-950 transition-colors hover:bg-spring-600"
            >
              Build your own
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Free AI Business Assessment */}
      <section id="assessment" className="page-grid bg-spring-500/10 border-y border-spring-500/20 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-3">
            Free Assessment
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-onyx-950 mb-3 tracking-tight">
            Get Your Free AI Business Assessment
          </h2>
          <p className="text-base text-onyx-500 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto">
            Tell us about your business and we&apos;ll identify where AI and automation
            could save you time.
          </p>
          <AssessmentForm />
        </div>
      </section>

      {/* Direct Engagement CTA Strip */}
      <section className="dark-grid bg-onyx-900 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-8">
            {sectors.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-onyx-100 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to build a quiet, reliable technology foundation?
          </h2>
          <p className="text-onyx-100 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
            Tell us what you need: a website, hosting, a workflow, or a question about the software we are developing.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors shadow-sm"
            >
              Get in Touch
            </Link>
            <a
              href="#assessment"
              className="px-8 py-4 rounded-lg border border-white/20 hover:border-white/40 text-white font-semibold text-sm transition-colors"
            >
              Free Assessment
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
