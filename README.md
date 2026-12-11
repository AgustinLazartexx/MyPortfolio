# Portfolio Personal — Tomás Agustín Lazarte (`agustin.dev`)

Portfolio web de ingeniería de software construido con **Next.js (App Router)**, **React**, **TypeScript estricto** y **Tailwind CSS**.

Diseñado con una estética **Oscura / Tech** (`#000000`, `#FFFFFF`, `#C6F432`), sin fotografía personal, arquitectura modular y soporte **bilingüe completo (ES / EN)**.

---

## Stack Tecnológico

- **Framework:** Next.js 15 (App Router) + React 19
- **Lenguaje:** TypeScript (modo `strict`)
- **Estilos:** Tailwind CSS v4
- **Tipografías:** `Space Grotesk`, `Inter` y `JetBrains Mono` (`next/font/google`)
- **Íconos:** `lucide-react`

---

## Estructura del Proyecto

```text
src/
├── app/
│   ├── api/contact/route.ts   # Endpoint POST /api/contact (validación + Resend / fallback)
│   ├── globals.css            # Tokens de diseño, paleta y utilidades base
│   ├── icon.svg               # Favicon minimalista negro + #C6F432
│   ├── layout.tsx             # Fuentes, SEO/OpenGraph y LanguageProvider
│   └── page.tsx               # Composición de secciones
├── components/
│   ├── sections/              # Navbar, Hero, About, Stack, Projects, Contact, Footer
│   └── ui/                    # BrandLogo, SectionHeading
├── context/
│   └── LanguageContext.tsx    # Estado bilingüe ES/EN persistido en localStorage
├── data/
│   ├── content.ts             # Copy ES/EN, métricas, pilares, stack y links
│   └── projects.ts            # Proyectos y casos de estudio tipados
└── types/
    └── portfolio.ts           # Contratos TypeScript centralizados
```

---

## Instalación y Uso Local

1. Instalar dependencias:

```bash
npm install
```

2. Crear el archivo de variables de entorno local (opcional para el envío real de emails):

```bash
cp .env.example .env.local
```

3. Levantar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Comandos útiles

```bash
npm run typecheck   # Verificación estricta de TypeScript
npm run lint        # Linting con ESLint
npm run build       # Build de producción
npm run start       # Ejecutar build de producción
```

---

## Configurar el Formulario de Contacto (`POST /api/contact`)

El formulario realiza validación tanto en cliente como en servidor (`/api/contact`).

- **Modo desarrollo / demo (por defecto):** Si `RESEND_API_KEY` no está definida, el endpoint valida los datos, registra el mensaje en consola del servidor y responde `{ ok: true, mode: "demo" }`.
- **Modo producción con Resend:**
  1. Creá una cuenta en [Resend](https://resend.com) y generá una API Key.
  2. Configurá `.env.local` (o las variables de entorno en Vercel):

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxx
CONTACT_TO_EMAIL=agustinlazarte412@gmail.com
CONTACT_FROM_EMAIL="Portfolio <contacto@tudominio.com>"
```

---

## Cómo Agregar Nuevos Proyectos

Todos los proyectos viven en `src/data/projects.ts` con tipado estricto (`ProjectItem`). Para sumar uno nuevo, agregá un objeto al array `PROJECTS`:

```ts
{
  id: "mi-nuevo-proyecto",
  code: "CASE 03",
  featured: true,
  title: {
    es: "Título en Español",
    en: "Title in English",
  },
  role: {
    es: "Backend Developer",
    en: "Backend Developer",
  },
  type: {
    es: "Open Source",
    en: "Open Source",
  },
  period: {
    es: "Enero 2026 – Presente",
    en: "January 2026 – Present",
  },
  location: "Tucumán, AR",
  summary: {
    es: "Resumen técnico breve.",
    en: "Short technical summary.",
  },
  metrics: [
    {
      value: "-40%",
      label: { es: "Latencia API", en: "API Latency" },
    },
  ],
  achievements: [
    {
      title: { es: "Arquitectura", en: "Architecture" },
      description: { es: "Detalle del logro.", en: "Achievement detail." },
      highlight: "-40%",
    },
  ],
  stack: [".NET Core", "Docker", "PostgreSQL"],
  repoUrl: "https://github.com/AgustinLazartexx/mi-repo",
  liveUrl: "https://demo.ejemplo.com",
}
```

Los botones **Ver código** y **Ver demo** aparecen automáticamente cuando definís `repoUrl` o `liveUrl`.

---

## Cómo Extender con Nuevas Secciones

Para sumar futuras secciones (por ejemplo *Blog*, *Certificaciones* o *Descarga de CV*):

1. Agregá la nueva entrada en `NAV_ITEMS` y sus textos ES/EN en `UI_COPY` dentro de `src/data/content.ts`.
2. Creá el componente en `src/components/sections/NombreSeccion.tsx`.
3. Importalo dentro de `<main>` en `src/app/page.tsx`.
