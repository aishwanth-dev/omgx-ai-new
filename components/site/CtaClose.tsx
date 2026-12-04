import type { ReactNode } from "react";
import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import BookCall from "@/components/site/BookCall";

/* Engineering tags that hang around the statement on wide screens. */
const TAGS = [
  { t: "LOSS-01", pos: "left-[3%] top-[22%]", r: -6, red: true, d: "0s" },
  { t: "21 DAYS", pos: "right-[4%] top-[16%]", r: 5, d: "-1.8s" },
  { t: "SCADA", pos: "left-[7%] bottom-[20%]", r: 4, d: "-3.2s" },
  { t: "FAT / SAT", pos: "right-[7%] bottom-[24%]", r: -5, d: "-4.4s" },
];

const STEPS = ["21-day audit", "Prioritised roadmap", "Engineered fix", "Paid from savings"];

/**
 * Page close, in order: the Book-a-call form, anything passed as `after`
 * (the home page puts its questions here), then the "Next step" band.
 */
export default function CtaClose({
  title = "Start with the losses, not the technology.",
  body = "A 21-day operations audit maps where your plant loses value and returns a prioritised engineering roadmap. No software sale attached.",
  primary = { href: "/contact", label: "Book your 21-day audit" },
  secondary = { href: "/audit", label: "See how the audit works" },
  form = true,
  after,
}: {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  form?: boolean;
  after?: ReactNode;
}) {
  return (
    <>
      {form && <BookCall />}
      {after}
      <section className="bg-closer relative isolate overflow-hidden text-cream" aria-label="Next step">
        <div className="bg-blueprint-dark pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_45%,#000,transparent)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-coral/70 to-transparent" aria-hidden="true" />

        <div className="wrap relative py-20 text-center sm:py-28">
          {TAGS.map((g) => (
            <span
              key={g.t}
              className={`bob absolute hidden rounded-[10px] px-3 py-2 text-[10.5px] font-semibold tracking-[0.12em] shadow-[0_18px_36px_-16px_rgba(0,0,0,0.7)] lg:block ${g.pos} ${
                g.red ? "bg-red text-cream" : "bg-cream text-ink"
              }`}
              style={{ ["--r" as string]: `${g.r}deg`, animationDelay: g.d }}
              aria-hidden="true"
            >
              {g.t}
            </span>
          ))}

          <span className="eyebrow inline-flex items-center gap-2 rounded-[9px] bg-white/[0.07] px-3 py-1.5 text-cream/80 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-red-coral" aria-hidden="true" />
            Next step
          </span>
          <SplitHeading
            lines={[[{ t: title, tone: "moon" }]]}
            className="display mx-auto mt-6 max-w-[16ch] text-[clamp(2.1rem,5vw,4.2rem)] text-cream"
          />
          <Reveal preset="blur" delay={0.15}>
            <p className="mx-auto mt-5 max-w-[36rem] text-[15.5px] leading-relaxed text-cream/70">{body}</p>
          </Reveal>
          <Reveal preset="up" delay={0.25}>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
              <Button href={primary.href} variant="red" arrow className="!min-h-[50px] !px-6 !text-[15px]">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="glass" className="!min-h-[50px] !px-6 !text-[15px]">
                {secondary.label}
              </Button>
            </div>
          </Reveal>

          {/* the engagement, as one line */}
          <Reveal preset="up" delay={0.35}>
            <ol className="mx-auto mt-12 grid max-w-[760px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0" aria-label="How an engagement runs">
              {STEPS.map((s, i) => (
                <li key={s} className="relative flex flex-col items-center gap-2 px-2">
                  {i > 0 && <span className="absolute right-1/2 top-[13px] hidden h-px w-full bg-white/15 sm:block" aria-hidden="true" />}
                  <span
                    className={`relative flex h-[26px] w-[26px] items-center justify-center rounded-[8px] text-[10.5px] font-semibold ${
                      i === 3 ? "bg-red text-cream" : "bg-white/10 text-cream ring-1 ring-white/15"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[12.5px] text-cream/70">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
