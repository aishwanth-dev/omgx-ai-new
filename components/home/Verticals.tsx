"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { VERTICALS } from "@/lib/content";
import Sketch, { type SketchKind } from "@/components/visuals/Sketch";

const EASE = [0.22, 1, 0.36, 1] as const;

function Card({ v, i }: { v: (typeof VERTICALS)[number]; i: number }) {
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const wash = i === 2;
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 40, rotate: i % 2 ? 1.5 : -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
      onMouseEnter={() => setRun((r) => r + 1)}
      className={`group relative flex flex-col overflow-hidden rounded-[18px] p-6 transition-shadow duration-500 hover:shadow-lift sm:p-7 ${
        wash ? "text-cream" : "bg-paper ring-1 ring-line"
      } ${i === 0 ? "lg:col-span-2" : ""} ${i === 3 ? "lg:col-span-2" : ""}`}
      style={
        wash
          ? {
              background:
                "radial-gradient(circle at 18% 8%, rgba(255,255,255,0.45) 0%, transparent 42%), radial-gradient(circle at 90% 40%, rgba(91,147,255,0.9) 0%, transparent 55%), linear-gradient(170deg, #3D7BFF 0%, #1A44B8 55%, #061326 100%)",
            }
          : undefined
      }
    >
      <div className="flex items-start justify-between">
        <span className={`font-mono text-[11px] tracking-[0.14em] ${wash ? "text-cream/80" : "text-blue"}`}>VERTICAL {v.n}</span>
        <Link
          href="/solutions"
          aria-label={`Verticals: ${v.title}`}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${wash ? "bg-white text-ink" : "bg-ink text-cream"}`}
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 11 11 3M4.5 3H11v6.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </Link>
      </div>
      <div className={`my-5 h-44 rounded-[18px] sm:h-52 ${wash ? "bg-white/10 ring-1 ring-white/20" : "bg-blueprint bg-white ring-1 ring-line"}`}>
        <Sketch key={run} kind={v.art as SketchKind} dark={wash} />
      </div>
      <h3 className="h-card text-[clamp(1.5rem,2.2vw,1.9rem)]">{v.title}</h3>
      <p className={`mt-3 text-[15px] leading-relaxed ${wash ? "text-cream/80" : "text-soft"}`}>{v.body}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {v.caps.map((c) => (
          <span key={c} className={wash ? "chip-dark !border-white/25 !text-cream" : "chip"}>
            {c}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Verticals() {
  return (
    <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {VERTICALS.map((v, i) => (
        <Card key={v.n} v={v} i={i} />
      ))}
    </div>
  );
}
