"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { OFFERS } from "@/lib/offers";
import Sketch from "@/components/visuals/Sketch";
import { BTN, BTN_BASE, Arrow } from "@/components/ui/Button";
import { useBookCall } from "@/components/site/Nav";

const EASE = [0.22, 1, 0.36, 1] as const;
const DWELL = 8000; // ms each offer stays open while auto-advancing

/**
 * "What we offer": the four verticals as tabs. It advances on its own while in view
 * until the visitor picks one; hovering pauses it. Each panel shows the intro, the
 * four offers, a drawing and a call to action.
 */
export default function OfferTabs() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const bookCall = useBookCall();
  const running = auto && !paused && inView && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % OFFERS.length), DWELL);
    return () => clearTimeout(t);
  }, [running, active]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const o = OFFERS[active];

  return (
    <div
      ref={ref}
      className="mt-12 grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* tab list: a column on desktop, a scrolling row on small screens */}
      <div
        role="tablist"
        aria-label="What we offer"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {OFFERS.map((x, i) => {
          const on = i === active;
          return (
            <button
              key={x.id}
              role="tab"
              id={`offer-tab-${x.id}`}
              aria-selected={on}
              aria-controls={`offer-panel-${x.id}`}
              onClick={() => pick(i)}
              className={`relative flex shrink-0 items-center gap-3 overflow-hidden rounded-[16px] px-4 py-3.5 text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-blue lg:py-4 ${
                on ? "bg-ink text-cream" : "bg-paper text-ink ring-1 ring-line hover:bg-white"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-[11px] font-semibold ${
                  on ? "bg-red text-cream" : "bg-white text-blue ring-1 ring-line"
                }`}
              >
                {x.n}
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-[14.5px] font-semibold tracking-[-0.01em] lg:whitespace-normal">
                  <span className="lg:hidden">{x.short}</span>
                  <span className="hidden lg:inline">{x.title}</span>
                </span>
              </span>
              {/* auto-advance progress */}
              {on && running && (
                <motion.span
                  key={`bar-${active}`}
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-red-coral"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: DWELL / 1000, ease: "linear" }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
        <p className="mt-2 hidden px-1 text-[13px] leading-relaxed text-muted lg:block">
          Depending on the diagnosed constraint, one solution often combines several verticals.
        </p>
      </div>

      {/* panel */}
      <div className="relative overflow-hidden rounded-[22px] bg-white shadow-card ring-1 ring-line">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={o.id}
            role="tabpanel"
            id={`offer-panel-${o.id}`}
            aria-labelledby={`offer-tab-${o.id}`}
            className="p-6 sm:p-8"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {/* head: title and intro beside the drawing */}
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_260px] md:items-center lg:grid-cols-[minmax(0,1fr)_300px]">
              <div>
                <span className="eyebrow text-blue">
                  Vertical {o.n} <span className="text-muted">/ {String(OFFERS.length).padStart(2, "0")}</span>
                </span>
                <h3 className="h-card mt-3 text-[clamp(1.45rem,2.4vw,1.95rem)] leading-tight">{o.title}</h3>
                <p className="mt-3 max-w-[34rem] text-[15px] leading-relaxed text-soft">{o.intro}</p>
              </div>
              <div className="bg-blueprint hidden h-[180px] rounded-[18px] bg-paper ring-1 ring-line md:block">
                <Sketch kind={o.art} />
              </div>
            </div>

            <p className="eyebrow mt-7 text-muted">What we offer</p>
            <ol className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {o.items.map((it, k) => (
                <motion.li
                  key={it.t}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 + k * 0.07, ease: EASE }}
                  className="group flex gap-3 rounded-[16px] bg-paper p-4 ring-1 ring-line/70 transition-colors duration-300 hover:bg-white hover:ring-line"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px] bg-blue text-[11px] font-semibold text-cream transition-colors duration-300 group-hover:bg-red">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-semibold leading-snug tracking-[-0.01em]">{it.t}</span>
                    <span className="mt-1 block text-[13.5px] leading-relaxed text-muted">{it.d}</span>
                  </span>
                </motion.li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-line pt-6 sm:flex-row sm:items-center">
              <a href="#book-call" onClick={bookCall} className={`${BTN_BASE} ${BTN.red}`}>
                <span className="relative">Discuss {o.short}</span>
                <Arrow className="relative" />
              </a>
              <Link href={`/solutions#${o.id}`} className={`${BTN_BASE} ${BTN.outline}`}>
                <span className="relative">Full details</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
