"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { AUDIT_PHASES } from "@/lib/content";
import Reveal from "@/components/motion/Reveal";

function Tick({ p, i }: { p: MotionValue<number>; i: number }) {
  const lit = useTransform(p, [i / 21, (i + 0.6) / 21], [0, 1], { clamp: true });
  const bg = useTransform(lit, [0, 1], ["rgba(255,255,255,0.08)", i < 7 ? "#FF7A7F" : i < 14 ? "#5B93FF" : "#FFFFFF"]);
  const scale = useTransform(lit, [0, 1], [0.8, 1]);
  return <motion.span className="aspect-square rounded-[6px]" style={{ background: bg, scale }} />;
}

function PhaseLabel({ p, i, title }: { p: MotionValue<number>; i: number; title: string }) {
  const a = i / 3;
  const b = (i + 1) / 3;
  // Sequential hand-off: the outgoing label is gone before the incoming one appears, so they never overlap.
  const opacity = useTransform(p, [a, a + 0.025, b - 0.025, b], i === 0 ? [1, 1, 1, 0] : i === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [a, a + 0.025, b - 0.025, b], i === 0 ? [0, 0, 0, -12] : i === 2 ? [12, 0, 0, 0] : [12, 0, 0, -12]);
  return (
    <motion.span style={{ opacity, y }} className="absolute inset-0">
      {title}
    </motion.span>
  );
}

/**
 * The 21-day audit as a sticky story: the left panel counts the days and
 * lights the calendar while the three phases scroll past on the right.
 */
export default function AuditStory() {
  const reduced = useReducedMotion();
  const col = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: col, offset: ["start 65%", "end 65%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const p = reduced ? scrollYProgress : smooth;
  const day = useTransform(p, (v) => String(Math.min(21, Math.max(1, Math.ceil(v * 21)))).padStart(2, "0"));
  const bar = useTransform(p, [0, 1], [0, 1]);

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-28 rounded-[22px] bg-white/[0.04] p-8 ring-1 ring-white/10">
          <p className="eyebrow text-cream/55">Audit calendar</p>
          <div className="mt-3 flex items-end gap-3">
            <span className="eyebrow pb-4 text-cream/55">Day</span>
            <motion.span className="display text-[6.5rem] leading-[0.85] tabular-nums text-cream">{reduced ? "21" : day}</motion.span>
            <span className="pb-3 text-[19px] font-medium text-cream/40">/ 21</span>
          </div>
          <div className="relative mt-6 h-9 overflow-hidden text-[24px] font-semibold tracking-[-0.03em]">
            {AUDIT_PHASES.map((ph, i) => (
              <PhaseLabel key={ph.id} p={p} i={i} title={`${ph.phase} · ${ph.title}`} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-7 gap-1.5" aria-hidden="true">
            {Array.from({ length: 21 }).map((_, i) => (
              <Tick key={i} p={p} i={i} />
            ))}
          </div>
          <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full origin-left bg-gradient-to-r from-red-coral via-blue-bright to-white" style={{ scaleX: bar }} />
          </div>
          <div className="mt-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-cream/50">
            <span>Understand</span>
            <span>Analyse</span>
            <span>Recommend</span>
          </div>
        </div>
      </div>

      <div ref={col} className="flex flex-col gap-6 lg:gap-[24vh] lg:py-[6vh]">
        {AUDIT_PHASES.map((ph, pi) => (
          <Reveal key={ph.id} preset="up" amount={0.25}>
            <article className="rounded-[22px] bg-white p-6 text-ink shadow-lift sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.1em] text-cream ${pi === 0 ? "bg-red" : pi === 1 ? "bg-blue" : "bg-ink"}`}>
                  {ph.phase}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{ph.days}</span>
              </div>
              <h3 className="display mt-5 text-[clamp(2rem,3.4vw,2.8rem)]">{ph.title}</h3>
              <p className="mt-3 max-w-[34rem] text-[16px] leading-relaxed text-soft">{ph.summary}</p>
              <ol className="mt-7 grid gap-x-6 sm:grid-cols-2">
                {ph.activities.map((a, i) => (
                  <li key={a} className="flex gap-3 border-t border-line py-3 text-[14.5px] text-soft">
                    <span className="w-14 shrink-0 font-mono text-[10.5px] leading-6 tracking-[0.08em] text-muted">
                      {pi === 0 ? `DAY ${String(i + 1).padStart(2, "0")}` : String(i + 1).padStart(2, "0")}
                    </span>
                    {a}
                  </li>
                ))}
              </ol>
              <div className="mt-6 rounded-[22px] bg-paper p-5 ring-1 ring-line">
                <p className="eyebrow text-blue">Deliverable</p>
                <p className="mt-1.5 text-[16px] font-semibold tracking-[-0.02em]">{ph.deliverable}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{ph.deliverableDetail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
