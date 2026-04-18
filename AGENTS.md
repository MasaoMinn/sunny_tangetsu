<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project AGENTS Guide

## Scope
This file is the source of truth for agent behavior in this repository. Any coding agent working in this project must read and follow it before editing code.

## Mandatory Workflow
1. Read `AGENTS.md` at the beginning of each task.
2. For Next.js changes, read relevant docs under `node_modules/next/dist/docs/` first.
3. Implement user request.
4. Before ending each completed user request, update this file with newly added items:
   - new tech stack
   - new pages/routes
   - new solution/implementation decisions
5. Keep logs append-only. Do not delete historical records unless user explicitly asks.

## Update Rules
- If a category has no new additions in the current task, write `none` in that field.
- Keep each log entry concise and factual.
- Use explicit dates in format `YYYY-MM-DD`.
- When introducing a new stack/page/solution, update both the registry section and the conversation log section.

## Naming Conventions
- Component files must use camelCase naming.
  - File names: `siteHeader.tsx`, `languageProvider.tsx`, `experienceHome.tsx`
- React component identifiers must use PascalCase.
  - Component identifiers: `SiteHeader`, `LanguageProvider`, `ExperienceHome`

## Figma Design Source
- Default Figma source for design-driven tasks:
  - `https://www.figma.com/make/8vEZI5Lx45ewnG6CBqkEBc/Personal-website-design`
- Workflow rule:
  - Access this URL first when user asks to implement or align with Figma design.

## Tech Stack Registry
| Stack | Status | Notes | First Seen |
| --- | --- | --- | --- |
| Next.js 16.2.4 | active | App Router project baseline | 2026-04-16 |
| React 19.2.4 | active | UI runtime | 2026-04-16 |
| TypeScript 5 | active | Project language | 2026-04-16 |
| tailwindcss 4 | active | Utility CSS system | 2026-04-16 |
| pnpm 10.33.0 | active | Package manager (migrated from npm) | 2026-04-16 |
| next-themes 0.4.6 | active | Global light/dark theme switching | 2026-04-17 |
| Zustand | planned | Client state management | 2026-04-16 |
| shadcn | planned | Component system | 2026-04-16 |
| motion/react | planned | Motion and animation primitives | 2026-04-17 |
| axios | planned | HTTP client | 2026-04-16 |
| Supabase | planned | Backend/BaaS | 2026-04-16 |

## Page Registry
| Route | Page | Status | Notes | First Seen |
| --- | --- | --- | --- | --- |
| `/` | Experience Home | active | 3 tabs (OI-ACM / Developper / Language) + per-item vote + sticky global header with Language/More dropdowns | 2026-04-16 |

## Solution Registry
| Date | Solution | Key Files |
| --- | --- | --- |
| 2026-04-16 | Built homepage with tab switching and per-item voting UI | `app/page.tsx`, `app/components/experience-home.tsx`, `app/globals.css` |
| 2026-04-16 | Migrated package manager from npm to pnpm | `package.json`, `pnpm-lock.yaml`, `README.md` |
| 2026-04-16 | Established AGENTS governance with mandatory per-task documentation update | `AGENTS.md` |
| 2026-04-16 | Added global route header with page title and language selector; introduced current-page i18n resources for English/中文/日本語 | `app/layout.tsx`, `app/components/site-header.tsx`, `app/components/language-provider.tsx`, `app/i18n/translations.ts`, `app/components/experience-home.tsx` |
| 2026-04-17 | Added naming convention rule: components must use camelCase file naming | `AGENTS.md` |
| 2026-04-17 | Redesigned sticky header navigator: clickable brand area on left, `Language v` and `More v` dropdowns on right, with GitHub profile link in More menu | `app/components/siteHeader.tsx`, `app/i18n/translations.ts`, `app/layout.tsx` |
| 2026-04-17 | Added persistent Figma workflow rule to always access the specified design URL for Figma-driven tasks | `AGENTS.md` |
| 2026-04-17 | Re-migrated package manager in current workspace state: generated `pnpm-lock.yaml`, removed `package-lock.json`, and set `packageManager` field | `package.json`, `pnpm-lock.yaml`, `README.md` |
| 2026-04-17 | Implemented global floating Header on all routes with root-link brand area, language dropdown (en/zh/ja), distance-based auto-close behavior, and More dropdown with light/dark theme controls + GitHub link | `app/layout.tsx`, `app/components/siteHeader.tsx`, `app/components/languageProvider.tsx`, `app/components/themeProvider.tsx`, `app/i18n/translations.ts`, `app/globals.css`, `app/page.tsx` |
| 2026-04-17 | Updated header visual tokens to fully follow theme variables and replaced `v` suffix with rotating chevron indicators for language/more dropdown | `app/components/siteHeader.tsx`, `app/globals.css` |
| 2026-04-17 | Ensured dropdown menus overlay page content using explicit overlay layer and elevated z-index stack | `app/components/siteHeader.tsx` |
| 2026-04-17 | Implemented homepage tabs with three experience directories (OI-ACM / Developper / Language), timeline lists, and locale resources (en/zh/ja) | `app/page.tsx`, `app/components/experienceTabs.tsx`, `app/i18n/translations.ts` |
| 2026-04-17 | Redesigned homepage background, tabs, and timeline items using CSS Modules with theme-token driven styling | `app/components/experienceTabs.tsx`, `app/components/experienceTabs.module.css` |
| 2026-04-17 | Enhanced active tab visual state with stronger contrast, active indicator dot, and keyboard focus-visible style | `app/components/experienceTabs.module.css` |
| 2026-04-17 | Strengthened dropdown overlay masking and localized timeline items per locale (en/zh/ja) instead of sharing English-only items | `app/components/siteHeader.tsx`, `app/i18n/translations.ts` |
| 2026-04-17 | Stabilized locale initialization to prevent hydration mismatch and render jitter by deferring persisted/browser locale application to mount-time async update | `app/components/languageProvider.tsx` |

## Conversation Increment Log (Append Only)
Use this format for each completed user request:

| Date | Request Summary | New Tech Stack | New Pages | New Solutions |
| --- | --- | --- | --- | --- |
| 2026-04-16 | Build personal experience homepage with tabs and voting | none | `/` | Tabs UI, right-side vote area, local vote state |
| 2026-04-16 | Switch package manager to pnpm | `pnpm` | none | Added `pnpm-lock.yaml`, removed `package-lock.json`, set `packageManager` |
| 2026-04-16 | Create AGENTS governance and enforce update process | `Zustand (planned)`, `shadcn/ui (planned)`, `axios (planned)`, `Supabase (planned)` | none | Added workflow and registries in `AGENTS.md` |
| 2026-04-16 | Add global header/navigation and language dropdown; provide translation resources for current page | none | none | Introduced `LanguageProvider`, `SiteHeader`, localized route title and homepage copy resources |
| 2026-04-17 | Add rule that component naming must use camelCase | none | none | Added `Naming Conventions` section in `AGENTS.md` |
| 2026-04-17 | Redesign header navigator with left brand link and right Language/More dropdowns | none | none | Added sticky brand-first header, integrated GitHub link under More menu, and aligned component filenames to camelCase |
| 2026-04-17 | Set important Figma link as default source for future Figma design requests | none | none | Added `Figma Design Source` section with fixed URL and access-first rule |
| 2026-04-17 | Switch project package manager to pnpm in current workspace | none | none | Regenerated `pnpm-lock.yaml`, removed `package-lock.json`, set `packageManager` to `pnpm@10.33.0`, and updated README command examples |
| 2026-04-17 | Build global floating Header with language dropdown, distance-based auto-collapse, more menu, and light/dark theme for all pages | `next-themes 0.4.6` | none | Added `ThemeProvider` + `LanguageProvider`, implemented `SiteHeader` interactions and global theme/language wiring in layout |
| 2026-04-17 | Refine header theme-following styles and replace `v` markers with rotating chevron icons in dropdown triggers; update stack registry entries to `shadcn`, `tailwindcss`, `motion/react` | `motion/react (planned)` | none | Header now uses global theme tokens for container/panels/buttons and chevrons rotate on open state |
| 2026-04-17 | Make dropdown panels cover underlying page content | none | none | Added a fixed overlay layer beneath open dropdowns and raised menu z-index to keep panels above page content |
| 2026-04-17 | Design tabs with three directories and timeline statements; add translation resources for tab titles/content structure | none | none | Replaced homepage with `ExperienceTabs`, added sectioned timeline data and locale-specific tab resources in i18n |
| 2026-04-17 | Redesign page background, tabs style, and items style with module.css | none | none | Added `experienceTabs.module.css` for visual design system (background layers, tab states, timeline card/list hierarchy) and refactored `ExperienceTabs` to consume module classes |
| 2026-04-17 | Add explicit style for currently selected tab | none | none | Updated active tab style with gradient accent, active indicator dot, enhanced badge contrast, and focus-visible outline |
| 2026-04-17 | Make dropdown panel mask stronger and provide translated items | none | none | Updated dropdown overlay to better cover background content and refactored timeline data to locale-specific item arrays for English/中文/日本語 |
| 2026-04-17 | Fix severe page shaking after locale update changes | none | none | Reworked `LanguageProvider` initialization to deterministic first render + one-shot mount-time locale sync via `requestAnimationFrame`, eliminating locale flip/hydration instability |
