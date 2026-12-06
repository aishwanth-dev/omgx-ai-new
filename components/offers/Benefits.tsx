"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BENEFITS, PHILOSOPHY } from "@/lib/offers";

const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<string, JSX.Element> = {
  "Higher productivity": <path d="M4 20V14M9 20V10M14 20V12M19 20V5M15 5h4v4" />,
  "Lower downtime": (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  "Safer operations": (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6l7-2.5Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  "Skilled workforce": (
    <>
      <circle cx="12" cy="8" r="3" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="18.5" cy="10" r="2.2" />
      <path d="M6.5 19.5c.6-3 2.8-5 5.5-5s4.9 2 5.5 5M2.5 18c.3-1.8 1.4-3 3-3.3M21.5 18c-.3-1.8-1.4-3-3-3.3" />
    </>
  ),
  "Future-ready factory": (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
    </>
  ),
};

/** The outcomes strip and the engineering philosophy line, under the offers. */
export default function Benefits({ dark = false }: { dark?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div
      className={`mt-12 grid gap-6 rounded-[22px] p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-10 ${
        dark ? "bg-white/[0.05] ring-1 ring-white/10" : "bg-paper ring-1 ring-line"
      }`}
    >
      <div>
        <p className={`eyebrow ${dark ? "text-cream/60" : "text-muted"}`}>Our engineering philosophy</p>
        <p className="display mt-3 text-[clamp(1.35rem,2.2vw,1.75rem)] leading-tight">
          <span className="text-signal">{PHILOSOPHY.line}</span>
        </p>
        <p className={`mt-3 text-[14px] leading-relaxed ${dark ? "text-cream/65" : "text-muted"}`}>{PHILOSOPHY.body}</p>
      </div>
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {BENEFITS.map((b, i) => (
          <motion.li
            key={b}
            className={`flex flex-col items-center gap-2.5 rounded-[16px] px-2 py-4 text-center ${
              dark ? "bg-white/[0.05] ring-1 ring-white/10" : "bg-white ring-1 ring-line"
            } ${i === BENEFITS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
          >
            <span className={`flex h-10 w-10 items-center justify-center rounded-[12px] ${dark ? "bg-blue/30 text-blue-sky" : "bg-blue-mist text-blue"}`}>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[b]}
              </svg>
            </span>
            <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em]">{b}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
