import Link from "next/link";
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
      <section className="page-grid bg-onyx-50 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-onyx-100 bg-white p-5 sm:p-10">
            <p className="mb-6 border-b border-onyx-100 pb-4 text-sm font-medium text-onyx-500">
              Last updated: {updated}
            </p>
            {children}
          </div>
          <nav aria-label="Legal pages" className="mt-6 flex flex-wrap gap-3">
            {legalPages
              .filter((p) => p.href !== path)
              .map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="rounded-lg border border-onyx-100 bg-white px-4 py-2.5 text-sm font-semibold text-spring-800 transition-colors hover:border-spring-700"
                >
                  {p.label}
                </Link>
              ))}
          </nav>
        </div>
      </section>
    </>
  );
}
