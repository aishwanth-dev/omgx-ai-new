"use client";

import dynamic from "next/dynamic";
import { MARKERS } from "@/lib/site";

const Globe = dynamic(() => import("@/components/visuals/Globe"), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#14306a,#071631_70%)]" />,
});

/** The markets globe for server-rendered pages: client-only, loaded when the page needs it. */
export default function GlobeLazy() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-[9px] bg-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-cream/80 ring-1 ring-white/15">
        <span className="h-1.5 w-1.5 rounded-full bg-red-coral" aria-hidden="true" />
        Bengaluru hub
      </span>
      <div className="aspect-square w-full">
        <Globe markers={MARKERS} originKey="india" active={null} />
      </div>
    </div>
  );
}
