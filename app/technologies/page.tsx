import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import GlobeSection from "@/components/home/GlobeSection";
import SplitHeading from "@/components/motion/SplitHeading";
import { STACK, TECH_FAQ } from "@/lib/content";

export const metadata: Metadata = pageMeta("/technologies");

const RULES = [
  { t: "Standards first", d: "OPC UA, MQTT and Modbus before proprietary bridges — so the plant is not locked to a single integrator." },
  { t: "Run where the work is", d: "Edge inference at the machine where latency matters; cloud where history and model training matter." },
  { t: "Maintainable by your team", d: "Documented, conventional code and configuration. Handover includes the knowledge to operate it." },
];

export default function TechnologiesPage() {
  return (
    <>
      <JsonLd data={pageGraph("/technologies", { faq: TECH_FAQ })} />
      <PageHero
        tag="Technologies"
        title={["The stack follows", [{ t: "the architecture.", tone: "engine" }]]}
        lead="These are the tools we use most, not a catalogue we sell. The diagnosis determines the architecture; the architecture determines the components — including the ones already installed in your plant."
        meta={["6 stack layers", "Vendor-neutral", "Legacy integration", "6 markets"]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Stack"
            title={["Depth where it matters,", [{ t: "interoperability everywhere else.", tone: "engine" }]]}
            lead="We maintain real depth in control and industrial data, and use the open standards that let those layers talk to modern AI and web applications without a translation tax."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((s, i) => (
              <Reveal key={s.title} preset="up" delay={(i % 3) * 0.08}>
                <article className="group h-full rounded-[20px] bg-paper p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <h3 className="h-card text-[18px]">{s.title}</h3>
                    <span className="font-mono text-[12px] text-red">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {s.items.map((x) => (
                      <span key={x} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-soft ring-1 ring-line transition-colors group-hover:ring-blue/30">
                        {x}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-3 rounded-[22px] bg-ink p-3 text-cream md:grid-cols-3">
            {RULES.map((r, i) => (
              <Reveal key={r.t} preset="blur" delay={i * 0.08}>
                <div className="h-full rounded-[18px] bg-white/[0.05] p-6 ring-1 ring-white/10">
                  <h3 className="h-card text-[17px]">{r.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-cream/65">{r.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night-red py-20 text-cream sm:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead dark tone="red" tag="International experience" title={["Engineering", [{ t: "beyond borders.", tone: "moon" }]]} />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-6 !text-cream/70">
                Our engineering experience spans multiple international markets, bringing practical automation and
                integration expertise to diverse industrial environments.
              </p>
              <div className="mt-8">
                <Button href="/projects#markets" variant="glass" arrow>
                  See the markets on the ledger
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal preset="scale">
            <div className="grid gap-3">
              {[
                [6, "markets with engineering experience"],
                [7, "heritage programmes at Bona fide Digital Services"],
                [6, "stack layers chosen after the architecture"],
              ].map(([n, t], i) => (
                <div key={t as string} className="flex items-center gap-6 rounded-[18px] bg-white/[0.05] p-6 ring-1 ring-white/10">
                  <span className={`display text-[3.6rem] leading-none ${i === 1 ? "text-signal" : "text-moon"}`}>
                    <CountUp to={n as number} />
                  </span>
                  <span className="text-[15px] text-cream/70">{t}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <GlobeSection showHead={false} />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-blue">Questions</p>
            <SplitHeading lines={["Technology,", [{ t: "honestly.", tone: "engine" }]]} className="h-section mt-5" />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-5">Where AI belongs, what happens to legacy control, and who owns the system afterwards.</p>
            </Reveal>
          </div>
          <Reveal preset="up">
            <Accordion items={TECH_FAQ} />
          </Reveal>
        </div>
      </section>

      <CtaClose
        title="Not sure what your plant already has?"
        body="That is what the audit is for. We inventory the controls, data and interfaces before proposing anything new."
        primary={{ href: "/contact", label: "Book the audit" }}
        secondary={{ href: "/projects", label: "See the delivery record" }}
      />
    </>
  );
}
