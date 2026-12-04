"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, animate, motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const FONT = "FA Schibsted Grotesk, system-ui, sans-serif";

/* One sample line, four moments: we look, we find, we fix, it runs. Sample data only. */
const PHASES = [
  { key: "observe", label: "Observe", ms: 3600, note: "We walk the line and measure it as it actually runs." },
  { key: "find", label: "Find", ms: 4000, note: "The loss is traced to one station — the line waits on it." },
  { key: "fix", label: "Fix", ms: 3800, note: "We engineer the answer: sensing, control and an edge link." },
  { key: "run", label: "Run", ms: 5200, note: "The line runs even, validated against the baseline." },
] as const;
type Key = (typeof PHASES)[number]["key"];

const X = [110, 290, 470, 650]; // station centres
const NAMES = ["PRESS", "ROBOT", "WELD", "INSPECT"];

function Icon({ n, x, c }: { n: number; x: number; c: string }) {
  const p = { stroke: c, strokeWidth: 1.6, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (n === 0) return <path {...p} d={`M${x - 14} 104 h28 M${x} 104 v14 M${x - 10} 118 h20 v6 h-20 Z`} />;
  if (n === 1) return <path {...p} d={`M${x - 12} 128 h12 v-10 l12 -12 l8 4 M${x + 20} 110 l4 6 M${x + 20} 110 l6 -2`} />;
  if (n === 2) return <path {...p} d={`M${x - 12} 124 l12 -18 M${x + 2} 106 l6 -6 M${x + 6} 112 l8 -2 M${x + 4} 118 l7 4`} />;
  return <path {...p} d={`M${x - 14} 114 c 8 -10, 20 -10, 28 0 c -8 10, -20 10, -28 0 Z M${x} 114 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`} />;
}

export default function LineView() {
  const reduced = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const inView = useInView(host, { amount: 0.35 });
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [tick, setTick] = useState(0);
  const phase = reduced ? PHASES[3] : PHASES[i];
  const k: Key = phase.key;
  const run = !reduced && inView && !hold;

  useEffect(() => {
    if (!run) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % PHASES.length), PHASES[i].ms);
    return () => window.clearTimeout(id);
  }, [run, i, tick]);

  const [oee, setOee] = useState(62.4);
  useEffect(() => {
    const c = animate(oee, k === "run" ? 74.8 : 62.4, { duration: 1.4, ease: EASE, onUpdate: setOee });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  const found = k === "find";
  const fixed = k === "fix" || k === "run";
  const smooth = k === "run";

  return (
    <div ref={host} className="mx-auto w-full max-w-[920px]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div
        className="rounded-[22px] bg-white p-2 shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_2px_4px_rgba(6,19,38,0.04),0_40px_80px_-44px_rgba(6,19,38,0.45)]"
        role="region"
        aria-label="A sample production line: observe, find, fix and run"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-2 pt-1.5 sm:px-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className={`ping-soft absolute inset-0 rounded-full ${found ? "bg-red" : "bg-blue-bright"}`} />
              <span className={`relative h-2 w-2 rounded-full ${found ? "bg-red" : "bg-blue-bright"}`} />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-ink">LINE A</span>
            <span className="hidden text-[11px] tracking-[0.08em] text-muted sm:inline">· final assembly · sample</span>
          </div>
          <LayoutGroup id="lineview">
            <div className="flex rounded-[10px] bg-paper p-1 ring-1 ring-line" role="group" aria-label="Phase">
              {PHASES.map((p, n) => {
                const on = p.key === k;
                return (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setI(n);
                      setTick((t) => t + 1);
                    }}
                    className={`relative rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition-colors sm:px-3 ${on ? "text-cream" : "text-muted hover:text-ink"}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="lineview-on"
                        className={`absolute inset-0 rounded-[7px] ${p.key === "find" ? "bg-red" : p.key === "run" ? "bg-blue" : "bg-ink"}`}
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{p.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <div className="bg-blueprint overflow-hidden rounded-[16px] bg-paper ring-1 ring-line">
          <svg viewBox="0 0 760 250" className="w-full" aria-hidden="true">
            {/* edge link, added in Fix */}
            <AnimatePresence>
              {fixed && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <rect x={432} y={20} width={76} height={24} rx={7} fill="#245BDB" />
                  <text x={470} y={36} textAnchor="middle" fontSize="10" fontWeight={600} fontFamily={FONT} fill="#fff" letterSpacing="0.12em">
                    EDGE
                  </text>
                  <motion.path
                    d="M470 44 V84"
                    stroke="#245BDB"
                    strokeWidth="1.4"
                    strokeDasharray="3 4"
                    initial={{ pathLength: 0 } as never}
                    animate={{ pathLength: 1 } as never}
                    transition={{ duration: 0.5 }}
                  />
                  {!reduced && (
                    <circle r={2.6} fill="#245BDB">
                      <animateMotion path="M470 84 V44" dur="1.4s" repeatCount="indefinite" />
                    </circle>
                  )}
                </motion.g>
              )}
            </AnimatePresence>

            {/* stations */}
            {X.map((x, n) => {
              const hot = n === 2;
              const stroke = hot && found ? "#E5484D" : hot && fixed ? "#245BDB" : "#94A3B8";
              const fill = hot && found ? "#FFF1F1" : hot && fixed ? "#EEF4FF" : "#FFFFFF";
              return (
                <g key={x}>
                  <text x={x} y={76} textAnchor="middle" fontSize="10" fontWeight={500} fontFamily={FONT} fill="#334155" letterSpacing="0.12em">
                    {NAMES[n]}
                  </text>
                  <motion.rect x={x - 44} y={86} width={88} height={60} rx={12} strokeWidth={1.6} initial={false} animate={{ stroke, fill }} transition={{ duration: 0.45 }} />
                  <Icon n={n} x={x} c={stroke} />
                  <path d={`M${x - 30} 146 V162 M${x + 30} 146 V162`} stroke="#CBD5E1" strokeWidth="2" />
                  {hot && fixed && (
                    <motion.circle cx={x + 32} cy={96} r={4} fill="#245BDB" initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ transformOrigin: `${x + 32}px 96px` }} />
                  )}
                </g>
              );
            })}

            {/* conveyor */}
            <path d="M30 172 H730" stroke="#D5DDEA" strokeWidth="12" strokeLinecap="round" />
            <path d="M30 172 H730" stroke="#245BDB" strokeWidth="1.4" strokeDasharray="2 12" className={reduced ? "" : "dash-flow"} opacity="0.5" />

            {/* parts: uneven while the loss is live, even once fixed */}
            {!reduced && (
              <g key={smooth ? "even" : "uneven"}>
                {Array.from({ length: smooth ? 6 : 4 }).map((_, n, arr) => (
                  <rect key={n} x={-10} y={-7} width={20} height={13} rx={3} fill={smooth ? "#245BDB" : "#64748B"}>
                    <animateMotion
                      path="M30 166 H730"
                      dur={smooth ? "6s" : "9s"}
                      begin={`-${(n * (smooth ? 6 : 9)) / arr.length}s`}
                      repeatCount="indefinite"
                      calcMode="linear"
                      keyPoints={smooth ? "0;1" : "0;0.55;0.6;1"}
                      keyTimes={smooth ? "0;1" : "0;0.4;0.75;1"}
                    />
                  </rect>
                ))}
              </g>
            )}

            {/* Observe: the scan */}
            {k === "observe" && !reduced && (
              <motion.rect
                key={`scan-${tick}-${i}`}
                y={60}
                width={70}
                height={124}
                rx={10}
                fill="rgba(61,123,255,0.1)"
                stroke="rgba(61,123,255,0.5)"
                strokeDasharray="4 3"
                initial={{ x: 40 }}
                animate={{ x: 650 }}
                transition={{ duration: 3.2, ease: "easeInOut" }}
              />
            )}

            {/* Find: the loss tag */}
            <AnimatePresence>
              {found && (
                <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, delay: 0.2 }}>
                  {!reduced && (
                    <circle cx={470} cy={116} r={40} fill="none" stroke="#E5484D" strokeWidth="1.2">
                      <animate attributeName="r" values="36;56" dur="1.6s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0" dur="1.6s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <path d="M514 100 H560 V40 H580" stroke="#E5484D" strokeWidth="1.3" strokeDasharray="3 3" fill="none" />
                  <rect x={580} y={28} width={120} height={24} rx={7} fill="#E5484D" />
                  <text x={640} y={44} textAnchor="middle" fontSize="10" fontWeight={600} fontFamily={FONT} fill="#fff" letterSpacing="0.1em">
                    LOSS FOUND
                  </text>
                </motion.g>
              )}
            </AnimatePresence>

            {/* Run: the loop closes */}
            <motion.path
              d="M650 190 C650 236 110 236 110 190"
              fill="none"
              stroke="#245BDB"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: smooth ? 1 : 0, opacity: smooth ? 1 : 0 } as never}
              transition={{ duration: reduced ? 0 : 1.1, ease: EASE }}
            />
            <AnimatePresence>
              {smooth && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.7 }}>
                  <rect x={322} y={214} width={116} height={22} rx={7} fill="#0A1222" />
                  <text x={380} y={229} textAnchor="middle" fontSize="9.5" fontWeight={600} fontFamily={FONT} fill="#ECE7DF" letterSpacing="0.12em">
                    LOOP CLOSED
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
        </div>

        <div className="grid items-center gap-2 px-2 pb-1 pt-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-3">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={k}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[13px] text-soft"
              aria-live="polite"
            >
              {phase.note}
            </motion.p>
          </AnimatePresence>
          <div className="flex items-center gap-3 rounded-[11px] bg-ink px-3.5 py-2 text-cream">
            <span className="text-[10px] uppercase tracking-[0.14em] text-cream/55">OEE · sample</span>
            <span className="text-[18px] font-semibold tabular-nums tracking-[-0.03em]">{oee.toFixed(1)}%</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.12em] text-muted">Sample line — not a customer result</p>
    </div>
  );
}
