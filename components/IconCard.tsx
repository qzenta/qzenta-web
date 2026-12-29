import Link from "next/link";

interface IconCardProps {
  Icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  /** Small label above the title */
  badge?: string;
  /** Extra line at the bottom, for example a price or a link */
  footer?: React.ReactNode;
  tone?: "light" | "dark" | "alert";
  /** Makes the whole card a link */
  href?: string;
  as?: "h2" | "h3";
}

const tones = {
  light: {
    card: "bg-white border-onyx-100",
    icon: "bg-spring-500/10 border-spring-500/30 text-spring-800",
    title: "text-onyx-950",
    text: "text-onyx-500",
  },
  alert: {
    card: "bg-white border-onyx-100",
    icon: "bg-red-50 border-red-100 text-red-600",
    title: "text-onyx-950",
    text: "text-onyx-500",
  },
  dark: {
    card: "bg-white/5 border-white/10",
    icon: "bg-spring-500/10 border-spring-500/30 text-spring-400",
    title: "text-white",
    text: "text-onyx-100",
  },
};

/** On a phone the icon sits beside the text, so the card has no empty half. From 640 px it sits above. */
export default function IconCard({
  Icon,
  title,
  children,
  badge,
  footer,
  tone = "light",
  href,
  as: Heading = "h3",
}: IconCardProps) {
  const t = tones[tone];
  const className = `group flex h-full items-start gap-4 rounded-xl border p-5 sm:flex-col sm:p-6 ${t.card} ${
    href ? "transition-all duration-200 hover:border-spring-700 hover:shadow-md" : ""
  }`;
  const inner = (
    <>
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${t.icon}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col self-stretch">
        {badge && <p className="mb-1 text-xs font-semibold text-spring-800">{badge}</p>}
        <Heading className={`text-base font-bold leading-snug ${t.title}`}>{title}</Heading>
        <p className={`mt-1.5 text-sm leading-relaxed ${t.text}`}>{children}</p>
        {footer && <div className="mt-auto pt-3">{footer}</div>}
      </div>
    </>
  );
  return href ? (
    <Link href={href} className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  );
}
