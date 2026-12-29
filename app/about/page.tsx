import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import IconCard from "@/components/IconCard";
import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck, HeartHandshake, Eye } from "lucide-react";

export const metadata = pageMeta({
  title: "About",
  description:
    "Qzenta is a small technology company in Johannesburg, South Africa, led by its founder. Websites, hosting, automation and business software in development. Registered with CIPC 22 May 2026.",
  path: "/about",
});

const values = [
  {
    Icon: ShieldCheck,
    title: "Ownership",
    desc: "We treat every project as if it were our own. We track domain renewals and certificates, and check each change before handover.",
  },
  {
    Icon: Code2,
    title: "Simplicity",
    desc: "We prefer simple setups that are easy to maintain.",
  },
  {
    Icon: Eye,
    title: "Transparency",
    desc: "You keep the admin access to your domains, repositories and settings, and you get written notes on how things are set up.",
  },
  {
    Icon: HeartHandshake,
    title: "Longevity",
    desc: "We choose tools that will still be easy to maintain in a few years, not what is in fashion.",
  },
];

const stack = [
  { name: "Next.js", role: "Web Application Framework" },
  { name: "Vercel", role: "Hosting" },
  { name: "Cloudflare", role: "DNS" },
  { name: "GitHub", role: "Source Control & CI/CD" },
  { name: "Brevo", role: "Transactional Communications" },
  { name: "n8n", role: "Workflows" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title="About Qzenta"
        sub="A small technology company in South Africa, led by its founder."
      />

      {/* Story & Mandate */}
      <section id="story" className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16 max-w-[84rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <p className="text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-3">
              How it started
            </p>
            <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50 mb-4 leading-tight">
              One place for websites, hosting and automation
            </h2>
            <p className="text-onyx-500 dark:text-onyx-200 text-base sm:text-lg leading-relaxed">
              Qzenta (Pty) Ltd was established in May 2026 (CIPC Registered 22 May 2026) as a technology company. We build and look after websites, hosting and automated workflows for businesses and for group projects.
            </p>
            <p className="mt-4 text-onyx-500 dark:text-onyx-300 text-base leading-relaxed">
              The reason was simple: domains, hosting, email and workflows need regular attention, and in a small business they are often nobody&apos;s job. We make them ours.
            </p>
            <p className="mt-4 text-onyx-500 dark:text-onyx-300 text-base leading-relaxed">
              Qzenta is small and led by its founder. You deal directly with the person responsible for your system. We use AI tools in our work. A person reviews the results and is responsible for them.
            </p>
            <p className="mt-4 text-onyx-500 dark:text-onyx-300 text-base leading-relaxed">
              We are also developing accounting and payroll software, <strong>Qzenta Accounting</strong> and <strong>Qzenta Payroll</strong>. It builds on open source, including Frappe Framework, ERPNext and Frappe HR. It is in development and not available to buy.
            </p>
          </div>

          <div className="space-y-6">
            {/* Statement */}
            <figure className="dark-grid relative overflow-hidden rounded-2xl bg-onyx-900 border-l-4 border-spring-500 p-6 sm:p-10">
              <blockquote className="text-onyx-50 text-xl sm:text-2xl font-semibold leading-snug">
                &ldquo;Your technology should run quietly so your business can move loudly.&rdquo;
              </blockquote>
              {/* A quiet line that grows into tall bars */}
              <svg viewBox="0 0 480 96" className="mt-6 w-full h-auto" fill="none" aria-hidden="true">
                <path d="M0 48H150" stroke="#02F5A1" strokeWidth="3" strokeLinecap="round" />
                {[10, 16, 14, 26, 22, 38, 30, 52, 44, 66, 56, 80, 70, 92].map((h, i) => (
                  <rect
                    key={i}
                    x={166 + i * 22.5}
                    y={48 - h / 2}
                    width="10"
                    height={h}
                    rx="5"
                    fill="#02F5A1"
                    fillOpacity={0.35 + i * 0.05}
                  />
                ))}
              </svg>
            </figure>

            {/* Where we are */}
            <div className="dark-grid overflow-hidden rounded-2xl bg-onyx-900">
              <div className="p-6 pb-0 sm:p-8 sm:pb-0">
                <p className="text-onyx-50 text-lg sm:text-xl font-bold">Based in Johannesburg, South Africa</p>
                <p className="mt-1 text-sm text-onyx-100">Registered with CIPC, 22 May 2026</p>
              </div>
              {/* Own line drawing of a city */}
              <svg viewBox="0 0 480 130" className="mt-4 block w-full h-auto" fill="none" aria-hidden="true">
                <g fill="#122B32" stroke="#02F5A1" strokeOpacity="0.6" strokeWidth="1.5">
                  <path d="M20 131V84h44v47M64 131V60h38v71M118 131V76h50v55M168 131V44h36v87M260 131V66h42v65M302 131V90h38v41M352 131V52h34v79M386 131V78h56v53" />
                  <path d="M228 131V46h12v85M222 46h24l-4-14h-16zM234 32V8" />
                </g>
                <g fill="#3DF6B7">
                  {[
                    [30, 96], [46, 96], [30, 112], [74, 72], [86, 72], [74, 90], [86, 108], [128, 88], [152, 88], [140, 106],
                    [178, 58], [190, 58], [178, 78], [190, 98], [270, 80], [286, 80], [270, 100], [312, 104], [326, 104],
                    [362, 66], [374, 84], [362, 104], [398, 92], [414, 92], [430, 108], [398, 110],
                  ].map(([x, y], i) => (
                    <rect key={i} x={x} y={y} width="6" height="7" rx="1.5" fillOpacity={i % 3 === 0 ? 0.95 : 0.4} />
                  ))}
                  <circle cx="234" cy="8" r="3.5" />
                </g>
                <path d="M0 130H480" stroke="#02F5A1" strokeOpacity="0.6" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="px-4 sm:px-6 lg:px-8 scroll-mt-20 page-grid py-10 sm:py-20 bg-onyx-50 dark:bg-onyx-900 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-6 sm:mb-12">
            <p className="text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-2">
              Operating Philosophy
            </p>
            <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              What we hold to
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
            {values.map((v) => (
              <IconCard key={v.title} Icon={v.Icon} title={v.title}>
                {v.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      {/* Standard Tech Stack */}
      <section id="stack" className="scroll-mt-20 px-4 sm:px-6 lg:px-8 py-10 sm:py-20 border-t border-onyx-100 dark:border-onyx-700">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-6 sm:mb-12">
            <p className="text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-2">
              Tooling Standards
            </p>
            <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50">
              The same tools for every project
            </h2>
            <p className="mt-3 text-base text-onyx-500 dark:text-onyx-300 leading-relaxed">
              We use the same tools for every project. That makes each system easier to maintain and to hand over.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {stack.map((tech) => (
              <div
                key={tech.name}
                className="bg-white dark:bg-onyx-800 rounded-xl p-4 sm:p-5 border border-onyx-100 border-t-4 border-t-spring-700 text-center hover:border-spring-500/40 transition-all"
              >
                <p className="font-bold text-onyx-950 dark:text-onyx-50 text-base">{tech.name}</p>
                <p className="mt-1 text-sm leading-snug text-onyx-500 dark:text-onyx-300">{tech.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 dark-grid py-10 sm:py-20 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50 mb-4">
            Talk to the person responsible
          </h2>
          <p className="text-onyx-100 text-base max-w-md mx-auto mb-6 sm:mb-8 leading-relaxed">
            If you value systems that run reliably, quietly, and without drama, let&apos;s discuss your technology requirements.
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
