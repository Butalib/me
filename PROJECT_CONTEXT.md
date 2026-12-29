# Project Context

Discovered: 2026-12-28 (no git)
Every line carries its source. `UNKNOWN` means it must be asked, not guessed.

## Stack
- Framework: Angular `^22.2.0` with SSR packages (`package.json`)
- Language: TypeScript `~6.0.2`, strict (`package.json`, `tsconfig.json`)
- Styling: SCSS (`angular.json`)
- Rendering: `outputMode: static`, every route prerendered (`angular.json`, `src/app/app.routes.server.ts`)
- Components, directives, and pipes default to `standalone: false` (`angular.json`)
- Test runner: Vitest `^5.0.0` (`package.json`)

## Commands
- Build: `npm run build`; test: `npm test`; serve: `npm start` (`package.json`)
- Lint: none (`package.json`)
- Browsers: Chrome and Edge 85, Firefox 90, Safari 15 and later (`.browserslistrc`); `scripts/old-browsers.cjs` adds the older CSS during the build
- Hosting: Cloudflare Workers static assets, built from `github.com/Butalib/me` (`wrangler.jsonc`, `public/_headers`)

## Structure
- App root: `src/app`, root module `src/app/app-module.ts`, routes `src/app/app-routing-module.ts`
- `src/app/core/models/<page>/`: types and page text; `src/app/core/service/`: sound, active navigation, projects, project details, ripples, lotus geometry
- `src/app/pages/`: `layout`, `home`, `projects`, `project`, `about`, `experience`, `skills`, `ai-work` (at `/skills/ai`), `contact`, `not-found`, `shared`: one module each; `shared/icon` has its own module
- `public/projects`, `public/ahmed`: screenshots and photos in two widths
- Tokens: `src/styles/tokens.scss`; skeleton: `src/app/pages/shared/skeleton/skeleton.ts`
- Skill files: `/skills/ai` shows `.agents/skills/*/SKILL.md` as they are, through the `.md` text loader in `angular.json`, `skill-files.service.ts` and `markdown.ts`
- Theme: opens with the device theme, the top bar button switches it, stored under `portfolio-theme` (`theme.service.ts`; first paint in `src/index.html`)
- Background: `src/app/pages/shared/background` draws, `background-state.service.ts` holds what the visitor did; no page or theme code touches either
- Sound: `sound.service.ts` answers a press and nothing else, on the owner's request; there is no music
- Search: `page-meta.service.ts` and `structured-data.ts`; the domain lives in `src/site.config.json`; `scripts/prepare-hosting.mjs` writes `sitemap.xml`, `robots.txt` and `404.html`
- Languages: English at `/`, Arabic at `/ar`; the address decides (`language.service.ts`). A script in `src/index.html` sends Arabic devices from English addresses to `/ar`, unless `portfolio-language` holds a choice; `/ar` never redirects. English text is in `copy.ts`, Arabic beside it in `*.ar.ts`, and the types require both. Links in templates use the `pagePath` pipe. Titles and descriptions for both are in `models/shared/page-meta.ts`
- Navigation: `src/app/pages/layout/layout/top-bar/navigation`: tabs under 64rem, wider from 48rem, links in the top bar from 64rem
- Assistant: `src/app/pages/layout/layout/assistant` asks `/api/ask`, which `src/worker` answers with Cloudflare Workers AI. `src/worker/knowledge.ts` builds what it knows from the same `core/models` files as the pages, so no second text has to be kept. No key is needed; the free allowance is per day (`wrangler.jsonc`)
- Assistant safety: visitor text is cleaned in `src/worker/ask-request.ts` and quoted in tags, old answers are never taken from the browser, `src/worker/answer-guard.ts` blocks links, numbers and prices that are not on the site, and one visitor gets 6 questions a minute (`wrangler.jsonc`) and 30 a day (`src/worker/visitor-day.ts`)
- Footer: `src/app/pages/layout/layout/footer` closes every page. The pages are listed from 64rem, where the tabs are gone, and the invitation is left out on `/contact`. `footer/wordmark` draws the name in points, sized by its own row
- Back to the top: the open tab under 64rem, the button in `src/app/pages/layout/layout/to-top` from 64rem

## Migration source (React, `D:/project/cv/portfolio`; paths in this section are relative to it)
- Framework: React `^19.0.1`, React Router `^7.18.7`, Vite `^8.3.0` (`package.json`)
- Styling: CSS Modules over custom-property tokens; Tailwind is installed as a Vite plugin (`src/shared/styles/`, `vite.config.ts`)
- Declared but not imported under `src`: `@google/genai`, `express`, `dotenv`, `motion` (`package.json`)
- Commands: `npm run dev` (port 3000), `npm run build`, `npm run lint` = `tsc --noEmit`; no test script although `*.test.ts` files exist (`package.json`)
- Pages: overview, about, experience, projects, case study, skills, contact, not found (`src/app/router/routes.tsx`)
- Content: typed constants, no backend (`src/data/`, `src/modules/about/data/about.data.ts`, `src/modules/experience/data/experience.data.ts`)
- Theme: light / dark / system, stored under `portfolio-theme-mode` (`index.html`, `src/core/theme/themeStorage.ts`)
- Navigation: home scrolls between sections and syncs the hash (`src/core/context/NavigationContext.tsx`)
- Contact form: posts to an optional endpoint; none is configured (`src/modules/contact/services/contactSubmissionService.ts`)
- Tokens: `src/shared/styles/tokens.css`, `src/shared/styles/themes.css`
- Fonts: DM Serif Display, Manrope, IBM Plex Mono from Google Fonts (`index.html`)

## Angular conventions to follow (seen in 2+ projects)
- Angular 22, strict TypeScript 6, SCSS, Vitest 5, `@angular/build` (`D:/project/D-Makram/dr-makram/package.json`, `D:/project/pharmacy/front/pharmacy/package.json`)
- Web file names without a type suffix: `about.ts`, `about.html`, `about.scss`; `.page.ts` is used in the Ionic apps only (`D:/project/D-Makram/dr-makram/src/app/pages/about`, `D:/project/pharmacy/front/pharmacy/src/app/pages/categories`)
- One NgModule per page, lazy-loaded: `<page>-module.ts` (same paths)
- Components declare `standalone: false` (same paths)
- `core/gards`, `core/https`, `core/interceptor`, `core/models/<page>`, `core/pipes`, `core/service` (`D:/project/pharmacy/.agents/skills/frontend/frontend-structure/SKILL.md`, `D:/project/gelokit/gelo-app/.agents/skills/architecture/SKILL.md`)
- Page text lives in `core/models/<page>/copy.ts` (`D:/project/pharmacy/front/pharmacy/src/app/core/models/categories/copy.ts`, `.../models/access/copy.ts`)
- Signals, `inject()`, `@if` / `@for`, class prefix `app-` (`D:/project/D-Makram/dr-makram/src/app/pages/articles/articles/articles.ts`, `D:/project/pharmacy/front/pharmacy/src/app/pages/categories/categories/table/table.html`)
- Public website: SSR packages with `outputMode: static` prerendering and an `SeoService` (`D:/project/D-Makram/dr-makram/angular.json`, `.../src/app/core/services/seo.service.ts`)
- Skeleton: shared component (`D:/project/D-Makram/dr-makram/src/app/pages/shared/skeleton/skeleton.ts`)

## Skills in use
- Skill kit: `D:/project/gelokit/gelo-app/.agents/skill-kit/`
- Clean code: `D:/project/pharmacy/.agents/skills/frontend/`

## Content rules
- Never invent personal, employment, education, or link data (`D:/project/cv/.cursor/rules/cv-no-invented-personal-data.mdc`)
- Public repositories: `elmansory`, `zubair`, `tasky-angular`, plus `cinmaVerse` and `Hotel-Fnadeq` with live pages (owner, 2026-12-28); other work reads "Private — demo on request" (same file)
- MD Soft: training from July to mid December 2026; projects قمة ظفار (repository `elmansory`), Zubair, Tasky and the hotel page. Freelance: Pharmacy POS, Dr. Makram, Nusq (owner, 2026-12-28)
- LinkedIn `linkedin.com/in/butalib` and the phone number may be published (owner, 2026-12-28)

## UNKNOWN (ask the user)
- Contact form endpoint
- Hosting target and domain
