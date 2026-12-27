import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { pageMeta } from "@/lib/seo";
import { STATE_TODAY, softwareBase, softwareProducts } from "@/lib/software";
import { ArrowRight, Check, FlaskConical, LifeBuoy, ShieldCheck, Wrench } from "lucide-react";

export const metadata = pageMeta({
  title: "Business Software in Development",
  description:
    "Accounting and payroll software in development at Qzenta, built on open source including Frappe Framework, ERPNext and Frappe HR. In private testing, not available to buy.",
  path: "/business-software",
});

const additions = [
  {
    Icon: ShieldCheck,
    title: "Controls",
    desc: "We are building rules for who may see, change and approve what, and checks for South African tax and payroll.",
  },
  {
    Icon: FlaskConical,
    title: "Testing",
    desc: "We test each change with made-up companies and employees before we accept it.",
  },
  {
    Icon: Wrench,
    title: "Setup",
    desc: "Planned: we set up your company, your accounts and your users with you.",
  },
  {
    Icon: LifeBuoy,
    title: "Support",
    desc: "Planned: help from the person responsible for your system, and updates that we have tested first.",
  },
];

const audience = [
  "Small businesses in South Africa that keep their own books",
  "Employers in South Africa that run their own payroll",
  "Owners who want to see who changed a figure, and who approved it",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-onyx-500">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-spring-700 mt-2 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function BusinessSoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Business Software"
        title="Accounting and payroll software, in development"
        sub="For South African small businesses, built on open source."
      />

      {/* State today */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 max-w-7xl mx-auto">
        <div className="bg-onyx-50 border border-onyx-100 border-l-4 border-l-spring-700 rounded-xl p-6 sm:p-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-spring-800 mb-2">State today</h2>
          <p className="text-base sm:text-lg font-semibold text-onyx-950 leading-relaxed max-w-3xl">{STATE_TODAY}</p>
        </div>
      </section>

      {/* What it is */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHead eyebrow="What it is" title="Accounting and payroll from one set of records">
              <p>
                Many small businesses keep accounting, payroll and reports in separate tools, and copy figures from one to
                the other. We are developing two products that are meant to work together: Qzenta Accounting and Qzenta
                Payroll &amp; HR.
              </p>
              <p>
                We do not write everything ourselves. The software stands on established open source projects. Qzenta adds
                what a small business in South Africa needs on top.
              </p>
            </SectionHead>
          </div>
          <svg
            viewBox="0 0 520 300"
            role="img"
            aria-labelledby="layers-title"
            className="w-full h-auto"
            fontFamily="var(--font-geist-sans), sans-serif"
          >
            <title id="layers-title">
              Three layers: Frappe Framework at the base, ERPNext and Frappe HR above it, Qzenta controls, testing, setup and
              support on top.
            </title>
            <rect x="10" y="14" width="500" height="80" rx="12" fill="#02F5A1" />
            <text x="34" y="48" fontSize="17" fontWeight="700" fill="#07191E">Qzenta</text>
            <text x="34" y="72" fontSize="14" fill="#07191E">Controls, testing, setup and support</text>
            <rect x="10" y="108" width="244" height="80" rx="12" fill="#1D3D44" />
            <text x="34" y="142" fontSize="17" fontWeight="700" fill="#F2F8F7">ERPNext</text>
            <text x="34" y="166" fontSize="14" fill="#DCEAEA">Accounting</text>
            <rect x="266" y="108" width="244" height="80" rx="12" fill="#1D3D44" />
            <text x="290" y="142" fontSize="17" fontWeight="700" fill="#F2F8F7">Frappe HR</text>
            <text x="290" y="166" fontSize="14" fill="#DCEAEA">Employees and payroll</text>
            <rect x="10" y="202" width="500" height="80" rx="12" fill="#0C2228" />
            <text x="34" y="236" fontSize="17" fontWeight="700" fill="#F2F8F7">Frappe Framework</text>
            <text x="34" y="260" fontSize="14" fill="#DCEAEA">Records, forms, users and permissions</text>
          </svg>
        </div>
      </section>

      {/* What it stands on */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-50 border-t border-onyx-100">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="What it stands on" title="Open source, with credit">
            <p>
              The software builds on open source, including the three projects below. The credit for that work belongs to its
              authors and contributors. Qzenta is independent and not affiliated with Frappe Technologies.
            </p>
          </SectionHead>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {softwareBase.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-xl p-7 border border-onyx-100 hover:border-spring-700 transition-colors"
              >
                <h3 className="font-bold text-onyx-950 text-base">{project.name}</h3>
                <p className="mt-2 text-sm text-onyx-500 leading-relaxed">{project.use}</p>
                <p className="mt-4 text-xs font-semibold text-spring-800">{project.licence} licence</p>
              </a>
            ))}
          </div>
          <Link
            href="/open-source"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 hover:text-onyx-950 transition-colors"
          >
            All open source we use
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* What Qzenta adds */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 border-t border-onyx-100">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="What Qzenta adds" title="Controls, testing, setup and support">
            <p>We use AI tools in development. A person reviews the work and stays responsible for it.</p>
          </SectionHead>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additions.map((a) => (
              <div key={a.title} className="bg-white rounded-xl p-7 border border-onyx-100">
                <div className="w-10 h-10 rounded-lg bg-spring-500/10 flex items-center justify-center text-spring-800 mb-4">
                  <a.Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-onyx-950 text-base mb-2">{a.title}</h3>
                <p className="text-sm text-onyx-500 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
          <Link
            href="/how-we-build"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 hover:text-onyx-950 transition-colors"
          >
            How we build
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* What is planned */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-50 border-t border-onyx-100">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="What is planned" title="Two products">
            <p>
              We list a function as planned until it has passed our tests. Today that is every function below, so
              &ldquo;private testing&rdquo; does not mean that they are ready. There is no release date.
            </p>
          </SectionHead>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {softwareProducts.map((product) => (
              <div
                key={product.id}
                id={product.id}
                className="scroll-mt-32 bg-white rounded-2xl p-8 sm:p-10 border border-onyx-100"
              >
                <h3 className="text-2xl font-bold text-onyx-950 mb-3">{product.name}</h3>
                <p className="text-sm text-onyx-500 leading-relaxed">{product.summary}</p>
                {product.inTesting.length > 0 && (
                  <>
                    <h4 className="mt-6 text-xs font-semibold text-onyx-950 uppercase tracking-wide">In private testing</h4>
                    <List items={product.inTesting} />
                  </>
                )}
                <h4 className="mt-6 text-xs font-semibold text-onyx-950 uppercase tracking-wide">Planned</h4>
                <List items={product.planned} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 border-t border-onyx-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <SectionHead eyebrow="Who it is for" title="Small businesses and employers in South Africa" />
            <ul className="space-y-3 text-sm sm:text-base text-onyx-500">
              {audience.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-spring-800 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-onyx-100 bg-onyx-50 p-8 self-start">
            <h3 className="font-bold text-onyx-950 text-lg">Do you need software now?</h3>
            <p className="mt-2 text-sm text-onyx-500 leading-relaxed">
              Then this is not for you yet. Please keep your present accounting and payroll software. Our websites, hosting
              and automation services are available today.
            </p>
            <Link
              href="/solutions"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800 hover:text-onyx-950 transition-colors"
            >
              What we offer today
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-onyx-950 border-t border-onyx-800 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-onyx-50 mb-4">Register interest in early access</h2>
          <p className="text-onyx-300 text-sm sm:text-base mb-8 leading-relaxed">
            We will write to you when there is something to show.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 text-onyx-950 font-semibold text-sm transition-colors"
          >
            Register interest in early access
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
