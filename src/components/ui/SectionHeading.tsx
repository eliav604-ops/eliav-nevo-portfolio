import { Eyebrow } from "./Tag";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-3 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
