# Amr Hussien Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

The site is implemented as a single-page experience with animated section switching, a hero section with a skill cloud, experience timeline, projects grid, writing section, and SEO metadata for production deployment at `amrhussien.dev`.

## Features

- Animated single-page navigation for `home`, `experience`, `projects`, and `blog`
- Data-driven content stored in `data/*.ts`
- Hero section with avatar, rotating intro lines, social links, and resume link
- Skill cloud and grouped skills content
- Experience timeline with highlights and tech stacks
- Project cards and writing cards
- SEO metadata, `robots.ts`, `sitemap.ts`, and JSON-LD person schema
- Responsive layout with custom styling and motion effects

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- `react-icon-cloud`

## Project Structure

```text
app/
  layout.tsx        # Root layout and JSON-LD injection
  page.tsx          # Main page shell entry
  robots.ts         # robots.txt metadata route
  sitemap.ts        # sitemap.xml metadata route

components/
  Hero.tsx
  Navbar.tsx
  PageShell.tsx
  experience/
  projects/
  skills/
  tabs/

data/
  experience.ts
  projects.ts
  skills.ts
  tabs.ts
  writing.ts

lib/
  metadata.ts       # Site metadata and structured data
```

## Getting Started

Install dependencies:

```bash
yarn
```

Start the development server:

```bash
yarn dev
```

Open `http://localhost:3000`.

## Available Scripts

```bash
yarn dev
yarn build
yarn start
yarn lint
```

## Content Updates

Most portfolio content is managed through the data files:

- `data/experience.ts` for work history
- `data/projects.ts` for projects
- `data/skills.ts` for grouped skills
- `data/writing.ts` for blog or article links
- `lib/metadata.ts` for SEO metadata, social metadata, and person schema

Static assets live in `public/`, including the avatar and project images.

## Notes

- The site currently renders as a single landing page with client-side section switching.
- Navigation currently exposes `home`, `experience`, `projects`, and `blog`.
- Theme-related components exist in the codebase, but they are not currently mounted in the active page shell.
