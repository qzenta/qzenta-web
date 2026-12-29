import HeroPattern, { HeroPatternInline, type HeroDrawing } from "./HeroPattern";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  sub?: string;
  /** Line drawing: on the right on large screens, under the text on phones */
  drawing?: HeroDrawing;
}

export default function PageHero({ eyebrow, title, sub, drawing }: PageHeroProps) {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-16 sm:pb-12 xl:pt-24 xl:pb-16 overflow-hidden xl:min-h-[40vh] flex items-end dark-grid bg-onyx-900">
      <HeroPattern drawing={drawing} />
      {/* Bottom fade into page body */}
      <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#07191E] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto w-full pb-2">
        <p className="text-spring-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-onyx-50 tracking-tight leading-tight max-w-3xl">
          {title}
        </h1>
        {sub && (
          <p className="mt-3 text-base sm:text-lg text-onyx-100 max-w-2xl leading-relaxed">{sub}</p>
        )}
        <HeroPatternInline drawing={drawing} />
      </div>
    </section>
  );
}
