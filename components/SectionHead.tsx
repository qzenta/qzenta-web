interface SectionHeadProps {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  /** For sections with a dark ground */
  dark?: boolean;
  center?: boolean;
}

/** Small label, heading and an optional line under it, at the top of a section. */
export default function SectionHead({ eyebrow, title, children, dark = false, center = false }: SectionHeadProps) {
  return (
    <div className={`max-w-3xl mb-6 sm:mb-10 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.25em] mb-2 ${dark ? "text-spring-400" : "text-spring-900"}`}>{eyebrow}</p>
      <h2 className={`text-2xl sm:text-4xl font-bold tracking-tight ${dark ? "text-onyx-50" : "text-onyx-950"}`}>{title}</h2>
      {children && (
        <div className={`mt-3 space-y-3 text-base leading-relaxed ${dark ? "text-onyx-100" : "text-onyx-700"}`}>{children}</div>
      )}
    </div>
  );
}
