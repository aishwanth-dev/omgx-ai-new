"use client";

import { useEffect, useRef } from "react";
import { buildLand, slerp, turn, vec, type V3 } from "@/lib/globe/geo";

export type GlobeMarker = { key: string; name: string; lat: number; lon: number };

const RAD = Math.PI / 180;

/**
 * Dotted spherical globe on a 2D canvas: real land mask, Bengaluru hub,
 * great-circle arcs with travelling pulses, drag with inertia, slow spin.
 * Selecting a market eases the globe to face it. Sleeps off-screen and in
 * hidden tabs; reduced motion renders one still frame facing India.
 */
export default function Globe({
  markers,
  originKey,
  active,
}: {
  markers: GlobeMarker[];
  originKey: string;
  active: number | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const focusRef = useRef<(i: number | null) => void>(() => {});

  useEffect(() => {
    focusRef.current(active);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const keys = markers.map((m) => m.key);
    const land = buildLand(18000, keys);
    const pts = markers.map((m) => vec(m.lat, m.lon));
    const origin = Math.max(0, keys.indexOf(originKey));

    let w = 0, h = 0, dpr = 1, r = 0, cx = 0, cy = 0;
    let yaw = 82 * RAD;
    let pitch = 14 * RAD;
    let vYaw = 0;
    let target: { yaw: number; pitch: number } | null = null;
    let idleUntil = 0;
    let dragging = false;
    let lastX = 0, lastY = 0;
    let raf = 0;
    let visible = true;
    let t0 = performance.now();

    const resize = () => {
      const b = canvas.getBoundingClientRect();
      w = b.width;
      h = b.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      r = Math.min(w, h) * 0.42;
      cx = w / 2;
      cy = h / 2;
      if (reduced) draw(0);
    };

    const proj = (v: V3) => {
      const t = turn(v, yaw, pitch);
      return { x: cx + t[0] * r, y: cy - t[1] * r, z: t[2] };
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // atmosphere
      const g = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.35);
      g.addColorStop(0, "rgba(61,123,255,0.20)");
      g.addColorStop(0.6, "rgba(61,123,255,0.06)");
      g.addColorStop(1, "rgba(61,123,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // sphere body
      const body = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
      body.addColorStop(0, "#14306a");
      body.addColorStop(1, "#071631");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(169,198,255,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // land
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const s = Math.max(1.2, r / 150);
      const a = activeRef.current;
      for (let i = 0; i < land.count; i++) {
        const x = land.xyz[i * 3], y = land.xyz[i * 3 + 1], z = land.xyz[i * 3 + 2];
        const x1 = x * cyw - z * syw;
        const z1 = x * syw + z * cyw;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        if (z2 <= 0.02) continue;
        const tag = land.tags[i];
        const k = 0.25 + 0.75 * z2;
        if (tag === origin) ctx.fillStyle = `rgba(255,255,255,${0.95 * k})`;
        else if (tag >= 0) ctx.fillStyle = tag === a ? `rgba(255,122,127,${k})` : `rgba(91,147,255,${0.95 * k})`;
        else ctx.fillStyle = `rgba(207,224,255,${0.5 * k})`;
        const px = cx + x1 * r, py = cy - y2 * r;
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      }

      // arcs from the hub
      const o = pts[origin];
      pts.forEach((p, i) => {
        if (i === origin) return;
        const dot = o[0] * p[0] + o[1] * p[1] + o[2] * p[2];
        const lift = 0.08 + (1 - dot) * 0.22;
        const N = 48;
        const on = i === a;
        ctx.lineWidth = on ? 2 : 1.3;
        ctx.strokeStyle = on ? "rgba(255,122,127,0.95)" : "rgba(91,147,255,0.75)";
        ctx.beginPath();
        let pen = false;
        for (let k = 0; k <= N; k++) {
          const t = k / N;
          const q = slerp(o, p, t);
          const m = 1 + lift * Math.sin(Math.PI * t);
          const pr = proj([q[0] * m, q[1] * m, q[2] * m]);
          if (pr.z > -0.05) {
            if (pen) ctx.lineTo(pr.x, pr.y);
            else ctx.moveTo(pr.x, pr.y);
            pen = true;
          } else pen = false;
        }
        ctx.stroke();

        if (!reduced) {
          const tt = ((time / 2600 + i * 0.21) % 1 + 1) % 1;
          for (let j = 0; j < 6; j++) {
            const tj = tt - j * 0.018;
            if (tj < 0) continue;
            const q = slerp(o, p, tj);
            const m = 1 + lift * Math.sin(Math.PI * tj);
            const pr = proj([q[0] * m, q[1] * m, q[2] * m]);
            if (pr.z < -0.05) continue;
            ctx.fillStyle = `rgba(255,255,255,${0.9 - j * 0.15})`;
            ctx.beginPath();
            ctx.arc(pr.x, pr.y, 2.4 - j * 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // markers + labels
      ctx.font = `500 ${Math.max(10, r / 22)}px "FA Schibsted Grotesk", system-ui, sans-serif`;
      ctx.textBaseline = "middle";
      // the hub is drawn last so its label always sits on top
      const order = markers.map((_, i) => i).filter((i) => i !== origin).concat(origin >= 0 ? [origin] : []);
      order.forEach((i) => {
        const m = markers[i];
        const pr = proj(pts[i]);
        if (pr.z <= 0.05) return;
        const isO = i === origin;
        const on = i === a;
        const pulse = reduced ? 0 : (time / 1400 + i * 0.3) % 1;
        ctx.strokeStyle = isO ? `rgba(255,255,255,${1 - pulse})` : `rgba(255,122,127,${(1 - pulse) * (on ? 1 : 0.6)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, 4 + pulse * 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = isO ? "#ffffff" : on ? "#FF7A7F" : "#5B93FF";
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, isO ? 4.5 : 3.6, 0, Math.PI * 2);
        ctx.fill();
        const text = isO ? "BENGALURU · IN" : m.name.toUpperCase();
        const tw = ctx.measureText(text).width;
        // On small globes the hub label would run into the South-East Asia
        // markers, so it sits centred above its point instead.
        const flip = isO && r < 170;
        const lx = flip ? pr.x - tw / 2 : pr.x + 10;
        const ly = flip ? pr.y - 22 : pr.y - 12;
        ctx.globalAlpha = Math.min(1, (pr.z - 0.05) * 4);
        ctx.fillStyle = "rgba(6,19,38,0.78)";
        ctx.beginPath();
        ctx.roundRect(lx - 6, ly - 9, tw + 12, 18, 9);
        ctx.fill();
        ctx.fillStyle = on || isO ? "#ffffff" : "rgba(207,224,255,0.85)";
        ctx.fillText(text, lx, ly + 0.5);
        ctx.globalAlpha = 1;
      });
    };

    const shortest = (from: number, to: number) => {
      let d = (to - from) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return from + d;
    };

    focusRef.current = (i) => {
      if (i === null || i < 0) return;
      const m = markers[i];
      target = { yaw: shortest(yaw, m.lon * RAD), pitch: Math.max(-0.4, Math.min(0.5, m.lat * RAD)) };
      idleUntil = performance.now() + 4000;
      if (reduced) {
        yaw = target.yaw;
        pitch = target.pitch;
        target = null;
        draw(0);
      } else kick();
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (target) {
        yaw += (target.yaw - yaw) * 0.06;
        pitch += (target.pitch - pitch) * 0.06;
        if (Math.abs(target.yaw - yaw) < 0.002 && Math.abs(target.pitch - pitch) < 0.002) target = null;
      } else if (!dragging) {
        yaw += vYaw;
        vYaw *= 0.95;
        if (now > idleUntil && Math.abs(vYaw) < 0.0005) yaw += 0.0016;
        pitch += (14 * RAD - pitch) * 0.01;
      }
      draw(now - t0);
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      target = null;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      // the surface follows the pointer: drag left, the globe turns left
      vYaw = -(dx / r) * 0.9;
      yaw += vYaw;
      pitch = Math.max(-0.6, Math.min(0.7, pitch + (dy / r) * 0.9));
      if (reduced) draw(0);
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      idleUntil = performance.now() + 2500;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      kick();
    });
    io.observe(canvas);
    const onVis = () => kick();
    document.addEventListener("visibilitychange", onVis);
    resize();
    if (reduced) draw(0);
    else kick();
    if (document.fonts?.ready) document.fonts.ready.then(() => reduced && draw(0));

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      t0 = 0;
    };
  }, [markers, originKey]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      role="img"
      aria-label={`Dotted globe with arcs from Bengaluru, India to ${markers
        .filter((m) => m.key !== originKey)
        .map((m) => m.name)
        .join(", ")}`}
    />
  );
}
