import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import IconCard from "@/components/IconCard";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import SectionHead from "@/components/SectionHead";
import {
  GitBranch,
  ShieldAlert,
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Link2,
  Users,
} from "lucide-react";

export const metadata = pageMeta({
  title: "Products in Development",
  description:
    "What Qzenta is developing, and what is only planned. None of it is for sale yet.",
  path: "/products",
});

const roadmapPhases = [
  {
    Icon: BookOpen,
    phase: "Accounting",
    status: "In development",
    title: "Qzenta Accounting",
    desc: "Accounting software for South African small businesses, built on ERPNext and the Frappe Framework. In development. Not available to buy.",
    badgeClass: "bg-spring-500 text-onyx-950",
  },
  {
    Icon: Users,
    phase: "Payroll",
    status: "In development",
    title: "Qzenta Payroll",
    desc: "Payroll software for South African employers, built on Frappe HR and ERPNext. In development. Not available to buy, and not used for a real payroll.",
    badgeClass: "bg-spring-500 text-onyx-950",
  },
  {
    Icon: Link2,
    phase: "Later",
    status: "Planned",
    title: "Links to other business tools",
    desc: "Connections between accounting, payroll, customer records and reports. Planned only.",
    badgeClass: "bg-onyx-100 text-onyx-950",
  },
];

const labInitiatives = [
  {
    Icon: Cpu,
    title: "Limits for AI agents",
    desc: "Fixed rules and human review for AI agents that touch financial or legal work.",
  },
  {
    Icon: GitBranch,
    title: "n8n workflows",
    desc: "How a workflow should behave when a step fails or the same event arrives twice.",
  },
  {
    Icon: Code2,
    title: "Group projects",
    desc: "Websites, domains and automation for group projects, where we try things out first.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="What we are building"
        title="Products in development"
        sub="What we are developing, and what is only planned. None of it is for sale yet."
        drawing="roadmap"
      />

      {/* State today, and the state of each product */}
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="dark-grid mb-10 flex items-start gap-4 rounded-2xl bg-onyx-900 p-5 sm:mb-14 sm:p-8">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-spring-500/40 bg-spring-500/15 text-spring-400">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded bg-spring-500 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-onyx-950">
                  State today
                </span>
                <span className="text-xs text-onyx-100">Not released</span>
              </div>
              <p className="text-base leading-relaxed text-onyx-100">
                Our website, hosting and automation services are available now. The software on this page is not: it is in development, not available to buy, and not used for a real payroll.
              </p>
            </div>
          </div>

          <SectionHead eyebrow="State of the work" title="In development and planned">
            <p>There is no release date. We will say so here when that changes.</p>
          </SectionHead>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
            {roadmapPhases.map((item) => (
              <Panel
                key={item.phase}
                title={item.title}
                mark={<item.Icon className="h-5 w-5" aria-hidden="true" />}
                badge={
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${item.badgeClass}`}>{item.status}</span>
                }
              >
                <p>{item.desc}</p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-onyx-900 px-4 py-2.5 text-sm font-semibold text-spring-400 transition-colors hover:bg-onyx-700"
                >
                  Register for Updates
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Work in progress */}
      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHead dark eyebrow="Trying things out" title="What we are working on">
            <p>We test ideas on our own projects before we use them for clients.</p>
          </SectionHead>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
            {labInitiatives.map((item) => (
              <IconCard key={item.title} Icon={item.Icon} title={item.title} tone="dark">
                {item.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      <NextStep
        id="early-access"
        title="Register interest in early access"
        text="We will write to you when there is something to show."
        primary={{ href: "/contact", label: "Register interest in early access" }}
        secondary={{ href: "/business-software", label: "About the business software" }}
      />
    </>
  );
}
