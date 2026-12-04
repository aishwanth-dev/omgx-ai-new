/**
 * Globe geometry. Land dots come from a world-atlas (countries-110m) land mask
 * sampled on a Fibonacci sphere at build time (land-dots.data.ts). The point
 * formula below must match the one used to build that mask.
 */
import { LAND_DOTS } from "./land-dots.data";

export type V3 = [number, number, number];
const RAD = Math.PI / 180;
const GOLDEN_DEG = 180 * (3 - Math.sqrt(5));

export function fibonacci(i: number, n: number) {
  const y = 1 - (2 * (i + 0.5)) / n;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = ((((i * GOLDEN_DEG) % 360) + 360) % 360) - 180;
  return { lat, lon };
}

/** lon 0 faces the viewer (+z), north is +y. */
export function vec(lat: number, lon: number): V3 {
  const p = lat * RAD;
  const l = lon * RAD;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
}

/** Spin by `yaw` around the pole, then tilt by `pitch` toward the viewer. */
export function turn(v: V3, yaw: number, pitch: number): V3 {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const x1 = v[0] * cy - v[2] * sy;
  const z1 = v[0] * sy + v[2] * cy;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp];
}

export function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d);
  if (w < 1e-5) return a;
  const s = Math.sin(w);
  const ka = Math.sin((1 - t) * w) / s;
  const kb = Math.sin(t * w) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

function bits(b64: string): number[] {
  const bin = atob(b64);
  const out: number[] = [];
  for (let b = 0; b < bin.length; b++) {
    const byte = bin.charCodeAt(b);
    if (!byte) continue;
    for (let k = 0; k < 8; k++) if (byte & (1 << k)) out.push(b * 8 + k);
  }
  return out;
}

function deltas(d: readonly number[]): number[] {
  const out: number[] = [];
  let v = 0;
  for (const x of d) out.push((v += x));
  return out;
}

export type HighlightKey = keyof (typeof LAND_DOTS)[18000]["highlight"];

/** Land points as packed xyz, plus a per-point highlight tag (index into keys, or -1). */
export function buildLand(n: 18000 | 30000, keys: readonly string[]) {
  const set = LAND_DOTS[n];
  const idx = bits(set.land);
  const tag = new Map<number, number>();
  keys.forEach((k, ki) => {
    const h = (set.highlight as Record<string, readonly number[]>)[k];
    if (h) deltas(h).forEach((i) => tag.set(i, ki));
  });
  const xyz = new Float32Array(idx.length * 3);
  const tags = new Int8Array(idx.length);
  idx.forEach((i, k) => {
    const { lat, lon } = fibonacci(i, n);
    xyz.set(vec(lat, lon), k * 3);
    tags[k] = tag.has(i) ? (tag.get(i) as number) : -1;
  });
  return { xyz, tags, count: idx.length };
}
