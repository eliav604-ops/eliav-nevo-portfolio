"use client";

import { ArrowUpRight, PanelRightOpen } from "lucide-react";
import { useCallback, useState } from "react";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { buttonClasses } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export function Systems() {
  const { systems } = profile;
  const [activeId, setActiveId] = useState<string | null>(null);
  const close = useCallback(() => setActiveId(null), []);
  const active = projects.find((p) => p.id === activeId) ?? null;

  return (
    <section
      id={systems.id}
      aria-labelledby="systems-title"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="systems-title"
            eyebrow={systems.eyebrow}
            title={systems.title}
            intro={systems.intro}
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.id}>
              <Reveal delay={i * 0.07} className="h-full">
                <ProjectCard
                  project={project}
                  onOpen={() => setActiveId(project.id)}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Drawer
        open={active !== null}
        onClose={close}
        eyebrow={active?.category.toUpperCase()}
        title={active?.title ?? ""}
      >
        {active ? <ProjectDetails project={active} /> : null}
      </Drawer>
    </section>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-card p-6 transition-colors hover:border-ink/25">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone="accent">{project.category}</Tag>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-ink">
        {project.title}
      </h3>
      <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>

      <dl className="mt-6 space-y-5 border-t border-line pt-5">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            The Problem
          </dt>
          <dd className="mt-1.5 text-[15px] leading-relaxed text-ink">
            {project.businessProblem}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            The Outcome
          </dt>
          <dd className="mt-1.5 text-[15px] leading-relaxed text-ink">
            {project.impactOrStatus}
          </dd>
        </div>
      </dl>

      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.techStack.map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>

      {project.caseStudyDetails || project.liveUrl ? (
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.caseStudyDetails ? (
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              className={buttonClasses("secondary", "sm")}
            >
              <PanelRightOpen className="size-4" aria-hidden="true" />
              Technical details
              <span className="sr-only"> for {project.title}</span>
            </button>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("ghost", "sm")}
            >
              View live
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only"> {project.title} (opens in new tab)</span>
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const d = project.caseStudyDetails;

  return (
    <div className="space-y-8">
      <p className="text-[15px] leading-relaxed text-muted">{project.tagline}</p>

      <DetailBlock label="The Problem" text={project.businessProblem} />
      <DetailBlock label="Solution Architecture" text={project.solutionBuilt} />
      <DetailBlock label="Outcome / Status" text={project.impactOrStatus} />

      {d?.summary ? (
        <p className="rounded-lg border border-line bg-bg p-4 text-sm leading-relaxed text-muted">
          {d.summary}
        </p>
      ) : null}

      {d?.sections.map((s) => (
        <div key={s.heading}>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            {s.heading}
          </h3>
          <ul className="mt-3 space-y-2">
            {s.points.map((p) => (
              <li
                key={p}
                className="relative pl-4 text-[15px] leading-relaxed text-ink before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-ink/40"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
          Stack
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DetailBlock({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
        {label}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink">{text}</p>
    </div>
  );
}
