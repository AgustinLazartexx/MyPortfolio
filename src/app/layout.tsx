import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tomás Agustín Lazarte — Full-Stack & Backend Developer",
    template: "%s | Tomás Agustín Lazarte",
  },
  description:
    "Portfolio de Tomás Agustín Lazarte, Desarrollador Full-Stack y Backend especializado en arquitecturas limpias, APIs RESTful con .NET Core y Node.js, bases de datos SQL/NoSQL y despliegues con Docker y CI/CD.",
  keywords: [
    "Tomás Agustín Lazarte",
    "Full-Stack Developer",
    "Backend Developer",
    ".NET Core",
    "C#",
    "Node.js",
    "TypeScript",
    "Python",
    "Docker",
    "CI/CD",
    "SQL Server",
    "MongoDB",
    "Tucumán",
    "Argentina",
  ],
  authors: [{ name: "Tomás Agustín Lazarte" }],
  creator: "Tomás Agustín Lazarte",
  openGraph: {
    type: "website",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    title: "Tomás Agustín Lazarte — Full-Stack & Backend Developer",
    description:
      "Arquitecturas de software escalables, APIs de alto rendimiento con .NET Core y Node.js, optimización de bases de datos y automatización con Docker y CI/CD.",
    siteName: "agustin.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomás Agustín Lazarte — Full-Stack & Backend Developer",
    description:
      "Arquitecturas escalables, APIs de alto rendimiento y software limpio listo para producción.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative min-h-screen bg-black text-white antialiased">
        {/* Global subtle dot matrix texture */}
        <div
          aria-hidden="true"
          className="bg-tech-dots pointer-events-none fixed inset-0 z-0"
        />

        {/* Top 2px GPU-accelerated reading progress bar */}
        <ScrollProgress />

        <div className="relative z-10">
          <LanguageProvider>{children}</LanguageProvider>
        </div>
      </body>
    </html>
  );
}
