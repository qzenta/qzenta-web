import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import PackageCards from "@/components/PackageCards";
import PriceBuilder from "@/components/PriceBuilder";
import { pageMeta } from "@/lib/seo";
import { rand, servicePrices } from "@/lib/pricing";
import { Bot, Globe, Link2, Server, Zap } from "lucide-react";

export const metadata = pageMeta({
  title: "Pricing",
  description:
    "Choose what your business needs and see the package and price that fit. Websites, hosting, workflows and AI agents. No VAT is charged.",
  path: "/pricing",
});

const services = [
  { Icon: Globe, name: "Website", price: `from ${rand(servicePrices.website)}`, unit: "", href: "/solutions#web" },
  { Icon: Server, name: "Hosting and maintenance", price: `from ${rand(servicePrices.hosting)}`, unit: "a month", href: "/solutions#domains" },
  { Icon: Link2, name: "Domain registration", price: `from ${rand(servicePrices.domain)}`, unit: "", href: "/solutions#domains" },
  { Icon: Zap, name: "Workflow automation", price: `from ${rand(servicePrices.workflows)}`, unit: "", href: "/ai-automation#workflows" },
  { Icon: Bot, name: "AI agents", price: `from ${rand(servicePrices.agents)}`, unit: "once-off", href: "/ai-automation#agents" },
];

const answers = [
  {
    q: "Is VAT added to these prices?",
    a: "No. Qzenta is not VAT registered, so no VAT is charged.",
  },
  {
    q: "Are AI usage and WhatsApp included?",
    a: "No. Outside services such as these charge for their own use. You pay those providers yourself, so you see what each one costs.",
  },
  {
    q: "What does quoted mean?",
    a: "We have no fixed price for that part, because it depends on your systems. We give you a written price after a first conversation.",
  },
  {
    q: "Who owns the website and the logins?",
    a: "You do. Your domain, code and logins belong to you. We manage them for you.",
  },
  {
    q: "Are the accounting and payroll products in these packages?",
    a: "No. They are in development and not available to buy.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Choose what you need, see the price"
        sub="Switch on what your business needs. We show the smallest package that holds all of it."
        drawing="hosting"
      />

      <section id="build" className="page-grid scroll-mt-20 bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <PriceBuilder />
        </div>
      </section>

      <section id="packages" className="dark-grid scroll-mt-20 bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-spring-400">Side by side</p>
          <h2 className="mt-2 mb-6 sm:mb-10 text-center text-2xl sm:text-4xl font-bold text-onyx-50">The four packages</h2>
          <PackageCards />
        </div>
      </section>

      <section className="page-grid bg-mist px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950">Only one service?</h2>
            <p className="mt-2 text-base text-onyx-700 leading-relaxed">
              These are starting prices. We quote larger work after a first conversation.
            </p>
            <ul className="mt-5 overflow-hidden rounded-2xl border border-mint-200 bg-mint-50">
              {services.map((s) => (
                <li key={s.name} className="even:bg-mint-200/70">
                  <Link href={s.href} className="group flex items-center gap-4 p-4 transition-colors hover:bg-spring-300">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-onyx-900 text-spring-400">
                      <s.Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm sm:text-base font-semibold text-onyx-950">{s.name}</span>
                    <span className="text-right">
                      <span className="block font-bold text-onyx-950">{s.price}</span>
                      {s.unit && <span className="block text-sm text-onyx-700">{s.unit}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950">Good to know</h2>
            <div className="mt-5 space-y-3">
              {answers.map((item) => (
                <details key={item.q} className="group dark-grid rounded-xl bg-onyx-900">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-base font-semibold text-onyx-50 [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span
                      aria-hidden="true"
                      className="text-xl leading-none text-spring-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-4 pb-4 text-base text-onyx-100 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NextStep
        title="Do you have another question about the price?"
        text="Ask us. Asking orders nothing."
        primary={{ href: "/contact", label: "Ask us something else" }}
        secondary={{ href: "#build", label: "Build your price again" }}
      />
    </>
  );
}
