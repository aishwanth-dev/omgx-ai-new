"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CASE_STUDIES, projectAnchor } from "@/lib/content";
import Sketch, { type SketchKind } from "@/components/visuals/Sketch";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Draw → settle → pulse → rest, then redraw. Long rest so it reads as engineered. */
const CYCLE = 9000;

/**
 * Selected projects. Desktop: a sticky preview on the left follows whichever
 * entry on the right crosses the centre of the viewport (native scroll, no
 * hijacking). Hover, focus or click also selects. Mobile: stacked cards, each
 * with its own drawing.
 */
export default function ProjectsSplit() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const section = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const c = CASE_STUDIES[active];

  useEffect(() => {
    const els = items.current.filter((e): e is HTMLLIElement => !!e);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = els.indexOf(e.target as HTMLLIElement);
            if (i >= 0) setActive(i);
          }
        }),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = !!e?.isIntersecting));
    io.observe(el);
    const id = window.setInterval(() => {
      if (visible.current && !document.hidden) setCycle((n) => n + 1);
    }, CYCLE);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [reduced]);

  useEffect(() => setCycle(0), [active]);

  return (
    <div ref={section} className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
      {/* sticky preview */}
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-24">
          <div className="relative overflow-hidden rounded-[18px] bg-[#0a1a36] p-2.5 ring-1 ring-white/10 shadow-lift">
            <div className="bg-blueprint-dark relative aspect-[16/11] overflow-hidden rounded-[18px] bg-[#071631] ring-1 ring-white/10">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={c.n}
                  className="absolute inset-0 p-6"
                  initial={reduced ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -20 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <Sketch key={`${c.n}-${cycle}`} kind={c.art as SketchKind} dark />
                </motion.div>
              </AnimatePresence>
              <span className="absolute left-4 top-4 rounded-[8px] bg-white/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-cream/85 ring-1 ring-white/15">
                {c.fig}
              </span>
            </div>
            <div className="px-4 pb-3 pt-5 text-cream">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={c.n}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-sky">
                    {c.n} · {c.client}
                  </p>
                  <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.03em]">{c.title}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="chip-dark !text-cream">{c.cat}</span>
                    {c.specs.map((s) => (
                      <span key={s} className="chip-dark">
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="mt-4 flex gap-1.5">
            {CASE_STUDIES.map((x, i) => (
              <span key={x.n} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full bg-red-coral"
                  initial={false}
                  animate={{ width: i <= active ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* scrolling list */}
      <ol className="flex flex-col gap-4 lg:gap-0">
        {CASE_STUDIES.map((x, i) => {
          const on = i === active;
          return (
            <li
              key={x.n}
              ref={(el) => {
                items.current[i] = el;
              }}
              className="lg:flex lg:min-h-[56vh] lg:items-center"
            >
              <Link
                href={`/projects#${projectAnchor(x.client, x.title)}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-current={on ? "true" : undefined}
                className={`group block w-full rounded-[20px] p-6 transition-all duration-500 sm:p-7 ${
                  on ? "bg-white/[0.07] ring-1 ring-white/15" : "ring-1 ring-white/5 hover:bg-white/[0.04] lg:ring-0"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${on ? "text-red-coral" : "text-cream/45"}`}>
                    {x.n} · {x.client}
                  </span>
                  {"status" in x && x.status && <span className="chip-dark">{x.status}</span>}
                </div>
                <h3 className={`h-card mt-3 text-[clamp(1.35rem,2.1vw,1.85rem)] transition-colors duration-500 ${on ? "text-cream" : "text-cream/60 lg:text-cream/45"}`}>
                  {x.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-blue-sky/80">{x.cat}</p>
                <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-cream/65">{x.body}</p>

                {/* mobile drawing */}
                <div className="bg-blueprint-dark relative mt-5 aspect-[16/11] overflow-hidden rounded-[16px] bg-[#071631] p-4 ring-1 ring-white/10 lg:hidden" aria-hidden="true">
                  <Sketch kind={x.art as SketchKind} dark />
                  <span className="absolute left-3 top-3 font-mono text-[9.5px] tracking-[0.12em] text-cream/70">{x.fig}</span>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-cream">
                  View project
                  <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-white text-ink transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
