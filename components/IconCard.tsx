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
    card: "bg-mint-50 border-mint-200",
    band: "bg-onyx-900 text-spring-400",
    title: "text-onyx-950",
    text: "text-onyx-700",
  },
  alert: {
    card: "bg-mint-50 border-mint-200",
    band: "bg-[#5B1F1A] text-[#FFB4A3]",
    title: "text-onyx-950",
    text: "text-onyx-700",
  },
  dark: {
    card: "bg-onyx-800 border-spring-500/25",
    band: "bg-spring-500/15 text-spring-400",
    title: "text-white",
    text: "text-onyx-100",
  },
};

/** The icon stands on a coloured band: beside the text on a phone, above it from 640 px. */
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
  const className = `group flex h-full overflow-hidden rounded-xl border sm:flex-col ${t.card} ${
    href ? "transition-all duration-200 hover:border-spring-700 hover:shadow-md" : ""
  }`;
  const inner = (
    <>
      <span className={`flex w-16 shrink-0 items-center justify-center sm:h-16 sm:w-auto sm:justify-start sm:px-6 ${t.band}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        {badge && <p className={`mb-1 text-xs font-semibold ${tone === "dark" ? "text-spring-400" : "text-spring-800"}`}>{badge}</p>}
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
