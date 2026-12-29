import type { CSSProperties } from "react";
import { GOOD_UP_TO, TESTED_ON, testedPages } from "@/lib/speedTest";

/** The axis ends here, a little after Google's mark. */
const AXIS = 3;
const share = (seconds: number) => `${(seconds / AXIS) * 100}%`;

/**
 * Bars that grow at the speed they stand for: a page that took 1.3 seconds takes 1.3 seconds to fill.
 * The movement is CSS (speed-bar in globals.css). It runs once, and with reduced motion the bars are simply there.
 */
export default function SpeedChart() {
  const summary = testedPages.map((page) => `${page.name} ${page.seconds} seconds`).join(", ");
  return (
    <div
      role="img"
      aria-label={`Bar chart: seconds until the main content of our own pages shows on a phone. ${summary}. Google calls up to ${GOOD_UP_TO} seconds good. Tested with Google PageSpeed on ${TESTED_ON}.`}
      className="w-full rounded-2xl border border-spring-500/50 bg-onyx-900/80 p-4 sm:p-6"
    >
      <p className="text-base font-bold text-onyx-50 sm:text-lg">Seconds until the content shows</p>
      <p className="mt-0.5 text-xs text-onyx-100 sm:text-sm">This website, on a phone with slow 4G</p>

      <div className="relative mt-4 pt-6">
        <div className="absolute inset-y-0 left-20 right-0">
          <div className="absolute inset-y-0 border-l-2 border-dashed border-[#BAFA38]" style={{ left: share(GOOD_UP_TO) }}>
            <p className="absolute right-2 top-0 whitespace-nowrap text-xs font-semibold leading-4 text-[#BAFA38]">
              Google&apos;s mark: {GOOD_UP_TO} s
            </p>
          </div>
        </div>
        <ul className="space-y-3 pb-1 pt-1 lg:space-y-4">
          {testedPages.map((page) => (
            <li key={page.name} className="grid grid-cols-[4.25rem_1fr] items-center gap-3">
              <span className="text-xs font-semibold text-onyx-100">{page.name}</span>
              <div className="h-6 rounded-md bg-onyx-800 lg:h-7">
                <div
                  className="speed-bar flex h-full items-center justify-end rounded-md bg-spring-500 pr-2"
                  style={{ width: share(page.seconds), "--seconds": `${page.seconds}s` } as CSSProperties}
                >
                  <span className="text-xs font-bold tabular-nums text-onyx-950">{page.seconds.toFixed(1)} s</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-onyx-100">Tested with Google PageSpeed, {TESTED_ON}</p>
    </div>
  );
}
