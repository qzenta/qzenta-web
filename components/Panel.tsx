interface PanelProps {
  title: string;
  children: React.ReactNode;
  /** Small label above the title */
  badge?: React.ReactNode;
  /** A round number or an icon in front of the title */
  mark?: React.ReactNode;
  as?: "h2" | "h3";
  id?: string;
}

/** A card with a dark head and a mint body, for longer texts and lists. */
export default function Panel({ title, children, badge, mark, as: Heading = "h3", id }: PanelProps) {
  return (
    <div id={id} className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-mint-200 bg-mint-50">
      <div className="dark-grid flex items-center gap-4 bg-onyx-900 px-5 py-4 sm:px-7 sm:py-5">
        {mark && (
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-spring-500/40 bg-spring-500/15 text-sm font-bold text-spring-400">
            {mark}
          </span>
        )}
        <div className="min-w-0">
          {badge && <div className="mb-1 text-xs font-semibold text-spring-400">{badge}</div>}
          <Heading className="text-lg font-bold leading-snug text-onyx-50 sm:text-xl">{title}</Heading>
        </div>
      </div>
      <div className="flex-1 p-5 text-base leading-relaxed text-onyx-700 sm:p-7">{children}</div>
    </div>
  );
}
