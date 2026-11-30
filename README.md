# Kishore S — Personal Developer Portfolio

A polished, motion-forward portfolio for **Kishore Saravanan**, a Full Stack Developer and AI Engineer. The site presents selected work, experience, skills, and ways to get in touch in a responsive Next.js experience.

## Highlights

- Modern App Router application built with Next.js and TypeScript
- Responsive, accessible sections for the hero, about, skills, experience, projects, and contact details
- Project explorer featuring NeuroTriage, VibeWork, ClaimAgent, Local Resume Checker, and Agni's Capsule
- Animated visual system using Framer Motion, custom glass UI components, and curated media assets
- Theme-aware interface with a downloadable resume and Formspree-powered contact form
- Vercel Analytics integration for production insights

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4, tw-animate-css |
| Animation | Framer Motion |
| Components | Base UI, shadcn/ui, Lucide React |
| Forms | Formspree |
| Analytics | Vercel Analytics |

## Getting Started

### Prerequisites

- Node.js 18 or later (Node.js 24 was used during development)
- npm (or pnpm)

### Install and run locally

```bash
git clone https://github.com/Kishore-Procode/personal-portfolio.git
cd personal-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm run start
```

## Configuration

Copy the example environment file before local development:

```bash
copy .env.example .env.local
```

On macOS or Linux, use `cp .env.example .env.local` instead. Then update the values as needed:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL used by the site metadata |
| `NEXT_PUBLIC_FORMSPREE_FORM_ID` | Formspree endpoint identifier for the contact form |

> `.env.local` is ignored by Git. Do not commit private keys or secrets.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server with Webpack |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | Checks TypeScript types without generating output |

## Project Structure

```text
app/                  # App Router pages, layout, and global styles
components/portfolio/ # Portfolio-specific sections and interaction logic
components/ui/        # Shared visual components
lib/                  # Portfolio content and supporting utilities
public/               # Resume, branding, project imagery, and other static assets
hooks/                # Reusable React hooks
```

## Content Updates

Most portfolio copy and project information lives in [`lib/portfolio-data.ts`](lib/portfolio-data.ts). Update this file to change profile information, experience, skills, project cards, links, or featured work.

Static portfolio visuals are stored under [`public/portfolio`](public/portfolio). Keep public asset paths aligned with the values in `portfolio-data.ts`.

## Deployment

The project is ready to deploy on [Vercel](https://vercel.com/new). Import the repository, set the environment variables from `.env.example` in the project settings, and deploy.

## License

This project is licensed under the [MIT License](LICENSE).

---

Designed and developed by [Kishore S](https://github.com/Kishore-Procode).
