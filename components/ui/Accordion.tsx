"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** FAQ list. Answers stay in the DOM order; the first one starts open. */
export default function Accordion({ items, dark = false }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const id = useId();

  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li
            key={it.q}
            className={`overflow-hidden rounded-[16px] transition-colors duration-300 ${
              dark
                ? on
                  ? "bg-white/[0.08] ring-1 ring-white/15"
                  : "bg-white/[0.03] ring-1 ring-white/10"
                : on
                  ? "bg-white shadow-card ring-1 ring-line"
                  : "bg-paper ring-1 ring-line"
            }`}
          >
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className={`text-[15px] font-semibold tracking-[-0.01em] ${dark ? "text-cream" : "text-ink"}`}>{it.q}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-[16px] transition-all duration-300 ${
                    on ? "bg-red text-cream" : dark ? "bg-white/10 text-cream" : "bg-white text-ink ring-1 ring-line"
                  }`}
                  aria-hidden="true"
                >
                  <span className={`block leading-none transition-transform duration-300 ${on ? "rotate-45" : ""}`}>+</span>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <p className={`px-5 pb-5 text-[14.5px] leading-relaxed sm:px-6 ${dark ? "text-cream/70" : "text-soft"}`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
