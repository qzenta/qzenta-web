import { FileText, Inbox, Split, UserCheck } from "lucide-react";

const steps = [
  { Icon: Inbox, title: "An enquiry arrives", desc: "From a web form, an email or WhatsApp" },
  { Icon: Split, title: "It is sorted", desc: "By topic, and sent the right way" },
  { Icon: FileText, title: "A draft is written", desc: "A reply, an estimate or a reminder" },
  { Icon: UserCheck, title: "A person checks it", desc: "Nothing goes out on its own unless you agreed to it" },
];

/** One example of a workflow, as four steps with a moving line between them. */
export default function WorkflowScene() {
  return (
    <div className="dark-grid rounded-2xl bg-onyx-900 p-5 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spring-400">One example</p>
      <ol className="mt-5">
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <svg aria-hidden="true" className="absolute left-0 top-12 h-[calc(100%-3rem)] w-12" preserveAspectRatio="none">
                <line
                  x1="24"
                  y1="0"
                  x2="24"
                  y2="100%"
                  stroke="#02F5A1"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="flow-dash"
                />
              </svg>
            )}
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-spring-500/50 bg-onyx-800 text-spring-400">
              <step.Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="pt-0.5">
              <p className="font-bold text-onyx-50">{step.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-onyx-100">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
