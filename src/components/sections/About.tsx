"use client";

import {
  Container,
  Gauge,
  GraduationCap,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { ENGINEERING_PILLARS, UI_COPY } from "@/data/content";
import type { EngineeringPillar } from "@/types/portfolio";

const PILLAR_ICONS: Record<EngineeringPillar["id"], typeof Layers> = {
  architecture: Layers,
  security: ShieldCheck,
  performance: Gauge,
  devops: Container,
};

export function About() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-20 border-b border-[#1E1E22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading index={copy.about.index} title={copy.about.title} />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bio + Education Card */}
          <Reveal className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-5">
              <p className="border-l-2 border-[#C6F432] pl-4 text-lg font-medium text-white">
                {copy.about.lead}
              </p>
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                {copy.about.paragraph1}
              </p>
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                {copy.about.paragraph2}
              </p>
            </div>

            <SpotlightCard className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C6F432]/25 bg-[#C6F432]/10 text-[#C6F432]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C6F432] uppercase">
                    {copy.about.educationLabel}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-white">
                    {copy.about.educationTitle}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#71717A]">
                    {copy.about.educationMeta}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right: 4 Engineering Pillars */}
          <Reveal className="lg:col-span-6" delayMs={80}>
            <p className="mb-4 font-mono text-xs tracking-[0.16em] text-[#71717A] uppercase">
              {copy.about.pillarsLabel}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {ENGINEERING_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <SpotlightCard
                    key={pillar.id}
                    as="article"
                    className="group p-5 hover:bg-[#111114]"
                  >
                    <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E1E22] bg-black text-[#A1A1AA] transition-colors duration-150 group-hover:border-[#C6F432]/40 group-hover:text-[#C6F432]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">
                      {pillar.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {pillar.description[locale]}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
