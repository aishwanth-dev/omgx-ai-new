"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const LAYERS = [
  { name: "Enterprise", items: "MES · ERP · planning", desc: "Where the plant connects to the business: schedules, orders, quality records." },
  { name: "Application", items: "Dashboards · models · twins", desc: "The layer people use: operational views, AI services, simulation." },
  { name: "Data", items: "Historian · streams · storage", desc: "Time-series history, event logs and the contracts that keep them consistent." },
  { name: "Control", items: "PLC · SCADA · motion", desc: "Deterministic machine control, interlocks and safety-relevant logic." },
  { name: "Field", items: "Sensors · drives · I/O", desc: "The physical plant: what is measured, actuated and observed." },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** The stack, field at the bottom: each layer slides into place from below, the hovered layer lifts. */
export default function SystemLayers() {
  const reduced = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-2" aria-label="System architecture layers">
      {LAYERS.map((l, i) => {
        const depth = i / (LAYERS.length - 1);
        const on = hot === i;
        return (
          <motion.div
            key={l.name}
            onMouseEnter={() => setHot(i)}
            onMouseLeave={() => setHot(null)}
            initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: (LAYERS.length - 1 - i) * 0.1, ease: EASE }}
            animate={reduced ? undefined : { x: on ? -8 : 0 }}
            className="relative flex flex-col gap-2 rounded-[22px] p-5 ring-1 transition-shadow duration-500 sm:flex-row sm:items-center sm:justify-between"
            style={{
              marginInline: `${i * 10}px`,
              background: on ? "#245BDB" : `rgba(36,91,219,${0.06 + depth * 0.16})`,
              color: on ? "#fff" : undefined,
              boxShadow: on ? "0 24px 50px -24px rgba(36,91,219,0.8)" : undefined,
              borderColor: "transparent",
            }}
          >
            <div>
              <p className="text-[16px] font-semibold tracking-[-0.02em]">{l.name}</p>
              <p className={`mt-0.5 text-[13.5px] leading-relaxed ${on ? "text-cream/80" : "text-soft"}`}>{l.desc}</p>
            </div>
            <span className={`shrink-0 font-mono text-[10.5px] uppercase tracking-[0.08em] ${on ? "text-cream" : "text-blue"}`}>{l.items}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
