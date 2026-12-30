import { pageMeta } from "@/lib/seo";
import ContactForm from "@/components/ContactForm";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import IconCard from "@/components/IconCard";
import { ArrowRight, Handshake, SearchCheck, ShieldAlert } from "lucide-react";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Contact Qzenta about a website, hosting, automation, or the software we are developing.",
  path: "/contact",
});

const developerTopics = [
  {
    Icon: SearchCheck,
    title: "Review",
    desc: "You know Frappe, ERPNext, payroll or accounting, and you want to look at how we work. We are glad about a second pair of eyes.",
    href: "/how-we-build",
    link: "How we build",
  },
  {
    Icon: Handshake,
    title: "Collaboration",
    desc: "You build software or look after small businesses in South Africa, and you see something we could do together. Tell us in a few lines what you have in mind.",
    href: "/business-software",
    link: "About the software",
  },
  {
    Icon: ShieldAlert,
    title: "Security",
    desc: "You found a weakness in this website or in something else we run. Please write to us first, before you make it public.",
    href: "/open-source#security",
    link: "How to report it",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Talk to us"
        title="Contact Qzenta"
        sub="Tell us what you need. You deal directly with the person responsible for your system."
        drawing="message"
      />

      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-8 sm:py-16"><div className="max-w-[84rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact details */}
          <div className="order-2 lg:order-none lg:col-span-2">
            <div className="space-y-6 rounded-2xl border border-mint-200 bg-mint-50 p-5 sm:p-8">
              <div className="dark-grid -mx-5 -mt-5 rounded-t-2xl bg-onyx-900 p-5 sm:-mx-8 sm:-mt-8 sm:p-8">
                <h2 className="text-xs font-semibold text-spring-400 uppercase tracking-[0.2em] mb-1.5">
                  Direct Email
                </h2>
                <a
                  href="mailto:info@qzenta.com"
                  className="text-white hover:text-spring-400 transition-colors text-2xl font-bold"
                >
                  info@qzenta.com
                </a>
                <p className="mt-1 text-sm text-onyx-100">
                  Read by the person responsible for your system.
                </p>
              </div>

              {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER && (
                <div>
                  <h2 className="text-xs font-semibold text-spring-900 uppercase tracking-[0.2em] mb-1.5">
                    WhatsApp
                  </h2>
                  <a
                    href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 text-[#075E54] hover:bg-[#25D366]/20 transition-colors text-sm font-medium"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              )}

              <div>
                <h2 className="text-xs font-semibold text-spring-900 uppercase tracking-[0.2em] mb-1.5">
                  Where we are
                </h2>
                <p className="text-base font-semibold text-onyx-950">
                  Johannesburg, Gauteng, South Africa
                </p>
                <p className="text-sm text-onyx-700 mt-1">
                  CIPC Registered 22 May 2026
                </p>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-spring-900 uppercase tracking-[0.2em] mb-1.5">
                  GitHub
                </h2>
                <a
                  href="https://github.com/qzenta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-onyx-950 hover:text-onyx-950 dark:hover:text-onyx-50 transition-colors"
                >
                  github.com/qzenta
                </a>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-spring-900 uppercase tracking-[0.2em] mb-1.5">
                  Location
                </h2>
                <div className="rounded-xl overflow-hidden border border-mint-200 relative w-full bg-mint-200" style={{ aspectRatio: "16 / 9" }}>
                  <iframe
                    src="https://www.google.com/maps?q=Alberton,+Johannesburg,+South+Africa&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map: Alberton, Johannesburg, South Africa"
                    className="w-full h-full border-0"
                  />
                </div>
                <p className="mt-2 text-sm text-onyx-700">
                  Based in Alberton, Johannesburg. Remote-first service across South Africa.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="order-1 lg:order-none lg:col-span-3 self-start dark-grid bg-onyx-900 rounded-2xl p-5 sm:p-8">
            <ContactForm />
          </div>
        </div>
        </div>
      </section>

      <section id="developers" className="scroll-mt-24 px-4 sm:px-6 lg:px-8 py-10 sm:py-16 page-grid bg-mist">
        <div className="max-w-7xl mx-auto">
          <SectionHead eyebrow="For developers and partners" title="Review, collaboration, security">
            <p>
              The same address and the same form reach us. Put the word Review, Collaboration or Security in the subject.
            </p>
          </SectionHead>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6">
            {developerTopics.map((topic) => (
              <IconCard
                key={topic.title}
                Icon={topic.Icon}
                title={topic.title}
                href={topic.href}
                footer={
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800">
                    {topic.link}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                }
              >
                {topic.desc}
              </IconCard>
            ))}
          </div>
        </div>
      </section>

      <NextStep
        title="Not ready to write yet?"
        text="Look around first. The tools are free, and you need no account."
        primary={{ href: "/tools", label: "Check it yourself first" }}
        secondary={{ href: "/pricing", label: "See the prices" }}
      />
    </>
  );
}
