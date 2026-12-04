import SplitHeading from "@/components/motion/SplitHeading";
import Reveal from "@/components/motion/Reveal";
import Accordion from "@/components/ui/Accordion";
import { Tag } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/Button";
import { AUDIT_FAQ, TECH_FAQ } from "@/lib/content";

/** Home-page questions: the audit questions first, then how the engineering works. */
export default function HomeFaq({ n = "09" }: { n?: string }) {
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="home-faq-title">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Tag n={n}>Questions</Tag>
          <SplitHeading lines={["Questions,", [{ t: "answered.", tone: "engine" }]]} className="h-section mt-5" />
          <span id="home-faq-title" className="sr-only">
            Questions
          </span>
          <Reveal preset="blur" delay={0.1}>
            <p className="lead mt-5 max-w-[26rem]">
              What the audit is, what it is not, and how the engineering that follows fits an existing plant.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <TextLink href="/audit">The full audit breakdown</TextLink>
              <TextLink href="/technologies">Technology questions</TextLink>
            </div>
          </Reveal>
        </div>
        <Reveal preset="up">
          <Accordion items={[...AUDIT_FAQ, ...TECH_FAQ]} />
        </Reveal>
      </div>
    </section>
  );
}
