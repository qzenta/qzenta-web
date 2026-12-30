import { turnstileIsOn } from "@/lib/formChecks";
import { pageMeta } from "@/lib/seo";
import LegalShell from "@/components/LegalShell";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "Privacy Policy for Qzenta (Pty) Ltd.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="December 2026" path="/privacy">
      <div className="space-y-4 sm:space-y-5 text-onyx-700 text-base leading-relaxed">
        <p>
          This Privacy Policy describes how Qzenta (Pty) Ltd (&quot;Qzenta&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses,
          and protects information when you use our website at www.qzenta.com.
        </p>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Information we collect</h2>
          <p>
            When you submit a form on this website, we collect your name or business name, your email
            address, and any information you include. The website also uses Google Analytics and
            Microsoft Clarity to understand how visitors use it. They set cookies and collect usage data
            such as pages visited, clicks, scrolling and device type. Our hosting provider keeps
            standard server logs.
          </p>
          <p className="mt-3">
            To keep out automated messages, the forms count how many messages come from one IP address
            within 15 minutes. We do not save this count.
            {turnstileIsOn() &&
              " The forms also use Cloudflare Turnstile, which looks at technical data from your browser to tell people from automated programs."}
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">How we use your information</h2>
          <p>
            Information submitted through our forms is used solely to respond to your enquiry.
            We do not sell, share, or transfer your personal information to third parties, except as
            required to deliver our services (e.g., email delivery via Brevo) and for the website statistics
            described above.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Data retention</h2>
          <p>
            Contact form submissions are retained only as long as necessary to respond to and resolve
            your enquiry.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Your rights</h2>
          <p>
            You have the right to request access to, correction of, or deletion of any personal
            information we hold about you. Contact us at{" "}
            <a href="mailto:info@qzenta.com" className="text-spring-800 underline underline-offset-4 hover:text-onyx-950">
              info@qzenta.com
            </a>{" "}
            to exercise these rights.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Google Maps Embed</h2>
          <p>
            The Contact page embeds a Google Map, which may set cookies and is governed by Google&apos;s privacy policy.
          </p>
        </div>

        <div>
          <h2 className="text-onyx-950 dark:text-onyx-50 text-lg font-semibold mb-2">Contact</h2>
          <p>
            Questions about this policy can be directed to{" "}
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
