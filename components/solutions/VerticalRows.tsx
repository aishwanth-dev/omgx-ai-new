"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { VERTICALS } from "@/lib/content";
import Sketch, { type SketchKind } from "@/components/visuals/Sketch";

const DETAIL: Record<string, { problem: string; outcome: string; deliverables: string[]; fit: string }> = {
  "01": {
    problem: "The plant generates data, but the questions that matter — which asset will fail, which batch will scrap — remain unanswered.",
    outcome: "Models built on the plant's own history, deployed where they inform a decision, with an accuracy floor agreed before the build.",
    deliverables: ["Feature and data audit", "Model development", "Deployment and drift monitoring", "Operator-facing recommendations"],
    fit: "Failure-risk scoring, quality inference, energy forecasting, parameter optimisation.",
  },
  "02": {
    problem: "A line runs on control hardware installed years ago, with no visibility between the machine and the shift report.",
    outcome: "Machine state, cycle data and faults become observable in real time, without replacing working control hardware.",
    deliverables: ["I/O and protocol assessment", "PLC / SCADA integration", "Robotic cell integration", "Operator-facing screens"],
    fit: "Retrofit and brownfield upgrades, new line commissioning, robotic cells, legacy migration.",
  },
  "03": {
    problem: "Operational state lives in spreadsheets and SCADA screens that only the most experienced operators can read.",
    outcome: "A spatial, live model of the plant that makes equipment state, flow and bottlenecks legible to anyone on the floor.",
    deliverables: ["Digital twin model", "Telemetry mapping", "Spatial operational interface", "Training and simulation scenes"],
    fit: "Operational visibility, training simulation, remote support, planning scenarios.",
  },
  "04": {
    problem: "The sensing needed for a measurement does not exist as an off-the-shelf product that survives the environment.",
    outcome: "Custom sensor nodes and edge devices designed for the temperature, vibration and service access of the actual site.",
    deliverables: ["Electronics design", "Firmware development", "Enclosure and mounting", "Field validation"],
    fit: "Custom sensing, edge inference, retrofit instrumentation, prototype to production.",
  },
};

const EASE = [0.22, 1, 0.36, 1] as const;

function Row({ v, i }: { v: (typeof VERTICALS)[number]; i: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const d = DETAIL[v.n];

  return (
    <article ref={ref} className="grid gap-8 border-t border-line py-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:py-20">
      <div className={i % 2 ? "lg:order-2" : ""}>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-blue px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-cream">{v.n}</span>
          <span className="eyebrow text-muted">Vertical</span>
        </div>
        <motion.h2
          className="display mt-5 max-w-[16ch] text-[clamp(1.8rem,3vw,2.6rem)]"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {v.title}
        </motion.h2>
        <motion.div style={reduced ? undefined : { y }} className="bg-blueprint mt-7 h-56 rounded-[20px] bg-paper ring-1 ring-line sm:h-64">
          <Sketch kind={v.art as SketchKind} />
        </motion.div>
        <p className="mt-6 text-[16px] leading-relaxed text-soft">{v.body}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {v.caps.map((c) => (
            <span key={c} className="chip">
              {c}
            </span>
          ))}
        </div>
      </div>

      <motion.div
        className="self-center rounded-[22px] bg-white p-6 shadow-card ring-1 ring-line sm:p-8"
        initial={reduced ? false : { opacity: 0, x: i % 2 ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="rounded-[22px] bg-red-blush p-5">
          <p className="eyebrow text-red">The situation</p>
          <p className="mt-2 text-[15px] leading-relaxed text-soft">{d.problem}</p>
        </div>
        <div className="mt-3 rounded-[22px] bg-blue-mist p-5">
          <p className="eyebrow text-blue">The engineered outcome</p>
          <p className="mt-2 text-[15px] leading-relaxed text-soft">{d.outcome}</p>
        </div>
        <p className="eyebrow mt-6 text-muted">Typical deliverables</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {d.deliverables.map((x) => (
            <li key={x} className="flex items-center gap-2.5 rounded-[14px] bg-paper px-3.5 py-2.5 text-[14px] font-medium">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" aria-hidden="true" />
              {x}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-line pt-4 text-[13.5px] leading-relaxed text-muted">
          <strong className="font-semibold text-ink">Fits: </strong>
          {d.fit}
        </p>
      </motion.div>
    </article>
  );
}

export default function VerticalRows() {
  return (
    <div>
      {VERTICALS.map((v, i) => (
        <Row key={v.n} v={v} i={i} />
      ))}
    </div>
  );
}
