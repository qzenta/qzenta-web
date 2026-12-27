interface SectionHeadProps {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}

/** Small label, heading and an optional line under it, for light sections. */
export default function SectionHead({ eyebrow, title, children }: SectionHeadProps) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="text-xs font-semibold text-spring-800 uppercase tracking-[0.25em] mb-2">{eyebrow}</p>
      <h2 className="text-2xl sm:text-3xl font-bold text-onyx-950">{title}</h2>
      {children && (
        <div className="mt-3 space-y-3 text-sm sm:text-base text-onyx-500 leading-relaxed">{children}</div>
      )}
    </div>
  );
}
