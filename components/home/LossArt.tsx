"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const FONT = "FA Schibsted Grotesk, system-ui, sans-serif";
const INK = "#0A1222";
const LINE = "#94A3B8";
const FAINT = "#CBD5E1";
const BLUE = "#245BDB";
const RED = "#E5484D";
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One drawing per loss, each showing the loss as it looks on the floor.
 * Strokes draw in when the loss opens, then a short native-SVG loop plays
 * the loss happening. Static under reduced motion.
 */
export default function LossArt({ i }: { i: number }) {
  const reduced = useReducedMotion();
  const live = !reduced;

  const D = ({ d, c = LINE, w = 1.5, t = 0, fill = "none", dash }: { d: string; c?: string; w?: number; t?: number; fill?: string; dash?: string }) => (
    <motion.path
      d={d}
      stroke={c}
      strokeWidth={w}
      fill={fill}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      initial={reduced ? false : ({ pathLength: 0, opacity: 0 } as never)}
      animate={{ pathLength: 1, opacity: 1 } as never}
      transition={{ duration: 0.7, delay: t, ease: EASE }}
    />
  );
  const T = ({ x, y, children, c = "#5B6478", a = "start", s = 8.5 }: { x: number; y: number; children: ReactNode; c?: string; a?: "start" | "middle" | "end"; s?: number }) => (
    <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={500} fontFamily={FONT} fill={c} letterSpacing="0.1em">
      {children}
    </text>
  );
  const anim = (attr: string, values: string, dur: number, begin = 0) =>
    live ? <animate attributeName={attr} values={values} dur={`${dur}s`} begin={`${0.8 + begin}s`} repeatCount="indefinite" /> : null;

  const art: ReactNode[] = [
    /* 01 Machine downtime — a run/stop strip: the machine stops, the strip turns red. */
    <g key="d">
      <D d="M40 24 h76 a6 6 0 0 1 6 6 v52 a6 6 0 0 1 -6 6 h-76 a6 6 0 0 1 -6 -6 v-52 a6 6 0 0 1 6 -6 Z" c={INK} fill="#fff" />
      <D d="M52 40 h36 M52 52 h24" t={0.2} />
      <circle cx={104} cy={40} r={5} fill={RED}>{anim("opacity", "1;0.2;1", 1.2)}</circle>
      <g transform="translate(78 62)">
        <circle r={14} fill="none" stroke={LINE} strokeWidth={1.5} />
        <path d="M0 -14 V-18 M0 14 V18 M-14 0 H-18 M14 0 H18" stroke={LINE} strokeWidth={1.5} />
        {live && <animateTransform attributeName="transform" type="rotate" values="0;160;160;360" keyTimes="0;0.45;0.75;1" dur="4s" begin="0.8s" repeatCount="indefinite" additive="sum" />}
      </g>
      <T x={34} y={108}>ASSET · CRITICAL</T>
      <D d="M150 52 H296" c={FAINT} w={10} t={0.1} />
      {[
        [150, 42, BLUE],
        [192, 16, RED],
        [208, 46, BLUE],
        [254, 10, RED],
        [264, 32, BLUE],
      ].map(([x, w, c], k) => (
        <rect key={k} x={x as number} y={47} width={w as number} height={10} rx={2} fill={c as string} opacity={0}>
          <animate attributeName="opacity" values="0;1" dur="0.3s" begin={`${0.4 + k * 0.2}s`} fill="freeze" />
        </rect>
      ))}
      <T x={150} y={34}>SHIFT · RUN / STOP</T>
      <D d="M200 66 V84 H212" c={RED} dash="3 3" t={1} />
      <T x={216} y={87} c={RED}>UNPLANNED STOP</T>
      <D d="M150 120 H296 M150 112 v16 M296 112 v16" c={FAINT} t={0.6} />
      <T x={223} y={142} a="middle">MTBF · MTTR</T>
    </g>,

    /* 02 Production bottlenecks — five stations, one slow; parts queue in front of it. */
    <g key="b">
      <D d="M14 110 H306" c={FAINT} w={9} />
      {[40, 100, 160, 220, 280].map((x, k) => (
        <g key={x}>
          <D d={`M${x - 18} 64 h36 v34 h-36 Z`} c={k === 2 ? RED : INK} fill={k === 2 ? "#FFF1F1" : "#fff"} t={0.1 + k * 0.08} />
          <T x={x} y={56} a="middle" c={k === 2 ? RED : "#5B6478"}>{`ST-0${k + 1}`}</T>
        </g>
      ))}
      {[
        [40, "36 s"],
        [100, "40 s"],
        [160, "72 s"],
        [220, "38 s"],
        [280, "34 s"],
      ].map(([x, s]) => (
        <T key={x} x={x as number} y={85} a="middle" c={x === 160 ? RED : "#5B6478"} s={9}>
          {s}
        </T>
      ))}
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={124 - k * 12} y={100} width={10} height={9} rx={2} fill="#64748B" opacity={0}>
          <animate attributeName="opacity" values="0;1" dur="0.3s" begin={`${0.9 + k * 0.4}s`} fill="freeze" />
        </rect>
      ))}
      {live && (
        <rect x={-5} y={-4.5} width={10} height={9} rx={2} fill={BLUE}>
          <animateMotion path="M178 105 H306" dur="3.6s" repeatCount="indefinite" begin="0.8s" />
        </rect>
      )}
      <D d="M84 122 C 100 132, 130 132, 140 122" c={RED} dash="3 3" t={1.1} />
      <T x={112} y={146} a="middle" c={RED}>WIP BUILDS HERE</T>
      <T x={160} y={26} a="middle">THROUGHPUT = SLOWEST STATION</T>
    </g>,

    /* 03 Material wastage — material in, good parts out, rejects drop to scrap. */
    <g key="w">
      <D d="M26 40 h46 v40 h-46 Z" c={INK} fill="#fff" />
      <T x={26} y={32}>RAW</T>
      <D d="M72 60 H250" c={FAINT} w={9} t={0.2} />
      <D d="M130 34 h44 v52 h-44 Z" c={INK} fill="#fff" t={0.3} />
      <T x={152} y={26} a="middle">PROCESS</T>
      <D d="M250 44 h46 v32 h-46 Z" c={BLUE} fill="#EEF4FF" t={0.4} />
      <T x={273} y={36} a="middle" c={BLUE}>GOOD</T>
      {live &&
        [0, 1.2, 2.4].map((b) => (
          <rect key={b} x={-5} y={-4.5} width={10} height={9} rx={2} fill={LINE}>
            <animateMotion path="M76 55 H250" dur="3.6s" begin={`${0.8 + b}s`} repeatCount="indefinite" />
          </rect>
        ))}
      <D d="M196 60 V100" c={RED} dash="3 3" t={0.8} />
      <D d="M172 104 h48 l-6 38 h-36 Z" c={RED} fill="#FFF5F5" t={0.6} />
      <T x={196} y={156} a="middle" c={RED}>SCRAP · REWORK</T>
      {live && (
        <rect x={192} y={64} width={8} height={7} rx={1.5} fill={RED}>
          <animate attributeName="y" values="64;122" dur="1.8s" begin="1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.8;1" dur="1.8s" begin="1s" repeatCount="indefinite" />
        </rect>
      )}
      <D d="M26 124 H120" c={FAINT} t={0.9} />
      <T x={26} y={142}>YIELD = GOOD / INPUT</T>
    </g>,

    /* 04 Quality inconsistencies — a control chart: shift A in band, shift B drifting out. */
    <g key="q">
      <D d="M30 20 V138 H300" c={INK} />
      <D d="M30 46 H300" c={RED} dash="4 3" t={0.3} />
      <D d="M30 112 H300" c={RED} dash="4 3" t={0.35} />
      <D d="M30 79 H300" c={FAINT} t={0.4} />
      <T x={300} y={40} a="end" c={RED}>UCL</T>
      <T x={300} y={126} a="end" c={RED}>LCL</T>
      <D d="M165 24 V138" c={FAINT} dash="2 4" t={0.5} />
      <T x={96} y={152} a="middle">SHIFT A</T>
      <T x={232} y={152} a="middle">SHIFT B</T>
      {[
        [42, 80], [56, 74], [70, 84], [84, 78], [98, 72], [112, 82], [126, 76], [140, 80], [154, 74],
        [178, 70], [192, 62], [206, 56], [220, 64], [234, 48], [248, 40], [262, 58], [276, 36], [290, 52],
      ].map(([x, y], k) => {
        const out = y < 46;
        return (
          <circle key={k} cx={x} cy={y} r={out ? 4 : 3} fill={out ? RED : x < 165 ? BLUE : INK} opacity={0}>
            <animate attributeName="opacity" values="0;1" dur="0.2s" begin={`${0.6 + k * 0.08}s`} fill="freeze" />
            {out && anim("r", "4;6;4", 1.4, 1)}
          </circle>
        );
      })}
      <D d="M42 80 L56 74 L70 84 L84 78 L98 72 L112 82 L126 76 L140 80 L154 74 L178 70 L192 62 L206 56 L220 64 L234 48 L248 40 L262 58 L276 36 L290 52" c={LINE} w={1} t={0.8} />
      <T x={36} y={16}>FPY · CpK</T>
    </g>,

    /* 05 Machine utilisation — a 24-hour ring split into run, idle and changeover. */
    <g key="u">
      <circle cx={92} cy={80} r={52} fill="none" stroke={FAINT} strokeWidth={14} />
      {[
        { c: BLUE, from: 0, to: 0.44 },
        { c: "#94A3B8", from: 0.44, to: 0.64 },
        { c: RED, from: 0.64, to: 0.78 },
        { c: "#94A3B8", from: 0.78, to: 1 },
      ].map((s, k) => {
        const C = 2 * Math.PI * 52;
        return (
          <motion.circle
            key={k}
            cx={92}
            cy={80}
            r={52}
            fill="none"
            stroke={s.c}
            strokeWidth={14}
            strokeDasharray={`${(s.to - s.from) * C} ${C}`}
            strokeDashoffset={-s.from * C}
            transform="rotate(-90 92 80)"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 + k * 0.2 }}
          />
        );
      })}
      <g>
        <line x1={92} y1={80} x2={92} y2={40} stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
        {live && <animateTransform attributeName="transform" type="rotate" values="0 92 80;360 92 80" dur="8s" begin="0.8s" repeatCount="indefinite" />}
      </g>
      <circle cx={92} cy={80} r={3.5} fill={INK} />
      <T x={92} y={150} a="middle">24 H · ONE ASSET</T>
      {[
        [BLUE, "RUNNING"],
        ["#94A3B8", "IDLE / WAITING"],
        [RED, "CHANGEOVER"],
      ].map(([c, l], k) => (
        <g key={l}>
          <rect x={184} y={46 + k * 26} width={10} height={10} rx={2.5} fill={c} />
          <T x={202} y={55 + k * 26} c={INK} s={9}>{l}</T>
        </g>
      ))}
      <D d="M184 128 H300" c={FAINT} t={0.8} />
      <T x={184} y={146}>AVAILABILITY · UTILISATION</T>
    </g>,

    /* 06 Energy inefficiencies — load curve: production runs, then idle load that never drops. */
    <g key="e">
      <D d="M30 20 V136 H300" c={INK} />
      <motion.path
        d="M30 136 L30 100 L60 100 L60 40 L120 40 L120 96 L170 96 L170 44 L220 44 L220 96 L300 96 L300 136 Z"
        fill="rgba(36,91,219,0.08)"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      />
      <D d="M30 100 L60 100 L60 40 L120 40 L120 96 L170 96 L170 44 L220 44 L220 96 L300 96" c={BLUE} w={1.8} t={0.3} />
      {[
        [120, 170],
        [220, 300],
      ].map(([a, b], k) => (
        <g key={k}>
          <rect x={a} y={96} width={b - a} height={40} fill="rgba(229,72,77,0.1)" />
          <D d={`M${a} 96 H${b}`} c={RED} w={2} t={0.8 + k * 0.2} />
        </g>
      ))}
      {live && (
        <circle r={3.5} fill={RED}>
          <animateMotion path="M30 100 L60 100 L60 40 L120 40 L120 96 L170 96 L170 44 L220 44 L220 96 L300 96" dur="5s" begin="0.8s" repeatCount="indefinite" />
        </circle>
      )}
      <T x={90} y={32} a="middle" c={BLUE}>PRODUCING</T>
      <T x={260} y={88} a="middle" c={RED}>IDLE LOAD</T>
      <T x={36} y={16}>kW · ONE SHIFT</T>
      <T x={300} y={152} a="end">kWh / UNIT</T>
    </g>,

    /* 07 Maintenance patterns — fixed-date service vs. the condition that actually matters. */
    <g key="m">
      <D d="M24 64 H300" c={INK} />
      {[44, 104, 164, 224, 284].map((x, k) => (
        <g key={x}>
          <D d={`M${x} 56 v16`} c={INK} t={0.1 + k * 0.05} />
          <path d={`M${x - 7} 38 l7 -7 l3 3 l-7 7 a4 4 0 1 1 -3 -3 Z`} fill="none" stroke={LINE} strokeWidth={1.3} />
          <T x={x} y={88} a="middle">{`PM ${k + 1}`}</T>
        </g>
      ))}
      <T x={24} y={22}>SCHEDULED SERVICE · FIXED DATES</T>
      <D d="M24 140 C 80 138, 120 132, 150 124 S 200 108, 222 96" c={BLUE} w={1.8} t={0.5} />
      <D d="M24 104 H300" c={RED} dash="4 3" t={0.6} />
      <T x={300} y={118} a="end" c={RED}>FAILURE THRESHOLD</T>
      <circle cx={214} cy={102} r={5} fill={RED} opacity={0}>
        <animate attributeName="opacity" values="0;1" dur="0.3s" begin="1.4s" fill="freeze" />
        {anim("r", "5;9;5", 1.4, 0.8)}
      </circle>
      <D d="M214 96 L224 64" c={RED} dash="3 3" t={1.2} />
      <T x={24} y={156} c={BLUE}>CONDITION · VIBRATION / TEMP</T>
    </g>,
  ];

  return (
    <svg viewBox="0 0 320 164" className="h-full w-full" aria-hidden="true">
      {art[i]}
    </svg>
  );
}
