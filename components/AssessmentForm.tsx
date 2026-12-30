"use client";

import { useState } from "react";
import { useFormGuard } from "@/components/FormGuard";

type FormState = "idle" | "loading" | "success" | "error";

const industries = [
  "Accounting & Tax",
  "Legal Services",
  "Property & Real Estate",
  "Healthcare",
  "NGO / Non-Profit",
  "SaaS & Technology",
  "Retail & E-commerce",
  "Hospitality",
  "HR & Payroll",
  "Other",
];

export default function AssessmentForm() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ businessName: "", email: "", websiteUrl: "", industry: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const guard = useFormGuard();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.businessName,
          email: form.email,
          subject: "Assessment request",
          message: `Website: ${form.websiteUrl || "not given"}\nIndustry: ${form.industry}`,
          ...guard.values(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(typeof data.error === "string" ? data.error : "");
      }
      setState(res.ok ? "success" : "error");
    } catch {
      setState("error");
    } finally {
      guard.restart();
    }
  };

  const inputClass =
    "w-full border border-mint-200 rounded-lg px-4 py-3 text-sm text-onyx-950 placeholder:text-onyx-500 focus:outline-none focus:ring-2 focus:ring-spring-500 focus:border-transparent bg-mint-50 transition-shadow";

  if (state === "success") {
    return (
      <div role="status" className="bg-mint-50 rounded-xl border border-mint-200 p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-onyx-950 mb-2">Thank you, we received your details</h3>
        <p className="text-onyx-700 text-sm">The person responsible will read them and reply by email.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="dark-grid bg-onyx-900 rounded-2xl border border-onyx-700 p-5 sm:p-8 max-w-md mx-auto space-y-4 text-left"
    >
      <div>
        <label htmlFor="assessment-business" className="block text-xs font-semibold text-onyx-50 uppercase tracking-wide mb-1.5">
          Business Name <span className="text-spring-400">*</span>
        </label>
        <input
          id="assessment-business"
          type="text"
          required
          placeholder="e.g. Acme Accounting"
          value={form.businessName}
          onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="assessment-email" className="block text-xs font-semibold text-onyx-50 uppercase tracking-wide mb-1.5">
          Email <span className="text-spring-400">*</span>
        </label>
        <input
          id="assessment-email"
          type="email"
          required
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="assessment-website" className="block text-xs font-semibold text-onyx-50 uppercase tracking-wide mb-1.5">
          Website URL
        </label>
        <input
          id="assessment-website"
          type="url"
          placeholder="https://yourbusiness.co.za"
          value={form.websiteUrl}
          onChange={(e) => setForm((p) => ({ ...p, websiteUrl: e.target.value }))}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="assessment-industry" className="block text-xs font-semibold text-onyx-50 uppercase tracking-wide mb-1.5">
          Industry <span className="text-spring-400">*</span>
        </label>
        <select
          id="assessment-industry"
          required
          value={form.industry}
          onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}
          className={inputClass}
        >
          <option value="">Select your industry</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>{ind}</option>
          ))}
        </select>
      </div>

      {guard.fields}

      {state === "error" && (
        <p role="alert" className="text-sm text-[#FFB4A3]">
          {errorMsg || "Your request was not sent. Please try again, or write to info@qzenta.com."}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="w-full px-6 py-3.5 rounded-lg bg-spring-500 hover:bg-spring-600 disabled:opacity-60 disabled:cursor-not-allowed text-onyx-950 font-semibold text-sm transition-colors"
      >
        {state === "loading" ? "Sending..." : "Request My Assessment"}
      </button>
    </form>
  );
}
