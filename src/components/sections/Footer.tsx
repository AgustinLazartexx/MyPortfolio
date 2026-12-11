"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG, UI_COPY } from "@/data/content";

export function Footer() {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale];

  return (
    <footer className="bg-transparent py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <BrandLogo />
          <p className="text-xs text-[#71717A]">
            © {SITE_CONFIG.year} {SITE_CONFIG.fullName}. {copy.footer.rights}
          </p>
          <p className="font-mono text-[11px] text-[#52525B]">
            {copy.footer.builtWith}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E1E22] bg-[#0A0A0C] text-[#A1A1AA] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E1E22] bg-[#0A0A0C] text-[#A1A1AA] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E1E22] bg-[#0A0A0C] text-[#A1A1AA] transition-[border-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href="#inicio"
            aria-label={copy.footer.backToTop}
            className="group ml-1 inline-flex items-center gap-1.5 rounded-md border border-[#1E1E22] bg-[#0A0A0C] px-3 py-2 font-mono text-xs text-[#A1A1AA] transition-colors duration-150 hover:border-[#C6F432]/60 hover:text-[#C6F432]"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:-translate-y-0.5" />
            <span>{copy.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
