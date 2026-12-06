"use client";

import { motion, useReducedMotion } from "framer-motion";
import { OFFERS, type Offer } from "@/lib/offers";
import Sketch from "@/components/visuals/Sketch";
import { BTN, BTN_BASE, Arrow } from "@/components/ui/Button";
import { useBookCall } from "@/components/site/Nav";

const EASE = [0.22, 1, 0.36, 1] as const;

function Row({ o, i }: { o: Offer; i: number }) {
  const reduced = useReducedMotion();
  const bookCall = useBookCall();
  return (
    <article id={o.id} className="scroll-mt-24 grid gap-8 border-t border-line py-14 first:border-t-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:py-16">
      <div className={`lg:sticky lg:top-28 lg:self-start ${i % 2 ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-3">
          <span className="rounded-[8px] bg-blue px-2.5 py-1 text-[11px] font-semibold text-cream">{o.n}</span>
          <span className="eyebrow text-muted">Vertical</span>
        </div>
        <motion.h2
          className="display mt-5 text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.08]"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {o.title}
        </motion.h2>
        <p className="mt-4 text-[16px] leading-relaxed text-soft">{o.intro}</p>
        <div className="bg-blueprint mt-6 h-52 rounded-[20px] bg-paper ring-1 ring-line sm:h-60">
          <Sketch kind={o.art} />
        </div>
        <a href="#book-call" onClick={bookCall} className={`${BTN_BASE} ${BTN.red} mt-6`}>
          <span className="relative">Discuss {o.short}</span>
          <Arrow className="relative" />
        </a>
      </div>

      <div className={i % 2 ? "lg:order-1" : ""}>
        <p className="eyebrow text-blue">What we offer</p>
        <ol className="mt-4 grid gap-3">
          {o.items.map((it, k) => (
            <motion.li
              key={it.t}
              className="group flex gap-4 rounded-[18px] bg-white p-5 shadow-card ring-1 ring-line transition-shadow duration-500 hover:shadow-lift sm:p-6"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: k * 0.07, ease: EASE }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-blue-mist text-[13px] font-semibold text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-cream">
                {String(k + 1).padStart(2, "0")}
              </span>
              <span>
                <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em]">{it.t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{it.d}</p>
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </article>
  );
}

/** Full detail of every vertical, one row each, with an anchor per vertical. */
export default function OfferRows() {
  return (
    <div>
      {OFFERS.map((o, i) => (
        <Row key={o.id} o={o} i={i} />
      ))}
    </div>
  );
}
