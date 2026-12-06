import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageGraph, pageMeta } from "@/lib/seo";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import Button from "@/components/ui/Button";
import Link from "next/link";
import Sketch from "@/components/visuals/Sketch";
import OfferRows from "@/components/offers/OfferRows";
import Flagships from "@/components/offers/Flagships";
import Benefits from "@/components/offers/Benefits";
import { OFFERS } from "@/lib/offers";

export const metadata: Metadata = pageMeta("/solutions");

const PATTERNS = [
  {
    t: "Predict a failure before the shift does",
    d: "Sensor layer retrofit → historian integration → failure-risk model → operator alert on the HMI.",
    c: "Automation + Embedded + AI",
  },
  {
    t: "Make a brownfield line legible",
    d: "PLC data extraction → telemetry mapping → 3D twin → live state on a floor-mounted display.",
    c: "Automation + Digital twin",
  },
  {
    t: "Close a quality loop",
    d: "In-process vision → defect classification → parameter correlation → feed-forward control action.",
    c: "AI + Automation",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={pageGraph("/solutions")} />
      <PageHero
        tag="What we offer"
        title={["Four verticals.", [{ t: "Engineered as one system.", tone: "engine" }]]}
        lead="Artificial intelligence, industrial automation, immersive technologies and hardware engineering under one roof. We assemble the solution from whatever the diagnosis actually requires, and integrate it with the systems you already run."
        meta={["AI & ML", "PLC / SCADA automation", "AR / VR / XR", "Hardware engineering"]}
      />

      <section id="verticals" className="bg-night-red py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tone="red"
            tag="Our four technology verticals"
            title={["Pick a vertical.", [{ t: "See what we offer.", tone: "moon" }]]}
            lead="Each vertical stands on its own. The strongest work happens where they meet: automation that feeds AI, AI that guides people through XR, and hardware that makes it all observable."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OFFERS.map((o, i) => (
              <Reveal key={o.id} preset="up" delay={i * 0.08}>
                <Link
                  href={`#${o.id}`}
                  className="group flex h-full flex-col rounded-[20px] bg-white/[0.05] p-5 ring-1 ring-white/10 transition-[background-color,transform] duration-500 hover:-translate-y-1 hover:bg-white/[0.09]"
                >
                  <div className="bg-blueprint-dark relative h-40 rounded-[16px] bg-[#071631] ring-1 ring-white/10">
                    <Sketch kind={o.art} dark />
                    <span className="absolute right-3 top-3 rounded-[7px] bg-red px-1.5 py-0.5 text-[10.5px] font-semibold text-cream">{o.n}</span>
                  </div>
                  <h3 className="h-card mt-5 text-[18px] leading-snug">{o.title}</h3>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {o.items.map((it) => (
                      <li key={it.t} className="flex gap-2 text-[13.5px] leading-snug text-cream/65">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-blue-sky" aria-hidden="true" />
                        {it.t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13.5px] font-medium text-cream">
                    View details
                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M7 1.5v10.5M2.5 7.5 7 12l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16" aria-label="What we offer, in detail">
        <div className="wrap">
          <OfferRows />
        </div>
      </section>

      <section id="flagship" className="bg-mist scroll-mt-20 py-20 sm:py-24" aria-label="Flagship solutions">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Flagship solutions"
            title={["Intelligence for", [{ t: "real industry.", tone: "signal" }]]}
            lead="Same people. Smarter tools. Greater impact. Three solutions that bring our verticals together on the plant floor, for production, maintenance and training."
          />
          <div className="mt-6">
            <Flagships />
          </div>
          <Benefits />
        </div>
      </section>
      <section className="bg-night py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tag="Combined"
            title={["Most real problems need", [{ t: "more than one vertical.", tone: "moon" }]]}
            lead="Three patterns we see repeatedly, and how the capabilities stack to resolve them."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {PATTERNS.map((x, i) => (
              <Reveal key={x.t} preset="scale" delay={i * 0.08}>
                <article className="flex h-full flex-col rounded-[20px] bg-white/[0.05] p-7 ring-1 ring-white/10">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] text-blue-sky">{x.c.toUpperCase()}</span>
                  <h3 className="h-card mt-4 text-[20px]">{x.t}</h3>
                  <ol className="mt-5 flex flex-col gap-2">
                    {x.d
                      .replace(/\.$/, "")
                      .split(" → ")
                      .map((step, k, arr) => (
                        <li key={step} className="flex items-center gap-3 text-[14.5px] text-cream/75">
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${k === arr.length - 1 ? "bg-red text-cream" : "bg-white/10 text-cream/70"}`}>
                            {k + 1}
                          </span>
                          {step}
                          {k === arr.length - 1 ? "." : ""}
                        </li>
                      ))}
                  </ol>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blush py-20 sm:py-24">
        <div className="wrap mx-auto max-w-[52rem] text-center">
          <p className="eyebrow text-red">Sequence</p>
          <SplitHeading lines={[[{ t: "Technology is " }, { t: "chosen last.", tone: "signal" }]]} className="h-section mt-5" />
          <Reveal preset="blur" delay={0.1}>
            <p className="lead mx-auto mt-6 max-w-[40rem]">
              The diagnosis determines the architecture; the architecture determines the components. Starting from a
              preferred product is how plants end up with automation that does not address the constraint.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/audit" variant="outline">
                Start with the audit
              </Button>
              <Button href="/engineering" arrow>
                How we engineer
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaClose
        title="Tell us the constraint. We will tell you what it needs."
        body="Bring the line, the loss and the existing controls. A 30-minute conversation usually reveals whether an audit is the right next step."
        primary={{ href: "/contact", label: "Talk to an engineer" }}
        secondary={{ href: "/projects", label: "See delivered work" }}
      />
    </>
  );
}
