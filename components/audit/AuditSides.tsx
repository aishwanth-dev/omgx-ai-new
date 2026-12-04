"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LOSSES } from "@/lib/content";
import Button, { TextLink } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";

const ENGINEERING = [
  { t: "Advanced automation & robotics", d: "Stations, cells and material handling designed around the constraint, not around a catalogue." },
  { t: "Industrial AI & machine learning", d: "Models for parameter control, scrap prediction and scheduling that run on plant data." },
  { t: "Machine vision & inspection", d: "In-process inspection with traceable decisions, deployed at line speed." },
  { t: "Predictive monitoring", d: "Condition data on critical assets, failure modes learned from the machine itself." },
  { t: "Embedded, IoT & sensors", d: "Rugged sensing and edge acquisition for the temperature, vibration and access of the site." },
  { t: "Digital twin & simulation", d: "A model of the line used to test a change before it is commissioned." },
  { t: "AR / VR & immersive interfaces", d: "Remote assist, training and 3D visualisation built on the same plant data." },
  { t: "Connected data & industrial software", d: "SCADA, MES and historian integration under one data model." },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** Side A (what we audit, red) bridged to Side B (what we can engineer, blue). */
export default function AuditSides() {
  const reduced = useReducedMotion();
  const item = (i: number) => ({
    initial: reduced ? false : { opacity: 0, x: -14 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 0.5, delay: i * 0.04, ease: EASE },
  });

  return (
    <>
      <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] lg:items-stretch">
        <Reveal preset="left">
          <div className="h-full rounded-[22px] bg-white p-6 ring-1 ring-line sm:p-8">
            <span className="rounded-full bg-red px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-cream">SIDE A</span>
            <h3 className="h-card mt-5 text-[22px]">What we audit</h3>
            <p className="mt-2 text-[15px] text-soft">Seven loss categories, each traced to a signal, a cause and the value it releases.</p>
            <ol className="mt-6">
              {LOSSES.map((l, i) => (
                <motion.li key={l.code} {...item(i)} className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 border-t border-line py-3.5 sm:grid-cols-[72px_minmax(0,1fr)_auto]">
                  <span className="font-mono text-[11px] leading-6 tracking-[0.08em] text-red">{l.code}</span>
                  <span className="text-[15px] font-semibold">{l.name}</span>
                  <span className="col-start-2 font-mono text-[10.5px] text-muted sm:col-start-auto sm:leading-6">{l.signal.join(" · ")}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        </Reveal>

        <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
          <div className="flex flex-col items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red" />
            <span className="dash-flow h-24 w-px border-l-2 border-dashed border-ink/20" />
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream">→</span>
            <span className="h-24 w-px border-l-2 border-dashed border-ink/20" />
            <span className="h-3 w-3 rounded-full bg-blue" />
          </div>
        </div>

        <Reveal preset="right">
          <div className="h-full rounded-[22px] bg-ink p-6 text-cream sm:p-8">
            <span className="rounded-full bg-blue px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-cream">SIDE B</span>
            <h3 className="h-card mt-5 text-[22px]">What we can engineer</h3>
            <p className="mt-2 text-[15px] text-cream/65">Eight disciplines that turn a mapped loss into a running system.</p>
            <ul className="mt-6">
              {ENGINEERING.map((e, i) => (
                <motion.li key={e.t} {...item(i)} className="grid grid-cols-[40px_minmax(0,1fr)] gap-3 border-t border-white/10 py-3.5">
                  <span className="font-mono text-[11px] leading-6 text-blue-sky">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-[15px] font-semibold">{e.t}</span>
                    <span className="block text-[13.5px] leading-relaxed text-cream/60">{e.d}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal preset="up">
        <div className="mt-6 flex flex-col gap-6 rounded-[20px] bg-paper p-6 ring-1 ring-line sm:p-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[44rem] text-[15.5px] leading-relaxed text-soft">
            <strong className="text-ink">Findings become a scoped plan.</strong> The audit ends with a prioritised roadmap,
            effort and dependency estimates, and a measurable baseline. Implementation is a separate decision.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Button href="/contact">Book an audit</Button>
            <TextLink href="/engineering">How we engineer</TextLink>
          </div>
        </div>
      </Reveal>
    </>
  );
}
