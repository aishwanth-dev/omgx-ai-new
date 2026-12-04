import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { Tag } from "@/components/ui/SectionHead";

const NEXT = [
  ["01", "We read the brief", "An engineer reviews what you send, not a sales team."],
  ["02", "A scoping conversation", "30 minutes on the operation, the losses and what systems already exist on the floor."],
  ["03", "A written scope", "Either an audit proposal with dates and access requirements, or a direct engineering route."],
];

/** Book-a-call form at the foot of every page. The nav "Book a call" button scrolls here. */
export default function BookCall() {
  return (
    <section id="book-call" className="bg-mist scroll-mt-20 py-20 sm:py-24" aria-labelledby="book-call-title">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Tag tone="red">Book a call</Tag>
          <SplitHeading
            lines={["Tell us where", [{ t: "it hurts.", tone: "signal" }]]}
            className="h-section mt-5"
          />
          <span id="book-call-title" className="sr-only">
            Book a call
          </span>
          <Reveal preset="blur" delay={0.1}>
            <p className="lead mt-5 max-w-[30rem]">
              Describe the operation and the loss in plain terms. If we are the right team for it, the next step is a
              scoping conversation — not a pitch deck.
            </p>
          </Reveal>
          <ol className="mt-8 grid gap-2">
            {NEXT.map(([n, t, b], i) => (
              <Reveal as="li" key={n} preset="left" delay={0.05 * i}>
                <div className="flex gap-4 rounded-[14px] bg-white p-4 shadow-[0_0_0_1px_rgba(10,18,34,0.06)]">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-ink text-[11px] font-semibold text-cream">
                    {n}
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-semibold">{t}</span>
                    <span className="block text-[13.5px] leading-relaxed text-muted">{b}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mt-5 text-[13px] text-muted">
            Prefer email?{" "}
            <a href="mailto:hello@omgx.ai" className="font-medium text-blue underline-offset-4 hover:underline">
              hello@omgx.ai
            </a>
          </p>
        </div>

        <Reveal preset="scale" amount={0.02}>
          <div className="rounded-[22px] bg-white p-6 shadow-[0_0_0_1px_rgba(10,18,34,0.07),0_1px_2px_rgba(6,19,38,0.05),0_30px_60px_-34px_rgba(6,19,38,0.35)] sm:p-8">
            <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em]">Start with the audit.</h3>
            <p className="mb-6 mt-1 text-[13px] text-muted">
              Fields marked <span className="text-red">*</span> are required.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
