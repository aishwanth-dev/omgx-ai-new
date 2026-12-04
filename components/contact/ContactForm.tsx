"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { pl, plFrom } from "@/lib/motion";
import { sendEnquiry } from "@/lib/emailjs";

const CATEGORIES = [
  "21-day operations audit",
  "AI & Machine Learning",
  "Industrial Automation & Robotics",
  "Immersive Technologies (AR/VR/XR)",
  "Hardware Engineering & Integration",
  "Not sure yet",
];
const STAGES = ["Not decided yet", "Audit only", "Audit, then build", "Prefer to discuss on a call"];
const INDUSTRIES = ["Manufacturing", "Process / chemical", "Automotive", "Food & beverage", "Energy & utilities", "Other"];

type Field = "name" | "email" | "company" | "message";
type Errors = Partial<Record<Field, string>>;
const EASE = [0.22, 1, 0.36, 1] as const;

const EMPTY = {
  name: "",
  email: "",
  company: "",
  industry: INDUSTRIES[0],
  category: CATEGORIES[0],
  budget: STAGES[0],
  message: "",
};

const input =
  "w-full rounded-[12px] bg-paper px-4 py-3 text-[15px] text-ink ring-1 ring-line outline-none transition-shadow placeholder:text-muted/70 focus:bg-white focus:ring-2 focus:ring-blue-bright aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red";

export default function ContactForm() {
  const reduced = useReducedMotion();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [autoReply, setAutoReply] = useState(true);
  const [trap, setTrap] = useState("");

  const validate = (x = v): Errors => {
    const e: Errors = {};
    if (!x.name.trim()) e.name = "Tell us who we are speaking with.";
    if (!x.email.trim()) e.email = "An email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.email.trim())) e.email = "That email address does not look complete.";
    if (!x.company.trim()) e.company = "Which site or company is this for?";
    if (x.message.trim().length < 20) e.message = "A little more detail helps us prepare — at least 20 characters.";
    return e;
  };

  const set = (k: keyof typeof EMPTY, val: string) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (errors[k as Field]) setErrors((p) => ({ ...p, [k]: validate(next)[k as Field] }));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (trap) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const email = v.email.trim();
      const res = await sendEnquiry({
        name: v.name.trim(),
        email,
        reply_to: email,
        company: v.company.trim(),
        category: v.category,
        budget: v.budget,
        industry: v.industry,
        description: `Industry: ${v.industry}\n\n${v.message.trim()}`,
        time:
          new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) + " IST",
      });
      setAutoReply(res.autoReplySent);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const err = (f: Field) =>
    errors[f] ? (
      <motion.span
        id={`err-${f}`}
        initial={reduced ? false : { opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-1.5 block text-[13px] text-red"
      >
        {errors[f]}
      </motion.span>
    ) : null;

  const pills = (name: "category" | "budget", label: string, options: string[], value: string) => (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 text-[13.5px] font-semibold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o === value;
          return (
            <label
              key={o}
              className={`cursor-pointer rounded-[10px] px-3.5 py-2 text-[13px] font-medium transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-bright ${
                on ? "bg-ink text-cream shadow-[0_10px_24px_-12px_rgba(6,19,38,0.7)]" : "bg-paper text-soft ring-1 ring-line hover:text-ink"
              }`}
            >
              <input type="radio" name={name} value={o} checked={on} onChange={() => set(name, o)} className="sr-only" />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="sent"
          role="status"
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col items-start gap-5 py-8"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-blue text-cream shadow-glow">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path
                d="M5 12.5 10 17.5 19 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={reduced ? false : plFrom(0)}
                animate={pl(1)}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </svg>
          </span>
          <h3 className="display text-[1.9rem]">Request received.</h3>
          <p className="max-w-[40ch] text-[16px] leading-relaxed text-soft">
            Thank you, {v.name.split(" ")[0] || "there"}. Your enquiry has reached the OMGX AI team and an engineer will reply
            to {v.email || "your email"}.
            {autoReply
              ? " A confirmation copy is on its way to your inbox."
              : " We could not send the confirmation copy, but your enquiry was delivered."}
          </p>
          <button
            type="button"
            onClick={() => {
              setV(EMPTY);
              setStatus("idle");
            }}
            className="rounded-[12px] px-5 py-2.5 text-[14px] font-medium text-ink ring-1 ring-line transition-colors hover:bg-paper"
          >
            Submit another request
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={submit}
          noValidate
          aria-label="Request an operations audit"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          className="grid gap-5 sm:grid-cols-2"
        >
          <div>
            <label htmlFor="cf-name" className="mb-2 block text-[13.5px] font-semibold">
              Name <span className="text-red">*</span>
            </label>
            <input id="cf-name" autoComplete="name" className={input} value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} placeholder="Priya Raman" />
            {err("name")}
          </div>
          <div>
            <label htmlFor="cf-email" className="mb-2 block text-[13.5px] font-semibold">
              Work email <span className="text-red">*</span>
            </label>
            <input id="cf-email" type="email" autoComplete="email" className={input} value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} placeholder="priya@company.com" />
            {err("email")}
          </div>
          <div>
            <label htmlFor="cf-company" className="mb-2 block text-[13.5px] font-semibold">
              Company / site <span className="text-red">*</span>
            </label>
            <input id="cf-company" autoComplete="organization" className={input} value={v.company} onChange={(e) => set("company", e.target.value)} aria-invalid={!!errors.company} aria-describedby={errors.company ? "err-company" : undefined} placeholder="Plant 2, Coimbatore" />
            {err("company")}
          </div>
          <div>
            <label htmlFor="cf-industry" className="mb-2 block text-[13.5px] font-semibold">
              Industry
            </label>
            <select id="cf-industry" className={input} value={v.industry} onChange={(e) => set("industry", e.target.value)}>
              {INDUSTRIES.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </div>

          {pills("category", "Project category", CATEGORIES, v.category)}
          {pills("budget", "Engagement stage", STAGES, v.budget)}

          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="cf-website">Website</label>
            <input id="cf-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="cf-message" className="mb-2 block text-[13.5px] font-semibold">
              Where does the operation hurt? <span className="text-red">*</span>
            </label>
            <textarea
              id="cf-message"
              rows={5}
              className={`${input} resize-y`}
              value={v.message}
              onChange={(e) => set("message", e.target.value)}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "err-message" : "hint-message"}
              placeholder="Two lines missing their output target, unplanned downtime on the main press, and scrap we cannot trace to a cause."
            />
            {errors.message ? (
              err("message")
            ) : (
              <span id="hint-message" className="mt-1.5 block text-[12.5px] text-muted">
                {v.message.trim().length}/20 characters minimum
              </span>
            )}
          </div>

          {status === "error" && (
            <p role="alert" className="rounded-[16px] bg-red-blush p-4 text-[14px] text-red-deep ring-1 ring-red/20 sm:col-span-2">
              Your enquiry could not be sent just now. Please try again, or email{" "}
              <a href="mailto:hello@omgx.ai" className="font-semibold underline">
                hello@omgx.ai
              </a>{" "}
              directly.
            </p>
          )}

          <div className="flex flex-col gap-4 border-t border-line pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[34ch] text-[13px] leading-relaxed text-muted">
              We reply to audit requests within two working days. No marketing list, no reselling of your site data.
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[12px] bg-blue px-6 text-[15px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(26,68,184,0.9),0_10px_24px_-10px_rgba(36,91,219,0.7)] transition-all duration-300 hover:-translate-y-px hover:bg-blue-deep disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                  Sending
                </>
              ) : (
                <>
                  Request the audit
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
