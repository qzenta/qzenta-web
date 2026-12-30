"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check, Copy, Printer, RotateCcw } from "lucide-react";
import PackageLink from "@/components/PackageLink";
import {
  groups,
  helpMessage,
  openTodos,
  questions,
  readAnswers,
  registerRows,
  supplierMessage,
  type Answer,
  type Answers,
} from "@/lib/ownershipChecklist";

const STORE = "qzenta-ownership-checklist";

const choices: { value: Answer; label: string; on: string }[] = [
  { value: "yes", label: "Yes", on: "peer-checked:border-spring-700 peer-checked:bg-spring-500 peer-checked:text-onyx-950" },
  { value: "no", label: "No", on: "peer-checked:border-onyx-950 peer-checked:bg-onyx-950 peer-checked:text-white" },
  { value: "unsure", label: "Not sure", on: "peer-checked:border-onyx-500 peer-checked:bg-onyx-100 peer-checked:text-onyx-950" },
];

const cell: Record<Answer, string> = { yes: "bg-spring-500", no: "bg-[#FF8A65]", unsure: "bg-onyx-300" };
const word: Record<Answer, string> = { yes: "Yes", no: "No", unsure: "Not sure" };

// The answers live in the visitor's browser. If its storage is switched off, they last as long as the page.
let inMemory: string | null = null;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSaved = () => {
  try {
    return localStorage.getItem(STORE) ?? inMemory;
  } catch {
    return inMemory;
  }
};
function save(answers: Answers) {
  inMemory = Object.keys(answers).length ? JSON.stringify(answers) : null;
  try {
    if (inMemory) localStorage.setItem(STORE, inMemory);
    else localStorage.removeItem(STORE);
  } catch {
    // Kept in memory only
  }
  listeners.forEach((listener) => listener());
}

// Prints the answers and the table without the menu, the footer and the rest of the page.
const PRINT = "@media print { body > :not(main) { display: none !important } main { background: none } }";

const button =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spring-700";

export default function OwnershipChecklist() {
  const saved = useSyncExternalStore(subscribe, getSaved, () => null);
  const answers = useMemo(() => readAnswers(saved), [saved]);
  const [copied, setCopied] = useState("");

  const answered = questions.filter((q) => answers[q.id]).length;
  const inOrder = questions.filter((q) => answers[q.id] === "yes").length;
  const message = supplierMessage(answers);
  const todos = openTodos(answers);
  const complete = answered === questions.length;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(message);
    } catch {
      // The browser refused. The text can still be selected by hand.
    }
  }

  return (
    <div data-clarity-mask="True">
      <style>{PRINT}</style>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start lg:gap-10">
        <div className="space-y-6 sm:space-y-8 lg:col-span-3">
          <p className="text-lg font-bold text-onyx-950 print:hidden">Is this true for your business?</p>
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <h2 id={`group-${group.id}`} className="dark-grid rounded-t-2xl bg-onyx-900 px-4 py-4 text-xl font-bold text-onyx-50 sm:px-5 sm:text-2xl print:break-after-avoid print:bg-none print:bg-white print:px-0 print:text-onyx-950">
                {group.title}
              </h2>
              <ul className="overflow-hidden rounded-b-2xl border border-mint-200 bg-mint-50 print:bg-white">
                {group.questions.map((question) => (
                  <li key={question.id} className="p-4 even:bg-mint-200/60 sm:p-5 print:break-inside-avoid print:bg-white print:even:bg-white">
                    <fieldset>
                      <legend className="text-base font-semibold leading-snug text-onyx-950">{question.text}</legend>
                      {question.hint && <p className="mt-1.5 text-sm leading-relaxed text-onyx-700">{question.hint}</p>}
                      <div className="mt-3 grid grid-cols-3 gap-2 sm:max-w-sm print:hidden">
                        {choices.map((choice) => (
                          <label key={choice.value} className="cursor-pointer">
                            <input
                              type="radio"
                              name={question.id}
                              value={choice.value}
                              checked={answers[question.id] === choice.value}
                              onChange={() => save({ ...answers, [question.id]: choice.value })}
                              className="peer sr-only"
                            />
                            <span
                              className={`flex min-h-11 items-center justify-center rounded-lg border border-onyx-500 bg-white px-2 text-sm font-semibold text-onyx-700 transition-colors hover:border-onyx-500 peer-focus-visible:ring-2 peer-focus-visible:ring-spring-700 peer-focus-visible:ring-offset-2 ${choice.on}`}
                            >
                              {choice.label}
                            </span>
                          </label>
                        ))}
                      </div>
                      <p className="mt-1 hidden text-sm font-semibold print:block">
                        {answers[question.id] ? word[answers[question.id]] : "Not answered"}
                      </p>
                    </fieldset>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="space-y-4 lg:sticky lg:top-32 lg:col-span-2">
          <div className="dark-grid rounded-2xl bg-onyx-950 p-5 sm:p-6 print:hidden">
            <p className="text-sm font-semibold text-onyx-100">In order</p>
            <p className="mt-1 text-4xl font-extrabold text-white" aria-live="polite">
              {inOrder} <span className="text-xl font-semibold text-onyx-100">of {questions.length}</span>
            </p>
            <div className="mt-4 grid grid-cols-12 gap-1" aria-hidden="true">
              {questions.map((q) => (
                <span
                  key={q.id}
                  className={`h-3 rounded-sm transition-colors ${answers[q.id] ? cell[answers[q.id]] : "bg-white/15"}`}
                />
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-onyx-100">
              {answered === 0 && "Answer each point. A message to your supplier writes itself from what is still open."}
              {answered > 0 && !complete && `${questions.length - answered} still to answer.`}
              {complete && inOrder === questions.length && "Everything is in your name. Look at it again in six months."}
              {complete && inOrder < questions.length && "Now you know what is open. Your next steps are below."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => window.print()} className={`${button} bg-white/10 text-white hover:bg-white/20`}>
                <Printer className="h-4 w-4" aria-hidden="true" /> Print
              </button>
              {answered > 0 && (
                <button type="button" onClick={() => save({})} className={`${button} bg-white/10 text-white hover:bg-white/20`}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start over
                </button>
              )}
            </div>
          </div>

          {message && (
            <section aria-labelledby="supplier-message" className="rounded-2xl border border-spring-700/40 bg-mint-50 p-5 sm:p-6 print:break-inside-avoid">
              <h2 id="supplier-message" className="text-lg font-bold text-onyx-950">
                Your message to the supplier
              </h2>
              <p className="mt-3 whitespace-pre-line rounded-lg bg-mint-200/60 p-4 text-sm leading-relaxed text-onyx-700">{message}</p>
              <button type="button" onClick={copy} className={`${button} mt-4 w-full bg-spring-500 text-onyx-950 hover:bg-spring-600 print:hidden`}>
                {copied === message ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span aria-live="polite">{copied === message ? "Copied" : "Copy the message"}</span>
              </button>
            </section>
          )}

          {todos.length > 0 && (
            <section aria-labelledby="own-steps" className="rounded-2xl border border-mint-200 bg-mint-50 p-5 sm:p-6 print:break-inside-avoid">
              <h2 id="own-steps" className="text-lg font-bold text-onyx-950">
                What you can do yourself
              </h2>
              <ul className="mt-3 space-y-2.5">
                {todos.map((todo) => (
                  <li key={todo} className="flex gap-3 text-sm leading-relaxed text-onyx-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-spring-700" />
                    {todo}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(message || todos.length > 0) && (
            <PackageLink
              subject="Domain, code and logins"
              message={helpMessage(answers)}
              className="flex items-center justify-between gap-3 rounded-2xl bg-onyx-900 p-5 text-sm font-semibold text-spring-400 transition-colors hover:border-spring-700 print:hidden"
            >
              Ask Qzenta to help with the open points
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </PackageLink>
          )}

          <p className="text-sm leading-relaxed text-onyx-700 print:hidden">
            Your answers are saved in this browser, on this device, so that you can come back to them. Start over deletes
            them. Please enter no passwords anywhere on this website.
          </p>
        </div>
      </div>

      {/* Only on paper: the page that an owner keeps */}
      <section className="mt-8 hidden print:block print:break-inside-avoid">
        <h2 className="text-xl font-bold">Our accounts</h2>
        <p className="mt-1 text-sm">Leave passwords off this page. Check it twice a year.</p>
        <table className="mt-3 w-full border-collapse text-left text-sm">
          <thead>
            <tr>
              {["Account", "Supplier", "In whose name", "Renewal date", "Who has access"].map((head) => (
                <th key={head} scope="col" className="border border-onyx-300 p-2">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {registerRows.map((row) => (
              <tr key={row}>
                <th scope="row" className="h-12 border border-onyx-300 p-2">{row}</th>
                {[1, 2, 3, 4].map((n) => (
                  <td key={n} className="border border-onyx-300 p-2" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
