# Ahmed Kamal Abotalib, portfolio

My portfolio site, built with Angular. I am a full stack developer working with Angular, NestJS, Express, SQL and MongoDB. It shows the projects I worked on, with their screens, the decisions behind them, their structure and their state.

![Home page with a lotus drawn in points of light](docs/home.webp)

## Projects on the site

| Project | What it is | Made for |
| --- | --- | --- |
| Pharmacy POS | Point of sale that runs a pharmacy without internet | Freelance work |
| قمة ظفار | Admin dashboard for an education store | MD Soft |
| Zubair | Arabic care store with a five-step cart | MD Soft |
| [Cinemaverse](https://butalib.github.io/cinmaVerse/) | Cinema booking for visitors and staff | |
| Learnova | Public site of an education platform, in progress | |
| Dr. Makram clinic | Arabic website for an orthopedic clinic | Freelance work |
| [Hotel (فنادق)](https://butalib.github.io/Hotel-Fnadeq/) | Arabic landing page for a hotel management app | MD Soft |
| Gelokit Admin | Dashboard for reviewing recipes | |
| Nusq | Browser tool that fixes text mixing Arabic and English | Freelance work |
| Tasky | Task list with login, search and filters | MD Soft |

## What the site does

- Every page has its own address: Home, Projects, a page for each project, About, Experience, Skills and Contact.
- Project screens open in a full-size viewer that works with the arrow keys and Escape.
- The Skills page marks which skills each project uses.
- Navigation has three layouts: tabs for phones, wider tabs for tablets, and a top bar for desktop.
- Dark and light themes. The site opens with the theme of the device, and a button switches it.
- A quiet looping melody and light interface sounds, computed on the device, with a button to turn them off. Browsers that block sound on opening play it from the first press.
- The lotus and the water background are drawn with WebGL and load after the page is readable. They respect the reduced motion setting.

## Run it

You need npm and Node.js 22.22.3, 24.15 or 26 and later.

```bash
npm install
npm start
```

Then open `http://localhost:4200`.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the site locally and reloads on changes |
| `npm test -- --watch=false` | Runs the unit tests once |
| `npm run build` | Builds the site and prerenders every page |

The build output is in `dist/portfolio-angular/browser`. It is plain static files, so any static host can serve it.

## Hosting

The site runs on Cloudflare Workers, which builds it from GitHub. `wrangler.jsonc` tells Cloudflare which folder to serve. In the dashboard, under Settings, Build:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## Connect a domain

1. Write the address in `src/site.config.json`, without a slash at the end, for example `{ "origin": "https://your-domain.com" }`.
2. Run `npm run build`. This adds the canonical links, the sharing pictures, the data for search engines, `sitemap.xml` and `robots.txt`.
3. Push to GitHub. Cloudflare builds and deploys the site.
4. Add the domain to Google Search Console and submit `https://your-domain.com/sitemap.xml`.

## Built with

Angular 22 with NgModules and signals, TypeScript in strict mode, SCSS, WebGL and Vitest.

## Structure

```text
src/app/
  core/
    models/<page>/     types and page text
    service/           theme, sound, page meta, navigation, projects, skills, drawing
  pages/
    <page>/            one lazy module per page
    layout/            top bar and tabs
    shared/            background, icons, project card, page intro
src/styles/tokens.scss colours, sizes and type for both themes
src/site.config.json   the address of the live site
wrangler.jsonc         which folder Cloudflare serves
scripts/               writes the sitemap and robots.txt after a build
public/                photos, project screens, sharing pictures and the CV
```

To add a project, put its card in `core/models/projects/projects.ts`, its details in `project-details.ts`, and its screens in `public/projects` as `<name>-1440.webp` and `<name>-720.webp`.

## Contact

[LinkedIn](https://www.linkedin.com/in/butalib/), [GitHub](https://github.com/Butalib)
