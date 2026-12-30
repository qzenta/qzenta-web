import { pageMeta } from "@/lib/seo";
import NextStep from "@/components/NextStep";
import PageHero from "@/components/PageHero";
import Panel from "@/components/Panel";
import SectionHead from "@/components/SectionHead";
import IconCard from "@/components/IconCard";
import WorkflowScene from "@/components/WorkflowScene";
import AssessmentForm from "@/components/AssessmentForm";
import {
  PhoneIncoming,
  FileText,
  Shield,
  Bot,
  Check,
  ArrowRight,
  GitBranch,
  Lock,
  Headphones,
} from "lucide-react";
import { rand, servicePrices } from "@/lib/pricing";

export const metadata = pageMeta({
  title: "AI & Automation",
  description:
    "AI agents and n8n workflows that connect your tools and take over repetitive admin, with human review.",
  path: "/ai-automation",
});

const agents = [
  {
    Icon: PhoneIncoming,
    name: "AI Reception & Lead Triage",
    desc: "Reads enquiries from web forms and WhatsApp, sorts them by topic, and passes them to the right person.",
    badge: "Enquiries",
  },
  {
    Icon: FileText,
    name: "Automated Proposal Generation",
    desc: "Turns the details of an enquiry into a draft scope, estimate or proposal for you to check and send.",
    badge: "Workflow Pipeline",
  },
  {
    Icon: Shield,
    name: "Compliance & Statutory Monitoring",
    desc: "Example use case: workflows that track VAT, PAYE and CIPC deadlines and flag gaps.",
    badge: "Risk & Governance",
  },
  {
    Icon: Headphones,
    name: "AI Support & Knowledge Base",
    desc: "Answers customer questions from your own documents, and hands over to a person when it is not sure.",
  },
  {
    Icon: Bot,
    name: "Bespoke Custom Agents",
    desc: "Built around the software you already use, and tested with you before it goes live.",
    badge: "Custom",
  },
];

const workflowPillars = [
  {
    Icon: GitBranch,
    title: "n8n workflows",
    desc: "Self-hosted or cloud n8n, with a log of each run and an alert when a step fails.",
    points: [
      "Multi-system synchronization (CRMs, databases, email, WhatsApp)",
      "Started by a form, a message or a schedule",
      "Fixed steps, with errors logged and reported",
    ],
  },
  {
    Icon: Lock,
    title: "Limits and human review",
    desc: "We agree with you what an automation may do on its own and where a person must check first.",
    points: [
      "AI text goes to your clients only under rules you have agreed",
      "Credentials stored encrypted, and only the data the task needs",
      "A manual way to stop it and carry on by hand",
    ],
  },
];

export default function AIAutomationPage() {
  return (
    <>
      <PageHero
        eyebrow="Intelligent Automation"
        title="AI Agents & Business Workflows"
        sub="We connect your tools with workflows and AI agents, so that repetitive admin takes less of your time. A person stays responsible and reviews the results."
        drawing="workflow"
      />

      {/* Narrative Section */}
      <section className="page-grid bg-mint-100 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <p className="text-xs font-semibold text-spring-900 uppercase tracking-[0.25em] mb-3">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-onyx-950 tracking-tight leading-tight">
              Systems that handle the work between your applications.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-onyx-700 leading-relaxed">
              Much office work is copying details from one tool to another. We use n8n and AI models to connect the applications you already have: sorting enquiries, preparing proposal drafts, and keeping records in step between systems.
            </p>
          </div>
          <WorkflowScene />
        </div>
      </section>

      {/* Specialized Agents Catalog */}
      <section id="agents" className="px-4 sm:px-6 lg:px-8 scroll-mt-20 page-grid py-10 sm:py-16 bg-mist">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-12">
            <div>
              <p className="text-xs font-semibold text-spring-900 uppercase tracking-[0.25em] mb-2">
                Specialized Agents
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950 dark:text-onyx-50">
                AI agents built for specific business functions
              </h2>
            </div>
            <p className="mt-3 md:mt-0 self-start rounded-full bg-onyx-950 px-4 py-2 text-sm font-semibold text-spring-400 md:self-end">
              Starting from {rand(servicePrices.agents)} once-off
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {agents.map((agent) => (
              <IconCard
                key={agent.name}
                Icon={agent.Icon}
                title={agent.name}
                badge={agent.badge}
                href="/contact"
                footer={
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-spring-800">
                    Ask about this
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                }
              >
                {agent.desc}
              </IconCard>
            ))}
            <div className="dark-grid flex flex-col justify-center rounded-xl border border-onyx-700 bg-onyx-900 p-5 sm:p-6">
              <p className="text-base font-bold text-onyx-50">Not sure which one fits?</p>
              <p className="mt-1.5 text-sm leading-relaxed text-onyx-100">
                Tell us which task takes too much of your time. The assessment below is free.
              </p>
              <a
                href="#assessment"
                className="mt-4 self-start rounded-lg bg-spring-500 px-5 py-2.5 text-sm font-semibold text-onyx-950 transition-colors hover:bg-spring-600"
              >
                Free assessment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Workflows & Orchestration */}
      <section id="workflows" className="dark-grid scroll-mt-20 bg-onyx-950 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto">
          <SectionHead dark eyebrow="Workflows" title="n8n workflows between your tools">
            <p>Workflows starting from {rand(servicePrices.workflows)}. Larger setups are quoted on request.</p>
          </SectionHead>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {workflowPillars.map((pillar) => (
              <Panel key={pillar.title} title={pillar.title} mark={<pillar.Icon className="h-5 w-5" aria-hidden="true" />}>
                <p>{pillar.desc}</p>
                <ul className="mt-4 space-y-3 border-t border-mint-200 pt-4">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-spring-800 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Assessment Funnel */}
      <section id="assessment" className="scroll-mt-20 page-grid px-4 sm:px-6 lg:px-8 py-10 sm:py-16 bg-mint-100">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold text-spring-900 uppercase tracking-[0.25em] mb-3">
            Automation Audit
          </p>
          <h2 className="text-3xl font-bold text-onyx-950 dark:text-onyx-50 mb-3">
            Identify your automation opportunities
          </h2>
          <p className="text-base text-onyx-700 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto">
            Tell us about your business and we&apos;ll look at where AI agents and n8n workflows could save you time.
          </p>
          <AssessmentForm />
        </div>
      </section>

      <NextStep
        title="Is there a task you would like to hand over?"
        text="You deal directly with the person responsible for your system."
        primary={{ href: "/contact", label: "Get in Touch" }}
        secondary={{ href: "/pricing", label: "Build a price" }}
      />
    </>
  );
}
