/** Numbered steps joined by a line, for a dark ground: down the page on phones, across it on large screens. */
export default function StepList({ steps }: { steps: { step: string; desc: string }[] }) {
  return (
    <ol className="grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
      {steps.map((p, i) => (
        <li key={p.step} className="relative flex gap-4 pb-6 last:pb-0 lg:flex-col lg:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[21px] top-11 bottom-0 w-0.5 bg-spring-500/50 lg:left-11 lg:right-[-1.5rem] lg:top-[21px] lg:bottom-auto lg:h-0.5 lg:w-auto"
            />
          )}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-spring-500 text-sm font-bold text-onyx-950">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1 rounded-xl border border-spring-500/25 bg-onyx-800 p-4 sm:p-5">
            <h3 className="text-base font-bold text-onyx-50">{p.step}</h3>
            <p className="mt-1 text-sm leading-relaxed text-onyx-100">{p.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
