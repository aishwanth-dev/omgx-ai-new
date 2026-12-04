import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import CtaClose from "@/components/site/CtaClose";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/motion/Reveal";
import SplitHeading from "@/components/motion/SplitHeading";
import Button from "@/components/ui/Button";
import Sketch from "@/components/visuals/Sketch";
import VerticalRows from "@/components/solutions/VerticalRows";

export const metadata: Metadata = {
  description:
    "Industrial automation, applied AI, immersive digital twins and embedded hardware — engineered as one system for real production environments.",
};

const DISCIPLINES = [
  { n: "01", title: "AI & Machine Learning", copy: "Models trained on the plant's own history, deployed where an operator can act on them.", art: "vision" },
  { n: "02", title: "Industrial Automation & Robotics", copy: "Control, SCADA and robotic cells integrated around the hardware a line already runs.", art: "scada" },
  { n: "03", title: "Immersive Technologies (AR/VR/XR)", copy: "Spatial twins and live plant models that make state and flow readable at a glance.", art: "twin" },
  { n: "04", title: "Hardware Engineering & Integration", copy: "Sensor nodes and edge devices built for the temperature, vibration and access of the site.", art: "data" },
] as const;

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
      <PageHero
        tag="Solutions"
        title={["Four capabilities,", [{ t: "engineered as ", tone: "engine" }, { t: "one system.", tone: "engine" }]]}
        lead="We do not sell a platform and fit the plant to it. The solution is assembled from control engineering, applied AI, immersive interfaces and custom hardware — whatever the diagnosis actually requires."
        meta={["Industrial automation", "Applied AI", "Digital twins", "Embedded hardware"]}
      />

      <section id="disciplines" className="bg-night-red py-20 text-cream sm:py-24">
        <div className="wrap">
          <SectionHead
            align="split"
            dark
            tone="red"
            tag="Disciplines"
            title={["Four disciplines.", [{ t: "One engineering mindset.", tone: "moon" }]]}
            lead="We combine software intelligence with physical engineering. Each discipline stands on its own — the strongest work happens where they meet."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.n} preset="up" delay={i * 0.08}>
                <article className="group flex h-full flex-col rounded-[20px] bg-white/[0.05] p-5 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.09]">
                  <div className="bg-blueprint-dark relative h-40 rounded-[22px] bg-[#071631] ring-1 ring-white/10">
                    <Sketch kind={d.art} dark />
                    <span className="absolute right-3 top-3 font-mono text-[11px] text-red-coral">{d.n}</span>
                  </div>
                  <h3 className="h-card mt-5 text-[18px]">{d.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-cream/65">{d.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="wrap">
          <VerticalRows />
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
