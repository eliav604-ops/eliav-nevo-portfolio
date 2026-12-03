"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Profile } from "@/data/profile";
import { cn } from "@/lib/cn";

type Tabs = Profile["flagship"]["tabs"];
type TabKey = keyof Tabs;

const ORDER: TabKey[] = ["overview", "methodology", "findings"];

export function FlagshipTabs({ tabs }: { tabs: Tabs }) {
  const [active, setActive] = useState<TabKey>("overview");
  const reduce = useReducedMotion();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = ORDER.indexOf(active);
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (i + 1) % ORDER.length;
    if (e.key === "ArrowLeft") next = (i - 1 + ORDER.length) % ORDER.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = ORDER.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(ORDER[next]);
    refs.current[ORDER[next]]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="SIP case study sections"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-line"
      >
        {ORDER.map((key) => {
          const selected = key === active;
          return (
            <button
              key={key}
              ref={(el) => {
                refs.current[key] = el;
              }}
              role="tab"
              id={`sip-tab-${key}`}
              type="button"
              aria-selected={selected}
              aria-controls={`sip-panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(key)}
              className={cn(
                "relative -mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                selected
                  ? "border-accent text-ink"
                  : "border-transparent text-muted hover:text-ink",
              )}
            >
              {tabs[key].label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`sip-panel-${active}`}
        aria-labelledby={`sip-tab-${active}`}
        tabIndex={0}
        className="pt-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
          >
            {active === "overview" ? <Overview data={tabs.overview} /> : null}
            {active === "methodology" ? (
              <Methodology data={tabs.methodology} />
            ) : null}
            {active === "findings" ? <Findings data={tabs.findings} /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Overview({ data }: { data: Tabs["overview"] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <p className="text-pretty text-lg leading-relaxed text-ink lg:col-span-3">
        {data.lead}
      </p>
      <ul className="space-y-6 lg:col-span-2">
        {data.highlights.map((h) => (
          <li key={h.title} className="border-l-2 border-accent pl-4">
            <h4 className="text-[15px] font-semibold text-ink">{h.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Methodology({ data }: { data: Tabs["methodology"] }) {
  return (
    <ol className="grid gap-5 lg:grid-cols-2">
      {data.datasets.map((d) => (
        <li
          key={d.title}
          className="flex flex-col rounded-lg border border-line bg-bg p-5 sm:p-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            {d.tag}
          </p>
          <h4 className="mt-2 text-base font-semibold leading-snug text-ink">
            {d.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{d.body}</p>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {d.stats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline gap-4 py-2.5"
              >
                <dt className="w-28 shrink-0 font-mono text-sm font-medium text-ink sm:w-32">
                  {s.value}
                </dt>
                <dd className="text-sm leading-snug text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  );
}

function Findings({ data }: { data: Tabs["findings"] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {data.items.map((f, i) => (
        <li
          key={f.title}
          className="flex flex-col rounded-lg border border-line bg-bg p-5 sm:p-6"
        >
          <p className="font-mono text-[11px] text-accent">
            {String(i + 1).padStart(2, "0")}
          </p>
          <div className="mt-2 border-b border-line pb-4">
            <p className="font-mono text-xl font-medium tracking-tight text-ink sm:text-2xl">
              {f.metric.value}
            </p>
            <p className="mt-1 text-xs leading-snug text-muted">
              {f.metric.label}
            </p>
          </div>
          <h4 className="mt-4 text-[15px] font-semibold leading-snug text-ink">
            {f.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}
