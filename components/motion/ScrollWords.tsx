"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(p, range, [0.16, 1], { clamp: true });
  const y = useTransform(p, range, [6, 0], { clamp: true });
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {children}
    </motion.span>
  );
}

/**
 * A paragraph that is read into existence: each word brightens as the
 * paragraph travels up the viewport. Native scroll only; the text is always in
 * the DOM and fully visible under reduced motion.
 */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 52%"] });
  const words = text.split(" ");

  if (reduced) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <Word p={scrollYProgress} range={[i / words.length, (i + 1.5) / words.length]}>
              {w}
            </Word>{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
