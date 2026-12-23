# Repository Guidelines

## Project Structure & Module Organization

This repository contains Astodev’s marketing site in Spanish and English, built with Next.js (App Router, static export) and TypeScript, and deployed through Netlify.

- `src/app/(es)/` and `src/app/(en)/en/` hold thin route files, one root layout per language. `global-not-found.tsx` is the bilingual 404.
- `src/components/screens/` holds each page body, shared by both languages through a `locale` prop. `src/components/home/` holds the home scenes and motion.
- `src/i18n/` holds the route map and the typed dictionaries (`es.ts`, `en.ts`).
- `src/content/` holds prices (`offers.ts`), projects, partner values and blog posts.
- `src/app/globals.css` holds design tokens and shared typography, buttons and layout utilities.
- `public/` stores static assets.
- `next.config.ts` and `netlify.toml` configure the export, build, headers and deployment.

Never duplicate a page per language. Add text to both dictionaries; prices go only in `offers.ts` (`price` in COP, `usd` in whole dollars, set by hand, no conversion). Spanish pages show COP with «desde»; English pages show USD with “From”.

## Build, Test, and Development Commands

Use Node.js 22, matching `netlify.toml`, and npm with the committed lockfile.

- `npm install`: install exact dependency versions from `package-lock.json`.
- `npm run dev`: start the Next.js server at `http://localhost:3000`.
- `npm run build`: export the production site to `out/`.
- `npm run check`: verify routes, anchors, links, languages, prices and forms in `out/`.
- `npm run preview`: serve `out/` locally.

## Coding Style & Naming Conventions

Use two-space indentation, single-quoted JavaScript strings, and semicolons. Name components in PascalCase (`ContactForm.tsx`), Spanish routes in lowercase Spanish (`nosotros`) and English routes under `/en/`, and global CSS classes in kebab-case. Define typed `Props` interfaces for reusable components. Components are server components by default; add `'use client'` only for interaction or motion.

Visual system: ink `#0B0712`, grape `#2A1245`, violet `#8B1EFF`, neon `#7DFF3A` (primary action and active state only, with ink text), mist `#F6F3FB`; Bricolage Grotesque for headings and Geist for text. Square modules, no gradients, glows or glassmorphism. Honor `prefers-reduced-motion` and keep all content readable without JavaScript. Keep copy concise and in plain language; Spanish is Colombian and uses «tú». Sample interfaces must be labeled as fictional data. No formatter or linter is configured, so match neighboring code closely.

## Testing Guidelines

There is no automated test suite or coverage requirement. Every change must pass `npm run build`, `npm run check` and `npx tsc --noEmit`. For UI changes, manually inspect affected routes at desktop and mobile widths. Verify keyboard focus, navigation, responsive layout, animation preferences, links, form validation, and success/error states. Netlify form delivery must be verified in a deployed environment.

## Commit & Pull Request Guidelines

Recent commits use short descriptive subjects, for example `partners section implemented`. Keep each commit focused and use an imperative, specific subject. Pull requests should explain the user-visible result, identify affected routes, list validation performed, link relevant issues, and include desktop and mobile screenshots for visual changes.

## Security & Generated Files

Do not commit secrets or API credentials. Preserve Netlify form names, honeypots, and confirmation routes. Do not edit or commit generated content in `out/`, `.next/`, or `node_modules/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
