"use client";

import { useState } from "react";
import { ArrowRight, Check, Globe, MessageCircle } from "lucide-react";
import PackageLink from "@/components/PackageLink";
import {
  OUTSIDE_SERVICES,
  WORKFLOWS_IN_GROWTH,
  enquiryText,
  findPackage,
  options,
  packages,
  rand,
  totalOver,
  type OptionId,
} from "@/lib/pricing";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
const MAX_WORKFLOWS = 6;
const MAX_AGENTS = 4;

function Switch({
  label,
  hint,
  on,
  onChange,
}: {
  label: string;
  hint: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-spring-800 ${
        on ? "border-spring-700 bg-spring-300" : "border-mint-200 bg-mint-50 hover:border-spring-700"
      }`}
    >
      <span>
        <span className="block text-sm font-bold text-onyx-950">{label}</span>
        <span className="block text-sm text-onyx-700">{hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${on ? "bg-spring-800" : "bg-onyx-500"}`}
      >
        <span
          className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            on ? "translate-x-5" : ""
          }`}
        />
      </span>
    </button>
  );
}

function Slider({
  id,
  label,
  value,
  min = 0,
  max,
  text,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min?: number;
  max: number;
  text: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-bold">
          {label}
        </label>
        <output htmlFor={id} className="text-sm font-semibold">
          {text}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-spring-700"
      />
    </div>
  );
}

export default function PriceBuilder() {
  const [chosen, setChosen] = useState<OptionId[]>([]);
  const [workflows, setWorkflows] = useState(0);
  const [agents, setAgents] = useState(0);
  const [months, setMonths] = useState(12);

  const choice = { options: chosen, workflows, agents };
  const result = findPackage(choice);
  const { pack, quoted } = result;
  const level = packages.indexOf(pack);
  const total = totalOver(pack, months);
  const message = enquiryText(choice, result);
  const setupShare = total && pack.setup !== null ? (pack.setup / total) * 100 : 0;

  const toggle = (id: OptionId, on: boolean) =>
    setChosen((now) => (on ? [...now, id] : now.filter((x) => x !== id)));

  const switches = (from: string) =>
    options
      .filter((o) => o.from === from)
      .map((o) => (
        <Switch key={o.id} label={o.label} hint={o.hint} on={chosen.includes(o.id)} onChange={(on) => toggle(o.id, on)} />
      ));

  const workflowText =
    workflows === 0
      ? "None"
      : workflows > WORKFLOWS_IN_GROWTH
        ? `${workflows === MAX_WORKFLOWS ? `${workflows} or more` : workflows}, ${WORKFLOWS_IN_GROWTH} included`
        : `${workflows}`;
  const agentText = agents === 0 ? "None" : agents === MAX_AGENTS ? `${agents} or more` : `${agents}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      {/* What you need */}
      <div className="space-y-6">
        <div className="flex items-start gap-4 rounded-xl border border-spring-700 bg-spring-300 p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-onyx-950 text-spring-400">
            <Globe className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-onyx-950">Your website, always included</p>
            <p className="text-sm text-onyx-800">
              Website, domain, DNS, SSL certificate, Google Business Profile, hosting and support.
            </p>
          </div>
        </div>

        <fieldset className="dark-grid rounded-2xl bg-onyx-900 p-4 sm:p-6">
          <legend className="float-left mb-3 w-full text-lg font-bold text-onyx-50">Leads and workflows</legend>
          <div className="clear-both grid grid-cols-1 gap-3 sm:grid-cols-2">
            {switches("growth")}
            <div className="rounded-xl border border-mint-200 bg-mint-50 p-4 text-onyx-950">
              <Slider
                id="workflows"
                label="Automation workflows"
                value={workflows}
                max={MAX_WORKFLOWS}
                text={workflowText}
                onChange={setWorkflows}
              />
            </div>
          </div>
        </fieldset>

        <fieldset className="dark-grid rounded-2xl bg-onyx-900 p-4 sm:p-6">
          <legend className="float-left mb-3 w-full text-lg font-bold text-onyx-50">AI agents</legend>
          <div className="clear-both grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-mint-200 bg-mint-50 p-4 text-onyx-950">
              <Slider id="agents" label="How many agents" value={agents} max={MAX_AGENTS} text={agentText} onChange={setAgents} />
            </div>
            {switches("ai-business")}
          </div>
        </fieldset>

        <fieldset className="dark-grid rounded-2xl bg-onyx-900 p-4 sm:p-6">
          <legend className="float-left mb-3 w-full text-lg font-bold text-onyx-50">Built around your systems</legend>
          <div className="clear-both grid grid-cols-1 gap-3 sm:grid-cols-2">{switches("ai-workforce")}</div>
        </fieldset>
      </div>

      {/* The price */}
      <div className="sticky bottom-0 z-10 -mx-4 sm:mx-0 lg:hidden" aria-hidden="true">
        <a
          href="#your-price"
          tabIndex={-1}
          className="flex items-center justify-between gap-3 border-t border-spring-500/40 bg-onyx-950 px-4 py-3 text-white sm:rounded-xl"
        >
          <span className="text-sm font-bold text-spring-400">{pack.name}</span>
          <span className="text-sm font-semibold">
            {pack.setup === null ? "Quoted" : rand(pack.setup)} + {pack.monthlyFrom ? "from " : ""}
            {rand(pack.monthly)}/mo
          </span>
        </a>
      </div>

      <div
        id="your-price"
        className="scroll-mt-24 dark-grid self-start rounded-2xl bg-onyx-950 p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <div aria-live="polite" aria-atomic="true">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spring-400">The package that fits</p>
          <p className="mt-1 text-2xl font-extrabold sm:text-3xl">{pack.name}</p>
          <p className="mt-1 text-sm text-onyx-100">{pack.summary}</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-xs text-onyx-100">Once-off</p>
              <p className="text-2xl font-extrabold">{pack.setup === null ? "Quoted" : rand(pack.setup)}</p>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-xs text-onyx-100">{pack.monthlyFrom ? "A month, from" : "A month"}</p>
              <p className="text-2xl font-extrabold text-spring-400">{rand(pack.monthly)}</p>
            </div>
          </div>
          {quoted.map((q) => (
            <p key={q} className="mt-3 rounded-lg border border-spring-500/40 px-3 py-2 text-sm text-onyx-100">
              {q}: quoted after a first conversation.
            </p>
          ))}
        </div>

        {/* Steps that fill up to the package */}
        <div className="mt-5 flex h-20 items-end gap-2" aria-hidden="true">
          {packages.map((p, i) => (
            <div key={p.id} className="relative h-full flex-1">
              <div className="absolute inset-x-0 bottom-0 rounded-lg bg-white/10" style={{ height: `${40 + i * 20}%` }} />
              <div
                className="absolute inset-x-0 bottom-0 origin-bottom rounded-lg bg-spring-500 transition-transform duration-500 motion-reduce:transition-none"
                style={{
                  height: `${40 + i * 20}%`,
                  transform: `scaleY(${i <= level ? 1 : 0})`,
                  transitionDelay: `${i * 60}ms`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-4 gap-2 text-center text-xs text-onyx-100" aria-hidden="true">
          {packages.map((p, i) => (
            <span key={p.id} className={i === level ? "font-bold text-spring-400" : ""}>
              {p.name}
            </span>
          ))}
        </div>

        {/* Cost over time */}
        <div className="mt-5 border-t border-white/10 pt-5">
          <Slider
            id="months"
            label="Cost over"
            value={months}
            min={1}
            max={36}
            text={months === 1 ? "1 month" : `${months} months`}
            onChange={setMonths}
          />
          {total === null ? (
            <p className="mt-2 text-sm text-onyx-100">
              From {rand(pack.monthly * months)} in monthly fees, plus the set-up we quote.
            </p>
          ) : (
            <>
              <div className="mt-2 flex h-4 overflow-hidden rounded-full bg-spring-500" aria-hidden="true">
                <div
                  className="bg-onyx-300 transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${setupShare}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between gap-3 text-sm text-onyx-100">
                <span>
                  <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-onyx-300" />
                  Set-up {rand(pack.setup ?? 0)}
                </span>
                <span>
                  <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm bg-spring-500" />
                  Monthly {rand(pack.monthly * months)}
                </span>
              </div>
              <p className="mt-2 text-sm">
                Together <strong className="text-lg text-spring-400">{rand(total)}</strong> at today&apos;s prices{quoted.length ? ", without the part we quote" : ""}.
              </p>
            </>
          )}
          <p className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-sm text-onyx-100">{OUTSIDE_SERVICES}</p>
        </div>

        <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
          {pack.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-onyx-50">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-spring-400" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <PackageLink
          subject={`${pack.name} package`}
          message={message}
          className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-spring-500 px-5 py-3.5 text-sm font-semibold text-onyx-950 transition-colors hover:bg-spring-600"
        >
          Send this choice to us
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </PackageLink>
        {WHATSAPP && (
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-spring-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send it on WhatsApp
          </a>
        )}
        <p className="mt-3 text-sm text-onyx-100">
          Sending it orders nothing. We read it and reply. Qzenta is not VAT registered. No VAT is charged.
        </p>
      </div>
    </div>
  );
}
