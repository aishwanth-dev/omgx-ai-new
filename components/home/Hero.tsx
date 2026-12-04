import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";
import Button from "@/components/ui/Button";
import LineView from "./LineView";
import ClientMarquee from "./ClientMarquee";
import HandNote from "./HandNote";

/**
 * Opener, in reading order:
 * 1. the offer in two lines, both actions and the handwritten note — all in the first screen;
 * 2. scrolling down: the plant console, which plays the audit-then-fix story;
 * 3. the organisations strip, then the three standing numbers.
 */
export default function Hero() {
  return (
    <section className="bg-hero relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="grid-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]" aria-hidden="true" />

      {/* 1 — the offer */}
      <div className="wrap flex min-h-[min(84svh,780px)] flex-col items-center justify-center pb-16 pt-32 text-center sm:pt-36">
        <Reveal preset="blur">
          <span className="inline-flex items-center gap-2.5 rounded-[10px] bg-white py-1 pl-1 pr-3 text-[12.5px] font-medium text-soft shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_6px_16px_-10px_rgba(6,19,38,0.3)]">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[7px] bg-red px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-cream">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cream" aria-hidden="true" />
              21-DAY AUDIT
            </span>
            <span className="hidden whitespace-nowrap sm:inline">Think beyond. Engineer what&apos;s next.</span>
            <span className="whitespace-nowrap sm:hidden">Fixed scope · 3 phases</span>
          </span>
        </Reveal>

        <h1 id="hero-title" className="sr-only">
          Your plant is losing money. We find and fix it in 21 days – pay from savings.
        </h1>
        <div aria-hidden="true">
          <SplitHeading
            as="p"
            immediate
            delay={0.1}
            stagger={0.05}
            className="display mx-auto mt-7 text-[clamp(2.2rem,5.2vw,4.4rem)] text-ink"
            lines={[
              [{ t: "Your plant is " }, { t: "losing money.", tone: "signal" }],
              [{ t: "We find and " }, { t: "fix it", tone: "engine" }, { t: " in 21 days –" }],
              "Pay from savings.",
            ]}
          />
        </div>

        <Reveal preset="up" delay={0.55}>
          <div className="relative mt-9 flex flex-col items-center gap-2.5 sm:flex-row">
            <Button href="/contact" variant="primary" arrow className="!min-h-[50px] !px-6 !text-[15px]">
              Book your 21-day audit
            </Button>
            <Button href="/audit" variant="dark" className="!min-h-[50px] !px-6 !text-[15px]">
              See how the audit works
            </Button>
            {/* desktop: the note sits below-left of the primary button, its arrow rising into the button */}
            <HandNote className="absolute right-[calc(100%+30px)] top-[22px] hidden lg:flex" />
          </div>
        </Reveal>
      </div>

      {/* 2 — the line view */}
      <div className="wrap pb-16 sm:pb-20">
        <Reveal preset="blur">
          <p className="mx-auto mb-6 max-w-[40rem] text-center text-[15px] leading-relaxed text-soft">
            A fixed-scope 21-day engineering audit on your factory floor, followed by end-to-end execution across AI,
            industrial automation, immersive systems and embedded hardware.
          </p>
        </Reveal>
        <Reveal preset="up">
          <LineView />
        </Reveal>
      </div>

      {/* 3 — who, then the numbers */}
      <ClientMarquee />
      <div className="border-b border-line bg-white">
        <dl className="wrap grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { label: "Years on factory floors", value: <CountUp to={12} />, note: "years on factory floors" },
            { label: "Industrial projects", value: <CountUp to={100} suffix="+" />, note: "industrial projects" },
            { label: "Payment model", value: <span className="text-red">Paid</span>, note: "from verified savings" },
          ].map((s) => (
            <Reveal key={s.label} preset="up">
              <div className="flex items-baseline gap-3 px-1 py-7 sm:justify-center sm:px-6">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[clamp(1.9rem,3vw,2.5rem)] font-semibold tracking-[-0.035em]">{s.value}</dd>
                <dd className="text-[14px] text-muted">{s.note}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
