import type { ReactNode } from "react";
import SplitHeading, { type Line } from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";

/** Numbered chapter label: a mono index chip and a label, red or blue by meaning. */
export function Tag({
  n,
  children,
  tone = "blue",
  dark = false,
}: {
  n?: string;
  children: ReactNode;
  tone?: "blue" | "red";
  dark?: boolean;
}) {
  const dot = tone === "red" ? "bg-red" : "bg-blue-bright";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[10px] py-1 pl-1 pr-3 ${
        dark ? "bg-white/[0.07] text-cream/80 ring-1 ring-white/10" : "bg-white text-soft shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_4px_12px_-8px_rgba(6,19,38,0.3)]"
      }`}
    >
      {n ? (
        <span
          className={`rounded-[7px] px-1.5 py-0.5 text-[10px] font-semibold text-cream ${tone === "red" ? "bg-red" : "bg-blue"}`}
        >
          {n}
        </span>
      ) : (
        <span className={`ml-1.5 h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      )}
      <span className="eyebrow">{children}</span>
    </span>
  );
}

export default function SectionHead({
  n,
  tag,
  tone = "blue",
  title,
  lead,
  align = "left",
  dark = false,
  aside,
  id,
}: {
  n?: string;
  tag: string;
  tone?: "blue" | "red";
  title: Line[];
  lead?: ReactNode;
  align?: "left" | "center" | "split";
  dark?: boolean;
  aside?: ReactNode;
  id?: string;
}) {
  const leadCls = `lead ${dark ? "!text-cream/70" : ""}`;
  if (align === "split") {
    return (
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-end md:gap-16">
        <div>
          <Tag n={n} tone={tone} dark={dark}>
            {tag}
          </Tag>
          <SplitHeading lines={title} className={`h-section mt-6 ${dark ? "text-cream" : ""}`} />
        </div>
        <Reveal preset="blur" delay={0.15}>
          {lead && <div className={leadCls}>{lead}</div>}
          {aside && <div className="mt-6">{aside}</div>}
        </Reveal>
      </div>
    );
  }
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-[52rem] text-center" : "max-w-[46rem]"} id={id}>
      <Tag n={n} tone={tone} dark={dark}>
        {tag}
      </Tag>
      <SplitHeading lines={title} className={`h-section mt-6 ${dark ? "text-cream" : ""}`} />
      {lead && (
        <Reveal preset="blur" delay={0.15}>
          <div className={`${leadCls} mt-6 ${center ? "mx-auto max-w-[40rem]" : ""}`}>{lead}</div>
        </Reveal>
      )}
      {aside && <div className="mt-6">{aside}</div>}
    </div>
  );
}
