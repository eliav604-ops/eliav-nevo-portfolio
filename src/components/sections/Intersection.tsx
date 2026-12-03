import { FlaskConical, Landmark, Rocket, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  landmark: Landmark,
  flask: FlaskConical,
  rocket: Rocket,
};

export function Intersection() {
  const { intersection } = profile;

  return (
    <section
      id="intersection"
      aria-labelledby="intersection-title"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="intersection-title"
            eyebrow={intersection.eyebrow}
            title={intersection.title}
            intro={intersection.intro}
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {intersection.cards.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <li key={card.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <article className="flex h-full flex-col rounded-xl border border-line bg-card p-6 sm:p-7">
                    <div className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">
                      {card.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
