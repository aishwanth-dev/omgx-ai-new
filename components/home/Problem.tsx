"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import SplitHeading from "@/components/motion/SplitHeading";
import ScrollWords from "@/components/motion/ScrollWords";
import CountUp from "@/components/motion/CountUp";
import Reveal from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/SectionHead";

const SOURCE =
  "https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2024/2024-08/the-monthly-metric-unscheduled-downtime/";

/** Illustrative shift timeline: run segments in blue, unplanned stops in red. */
const SHIFT = [
  { w: 14, stop: false },
  { w: 3, stop: true },
  { w: 18, stop: false },
  { w: 6, stop: true },
  { w: 22, stop: false },
  { w: 2, stop: true },
  { w: 16, stop: false },
  { w: 5, stop: true },
  { w: 14, stop: false },
];

export default function Problem() {
  const reduced = useReducedMotion();
  const vis = useRef<HTMLDivElement>(null);
  const inView = useInView(vis, { once: true, amount: 0.4 });

  return (
    <section className="relative bg-white pb-20 pt-20 sm:pb-24 sm:pt-24" aria-labelledby="problem-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-16">
          <div>
          <Tag n="01" tone="red">
            The problem
          </Tag>
          <SplitHeading
            lines={["The loss is real.", [{ t: "The location is " }, { t: "not obvious.", tone: "signal" }]]}
            className="h-section mt-6"
          />
          <span id="problem-title" className="sr-only">
            The loss is real. The location is not obvious.
          </span>
          </div>
          <ScrollWords
            className="border-l-2 border-red pl-6 text-[clamp(1.15rem,1.9vw,1.55rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink"
            text="Most plants can name their biggest cost. Far fewer can point to the hours, the scrap and the waiting that never appear on a monthly report. That gap is where we work."
          />
        </div>

        {/* The scale of the leak */}
        <Reveal preset="scale" className="mt-14">
          <div id="downtime" className="bg-night relative overflow-hidden rounded-[24px] p-6 text-cream sm:p-9 lg:p-12">
            <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
              <div>
                <span className="eyebrow text-red-coral">The scale of the leak</span>
                <p className="display mt-4 flex items-start text-[clamp(4.5rem,10vw,7.5rem)] leading-[0.85]" aria-label="11 percent">
                  <CountUp to={11} className="text-moon" />
                  <span className="mt-[0.12em] text-[0.42em] text-red-coral">%</span>
                </p>
                <p className="mt-5 max-w-[30rem] text-[clamp(1.15rem,1.8vw,1.4rem)] font-medium leading-snug tracking-[-0.02em]">
                  of annual revenue is lost to unplanned downtime across the world&rsquo;s 500 largest companies.
                </p>
                <p className="mt-5 text-[13px] text-cream/60">
                  Siemens, &ldquo;The True Cost of Downtime 2024&rdquo;. Source:{" "}
                  <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-cream">
                    Inside Supply Management, 27 August 2024
                  </a>
                  .
                </p>
                <p className="mt-4 max-w-[34rem] rounded-[18px] bg-white/[0.06] p-4 text-[13px] leading-relaxed text-cream/70 ring-1 ring-white/10">
                  This is a Siemens estimate for the world&rsquo;s 500 largest companies. It is not a claim that every
                  factory loses 11% of its revenue, and it is not an OMGX AI customer result. It is the reason we start
                  by identifying which losses are actually present.
                </p>
              </div>

              <div ref={vis} className="rounded-[20px] bg-white/[0.04] p-5 ring-1 ring-white/10 sm:p-7" aria-hidden="true">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-cream/55">
                  <span>Shift timeline · illustrative</span>
                  <span className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-blue-bright" />Run</span>
                    <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-red" />Unplanned stop</span>
                  </span>
                </div>
                {["LINE A", "LINE B", "LINE C"].map((line, li) => (
                  <div key={line} className="mt-5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-cream/45">{line}</p>
                    <div className="mt-2 flex h-9 gap-[3px] overflow-hidden rounded-[10px]">
                      {SHIFT.map((s, i) => {
                        const seg = SHIFT[(i + li * 2) % SHIFT.length];
                        return (
                          <motion.span
                            key={i}
                            className={seg.stop ? "rounded-[4px] bg-red" : "rounded-[4px] bg-blue-bright/70"}
                            style={{ flexGrow: seg.w, originX: 0 }}
                            initial={reduced ? false : { scaleX: 0, opacity: 0 }}
                            animate={inView ? { scaleX: 1, opacity: 1 } : undefined}
                            transition={{ duration: 0.5, delay: li * 0.18 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="mt-7 grid grid-cols-3 gap-3">
                  {[
                    ["Hours", "not on the monthly report"],
                    ["Scrap", "recorded as a rate"],
                    ["Waiting", "absorbed into the shift"],
                  ].map(([a, b], i) => (
                    <motion.div
                      key={a}
                      className="rounded-[16px] bg-white/[0.06] p-3 ring-1 ring-white/10"
                      initial={reduced ? false : { opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : undefined}
                      transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                    >
                      <p className="text-[15px] font-semibold">{a}</p>
                      <p className="text-[11.5px] text-cream/55">{b}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
