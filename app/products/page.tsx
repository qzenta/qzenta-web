import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  Rocket,
  GitBranch,
  ShieldAlert,
  ArrowRight,
  Code2,
  Cpu,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Products in Development",
  description:
    "What Qzenta is building, what is in private testing, and what is only planned.",
  openGraph: { url: "https://www.qzenta.com/products" },
};

const roadmapPhases = [
  {
    phase: "Accounting",
    status: "In private testing",
    title: "Qzenta Accounting",
    desc: "Accounting software for South African small businesses, built on ERPNext and the Frappe Framework. In private testing with synthetic data. Not available to buy.",
    badgeClass: "bg-spring-500/10 text-spring-400 border-spring-500/30",
  },
  {
    phase: "Payroll",
    status: "In private testing",
    title: "Qzenta Payroll",
    desc: "Payroll software for South African employers, built on Frappe HR and ERPNext. In private testing with synthetic data. Not available to buy, and not used for a real payroll.",
    badgeClass: "bg-spring-500/10 text-spring-400 border-spring-500/30",
  },
  {
    phase: "Later",
    status: "Planned",
    title: "Links to other business tools",
    desc: "Connections between accounting, payroll, customer records and reports. Planned only, nothing to test yet.",
    badgeClass: "bg-onyx-700/50 text-onyx-300 border-onyx-600",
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
        sub="What is in private testing, and what is only planned. None of it is for sale yet."
        image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Desks with laptops in an office"
        overlay="from-[#0C2228]/92 via-[#0C2228]/75 to-[#0C2228]/45"
      />

      {/* State today */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-4 max-w-7xl mx-auto">
        <div className="bg-onyx-800/80 border border-onyx-700 rounded-xl p-6 sm:p-8 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-spring-500/10 border border-spring-500/30 flex items-center justify-center text-spring-400 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-spring-500 text-onyx-950 px-2 py-0.5 rounded">
                State today
              </span>
              <span className="text-xs text-onyx-300">Not released</span>
            </div>
            <p className="text-sm text-onyx-200 leading-relaxed">
              Our website, hosting and automation services are available now. The software on this page is not: it is in private testing with synthetic data, not available to buy, and not used for a real payroll.
            </p>
          </div>
        </div>
      </section>

      {/* Product Roadmap Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
            State of the work
          </p>
          <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
            In testing and planned
          </h2>
          <p className="mt-3 text-sm sm:text-base text-onyx-500 dark:text-onyx-300 leading-relaxed">
            There is no release date. We will say so here when that changes.
          </p>
        </div>

        <div className="space-y-6">
          {roadmapPhases.map((item) => (
            <div
              key={item.phase}
              className="bg-white dark:bg-onyx-800 rounded-xl p-8 border border-onyx-100 dark:border-onyx-700 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-spring-400 uppercase tracking-widest">
                    {item.phase}
                  </span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${item.badgeClass}`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-onyx-950 dark:text-onyx-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg border border-spring-500/40 text-spring-400 hover:bg-spring-500/10 transition-colors"
                >
                  Register for Updates
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work in progress */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-50 dark:bg-onyx-900 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
              Trying things out
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              What we are working on
            </h2>
            <p className="mt-3 text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">
              We test ideas on our own projects before we use them for clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {labInitiatives.map((item) => (
              <div
                key={item.title}
                className="bg-white dark:bg-onyx-800 rounded-xl p-7 border border-onyx-100 dark:border-onyx-700"
              >
                <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-500 mb-4">
                  <item.Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-onyx-950 dark:text-onyx-50 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Partner Program */}
      <section id="partners" className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-950 border-t border-onyx-800">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-spring-500/10 border border-spring-500/30 text-spring-400 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            <Rocket className="w-3.5 h-3.5" />
            Early Access
          </div>
          <h2 className="text-3xl font-bold text-onyx-50 mb-4">
            Register interest in early access
          </h2>
          <p className="text-onyx-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            We will write to you when there is something to show.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
            >
              Register interest in early access
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/business-software"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-onyx-700 hover:border-spring-500/40 text-onyx-200 font-semibold text-sm transition-colors"
            >
              About the business software
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
