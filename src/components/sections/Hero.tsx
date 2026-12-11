"use client";

import { ArrowRight, Github, Linkedin, Terminal } from "lucide-react";
import { MetricCounter } from "@/components/ui/MetricCounter";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLanguage } from "@/context/LanguageContext";
import { IMPACT_METRICS, SITE_CONFIG, UI_COPY } from "@/data/content";

export function Hero() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#1E1E22] pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      {/* Subtle architectural background layers */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-hero-glow pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Staggered high-contrast typographic identity */}
          <div className="lg:col-span-7">
            <div
              className="animate-hero-enter inline-flex items-center gap-2.5 rounded-full border border-[#1E1E22] bg-[#0A0A0C] px-3.5 py-1.5"
              style={{ animationDelay: "0ms" }}
            >
              <span
                aria-hidden="true"
                className="animate-accent-pulse h-2 w-2 rounded-full bg-[#C6F432]"
              />
              <span className="font-mono text-xs tracking-wide text-[#A1A1AA]">
                {copy.hero.eyebrow}
              </span>
            </div>

            <h1
              className="animate-hero-enter mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
              style={{
                fontFamily: "var(--font-display)",
                animationDelay: "80ms",
              }}
            >
              Tomás Agustín{" "}
              <span className="inline-block">
                Lazarte<span className="text-[#C6F432]">.</span>
              </span>
            </h1>

            <p
              className="animate-hero-enter mt-6 max-w-2xl text-lg leading-relaxed text-[#A1A1AA] sm:text-xl"
              style={{ animationDelay: "160ms" }}
            >
              {copy.hero.subtitle}
            </p>

            <div
              className="animate-hero-enter mt-9 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "240ms" }}
            >
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#C6F432] px-6 py-3 text-sm font-semibold text-black transition-colors duration-150 hover:bg-[#d4fa58] active:scale-[0.99]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#0A0A0C] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-[#C6F432]/60 hover:bg-[#111114]"
              >
                <span>{copy.hero.secondaryCta}</span>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E1E22] bg-[#0A0A0C] text-[#A1A1AA] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E1E22] bg-[#0A0A0C] text-[#A1A1AA] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Spec Card with Spotlight + blinking terminal cursor */}
          <div
            className="animate-hero-enter lg:col-span-5"
            style={{ animationDelay: "320ms" }}
          >
            <SpotlightCard className="shadow-[0_0_60px_-20px_rgba(198,244,50,0.12)] hover:border-[#C6F432]/35">
              <div className="flex items-center justify-between border-b border-[#1E1E22] bg-[#111114]/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#C6F432]" />
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {copy.hero.specHeader}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#C6F432]/25 bg-[#C6F432]/10 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#C6F432]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C6F432]" />
                  {copy.hero.specStatus}
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                <div className="text-[#71717A]">
                  <span className="text-[#C6F432]">export const</span>{" "}
                  <span className="text-white">engineer</span> = {"{"}
                </div>

                <div className="space-y-1.5 pl-4">
                  <div>
                    <span className="text-[#A1A1AA]">focus:</span>{" "}
                    <span className="text-white">
                      &quot;Clean Architecture &amp; APIs&quot;
                    </span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                  <div>
                    <span className="text-[#A1A1AA]">backend:</span>{" "}
                    <span className="text-white">
                      [&quot;.NET Core&quot;, &quot;Node.js&quot;, &quot;Python&quot;]
                    </span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                  <div>
                    <span className="text-[#A1A1AA]">data:</span>{" "}
                    <span className="text-white">
                      [&quot;SQL Server&quot;, &quot;MySQL&quot;, &quot;MongoDB&quot;]
                    </span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                  <div>
                    <span className="text-[#A1A1AA]">security:</span>{" "}
                    <span className="text-white">&quot;JWT + RBAC&quot;</span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                  <div>
                    <span className="text-[#A1A1AA]">delivery:</span>{" "}
                    <span className="text-white">
                      &quot;Docker + GitHub Actions&quot;
                    </span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                  <div>
                    <span className="text-[#A1A1AA]">p95Latency:</span>{" "}
                    <span className="text-[#C6F432]">&quot;&lt; 200ms&quot;</span>
                    <span className="text-[#71717A]">,</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[#71717A]">
                  <span>{"} as const;"}</span>
                  <span
                    aria-hidden="true"
                    className="animate-terminal-cursor font-bold text-[#C6F432]"
                  >
                    _
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Real Impact Metrics Bar with progressive 800ms count-up */}
        <Reveal className="mt-16 sm:mt-20" delayMs={120}>
          <p className="mb-4 font-mono text-xs tracking-[0.14em] text-[#71717A] uppercase">
            {copy.hero.metricsCaption}
          </p>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#1E1E22] bg-[#1E1E22] sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="group bg-[#0A0A0C] p-6 transition-colors duration-200 hover:bg-[#111114]"
              >
                <p
                  className="font-mono text-3xl font-bold tracking-tight text-[#C6F432] tabular-nums"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <MetricCounter value={metric.value} durationMs={800} />
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {metric.label[locale]}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#71717A]">
                  {metric.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
