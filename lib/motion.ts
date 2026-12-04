import type { TargetAndTransition } from "framer-motion";

/**
 * `pathLength` targets for SVG stroke drawing. framer-motion 11's types clash
 * with @types/react 18.3 on this one SVG key, so the cast lives here once.
 */
export const pl = (v: number, extra: Record<string, number> = {}): TargetAndTransition =>
  ({ pathLength: v, ...extra }) as unknown as TargetAndTransition;

/** Same as `pl`, typed for the `initial` prop. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const plFrom = (v: number, extra: Record<string, number> = {}): any => ({ pathLength: v, ...extra });
