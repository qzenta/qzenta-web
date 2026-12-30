import Link from "next/link";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";

const legalPages = [
  { href: "/popia", label: "POPIA Notice" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact", label: "Contact Us" },
];

/** Frame for the legal pages. The legal text itself comes in as children. */
export default function LegalShell({
  title,
  sub,
  updated,
  path,
  children,
}: {
  title: string;
  sub?: string;
  updated: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} sub={sub} drawing="shield" />
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 inline-block rounded-full bg-onyx-900 px-4 py-2 text-sm font-medium text-onyx-50">
            Last updated: {updated}
          </p>
          <div className="clauses">{children}</div>
          <nav aria-label="Legal pages" className="mt-6 flex flex-wrap gap-3">
            {legalPages
              .filter((p) => p.href !== path)
              .map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="rounded-lg bg-onyx-900 px-4 py-2.5 text-sm font-semibold text-spring-400 transition-colors hover:bg-onyx-700"
                >
                  {p.label}
                </Link>
              ))}
          </nav>
        </div>
      </section>
      <NextStep
        title="Do you have a question about this page?"
        text="Write to us. You get an answer from the person responsible."
        primary={{ href: "/contact", label: "Ask a question" }}
        secondary={{ href: "/tools", label: "See our free tools" }}
      />
    </>
  );
}
