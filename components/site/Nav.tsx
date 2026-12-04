"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { NAV } from "@/lib/nav";

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 34, mass: 0.6 } as const;
const MORPH = 180; // px of scroll over which the bar becomes the capsule
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const band = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/** "Book a call" scrolls to the form at the foot of the current page; without one it opens the contact form. */
export function useBookCall() {
  const router = useRouter();
  return (e?: React.MouseEvent) => {
    const el = document.getElementById("book-call");
    if (el) {
      e?.preventDefault();
      el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      return;
    }
    e?.preventDefault();
    router.push("/contact#book-call");
  };
}

/**
 * One navigation that changes shape with scroll.
 * Top of page: mark + wordmark left, links in the middle, Book a call right,
 * all sitting directly on the page. As the page scrolls the bar narrows, the
 * wordmark folds away and both ends join the links inside one frosted white
 * capsule with a hairline border. Every property is a MotionValue derived
 * from scroll — no React state changes while scrolling.
 */
export default function Nav() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const bookCall = useBookCall();
  const [desktop, setDesktop] = useState(true);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number>();

  const { scrollY } = useScroll();
  const raw = useTransform(scrollY, [0, MORPH], [0, 1], { clamp: true });
  const spring = useSpring(raw, { stiffness: 220, damping: 32, mass: 0.6 });
  const p = reduced ? raw : spring;

  const wide = 1280;
  const narrow = desktop ? 860 : 1280;
  const maxWidth = useTransform(p, (v) => `${lerp(wide, narrow, v)}px`);
  const top = useTransform(p, (v) => `${lerp(16, 10, v)}px`);
  const pad = useTransform(p, (v) => `${lerp(4, 6, v)}px`);
  const bg = useTransform(p, (v) => `rgba(255,255,255,${0.86 * v})`);
  const ring = useTransform(
    p,
    (v) =>
      `0 0 0 1px rgba(10,18,34,${0.08 * v}), 0 1px 2px rgba(6,19,38,${0.06 * v}), 0 18px 40px -18px rgba(6,19,38,${0.28 * v})`,
  );
  const blur = useTransform(p, (v) => `blur(${18 * v}px) saturate(${100 + 60 * v}%)`);
  const wordW = useTransform(p, (v) => `${desktop ? 104 * (1 - band(v, 0.15, 0.7)) : 104}px`);
  const wordO = useTransform(p, (v) => (desktop ? 1 - band(v, 0.05, 0.5) : 1));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSub(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openSub = () => {
    window.clearTimeout(closeTimer.current);
    setSub(true);
  };
  const closeSub = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setSub(false), 120);
  };

  const active = (href: string, children?: { href: string }[]) =>
    href === "/" ? pathname === "/" : pathname === href || !!children?.some((c) => pathname === c.href);

  return (
    <>
      <motion.header
        className="pointer-events-none fixed inset-x-0 z-50 flex justify-center px-3 sm:px-5"
        style={{ top }}
        initial={reduced ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <motion.nav
          aria-label="Primary"
          className="pointer-events-auto flex w-full items-center justify-between gap-3 rounded-[18px]"
          style={{ maxWidth, padding: pad, background: bg, boxShadow: ring, backdropFilter: blur, WebkitBackdropFilter: blur }}
        >
          {/* left: mark + wordmark that folds into the capsule */}
          <Link href="/" aria-label="OMGX AI — home" className="flex shrink-0 items-center gap-2.5 rounded-[12px] py-1 pl-1 pr-2 text-ink">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-[10px] bg-white p-1 shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_2px_6px_-2px_rgba(6,19,38,0.18)]">
              <Image src="/brand/omgx-mark-64.png" alt="" width={28} height={28} priority />
            </span>
            <motion.span
              className="overflow-hidden whitespace-nowrap text-[16px] font-semibold tracking-[-0.03em]"
              style={{ maxWidth: wordW, opacity: wordO }}
            >
              OMGX AI
            </motion.span>
          </Link>

          {/* middle: links, Home first */}
          <LayoutGroup id="nav">
            <div className="hidden items-center gap-0.5 lg:flex">
              {NAV.map((item) => {
                const on = active(item.href, item.children);
                const cls = `relative inline-flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                  on ? "text-ink" : "text-ink/60 hover:text-ink"
                }`;
                const indicator = on && (
                  <motion.span
                    layoutId="nav-on"
                    className="absolute inset-0 rounded-[10px] bg-ink/[0.06] shadow-[inset_0_0_0_1px_rgba(10,18,34,0.06)]"
                    transition={reduced ? { duration: 0 } : SPRING}
                    aria-hidden="true"
                  />
                );
                if (!item.children) {
                  return (
                    <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={cls}>
                      {indicator}
                      <span className="relative">{item.label}</span>
                    </Link>
                  );
                }
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openSub}
                    onMouseLeave={closeSub}
                    onFocus={openSub}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSub(false);
                    }}
                  >
                    <button
                      type="button"
                      className={cls}
                      aria-expanded={sub}
                      aria-haspopup="true"
                      onClick={() => setSub((s) => !s)}
                    >
                      {indicator}
                      <span className="relative">{item.label}</span>
                      <svg
                        className={`relative h-2.5 w-2.5 transition-transform duration-300 ${sub ? "rotate-180" : ""}`}
                        viewBox="0 0 10 10"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M2 3.5 5 6.5l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    {/* centred under the trigger; the padding is a hover bridge so the menu never closes mid-move */}
                    <div className="absolute left-1/2 top-full w-[300px] -translate-x-1/2 pt-3">
                      <AnimatePresence>
                        {sub && (
                          <motion.div
                            className="rounded-[16px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_2px_4px_rgba(6,19,38,0.06),0_24px_48px_-20px_rgba(6,19,38,0.35)]"
                            initial={reduced ? false : { opacity: 0, y: 6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={reduced ? undefined : { opacity: 0, y: 4, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: EASE }}
                            style={{ transformOrigin: "50% 0%" }}
                          >
                            {item.children.map((c, ci) => {
                              const here = pathname === c.href;
                              return (
                                <Link
                                  key={c.href}
                                  href={c.href}
                                  aria-current={here ? "page" : undefined}
                                  className={`group flex items-center gap-3 rounded-[11px] p-2.5 transition-colors ${here ? "bg-blue-mist" : "hover:bg-paper"}`}
                                >
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[11px] font-semibold ${
                                      ci === 0 ? "bg-blue text-cream" : "bg-ink text-cream"
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {ci === 0 ? "09" : "</>"}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-[13.5px] font-semibold text-ink">{c.label}</span>
                                    <span className="block text-[11.5px] text-muted">{c.note}</span>
                                  </span>
                                  <span className="text-muted transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                                    →
                                  </span>
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </LayoutGroup>

          {/* right: the one CTA, and the menu button on small screens */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#book-call"
              onClick={bookCall}
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-[11px] bg-blue px-4 text-[13.5px] font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(26,68,184,0.9),0_8px_20px_-10px_rgba(36,91,219,0.7)] transition-[transform,background-color] duration-300 hover:-translate-y-px hover:bg-blue-deep"
            >
              Book a call
              <svg className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M1.5 7h10.5M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white text-ink shadow-[0_0_0_1px_rgba(10,18,34,0.1)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-[#0A1222]/55 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="fixed inset-x-3 top-[72px] z-50 mx-auto max-h-[calc(100svh-88px)] max-w-[520px] overflow-y-auto rounded-[20px] bg-white p-2 text-ink shadow-[0_0_0_1px_rgba(10,18,34,0.08),0_30px_60px_-20px_rgba(6,19,38,0.4)] lg:hidden"
              initial={reduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE }}
            >
              <ul>
                {NAV.flatMap<{ href: string; label: string }>((item) => item.children ?? [item]).map((item, i) => (
                  <motion.li
                    key={item.href + item.label}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.28, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`flex items-center justify-between rounded-[12px] px-4 py-3 text-[16px] font-medium transition-colors hover:bg-paper ${
                        pathname === item.href ? "bg-blue-mist text-blue" : ""
                      }`}
                    >
                      {item.label}
                      <span className="text-[10px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#book-call"
                onClick={(e) => {
                  setOpen(false);
                  bookCall(e);
                }}
                className="mt-1 flex min-h-[48px] items-center justify-center rounded-[12px] bg-blue text-[15px] font-medium text-cream"
              >
                Book a call
              </a>
              <p className="mt-2 pb-1 text-center text-[10.5px] uppercase tracking-[0.12em] text-muted">
                OMGX AI · Bengaluru, India · hello@omgx.ai
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
