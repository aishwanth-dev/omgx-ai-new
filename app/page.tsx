import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { HOME_FAQ, pageGraph, pageMeta } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import Problem from "@/components/home/Problem";
import LossExplorer from "@/components/home/LossExplorer";
import AuditStory from "@/components/home/AuditStory";
import OfferTabs from "@/components/offers/OfferTabs";
import Flagships from "@/components/offers/Flagships";
import Benefits from "@/components/offers/Benefits";
import GlobeSection from "@/components/home/GlobeSection";
import NineStages from "@/components/home/NineStages";
import Evidence from "@/components/home/Evidence";
import ProjectsSplit from "@/components/home/ProjectsSplit";
import CtaClose from "@/components/site/CtaClose";
import HomeFaq from "@/components/home/HomeFaq";
import SectionHead from "@/components/ui/SectionHead";
import SplitHeading from "@/components/motion/SplitHeading";
import { TextLink } from "@/components/ui/Button";

export const metadata: Metadata = pageMeta("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageGraph("/", { faq: HOME_FAQ })} />
      <Hero />

      <Problem />

      <section className="bg-mist py-20 sm:py-24" aria-label="Seven places the money goes">
        <div className="wrap">
          <SectionHead
            align="split"
            n="02"
            tone="red"
            tag="Where it hides"
            title={["Seven places", [{ t: "the money " }, { t: "goes.", tone: "signal" }]]}
            lead="Every loss has a signature on the floor. Open one to see what it looks like in the plant, why it stays invisible, and what we engineer against it."
          />
          <LossExplorer />
        </div>
      </section>

      <section id="audit" className="bg-night-red relative py-20 text-cream sm:py-24" aria-label="The 21-day audit">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            n="03"
            tone="red"
            tag="The offer"
            title={["21 days. Three phases.", [{ t: "A roadmap.", tone: "moon" }]]}
            lead="Understand, analyse, recommend. The audit is fixed in scope and delivered as an engineering assessment with a closing review."
            aside={
              <TextLink href="/audit" dark>
                The full audit breakdown
              </TextLink>
            }
          />
          <AuditStory />
        </div>
      </section>

      <section id="offers" className="bg-white scroll-mt-20 py-20 sm:py-24" aria-label="What we offer">
        <div className="wrap">
          <SectionHead
            align="split"
            n="04"
            tag="What we offer"
            title={["Four verticals.", [{ t: "One engineering standard.", tone: "engine" }]]}
            lead="AI and machine learning, PLC and SCADA level industrial automation, immersive AR / VR / XR and hardware engineering. The team that assesses your plant is the team that builds the fix."
            aside={<TextLink href="/solutions">Everything we offer</TextLink>}
          />
          <OfferTabs />

          <div className="mt-20 border-t border-line pt-14">
            <SectionHead
              align="split"
              tag="Flagship solutions"
              title={["Intelligence for", [{ t: "real industry.", tone: "signal" }]]}
              lead="Same people. Smarter tools. Greater impact. Our verticals working together on the plant floor, for production, maintenance and training."
            />
            <div className="mt-4">
              <Flagships />
            </div>
            <Benefits />
          </div>
        </div>
      </section>      <GlobeSection n="05" />

      <section className="bg-white py-20 sm:py-24" aria-label="The method">
        <div className="wrap">
          <SectionHead
            align="split"
            n="06"
            tag="The method"
            title={["Nine stages from diagnosis to a running system."]}
            lead="The audit is the first three. The other six carry a fix from design through commissioning and into service."
          />
          <NineStages />
        </div>
      </section>

      <section id="evidence" className="bg-blush overflow-hidden py-20 sm:py-24" aria-label="Selected engineering evidence">
        <div className="wrap">
          <SectionHead
            align="split"
            n="07"
            tone="red"
            tag="Selected engineering evidence"
            title={[[{ t: "What the " }, { t: "systems do.", tone: "signal" }]]}
            lead="Project-specific technical facts from documented work. They describe individual systems, not company-wide statistics."
          />
          <Evidence />
        </div>
      </section>

      <section id="record" className="bg-night relative py-20 text-cream sm:py-24" aria-label="Delivery record">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            n="08"
            tag="Delivery record"
            title={["Engineering heritage at", [{ t: "Bona fide Digital Services.", tone: "moon" }]]}
            lead="Immersive interfaces, digital twins, machine vision and predictive maintenance, delivered on live industrial environments."
            aside={
              <TextLink href="/projects" dark>
                All projects &amp; heritage
              </TextLink>
            }
          />

          <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-10">
            <div>
              <p className="eyebrow text-red-coral">Featured case studies</p>
              <SplitHeading lines={["Selected projects."]} className="display mt-3 text-[clamp(1.7rem,3vw,2.4rem)] text-cream" />
            </div>
            <div className="max-w-[28rem]">
              <p className="text-[15.5px] leading-relaxed text-cream/65">
                Five documented systems, from engine assembly lines to underwater monitoring. Scroll the list to preview
                each one.
              </p>
              <div className="mt-3">
                <TextLink href="/projects#heritage" dark>
                  View the heritage record
                </TextLink>
              </div>
            </div>
          </div>

          <ProjectsSplit />
        </div>
      </section>

      {/* order: book a call → questions → next step → footer */}
      <CtaClose after={<HomeFaq n="09" />} />
    </>
  );
}
