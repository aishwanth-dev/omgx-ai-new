"use client";

import { createElement, Fragment, type CSSProperties } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export type Tone = "signal" | "engine" | "moon" | "muted";
export type Segment = { t: string; tone?: Tone };
export type Line = string | Segment[];

const TONE: Record<Tone, string> = {
  signal: "text-signal",
  engine: "text-engine",
  moon: "text-moon",
  muted: "text-ink/50",
};

const EASE = [0.22, 1, 0.36, 1] as const;

const container = (delay: number, stagger: number): Variants => ({
  hidden: {},
  show: { transition: { delayChildren: delay, staggerChildren: stagger } },
});

const word: Variants = {
  hidden: { y: "118%", rotate: 3.5, opacity: 0 },
  show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

const toSegments = (line: Line): Segment[] => (typeof line === "string" ? [{ t: line }] : line);

/** Tones painted as one gradient across a whole phrase rather than restarting on every word. */
const PHRASE_TONES = new Set<Tone>(["engine"]);

type Word = { w: string; tone?: Tone; style?: Pick<CSSProperties, "backgroundSize" | "backgroundPosition"> };

/**
 * Splits a line into words. Consecutive segments sharing a phrase tone form one run, and
 * each word in the run gets its slice of a single gradient (sized and offset by character
 * position), so "the architecture." reads blue → red end to end.
 */
function toWords(line: Line): Word[] {
  const segs = toSegments(line);
  const out: Word[] = [];
  for (let i = 0; i < segs.length; ) {
    const tone = segs[i].tone;
    const phrase = !!tone && PHRASE_TONES.has(tone);
    let j = i + 1;
    if (phrase) while (j < segs.length && segs[j].tone === tone) j++;
    // segments are joined with a space when rendered, so mirror that here
    const text = segs
      .slice(i, j)
      .map((s) => s.t.trim())
      .join(" ");
    const total = text.length;
    for (const m of text.matchAll(/\S+/g)) {
      const w = m[0];
      const k = m.index ?? 0;
      const style =
        phrase && total > w.length
          ? {
              backgroundSize: `${(total / w.length) * 100}% 100%`,
              backgroundPosition: `${(k / (total - w.length)) * 100}% 0`,
            }
          : undefined;
      out.push({ w, tone, style });
    }
    i = j;
  }
  return out;
}

/**
 * Headline that rises word by word from behind a mask. The full sentence is the
 * accessible name; the animated pieces are hidden from assistive tech. Under
 * reduced motion it renders as plain, fully visible text.
 */
export default function SplitHeading({
  lines,
  as = "h2",
  className = "",
  lineClassName = "block",
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: {
  lines: Line[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const label = lines.map((l) => toSegments(l).map((s) => s.t).join("")).join(" ");

  const body = lines.map((line, li) => {
    const words = toWords(line);
    return (
      <span key={li} className={lineClassName}>
        {words.map(({ w, tone, style }, wi) => {
          const cls = `inline-block ${tone ? TONE[tone] : ""}`;
          return (
            <Fragment key={wi}>
              {/* mask padded on every side so descenders, overhangs and gradient paint are never cropped */}
              <span className="-mx-[0.06em] -mb-[0.24em] -mt-[0.06em] inline-block overflow-hidden px-[0.06em] pb-[0.24em] pt-[0.06em] align-bottom">
                {reduced ? (
                  <span className={cls} style={style}>
                    {w}
                  </span>
                ) : (
                  <motion.span variants={word} className={cls} style={style}>
                    {w}
                  </motion.span>
                )}
              </span>
              {wi < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    );
  });

  if (reduced) return createElement(as, { className, "aria-label": label }, body);

  const Tag = motion[as] as typeof motion.h2;
  return (
    <Tag
      className={className}
      aria-label={label}
      variants={container(delay, stagger)}
      initial="hidden"
      {...(immediate
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } })}
    >
      <span aria-hidden="true">{body}</span>
    </Tag>
  );
}
