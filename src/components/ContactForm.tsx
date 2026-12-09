"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_COPY, SERVICES } from "@/lib/site-data";
import { useTheme } from "./ThemeProvider";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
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
          "Your message has been received. We’ll review what you’ve shared and follow up on next steps."
      );
      setName("");
      setEmail("");
      setSubject(SERVICES[0].title);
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
            Message received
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
              Name
            </label>
            <input
              id="bn-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-[var(--bn-border)] bg-[var(--bn-input-bg)] px-4 py-3.5 text-[15px] text-[var(--bn-text)] placeholder-[var(--bn-subtle)] outline-none transition-all focus:border-[var(--bn-gold)] focus:ring-2 focus:ring-[#D4AF37]/25"
            />
          </div>

          <div>
            <label
              htmlFor="bn-email"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
            >
              Email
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

        <div>
          <label
            htmlFor="bn-service"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
          >
            What are you looking to work on?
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
              value="Something else / Exploring an idea"
              className={isLight ? "bg-white text-[#141310]" : "bg-[#141412] text-white"}
            >
              Something else / Exploring an idea
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="bn-message"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[var(--bn-text-secondary)]"
          >
            Tell us about your project
          </label>
          <textarea
            id="bn-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Where are you now, and where do you want to go?"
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
