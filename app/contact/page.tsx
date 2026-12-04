import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  description: "Request a 21-day operations audit or a technical conversation with an OMGX AI engineer.",
};

const STEPS = [
  {
    n: "01",
    t: "We read the brief",
    d: "An engineer reviews what you send, not a sales team. Requests are answered within two working days.",
  },
  {
    n: "02",
    t: "A scoping conversation",
    d: "30 minutes on the operation, the losses and what systems already exist on the floor.",
  },
  {
    n: "03",
    t: "A written scope",
    d: "Either an audit proposal with dates and access requirements, or a direct engineering route if the problem is already well defined.",
  },
];

const BRING = [
  "Line layout or floor plan",
  "OEE / downtime figures, if recorded",
  "List of control systems (PLC / SCADA)",
  "The one problem you would fix first",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="Contact"
        title={["Tell us where", [{ t: "it hurts.", tone: "signal" }]]}
        lead="Describe the operation and the loss in plain terms. If we are the right team for it, the next step is a scoping conversation — not a pitch deck."
        meta={["Response within 2 working days", "Engineer-reviewed", "No sales sequence"]}
      />

      <section id="book-call" className="scroll-mt-24 bg-white pb-20 pt-10 sm:pb-24">
        <div className="wrap grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] lg:items-start">
          <Reveal preset="scale" amount={0.02}>
            <div className="rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_rgba(10,18,34,0.07),0_1px_2px_rgba(6,19,38,0.05),0_30px_60px_-34px_rgba(6,19,38,0.35)] sm:p-8">
              <h2 className="display text-[1.7rem]">Start with the audit.</h2>
              <p className="mb-7 mt-1.5 text-[13.5px] text-muted">
                Fields marked <span className="text-red">*</span> are required.
              </p>
              <ContactForm />
            </div>
          </Reveal>

          <div className="flex flex-col gap-3 lg:sticky lg:top-24">
            <Reveal preset="right">
              <div className="rounded-[20px] bg-ink p-6 text-cream">
                <p className="eyebrow text-blue-sky">What happens next</p>
                <ol className="mt-4">
                  {STEPS.map((s) => (
                    <li key={s.n} className="flex gap-4 border-t border-white/10 py-4">
                      <span className="text-[11px] leading-6 text-red-coral">{s.n}</span>
                      <div>
                        <h3 className="text-[15px] font-semibold">{s.t}</h3>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-cream/60">{s.d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal preset="right" delay={0.08}>
              <div className="rounded-[20px] bg-red-blush p-6 ring-1 ring-red/15">
                <p className="eyebrow text-red">Bring these if you have them</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {BRING.map((x) => (
                    <li key={x} className="flex items-center gap-3 text-[14px] text-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <p className="px-2 text-[13px] leading-relaxed text-muted">
              Prefer to start broader? The{" "}
              <Link href="/audit" className="font-semibold text-blue underline underline-offset-4">
                audit page
              </Link>{" "}
              explains scope, phases and deliverables in full.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-night-red pb-20 pt-16 text-cream sm:pb-24">
        <div className="wrap">
          <Reveal preset="scale">
            <div className="flex flex-col gap-6 rounded-[22px] bg-white/[0.05] p-7 ring-1 ring-white/10 sm:p-9 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="display text-[clamp(1.6rem,2.8vw,2.2rem)]">Already know the system you need?</h2>
                <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-cream/65">
                  If the constraint and the architecture are defined, we can scope a direct engineering engagement without
                  the audit phase.
                </p>
              </div>
              <span className="chip-dark shrink-0 !px-4 !py-2 !text-cream">Audit or direct · your call</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
