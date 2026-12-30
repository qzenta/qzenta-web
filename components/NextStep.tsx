import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Step {
  href: string;
  label: string;
}

interface NextStepProps {
  title: string;
  text?: string;
  primary: Step;
  secondary?: Step;
  id?: string;
  /** Shown above the heading */
  children?: React.ReactNode;
}

/** The band that closes a page: what the visitor can do next. */
export default function NextStep({ title, text, primary, secondary, id, children }: NextStepProps) {
  return (
    <section id={id} className="page-grid scroll-mt-20 bg-spring-300 px-4 py-10 sm:px-6 sm:py-16 lg:px-8 print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          {children}
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-onyx-950 sm:text-4xl">{title}</h2>
          {text && <p className="mt-3 text-base leading-relaxed text-onyx-800 sm:text-lg">{text}</p>}
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link
            href={primary.href}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-onyx-950 px-7 py-4 text-sm font-semibold text-spring-400 transition-colors hover:bg-onyx-800"
          >
            {primary.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex items-center justify-center rounded-lg border-2 border-onyx-950 px-7 py-3.5 text-sm font-semibold text-onyx-950 transition-colors hover:bg-onyx-950 hover:text-spring-400"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
