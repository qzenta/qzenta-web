import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import SectionHead from "@/components/SectionHead";
import { Handshake, Scale } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { softwareBase, websiteBase, type OpenSourceProject } from "@/lib/software";

export const metadata = pageMeta({
  title: "Open Source",
  description:
    "The open source projects Qzenta builds on, their licences, credit to their authors, and how to report a security finding to us.",
  path: "/open-source",
});

function ProjectTable({ caption, projects }: { caption: string; projects: OpenSourceProject[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-mint-200 bg-mint-50">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-onyx-900 text-xs uppercase tracking-wide text-spring-400">
          <tr>
            <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Project</th>
            <th scope="col" className="hidden sm:table-cell px-6 py-3 font-semibold">What we use it for</th>
            <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Licence</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.name} className="align-top even:bg-mint-200/60">
              <th scope="row" className="px-4 sm:px-6 py-4 font-semibold">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-onyx-950 underline decoration-spring-700 underline-offset-4 hover:text-spring-800"
                >
                  {p.name}
                </a>
                <span className="sm:hidden mt-1 block font-normal text-onyx-700">{p.use}</span>
              </th>
              <td className="hidden sm:table-cell px-6 py-4 text-onyx-700">{p.use}</td>
              <td className="px-4 sm:px-6 py-4 text-onyx-700">{p.licence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function OpenSourcePage() {
  return (
    <>
      <PageHero
        eyebrow="Open source"
        title="The open source we build on"
        sub="Our work stands on software that other people wrote and shared. Here are the main projects, with their licences."
        drawing="branches"
      />

      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHead eyebrow="Business software" title="The accounting and payroll software in development">
            <p>Not released yet. It builds on open source, including:</p>
          </SectionHead>
          <ProjectTable caption="Open source projects under the business software" projects={softwareBase} />
        </div>
      </section>

      <section className="dark-grid bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <SectionHead dark eyebrow="Website" title="This website">
            <p>The main projects behind the page you are reading:</p>
          </SectionHead>
          <ProjectTable caption="Open source projects behind this website" projects={websiteBase} />

        <p className="mt-6 text-sm text-onyx-100 leading-relaxed">
          Our workflows run on{" "}
          <a
            href="https://github.com/n8n-io/n8n"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-spring-400 underline underline-offset-4"
          >
            n8n
          </a>
          . Its source code is public, but under its own Sustainable Use License. n8n does not call itself open source, so we
          list it separately.
        </p>
        </div>
      </section>

      <section className="page-grid bg-mist px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Panel as="h2" title="Credit" mark={<Handshake className="h-5 w-5" aria-hidden="true" />}>
            <p>
              The credit for these projects belongs to their authors and contributors. Project names belong to their owners.
              Qzenta is independent and not affiliated with Frappe Technologies or any other project on this page.
            </p>
          </Panel>
          <Panel as="h2" title="Licences" mark={<Scale className="h-5 w-5" aria-hidden="true" />}>
            <p>
              We keep the licence notices and follow the terms. ERPNext and Frappe HR are under the GNU GPL v3. If we pass on
              software that contains them, the people who receive it have the rights that this licence gives them.
            </p>
          </Panel>
        </div>
      </section>

      <section id="security" className="dark-grid scroll-mt-24 bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <SectionHead dark eyebrow="Security" title="How to report a security finding">
            <p>Did you find a weakness in this website or in something else we run? Please tell us before you tell others.</p>
          </SectionHead>
          <ol className="grid grid-cols-1 gap-3 text-base text-onyx-100 leading-relaxed md:grid-cols-3 sm:gap-6">
            <li className="flex items-start gap-3 rounded-xl border border-spring-500/25 bg-onyx-800 p-4 sm:p-5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spring-500 text-sm font-bold text-onyx-950">
                1
              </span>
              <p>
              Write to{" "}
              <a
                href="mailto:info@qzenta.com?subject=Security"
                className="font-semibold text-spring-400 underline underline-offset-4"
              >
                info@qzenta.com
              </a>{" "}
              with the subject &ldquo;Security&rdquo;, or use the{" "}
              <Link
                href="/contact"
                className="font-semibold text-spring-400 underline underline-offset-4"
              >
                contact form
              </Link>
              .
            </p></li>
            <li className="flex items-start gap-3 rounded-xl border border-spring-500/25 bg-onyx-800 p-4 sm:p-5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spring-500 text-sm font-bold text-onyx-950">
                2
              </span>
              <p>Tell us the address, what you did and what happened. A few lines are enough.</p></li>
            <li className="flex items-start gap-3 rounded-xl border border-spring-500/25 bg-onyx-800 p-4 sm:p-5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-spring-500 text-sm font-bold text-onyx-950">
                3
              </span>
              <p>Please do not open, change or copy data of other people, and do not send us such data.</p></li>
          </ol>
          <p className="mt-6 text-sm text-onyx-100 leading-relaxed max-w-3xl">
            If the weakness is in one of the projects above, please report it to that project directly. We have no reward
            programme. For tools, the same contact is in{" "}
            <a
              href="/.well-known/security.txt"
              className="font-semibold text-spring-400 underline underline-offset-4"
            >
              security.txt
            </a>
            .
          </p>
        </div>
      </section>
      <NextStep
        title="Do you build or check software yourself?"
        text="Tell us in a few lines what you have in mind."
        primary={{ href: "/contact#developers", label: "For developers and partners" }}
        secondary={{ href: "/how-we-build", label: "How we build" }}
      />
    </>
  );
}
