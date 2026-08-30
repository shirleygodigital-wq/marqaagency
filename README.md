# Marqa — AI-Powered Growth Agency

A marketing website for Marqa, an AI-powered growth agency. The site includes a
home page with a hero section, service highlights, case studies with
infographic-style stats, client testimonials, a team section, a call-to-action,
and a footer with a newsletter signup form.

## Tech stack

- [TanStack Start](https://tanstack.com/start) (React 19, TanStack Router)
- Vite 7
- Tailwind CSS 4
- [lucide-react](https://lucide.dev/) icons
- Netlify Forms for the newsletter signup
- Deployed on Netlify

## Running locally

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

To build for production:

```bash
npm run build
```

Note: the newsletter form is handled by Netlify Forms, which only works once
the site is deployed to Netlify — it will not submit successfully in local
dev.

## Project structure

See [AGENTS.md](./AGENTS.md) for a detailed breakdown of the directory
structure and conventions.
