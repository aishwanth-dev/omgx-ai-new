"use client";

import { motion, useReducedMotion } from "framer-motion";
import { pl, plFrom } from "@/lib/motion";
import { useBookCall } from "@/components/site/Nav";

/**
 * Handwritten aside: "Schedule a free call now", with a sketched arrow that
 * rises from above the text and curves up-right into the primary button.
 * Clicking it opens the book-a-call form.
 */
export default function HandNote({ className = "", up = false }: { className?: string; up?: boolean }) {
  const reduced = useReducedMotion();
  const bookCall = useBookCall();
  const draw = (delay: number, duration: number) => ({
    initial: reduced ? false : plFrom(0),
    animate: pl(1),
    transition: { duration, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <a href="#book-call" onClick={bookCall} className={`group flex w-max flex-col items-end text-red ${className}`}>
      {/* tail starts over the end of the text; the head points right, into the button */}
      <svg width="70" height="38" viewBox="0 0 70 38" fill="none" aria-hidden="true" className={up ? "-mr-2" : "-mr-7"}>
        <motion.path d={up ? "M6 36 C 24 34, 42 26, 46 5" : "M6 36 C 10 22, 26 9, 62 8"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...draw(0.9, 0.7)} />
        <motion.path d={up ? "M40 11 L46 4 L52 11" : "M55 3 L63 8 L56 14"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...draw(1.5, 0.25)} />
      </svg>
      <motion.span
        className="font-hand mt-1 whitespace-nowrap text-[21px] leading-none transition-transform duration-300 group-hover:-translate-y-0.5"
        initial={reduced ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
      >
        Schedule a free call now
      </motion.span>
    </a>
  );
}
