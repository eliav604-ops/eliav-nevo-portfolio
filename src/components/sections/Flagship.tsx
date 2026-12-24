import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Tag";
import { FlagshipTabs } from "./FlagshipTabs";

export function Flagship() {
  const f = profile.flagship;
  // Widened to boolean so the chart markup stays type-checked when it is switched off.
  const showCharts = f.chartSlot.enabled as boolean;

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

        {/* Key numbers: always visible, no tab click needed */}
        <Reveal delay={0.05} className="mt-10">
          <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {f.keyNumbers.map((n) => (
              <div
                key={n.value}
                className="flex flex-col gap-1 bg-bg px-5 py-5 sm:flex-row sm:items-baseline sm:gap-5 sm:px-6"
              >
                <dt className="font-mono text-3xl font-medium tracking-tight text-accent">
                  {n.value}
                </dt>
                <dd className="text-sm leading-snug text-muted">{n.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <FlagshipTabs tabs={f.tabs} />
        </Reveal>

        {showCharts ? (
          <div className="mt-16">
            <Reveal>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
                {f.chartSlot.heading}
              </h3>
            </Reveal>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {f.chartSlot.charts.map((chart, i) => (
                <Reveal key={chart.src} delay={i * 0.07} className="h-full">
                  <figure className="flex h-full flex-col rounded-xl border border-line bg-bg p-3 sm:p-4">
                    <div className="overflow-hidden rounded-lg border border-line bg-card">
                      <Image
                        src={chart.src}
                        alt={chart.alt}
                        width={chart.width}
                        height={chart.height}
                        sizes="(min-width: 1152px) 540px, (min-width: 768px) 45vw, 92vw"
                        className="h-auto w-full mix-blend-multiply"
                      />
                    </div>
                    <figcaption className="mt-4 px-1 pb-1 text-sm leading-relaxed text-muted">
                      {chart.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
