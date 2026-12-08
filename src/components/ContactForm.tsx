"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_COPY, SERVICES } from "@/lib/site-data";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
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
          data.message ||
            "Please check your details and try again."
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
      setFeedback("Something went wrong while sending your message. Please try again.");
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#131311] p-7 sm:p-10">
      {status === "success" && (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-[#D4AF37]/45 bg-[#D4AF37]/12 p-5"
        >
          <h3 className="text-lg font-semibold text-[#D4AF37]">
            Message received
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#E2E2DE]">
            {feedback}
          </p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-red-400/40 bg-red-500/12 p-4 text-[15px] text-red-200"
        >
          {feedback}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bn-name"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[#D8D8D4]"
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
              className="w-full rounded-xl border border-white/14 bg-[#0B0B0A] px-4 py-3.5 text-[15px] text-white placeholder-[#7E7E78] outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
            />
          </div>

          <div>
            <label
              htmlFor="bn-email"
              className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[#D8D8D4]"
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
              className="w-full rounded-xl border border-white/14 bg-[#0B0B0A] px-4 py-3.5 text-[15px] text-white placeholder-[#7E7E78] outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="bn-service"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[#D8D8D4]"
          >
            What are you looking to work on?
          </label>
          <select
            id="bn-service"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-white/14 bg-[#0B0B0A] px-4 py-3.5 text-[15px] text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
          >
            {SERVICES.map((service) => (
              <option
                key={service.slug}
                value={service.title}
                className="bg-[#141412] text-white"
              >
                {service.title}
              </option>
            ))}
            <option
              value="Something else / Exploring an idea"
              className="bg-[#141412] text-white"
            >
              Something else / Exploring an idea
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="bn-message"
            className="mb-2 block text-[13px] font-semibold tracking-[0.04em] text-[#D8D8D4]"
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
            className="w-full resize-y rounded-xl border border-white/14 bg-[#0B0B0A] px-4 py-3.5 text-[15px] text-white placeholder-[#7E7E78] outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20"
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#D4AF37] px-8 py-4 text-[15px] font-bold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E3BE48] hover:shadow-[0_12px_30px_rgba(212,175,55,0.25)] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {status === "submitting" ? "Sending..." : CONTACT_COPY.buttonLabel}
          </button>
        </div>
      </form>

      <p
        id="privacy-note"
        className="mt-7 border-t border-white/8 pt-5 text-[13px] leading-relaxed text-[#9A9A94]"
      >
        <strong className="text-[#D4D4CE]">Privacy:</strong>{" "}
        {CONTACT_COPY.privacyNote}
      </p>
    </div>
  );
}
