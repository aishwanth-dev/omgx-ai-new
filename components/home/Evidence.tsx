"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EVIDENCE } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Six project-specific facts as a ruled specification sheet: the figure, what
 * it measures, and the project it belongs to. Rows draw their rule and slide
 * in as they enter.
 */
export default function Evidence() {
  const reduced = useReducedMotion();
  return (
    <div className="mt-12 overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(10,18,34,0.07),0_30px_60px_-40px_rgba(6,19,38,0.35)]">
      <div className="hidden grid-cols-[110px_minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,1fr)] gap-6 border-b border-line bg-paper px-6 py-3 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted md:grid">
        <span>Ref</span>
        <span>Figure</span>
        <span>What it describes</span>
        <span>Project</span>
      </div>
      <ol>
        {EVIDENCE.map((e, i) => {
          const hot = i === 3;
          return (
            <motion.li
              key={e.value + e.unit}
              initial={reduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
              className={`group grid gap-2 border-b border-line px-6 py-5 transition-colors last:border-b-0 hover:bg-paper md:grid-cols-[110px_minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,1fr)] md:items-center md:gap-6 ${
                hot ? "bg-red-blush/40" : ""
              }`}
            >
              <span className="text-[11px] font-medium tracking-[0.12em] text-muted">
                <span className={hot ? "text-red" : "text-blue"}>EV-{String(i + 1).padStart(2, "0")}</span>
              </span>
              <span className="flex items-baseline gap-2">
                <span className={`display text-[clamp(1.8rem,2.8vw,2.4rem)] ${hot ? "text-signal" : "text-engine"}`}>{e.value}</span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-muted">{e.unit}</span>
              </span>
              <span className="text-[14.5px] leading-relaxed text-soft">{e.fact}</span>
              <span>
                <span className="block text-[14px] font-semibold">{e.client}</span>
                <span className="block text-[12.5px] text-muted">{e.work}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
