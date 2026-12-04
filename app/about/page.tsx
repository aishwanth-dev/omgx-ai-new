import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import ScrollWords from "@/components/motion/ScrollWords";
import CountUp from "@/components/motion/CountUp";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  description:
    "OMGX AI is an applied AI and industrial engineering company. We assess operations before we automate them, and we stay accountable for the result.",
};

const VALUES = [
  { n: "01", t: "Diagnosis before technology", d: "No solution is proposed before the constraint is understood. It is the cheapest discipline available to a plant and the one most often skipped." },
  { n: "02", t: "One team, whole system", d: "Control engineers, AI practitioners and hardware designers work on the same model. Hand-offs between disciplines are where systems fail." },
  { n: "03", t: "The floor is the specification", d: "An operator's five-minute complaint often contains more truth than a month of reporting. We design for the shift that runs at 03:00." },
  { n: "04", t: "Measured, not asserted", d: "If an outcome cannot be compared to a baseline, it is not finished. Validation is part of the engineering, not a sales claim." },
];

const RELATIONS = [
  { k: "Applied research", d: "Industrial AI, simulation and human-machine interfaces." },
  { k: "Production systems", d: "Control, integration, data infrastructure and monitoring." },
  { k: "Deployment partnership", d: "Rollout planning, operator training, validation and handover." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tag="About OMGX AI"
        title={["Think beyond.", [{ t: "Engineer what's next.", tone: "engine" }]]}
        lead="OMGX AI is an applied AI and industrial engineering company. We exist for the gap between what a plant's data could tell it and what its systems actually do with that data."
        meta={["Applied research", "Production systems", "Deployment partnership"]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHead tone="red" tag="Why this company exists" title={["Most industrial AI fails", [{ t: "before the model is built.", tone: "signal" }]]} />
          </div>
          <div className="flex flex-col gap-8">
            <ScrollWords
              className="text-[clamp(1.35rem,2.4vw,1.85rem)] font-medium leading-[1.35] tracking-[-0.02em]"
              text="It fails because the problem was never defined operationally, because the data did not exist in a usable form, or because the system was designed without the people who would run it. The model is rarely the hard part."
            />
            <Reveal preset="blur">
              <p className="text-[16px] leading-relaxed text-soft">
                OMGX AI was built around that observation. Every engagement starts with an engineering assessment of the
                operation. Only then do we design the system — and only where the diagnosis justifies it.
              </p>
            </Reveal>
            <Reveal preset="blur">
              <p className="text-[16px] leading-relaxed text-soft">
                We work as a deployment partner rather than a vendor: the system is handed over documented, and
                accountability for the result is ours until it is validated against the baseline.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-night-red py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tone="red"
            tag="Operating principles"
            title={["How we work,", [{ t: "in four statements.", tone: "moon" }]]}
            lead="These govern what we accept, how we design, and when we call a system finished."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} preset="up" delay={i * 0.08}>
                <article className="flex h-full min-h-[300px] flex-col rounded-[20px] bg-white/[0.05] p-7 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.09]">
                  <span className={`font-mono text-[12px] ${i === 0 ? "text-red-coral" : "text-blue-sky"}`}>{v.n}</span>
                  <h3 className="h-card mt-auto pt-10 text-[18px]">{v.t}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-cream/65">{v.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead tag="The team" title={["Engineers who have", [{ t: "stood on the floor.", tone: "engine" }]]} />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-6">
                Control engineers, applied AI practitioners, embedded designers and immersive developers — working from the
                same architecture and the same acceptance criteria.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/engineering" variant="outline">
                  Our method
                </Button>
                <Button href="/projects" variant="outline">
                  Delivery record
                </Button>
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col gap-3">
            {RELATIONS.map((r, i) => (
              <Reveal key={r.k} preset="right" delay={i * 0.08}>
                <div className="flex items-start gap-5 rounded-[18px] bg-paper p-6 ring-1 ring-line">
                  <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${i === 0 ? "bg-red" : i === 1 ? "bg-blue" : "bg-ink"}`} aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-ink">{r.k}</p>
                    <p className="mt-1.5 text-[15px] text-soft">{r.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="wrap mt-16">
          <div className="grid overflow-hidden rounded-[22px] bg-ink text-cream sm:grid-cols-3">
            {[
              [6, "Markets with engineering experience"],
              [7, "Delivery programmes with Bona fide Digital Services"],
              [9, "Engineering stages from finding to validation"],
            ].map(([n, t], i) => (
              <div key={t as string} className={`p-8 sm:p-10 ${i ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}>
                <p className={`display text-[5rem] leading-none ${i === 1 ? "text-signal" : "text-moon"}`}>
                  <CountUp to={n as number} />
                </p>
                <p className="mt-3 text-[14.5px] text-cream/65">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaClose
        title="A serious conversation, not a demo."
        body="Bring a real operational problem. We will tell you honestly whether an audit is the right next step — and say so if it is not."
        primary={{ href: "/contact", label: "Talk to us" }}
        secondary={{ href: "/audit", label: "The 21-day audit" }}
      />
    </>
  );
}
