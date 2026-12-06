"use client";

// Halftone Wordmark Footer — OMGX AI set enormous and cropped at the bottom
// edge as a field of area-true circular halftone dots. Pointer movement parts
// dots on springs, warming toward signal red (#E34E55); clicking sends a shock
// ring across the wordmark. All semantic company details and links remain in HTML.

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

const PALETTE = {
  background: "#07172D",
  ink: "#ECE7DF",
  warm: "#E34E55",
};

const EXPLORE = [
  { href: "/audit", label: "21-day audit" },
  { href: "/engineering", label: "Engineering" },
  { href: "/technologies", label: "Technologies" },
  { href: "/projects", label: "Projects & heritage" },
];

const COMPANY = [
  { href: "/solutions", label: "What we offer" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function hwfHex(h: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((h || "").trim());
  if (!m) return null;
  const v = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16),
  ];
}

function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number,
) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy];
}

function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}

function hwfFitSize(measured: number, width: number) {
  return measured > 0 ? (width / measured) * 100 : 0;
}

export default function Footer({
  wordmark = "OMGX AI",
  dotGap = 5.5,
  radius = 90,
  crop = 0.2,
  grain = 0.28,
}: {
  wordmark?: string;
  dotGap?: number;
  radius?: number;
  crop?: number;
  grain?: number;
}) {
  const rootRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const resolveFont = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-display")
        .trim();
      return v || '"FA Schibsted Grotesk", system-ui, sans-serif';
    };
    const fontWeight = 700;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let ring = { x: 0, y: 0, t: -1 };
    let dots = new Float32Array(0);
    let count = 0;
    let grainTile: HTMLCanvasElement | null = null;
    const ink = hwfHex(PALETTE.ink) || [236, 231, 223];
    const warm = hwfHex(PALETTE.warm) || [227, 78, 85];

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      const family = resolveFont();
      m.font = `${fontWeight} 100px ${family}`;
      const word = wordmark || " ";
      const targetWidth = w < 720 ? w * 0.94 : w * 1.01;
      const fit = hwfFitSize(m.measureText(word).width, targetWidth);
      m.font = `${fontWeight} ${fit}px ${family}`;
      const box = m.measureText(word);
      const cap = box.actualBoundingBoxAscent || fit * 0.72;
      const c = Math.max(0, Math.min(0.6, crop));
      m.fillStyle = "#000";
      m.textBaseline = "alphabetic";
      m.fillText(word, (w - box.width) / 2, h + cap * c);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(3, dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp: number[] = [];
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(
                w - 1,
                Math.floor(gx * gap + ((sx + 0.5) * gap) / 3),
              );
              const y = Math.min(
                h - 1,
                Math.floor(gy * gap + ((sy + 0.5) * gap) / 3),
              );
              sum += img[(y * w + x) * 4 + 3];
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;

      grainTile = document.createElement("canvas");
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext("2d");
      if (g) {
        const id = g.createImageData(256, 256);
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        g.putImageData(id, 0, 0);
      }
      awake = true;
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = PALETTE.background;
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric navy-to-blue edge bloom behind the wordmark
      const bloom = (
        cx: number,
        cy: number,
        rx: number,
        ry: number,
        rgb: string,
        a: number,
      ) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(rx / Math.max(1, ry), 1);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, ry));
        g.addColorStop(0, `rgba(${rgb}, ${a})`);
        g.addColorStop(0.45, `rgba(${rgb}, ${a * 0.42})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(-rx * 2, -ry * 2, rx * 4, ry * 4);
        ctx.restore();
      };
      bloom(w * 0.2, h * 0.96, w * 0.55, h * 0.72, "57, 123, 255", 0.22);
      bloom(w * 0.85, h * 1.0, w * 0.48, h * 0.65, "227, 78, 85", 0.14);

      const r = !reduced ? Math.max(0, radius) : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;
      let moving = false;

      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j];
        let y = dots[j + 1];
        let vx = dots[j + 2];
        let vy = dots[j + 3];
        const hx = dots[j + 4];
        const hy = dots[j + 5];
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          const s = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          x = s[0];
          y = s[1];
          vx = s[2];
          vy = s[3];
          if (
            Math.abs(vx) + Math.abs(vy) > 0.02 ||
            Math.abs(x - hx) + Math.abs(y - hy) > 0.05
          ) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }

        const k = hwfWarmth(x, y, hx, hy, 28);
        ctx.fillStyle =
          k > 0.02
            ? `rgb(${Math.round(ink[0] + (warm[0] - ink[0]) * k)},${Math.round(
                ink[1] + (warm[1] - ink[1]) * k,
              )},${Math.round(ink[2] + (warm[2] - ink[2]) * k)})`
            : PALETTE.ink;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6], 0, 6.2832);
        ctx.fill();
      }

      if (grainTile && grain > 0) {
        ctx.globalAlpha = Math.min(1, grain) * 0.08;
        ctx.globalCompositeOperation = "overlay";
        const pattern = ctx.createPattern(grainTile, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
      }
      awake = moving || ringAge < 900 || px > -1e4;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    const toLocal = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top];
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      px = p[0];
      py = p[1];
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      if ((e.target as HTMLElement).closest("a,button")) return;
      const p = toLocal(e);
      ring = { x: p[0], y: p[1], t: performance.now() };
      wake();
    };

    layout();
    draw(performance.now());
    wake();

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);
    let alive = true;
    document.fonts?.ready.then(() => {
      if (!alive) return;
      layout();
      wake();
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [wordmark, dotGap, radius, crop, grain]);

  return (
    <footer className="hf" id="site-end" ref={rootRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="hf-sr">{wordmark}</span>
      <div className="wrap hf-inner">
        <div className="hf-top">
          <div className="hf-brand">
            <Link href="/" className="hf-logo" aria-label="OMGX AI — home">
              <span className="hf-mark">
                <Image src="/brand/omgx-mark-64.png" alt="OMGX AI mark" width={30} height={30} />
              </span>
              <span>OMGX AI</span>
            </Link>
            <strong>OMGX AI · Bona fide Digital Services LLP</strong>
            <span>© {year} · Bengaluru, India</span>
            <span className="hf-tag">Think beyond. Engineer what&apos;s next.</span>
          </div>

          <nav className="hf-col" aria-label="Explore">
            <h2>Explore</h2>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="hf-col" aria-label="Company">
            <h2>Company</h2>
            <ul>
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="hf-col" aria-label="Contact">
            <h2>Contact</h2>
            <ul>
              <li>
                <Link href="/contact">Start with the audit</Link>
              </li>
              <li>
                <a href="mailto:hello@omgx.ai">hello@omgx.ai</a>
              </li>
              <li>
                <span className="hf-addr">Bengaluru, India</span>
              </li>
              <li>
                <span className="hf-addr">India · Vietnam · China</span>
                <span className="hf-addr">Singapore · Indonesia · Kenya</span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="hf-rule">
          <span>Engineering beyond borders</span>
          <button
            type="button"
            className="hf-up"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              })
            }
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
