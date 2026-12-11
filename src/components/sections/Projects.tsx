"use client";

import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  MapPin,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG, UI_COPY } from "@/data/content";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  return (
    <section
      id="proyectos"
      className="scroll-mt-20 border-b border-[#1E1E22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index={copy.projects.index}
            title={copy.projects.title}
            description={copy.projects.description}
          />
        </Reveal>

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 80}>
              <SpotlightCard as="article">
                {/* Header Bar */}
                <div className="border-b border-[#1E1E22] bg-[#111114]/70 px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded bg-[#C6F432] px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider text-black">
                        {project.code}
                      </span>
                      <span className="rounded border border-[#27272A] bg-black px-2.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
                        {project.type[locale]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#71717A]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#C6F432]" />
                        {project.period[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#71717A]" />
                        {project.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <h3
                        className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {project.title[locale]}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#C6F432] sm:text-sm">
                        {project.role[locale]}
                      </p>
                    </div>

                    {project.repoUrl || project.liveUrl ? (
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-black px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>{copy.projects.repoCta}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        ) : null}
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-[#C6F432] px-3.5 py-2 text-xs font-semibold text-black transition-colors duration-150 hover:bg-[#d4fa58]"
                          >
                            <span>{copy.projects.liveCta}</span>
                            <ExternalLink className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8">
                  <p className="max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {project.summary[locale]}
                  </p>

                  {/* Highlight Metrics */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.value}
                        className="rounded-lg border border-[#1E1E22] bg-black px-4 py-3.5"
                      >
                        <p className="font-mono text-xl font-bold text-[#C6F432] tabular-nums sm:text-2xl">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-[#A1A1AA]">
                          {metric.label[locale]}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Achievements */}
                  <div className="mt-8">
                    <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.16em] text-[#71717A] uppercase">
                      {copy.projects.achievementsLabel}
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      {project.achievements.map((achievement) => (
                        <div
                          key={achievement.title.es}
                          className="rounded-lg border border-[#1E1E22] bg-[#0E0E11] p-4 transition-colors duration-150 hover:border-[#2A2A32]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-white">
                              {achievement.title[locale]}
                            </h4>
                            {achievement.highlight ? (
                              <span className="shrink-0 rounded border border-[#C6F432]/30 bg-[#C6F432]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#C6F432]">
                                {achievement.highlight}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                            {achievement.description[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-8 border-t border-[#1E1E22] pt-6">
                    <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#71717A] uppercase">
                      {copy.projects.stackLabel}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="cursor-default rounded-md border border-[#1E1E22] bg-black px-2.5 py-1 font-mono text-xs text-[#E4E4E7] transition-[border-color,color,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-[#C6F432]/70 hover:text-[#C6F432]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* GitHub More Repositories Banner */}
        <Reveal className="mt-10" delayMs={80}>
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#1E1E22] bg-black text-[#C6F432]">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {copy.projects.githubBannerTitle}
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-[#A1A1AA]">
                    {copy.projects.githubBannerSubtitle}
                  </p>
                </div>
              </div>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#27272A] bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-[#C6F432] hover:text-[#C6F432]"
              >
                <span>{copy.projects.githubBannerCta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
              </a>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
