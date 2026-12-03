import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Tag";

export function Hero() {
  const { hero, links } = profile;

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {hero.subheadline}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href={links.linkedin} variant="secondary" external>
              {hero.secondaryCta.label}
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 sm:mt-20">
          <dl className="grid border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
            {hero.credibility.map((item) => (
              <div
                key={item.metric}
                className="border-b border-line py-6 last:border-b-0 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <dt className="font-mono text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {item.metric}
                </dt>
                <dd className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
