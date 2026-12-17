import { Check, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { buttonClasses } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Tag";

export function Contact() {
  const c = profile.contact;
  const { links } = profile;

  return (
    <section
      id={c.id}
      aria-labelledby="contact-title"
      className="border-t border-line pb-20 pt-20 sm:pb-28 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-2xl border border-line bg-card p-7 sm:p-12">
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2
              id="contact-title"
              className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {c.title}
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
              {c.intro}
            </p>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
              {c.tracks.map((track) => (
                <div key={track.title}>
                  <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    {track.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {track.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-relaxed text-ink"
                      >
                        <Check
                          className="mt-1 size-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:flex-wrap">
              <CopyEmailButton email={links.email} />
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "md")}
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={links.cv}
                download={links.cvFileName}
                className={buttonClasses("secondary", "md")}
              >
                <Download className="size-4" aria-hidden="true" />
                {profile.hero.cvCta.label}
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "md")}
              >
                <GitHubIcon className="size-4" />
                GitHub
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
