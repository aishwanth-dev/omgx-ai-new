"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";
import { LOSSES } from "@/lib/content";
import LossArt from "./LossArt";

const EASE = [0.22, 1, 0.36, 1] as const;
const DWELL = 6000; // ms each loss stays open before the next one

/**
 * Seven losses on a timer. The open loss is one card: its drawing, what it
 * is, the signals that reveal it, and the three engineering answers. It
 * advances every few seconds while on screen; hovering pauses it, clicking a
 * loss jumps to it and the loop carries on from there.
 */
export default function LossExplorer() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const run = !reduced && inView && !paused;
  const l = LOSSES[active];

  useEffect(() => {
    if (!run) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % LOSSES.length), DWELL);
    return () => window.clearTimeout(id);
  }, [run, active, tick]);

  const pick = (i: number) => {
    setActive(i);
    setTick((t) => t + 1);
  };

  return (
    <div ref={ref} className="mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* selector: wraps into a grid on small screens, one row on desktop */}
      <LayoutGroup id="loss">
        <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7" aria-label="Seven loss categories">
          {LOSSES.map((x, i) => {
            const on = i === active;
            return (
              <li key={x.code}>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-controls="loss-detail"
                  onClick={() => pick(i)}
                  className={`group relative flex h-full w-full flex-col items-start gap-1 overflow-hidden rounded-[12px] px-3 py-3 text-left outline-none ring-1 transition-colors focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#3D7BFF] ${
                    on ? "ring-transparent" : "bg-white/60 ring-line hover:bg-white"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="loss-on"
                      className="absolute inset-0 rounded-[12px] bg-ink"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className={`relative text-[10px] font-medium tracking-[0.12em] ${on ? "text-red-coral" : "text-muted"}`}>{x.code}</span>
                  <span className={`relative text-[13px] font-semibold leading-snug tracking-[-0.01em] ${on ? "text-cream" : "text-soft group-hover:text-ink"}`}>
                    {x.name}
                  </span>
                  {on && !reduced && (
                    <span className="absolute inset-x-3 bottom-1.5 h-[2px] overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                      <span
                        key={`${active}-${tick}-${run}`}
                        className={`timer-bar block h-full bg-red-coral ${run ? "" : "[animation-play-state:paused]"}`}
                        style={{ ["--dur" as string]: `${DWELL}ms` }}
                      />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </LayoutGroup>

      {/* the open loss */}
      <div id="loss-detail" className="mt-3 overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(10,18,34,0.07),0_30px_60px_-40px_rgba(6,19,38,0.35)]" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={l.code}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
          >
            {/* drawing */}
            <div className="bg-blueprint relative flex flex-col border-b border-line bg-paper p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <span className="rounded-[7px] bg-red px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.1em] text-cream">{l.code}</span>
                <span className="text-[10.5px] uppercase tracking-[0.12em] text-muted">On the floor</span>
              </div>
              <div className="mx-auto my-auto aspect-[320/164] w-full max-w-[440px] py-4">
                <LossArt key={l.code} i={active} />
              </div>
            </div>

            {/* explanation */}
            <div className="flex flex-col p-5 sm:p-7">
              <h3 className="h-card text-[clamp(1.4rem,2.2vw,1.9rem)]">{l.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-soft">{l.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="text-[10.5px] uppercase leading-[24px] tracking-[0.12em] text-muted">Signals</span>
                {l.signal.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              <dl className="mt-5 grid gap-px overflow-hidden rounded-[14px] bg-line ring-1 ring-line">
                {(
                  [
                    ["Where it hides", l.cause, "bg-red"],
                    ["What we engineer", l.opportunity, "bg-blue"],
                    ["What it protects", l.value, "bg-ink"],
                  ] as const
                ).map(([k, v, dot]) => (
                  <div key={k} className="grid gap-1 bg-white p-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4">
                    <dt className="flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-muted">
                      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
                      {k}
                    </dt>
                    <dd className="text-[14px] leading-relaxed text-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
