import OwnershipChecklist from "@/components/OwnershipChecklist";
import NextStep from "@/components/NextStep";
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
      <div className="page-grid bg-mint-100 px-4 py-8 sm:px-6 sm:py-14 lg:px-8 print:bg-white print:bg-none print:p-0">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 hidden text-2xl font-bold print:block">Domain, code and logins: our checklist</h2>
          <OwnershipChecklist />
        </div>
      </div>
      <NextStep
        title="Why these points matter"
        text="Some owners find out whose name is on the accounts only when a supplier leaves. The article explains each point."
        primary={{ href: "/insights/who-owns-your-domain-code-and-logins", label: "Read the article" }}
        secondary={{ href: "/contact", label: "Ask us for help" }}
      />
    </>
  );
}
