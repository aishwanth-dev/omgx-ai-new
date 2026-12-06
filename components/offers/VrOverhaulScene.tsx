"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { C, Panel, Scene, Steps, T, useCount } from "@/components/offers/FlagshipScenes";

/**
 * VR training studio: a motor bearing change in virtual reality.
 *
 * One clock drives everything. Every part position, controller ray and readout
 * is a pure function of the loop time `t`, so a part being carried is always
 * exactly at the end of the ray that holds it.
 *
 * Loop: open the motor → thermal scan finds the hot bearing → right hand pulls
 * it to the tray → left hand brings the new one and fits it → parts slide back,
 * housing lowers → right hand starts the spin test → pass.
 */

const LOOP = 16000;
const AX = 188; // shaft axis
const E = 0.34; // ellipse squash for cylinder ends
const STEPS = ["Open the motor", "Thermal scan of bearings", "Replace bearing 6205-2RS", "Reassemble and spin test"];

/* ------------------------------------------------------------- timing kit */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0→1 between t0 and t1, eased. */
const prog = (t: number, t0: number, t1: number) => ease(clamp((t - t0) / (t1 - t0)));
/** Piecewise eased keyframes: [[time, value], ...]. */
function keys(t: number, f: [number, number][]) {
  if (t <= f[0][0]) return f[0][1];
  for (let i = 0; i < f.length - 1; i++) {
    const [t0, v0] = f[i];
    const [t1, v1] = f[i + 1];
    if (t <= t1) return lerp(v0, v1, prog(t, t0, t1));
  }
  return f[f.length - 1][1];
}
type Pt = { x: number; y: number };
const mix = (a: Pt, b: Pt, k: number): Pt => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) });

/** Loop clock (ms) while `on`; parks on `rest` under reduced motion. */
function useClock(on: boolean, rest: number) {
  const reduced = useReducedMotion();
  const [t, setT] = useState(rest);
  const base = useRef<number | null>(null);
  const last = useRef(rest);
  useEffect(() => {
    if (reduced || !on) {
      base.current = null;
      return;
    }
    let raf = 0;
    const step = (now: number) => {
      if (base.current === null) base.current = now - (last.current % LOOP);
      const v = (now - base.current) % LOOP;
      last.current = v;
      setT(v);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, reduced]);
  return reduced ? rest : t;
}

/* ------------------------------------------------------------- drawing kit */

/** Cylinder seen from the front-right: left silhouette, body, visible right cap. */
function Cyl({ w, r, body = C.white, cap = C.paper, children, stroke = C.line }: { w: number; r: number; body?: string; cap?: string; stroke?: string; children?: ReactNode }) {
  return (
    <g strokeWidth="1.6" stroke={stroke}>
      <ellipse cx="0" cy="0" rx={r * E} ry={r} fill={body} />
      <rect x="0" y={-r} width={w} height={r * 2} fill={body} stroke="none" />
      <path d={`M0 ${-r}H${w}M0 ${r}H${w}`} fill="none" />
      <ellipse cx={w} cy="0" rx={r * E} ry={r} fill={cap} />
      {children}
    </g>
  );
}

const at = (x: number, y = AX, s = 1, o = 1) => ({ transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(3)})`, opacity: o });

/** Deep-groove ball bearing, 14 wide, centred on its own axis. */
function Bearing({ state }: { state: "ok" | "hot" | "worn" | "new" }) {
  const body = state === "hot" ? "#FFB8A8" : state === "new" ? "#DCE6FA" : state === "worn" ? "#E6E9EF" : "#E3E8F0";
  const cap = state === "hot" ? "#FF8F7A" : state === "new" ? C.mist : C.paper;
  return (
    <g transform="translate(-7 0)">
      <Cyl w={14} r={22} body={body} cap={cap}>
        <ellipse cx="14" cy="0" rx={14 * E} ry="14" fill="none" strokeWidth="1.2" />
        <ellipse cx="14" cy="0" rx={8 * E} ry="8" fill={C.steel} strokeWidth="1.2" />
        {Array.from({ length: 9 }).map((_, k) => {
          const a = (k / 9) * Math.PI * 2;
          return <circle key={k} cx={14 + Math.cos(a) * 18 * E} cy={Math.sin(a) * 18} r="1.7" fill={C.line} stroke="none" />;
        })}
      </Cyl>
      {state === "worn" && <path d="M4 -11l20 22M24 -11l-20 22" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" />}
    </g>
  );
}

/** A grab highlight ring around a part. */
const Halo = ({ p, r, o, color = C.bright }: { p: Pt; r: number; o: number; color?: string }) =>
  o > 0.01 ? (
    <g opacity={o}>
      <ellipse cx={p.x} cy={p.y} rx={r * 0.62} ry={r * 1.15} fill={color} opacity="0.14" />
      <ellipse cx={p.x} cy={p.y} rx={r * 0.62} ry={r * 1.15} fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="4 4" />
    </g>
  ) : null;

/* --------------------------------------------------------------- the scene */

// assembled → exploded x positions (left face of each part)
const PARTS = {
  cowl: { a: 112, e: 18, st: 320, rt: 320 },
  fan: { a: 150, e: 80, st: 240, rt: 240 },
  shieldR: { a: 158, e: 118, st: 160, rt: 160 },
  bearingR: { a: 179, e: 172, st: 80, rt: 80 },
  rotor: { a: 200, e: 212, st: 0, rt: 0 },
  shieldF: { a: 372, e: 444, st: 160, rt: 160 },
};
const FRONT = { a: 363, e: 403 }; // front bearing centre x
const TRAY = { old: { x: 252, y: 316 }, fresh: { x: 330, y: 316 } };
const RUN = { x: 516, y: 58 };
const HANDS = { right: { x: 552, y: 334 }, left: { x: 48, y: 334 } };

const OPEN_AT = 1500; // parts start sliding out
const CLOSE_AT = 10300; // parts start sliding back

function partX(t: number, p: { a: number; e: number; st: number; rt: number }) {
  return keys(t, [
    [OPEN_AT + p.st, p.a],
    [OPEN_AT + 1000 + p.st, p.e],
    [CLOSE_AT + p.rt, p.e],
    [CLOSE_AT + 900 + p.rt, p.a],
  ]);
}

export function VrOverhaulScene({ live }: { live: boolean }) {
  const t = useClock(live, 15000);

  /* --- housing --- */
  const housingY = keys(t, [
    [900, AX],
    [1700, AX - 104],
    [11300, AX - 104],
    [12100, AX],
  ]);
  const housingGrip: Pt = { x: 176 + 104, y: housingY - 74 };

  /* --- the worn bearing (A) and the new bearing (B) --- */
  const aMotor: Pt = { x: keys(t, [[OPEN_AT + 80, FRONT.a], [OPEN_AT + 1080, FRONT.e]]), y: AX };
  const aLift: Pt = { x: FRONT.e, y: AX - 16 };
  let A: Pt = aMotor;
  if (t > 6000) A = mix(aMotor, aLift, prog(t, 6000, 6500));
  if (t > 6500) A = mix(aLift, TRAY.old, prog(t, 6500, 7700));
  const aScale = lerp(1, 0.8, prog(t, 6500, 7700));
  const aOpacity = 1 - prog(t, 15300, 15900);
  const aState: "ok" | "hot" | "worn" = t > 7700 ? "worn" : t > 4700 ? "hot" : "ok";

  const bLift: Pt = { x: TRAY.fresh.x, y: TRAY.fresh.y - 18 };
  let B: Pt = TRAY.fresh;
  if (t > 8500) B = mix(TRAY.fresh, bLift, prog(t, 8500, 8800));
  if (t > 8800) B = mix(bLift, { x: FRONT.e, y: AX }, prog(t, 8800, 10000));
  if (t > CLOSE_AT) B = { x: keys(t, [[CLOSE_AT + 80, FRONT.e], [CLOSE_AT + 980, FRONT.a]]), y: AX };
  const bScale = t < 8800 ? 0.8 : lerp(0.8, 1, prog(t, 8800, 10000));
  const bOpacity = prog(t, 0, 500);

  /* --- controller rays: aim → hold (the part rides the end) → release --- */
  type Ray = { on: number; end: Pt; aim: Pt };
  const ray = (hand: Pt, segs: { aim: [number, number]; hold: [number, number]; target: (t: number) => Pt }[]): Ray => {
    for (const s of segs) {
      const [a0, a1] = s.aim;
      const [, h1] = s.hold;
      if (t >= a0 && t <= h1 + 320) {
        const target = s.target(Math.min(t, h1));
        const k = prog(t, a0, a1);
        const tip = { x: hand.x, y: hand.y - 20 };
        const end = t < a1 ? mix(tip, target, k) : target;
        const on = t < a1 ? clamp((t - a0) / ((a1 - a0) * 0.35)) : 1 - clamp((t - h1) / 320);
        return { on, end, aim: target };
      }
    }
    return { on: 0, end: hand, aim: hand };
  };
  const right = ray(HANDS.right, [
    { aim: [3800, 4400], hold: [4400, 7700], target: () => A },
    { aim: [12100, 12600], hold: [12600, 13100], target: () => RUN },
  ]);
  const left = ray(HANDS.left, [
    { aim: [400, 900], hold: [900, 1700], target: () => housingGrip },
    { aim: [8000, 8500], hold: [8500, 10000], target: () => B },
    { aim: [10800, 11300], hold: [11300, 12100], target: () => housingGrip },
  ]);

  /* --- thermal scan, fit click, spin test --- */
  const heat = prog(t, 4500, 5000) * (1 - prog(t, 6600, 7700));
  const scanning = t > 4500 && t < 5900;
  const callout = prog(t, 5500, 5800) * (1 - prog(t, 6300, 6500));
  const labels = prog(t, 2500, 2900) * (1 - prog(t, 3500, 3800));
  const click = t > 10000 && t < 10600 ? (t - 10000) / 600 : 0;
  const spinT = (t - 12700) / 1000;
  const revs = spinT <= 0 ? 0 : spinT < 1 ? 1.6 * spinT * spinT : 1.6 * (2 * spinT - 1);
  const theta = revs * Math.PI * 2;
  const rpm = t < 12700 ? 0 : Math.round(1480 * prog(t, 12700, 13700));
  const testing = t > 12700 && t < 15400;
  const pass = t > 13800;
  const runPanel = prog(t, 11900, 12200) * (1 - prog(t, 15400, 15900));
  const pressed = t > 12600 && t < 12800;

  /* --- readouts --- */
  const stepAt = t < 3800 ? 0 : t < 6000 ? 1 : t < 10300 ? 2 : 3;
  const done = pass;
  const score = useCount(done ? 97 : 52 + stepAt * 11, 600);
  const elapsed = (t / 1000) * 2.6;
  const temp = t < 4600 ? 38 : t < 5600 ? Math.round(lerp(38, 92, prog(t, 4600, 5600))) : t < 8000 ? 92 : t < 12700 ? null : Math.round(lerp(38, 41, prog(t, 12700, 14500)));
  const coach =
    t < 1700
      ? "Grab the housing and lift it off."
      : t < 3800
        ? "Motor open. Check every part in the exploded view."
        : t < 6000
          ? t < 5600
            ? "Scan both bearings with the thermal camera."
            : "Front bearing at 92 °C. It is worn, replace it."
          : t < 8000
            ? "Pull the worn bearing and drop it in the tray."
            : t < 10300
              ? "Fit the new 6205-2RS on the shaft."
              : t < 12100
                ? "Reassemble in reverse order, then close the housing."
                : pass
                  ? "1,480 rpm, vibration 1.1 mm/s. Pass."
                  : "Start the spin test.";

  const panels = (
    <>
      <Panel title="Procedure" meta={pass ? "Passed" : scanning ? "Scanning" : "In progress"} dot={pass ? C.green : scanning ? C.amber : C.blue}>
        <Steps items={STEPS} at={stepAt} done={done} />
      </Panel>
      <Panel title="Assessment" meta="Motor overhaul" dot={C.blue}>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Score", `${Math.round(score)}`, false],
            ["Time", `${elapsed.toFixed(1)} s`, false],
            ["Bearing", temp === null ? "—" : `${temp} °C`, temp !== null && temp > 80],
          ].map(([l, v, hot]) => (
            <div key={l as string} className="rounded-[10px] bg-paper px-2.5 py-2">
              <span className="block text-[10px] font-medium text-muted">{l}</span>
              <span className="block whitespace-nowrap text-[15px] font-semibold tabular-nums leading-tight sm:text-[16px]" style={{ color: hot ? C.red : C.ink }}>
                {v}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 min-h-[2.6em] text-[12px] leading-snug text-muted">
          AI coach: <span className="font-medium text-ink">{coach}</span>
        </p>
      </Panel>
    </>
  );

  const rotorX = partX(t, PARTS.rotor);
  const shaftEnd = rotorX + 322; // drive-end face of the shaft
  const keyOnTop = Math.cos(theta) > 0;
  const keyY = AX - Math.cos(theta) * 7.5;
  const ringLen = 2 * Math.PI * 16;

  const controller = (hand: Pt, r: Ray, rest: number) => {
    const ang = (Math.atan2(r.aim.y - hand.y, r.aim.x - hand.x) * 180) / Math.PI + 90;
    const a = lerp(rest, ang, clamp(r.on));
    const lit = r.on > 0.5;
    return (
      <g>
        {r.on > 0.01 && (
          <g opacity={r.on}>
            <line x1={hand.x} y1={hand.y - 20} x2={r.end.x} y2={r.end.y} stroke={C.bright} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 5" />
            <circle cx={r.end.x} cy={r.end.y} r="10" fill={C.bright} opacity="0.16" />
            <circle cx={r.end.x} cy={r.end.y} r="4" fill={C.bright} stroke="#fff" strokeWidth="1.5" />
          </g>
        )}
        <g transform={`translate(${hand.x} ${hand.y}) rotate(${a.toFixed(1)})`}>
          <rect x="-9" y="-4" width="18" height="38" rx="9" fill={C.line} />
          <ellipse cx="0" cy="-10" rx="15" ry="9" fill="none" stroke={lit ? C.bright : C.line} strokeWidth="5" />
          <circle cx="0" cy="7" r="3" fill={lit ? C.bright : C.mid} />
          <rect x="-3" y="-22" width="6" height="8" rx="2" fill={C.ink} />
        </g>
      </g>
    );
  };

  return (
    <Scene
      panels={panels}
      viewBox="0 0 600 345"
      label="VR motor bearing change: the housing is lifted and the motor opens into an exploded view, a thermal scan finds a worn front bearing, the trainee moves it to the tray with the right controller, fits a new bearing with the left controller, reassembles the motor and runs a spin test that passes."
    >
      <defs>
        <radialGradient id="vrHeat">
          <stop offset="0" stopColor="#FF3B30" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#FF9500" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FFCC00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vrFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.sky} stopOpacity="0" />
          <stop offset="1" stopColor={C.sky} stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* virtual room floor */}
      <g stroke="url(#vrFloor)" strokeWidth="1">
        {Array.from({ length: 7 }).map((_, k) => (
          <path key={`h${k}`} d={`M0 ${262 + k * k * 2.4}H600`} />
        ))}
        {Array.from({ length: 15 }).map((_, k) => (
          <path key={`v${k}`} d={`M${300 + (k - 7) * 22} 262 L ${300 + (k - 7) * 110} 345`} />
        ))}
      </g>

      {/* parts tray with two cradles */}
      <g>
        <rect x="214" y="294" width="172" height="44" rx="9" fill={C.white} stroke={C.faint} strokeWidth="1.4" />
        <path d="M300 300v32" stroke={C.hair} strokeWidth="1.4" />
        {[TRAY.old, TRAY.fresh].map((s, k) => (
          <ellipse key={k} cx={s.x} cy={s.y + 15} rx="18" ry="4" fill={C.hair} />
        ))}
        <T x={272} y={320} size={7.5} fill={C.mid}>OLD</T>
        <T x={350} y={320} size={7.5} fill={C.mid}>NEW</T>
      </g>

      {/* shaft centre line while open */}
      <path d={`M8 ${AX}H592`} stroke={C.bright} strokeWidth="1" strokeDasharray="6 5" opacity={0.55 * prog(t, 1600, 2400) * (1 - prog(t, 10300, 11200))} />

      {/* base plate */}
      <rect x="150" y={AX + 80} width="250" height="10" rx="3" fill={C.line} />

      {/* rotor with shaft (drawn first; the housing hides it when closed) */}
      <g {...at(rotorX)}>
        <rect x="-64" y="-9" width="386" height="18" fill={C.steel} stroke={C.line} strokeWidth="1.4" />
        {/* key on the drive-end shaft: behind the shaft when turned away */}
        {!keyOnTop && <rect x="276" y={keyY - AX - 2.5} width="34" height="5" rx="1.5" fill={C.steelDark} opacity="0.5" />}
        <ellipse cx="322" cy="0" rx={9 * E} ry="9" fill={C.steelDark} stroke={C.line} strokeWidth="1.4" />
        <Cyl w={150} r={42} body="#DCE6FA" cap={C.mist}>
          {Array.from({ length: 14 }).map((_, k) => (
            <path key={k} d={`M${10 + k * 10} -40V40`} stroke={C.sky} strokeWidth="1" />
          ))}
        </Cyl>
        {keyOnTop && <rect x="276" y={keyY - AX - 2.5} width="34" height="5" rx="1.5" fill={C.line} />}
      </g>

      {/* rear bearing */}
      <g {...at(partX(t, PARTS.bearingR) + 7)}>
        <Bearing state="ok" />
      </g>

      {/* fan */}
      <g {...at(partX(t, PARTS.fan))}>
        <Cyl w={8} r={52}>
          {Array.from({ length: 7 }).map((_, k) => {
            const a = (k / 7) * Math.PI * 2;
            return <path key={k} d={`M8 0 L ${8 + Math.cos(a) * 46 * E} ${Math.sin(a) * 46}`} strokeWidth="5" stroke={C.steelDark} strokeLinecap="round" />;
          })}
          <ellipse cx="8" cy="0" rx={10 * E} ry="10" fill={C.line} stroke="none" />
        </Cyl>
      </g>

      {/* housing (stator) */}
      <g {...at(176, housingY)}>
        <rect x="18" y="52" width="46" height="30" rx="3" fill={C.ink} />
        <rect x="134" y="52" width="46" height="30" rx="3" fill={C.ink} />
        <Cyl w={196} r={64}>
          {Array.from({ length: 16 }).map((_, k) => (
            <path key={k} d={`M${10 + k * 11.5} -58V58`} stroke={C.hair} strokeWidth="3" />
          ))}
          <ellipse cx="196" cy="0" rx={26 * E} ry="26" fill={C.white} />
        </Cyl>
        <rect x="76" y="-86" width="56" height="24" rx="4" fill={C.white} stroke={C.line} strokeWidth="1.6" />
        <path d="M84 -74h40" stroke={C.faint} strokeWidth="2" />
        <rect x="74" y="-20" width="80" height="32" rx="3" fill={C.paper} stroke={C.faint} />
        <T x={82} y={-6} size={8} fill={C.ink} ls={0.4}>MC-2047A</T>
        <T x={82} y={6} size={7} fill={C.mid} ls={0.2}>7.5 kW · 1480 rpm</T>
      </g>

      {/* end shields and fan cowl */}
      <g {...at(partX(t, PARTS.shieldR))}>
        <Cyl w={20} r={60}>
          <ellipse cx="20" cy="0" rx={22 * E} ry="22" fill={C.white} />
          <ellipse cx="20" cy="0" rx={10 * E} ry="10" fill={C.steel} />
        </Cyl>
      </g>
      <g {...at(partX(t, PARTS.cowl))}>
        <Cyl w={44} r={58}>
          {[48, 38, 28, 18].map((r) => (
            <ellipse key={r} cx="44" cy="0" rx={r * E} ry={r} fill="none" stroke={C.mid} strokeWidth="1.2" />
          ))}
          {Array.from({ length: 5 }).map((_, k) => (
            <path key={k} d={`M${8 + k * 7} -50V50`} stroke={C.hair} strokeWidth="2.5" />
          ))}
        </Cyl>
      </g>

      {/* worn bearing A, then new bearing B (both drawn above the motor parts) */}
      <Halo p={A} r={22 * aScale} o={(t > 6000 && t < 7900 ? 1 : 0) * (1 - prog(t, 7700, 7900))} />
      {heat > 0.01 && <ellipse cx={A.x} cy={A.y} rx={46} ry={64} fill="url(#vrHeat)" opacity={heat} />}
      <g {...at(A.x, A.y, aScale, aOpacity)}>
        <Bearing state={aState} />
      </g>
      {scanning && <rect x={A.x - 30} y={A.y - 2 + Math.sin(((t - 4500) / 1400) * Math.PI * 2) * 34} width="60" height="2.5" rx="1.2" fill={C.amber} />}
      <Halo p={B} r={22 * bScale} o={(t > 8500 && t < 10200 ? 1 : 0) * (1 - prog(t, 10000, 10200))} />
      <g {...at(B.x, B.y, bScale, bOpacity)}>
        <Bearing state="new" />
      </g>
      {click > 0 && <ellipse cx={B.x} cy={B.y} rx={(14 + click * 22) * 0.62} ry={(14 + click * 22) * 1.15} fill="none" stroke={C.green} strokeWidth="2" opacity={1 - click} />}

      {/* front end shield goes on after the bearing */}
      <g {...at(partX(t, PARTS.shieldF))}>
        <Cyl w={20} r={60}>
          {[0, 1, 2, 3].map((k) => {
            const a = Math.PI / 4 + (k * Math.PI) / 2;
            return <ellipse key={k} cx={20 + Math.cos(a) * 44 * E} cy={Math.sin(a) * 44} rx="1.8" ry="3.4" fill={C.line} stroke="none" />;
          })}
          <ellipse cx="20" cy="0" rx={22 * E} ry="22" fill={C.white} />
          <ellipse cx="20" cy="0" rx={10 * E} ry="10" fill={C.steel} />
        </Cyl>
      </g>

      {/* spin indicator around the drive-end shaft face */}
      {testing && (
        <g>
          <ellipse cx={shaftEnd} cy={AX} rx={16 * E} ry="16" fill="none" stroke={C.hair} strokeWidth="2" />
          <ellipse
            cx={shaftEnd}
            cy={AX}
            rx={16 * E}
            ry="16"
            fill="none"
            stroke={C.bright}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={`${ringLen * 0.22} ${ringLen * 0.28}`}
            strokeDashoffset={-revs * ringLen}
          />
        </g>
      )}

      {/* thermal callout */}
      {callout > 0.01 && (
        <g opacity={callout} transform={`translate(0 ${(1 - callout) * 6})`}>
          <path d={`M${A.x + 12} ${A.y - 26} L ${A.x + 34} ${A.y - 64} H ${A.x + 46}`} stroke={C.red} strokeWidth="1.3" fill="none" />
          <rect x={A.x + 46} y={A.y - 78} width="116" height="28" rx="6" fill={C.white} stroke={C.red} strokeWidth="1.3" />
          <T x={A.x + 56} y={A.y - 60} size={9.5} fill={C.ink} ls={0}>6205 · 92 °C · worn</T>
        </g>
      )}

      {/* exploded-view labels */}
      {labels > 0.01 && (
        <g opacity={labels}>
          {[
            { x: 420, y: AX - 148, t: "Stator housing" },
            { x: 290, y: AX + 60, t: "Rotor and shaft" },
            { x: 52, y: AX + 76, t: "Fan cowl" },
          ].map((l) => (
            <g key={l.t}>
              <rect x={l.x - 46} y={l.y - 13} width="92" height="20" rx="10" fill={C.white} stroke={C.faint} />
              <T x={l.x} y={l.y + 1} size={9} fill={C.ink} anchor="middle" ls={0}>{l.t}</T>
            </g>
          ))}
        </g>
      )}

      {/* spin test panel (the right hand presses it) */}
      {runPanel > 0.01 && (
        <g opacity={runPanel}>
          <g transform={`translate(${RUN.x} ${RUN.y}) scale(${pressed ? 0.95 : 1})`}>
            <rect x="-62" y="-22" width="124" height="44" rx="11" fill={pass ? C.green : C.white} stroke={pass ? C.green : C.bright} strokeWidth="1.6" />
            {pass ? (
              <>
                <path d="M-46 0.5l4 4 8 -8.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <T x={-26} y={-3} size={10} fill="#fff" ls={0}>Spin test passed</T>
                <T x={-26} y={10} size={8.5} fill="#E7FFF2" weight={500} ls={0}>{`${rpm.toLocaleString("en-IN")} rpm · 1.1 mm/s`}</T>
              </>
            ) : (
              <>
                <path d="M-46 -7v14l12 -7z" fill={C.bright} />
                <T x={-26} y={-3} size={10} fill={C.ink} ls={0}>{testing ? "Running" : "Run spin test"}</T>
                <T x={-26} y={10} size={8.5} fill={C.mid} weight={500} ls={0}>{`${rpm.toLocaleString("en-IN")} rpm`}</T>
              </>
            )}
          </g>
        </g>
      )}

      {/* controllers and their rays */}
      {controller(HANDS.left, left, 24)}
      {controller(HANDS.right, right, -24)}

      <T x={84} y={340} size={8.5} fill={C.blue}>VR · MOTOR OVERHAUL</T>
    </Scene>
  );
}
