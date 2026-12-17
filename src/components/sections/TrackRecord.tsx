import { GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TrackRecord() {
  const t = profile.trackRecord;

  return (
    <section
      id={t.id}
      aria-labelledby="track-title"
      className="border-t border-line py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionHeading
                id="track-title"
                eyebrow={t.eyebrow}
                title={t.title}
              />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-3">
          <ol className="relative border-l border-line">
            {t.timeline.map((item, i) => (
              <li key={item.role} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-2 size-[9px] rounded-full border ${
                    i === 0
                      ? "border-accent bg-accent"
                      : "border-ink/40 bg-bg"
                  }`}
                />
                <Reveal delay={i * 0.05}>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-accent">{item.org}</p>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1} className="mt-12">
            <div className="rounded-xl border border-line bg-card p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap
                  className="size-4 text-accent"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {t.education.period}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {t.education.items.map((e) => (
                  <li key={e.degree}>
                    <p className="text-[15px] font-medium text-ink">
                      {e.degree}
                    </p>
                    <p className="text-sm text-muted">
                      {e.school}
                      <span className="ml-2 font-mono text-xs">{e.years}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
