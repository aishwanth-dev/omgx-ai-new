"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FLAGSHIPS, type Flagship } from "@/lib/offers";
import { BTN, BTN_BASE, Arrow } from "@/components/ui/Button";
import { useBookCall } from "@/components/site/Nav";
import { pl, plFrom } from "@/lib/motion";
import { AndonScene, XrScene } from "@/components/offers/FlagshipScenes";
// The earlier VR scene (press-cell lockout) is kept as `VrScene` in FlagshipScenes; swap it back in here if preferred.
import { VrOverhaulScene } from "@/components/offers/VrOverhaulScene";

const EASE = [0.22, 1, 0.36, 1] as const;

function Check({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <motion.path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={draw ? plFrom(0) : false}
        animate={pl(1)}
        transition={{ duration: 0.4, ease: EASE }}
      />
    </svg>
  );
}
/* ---------- one flagship row ---------- */

function Row({ f, i }: { f: Flagship; i: number }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const live = inView || !!reduced;
  const bookCall = useBookCall();
  const flip = i % 2 === 1;

  return (
    <article id={f.id} className="scroll-mt-24 grid items-center gap-8 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
      <div className={flip ? "lg:order-2" : ""}>
        <motion.div
          className="flex flex-wrap items-center gap-2"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="rounded-[7px] bg-ink px-2 py-0.5 text-[10.5px] font-semibold text-cream">0{i + 1}</span>
          <span className="eyebrow text-blue">{f.eyebrow}</span>
          <span className="rounded-[7px] bg-paper px-2 py-0.5 text-[10.5px] font-medium text-muted ring-1 ring-line">{f.verticals}</span>
        </motion.div>
        <motion.h3
          className="display mt-4 text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.05]"
          initial={reduced ? false : "hide"}
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ staggerChildren: 0.12, delayChildren: 0.08 }}
        >
          {[f.title[0], f.title[1]].map((part, k) => (
            <span key={k} className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-bottom">
              <motion.span
                className={`inline-block ${k === 1 ? "text-engine" : ""}`}
                variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 0.8, ease: EASE } } }}
              >
                {part}
              </motion.span>
              {k === 0 ? "\u00a0" : null}
            </span>
          ))}
        </motion.h3>
        <motion.p
          className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-ink"
          initial={reduced ? false : { opacity: 0, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {f.promise}
        </motion.p>
        <p className="mt-3 max-w-[34rem] text-[15px] leading-relaxed text-soft">{f.body}</p>
        <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {f.features.map((x, k) => (
            <motion.li
              key={x}
              className="flex items-start gap-2.5 text-[14px] leading-snug text-soft"
              initial={reduced ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.2 + k * 0.06, ease: EASE }}
            >
              <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] bg-blue-mist text-blue">
                <Check className="h-3 w-3" draw />
              </span>
              {x}
            </motion.li>
          ))}
        </ul>
        <a href="#book-call" onClick={bookCall} className={`${BTN_BASE} ${BTN.primary} mt-7`}>
          <span className="relative">Request a demo</span>
          <Arrow className="relative" />
        </a>
      </div>

      <motion.div
        ref={ref}
        className={`min-w-0 ${flip ? "lg:order-1" : ""}`}
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {f.kind === "andon" && <AndonScene live={live} />}
        {f.kind === "xr" && <XrScene live={live} />}
        {f.kind === "vr" && <VrOverhaulScene live={live} />}
        <p className="mt-1 text-center text-[13px] font-medium text-muted">{f.caption}</p>
      </motion.div>
    </article>
  );
}

/** Flagship solutions from the company profile, each beside an illustrated scene of it at work. */
export default function Flagships() {
  return (
    <div className="divide-y divide-line">
      {FLAGSHIPS.map((f, i) => (
        <Row key={f.id} f={f} i={i} />
      ))}
    </div>
  );
}
