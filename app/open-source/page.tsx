import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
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
    <div className="overflow-x-auto rounded-xl border border-onyx-100 bg-white">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-onyx-50 text-xs uppercase tracking-wide text-onyx-950">
          <tr>
            <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Project</th>
            <th scope="col" className="hidden sm:table-cell px-6 py-3 font-semibold">What we use it for</th>
            <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Licence</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.name} className="border-t border-onyx-100 align-top">
              <th scope="row" className="px-4 sm:px-6 py-4 font-semibold">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-onyx-950 underline decoration-spring-700 underline-offset-4 hover:text-spring-800"
                >
                  {p.name}
                </a>
                <span className="sm:hidden mt-1 block font-normal text-onyx-500">{p.use}</span>
              </th>
              <td className="hidden sm:table-cell px-6 py-4 text-onyx-500">{p.use}</td>
              <td className="px-4 sm:px-6 py-4 text-onyx-500">{p.licence}</td>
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

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16 max-w-[68rem] mx-auto">
        <SectionHead eyebrow="Business software" title="The accounting and payroll software in development">
          <p>Not released yet. It builds on open source, including:</p>
        </SectionHead>
        <ProjectTable caption="Open source projects under the business software" projects={softwareBase} />

        <div className="mt-10 sm:mt-16">
          <SectionHead eyebrow="Website" title="This website">
            <p>The main projects behind the page you are reading:</p>
          </SectionHead>
          <ProjectTable caption="Open source projects behind this website" projects={websiteBase} />
        </div>

        <p className="mt-6 text-sm text-onyx-500 leading-relaxed">
          Our workflows run on{" "}
          <a
            href="https://github.com/n8n-io/n8n"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-onyx-950 underline decoration-spring-700 underline-offset-4"
          >
            n8n
          </a>
          . Its source code is public, but under its own Sustainable Use License. n8n does not call itself open source, so we
          list it separately.
        </p>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16 page-grid bg-onyx-50 border-t border-onyx-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
          <div className="rounded-2xl border border-onyx-100 bg-white p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-onyx-950">Credit</h2>
            <p className="mt-3 text-sm sm:text-base text-onyx-500 leading-relaxed">
              The credit for these projects belongs to their authors and contributors. Project names belong to their owners.
              Qzenta is independent and not affiliated with Frappe Technologies or any other project on this page.
            </p>
          </div>
          <div className="rounded-2xl border border-onyx-100 bg-white p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-onyx-950">Licences</h2>
            <p className="mt-3 text-sm sm:text-base text-onyx-500 leading-relaxed">
              We keep the licence notices and follow the terms. ERPNext and Frappe HR are under the GNU GPL v3. If we pass on
              software that contains them, the people who receive it have the rights that this licence gives them.
            </p>
          </div>
        </div>
      </section>

      <section id="security" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-10 sm:py-16 border-t border-onyx-100">
        <div className="max-w-5xl mx-auto">
          <SectionHead eyebrow="Security" title="How to report a security finding">
            <p>Did you find a weakness in this website or in something else we run? Please tell us before you tell others.</p>
          </SectionHead>
          <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-onyx-500 leading-relaxed max-w-3xl">
            <li>
              Write to{" "}
              <a
                href="mailto:info@qzenta.com?subject=Security"
                className="font-semibold text-onyx-950 underline decoration-spring-700 underline-offset-4"
              >
                info@qzenta.com
              </a>{" "}
              with the subject &ldquo;Security&rdquo;, or use the{" "}
              <Link
                href="/contact"
                className="font-semibold text-onyx-950 underline decoration-spring-700 underline-offset-4"
              >
                contact form
              </Link>
              .
            </li>
            <li>Tell us the address, what you did and what happened. A few lines are enough.</li>
            <li>Please do not open, change or copy data of other people, and do not send us such data.</li>
          </ol>
          <p className="mt-6 text-sm text-onyx-500 leading-relaxed max-w-3xl">
            If the weakness is in one of the projects above, please report it to that project directly. We have no reward
            programme. For tools, the same contact is in{" "}
            <a
              href="/.well-known/security.txt"
              className="font-semibold text-onyx-950 underline decoration-spring-700 underline-offset-4"
            >
              security.txt
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
