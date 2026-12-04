"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  { day: "Day 1–3", title: "Access and alignment", copy: "Meet the plant head, agree data access and fix the boundary of the assessment. No scope creep, no surprises." },
  { day: "Day 4–7", title: "Gemba walks", copy: "Walk every shift. Time the stops, photograph the flow and interview the operators who actually run the line." },
  { day: "Day 8–11", title: "Data pull and reconciliation", copy: "Compare shift logs, SCADA history and what operators report. Where they disagree, that gap is the finding." },
  { day: "Day 12–14", title: "Cause trees", copy: "Each of the seven losses is traced to equipment, method, material or measurement — not left as a symptom." },
  { day: "Day 15–17", title: "Price the loss", copy: "Every loss is converted into rupees per month, with the assumption behind the number written down beside it." },
  { day: "Day 18–21", title: "Roadmap and closing review", copy: "Fixes are sequenced by payback, effort and dependency, then defended in a closing review with your team." },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** Day-by-day: a rail that fills with scroll, each step lighting as it is reached. */
export default function DayByDay() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-red-coral">How we work</p>
        <p className="display mt-4 text-[clamp(4.5rem,10vw,7rem)] leading-[0.8] text-moon">
          21<span className="ml-2 align-top text-[0.22em] tracking-normal text-cream/50">days</span>
        </p>
        <h2 className="display mt-6 text-[clamp(1.8rem,3.2vw,2.6rem)] text-cream">What we do, day by day.</h2>
        <p className="lead mt-5 !text-cream/70">
          The audit runs as a working engagement, not a site visit. You see the plan, the evidence and the number behind
          every recommendation.
        </p>
      </div>

      <ol ref={ref} className="relative pl-10">
        <span className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/10" aria-hidden="true">
          <motion.span className="block h-full origin-top rounded-full bg-gradient-to-b from-red-coral to-blue-bright" style={{ scaleY: reduced ? 1 : scaleY }} />
        </span>
        {STEPS.map((s, i) => (
          <motion.li
            key={s.day}
            className="relative pb-10 last:pb-0"
            initial={reduced ? false : { opacity: 0.3, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <span className="absolute -left-10 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-navy ring-2 ring-blue-bright" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-red-coral" />
            </span>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-sky">
              {String(i + 1).padStart(2, "0")} · {s.day}
            </p>
            <h3 className="h-card mt-2 text-[20px] text-cream">{s.title}</h3>
            <p className="mt-2 max-w-[34rem] text-[15.5px] leading-relaxed text-cream/65">{s.copy}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
