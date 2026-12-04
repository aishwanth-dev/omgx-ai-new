import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import NineStages from "@/components/home/NineStages";
import SystemLayers from "@/components/engineering/SystemLayers";

export const metadata: Metadata = pageMeta("/engineering");

const PRINCIPLES = [
  { n: "01", t: "Design against the environment", d: "Temperature, vibration, dust, shift patterns and service access are design inputs. A system that only works in a lab is not a system." },
  { n: "02", t: "Interfaces before components", d: "Protocols, I/O, data contracts and responsibility boundaries are agreed before hardware is ordered or code is written." },
  { n: "03", t: "No integration surprises at commissioning", d: "Legacy interfaces are tested early. The worst place to discover a protocol mismatch is during a production window." },
  { n: "04", t: "Measurable acceptance", d: "Every stage has a defined output and every deployment has a baseline. Acceptance is a comparison, not an opinion." },
];

const RAIL = [
  { t: "Interface audit on the live plant", d: "Existing protocols, I/O, interlocks and data sources are tested before new hardware is ordered." },
  { t: "Off-line build and factory testing", d: "Control logic, application code and models are verified against recorded data before any site visit." },
  { t: "Staged cutover with fallback", d: "Each subsystem is brought live in sequence, with a documented path back to the prior state." },
  { t: "Validation against baseline", d: "Performance is compared with the pre-deployment baseline, on the same metric, over a comparable window." },
];

const ACCEPT = [
  { k: "FAT", d: "Factory acceptance against written criteria before site" },
  { k: "SAT", d: "Site acceptance including failure and recovery behaviour" },
  { k: "Baseline", d: "Post-deployment comparison on the metric that justified the work" },
];

export default function EngineeringPage() {
  return (
    <>
      <JsonLd data={pageGraph("/engineering")} />
      <PageHero
        tag="Engineering"
        title={["Engineering", [{ t: "before automation.", tone: "engine" }]]}
        lead="Automation applied to an undiagnosed process makes the wrong behaviour faster. Our method fixes the order of work: find the constraint, design the system, integrate it carefully, then prove it."
        meta={["9 stages", "Hardware + software", "FAT / SAT", "Baseline validation"]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="The method"
            title={["Nine stages. Each one", [{ t: "produces something real.", tone: "engine" }]]}
            lead="Select a stage to see what it involves and what it hands to the next one."
          />
          <NineStages />
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead tag="System view" title={["Hardware and software are", [{ t: "one system, not two projects.", tone: "engine" }]]} />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-6">
                A sensor without a data contract is noise. A model without a control action is a report. We design the
                stack from the field up so that each layer has a defined responsibility and a tested interface.
              </p>
              <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-muted">
                Where an existing layer works, we keep it. Replacing functioning control hardware is rarely the cheapest
                route to the outcome.
              </p>
            </Reveal>
          </div>
          <SystemLayers />
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Principles"
            title={["Four rules that hold", "across every engagement."]}
            lead="They are not aspirational. Each one exists because its absence has cost a plant a production window."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} preset="up" delay={i * 0.08}>
                <article className="group flex h-full flex-col rounded-[20px] bg-paper p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                  <span className="display text-[3.2rem] leading-none text-engine">{p.n}</span>
                  <h3 className="h-card mt-10 text-[18px]">{p.t}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-soft">{p.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night-red py-20 text-cream sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHead dark tone="red" tag="Integration" title={["Production does not stop", [{ t: "for our installation.", tone: "moon" }]]} />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-6 !text-cream/70">
                Integration is planned around production windows, with a fallback path and operator training before
                cutover. The moment of switchover is a scheduled decision, not a revelation.
              </p>
            </Reveal>
          </div>
          <ol className="flex flex-col gap-3">
            {RAIL.map((x, i) => (
              <Reveal as="li" key={x.t} preset="right" delay={i * 0.08}>
                <div className="flex gap-5 rounded-[18px] bg-white/[0.05] p-6 ring-1 ring-white/10">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] font-mono text-[12px] ${i === 3 ? "bg-red" : "bg-blue"}`}>0{i + 1}</span>
                  <div>
                    <h3 className="h-card text-[17px]">{x.t}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-cream/65">{x.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <div className="grid gap-3 md:grid-cols-3">
            {ACCEPT.map((a, i) => (
              <Reveal key={a.k} preset="scale" delay={i * 0.08}>
                <div className={`h-full rounded-[20px] p-8 ${i === 2 ? "bg-ink text-cream" : "bg-paper ring-1 ring-line"}`}>
                  <p className={`display text-[clamp(2.2rem,3.6vw,3rem)] ${i === 2 ? "text-moon" : "text-engine"}`}>{a.k}</p>
                  <p className={`mt-3 text-[15px] leading-relaxed ${i === 2 ? "text-cream/70" : "text-soft"}`}>{a.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal preset="up">
            <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
              <p className="max-w-[40rem] text-[15px] leading-relaxed text-muted">
                Engineering documentation, drawings, test records and handover material are part of the deliverable — not
                an afterthought.
              </p>
              <TextLink href="/technologies">The technology stack</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaClose
        title="Bring us the system, not just the symptom."
        body="A short technical conversation about your floor, controls and data is usually enough to scope whether an audit or a direct engineering engagement is the right entry point."
        primary={{ href: "/contact", label: "Talk to an engineer" }}
        secondary={{ href: "/solutions", label: "Explore solutions" }}
      />
    </>
  );
}
