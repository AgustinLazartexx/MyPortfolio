"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, UI_COPY } from "@/data/content";

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const copy = UI_COPY[locale];

  const [activeSection, setActiveSection] = useState<string>("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const isGlassActive = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        isGlassActive
          ? "border-b border-white/10 bg-black/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-[#C6F432] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="rounded-sm py-1 transition-opacity duration-150 hover:opacity-85"
          aria-label="agustin.dev"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive ? "text-white" : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.label[locale]}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3.5 -bottom-[1px] h-[2px] origin-center rounded-full bg-[#C6F432] transition-[transform,opacity] duration-200 ease-out ${
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={copy.nav.languageLabel}
            className="inline-flex items-center rounded-md border border-[#1E1E22] bg-[#0A0A0C]/90 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-pressed={locale === "es"}
              className={`rounded-[5px] px-2.5 py-1 font-medium transition-colors duration-150 ${
                locale === "es"
                  ? "bg-[#C6F432] text-black"
                  : "text-[#A1A1AA] hover:text-white"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-[5px] px-2.5 py-1 font-medium transition-colors duration-150 ${
                locale === "en"
                  ? "bg-[#C6F432] text-black"
                  : "text-[#A1A1AA] hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1E1E22] bg-[#0A0A0C] text-white transition-colors duration-150 hover:border-[#C6F432]/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-black/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? "bg-[#111114] text-white"
                        : "text-[#A1A1AA] hover:bg-[#0A0A0C] hover:text-white"
                    }`}
                  >
                    <span>{item.label[locale]}</span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full bg-[#C6F432] transition-[transform,opacity] duration-200 ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
