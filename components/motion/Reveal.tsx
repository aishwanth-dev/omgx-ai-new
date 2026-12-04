"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const PRESETS = {
  up: { opacity: 0, y: 28 },
  blur: { opacity: 0, y: 12 },
  scale: { opacity: 0, scale: 0.94, y: 18 },
  left: { opacity: 0, x: -28 },
  right: { opacity: 0, x: 28 },
} as const;

type Preset = keyof typeof PRESETS;

/** One entrance per element, chosen for its role (cards rise, panels scale, captions focus). */
export default function Reveal({
  children,
  preset = "up",
  delay = 0,
  className = "",
  as = "div",
  amount = 0.2,
}: {
  children: ReactNode;
  preset?: Preset;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "span";
  amount?: number;
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;
  const to = { opacity: 1, x: 0, y: 0, scale: 1 };
  return (
    <Tag
      className={className}
      initial={reduced ? false : PRESETS[preset]}
      whileInView={to}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
