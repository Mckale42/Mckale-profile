# Mabluza Portfolio

Premium developer portfolio built with Next.js App Router, TypeScript, TailwindCSS, react-three-fiber, drei, and framer-motion.

## Features

- Full-viewport 3D hero with cursor parallax + scroll-reactive transform
- WebGL fallback + reduce-motion mode
- Data-driven project pages from a single source (`data/projects.ts`)
- Routes: `/`, `/projects`, `/projects/[slug]`, `/about`, `/contact`
- Command palette (`⌘K` / `Ctrl+K`) for navigation and actions
- Sticky glass nav with active home section highlight
- Showcase/Grid project gallery modes
- Accessibility-friendly focus styles and semantic headings
- Build Log mini-blog and polished contact experience

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build and lint

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```txt
app/
  about/
  contact/
  projects/
    [slug]/
  layout.tsx
  page.tsx
components/
  3d/
  layout/
  sections/
  ui/
data/
  projects.ts
  site.ts
hooks/
lib/
```

## Replace placeholder content

- Update portfolio projects in `data/projects.ts`
- Update timeline/build log in `data/site.ts`
- Replace visual placeholders in `app/projects/[slug]/page.tsx`
- Replace contact/social links in:
  - `components/sections/contact-section.tsx`
  - `components/layout/site-footer.tsx`
