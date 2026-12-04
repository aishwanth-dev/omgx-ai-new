import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "light" | "outline" | "glass" | "red";

/* Framer-style: 12px corners, a 1px inner top highlight, a tight contact shadow and a soft drop. */
export const BTN_BASE =
  "group relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-hidden rounded-[12px] px-5 text-[14px] font-medium tracking-[-0.01em] transition-[transform,box-shadow,background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";

export const BTN: Record<Variant, string> = {
  primary:
    "bg-blue text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(26,68,184,0.9),0_1px_2px_rgba(6,19,38,0.2),0_10px_24px_-10px_rgba(36,91,219,0.7)] hover:bg-blue-deep",
  red: "bg-red text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_0_1px_rgba(185,47,53,0.9),0_1px_2px_rgba(6,19,38,0.2),0_10px_24px_-10px_rgba(229,72,77,0.7)] hover:bg-red-deep",
  dark: "bg-ink text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_0_0_1px_rgba(10,18,34,1),0_1px_2px_rgba(6,19,38,0.25),0_10px_24px_-12px_rgba(6,19,38,0.6)] hover:bg-navy-3",
  light:
    "bg-white text-ink shadow-[inset_0_-1px_0_rgba(10,18,34,0.06),0_0_0_1px_rgba(10,18,34,0.08),0_1px_2px_rgba(6,19,38,0.08),0_8px_20px_-12px_rgba(6,19,38,0.35)] hover:bg-paper",
  outline: "bg-white/80 text-ink shadow-[0_0_0_1px_rgba(10,18,34,0.12),0_1px_2px_rgba(6,19,38,0.06)] hover:bg-white hover:shadow-[0_0_0_1px_rgba(10,18,34,0.22),0_1px_2px_rgba(6,19,38,0.08)]",
  glass: "bg-white/[0.08] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.16)] hover:bg-white/[0.14]",
};
const BASE = BTN_BASE;
const VARIANTS = BTN;

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${className}`}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1.5 7h10.5M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Real navigation only: every button is a link to an existing route or address. */
export default function Button({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const external = href.startsWith("mailto:") || href.startsWith("http");
  const inner = (
    <>
      <span className="relative">{children}</span>
      {arrow && <Arrow className="relative" />}
    </>
  );
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`;
  return external ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[14px] font-medium ${dark ? "text-cream" : "text-blue"}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <Arrow />
    </Link>
  );
}
