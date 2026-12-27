import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { ArrowRight, Globe, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects Qzenta builds and runs itself, marked as our own. Client projects appear here once the client has agreed in writing.",
  openGraph: { url: "https://www.qzenta.com/portfolio" },
};

const deployments = [
  {
    title: "The Qzenta website",
    category: "Own project",
    desc: "This website. Built with Next.js and TypeScript, hosted on Vercel, with DNS on Cloudflare. The contact form sends its messages through Brevo. Every change gets a preview link before it goes live.",
    outcomes: "Live. You are looking at it.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Cloudflare DNS", "Brevo"],
    cover: "/projects/qzenta-website.png",
    Icon: Globe,
  },
  {
    title: "Accounting and payroll software",
    category: "Own project, in development",
    desc: "Qzenta Accounting and Qzenta Payroll build on open source, including Frappe Framework, ERPNext and Frappe HR. We add controls, testing, setup and support.",
    outcomes: "In private testing with synthetic data. Not available to buy, and not used for a real payroll.",
    stack: ["Frappe Framework", "ERPNext", "Frappe HR", "GitHub"],
    cover: null,
    Icon: Layers,
  },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our own work"
        title="Projects"
        sub="Projects we build and run ourselves, with what each one is and where it stands today."
        image="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1800&q=80"
        imageAlt="City buildings at night"
        overlay="from-[#0C2228]/92 via-[#0C2228]/75 to-[#0C2228]/45"
      />

      {/* Deployments Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold text-spring-400 uppercase tracking-[0.25em] mb-2">
            Own projects
          </p>
          <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
            What we build for ourselves
          </h2>
          <p className="mt-3 text-sm sm:text-base text-onyx-500 dark:text-onyx-300 leading-relaxed">
            Both projects below are our own. We also build websites for clients. We show a client project here only when the client has agreed in writing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {deployments.map((d) => (
            <div
              key={d.title}
              className="bg-white dark:bg-onyx-800 rounded-2xl border border-onyx-100 dark:border-onyx-700 overflow-hidden hover:border-spring-500/40 hover:shadow-[0_0_24px_rgba(2,245,161,0.08)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  {d.cover ? (
                    <Image
                      src={d.cover}
                      alt="Screenshot of the home page of www.qzenta.com"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-onyx-900 flex items-center justify-center text-spring-400">
                      <d.Icon className="w-14 h-14" aria-hidden="true" />
                    </div>
                  )}
                  <span className="absolute bottom-4 left-4 text-xs font-semibold text-spring-400 uppercase tracking-wider bg-onyx-950/85 px-3 py-1 rounded-full border border-spring-500/30">
                    {d.category}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-onyx-950 dark:text-onyx-50 mb-3">
                    {d.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-onyx-500 dark:text-onyx-300 leading-relaxed mb-4">
                    {d.desc}
                  </p>

                  <div className="p-3.5 bg-onyx-50 dark:bg-onyx-900 rounded-lg border border-onyx-100 dark:border-onyx-700 mb-5">
                    <p className="text-[11px] font-semibold text-onyx-900 dark:text-onyx-200 uppercase tracking-wider mb-1">
                      State today
                    </p>
                    <p className="text-xs text-onyx-500 dark:text-onyx-300 leading-relaxed">
                      {d.outcomes}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {d.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-[11px] font-medium bg-spring-500/10 text-spring-500 dark:text-spring-400 border border-spring-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 pb-6 pt-2 border-t border-onyx-100 dark:border-onyx-700">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-spring-500 dark:text-spring-400 hover:text-spring-600 transition-colors"
                >
                  Ask about this project
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50 mb-4">
            Do you have a project in mind?
          </h2>
          <p className="text-onyx-300 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
            You deal directly with the person responsible for your system.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
