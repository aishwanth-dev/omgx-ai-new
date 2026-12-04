import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import CountUp from "@/components/motion/CountUp";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import AuditStory from "@/components/home/AuditStory";
import AuditSides from "@/components/audit/AuditSides";
import DayByDay from "@/components/audit/DayByDay";
import { AUDIT_FAQ, AUDIT_OUTPUTS, LOSSES } from "@/lib/content";

export const metadata: Metadata = pageMeta("/audit");

const EXCLUDED = [
  "Implementation, procurement or commissioning",
  "Software licensing or platform subscriptions",
  "Certification, statutory inspection or safety sign-off",
  "Site works or physical installation",
];

export default function AuditPage() {
  return (
    <>
      <JsonLd data={pageGraph("/audit", { faq: AUDIT_FAQ, service: true })} />
      <PageHero
        tag="Operations audit"
        title={["21 days to know", [{ t: "exactly where the " }, { t: "money goes.", tone: "signal" }]]}
        lead="A fixed-scope engineering assessment of your operation. We walk the floor, map the losses, trace them to their causes, and return a prioritised roadmap — with no implementation commitment attached."
        meta={["Fixed 21-day scope", "3 phases", "Closing review", "Implementation optional"]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
          <div>
            <SectionHead tag="What it is" title={["An engineering assessment,", [{ t: "not a consulting deck.", tone: "engine" }]]} />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-6 max-w-[40rem]">
                Findings are traced to physical causes on the floor and expressed as engineering requirements. Every claim
                we make in the closing review is tied to something we observed, measured or were shown.
              </p>
              <p className="mt-4 max-w-[40rem] text-[15px] leading-relaxed text-muted">
                Where data does not exist, that absence is a finding in itself: it tells us what would need sensing before
                an intervention could be measured.
              </p>
            </Reveal>
          </div>
          <Reveal preset="scale" delay={0.1}>
            <div className="rounded-[22px] bg-red-blush p-7 ring-1 ring-red/15 sm:p-9">
              <p className="eyebrow text-red">Scope boundary</p>
              <h3 className="h-card mt-3 text-[21px]">What is not included</h3>
              <ul className="mt-5">
                {EXCLUDED.map((t) => (
                  <li key={t} className="flex gap-3 border-t border-red/15 py-3.5 text-[15px] text-soft">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red text-[10px] text-cream" aria-hidden="true">
                      ✕
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                Anything needed beyond the audit is scoped separately, after you have decided which opportunities are worth
                pursuing.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-night-red py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tone="red"
            tag="The 21 days"
            title={["Understand. Analyse.", [{ t: "Recommend.", tone: "moon" }]]}
            lead="Three phases of seven days. Each phase ends with a defined output that the next phase builds on."
          />
          <AuditStory />
        </div>
      </section>

      <section id="what-we-engineer" className="bg-mist py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Two connected sides"
            title={["What we audit.", [{ t: "What we can engineer.", tone: "engine" }]]}
            lead="The audit is deliberately separate from implementation. Every finding is written so your own team can act on it — or so we can, if you choose to continue."
          />
          <AuditSides />
        </div>
      </section>

      <section className="bg-night py-20 sm:py-24">
        <div className="wrap">
          <DayByDay />
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Outputs"
            title={["What you hold", "at day 21."]}
            lead="Six artefacts, one closing review. Everything is documented so your own engineering team can act on it independently."
          />
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIT_OUTPUTS.map((o, i) => (
              <Reveal as="li" key={o} preset="up" delay={i * 0.06}>
                <div className="group flex h-full items-start justify-between gap-4 rounded-[20px] bg-paper p-7 ring-1 ring-line transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                  <strong className="text-[17px] font-semibold tracking-[-0.02em]">{o}</strong>
                  <span className="font-mono text-[12px] text-red">0{i + 1}</span>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 grid overflow-hidden rounded-[22px] bg-ink text-cream sm:grid-cols-3">
            {[
              [7, "Losses assessed on every engagement"],
              [3, "Phases, each seven days long"],
              [1, "Prioritised roadmap with dependencies sequenced"],
            ].map(([n, t], i) => (
              <div key={t as string} className={`p-8 ${i ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""}`}>
                <p className="display text-[4.5rem] leading-none text-moon">
                  <CountUp to={n as number} />
                </p>
                <p className="mt-3 text-[14.5px] text-cream/65">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blush py-20 sm:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHead tone="red" tag="Who it is for" title={["Plants with a known problem", [{ t: "and no agreed diagnosis.", tone: "signal" }]]} />
          </div>
          <Reveal preset="up" delay={0.1}>
            <ul className="rounded-[22px] bg-white p-6 shadow-card ring-1 ring-line sm:p-8">
              {LOSSES.slice(0, 5).map((l) => (
                <li key={l.code} className="flex items-baseline gap-4 border-b border-line py-4 last:border-0">
                  <span className="font-mono text-[10.5px] tracking-[0.08em] text-red">{l.code}</span>
                  <span className="text-[15.5px] text-soft">{l.body}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              If more than one of these is true, the audit is the right first step. If none is true, we will say so before
              you commit.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-blue">Questions</p>
            <SplitHeading lines={["Before you book."]} className="h-section mt-5" />
            <Reveal preset="blur" delay={0.1}>
              <p className="lead mt-5">Straight answers to what procurement and plant engineers ask us first.</p>
              <div className="mt-7">
                <Button href="/contact" arrow>
                  Request the audit
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal preset="up">
            <Accordion items={AUDIT_FAQ} />
          </Reveal>
        </div>
      </section>

      <CtaClose
        title="Day 22 is where the decision gets easy."
        body="You will know which losses matter, what each costs to address, and in what order. Implementation is a separate decision."
        primary={{ href: "/contact", label: "Book your 21-day audit" }}
        secondary={{ href: "/solutions", label: "See the solution areas" }}
      />
    </>
  );
}
