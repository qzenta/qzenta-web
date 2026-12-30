"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import PackageLink from "@/components/PackageLink";
import { OUTSIDE_SERVICES, enquiryText, packages, rand, type PackageId } from "@/lib/pricing";

/** Phones: a switch and one package at a time. Large screens: all four side by side. */
export default function PackageCards() {
  const [shown, setShown] = useState<PackageId>("starter");

  return (
    <div>
      <div role="group" aria-label="Choose a package" className="lg:hidden grid grid-cols-4 gap-1 rounded-xl border border-onyx-700 bg-onyx-900 p-1 max-w-xl mx-auto">
        {packages.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={shown === p.id}
            onClick={() => setShown(p.id)}
            className={`min-h-12 rounded-lg px-1 py-2 text-[13px] sm:text-sm font-semibold leading-tight transition-colors ${
              shown === p.id ? "bg-spring-500 text-onyx-950" : "text-onyx-100 hover:bg-white/10"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-4 lg:mt-0 grid grid-cols-1 lg:grid-cols-4 gap-5 max-w-xl lg:max-w-none mx-auto">
        {packages.map((p, level) => (
          <div
            key={p.id}
            className={`${shown === p.id ? "flex" : "hidden"} lg:flex relative flex-col overflow-hidden rounded-2xl border-2 bg-mint-50 ${
              p.recommended ? "border-spring-500 shadow-lg shadow-spring-500/20" : "border-onyx-700"
            }`}
          >
            <div className="dark-grid bg-onyx-900 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold text-onyx-50">{p.name}</h3>
                {p.badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      p.recommended ? "bg-spring-500 text-onyx-950" : "bg-white/10 text-white"
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-onyx-100 leading-relaxed">{p.summary}</p>

              {/* Four steps, filled up to this package */}
              <div className="mt-4 flex h-9 items-end gap-1.5" aria-hidden="true">
                {packages.map((step, i) => (
                  <span
                    key={step.id}
                    className={`flex-1 rounded-md ${i <= level ? "bg-spring-500" : "bg-white/15"}`}
                    style={{ height: `${40 + i * 20}%` }}
                  />
                ))}
              </div>

              <div className="mt-4 flex items-end justify-between gap-4 lg:block">
                <p>
                  <span className="text-3xl font-extrabold text-white">{p.setup === null ? "Custom" : rand(p.setup)}</span>
                  <span className="ml-1 text-sm text-onyx-100">{p.setup === null ? "quote" : "once-off"}</span>
                </p>
                <p className="lg:mt-1">
                  <span className="text-xl font-bold text-spring-400">
                    {p.monthlyFrom ? "From " : ""}
                    {rand(p.monthly)}
                  </span>
                  <span className="text-sm text-onyx-100">/mo</span>
                </p>
              </div>
            </div>

            <ul className="flex-1 space-y-2.5 p-5 sm:p-6">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-onyx-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-spring-700" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>

            <PackageLink
              subject={`${p.name} package`}
              message={enquiryText({ options: [], workflows: 0, agents: 0 }, { pack: p, quoted: [] })}
              className={`mx-5 mb-5 block rounded-lg px-4 py-3 text-center sm:mx-6 sm:mb-6 text-sm font-semibold transition-colors ${
                p.recommended
                  ? "bg-spring-500 text-onyx-950 hover:bg-spring-600"
                  : "bg-onyx-950 text-spring-400 hover:bg-onyx-700"
              }`}
            >
              Ask about {p.name}
            </PackageLink>
          </div>
        ))}
      </div>
      <p className="mt-4 sm:mt-6 max-w-xl mx-auto rounded-xl border border-spring-500/30 bg-onyx-800 px-4 py-3 text-center text-sm leading-relaxed text-onyx-100">{OUTSIDE_SERVICES}</p>
    </div>
  );
}
