# AGENTS.md

Overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

Marqa is a marketing website for an AI-powered growth agency: home page with hero,
service highlights, case studies with stat callouts, testimonials, team, a call-to-action,
and a footer with a newsletter signup. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Icons | lucide-react |
| Forms | Netlify Forms (newsletter signup) |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── images/logo.png     # Brand mark used in header + footer
│   └── __forms.html        # Static skeleton so Netlify detects the newsletter form at build time
├── src
│   ├── components
│   │   ├── Header.tsx        # Sticky nav with logo, links, CTA
│   │   ├── Hero.tsx          # Home page hero
│   │   ├── Features.tsx      # Service highlights grid
│   │   ├── CaseStudies.tsx   # Infographic stat strip + case study cards
│   │   ├── Testimonials.tsx  # Client quote cards
│   │   ├── Team.tsx          # Team grid
│   │   ├── CTA.tsx           # Bottom call-to-action banner
│   │   ├── Footer.tsx        # Footer with links + newsletter signup
│   │   └── NewsletterForm.tsx # AJAX submit to Netlify Forms
│   ├── routes
│   │   ├── __root.tsx  # Root layout: fonts, meta, global styles
│   │   └── index.tsx   # Composes all home page sections
│   ├── router.tsx
│   └── styles.css      # Tailwind theme tokens (gold/ink palette, display font)
├── netlify.toml
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Key Concepts

### File-Based Routing (TanStack Router)
Routes are defined by files in `src/routes/`. `__root.tsx` is the shared layout;
`index.tsx` renders the single home page by composing the section components.

### Netlify Forms in an SSR app
`public/__forms.html` is a hidden, unrendered form that mirrors the newsletter
form's fields so Netlify's build bot can register it (Netlify can't detect
forms rendered client-side by React). `NewsletterForm.tsx` submits via
`fetch('/__forms.html', …)` with `application/x-www-form-urlencoded` — posting
to `/` would get intercepted by the SSR function instead of Netlify's form
handler. Forms only work on a deployed site, not local dev.

### Styling
Brand palette (near-black `#0b0b0c` background, gold `#c9a227` / `#e8cd6f`
accents, cream) and the display font (`Fraunces`) are defined as Tailwind
theme tokens in `src/styles.css`. Prefer the existing utility classes
(`text-gradient-gold`, `font-display`) over hardcoding colors/fonts.

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

- Components: PascalCase, one per file in `src/components/`
- Import paths use the `@/` alias for `src/`
- TypeScript strict mode
