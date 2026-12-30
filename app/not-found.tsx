import type { Metadata } from "next";
import { Bot, Globe, Layers, Mail, Newspaper, UserRound } from "lucide-react";
import IconCard from "@/components/IconCard";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found" };

const places = [
  { href: "/solutions", title: "Solutions", desc: "Websites, domains, hosting and maintenance.", Icon: Globe },
  { href: "/ai-automation", title: "AI & Automation", desc: "AI agents and n8n workflows.", Icon: Bot },
  { href: "/business-software", title: "Business Software", desc: "Accounting and payroll, in development.", Icon: Layers },
  { href: "/insights", title: "Insights", desc: "Guides on domains, hosting and automation.", Icon: Newspaper },
  { href: "/about", title: "About Qzenta", desc: "Who we are and how we work.", Icon: UserRound },
  { href: "/contact", title: "Contact", desc: "Tell us what you were looking for.", Icon: Mail },
];

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Page not found"
        title="This page is not here"
        sub="The address may have changed, or it has a typing mistake. These pages may help."
      />
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <IconCard key={p.href} Icon={p.Icon} title={p.title} href={p.href} as="h2">
              {p.desc}
            </IconCard>
          ))}
        </div>
      </section>
      <NextStep
        title="Start again from the beginning"
        primary={{ href: "/", label: "Go to the home page" }}
        secondary={{ href: "/tools", label: "See our free tools" }}
      />
    </>
  );
}
