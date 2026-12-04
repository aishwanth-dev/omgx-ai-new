"use client";

import { useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { MARKERS } from "@/lib/site";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/SectionHead";

const Globe = dynamic(() => import("@/components/visuals/Globe"), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#14306a,#071631_70%)]" />,
});

export default function GlobeSection({ n = "05", showHead = true }: { n?: string; showHead?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section
      className="bg-night relative overflow-hidden py-20 text-cream sm:py-24"
      {...(showHead ? { "aria-labelledby": "globe-title" } : { "aria-label": "International engineering experience" })}
    >
      <div className="bg-blueprint-dark pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div>
          {showHead && (
            <>
              <Tag n={n} dark>
                International engineering experience
              </Tag>
              <SplitHeading lines={["Engineering", "beyond borders."]} className="h-section mt-6 text-cream" />
              <span id="globe-title" className="sr-only">Engineering beyond borders.</span>
            </>
          )}
          <Reveal preset="blur" delay={0.1}>
            <p className="lead mt-6 !text-cream/75">
              Our engineering experience spans multiple international markets, bringing practical automation and
              integration expertise to diverse industrial environments.
            </p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-cream/55">
              OMGX AI is the engineering arm of Bona fide Digital Services LLP. Work is delivered from our Bengaluru
              engineering base, on client sites, and remotely across five time zones.
            </p>
          </Reveal>

          <LayoutGroup id="markets">
            <div className="mt-8 grid gap-1.5 sm:grid-cols-2" role="group" aria-label="Markets with engineering experience">
              {MARKERS.map((m, i) => {
                const on = i === active;
                return (
                  <button
                    key={m.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="relative flex items-center gap-3 rounded-[18px] px-4 py-3 text-left"
                  >
                    {on && (
                      <motion.span
                        layoutId="market-on"
                        className="absolute inset-0 rounded-[18px] bg-white/[0.08] ring-1 ring-white/15"
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className={`relative h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-white" : on ? "bg-red-coral" : "bg-blue-bright"}`} />
                    <span className="relative">
                      <span className="block text-[15.5px] font-semibold">{m.name}</span>
                      <span className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-cream/50">{m.role}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p className="mt-6 max-w-[32rem] text-[12.5px] leading-relaxed text-cream/45">
            Geographies of the team&apos;s Industrial automation and engineering experience. Markers do not indicate
            offices or specific deployments.
          </p>
        </div>

        <Reveal preset="scale">
          <div className="relative mx-auto w-full max-w-[560px]">
            <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-[9px] bg-white/[0.08] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-cream/80 ring-1 ring-white/15">
              <span className="relative flex h-2 w-2">
                <span className="ping-soft absolute inset-0 rounded-full bg-red-coral" />
                <span className="relative h-2 w-2 rounded-full bg-red-coral" />
              </span>
              Bengaluru hub
            </span>
            <div className="aspect-square w-full">
              <Globe markers={MARKERS} originKey="india" active={active} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
