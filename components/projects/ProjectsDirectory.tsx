"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Sketch, { type SketchKind } from "@/components/visuals/Sketch";
import { CASE_STUDIES, HERITAGE, projectAnchor } from "@/lib/content";

type FilterKey = "all" | "automation" | "data" | "testing" | "immersive";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All documented work" },
  { key: "automation", label: "SCADA & Automation" },
  { key: "data", label: "Data & Wireless IoT" },
  { key: "testing", label: "Test Rigs & Process" },
  { key: "immersive", label: "VR & Underwater" },
];

type Entry = {
  id: string;
  client: string;
  title: string;
  body: string;
  cat: string;
  art: string;
  filter: Exclude<FilterKey, "all">;
  badge: string;
};

const ENTRIES: Entry[] = [
  ...HERITAGE.map((h) => ({
    id: `${h.client}-${h.title}`,
    client: h.client,
    title: h.title,
    body: h.body,
    cat: h.cat,
    art: h.art,
    filter: (h.art === "data" ? "data" : h.art === "rig" || h.art === "coating" ? "testing" : "automation") as Entry["filter"],
    badge: "Bona fide heritage",
  })),
  { id: "bosch-wireless", ...pick(1), filter: "data", badge: "Bona fide heritage" },
  { id: "log9-vr", ...pick(3), filter: "immersive", badge: "Completed" },
  { id: "fishin-underwater", ...pick(4), filter: "immersive", badge: "Completed" },
];

function pick(i: number) {
  const c = CASE_STUDIES[i];
  return { client: c.client, title: c.title, body: c.body, cat: c.cat, art: c.art };
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectsDirectory() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const reduced = useReducedMotion();
  const visible = filter === "all" ? ENTRIES : ENTRIES.filter((e) => e.filter === filter);

  return (
    <div className="mt-12">
      <LayoutGroup id="proj-filter">
        <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const on = f.key === filter;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.key)}
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-colors ${on ? "text-cream" : "text-soft ring-1 ring-line hover:text-ink"}`}
              >
                {on && (
                  <motion.span
                    layoutId="proj-on"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.div layout={!reduced} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.article
              key={p.id}
              id={projectAnchor(p.client, p.title)}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-[20px] bg-white ring-1 ring-line transition-shadow duration-500 hover:shadow-lift target:ring-2 target:ring-blue-bright"
            >
              <div className="bg-blueprint relative h-48 bg-paper">
                <Sketch kind={p.art as SketchKind} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-red">{p.client}</span>
                  <span className={`rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] ${p.badge === "Completed" ? "bg-blue-mist text-blue" : "bg-paper text-muted ring-1 ring-line"}`}>
                    {p.badge}
                  </span>
                </div>
                <h3 className="h-card mt-3 text-[18px]">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-soft">{p.body}</p>
                <span className="mt-auto pt-5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">{p.cat}</span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
