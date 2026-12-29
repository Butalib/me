# Ahmed Kamal Abotalib, portfolio

I build systems that save your business time. This is the site where I show them: what each project solves, its screens, and the decisions behind it.

**[Open the site](https://me.ahmed-kamall.workers.dev)** | **[الموقع بالعربي](https://me.ahmed-kamall.workers.dev/ar)** | **[My CV](https://me.ahmed-kamall.workers.dev/cv/Ahmed_Kamal_Abotalib_CV.pdf)**

![Home page with a lotus drawn in points of light](docs/home.webp)

## Projects on the site

| Project | What it solves | Made for |
| --- | --- | --- |
| [Pharmacy POS](https://me.ahmed-kamall.workers.dev/projects/pharmacy-pos) | The pharmacy keeps selling without internet, and the owner sees stock, expiry dates and profit | Freelance work |
| [قمة ظفار](https://me.ahmed-kamall.workers.dev/projects/qimmat-dhofar) | One dashboard for the orders, reservations and students of an education store | MD Soft |
| [Zubair](https://me.ahmed-kamall.workers.dev/projects/zubair) | An Arabic care store where the cart is still full when the customer comes back | MD Soft |
| [Cinemaverse](https://me.ahmed-kamall.workers.dev/projects/cinemaverse) | Staff run movies, showtimes, bookings and tickets from one system | |
| [Learnova](https://me.ahmed-kamall.workers.dev/projects/learnova) | Every academy gets its own address on one platform, in progress | |
| [Dr. Makram clinic](https://me.ahmed-kamall.workers.dev/projects/dr-makram) | Patients find their specialty and book through WhatsApp | Freelance work |
| [Hotel (فنادق)](https://me.ahmed-kamall.workers.dev/projects/hotel) | Hotel owners understand the app from one page | MD Soft |
| [Gelokit Admin](https://me.ahmed-kamall.workers.dev/projects/gelokit-admin) | Reviewers approve or reject recipes from one place | |
| [Nusq](https://me.ahmed-kamall.workers.dev/projects/nusq) | Text that mixes Arabic and English becomes easy to read | Freelance work |
| [Tasky](https://me.ahmed-kamall.workers.dev/projects/tasky) | All tasks in one list, with search and filters | MD Soft |

## What the site does

- **Two languages.** Every page is in English and in Egyptian Arabic, right to left. The site opens in the language of the device, and remembers the one the visitor picks.
- **A message in two steps.** The contact form opens WhatsApp with the message already written, and the visitor presses send.
- **Projects to walk through.** Each project has a tour of its screens. A screen opens in full size, moves with the arrow keys, and closes from anywhere around it.
- **An assistant that knows the site.** Visitors ask about my work in Arabic or English, and an AI model answers from the text of the site only. What it cannot answer goes to me on WhatsApp.
- **How I work with AI.** The [AI page](https://me.ahmed-kamall.workers.dev/skills/ai) shows the tools I use, the order of the work, and the rule files themselves, ready to read.
- **Skills with proof.** Pick a project on the Skills page to see which skills it uses.
- **Made for every screen.** Tabs for phones, wider tabs for tablets, and a top bar for desktop. A button returns to the top on desktop, and the open tab does it on phones.
- **Dark and light.** The site opens with the theme of the device, and a button switches it.
- **Quiet.** No music. Only a short sound when something is pressed, with a button to turn it off.
- **Fast first, then the drawing.** The lotus and the water background are drawn with WebGL after the page is readable. They respect the reduced motion setting.

![On a phone: the Arabic home page, the WhatsApp form and the Skills page](docs/phone.webp)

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

The site runs on Cloudflare Workers, which builds it from GitHub. `wrangler.jsonc` tells Cloudflare which folder to serve. The assistant runs in the same Worker on Cloudflare Workers AI, so it needs no key. It has a free allowance for each day, and under `npm start` the questions go to the live site (`proxy.conf.json`). In the dashboard, under Settings, Build:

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
    models/<page>/     types and page text, Arabic beside the English in *.ar.ts
    service/           language, theme, sound, page meta, navigation, projects, skills, drawing
  pages/
    <page>/            one lazy module per page
    layout/            top bar, tabs, footer, the assistant and the button to the top
    shared/            background, icons, project card, page intro
src/worker/            answers the questions visitors ask the assistant
src/styles/tokens.scss colours, sizes and type for both themes
src/site.config.json   the address of the live site
wrangler.jsonc         what Cloudflare serves and runs
scripts/               writes the sitemap and robots.txt after a build
public/                photos, project screens, sharing pictures and the CV
.agents/skills/        the rule files the AI page shows
```

To add a project, put its card in `core/models/projects/projects.ts`, its details in `project-details.ts`, the Arabic of both in the `.ar.ts` files beside them, and its screens in `public/projects` as `<name>-1440.webp` and `<name>-720.webp`.

## Contact

[Write to me on WhatsApp](https://me.ahmed-kamall.workers.dev/contact), [LinkedIn](https://www.linkedin.com/in/butalib/), [GitHub](https://github.com/Butalib)
