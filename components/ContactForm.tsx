"use client";

import { useState } from "react";
import { useFormGuard } from "@/components/FormGuard";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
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
      setForm({ name: "", email: "", subject: "", message: "" });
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
          rows={5}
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
