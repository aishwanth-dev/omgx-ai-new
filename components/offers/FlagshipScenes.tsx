"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Scenes for the three flagship solutions. Each scene is a technical drawing of
 * the real equipment that plays one short, logical sequence on a loop, with the
 * live readouts as HTML panels above it so text stays readable on any screen.
 * Under reduced motion every scene rests on a resolved frame.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;
export const C = {
  ink: "#0A1222",
  line: "#22304A",
  mid: "#8A96AB",
  faint: "#D5DCE8",
  hair: "#E8ECF3",
  paper: "#F7F8FB",
  mist: "#EAF1FF",
  white: "#FFFFFF",
  blue: "#245BDB",
  bright: "#3D7BFF",
  sky: "#A9C6FF",
  red: "#E5484D",
  amber: "#F5A524",
  green: "#22A06B",
  steel: "#C3CCDA",
  steelDark: "#9AA6BA",
  box: "#D8B98E",
  boxDark: "#B9976A",
  tape: "#EAD7B5",
};
export const FONT = "FA Schibsted Grotesk, system-ui, sans-serif";

/* ---------------------------------------------------------------- shared */

/** Plays a list of steps (each with its own duration) on a loop while `on`. */
export function useSequence<T extends { d: number }>(steps: T[], on: boolean, rest: number) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || !on) return;
    const t = setTimeout(() => setI((v) => (v + 1) % steps.length), steps[i].d);
    return () => clearTimeout(t);
  }, [i, on, reduced, steps]);
  return reduced ? rest : i;
}

/** Eases a displayed number towards `to`. */
export function useCount(to: number, ms = 800) {
  const [v, setV] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(a + (to - a) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
      else from.current = to;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return v;
}

/** SVG label. */
export const T = ({ x, y, children, size = 10, fill = C.mid, weight = 600, anchor = "start", ls = 0.6 }: { x: number; y: number; children: ReactNode; size?: number; fill?: string; weight?: number; anchor?: "start" | "middle" | "end"; ls?: number }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT} textAnchor={anchor} letterSpacing={ls}>
    {children}
  </text>
);

/** Tweens a list of angles towards `to` (ease-in-out), for joints driven in joint space. */
function useAngles(to: number[], ms: number) {
  const [v, setV] = useState(to);
  const cur = useRef(to);
  const key = to.map((n) => n.toFixed(2)).join(",");
  useEffect(() => {
    const from = cur.current;
    const goal = key.split(",").map(Number);
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = ms <= 0 ? 1 : Math.min(1, (t - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const next = goal.map((g, n) => from[n] + (g - from[n]) * e);
      cur.current = next;
      setV(next);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [key, ms]);
  return v;
}

/** A joint: children are drawn relative to the pivot at (0,0). */
const Joint = ({ x, y, deg, children }: { x: number; y: number; deg: number; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${deg.toFixed(2)})`}>{children}</g>
);

/** A flat readout panel (HTML, so it reflows on small screens). */
export function Panel({ title, meta, dot, children }: { title: string; meta?: string; dot?: string; children: ReactNode }) {
  return (
    <div className="rounded-[14px] bg-white p-3.5 ring-1 ring-line">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">{title}</span>
        {meta && (
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-soft">
            {dot && <span className="h-1.5 w-1.5 rounded-full transition-colors duration-300" style={{ background: dot }} />}
            {meta}
          </span>
        )}
      </div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

/** Numbered checklist used by all three scenes. */
export function Steps({ items, at, done = false, tone = C.blue }: { items: string[]; at: number; done?: boolean; tone?: string }) {
  return (
    <ol className="flex flex-col gap-1.5">
      {items.map((s, k) => {
        const ok = done || k < at;
        const now = !done && k === at;
        return (
          <li key={s} className={`flex items-center gap-2.5 text-[13px] transition-colors duration-300 ${ok || now ? "text-ink" : "text-muted/60"}`}>
            <span
              className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[9.5px] font-semibold transition-colors duration-300"
              style={{
                background: ok ? C.green : now ? tone : "transparent",
                color: ok || now ? "#fff" : C.mid,
                boxShadow: ok || now ? "none" : `inset 0 0 0 1px ${C.faint}`,
              }}
            >
              {ok ? (
                <svg className="h-2.5 w-2.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 6.2 5 8.6 9.6 3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                k + 1
              )}
            </span>
            <span className={now ? "font-semibold" : "font-medium"}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Layout: readout panels, then the drawing. Same order on every screen size. */
export function Scene({ panels, label, viewBox = "0 0 600 330", children }: { panels: ReactNode; label: string; viewBox?: string; children: ReactNode }) {
  return (
    <figure className="w-full">
      <div className="grid gap-2.5 sm:grid-cols-2">{panels}</div>
      <svg viewBox={viewBox} className="mt-3 block h-auto w-full" role="img" aria-label={label}>
        {children}
      </svg>
    </figure>
  );
}

/* ==========================================================================
   01 · Agentic backend for ANDON / SCADA
   An indexing conveyor feeds a palletising robot. Every cycle the belt moves
   one pitch, the robot picks the end box and stacks it on the pallet.
   After two cycles ST-03 jams: the line stops, the stack light goes red, the
   OMGX agent diagnoses and acts, and the line restarts.
   ========================================================================== */

type AStep = { k: "index" | "pick" | "lift" | "place" | "back" | "fault" | "a1" | "a2" | "a3" | "resume"; d: number };
const CYCLE: AStep[] = [
  { k: "index", d: 900 },
  { k: "pick", d: 800 },
  { k: "lift", d: 650 },
  { k: "place", d: 950 },
  { k: "back", d: 650 },
];
const ANDON_SEQ: AStep[] = [
  ...CYCLE,
  ...CYCLE,
  { k: "fault", d: 1500 },
  { k: "a1", d: 1300 },
  { k: "a2", d: 1300 },
  { k: "a3", d: 1300 },
  { k: "resume", d: 1400 },
];
const AGENT_STEPS = ["Detect stop at ST-03", "Diagnose: feeder sensor F-12", "Notify maintenance · WO-4821", "Restart line"];

// conveyor geometry
const BELT_Y = 252; // belt top
const BOX_W = 36;
const BOX_H = 28;
const PITCH = 64;
const SLOT0 = 34; // left edge of slot 0 (inside the infeed hood)
const slotX = (s: number) => SLOT0 + s * PITCH;
const PICK_SLOT = 5;
const STATION_SLOT = 3;

// robot geometry (shoulder pivot, link lengths)
const SH = { x: 486, y: 252 };
const L1 = 92;
const L2 = 82;
const GRIP = 16; // wrist → bottom of the suction pad
const PALLET_TOP = 300;
const PALLET_X = [540, 576];

/** Two-link inverse kinematics, elbow above the line from shoulder to wrist. */
function ik(tx: number, ty: number) {
  const dx = tx - SH.x;
  const dy = ty - SH.y;
  const d = Math.min(Math.hypot(dx, dy), L1 + L2 - 0.5);
  const c2 = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2);
  const best = [1, -1]
    .map((s) => {
      const a2 = s * Math.acos(Math.max(-1, Math.min(1, c2)));
      const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
      return { a1, a2, ey: SH.y + L1 * Math.sin(a1) };
    })
    .sort((a, b) => a.ey - b.ey)[0];
  const t1 = (best.a1 * 180) / Math.PI;
  const t2 = (best.a2 * 180) / Math.PI;
  return { t1, t2, t3: 90 - t1 - t2 };
}

function useAndon(on: boolean) {
  const i = useSequence(ANDON_SEQ, on, ANDON_SEQ.length - 1);
  const step = ANDON_SEQ[i];
  // count completed cycles to place boxes and fill the pallet
  const [tick, setTick] = useState(6);
  const [stack, setStack] = useState(1);
  const prev = useRef(i);
  useEffect(() => {
    if (prev.current === i) return;
    prev.current = i;
    if (step.k === "index") {
      setTick((t) => t + 1);
      setStack((s) => (s >= 4 ? 0 : s));
    }
    if (step.k === "back") setStack((s) => s + 1);
  }, [i, step.k]);
  return { step, tick, stack };
}

export function AndonScene({ live }: { live: boolean }) {
  const { step, tick, stack } = useAndon(live);
  const k = step.k;
  const fault = k === "fault" || k === "a1" || k === "a2" || k === "a3";
  const agentAt = k === "fault" ? 0 : k === "a1" ? 1 : k === "a2" ? 2 : k === "a3" ? 3 : -1;
  const carrying = k === "lift" || k === "place";
  const picked = k === "lift" || k === "place" || k === "back";
  const oee = useCount(fault ? 61 : 84);
  const output = useCount(tick * 1 + 1180, 600);

  // robot targets for the wrist
  const level = stack >= 2 ? 1 : 0;
  const px = PALLET_X[stack % 2];
  const placeY = PALLET_TOP - BOX_H * (level + 1) - GRIP;
  const pickX = slotX(PICK_SLOT) + BOX_W / 2;
  const pickY = BELT_Y - BOX_H - GRIP;
  const target =
    k === "pick" ? { x: pickX, y: pickY } : k === "lift" ? { x: pickX + 30, y: pickY - 46 } : k === "place" ? { x: px, y: placeY } : { x: 470, y: 150 };
  const goal = ik(target.x, target.y);
  const reduced = useReducedMotion();
  const ms = reduced ? 0 : k === "pick" ? 700 : k === "lift" ? 550 : k === "place" ? 850 : 600;
  const [a1, a2, a3] = useAngles([goal.t1, goal.t2, goal.t3], ms);

  // boxes on the belt: newest at slot 0 (inside the hood)
  const boxes = useMemo(() => {
    const list: { id: number; slot: number }[] = [];
    for (let s = 0; s <= PICK_SLOT; s++) list.push({ id: tick - s, slot: s });
    return list;
  }, [tick]);
  const lightOn = fault ? "red" : k === "resume" ? "amber" : "green";

  const panels = (
    <>
      <Panel title="SCADA · Line 3" meta={fault ? "Stopped" : k === "resume" ? "Restarting" : "Running"} dot={fault ? C.red : k === "resume" ? C.amber : C.green}>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["OEE", `${Math.round(oee)}%`, fault],
            ["Output", Math.round(output).toLocaleString("en-IN"), false],
            ["Fault", fault ? "ST-03" : "None", fault],
          ].map(([l, v, hot]) => (
            <div key={l as string} className="rounded-[10px] bg-paper px-2.5 py-2">
              <span className="block text-[10px] font-medium text-muted">{l}</span>
              <span className={`block whitespace-nowrap text-[15px] font-semibold tabular-nums leading-tight sm:text-[16px] transition-colors ${hot ? "text-red" : "text-ink"}`}>{v}</span>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="OMGX agent" meta={agentAt >= 0 ? "Working" : k === "resume" ? "Resolved" : "Monitoring"} dot={agentAt >= 0 ? C.blue : C.green}>
        <Steps items={AGENT_STEPS} at={agentAt} done={k === "resume"} />
      </Panel>
    </>
  );

  return (
    <Scene panels={panels} viewBox="0 56 600 270" label="Packing line: an indexing conveyor feeds a palletising robot. When station ST-03 jams, the line stops and the OMGX agent diagnoses the fault, notifies maintenance and restarts the line.">
      {/* floor */}
      <path d="M8 318H592" stroke={C.faint} strokeWidth="1.5" />

      {/* conveyor legs + frame */}
      {[60, 190, 320, 410].map((x) => (
        <g key={x}>
          <path d={`M${x} 270V316M${x + 12} 270V316`} stroke={C.line} strokeWidth="2" />
          <path d={`M${x} 288l12 18M${x + 12} 288l-12 18`} stroke={C.faint} strokeWidth="1.2" />
          <path d={`M${x - 4} 317h20`} stroke={C.line} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ))}
      <rect x="22" y={BELT_Y} width="408" height="18" rx="9" fill={C.white} stroke={C.line} strokeWidth="1.8" />
      <g className={fault || k === "pick" || k === "lift" || k === "place" || k === "back" ? "fx-paused" : ""}>
        {Array.from({ length: 13 }).map((_, n) => (
          <g key={n} transform={`translate(${38 + n * 31} ${BELT_Y + 9})`}>
            <circle r="6" fill={C.paper} stroke={C.line} strokeWidth="1.3" />
            <g className="fx-roll">
              <path d="M-6 0h12" stroke={C.mid} strokeWidth="1.2" />
            </g>
          </g>
        ))}
      </g>

      {/* boxes: each keeps its id, so indexing slides it one pitch */}
      {boxes.map(({ id, slot }) =>
        slot === PICK_SLOT && picked ? null : (
          <g key={id} style={{ transform: `translateX(${slotX(slot)}px)`, transition: "transform 0.8s cubic-bezier(0.45,0,0.25,1)" }}>
            <rect x="0" y={BELT_Y - BOX_H} width={BOX_W} height={BOX_H} rx="2" fill={C.box} stroke={C.boxDark} strokeWidth="1.2" />
            <rect x={BOX_W / 2 - 4} y={BELT_Y - BOX_H} width="8" height={BOX_H} fill={C.tape} opacity="0.8" />
            <rect x="5" y={BELT_Y - 12} width="11" height="7" rx="1" fill={C.white} opacity="0.9" />
            {slot === STATION_SLOT && fault && (
              <rect x="-4" y={BELT_Y - BOX_H - 4} width={BOX_W + 8} height={BOX_H + 8} rx="4" fill="none" stroke={C.red} strokeWidth="1.8" strokeDasharray="4 3">
                {live && <animate attributeName="opacity" values="1;0.3;1" dur="0.8s" repeatCount="indefinite" />}
              </rect>
            )}
          </g>
        ),
      )}

      {/* infeed hood hides boxes arriving */}
      <path d="M14 270V176a10 10 0 0 1 10 -10h64a10 10 0 0 1 10 10v94" fill={C.white} stroke={C.line} strokeWidth="1.8" />
      <path d="M26 206h60M26 222h60M26 238h60" stroke={C.hair} strokeWidth="2" />
      <T x={56} y={190} anchor="middle" size={8.5}>INFEED</T>

      {/* ST-03 vision station */}
      <g>
        {(() => {
          const cx = slotX(STATION_SLOT) + BOX_W / 2;
          return (
            <>
              <path d={`M${cx - 40} ${BELT_Y}V150M${cx + 40} ${BELT_Y}V150`} stroke={C.line} strokeWidth="2.2" />
              <rect x={cx - 46} y="138" width="92" height="16" rx="4" fill={C.white} stroke={C.line} strokeWidth="1.8" />
              <T x={cx} y={149.5} anchor="middle" size={8.5} fill={C.ink}>ST-03 · VISION</T>
              <rect x={cx - 9} y="154" width="18" height="12" rx="2" fill={C.ink} />
              <path d={`M${cx - 5} 166 L${cx - 22} ${BELT_Y - BOX_H - 2} H${cx + 22} L${cx + 5} 166Z`} fill={fault ? C.red : C.bright} opacity={fault ? 0.16 : 0.1} />
              {/* stack light */}
              <path d={`M${cx + 58} ${BELT_Y}V132`} stroke={C.line} strokeWidth="2.2" />
              <rect x={cx + 51} y="74" width="14" height="58" rx="3" fill={C.white} stroke={C.line} strokeWidth="1.6" />
              {(["red", "amber", "green"] as const).map((c, n) => {
                const lit = lightOn === c;
                const col = c === "red" ? C.red : c === "amber" ? C.amber : C.green;
                return (
                  <g key={c}>
                    {lit && <circle cx={cx + 58} cy={84 + n * 18} r="12" fill={col} opacity="0.16" />}
                    <rect x={cx + 53} y={77 + n * 18} width="10" height="15" rx="2" fill={lit ? col : C.hair}>
                      {lit && c === "red" && live && <animate attributeName="opacity" values="1;0.35;1" dur="0.8s" repeatCount="indefinite" />}
                    </rect>
                  </g>
                );
              })}
              <rect x={cx + 54} y="66" width="8" height="8" rx="1.5" fill={C.line} />
              {/* signal to SCADA / agent */}
              {fault && live && (
                <g fill="none" stroke={C.red} strokeWidth="1.6" strokeLinecap="round">
                  {[0, 1, 2].map((n) => (
                    <path key={n} d={`M${cx + 70 + n * 6} ${72 - n * 6} a ${12 + n * 7} ${12 + n * 7} 0 0 0 ${-(12 + n * 7)} ${-(8 + n * 4)}`} opacity="0">
                      <animate attributeName="opacity" values="0;1;0" dur="1.2s" begin={`${n * 0.2}s`} repeatCount="indefinite" />
                    </path>
                  ))}
                </g>
              )}
            </>
          );
        })()}
      </g>

      {/* pallet with stacked boxes */}
      <g>
        <rect x="516" y={PALLET_TOP} width="80" height="6" fill={C.boxDark} />
        <path d={`M520 ${PALLET_TOP + 6}v10M556 ${PALLET_TOP + 6}v10M592 ${PALLET_TOP + 6}v10`} stroke={C.boxDark} strokeWidth="4" />
        {Array.from({ length: Math.min(stack, 4) }).map((_, n) => (
          <motion.g key={`p${n}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
            <rect
              x={PALLET_X[n % 2] - BOX_W / 2}
              y={PALLET_TOP - BOX_H * ((n >= 2 ? 1 : 0) + 1)}
              width={BOX_W}
              height={BOX_H}
              rx="2"
              fill={C.box}
              stroke={C.boxDark}
              strokeWidth="1.2"
            />
            <rect x={PALLET_X[n % 2] - 4} y={PALLET_TOP - BOX_H * ((n >= 2 ? 1 : 0) + 1)} width="8" height={BOX_H} fill={C.tape} opacity="0.8" />
          </motion.g>
        ))}
      </g>

      {/* robot: pedestal, two links and a suction gripper that stays vertical */}
      <g>
        <rect x={SH.x - 22} y="300" width="44" height="18" rx="3" fill={C.line} />
        <rect x={SH.x - 13} y={SH.y + 4} width="26" height="46" rx="5" fill={C.white} stroke={C.line} strokeWidth="1.8" />
        <circle cx={SH.x + 10} cy="309" r="2.5" fill={fault ? C.amber : C.green} />
        <Joint x={SH.x} y={SH.y} deg={a1}>
          <rect x="-8" y="-8" width={L1 + 16} height="16" rx="8" fill={C.white} stroke={C.line} strokeWidth="1.8" />
          <Joint x={L1} y={0} deg={a2}>
            <rect x="-6.5" y="-6.5" width={L2 + 13} height="13" rx="6.5" fill={C.white} stroke={C.line} strokeWidth="1.8" />
            <circle r="7" fill={C.blue} />
            <Joint x={L2} y={0} deg={a3}>
              <circle r="5.5" fill={C.blue} />
              <rect x="0" y="-2.5" width={GRIP - 4} height="5" fill={C.line} />
              <rect x={GRIP - 4} y="-12" width="4" height="24" rx="1.5" fill={C.ink} />
              {carrying && (
                <g>
                  <rect x={GRIP} y={-BOX_W / 2} width={BOX_H} height={BOX_W} rx="2" fill={C.box} stroke={C.boxDark} strokeWidth="1.2" />
                  <rect x={GRIP} y="-4" width={BOX_H} height="8" fill={C.tape} opacity="0.8" />
                </g>
              )}
            </Joint>
          </Joint>
          <circle r="9" fill={C.blue} />
        </Joint>
      </g>
    </Scene>
  );
}

/* ==========================================================================
   02 · XR glasses for maintenance
   First-person view through the glasses. The HUD scans the motor end cover,
   locks onto bolt B2, the technician torques it to 12 Nm, the shaft
   alignment is measured at the coupling, and the step is signed off.
   ========================================================================== */

const XR_SEQ = [{ d: 1800 }, { d: 1000 }, { d: 2400 }, { d: 1500 }, { d: 1700 }];
const XR_STEPS = ["Locate cover bolt B2", "Torque to 12 Nm", "Check shaft alignment", "Sign off the step"];
const BOLT = { x: 132, y: 236 };

export function XrScene({ live }: { live: boolean }) {
  const p = useSequence(XR_SEQ, live, 4); // 0 scan · 1 lock · 2 torque · 3 align · 4 done
  const reduced = useReducedMotion();
  const nm = useCount(p >= 2 ? 12 : 0, p === 2 ? 2000 : 250);
  const ratchet = p === 2 && live && !reduced;
  const locked = p >= 1;
  const stepAt = p <= 1 ? 0 : p - 1;
  const arc = 2 * Math.PI * 20;

  const panels = (
    <>
      <Panel title="Work instruction" meta={`Step ${Math.min(stepAt + 1, 4)} of 4`} dot={p === 4 ? C.green : C.blue}>
        <Steps items={XR_STEPS} at={stepAt} done={p === 4} tone={C.red} />
      </Panel>
      <Panel title="Remote expert" meta="Live" dot={C.green}>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-cream">RK</span>
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold text-ink">R. Kumar · Drives engineer</span>
            <span className="mt-1 flex h-3 items-center gap-[3px]" aria-hidden="true">
              {Array.from({ length: 14 }).map((_, n) => (
                <span key={n} className="fx-wave h-3 w-[3px] rounded-full bg-green" style={{ animationDelay: `${n * 0.08}s`, background: C.green }} />
              ))}
            </span>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-[10px] bg-paper px-2.5 py-2">
            <span className="block text-[10px] font-medium text-muted">Torque</span>
            <span className={`block whitespace-nowrap text-[15px] font-semibold tabular-nums leading-tight sm:text-[16px] ${nm >= 11.95 ? "text-green" : "text-ink"}`} style={{ color: nm >= 11.95 ? C.green : undefined }}>
              {nm.toFixed(1)} Nm
            </span>
          </div>
          <div className="rounded-[10px] bg-paper px-2.5 py-2">
            <span className="block text-[10px] font-medium text-muted">Alignment</span>
            <span className="block whitespace-nowrap text-[15px] font-semibold tabular-nums leading-tight sm:text-[16px] text-ink">{p >= 3 ? "0.02 mm" : "—"}</span>
          </div>
        </div>
      </Panel>
    </>
  );

  return (
    <Scene panels={panels} label="View through XR glasses: the display locks onto bolt B2 on a motor end cover, the technician torques it to 12 newton metres, shaft alignment is checked at the coupling and the step is signed off.">
      {/* visor frame */}
      <g stroke={C.sky} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M14 34V14H34M566 14H586V34M586 296V316H566M34 316H14V296" />
      </g>
      <T x={30} y={36} size={8.5} fill={C.blue}>XR · MAINTENANCE MODE</T>

      {/* motor on base frame */}
      <g>
        <rect x="70" y="294" width="470" height="14" rx="3" fill={C.line} />
        <rect x="120" y="278" width="46" height="18" rx="2" fill={C.ink} />
        <rect x="414" y="278" width="46" height="18" rx="2" fill={C.ink} />
        {/* stator housing with cooling fins */}
        <rect x="150" y="122" width="320" height="160" rx="22" fill={C.white} stroke={C.line} strokeWidth="2" />
        {Array.from({ length: 13 }).map((_, n) => (
          <path key={n} d={`M${176 + n * 22} 130V274`} stroke={C.hair} strokeWidth="3" />
        ))}
        {/* nameplate */}
        <rect x="352" y="176" width="96" height="44" rx="4" fill={C.paper} stroke={C.faint} />
        <T x={362} y={192} size={8} fill={C.ink}>MC-2047A</T>
        <path d="M362 202h70M362 210h52" stroke={C.faint} strokeWidth="2" />
        {/* terminal box */}
        <rect x="300" y="92" width="86" height="32" rx="5" fill={C.white} stroke={C.line} strokeWidth="2" />
        <circle cx="372" cy="108" r="5" fill="none" stroke={C.mid} strokeWidth="1.5" />
        {/* end cover with bolts */}
        <rect x="104" y="140" width="56" height="124" rx="14" fill={C.paper} stroke={C.line} strokeWidth="2" />
        {[
          { id: "B1", y: 160 },
          { id: "B2", y: BOLT.y },
        ].map((b) => (
          <g key={b.id}>
            <circle cx={BOLT.x} cy={b.y} r="7" fill={C.steel} stroke={C.line} strokeWidth="1.5" />
            <path d={`M${BOLT.x - 3.5} ${b.y - 2}l3.5 -2 3.5 2v4l-3.5 2 -3.5 -2z`} fill="none" stroke={C.line} strokeWidth="1" />
          </g>
        ))}
        {/* shaft and coupling */}
        <rect x="470" y="192" width="44" height="22" rx="3" fill={C.steelDark} />
        <rect x="512" y="176" width="34" height="54" rx="6" fill={C.white} stroke={C.line} strokeWidth="2" />
        <path d="M529 176v54" stroke={C.faint} strokeWidth="1.5" />
      </g>

      {/* alignment probe on the coupling */}
      {p >= 3 && (
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
          <path d="M529 176V150" stroke={C.green} strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="492" y="124" width="74" height="26" rx="13" fill={C.white} stroke={C.green} strokeWidth="1.4" />
          <circle cx="506" cy="137" r="5" fill={C.green} />
          <path d="M503.6 137.2l1.6 1.7 3.2 -3.4" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <T x={516} y={141} size={9.5} fill={C.ink} ls={0}>0.02 mm</T>
        </motion.g>
      )}

      {/* gloved hand with a torque wrench on B2 */}
      <motion.g
        initial={false}
        animate={ratchet ? { rotate: [0, -14, 0, -14, 0, -14, 0] } : { rotate: 0 }}
        transition={ratchet ? { duration: 2.1, ease: "easeInOut" } : { duration: 0.3 }}
        style={{ transformBox: "view-box", transformOrigin: `${BOLT.x}px ${BOLT.y}px` }}
      >
        <motion.g initial={false} animate={{ x: p === 0 ? 40 : 0, y: p === 0 ? 30 : 0, opacity: p === 0 ? 0 : 1 }} transition={{ duration: 0.6, ease: EASE }}>
          {/* handle */}
          <path d={`M${BOLT.x} ${BOLT.y} L ${BOLT.x - 74} ${BOLT.y + 50}`} stroke={C.line} strokeWidth="8" strokeLinecap="round" />
          <path d={`M${BOLT.x - 44} ${BOLT.y + 30} L ${BOLT.x - 72} ${BOLT.y + 49}`} stroke={C.ink} strokeWidth="11" strokeLinecap="round" />
          <circle cx={BOLT.x} cy={BOLT.y} r="11" fill={C.steelDark} stroke={C.line} strokeWidth="2" />
          {/* gloved hand and forearm entering from the lower left */}
          <path d={`M${BOLT.x - 150} ${BOLT.y + 110} L ${BOLT.x - 80} ${BOLT.y + 56}`} stroke="#2F3E5C" strokeWidth="22" strokeLinecap="round" />
          <path
            d={`M${BOLT.x - 90} ${BOLT.y + 40} q 10 -10 24 -4 l 10 8 q 6 6 0 12 l -10 10 q -14 8 -26 -2 q -8 -12 2 -24 z`}
            fill="#2F3E5C"
            stroke={C.line}
            strokeWidth="1.5"
          />
        </motion.g>
      </motion.g>

      {/* HUD: scan sweep, reticle, torque ring */}
      {p === 0 && live && !reduced && (
        <motion.rect
          x="100"
          width="64"
          height="2"
          rx="1"
          fill={C.bright}
          initial={{ y: 140 }}
          animate={{ y: [140, 262, 140] }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      )}
      <motion.g
        initial={false}
        animate={locked ? { x: BOLT.x, y: BOLT.y, scale: 1 } : { x: [BOLT.x + 40, BOLT.x - 6, BOLT.x + 8, BOLT.x], y: [BOLT.y - 70, BOLT.y - 76, BOLT.y - 10, BOLT.y], scale: 1.25 }}
        transition={locked ? { duration: 0.35, ease: EASE } : { duration: 1.6, ease: "easeInOut" }}
      >
        <circle r="22" fill="none" stroke={locked ? C.red : C.bright} strokeWidth="1.6" strokeDasharray="5 5" />
        <path d="M-30 0h6M24 0h6M0 -30v6M0 24v6" stroke={locked ? C.red : C.bright} strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>
      {p >= 2 && (
        <circle
          cx={BOLT.x}
          cy={BOLT.y}
          r="20"
          fill="none"
          stroke={nm >= 11.95 ? C.green : C.red}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={arc}
          strokeDashoffset={arc * (1 - nm / 12)}
          transform={`rotate(-90 ${BOLT.x} ${BOLT.y})`}
        />
      )}
      {locked && (
        <motion.g initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
          <path d={`M${BOLT.x + 24} ${BOLT.y - 14} L ${BOLT.x + 46} ${BOLT.y - 34} H ${BOLT.x + 64}`} stroke={C.red} strokeWidth="1.3" fill="none" />
          <rect x={BOLT.x + 64} y={BOLT.y - 48} width="98" height="28" rx="6" fill={C.white} stroke={C.red} strokeWidth="1.3" />
          <T x={BOLT.x + 74} y={BOLT.y - 30} size={9.5} fill={C.ink} ls={0}>{p >= 2 ? `B2 · ${nm.toFixed(1)} / 12 Nm` : "B2 · M10 · 12 Nm"}</T>
        </motion.g>
      )}
      {p === 4 && (
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
          <rect x="246" y="236" width="110" height="26" rx="13" fill={C.green} />
          <path d="M261 249.5l3 3 6 -6.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <T x={276} y={253.5} size={10} fill="#fff" ls={0}>Step signed off</T>
        </motion.g>
      )}
    </Scene>
  );
}

/* ==========================================================================
   03 · VR training studio
   Trainee's view inside a virtual press cell (isometric). The press faults;
   the trainee follows the lockout procedure with the controller ray:
   e-stop → isolate power → lock and tag → verify zero energy. Score updates.
   ========================================================================== */

const VR_SEQ = [{ d: 1600 }, { d: 1500 }, { d: 1600 }, { d: 1500 }, { d: 1500 }, { d: 1800 }];
const VR_STEPS = ["Press the e-stop", "Isolate main power", "Apply lock and tag", "Verify zero energy"];

// isometric projection
const ISO = { ox: 300, oy: 228, s: 0.66 };
const iso = (x: number, y: number, z = 0): [number, number] => [ISO.ox + (x - y) * 0.866 * ISO.s, ISO.oy + ((x + y) * 0.5 - z) * ISO.s];
const pts = (...p: [number, number][]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

/** An isometric box: top, left (+y) and right (+x) faces. */
function IsoBox({ x, y, w, d, h, z = 0, top = C.white, left = C.paper, right = C.hair, stroke = C.line }: { x: number; y: number; w: number; d: number; h: number; z?: number; top?: string; left?: string; right?: string; stroke?: string }) {
  const A = iso(x, y, z + h);
  const B = iso(x + w, y, z + h);
  const Cc = iso(x + w, y + d, z + h);
  const D = iso(x, y + d, z + h);
  const E = iso(x + w, y + d, z);
  const F = iso(x, y + d, z);
  const G = iso(x + w, y, z);
  return (
    <g stroke={stroke} strokeWidth="1.4" strokeLinejoin="round">
      <polygon points={pts(D, Cc, E, F)} fill={left} />
      <polygon points={pts(B, Cc, E, G)} fill={right} />
      <polygon points={pts(A, B, Cc, D)} fill={top} />
    </g>
  );
}

export function VrScene({ live }: { live: boolean }) {
  const p = useSequence(VR_SEQ, live, 5); // 0 fault · 1 e-stop · 2 isolate · 3 lock · 4 verify · 5 complete
  const fault = p === 0;
  const stepAt = p === 0 ? 0 : p - 1;
  const score = useCount(p === 5 ? 98 : 40 + p * 12, 700);
  const time = useCount(p === 5 ? 18.4 : 3 + p * 3.1, 700);

  // interaction points in the cell
  const estop = iso(150, 60, 72);
  const isolator = iso(-30, 92, 70);
  const gauge = iso(150, 60, 50);
  const right: [number, number] | null = p === 1 ? estop : p === 2 ? isolator : p === 4 ? gauge : null;
  const left: [number, number] | null = p === 3 ? isolator : null;
  const isolated = p >= 2;
  const locked = p >= 3;
  const ramDown = p === 0;

  const panels = (
    <>
      <Panel title="Procedure · Lockout" meta={p === 5 ? "Complete" : fault ? "Fault active" : "In progress"} dot={p === 5 ? C.green : fault ? C.red : C.blue}>
        <Steps items={VR_STEPS} at={p === 0 ? -1 : stepAt} done={p === 5} />
      </Panel>
      <Panel title="Assessment" meta="Module 3 · Press cell" dot={C.blue}>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Score", `${Math.round(score)}`],
            ["Time", `${time.toFixed(1)} s`],
            ["Errors", "0"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-[10px] bg-paper px-2.5 py-2">
              <span className="block text-[10px] font-medium text-muted">{l}</span>
              <span className="block whitespace-nowrap text-[15px] font-semibold tabular-nums leading-tight sm:text-[16px] text-ink">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 min-h-[2.6em] text-[12px] leading-snug text-muted">
          AI coach:{" "}
          <span className="font-medium text-ink">
            {fault ? "The press has faulted. Make it safe." : p === 5 ? "Correct order, no shortcuts." : `Next: ${VR_STEPS[stepAt].toLowerCase()}.`}
          </span>
        </p>
      </Panel>
    </>
  );

  return (
    <Scene panels={panels} viewBox="0 0 600 345" label="Virtual press cell seen in VR: the press faults and the trainee uses the controller to press the e-stop, isolate power, apply a lock and tag, and verify zero energy, while an assessment score updates.">
      {/* floor plate with grid */}
      <polygon points={pts(iso(-160, -150), iso(160, -150), iso(160, 160), iso(-160, 160))} fill={C.paper} stroke={C.faint} strokeWidth="1.2" />
      <g stroke={C.hair} strokeWidth="1">
        {Array.from({ length: 8 }).map((_, n) => {
          const v = -150 + n * 44;
          return (
            <g key={n}>
              <line x1={iso(-160, v)[0]} y1={iso(-160, v)[1]} x2={iso(160, v)[0]} y2={iso(160, v)[1]} />
              <line x1={iso(v - 10, -150)[0]} y1={iso(v - 10, -150)[1]} x2={iso(v - 10, 160)[0]} y2={iso(v - 10, 160)[1]} />
            </g>
          );
        })}
      </g>
      {/* safety floor marking around the press */}
      <polygon points={pts(iso(-80, -70), iso(110, -70), iso(110, 110), iso(-80, 110))} fill="none" stroke={p === 0 ? C.amber : "#F3D79A"} strokeWidth="3" strokeDasharray="10 7" />

      {/* press: base, columns, crown, ram */}
      <IsoBox x={-60} y={-50} w={150} d={140} h={36} />
      <IsoBox x={-50} y={-40} w={22} d={22} h={150} z={36} />
      <IsoBox x={58} y={-40} w={22} d={22} h={150} z={36} />
      <IsoBox x={-50} y={58} w={22} d={22} h={150} z={36} />
      <IsoBox x={58} y={58} w={22} d={22} h={150} z={36} />
      <motion.g initial={false} animate={{ y: ramDown ? 22 : 0 }} transition={ramDown ? { duration: 0.5, repeat: live ? Infinity : 0, repeatType: "reverse", ease: "easeInOut" } : { duration: 0.6, ease: EASE }}>
        <IsoBox x={-28} y={-18} w={86} d={76} h={30} z={110} top={C.mist} left="#DCE6FA" right="#CFDBF5" />
      </motion.g>
      <IsoBox x={-56} y={-46} w={142} d={132} h={26} z={186} />
      {/* beacon on the crown */}
      {(() => {
        const [bx, by] = iso(70, -30, 212);
        return (
          <g>
            {fault && <circle cx={bx} cy={by - 8} r="16" fill={C.red} opacity="0.18" />}
            <rect x={bx - 6} y={by - 18} width="12" height="18" rx="5" fill={fault ? C.red : p === 5 ? C.green : C.faint} stroke={C.line} strokeWidth="1.2">
              {fault && live && <animate attributeName="opacity" values="1;0.4;1" dur="0.7s" repeatCount="indefinite" />}
            </rect>
          </g>
        );
      })()}

      {/* main isolator on the base, with lock + tag */}
      {(() => {
        const [ix, iy] = isolator;
        return (
          <g>
            <rect x={ix - 16} y={iy - 20} width="32" height="40" rx="4" fill={C.white} stroke={C.line} strokeWidth="1.5" />
            <circle cx={ix} cy={iy} r="9" fill={C.paper} stroke={C.line} strokeWidth="1.3" />
            <g style={{ transform: `rotate(${isolated ? 90 : 0}deg)`, transformBox: "view-box", transformOrigin: `${ix}px ${iy}px`, transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)" }}>
              <rect x={ix - 2.5} y={iy - 12} width="5" height="24" rx="2" fill={isolated ? C.red : C.ink} />
            </g>
            <T x={ix} y={iy - 24} anchor="middle" size={7.5}>{isolated ? "OFF" : "ON"}</T>
            {locked && (
              <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
                <path d={`M${ix + 10} ${iy + 14} a5 5 0 0 1 10 0`} stroke={C.ink} strokeWidth="2" fill="none" />
                <rect x={ix + 8} y={iy + 14} width="14" height="11" rx="2" fill={C.red} />
                <path d={`M${ix + 22} ${iy + 20} l14 6 v14 l-14 -6 z`} fill={C.amber} stroke={C.line} strokeWidth="1" />
              </motion.g>
            )}
          </g>
        );
      })()}

      {/* control pedestal with e-stop and energy gauge */}
      <IsoBox x={130} y={40} w={40} d={40} h={70} />
      {(() => {
        const [ex, ey] = estop;
        const [gx, gy] = gauge;
        const pressed = p >= 1;
        return (
          <g>
            <ellipse cx={ex} cy={ey} rx="13" ry="7.5" fill="#FFD84D" stroke={C.line} strokeWidth="1.2" />
            <ellipse cx={ex} cy={ey - (pressed ? 1.5 : 5)} rx="8.5" ry="5" fill={C.red} stroke={C.line} strokeWidth="1.2" style={{ transition: "cy 0.2s" }} />
            <rect x={gx - 16} y={gy - 6} width="32" height="16" rx="3" fill={C.ink} />
            <T x={gx} y={gy + 5.5} anchor="middle" size={8} fill={p >= 4 ? "#3DDC97" : "#FF7A7F"} ls={0}>{p >= 4 ? "0 V" : "415 V"}</T>
          </g>
        );
      })()}

      {/* both controllers: each casts a ray only while it is doing a step */}
      {([
        { o: [520, 330] as [number, number], to: right, rot: -28 },
        { o: [78, 330] as [number, number], to: left, rot: 24 },
      ]).map((h, n) => {
        const on = !!h.to;
        const end = h.to ?? h.o;
        return (
          <g key={n}>
            <line
              x1={h.o[0]}
              y1={h.o[1] - 16}
              x2={end[0]}
              y2={end[1]}
              stroke={C.bright}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="2 5"
              opacity={on ? 1 : 0}
              style={{ transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)" }}
            />
            <g style={{ transform: `translate(${end[0]}px, ${end[1]}px)`, opacity: on ? 1 : 0, transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.3s" }}>
              <circle r="9" fill={C.bright} opacity="0.18" />
              <circle r="4" fill={C.bright} stroke="#fff" strokeWidth="1.5" />
            </g>
            {/* controller: tilts towards the task and lights up while active */}
            <g transform={`translate(${h.o[0]} ${h.o[1]})`}>
              <g style={{ transform: `rotate(${h.rot + (on ? (n ? 10 : -10) : 0)}deg) translateY(${on ? -6 : 0}px)`, transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)" }}>
                <rect x="-9" y="-6" width="18" height="40" rx="9" fill={C.line} />
                <ellipse cx="0" cy="-10" rx="16" ry="10" fill="none" stroke={on ? C.bright : C.line} strokeWidth="5" style={{ transition: "stroke 0.3s" }} />
                <circle cx="0" cy="6" r="3" fill={on ? C.bright : C.mid} style={{ transition: "fill 0.3s" }} />
              </g>
            </g>
          </g>
        );
      })}      <T x={30} y={26} size={8.5} fill={C.blue}>VR · PRESS CELL · LOCKOUT TRAINING</T>
      {p === 5 && (
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
          <rect x="420" y="36" width="150" height="26" rx="13" fill={C.green} />
          <path d="M435 49.5l3 3 6 -6.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <T x={450} y={53.5} size={10} fill="#fff" ls={0}>Machine made safe</T>
        </motion.g>
      )}
    </Scene>
  );
}
