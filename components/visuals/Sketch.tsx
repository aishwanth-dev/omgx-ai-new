"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { pl, plFrom } from "@/lib/motion";
import { memo, useRef, type ReactNode } from "react";

export type SketchKind =
  | "scada"
  | "data"
  | "torque"
  | "twin"
  | "underwater"
  | "rig"
  | "andon"
  | "coating"
  | "vision";

const EASE = [0.22, 1, 0.36, 1] as const;
const FONT = "FA Schibsted Grotesk, system-ui, sans-serif";

/**
 * Engineering drawings, one per system. Each assembles stroke by stroke
 * (structure → connections → nodes → labels) and then runs a quiet loop that
 * shows the system working: parts moving, signals travelling, a sequence
 * stepping. Loops are native SVG animations, so they cost nothing off-screen
 * and are skipped entirely under reduced motion.
 */
export default memo(Sketch);

function Sketch({ kind, dark = false, play = true }: { kind: SketchKind; dark?: boolean; play?: boolean }) {
  const reduced = useReducedMotion();
  const ink = dark ? "rgba(214,228,255,0.78)" : "rgba(10,18,34,0.62)";
  const faint = dark ? "rgba(214,228,255,0.22)" : "rgba(10,18,34,0.16)";
  const blue = dark ? "#6B9DFF" : "#245BDB";
  const red = "#E5484D";
  const label = dark ? "rgba(214,228,255,0.72)" : "#5B6478";
  const panel = dark ? "rgba(107,157,255,0.09)" : "rgba(36,91,219,0.06)";
  const paper = dark ? "#071631" : "#ffffff";

  const ref = useRef<SVGSVGElement>(null);
  // Nothing is mounted until the drawing is near the screen, so pages open without measuring off-screen strokes.
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const on = (play && seen) || !!reduced;
  const live = on && play && !reduced;

  /** A stroke that draws itself. */
  const P = ({ d, c = ink, w = 1.4, t = 0, dur = 0.8, dash, fill = "none" }: { d: string; c?: string; w?: number; t?: number; dur?: number; dash?: string; fill?: string }) => (
    <motion.path
      d={d}
      stroke={c}
      strokeWidth={w}
      fill={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      initial={reduced ? false : plFrom(0, { opacity: 0 })}
      animate={on ? pl(1, { opacity: 1 }) : pl(0, { opacity: 0 })}
      transition={{ duration: reduced ? 0 : dur, delay: reduced ? 0 : t, ease: EASE }}
    />
  );

  /** A node that pops in. */
  const N = ({ x, y, r = 4, c = blue, t = 0.8, hollow = false }: { x: number; y: number; r?: number; c?: string; t?: number; hollow?: boolean }) => (
    <motion.circle
      cx={x}
      cy={y}
      r={r}
      fill={hollow ? paper : c}
      stroke={c}
      strokeWidth={1.5}
      initial={reduced ? false : { scale: 0, opacity: 0 }}
      animate={on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : t, ease: EASE }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    />
  );

  /** A small caps label. */
  const L = ({ x, y, children, t = 1, anchor = "start", c = label, size = 9 }: { x: number; y: number; children: ReactNode; t?: number; anchor?: "start" | "middle" | "end"; c?: string; size?: number }) => (
    <motion.text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontFamily={FONT}
      fontWeight={500}
      letterSpacing="0.1em"
      fill={c}
      initial={reduced ? false : { opacity: 0 }}
      animate={on ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : t }}
    >
      {children}
    </motion.text>
  );

  /** A dot that travels a path on a loop (signal, data, product). */
  const Flow = ({ path, c = blue, r = 2.6, dur = 3, begin = 0 }: { path: string; c?: string; r?: number; dur?: number; begin?: number }) =>
    live ? (
      <circle r={r} fill={c}>
        <animateMotion path={path} dur={`${dur}s`} begin={`${1.6 + begin}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${dur}s`} begin={`${1.6 + begin}s`} repeatCount="indefinite" />
      </circle>
    ) : null;

  /** Expanding ring that marks an active point. */
  const Ping = ({ x, y, c = blue, begin = 0 }: { x: number; y: number; c?: string; begin?: number }) =>
    live ? (
      <circle cx={x} cy={y} r={5} fill="none" stroke={c} strokeWidth={1.2} opacity={0}>
        <animate attributeName="r" values="4;14" dur="2.4s" begin={`${1.8 + begin}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0" dur="2.4s" begin={`${1.8 + begin}s`} repeatCount="indefinite" />
      </circle>
    ) : null;

  /** Opacity blink (lamps, status cells). */
  const blink = (dur = 1.4, begin = 0, values = "1;0.25;1") =>
    live ? <animate attributeName="opacity" values={values} dur={`${dur}s`} begin={`${1.6 + begin}s`} repeatCount="indefinite" /> : null;

  const art: Record<SketchKind, ReactNode> = {
    /* Ashok Leyland — H-engine assembly line SCADA: stations report state to a central screen. */
    scada: (
      <>
        <P d="M130 18 h140 a6 6 0 0 1 6 6 v58 a6 6 0 0 1 -6 6 h-140 a6 6 0 0 1 -6 -6 v-58 a6 6 0 0 1 6 -6 Z" fill={panel} dur={0.7} />
        <P d="M200 88 v12 M184 100 h32" t={0.3} dur={0.4} />
        <L x={136} y={33} t={0.7} size={8}>SCADA · H-ENGINE LINE</L>
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.rect
            key={i}
            x={136 + i * 26}
            y={42}
            width={20}
            height={11}
            rx={2.5}
            fill={i === 3 ? red : blue}
            initial={reduced ? false : { opacity: 0 }}
            animate={on ? { opacity: i === 3 ? 1 : 0.75 } : { opacity: 0 }}
            transition={{ delay: reduced ? 0 : 0.9 + i * 0.06 }}
          >
            {i === 3 && blink(1.6)}
          </motion.rect>
        ))}
        <P d="M136 78 l15 -7 l15 4 l15 -10 l15 6 l15 -4 l15 8 l15 -6 l15 2" c={blue} t={1} dur={0.8} />
        <P d="M200 100 V116 M40 116 H360" t={0.5} dur={0.6} />
        {[40, 120, 200, 280, 360].map((cx, i) => (
          <g key={cx}>
            <P d={`M${cx} 116 V134`} c={faint} dash="3 3" t={0.7 + i * 0.05} dur={0.3} />
            <P d={`M${cx - 22} 134 h44 v30 h-44 Z`} t={0.6 + i * 0.07} dur={0.5} />
            <P d={`M${cx - 12} 145 h18 M${cx - 12} 153 h10`} c={faint} t={0.9 + i * 0.05} dur={0.3} />
            <N x={cx + 14} y={142} r={3} c={i === 3 ? red : blue} t={1 + i * 0.06} />
            <L x={cx} y={178} anchor="middle" t={1.1 + i * 0.04} size={8}>{`ST-0${i + 1}`}</L>
          </g>
        ))}
        <P d="M16 200 H384" w={9} c={faint} t={0.4} dur={0.7} />
        <P d="M16 200 H384" w={1.2} c={ink} dash="2 10" t={0.9} dur={0.6} />
        {live && (
          <>
            {[0, -3.5].map((b) => (
              <rect key={b} x={-12} y={-7} width={24} height={13} rx={2.5} fill={blue} opacity={0.85}>
                <animateMotion path="M16 192 H384" dur="7s" begin={`${b}s`} repeatCount="indefinite" />
              </rect>
            ))}
          </>
        )}
        <Flow path="M280 134 V116 H200 V100 V88" c={red} dur={2.6} />
        <Flow path="M120 134 V116 H200 V100 V88" dur={2.6} begin={1.3} />
        <L x={16} y={232} t={1.3} c={red}>OK / NOK STATUS</L>
        <L x={384} y={232} anchor="end" t={1.3}>TIMESTAMPED EVENTS</L>
        <L x={16} y={252} t={1.4}>CENTRALISED MONITORING</L>
      </>
    ),

    /* Bosch — wireless data acquisition from DC nutrunners into a Cp/Cpk analysis. */
    data: (
      <>
        <P d="M172 30 h48 a5 5 0 0 1 5 5 v14 a5 5 0 0 1 -5 5 h-48 a5 5 0 0 1 -5 -5 v-14 a5 5 0 0 1 5 -5 Z" fill={panel} dur={0.6} />
        <P d="M180 30 v-12 M212 30 v-12" t={0.3} dur={0.3} />
        <N x={180} y={16} r={2.5} t={0.7} />
        <N x={212} y={16} r={2.5} t={0.75} />
        <L x={196} y={72} anchor="middle" t={0.9} size={8}>WIRELESS GATEWAY</L>
        <P d="M225 42 H296 V64" t={0.6} dur={0.5} />
        <P d="M272 64 h100 a6 6 0 0 1 6 6 v62 a6 6 0 0 1 -6 6 h-100 a6 6 0 0 1 -6 -6 v-62 a6 6 0 0 1 6 -6 Z" fill={panel} t={0.5} dur={0.7} />
        <P d="M286 70 V132 M358 70 V132" c={red} dash="3 3" t={1} dur={0.4} />
        <P d="M278 128 C 300 128, 306 80, 322 80 C 338 80, 344 128, 366 128" c={blue} w={1.8} t={1.1} dur={0.9} />
        <L x={322} y={156} anchor="middle" t={1.3} size={8}>DAQ · Cp / Cpk</L>
        {[36, 96, 156, 216].map((x, i) => {
          const y = 172;
          const tip = { x: x + 26, y: y - 12 };
          const path = `M${tip.x} ${tip.y} Q ${(tip.x + 196) / 2} ${100 - (i % 2) * 18} 196 54`;
          return (
            <g key={x}>
              <P d={`M${x} ${y} h30 a6 6 0 0 1 0 12 h-30 Z M${x} ${y + 6} h-8 M${x + 16} ${y + 12} v20 h9 v-20`} t={0.5 + i * 0.08} dur={0.6} />
              <P d={`M${tip.x} ${y} V${tip.y}`} t={0.8 + i * 0.06} dur={0.2} />
              <N x={tip.x} y={tip.y} r={2.5} t={0.9 + i * 0.06} />
              <P d={path} c={faint} dash="3 4" t={0.9 + i * 0.08} dur={0.7} />
              <Flow path={path} dur={2.4} begin={i * 0.6} />
              <Ping x={tip.x} y={tip.y} begin={i * 0.6} />
            </g>
          );
        })}
        <L x={252} y={188} t={1.2} size={8}>+14</L>
        <P d="M24 236 H250 M24 230 v12 M250 230 v12" c={faint} t={1} dur={0.6} />
        <L x={137} y={226} anchor="middle" t={1.3} size={8}>≈ 600 M COVERAGE</L>
        <L x={24} y={258} t={1.4}>18 × DC NUTRUNNERS</L>
      </>
    ),

    /* BEML — automated cylinder-head bolt tightening: a spindle steps through the pattern to a torque target. */
    torque: (
      <>
        <P d="M24 38 H256" w={2} dur={0.6} />
        <P d="M34 38 V108 M246 38 V108" c={faint} t={0.2} dur={0.5} />
        <motion.g initial={reduced ? false : { opacity: 0 }} animate={on ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: reduced ? 0 : 0.7 }}>
          <g>
            {live && <animateTransform attributeName="transform" type="translate" values="50 0;95 0;140 0;185 0;230 0;50 0" keyTimes="0;0.2;0.4;0.6;0.8;1" dur="7.5s" begin="1.6s" repeatCount="indefinite" />}
            <g transform={live ? undefined : "translate(140 0)"}>
              <rect x={-12} y={42} width={24} height={18} rx={3} fill={panel} stroke={ink} strokeWidth={1.4} />
              <path d="M0 60 V94 M-5 94 h10 v8 h-10 Z" stroke={blue} strokeWidth={1.6} fill="none" strokeLinecap="round" />
            </g>
          </g>
        </motion.g>
        <P d="M30 114 h220 a8 8 0 0 1 8 8 v66 a8 8 0 0 1 -8 8 h-220 a8 8 0 0 1 -8 -8 v-66 a8 8 0 0 1 8 -8 Z" fill={panel} t={0.3} dur={0.8} />
        {[72, 118, 164, 210].map((cx, i) => (
          <P key={cx} d={`M${cx} 155 m-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0`} c={faint} t={0.6 + i * 0.06} dur={0.5} />
        ))}
        {[128, 182].map((y, row) =>
          [50, 95, 140, 185, 230].map((x, i) => (
            <g key={`${x}-${y}`}>
              <N x={x} y={y} r={5} hollow c={blue} t={0.8 + (row * 5 + i) * 0.04} />
              {live && (
                <circle cx={x} cy={y} r={2.6} fill={i === 3 && row === 1 ? red : blue} opacity={0}>
                  <animate attributeName="opacity" values="0;0;1;1;0" keyTimes={`0;${(i * 0.2).toFixed(2)};${(i * 0.2 + 0.05).toFixed(2)};0.95;1`} dur="7.5s" begin="1.6s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          )),
        )}
        <P d="M282 196 V58 M282 196 H386" t={0.5} dur={0.6} />
        <P d="M282 92 H386" c={red} dash="4 3" t={0.9} dur={0.5} />
        <P d="M286 192 C 312 188, 326 168, 340 122 S 362 94, 382 92" c={blue} w={1.8} t={1.1} dur={1} />
        <Flow path="M286 192 C 312 188, 326 168, 340 122 S 362 94, 382 92" dur={2.5} />
        <L x={286} y={52} t={1.2} size={8}>TORQUE</L>
        <L x={386} y={210} anchor="end" t={1.2} size={8}>ANGLE</L>
        <L x={386} y={86} anchor="end" t={1.3} c={red} size={8}>TARGET</L>
        <L x={22} y={226} t={1.3}>CYLINDER HEAD · BOLT PATTERN</L>
        <L x={22} y={246} t={1.4} c={blue}>AUTOMATED TIGHTENING SEQUENCE</L>
      </>
    ),

    /* Log9 — exploding-battery scenario rendered as a VR training scene. */
    twin: (
      <>
        <P d="M30 112 h70 a12 12 0 0 1 12 12 v18 a12 12 0 0 1 -12 12 h-18 l-8 -9 h-8 l-8 9 h-18 a12 12 0 0 1 -12 -12 v-18 a12 12 0 0 1 12 -12 Z" fill={panel} dur={0.8} />
        <P d="M47 133 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M83 133 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" c={faint} t={0.4} dur={0.5} />
        <P d="M18 126 C 6 124, 6 106, 26 104" t={0.5} dur={0.4} />
        <L x={18} y={94} t={0.9}>VR TRAINING SCENE</L>
        <P d="M112 126 L222 82 M112 142 L222 206" c={faint} dash="3 4" t={0.6} dur={0.6} />
        <P d="M230 92 L290 62 L350 92 L290 122 Z" fill={panel} c={blue} w={1.6} t={0.5} dur={0.8} />
        <P d="M230 92 V176 L290 206 V122 M350 92 V176 L290 206" c={blue} w={1.6} t={0.7} dur={0.9} />
        <P d="M250 102 V186 M270 112 V196 M310 112 V196 M330 102 V186" c={faint} t={0.9} dur={0.5} />
        <P d="M258 92 a6 3 0 1 0 12 0 a6 3 0 1 0 -12 0 M310 92 a6 3 0 1 0 12 0 a6 3 0 1 0 -12 0" t={1} dur={0.4} />
        <N x={318} y={86} r={5} c={red} t={1.1} />
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
            const r1 = 10;
            const r2 = i % 2 ? 18 : 24;
            const rad = (a * Math.PI) / 180;
            return (
              <P
                key={a}
                d={`M${318 + Math.cos(rad) * r1} ${86 + Math.sin(rad) * r1} L${318 + Math.cos(rad) * r2} ${86 + Math.sin(rad) * r2}`}
                c={red}
                w={1.6}
                t={1.2 + i * 0.03}
                dur={0.25}
              />
            );
          })}
          {blink(1.1, 0, "1;0.35;1")}
        </g>
        <Ping x={318} y={86} c={red} />
        <P d="M312 64 C 302 50, 324 42, 314 24 M326 62 C 334 48, 318 40, 330 26" c={faint} dash="3 3" t={1.3} dur={0.6} />
        <L x={340} y={40} t={1.4} c={red} size={8}>THERMAL EVENT</L>
        <P d="M212 220 Q 290 248 368 220" c={faint} t={0.8} dur={0.6} />
        <L x={290} y={240} anchor="middle" t={1.3} size={8}>BATTERY PACK</L>
        <L x={18} y={258} t={1.4} c={blue}>EXPLODING BATTERY SCENARIO</L>
      </>
    ),

    /* Fishin' India — underwater camera pod watching tilapia, streamed live from a surface float. */
    underwater: (
      <>
        <P d="M10 58 Q 45 48 80 58 T 150 58 T 220 58 T 290 58 T 360 58 T 400 56" c={blue} w={1.6} dur={1} />
        <P d="M180 58 h40 l-6 -12 h-28 Z" fill={panel} t={0.4} dur={0.4} />
        <P d="M200 46 V24" t={0.6} dur={0.3} />
        <P d="M190 18 a14 14 0 0 1 20 0 M184 11 a22 22 0 0 1 32 0" c={blue} t={0.9} dur={0.4} />
        <g>{blink(1.6, 0, "1;0.3;1")}<N x={200} y={22} r={2.5} t={0.8} /></g>
        <L x={226} y={20} t={1} size={8}>LIVE STREAM UPLINK</L>
        <P d="M200 58 V118" c={faint} dash="3 4" t={0.6} dur={0.4} />
        <Flow path="M200 118 V58 V24" dur={1.8} />
        <P d="M172 118 h46 a14 14 0 0 1 0 28 h-46 a14 14 0 0 1 0 -28 Z" fill={panel} t={0.5} dur={0.6} />
        <N x={222} y={132} r={7} hollow t={0.9} />
        <N x={222} y={132} r={2.6} c={red} t={1} />
        <motion.path
          d="M229 132 L384 88 L384 178 Z"
          fill={dark ? "rgba(107,157,255,0.07)" : "rgba(36,91,219,0.05)"}
          stroke={faint}
          strokeDasharray="3 4"
          initial={reduced ? false : { opacity: 0 }}
          animate={on ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: reduced ? 0 : 1.1, duration: 0.5 }}
        />
        {[
          { y: 118, dur: 9, a: "286", b: "346" },
          { y: 152, dur: 11, a: "350", b: "296" },
        ].map((f, i) => (
          <g key={i}>
            {live && <animateTransform attributeName="transform" type="translate" values={`${f.a} ${f.y};${f.b} ${f.y + 6};${f.a} ${f.y}`} dur={`${f.dur}s`} repeatCount="indefinite" />}
            <g transform={live ? undefined : `translate(${f.a} ${f.y})`}>
              <P d="M-14 0 C -8 -8, 8 -8, 14 0 C 8 8, -8 8, -14 0 Z M14 0 l8 -6 v12 Z" c={ink} t={1.2 + i * 0.1} dur={0.5} />
              <N x={-8} y={-1} r={1.2} c={ink} t={1.4} />
            </g>
          </g>
        ))}
        <P d="M60 190 C 52 186, 40 186, 34 190 C 40 194, 52 194, 60 190 Z M60 190 l6 -4 v8 Z" c={faint} t={1.3} dur={0.4} />
        <L x={330} y={204} anchor="middle" t={1.4} size={8}>TILAPIA</L>
        <L x={146} y={170} t={1.3} size={8}>UNDERWATER CAMERA POD</L>
        <P d="M10 242 Q 100 232 200 242 T 400 238" c={faint} t={0.5} dur={0.8} />
        <P d="M64 242 c -4 -14, 6 -20, 0 -34 M74 242 c 4 -10, -4 -18, 2 -26 M330 240 c -3 -10, 5 -16, 0 -26" c={faint} t={0.9} dur={0.6} />
        <L x={10} y={262} t={1.5} c={blue}>UNDERWATER MONITORING</L>
      </>
    ),

    /* Test rigs (TVS, IFB) — a fixture, actuators, displacement feedback and a measured trace. */
    rig: (
      <>
        <P d="M30 58 H286 M40 58 V200 M276 58 V200" c={faint} dur={0.6} />
        <P d="M24 200 H292" w={2} t={0.2} dur={0.6} />
        <P d="M40 200 V236 M276 200 V236" t={0.4} dur={0.3} />
        <P d="M56 168 h30 v32 h-30 Z M230 168 h30 v32 h-30 Z" fill={panel} t={0.4} dur={0.5} />
        <P d="M86 178 H230" c={blue} w={3} t={0.6} dur={0.6} />
        {[118, 158, 198].map((x, i) => (
          <g key={x}>
            <P d={`M${x - 10} 66 h20 v48 h-20 Z`} fill={panel} t={0.5 + i * 0.08} dur={0.5} />
            <g>
              {live && <animateTransform attributeName="transform" type="translate" values="0 0;0 12;0 0" dur="3s" begin={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />}
              <path d={`M${x} 114 V150 M${x - 7} 150 h14 v6 h-14 Z`} stroke={ink} strokeWidth={1.4} fill="none" strokeLinecap="round" />
            </g>
          </g>
        ))}
        {[138, 178].map((x, i) => (
          <g key={x}>
            <P d={`M${x - 4} 184 h8 v10 h-8 Z`} c={red} t={1 + i * 0.06} dur={0.3} />
            <P d={`M${x} 194 V${214 + i * 8} H306`} c={faint} dash="3 3" t={1.1 + i * 0.06} dur={0.5} />
            <Flow path={`M${x} 194 V${214 + i * 8} H306`} c={red} dur={2.2} begin={i * 0.7} />
          </g>
        ))}
        <P d="M306 66 h72 a6 6 0 0 1 6 6 v148 a6 6 0 0 1 -6 6 h-72 Z" fill={panel} t={0.6} dur={0.7} />
        <P d="M314 120 H376" c={red} dash="3 3" t={1} dur={0.4} />
        <P d="M314 158 l10 -18 l10 6 l10 -24 l10 10 l10 -6 l10 2" c={blue} w={1.6} t={1.1} dur={0.8} />
        <L x={345} y={84} anchor="middle" t={1.2} size={8}>MEASURE</L>
        <L x={158} y={50} anchor="middle" t={1.2} size={8}>ACTUATION</L>
        <L x={52} y={226} t={1.3} size={8}>FIXTURE</L>
        <L x={140} y={252} t={1.4} c={red} size={8}>DISPLACEMENT FEEDBACK</L>
      </>
    ),

    /* APC — wireless andon calls to a line display, beside a pick-and-place arm. */
    andon: (
      <>
        <P d="M60 236 V150" dur={0.5} />
        <P d="M48 230 h24" w={2} t={0.2} dur={0.3} />
        <g>
          <P d="M48 70 h24 v20 h-24 Z" c={red} fill="rgba(229,72,77,0.18)" t={0.3} dur={0.4} />
          {blink(1.1)}
        </g>
        <P d="M48 92 h24 v20 h-24 Z" c={faint} t={0.4} dur={0.4} />
        <P d="M48 114 h24 v20 h-24 Z" c={blue} fill={panel} t={0.5} dur={0.4} />
        <P d="M52 136 h16 v14 h-16 Z" t={0.6} dur={0.3} />
        <P d="M82 70 a12 12 0 0 1 0 16 M90 64 a20 20 0 0 1 0 28" c={red} t={0.9} dur={0.4} />
        <P d="M96 74 Q 150 20 200 40" c={faint} dash="3 4" t={0.9} dur={0.6} />
        <Flow path="M96 74 Q 150 20 200 40" c={red} dur={1.8} />
        <P d="M200 22 h100 a5 5 0 0 1 5 5 v32 a5 5 0 0 1 -5 5 h-100 a5 5 0 0 1 -5 -5 v-32 a5 5 0 0 1 5 -5 Z" fill={panel} t={0.6} dur={0.6} />
        <g>
          <L x={250} y={47} anchor="middle" t={1.1} c={red} size={9.5}>LINE 01 · CALL</L>
          {blink(1.1, 0.2)}
        </g>
        <L x={250} y={82} anchor="middle" t={1.2} size={8}>ANDON DISPLAY</L>
        <P d="M206 226 h50 M344 226 h44" w={2} c={faint} t={0.6} dur={0.4} />
        <P d="M218 214 h12 v12 h-12 Z M358 214 h12 v12 h-12 Z" c={blue} t={1} dur={0.3} />
        <P d="M282 222 h36 v10 h-36 Z" fill={panel} t={0.5} dur={0.4} />
        <motion.g initial={reduced ? false : { opacity: 0 }} animate={on ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: reduced ? 0 : 0.8 }}>
          {live && <animateTransform attributeName="transform" type="rotate" values="-38 300 222;38 300 222;-38 300 222" dur="4.6s" begin="1.6s" repeatCount="indefinite" />}
          <path d="M300 222 V160 H344 V176 M338 176 h12" stroke={ink} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={300} cy={160} r={4} fill={paper} stroke={blue} strokeWidth={1.5} />
          <circle cx={300} cy={222} r={4} fill={paper} stroke={blue} strokeWidth={1.5} />
        </motion.g>
        <L x={30} y={258} t={1.3} c={red}>WIRELESS ANDON</L>
        <L x={300} y={258} anchor="middle" t={1.3}>PICK-AND-PLACE</L>
      </>
    ),

    /* Wrigley's — computer-controlled coating over pallets passing under the spray head. */
    coating: (
      <>
        <P d="M140 64 h120 v22 h-120 Z" fill={panel} dur={0.6} />
        <L x={140} y={54} t={0.9} size={8}>SPRAY HEAD</L>
        {[170, 200, 230].map((x, i) => (
          <g key={x}>
            <P d={`M${x} 86 v10`} t={0.4 + i * 0.05} dur={0.2} />
            <motion.path
              d={`M${x} 96 L${x - 15} 178 L${x + 15} 178 Z`}
              fill={dark ? "rgba(107,157,255,0.12)" : "rgba(36,91,219,0.08)"}
              stroke={faint}
              strokeDasharray="2 3"
              initial={reduced ? false : { opacity: 0 }}
              animate={on ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: reduced ? 0 : 0.9 + i * 0.08 }}
            >
              {blink(1.6, i * 0.25, "1;0.45;1")}
            </motion.path>
          </g>
        ))}
        <P d="M260 75 H330 V118" t={0.5} dur={0.5} />
        <P d="M300 118 h66 a5 5 0 0 1 5 5 v34 a5 5 0 0 1 -5 5 h-66 a5 5 0 0 1 -5 -5 v-34 a5 5 0 0 1 5 -5 Z" fill={panel} t={0.6} dur={0.6} />
        <N x={314} y={132} r={2.5} t={1} />
        <N x={326} y={132} r={2.5} t={1.05} />
        <N x={338} y={132} r={2.5} c={red} t={1.1} />
        <P d="M310 148 h48" c={faint} t={1.1} dur={0.3} />
        <L x={333} y={180} anchor="middle" t={1.2} size={8}>PROCESS CONTROL</L>
        <Flow path="M330 118 V75 H260" dur={2} />
        <P d="M16 200 H384" w={8} c={faint} t={0.3} dur={0.7} />
        {[40, 90, 140, 190, 240, 290, 340].map((x, i) => (
          <N key={x} x={x} y={208} r={3} hollow c={ink} t={0.6 + i * 0.03} />
        ))}
        {live ? (
          [0, -4.5].map((b) => (
            <g key={b}>
              <animateMotion path="M-30 0 H430" dur="9s" begin={`${b}s`} repeatCount="indefinite" />
              <rect x={-26} y={184} width={52} height={10} rx={2} fill={blue} opacity={0.85} />
              <path d="M-20 184 v10 M0 184 v10 M20 184 v10" stroke={paper} strokeWidth={1} />
            </g>
          ))
        ) : (
          <rect x={174} y={184} width={52} height={10} rx={2} fill={blue} opacity={0.85} />
        )}
        <L x={16} y={232} t={1.3} size={8}>PALLET</L>
        <L x={16} y={256} t={1.4} c={blue}>COMPUTER-CONTROLLED COATING</L>
      </>
    ),

    /* AI — a camera at the line, a model, and a decision per part. */
    vision: (
      <>
        <P d="M70 28 h40 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-40 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 Z" fill={panel} dur={0.5} />
        <P d="M90 54 v8" t={0.3} dur={0.2} />
        <L x={66} y={20} t={0.8} size={8}>CAMERA</L>
        <motion.path
          d="M90 62 L42 168 L138 168 Z"
          fill={dark ? "rgba(107,157,255,0.07)" : "rgba(36,91,219,0.05)"}
          stroke={faint}
          strokeDasharray="3 4"
          initial={reduced ? false : { opacity: 0 }}
          animate={on ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: reduced ? 0 : 0.6 }}
        />
        <P d="M16 192 H236" w={8} c={faint} t={0.3} dur={0.6} />
        {[
          { x: 40, bad: false },
          { x: 90, bad: true },
          { x: 140, bad: false },
        ].map((p, i) => (
          <g key={p.x}>
            <P d={`M${p.x} 166 h22 v20 h-22 Z`} t={0.6 + i * 0.08} dur={0.4} />
            {p.bad && <N x={p.x + 15} y={172} r={2.5} c={red} t={1.1} />}
            <P d={`M${p.x - 5} 160 h32 v32 h-32 Z`} c={p.bad ? red : blue} dash="3 3" t={1 + i * 0.1} dur={0.5} />
            <L x={p.x + 11} y={154} anchor="middle" t={1.2 + i * 0.1} c={p.bad ? red : blue} size={7.5}>
              {p.bad ? "DEFECT" : "OK"}
            </L>
          </g>
        ))}
        {live && (
          <rect x={-5} y={-30} width={10} height={60} fill={dark ? "rgba(107,157,255,0.18)" : "rgba(36,91,219,0.12)"}>
            <animateMotion path="M40 176 H164 H40" dur="4s" begin="1.6s" repeatCount="indefinite" />
          </rect>
        )}
        {(() => {
          const a = [80, 120, 160].map((y) => ({ x: 262, y }));
          const b = [70, 103, 137, 170].map((y) => ({ x: 312, y }));
          const c = [100, 140].map((y) => ({ x: 362, y }));
          const links = [...a.flatMap((p) => b.map((q) => `M${p.x} ${p.y} L${q.x} ${q.y}`)), ...b.flatMap((p) => c.map((q) => `M${p.x} ${p.y} L${q.x} ${q.y}`))].join(" ");
          return (
            <>
              <P d={links} c={faint} t={0.8} dur={0.9} />
              {[...a, ...b].map((p, i) => (
                <N key={`${p.x}-${p.y}`} x={p.x} y={p.y} r={4} hollow t={1 + i * 0.03} />
              ))}
              <N x={362} y={100} r={4.5} c={blue} t={1.3} />
              <N x={362} y={140} r={4.5} c={red} t={1.35} />
              <Ping x={362} y={140} c={red} />
            </>
          );
        })()}
        <P d="M114 40 C 180 40, 220 80, 256 80" c={blue} dash="4 4" t={0.9} dur={0.6} />
        <Flow path="M114 40 C 180 40, 220 80, 256 80" dur={1.8} />
        <L x={312} y={54} anchor="middle" t={1.2} size={8}>MODEL</L>
        <L x={372} y={103} t={1.4} c={blue} size={8}>OK</L>
        <L x={372} y={143} t={1.4} c={red} size={8}>NOK</L>
        <L x={16} y={226} t={1.3} size={8}>PARTS ON THE LINE</L>
        <L x={16} y={250} t={1.4} c={blue}>VISION · INFERENCE AT THE LINE</L>
      </>
    ),
  };

  return (
    <svg ref={ref} viewBox="0 0 400 270" className="h-full w-full" aria-hidden="true">
      {seen || reduced ? art[kind] : null}
    </svg>
  );
}
