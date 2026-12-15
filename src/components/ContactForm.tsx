"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT_COPY, SERVICES } from "@/lib/site-data";
import { useTheme } from "./ThemeProvider";

type Status = "idle" | "submitting" | "success" | "error";

const BUDGET_OPTIONS = [
  "Prefer to discuss first",
  "₹1,500 – ₹10,000 (Website Page / Video Editing / Graphic Design / Content)",
  "₹10,000 – ₹25,000 (Monthly SEO / Social / Website Starter)",
  "₹25,000 – ₹50,000 (Website Design + SEO Foundations)",
  "₹50,000+ (Multi-Channel Digital Growth Partnership)",
] as const;

export function ContactForm() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState<string>(SERVICES[0].title);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!requestedService) return;
    const match = SERVICES.find(
      (s) =>
        s.title.toLowerCase() === requestedService.toLowerCase() ||
        s.slug.toLowerCase() === requestedService.toLowerCase()
    );
    if (match) {
      setSubject(match.title);
    }
  }, [requestedService]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, subject, budget, message }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message || "Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Your inquiry has been received. We’ll review your brief and follow up on next steps."
      );
      setName("");
      setEmail("");
      setCompany("");
      setSubject(SERVICES[0].title);
      setBudget(BUDGET_OPTIONS[0]);
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Something went wrong while sending your message. Please try again."
      );
    }
  }

  return (
    <div
      style={{ boxShadow: "var(--bn-card-shadow)" }}
      className="rounded-3xl border border-[var(--bn-border)] bg-[var(--bn-card)] p-7 transition-colors duration-300 sm:p-10"
    >
      {status === "success" && (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] p-5"
        >
          <h3 className="text-lg font-semibold text-[var(--bn-gold)]">
            Inquiry received
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--bn-text-secondary)]">
            {feedback}
          </p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className={`mb-6 rounded-2xl border p-4 text-[15px] ${
            isLight
              ? "border-red-300 bg-red-50 text-red-800"
              : "border-red-400/40 bg-red-500/12 text-red-200"
          }`}
        >
          {feedback}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bn-name"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
            >
              Full Name
            </label>
            <input
              id="bn-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] placeholder-[var(--bn-subtle)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
            />
          </div>

          <div>
            <label
              htmlFor="bn-email"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
            >
              Business Email
            </label>
            <input
              id="bn-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] placeholder-[var(--bn-subtle)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bn-company"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
            >
              Company / Brand Name
            </label>
            <input
              id="bn-company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your business or channel name"
              className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] placeholder-[var(--bn-subtle)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
            />
          </div>

          <div>
            <label
              htmlFor="bn-budget"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
            >
              Project Budget (Optional)
            </label>
            <select
              id="bn-budget"
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
            >
              {BUDGET_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  className={isLight ? "bg-white text-[#141310]" : "bg-[#141412] text-white"}
                >
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="bn-service"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
          >
            Service Required
          </label>
          <select
            id="bn-service"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
          >
            {SERVICES.map((service) => (
              <option
                key={service.slug}
                value={service.title}
                className={isLight ? "bg-white text-[#141310]" : "bg-[#141412] text-white"}
              >
                {service.title}
              </option>
            ))}
            <option
              value="Multiple Services / Exploring an Idea"
              className={isLight ? "bg-white text-[#141310]" : "bg-[#141412] text-white"}
            >
              Multiple Services / Exploring an Idea
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="bn-message"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
          >
            Project Details
          </label>
          <textarea
            id="bn-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your business, website or content goals, timeline, and what you’d like to improve."
            className="w-full resize-y rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] placeholder-[var(--bn-subtle)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className={`inline-flex cursor-pointer items-center justify-center rounded-full px-8 py-4 text-[15px] font-bold transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 ${
              isLight
                ? "bg-[#141310] text-[#FAF8F4] shadow-[0_14px_30px_rgba(20,19,16,0.16)] hover:bg-[#B88918] hover:text-[#141310]"
                : "bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#E3BE48] hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)]"
            }`}
          >
            {status === "submitting" ? "Sending..." : CONTACT_COPY.buttonLabel}
          </button>
        </div>
      </form>

      <p
        id="privacy-note"
        className="mt-7 border-t border-[var(--bn-border)] pt-5 text-[13px] leading-relaxed text-[var(--bn-subtle)]"
      >
        <strong className="text-[var(--bn-text-secondary)]">Privacy:</strong>{" "}
        {CONTACT_COPY.privacyNote}
      </p>
    </div>
  );
}
