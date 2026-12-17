import { BarChart3 } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Tag } from "@/components/ui/Tag";
import { FlagshipTabs } from "./FlagshipTabs";

export function Flagship() {
  const f = profile.flagship;
  // Widened to boolean so the slot markup stays type-checked while it is hidden.
  const showChartSlot = f.chartSlot.enabled as boolean;

  return (
    <section
      id={f.id}
      aria-labelledby="flagship-title"
      className="border-y border-line bg-card py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-3">
              <Eyebrow>{f.eyebrow}</Eyebrow>
              <h2
                id="flagship-title"
                className="mt-3 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                {f.title}
              </h2>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
                {f.framing}
              </p>
            </div>

            <dl className="divide-y divide-line self-end border-y border-line lg:col-span-2">
              {f.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 py-3"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <FlagshipTabs tabs={f.tabs} />
        </Reveal>

        {showChartSlot ? (
        <Reveal delay={0.05} className="mt-14">
          <figure
            aria-label={f.chartSlot.label}
            className="rounded-xl border border-dashed border-ink/25 bg-bg p-5 sm:p-7"
          >
            <figcaption className="flex flex-wrap items-center gap-3">
              <BarChart3 className="size-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink">
                {f.chartSlot.label}
              </span>
              <Tag tone="warning">SLOT</Tag>
            </figcaption>
            <p className="mt-2 text-sm text-muted">{f.chartSlot.hint}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {f.chartSlot.panels.map((label) => (
                <div
                  key={label}
                  className="grid aspect-[16/10] place-items-center rounded-lg border border-line bg-card p-4 text-center"
                >
                  <span className="font-mono text-xs text-muted">{label}</span>
                </div>
              ))}
            </div>
          </figure>
        </Reveal>
        ) : null}
      </div>
    </section>
  );
}
