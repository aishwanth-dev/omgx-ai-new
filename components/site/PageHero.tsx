import type { ReactNode } from "react";
import SplitHeading, { type Line } from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import { Tag } from "@/components/ui/SectionHead";

/** Secondary-page opener: paper white, engineering grid, lamp in the top-left corner, title rising into place. */
export default function PageHero({
  tag,
  title,
  lead,
  meta = [],
  children,
}: {
  tag: string;
  title: Line[];
  lead: ReactNode;
  meta?: string[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-masthead relative overflow-hidden border-b border-line pb-14 pt-32 sm:pb-16 sm:pt-36">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
        <div>
          <Reveal preset="blur">
            <Tag>{tag}</Tag>
          </Reveal>
          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            lines={title}
            className="display mt-6 max-w-[18ch] text-[clamp(2.3rem,4.8vw,4.1rem)] text-ink"
          />
        </div>
        <div>
          <Reveal preset="blur" delay={0.35}>
            <p className="lead max-w-[34rem]">{lead}</p>
          </Reveal>
          {meta.length > 0 && (
            <Reveal preset="up" delay={0.5}>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {meta.map((m, i) => (
                  <li
                    key={m}
                    className="inline-flex items-center gap-2 rounded-[9px] bg-white px-3 py-1.5 text-[12.5px] font-medium text-soft shadow-[0_0_0_1px_rgba(10,18,34,0.08)]"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-red" : "bg-blue"}`} aria-hidden="true" />
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
        {children && <div className="lg:col-span-2">{children}</div>}
      </div>
    </section>
  );
}
