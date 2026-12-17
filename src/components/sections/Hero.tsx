import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Tag";

export function Hero() {
  const { hero, links } = profile;
  // Widened to boolean so the markup stays type-checked while the portrait is off.
  const showPortrait = hero.portrait.enabled as boolean;

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div
            className={cn(
              showPortrait &&
                "lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-center lg:gap-16",
            )}
          >
            {showPortrait ? (
              // Mobile: small round avatar above the headline. Desktop: framed portrait on the right.
              <div className="mb-7 lg:order-2 lg:mb-0">
                <div className="relative size-24 overflow-hidden rounded-full border border-line bg-card shadow-sm sm:size-28 lg:size-auto lg:aspect-[4/5] lg:w-full lg:rounded-2xl">
                  <Image
                    src={hero.portrait.src}
                    alt={hero.portrait.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 272px, 112px"
                    className="object-cover object-[center_12%]"
                  />
                </div>
              </div>
            ) : null}

            <div className="lg:order-1">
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
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <LinkButton href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton href={links.linkedin} variant="secondary" external>
                  {hero.secondaryCta.label}
                </LinkButton>
                <LinkButton
                  href={links.cv}
                  variant="secondary"
                  download={links.cvFileName}
                >
                  <Download className="size-4" aria-hidden="true" />
                  {hero.cvCta.label}
                </LinkButton>
              </div>
            </div>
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
