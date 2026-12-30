import { Bot, KeyRound, SlidersHorizontal, ArrowRight } from "lucide-react";
import IconCard from "@/components/IconCard";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Tools",
  description:
    "Free tools for business owners: check who owns your domain, code and logins, build your own price, or ask for a free automation assessment.",
  path: "/tools",
});

const tools = [
  {
    Icon: KeyRound,
    title: "Ownership checklist",
    desc: "Whose name is on your domain, website code and logins? Go through twelve points and get a message for your supplier.",
    href: "/tools/ownership-checklist",
    action: "Open the checklist",
  },
  {
    Icon: SlidersHorizontal,
    title: "Build your own price",
    desc: "Switch on what your business needs, and see the smallest package that holds all of it, with its price.",
    href: "/pricing",
    action: "Build a price",
  },
  {
    Icon: Bot,
    title: "Automation assessment",
    desc: "Tell us about your business, and we look at where AI and automation could save you time. A person answers you.",
    href: "/ai-automation#assessment",
    action: "Ask for an assessment",
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Free tools"
        title="Check it yourself first"
        sub="Free, and you need no account."
        drawing="guides"
      />
      <section className="page-grid bg-mint-100 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="sr-only">All free tools</h2>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:gap-6 md:grid-cols-3">
          {tools.map((tool) => (
            <IconCard
              key={tool.title}
              Icon={tool.Icon}
              title={tool.title}
              href={tool.href}
              footer={
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800">
                  {tool.action}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              }
            >
              {tool.desc}
            </IconCard>
          ))}
        </div>
      </section>
      <NextStep
        title="Would you rather ask a person?"
        text="Tell us what you need. You deal directly with the person responsible for your system."
        primary={{ href: "/contact", label: "Get in Touch" }}
        secondary={{ href: "/insights", label: "Read our guides" }}
      />
    </>
  );
}
