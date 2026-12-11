"use client";

import { Cpu, Database, Layout, Server } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { STACK_CATEGORIES, UI_COPY } from "@/data/content";
import type { StackCategory } from "@/types/portfolio";

const CATEGORY_ICONS: Record<StackCategory["id"], typeof Server> = {
  backend: Server,
  frontend: Layout,
  databases: Database,
  devops: Cpu,
};

export function Stack() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-[#1E1E22] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            index={copy.stack.index}
            title={copy.stack.title}
            description={copy.stack.description}
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {STACK_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <Reveal key={category.id} delayMs={idx * 60}>
                <SpotlightCard
                  as="article"
                  className="group h-full p-6 hover:bg-[#111114] sm:p-7"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E1E22] bg-black text-[#A1A1AA] transition-colors duration-150 group-hover:border-[#C6F432]/40 group-hover:text-[#C6F432]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs text-[#71717A] transition-colors duration-150 group-hover:text-[#C6F432]">
                          {category.index}
                        </span>
                      </div>

                      <h3
                        className="mt-5 text-xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {category.title[locale]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {category.subtitle[locale]}
                      </p>
                    </div>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {category.items.map((tech) => (
                        <li
                          key={tech}
                          className="cursor-default rounded-md border border-[#1E1E22] bg-black px-3 py-1.5 font-mono text-xs text-[#E4E4E7] transition-[border-color,color,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-[#C6F432] hover:text-[#C6F432]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
