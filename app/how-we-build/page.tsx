import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { pageMeta } from "@/lib/seo";
import { STATE_TODAY } from "@/lib/software";
import { ArrowRight, Building2, FileClock, FlaskConical, Lock, Stamp, UserRoundX } from "lucide-react";

export const metadata = pageMeta({
  title: "How We Build",
  description:
    "The principles behind the software Qzenta is developing: fixed versions, tests before every change, separate approval, separate companies and duties, and no real personal data in tests.",
  path: "/how-we-build",
});

const principles = [
  {
    Icon: Lock,
    title: "Fixed versions",
    desc: "We build on exact, recorded versions of the software underneath. An update is a change like any other. We test it before we take it over.",
  },
  {
    Icon: FlaskConical,
    title: "Tests before every change",
    desc: "A change is tested before we accept it. If a test fails, the change does not go in until we know why.",
  },
  {
    Icon: Stamp,
    title: "Separate approval",
    desc: "Passing the tests does not release a change. Approval is a step of its own. A person decides, and the decision is written down.",
  },
  {
    Icon: Building2,
    title: "Separation of companies and of duties",
    desc: "One company must not see the records of another. The person who prepares a payment or a payroll should not be the one who approves it. We design the software around both rules.",
  },
  {
    Icon: FileClock,
    title: "A record of security events",
    desc: "Sign-ins, changes to access rights and refused access belong in a record that can be checked later. This is part of the design, not an extra.",
  },
  {
    Icon: UserRoundX,
    title: "No real personal data in tests",
    desc: "We test with made-up companies and made-up people. Real names, salaries and ID numbers have no place in a test.",
  },
];

export default function HowWeBuildPage() {
  return (
    <>
      <PageHero
        eyebrow="How we build"
        title="Six principles for software that handles money"
        sub="They apply to the accounting and payroll software we are developing."
      />

      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <SectionHead eyebrow="Principles" title="What we hold ourselves to">
          <p>
            A mistake in payroll or in the books costs people money and trust. So we work slowly where it matters. This page
            describes principles. It is not a certificate.
          </p>
        </SectionHead>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-white rounded-xl p-7 border border-onyx-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-800">
                  <p.Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span aria-hidden="true" className="text-sm font-semibold text-onyx-500">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-onyx-950 text-base mb-2">{p.title}</h3>
              <p className="text-sm text-onyx-500 leading-relaxed">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-50 border-t border-onyx-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-onyx-100">
            <h2 className="text-xl font-bold text-onyx-950">AI tools, and who is responsible</h2>
            <p className="mt-3 text-sm text-onyx-500 leading-relaxed">
              We use AI tools to write code, tests and notes. They do not approve anything. A person reviews the work and is
              responsible for it.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-onyx-100">
            <h2 className="text-xl font-bold text-onyx-950">State today</h2>
            <p className="mt-3 text-sm text-onyx-500 leading-relaxed">{STATE_TODAY}</p>
            <Link
              href="/business-software"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 hover:text-onyx-950 transition-colors"
            >
              About the business software
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50 mb-4">Do you see something we should do better?</h2>
          <p className="text-onyx-300 text-sm sm:text-base mb-8 leading-relaxed">
            Tell us. We are glad about questions from people who build or check software.
          </p>
          <Link
            href="/contact#developers"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            For developers and partners
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
