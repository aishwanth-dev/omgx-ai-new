import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import GlobeLazy from "@/components/visuals/GlobeLazy";
import Reveal from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import ProjectsDirectory from "@/components/projects/ProjectsDirectory";
import { COUNTRIES, OMGX_STATUS } from "@/lib/content";
import LogoTrack from "@/components/site/LogoTrack";
import { SHORT } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "Projects delivered by Bona fide Digital Services, our previous company — and the current status of OMGX AI work. Clearly attributed, nothing invented.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        tag="Projects & heritage"
        title={["A delivery record,", [{ t: "honestly attributed.", tone: "engine" }]]}
        lead="Our engineering heritage was built at Bona fide Digital Services, our previous company. The programmes below were delivered there. OMGX AI's own work is listed separately, with its status stated plainly."
        meta={["Documented programmes", "6 markets", "Predecessor disclosure", "No invented outcomes"]}
      />

      <section id="heritage" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="Our engineering heritage"
            title={["Built at Bona fide", [{ t: "Digital Services.", tone: "engine" }]]}
            lead="Bona fide Digital Services is our previous company. These industrial programmes — SCADA monitoring, automation, test rigs and process control — were delivered during that period, and are attributed to it here."
            aside={
              <p className="text-[13.5px] leading-relaxed text-muted">
                Project descriptions are limited to the stated scope. No outcome figures are claimed.
              </p>
            }
          />

          {/* organisations served */}
          <div className="mt-14 rounded-[20px] bg-paper py-6 ring-1 ring-line">
            <p className="px-6 text-center text-[13.5px] text-muted">
              Organisations OMGX AI / Bona fide Digital Services has worked with across manufacturing and public
              infrastructure.
            </p>
            <LogoTrack className="mt-5" />
          </div>

          <ProjectsDirectory />

          <Reveal preset="blur">
            <p className="mt-10 rounded-[22px] bg-red-blush p-5 text-[14px] leading-relaxed text-soft">
              Bona fide Digital Services was the predecessor company. OMGX AI is a separate entity; heritage work is not
              presented as OMGX AI delivery.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="markets" className="bg-night scroll-mt-24 py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tag="Markets"
            title={["Served industry", [{ t: "in six markets.", tone: "moon" }]]}
            lead="Bona fide Digital Services has engineering experience across six markets. Markers describe the team's experience geography, never offices or specific deployments."
          />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
            <Reveal preset="scale" className="lg:order-2">
              <GlobeLazy />
            </Reveal>
            <ol className="grid gap-2 sm:grid-cols-2 lg:order-1">
              {COUNTRIES.map((c, i) => (
                <Reveal as="li" key={c.name} preset="up" delay={i * 0.04} className={i === 0 ? "sm:col-span-2" : ""}>
                  <div className="flex h-full gap-4 rounded-[16px] bg-white/[0.04] p-4 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.07]">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] text-[12px] font-semibold ${
                        i === 0 ? "bg-cream text-ink" : "bg-blue text-cream"
                      }`}
                    >
                      {SHORT[c.name] ?? "—"}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{c.name}</h3>
                        <span className="text-[10.5px] uppercase tracking-[0.1em] text-blue-sky">{c.role}</span>
                      </div>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-cream/60">{c.relation}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>        </div>
      </section>

      <section id="omgx" className="bg-white py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            tag="OMGX AI"
            title={["What we have done", [{ t: "under OMGX AI.", tone: "engine" }]]}
            lead="Kept separate from the heritage record, so that neither is overstated. Completed client work is published only when the client has cleared it for reference."
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <Reveal preset="up">
              <div className="flex h-full flex-col rounded-[20px] bg-paper p-7 ring-1 ring-line sm:p-9">
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full border-2 border-muted" aria-hidden="true" />
                  <span className="eyebrow text-muted">Completed engagements</span>
                </span>
                <p className="mt-5 text-[16px] leading-relaxed text-soft">{OMGX_STATUS.completed}</p>
                <div className="mt-auto pt-6">
                  <TextLink href="/contact">Discuss a first engagement</TextLink>
                </div>
              </div>
            </Reveal>
            <Reveal preset="up" delay={0.08}>
              <div className="h-full rounded-[20px] bg-ink p-7 text-cream sm:p-9">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="ping-soft absolute inset-0 rounded-full bg-red-coral" />
                    <span className="relative h-3 w-3 rounded-full bg-red-coral" />
                  </span>
                  <span className="eyebrow text-cream/70">Ongoing prototypes — internal</span>
                </span>
                <ul className="mt-5 flex flex-col gap-2">
                  {OMGX_STATUS.prototypes.map((p) => (
                    <li key={p} className="rounded-[16px] bg-white/[0.06] px-4 py-3 text-[15px] ring-1 ring-white/10">
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[13px] text-cream/50">Internal capability prototypes. No client, site or deployment is implied.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaClose
        title="The next programme can carry your name."
        body="If your plant has an operational problem that existing systems cannot see, that is exactly the work we take on."
        primary={{ href: "/contact", label: "Start a conversation" }}
        secondary={{ href: "/technologies", label: "See the stack" }}
      />
    </>
  );
}
