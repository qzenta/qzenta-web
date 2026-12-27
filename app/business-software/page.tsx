import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  Calculator,
  Users,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Business Software in Development",
  description:
    "Accounting and payroll software in development at Qzenta, built on open source including Frappe Framework, ERPNext and Frappe HR. In private testing, not available to buy.",
  openGraph: { url: "https://www.qzenta.com/business-software" },
};

export default function BusinessSoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Business Software"
        title="Accounting and payroll software, in development"
        sub="For South African small businesses, built on open source. In private testing, not available to buy."
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Modern software dashboard on computer monitor"
        overlay="from-[#0C2228]/92 via-[#0C2228]/75 to-[#0C2228]/45"
      />

      {/* State today */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-4 max-w-7xl mx-auto">
        <div className="bg-spring-500/10 border border-spring-500/30 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="shrink-0 w-10 h-10 rounded-lg bg-spring-500/20 border border-spring-500/40 flex items-center justify-center text-spring-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-spring-500 text-onyx-950 px-2 py-0.5 rounded">
                  State today
                </span>
                <span className="text-xs text-onyx-300 font-medium">Not released</span>
              </div>
              <p className="text-sm text-onyx-200 leading-relaxed max-w-3xl">
                In private testing with synthetic data. Not available to buy, and not used for a real payroll. You can register your interest, and we will write to you when there is something to show.
              </p>
            </div>
          </div>
          <Link
            href="/products"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg border border-spring-500/40 text-spring-400 hover:bg-spring-500/20 transition-colors whitespace-nowrap"
          >
            See what is planned
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Products in Development Showcase */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
            Built on open source
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-onyx-950 dark:text-onyx-50">
            What it stands on, and what we add
          </h2>
          <p className="mt-4 text-sm sm:text-base text-onyx-500 dark:text-onyx-300 leading-relaxed">
            Our software builds on open source, including{" "}
            <a href="https://github.com/frappe/frappe" target="_blank" rel="noopener noreferrer" className="font-semibold text-onyx-950 underline">Frappe Framework</a>{" "}
            (MIT licence),{" "}
            <a href="https://github.com/frappe/erpnext" target="_blank" rel="noopener noreferrer" className="font-semibold text-onyx-950 underline">ERPNext</a>{" "}
            and{" "}
            <a href="https://github.com/frappe/hrms" target="_blank" rel="noopener noreferrer" className="font-semibold text-onyx-950 underline">Frappe HR</a>{" "}
            (both GNU GPL v3). The credit for that work belongs to its authors and contributors. Qzenta adds controls, testing, setup and support.
          </p>
          <p className="mt-3 text-xs text-onyx-500">
            Qzenta is independent and not affiliated with Frappe Technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Qzenta Accounting */}
          <div
            id="accounting"
            className="bg-white dark:bg-onyx-800 rounded-2xl p-8 sm:p-10 border border-onyx-100 dark:border-onyx-700 relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-spring-500/10 border border-spring-500/30 flex items-center justify-center text-spring-500">
                  <Calculator className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 border border-spring-500/30 px-3 py-1 rounded-full">
                  In private testing
                </span>
              </div>

              <h3 className="text-2xl font-bold text-onyx-950 dark:text-onyx-50 mb-3">
                Qzenta Accounting
              </h3>
              <p className="text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed mb-6">
                Accounting software for South African small businesses, built on ERPNext and the Frappe Framework. In private testing with synthetic data. Not available to buy.
              </p>

              <div className="space-y-3 mb-8">
                <h4 className="text-xs font-semibold text-onyx-950 dark:text-onyx-100 uppercase tracking-wide">
                  Planned
                </h4>
                <ul className="space-y-2 text-xs text-onyx-500 dark:text-onyx-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>Import of bank statements, matched to invoices and payments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>AI-assisted checks that point out unusual entries for a person to review</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>VAT201 figures prepared for a person to check, with a record of changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>Separate access for each company&apos;s books</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-onyx-100 dark:border-onyx-700">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
              >
                Register for Accounting Updates
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Qzenta Payroll */}
          <div
            id="payroll"
            className="bg-white dark:bg-onyx-800 rounded-2xl p-8 sm:p-10 border border-onyx-100 dark:border-onyx-700 relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-spring-500/10 border border-spring-500/30 flex items-center justify-center text-spring-500">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-spring-400 bg-spring-500/10 border border-spring-500/30 px-3 py-1 rounded-full">
                  In private testing
                </span>
              </div>

              <h3 className="text-2xl font-bold text-onyx-950 dark:text-onyx-50 mb-3">
                Qzenta Payroll &amp; HR
              </h3>
              <p className="text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed mb-6">
                Payroll software for South African employers, built on Frappe HR and ERPNext. In private testing with synthetic data. Not available to buy, and not used for a real payroll.
              </p>

              <div className="space-y-3 mb-8">
                <h4 className="text-xs font-semibold text-onyx-950 dark:text-onyx-100 uppercase tracking-wide">
                  Planned
                </h4>
                <ul className="space-y-2 text-xs text-onyx-500 dark:text-onyx-300">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>PAYE, UIF and SDL calculation, and figures for the monthly EMP201</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>Payslips and employee records, with access limited by role and company</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>Payroll journals posted to Qzenta Accounting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-spring-500 mt-1.5 shrink-0" />
                    <span>ETI calculation and year-end reports</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-onyx-100 dark:border-onyx-700">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-spring-500/50 hover:bg-spring-500/10 text-spring-400 font-semibold text-sm transition-colors"
              >
                Register interest in early access
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-50 dark:bg-onyx-900 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
              Our approach
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              How we approach it
            </h2>
            <p className="mt-3 text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed">
              Many small businesses keep accounting, payroll and reports in separate tools. We want them to work from one set of records.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-onyx-800 rounded-xl p-7 border border-onyx-100 dark:border-onyx-700">
              <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-500 mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-onyx-950 dark:text-onyx-50 text-base mb-2">
                One set of records
              </h3>
              <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                Planned: invoicing, payroll and reports in one system, with less copying between tools.
              </p>
            </div>

            <div className="bg-white dark:bg-onyx-800 rounded-xl p-7 border border-onyx-100 dark:border-onyx-700">
              <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-500 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-onyx-950 dark:text-onyx-50 text-base mb-2">
                South African rules
              </h3>
              <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                Planned around VAT, PAYE, EMP201 and POPIA. A person checks the figures before they are used.
              </p>
            </div>

            <div className="bg-white dark:bg-onyx-800 rounded-xl p-7 border border-onyx-100 dark:border-onyx-700">
              <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-500 mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-onyx-950 dark:text-onyx-50 text-base mb-2">
                AI under human review
              </h3>
              <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                We use AI tools in development. Help with sorting transactions, cash flow forecasts and reminders is planned. A person stays responsible and reviews the results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50 mb-4">
            Register interest in early access
          </h2>
          <p className="text-onyx-300 text-sm sm:text-base mb-8 leading-relaxed">
            We will write to you when there is something to show. There is no release date yet.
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
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-onyx-700 hover:border-spring-500/40 text-onyx-200 font-semibold text-sm transition-colors"
            >
              Products in development
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
