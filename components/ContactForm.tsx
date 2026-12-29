"use client";

import { useState, useSyncExternalStore } from "react";
import { useFormGuard } from "@/components/FormGuard";
import { CHOICE_KEY } from "@/lib/pricing";

type FormState = "idle" | "loading" | "success" | "error";

type Choice = { subject: string; message: string };

const noChoice: Choice = { subject: "", message: "" };

function readChoice(saved: string | null): Choice {
  try {
    const value = JSON.parse(saved ?? "null");
    if (typeof value?.subject === "string" && typeof value?.message === "string") {
      return { subject: value.subject.slice(0, 200), message: value.message.slice(0, 2000) };
    }
  } catch {
    // Not ours, or damaged. The form opens empty.
  }
  return noChoice;
}

const subscribe = () => () => {};
const getSaved = () => {
  try {
    return sessionStorage.getItem(CHOICE_KEY);
  } catch {
    return null;
  }
};

function clearSaved() {
  try {
    sessionStorage.removeItem(CHOICE_KEY);
  } catch {
    // Storage is switched off, so there is nothing to clear
  }
}

/** Opens with the package chosen on the pricing page, if there is one. */
export default function ContactForm() {
  const saved = useSyncExternalStore(subscribe, getSaved, () => null);
  return <Form key={saved ?? "empty"} choice={readChoice(saved)} />;
}

function Form({ choice }: { choice: Choice }) {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", ...choice });
  const [errorMsg, setErrorMsg] = useState("");
  const [sentTo, setSentTo] = useState("");
  const guard = useFormGuard();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, ...guard.values() }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setState("success");
      setSentTo(form.email);
      setForm({ name: "", email: "", ...noChoice });
      clearSaved();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      guard.restart();
    }
  };

  if (state === "success") {
    return (
      <div role="status" className="bg-spring-500/10 border border-spring-500/30 rounded-lg p-8 text-center">
        <svg className="w-10 h-10 text-spring-800 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <h3 className="text-lg font-semibold text-onyx-950 dark:text-onyx-50">Message sent</h3>
        <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-300">
          Thanks for reaching out. We&apos;ll reply to {sentTo}.
        </p>
        <button
          onClick={() => setState("idle")}
          className="mt-5 text-sm text-spring-800 hover:text-onyx-950 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full bg-white dark:bg-onyx-950 border border-onyx-300 dark:border-onyx-700 rounded-md px-4 py-3 text-sm text-onyx-950 dark:text-onyx-50 placeholder:text-onyx-500 dark:placeholder:text-onyx-300 focus:outline-none focus:border-spring-800 focus:ring-2 focus:ring-spring-800/40 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {choice.subject && form.subject === choice.subject && (
        <p className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-spring-700 bg-spring-500/10 px-4 py-3 text-sm text-onyx-950">
          <span>
            Your choice from the pricing page is filled in: <strong>{choice.subject}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              clearSaved();
              setForm((prev) => ({ ...prev, ...noChoice }));
            }}
            className="font-semibold text-spring-800 underline underline-offset-4"
          >
            Clear it
          </button>
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-onyx-500 dark:text-onyx-300 mb-1.5">
            Name <span className="text-spring-800">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-onyx-500 dark:text-onyx-300 mb-1.5">
            Email <span className="text-spring-800">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-medium text-onyx-500 dark:text-onyx-300 mb-1.5">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          maxLength={200}
          value={form.subject}
          onChange={handleChange}
          placeholder="What can we help with?"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-onyx-500 dark:text-onyx-300 mb-1.5">
          Message <span className="text-spring-800">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={choice.message ? 9 : 5}
          maxLength={10000}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your project or enquiry..."
          className={inputClass + " resize-none"}
        />
      </div>

      {guard.fields}

      {state === "error" && (
        <p role="alert" className="text-sm text-red-700">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="w-full sm:w-auto px-8 py-3 rounded-md bg-spring-500 hover:bg-spring-600 disabled:opacity-60 disabled:cursor-not-allowed text-onyx-950 font-medium transition-colors text-sm"
      >
        {state === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
