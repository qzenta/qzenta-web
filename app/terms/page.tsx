import { pageMeta } from "@/lib/seo";
import LegalShell from "@/components/LegalShell";

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Terms of Service for Qzenta (Pty) Ltd.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service" updated="May 2026" path="/terms">
      <div className="space-y-4 sm:space-y-5 text-onyx-700 text-base leading-relaxed">
        <p>
          By accessing or using the Qzenta website at www.qzenta.com, you agree to be bound by these
          Terms of Service. If you do not agree, please do not use this website.
        </p>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Use of the website</h2>
          <p>
            This website is provided for informational purposes about Qzenta&apos;s services. You may not
            use this website for any unlawful purpose or in any way that could damage, disable, or
            impair the site.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Intellectual property</h2>
          <p>
            All content on this website, including text, design, and code, is the property of Qzenta
            (Pty) Ltd and may not be reproduced without prior written consent.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Limitation of liability</h2>
          <p>
            Qzenta makes no warranties, expressed or implied, regarding this website or its content.
            Qzenta shall not be liable for any damages arising from the use of or inability to use
            this website.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Governing law</h2>
          <p>
            These terms are governed by the laws of the Republic of South Africa. Any disputes shall
            be subject to the exclusive jurisdiction of the South African courts.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Contact</h2>
          <p>
            Questions about these terms can be directed to{" "}
            <a href="mailto:info@qzenta.com" className="text-spring-800 underline underline-offset-4 hover:text-onyx-950">
              info@qzenta.com
            </a>
            .
          </p>
        </div>
      </div>
    </LegalShell>
  );
}
