import Link from "next/link";
import { ArrowRight } from "lucide-react";
import OwnershipChecklist from "@/components/OwnershipChecklist";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who Owns Your Domain, Code and Logins? Free Checklist",
  description:
    "Twelve points about your domain, website code and logins. Answer yes, no or not sure, and get a message to send to your supplier.",
  path: "/tools/ownership-checklist",
});

export default function OwnershipChecklistPage() {
  return (
    <>
      <div className="print:hidden">
        <PageHero
          eyebrow="Free tool"
          title="Who owns your domain, code and logins?"
          sub="Twelve points, no technical knowledge needed. You get a ready message for your supplier."
          drawing="shield"
        />
      </div>
      <div className="page-grid bg-onyx-50 px-4 py-8 sm:px-6 sm:py-14 lg:px-8 print:bg-none print:p-0">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 hidden text-2xl font-bold print:block">Domain, code and logins: our checklist</h2>
          <OwnershipChecklist />
        </div>
      </div>
      <section className="dark-grid border-t border-onyx-800 bg-onyx-950 px-4 py-10 text-center sm:px-6 sm:py-16 lg:px-8 print:hidden">
        <h2 className="text-2xl font-bold text-onyx-50 sm:text-3xl">Why these points matter</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-onyx-100">
          Some owners find out whose name is on the accounts only when a supplier leaves. The article explains each point.
        </p>
        <Link
          href="/insights/who-owns-your-domain-code-and-logins"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-spring-500 px-6 py-3.5 text-sm font-semibold text-onyx-950 transition-colors hover:bg-spring-600"
        >
          Read the article
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
