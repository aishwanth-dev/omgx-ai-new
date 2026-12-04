"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { NINE_STAGES } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;
const DWELL = 4500;

/**
 * Nine stages on one track. The first three are the audit (red), the other
 * six carry the fix (blue). Advances on its own while in view until the
 * visitor picks a stage.
 */
export default function NineStages() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const s = NINE_STAGES[active];
  const audit = active < 3;

  const run = !reduced && inView && !paused;

  // Loops through all nine on a timer; a click jumps to a stage and the loop continues from there.
  useEffect(() => {
    if (!run) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % 9), DWELL);
    return () => window.clearTimeout(id);
  }, [run, active, tick]);

  const pick = (i: number) => {
    setActive(i);
    setTick((t) => t + 1);
  };

  return (
    <div
      ref={ref}
      className="mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* track */}
      <div className="hidden pb-2 md:block">
        <div className="relative">
          <div className="absolute left-[5.5%] right-[5.5%] top-[23px] h-[3px] rounded-full bg-line" aria-hidden="true" />
          <motion.div
            className="absolute left-[5.5%] top-[23px] h-[3px] rounded-full bg-gradient-to-r from-red via-red to-blue"
            initial={false}
            animate={{ width: `${(active / 8) * 89}%` }}
            transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
            aria-hidden="true"
          />
          <ol className="relative grid grid-cols-9" aria-label="Nine engineering stages">
            {NINE_STAGES.map((st, i) => {
              const on = i === active;
              const done = i < active;
              const red = i < 3;
              return (
                <li key={st.n} className="flex flex-col items-center text-center">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={on}
                    aria-label={`Stage ${st.n}: ${st.name}`}
                    className="group flex flex-col items-center"
                  >
                    <span
                      className={`relative flex h-12 w-12 items-center justify-center rounded-[12px] text-[12.5px] font-semibold transition-all duration-500 ${
                        on
                          ? `${red ? "bg-red shadow-redglow" : "bg-blue shadow-glow"} scale-110 text-cream`
                          : done
                            ? `${red ? "bg-red-blush text-red" : "bg-blue-mist text-blue"}`
                            : "bg-white text-muted ring-1 ring-line group-hover:text-ink"
                      }`}
                    >
                      {st.n}
                    </span>
                    <span className={`mt-3 max-w-[8.5rem] text-[12.5px] font-medium leading-snug ${on ? "text-ink" : "text-muted"}`}>{st.name}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 grid grid-cols-9 font-mono text-[10px] uppercase tracking-[0.12em]" aria-hidden="true">
            <span className="col-span-3 mx-3 rounded-[8px] bg-red-blush py-1.5 text-center text-red">The audit · stages 01–03</span>
            <span className="col-span-6 mx-3 rounded-[8px] bg-blue-mist py-1.5 text-center text-blue">The fix · stages 04–09</span>
          </div>
        </div>
      </div>

      {/* small screens: the nine as a 3 × 3 grid */}
      <ol className="grid grid-cols-3 gap-1.5 md:hidden" aria-label="Nine engineering stages">
        {NINE_STAGES.map((st, i) => {
          const on = i === active;
          const red = i < 3;
          return (
            <li key={st.n}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-pressed={on}
                className={`flex h-full w-full flex-col items-start gap-1 rounded-[12px] p-2.5 text-left transition-colors ${
                  on ? (red ? "bg-red text-cream" : "bg-blue text-cream") : red ? "bg-red-blush/60 text-ink" : "bg-blue-mist/70 text-ink"
                }`}
              >
                <span className={`text-[11px] font-semibold ${on ? "text-cream/80" : red ? "text-red" : "text-blue"}`}>{st.n}</span>
                <span className="text-[11.5px] font-medium leading-snug">{st.name}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px] uppercase tracking-[0.1em] md:hidden" aria-hidden="true">
        <span className="rounded-[8px] bg-red-blush py-1.5 text-center text-red">Audit</span>
        <span className="col-span-2 rounded-[8px] bg-blue-mist py-1.5 text-center text-blue">The fix · 04–09</span>
      </div>

      {/* detail */}      <div className="card relative mt-7 overflow-hidden p-6 sm:p-8" aria-live="polite">
        {!reduced && (
          <span className="absolute inset-x-0 top-0 h-[3px] bg-line/60" aria-hidden="true">
            <span
              key={`${active}-${tick}-${run}`}
              className={`timer-bar block h-full ${audit ? "bg-red" : "bg-blue"} ${run ? "" : "[animation-play-state:paused]"}`}
              style={{ ["--dur" as string]: `${DWELL}ms` }}
            />
          </span>
        )}
        <div className={`pointer-events-none absolute -right-20 -top-20 h-80 w-80 transition-opacity duration-700 ${audit ? "bg-[radial-gradient(closest-side,rgba(229,72,77,0.14),transparent)]" : "bg-[radial-gradient(closest-side,rgba(36,91,219,0.14),transparent)]"}`} aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div
            key={s.n}
            initial={reduced ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative grid gap-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center"
          >
            <span className={`display text-[clamp(3.4rem,7vw,5.4rem)] leading-none ${audit ? "text-signal" : "text-engine"}`}>{s.n}</span>
            <div>
              <p className="eyebrow text-muted">
                Stage {s.n} / 09 · {audit ? "Audit" : "Engineering"}
              </p>
              <h3 className="h-card mt-2 text-[clamp(1.4rem,2.2vw,1.9rem)]">{s.name}</h3>
              <p className="mt-3 max-w-[38rem] text-[15px] leading-relaxed text-soft">{s.body}</p>
            </div>
            <div className="flex flex-wrap gap-2 md:flex-col">
              {s.outputs.map((o) => (
                <span key={o} className={`rounded-[9px] px-3.5 py-2 text-[12.5px] font-semibold ${audit ? "bg-red-blush text-red" : "bg-blue-mist text-blue"}`}>
                  {o}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
