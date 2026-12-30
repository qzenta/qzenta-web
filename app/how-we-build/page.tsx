import Link from "next/link";
import IconCard from "@/components/IconCard";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import SectionHead from "@/components/SectionHead";
import { pageMeta } from "@/lib/seo";
import { STATE_TODAY } from "@/lib/software";
import { ArrowRight, Bot, Building2, FileClock, FlaskConical, Hourglass, Lock, Stamp, UserRoundX } from "lucide-react";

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
    desc: "The software underneath has an exact, recorded version. An update is a change like any other and goes through the same tests.",
  },
  {
    Icon: FlaskConical,
    title: "Tests before every change",
    desc: "A change has to pass its tests before it goes in. If a test fails, it stays out until we know why.",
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
    desc: "Tests use made-up companies and made-up people. Real names, salaries and ID numbers have no place in a test.",
  },
];

export default function HowWeBuildPage() {
  return (
    <>
      <PageHero
        eyebrow="How we build"
        title="Six principles for software that handles money"
        sub="They apply to the accounting and payroll software we are developing."
        drawing="approval"
      />

      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionHead eyebrow="Principles" title="What we hold ourselves to">
            <p>
              A mistake in payroll or in the books costs people money and trust. So we work slowly where it matters. This page
              describes principles. It is not a certificate.
            </p>
          </SectionHead>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {principles.map((p, i) => (
              <li key={p.title}>
                <IconCard Icon={p.Icon} title={p.title} badge={`Principle ${i + 1}`}>
                  {p.desc}
                </IconCard>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <Panel as="h2" title="AI tools, and who is responsible" mark={<Bot className="h-5 w-5" aria-hidden="true" />}>
            <p>
              We use AI tools to write code, tests and notes. They do not approve anything. A person reviews the work and is
              responsible for it.
            </p>
          </Panel>
          <Panel as="h2" title="State today" mark={<Hourglass className="h-5 w-5" aria-hidden="true" />}>
            <p>{STATE_TODAY}</p>
            <Link
              href="/business-software"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-900 hover:text-onyx-950 transition-colors"
            >
              About the business software
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Panel>
        </div>
      </section>

      <NextStep
        title="Do you see something we should do better?"
        text="Tell us. We are glad about questions from people who build or check software."
        primary={{ href: "/contact#developers", label: "For developers and partners" }}
        secondary={{ href: "/open-source", label: "The open source we use" }}
      />
    </>
  );
}
