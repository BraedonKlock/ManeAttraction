# Mane Attraction Hair Design 2.0

The Mane Attraction Hair Design website rebuilt with React and Vite. The design, colours, layout, and behaviour match the original vanilla JavaScript site.

## Getting Started

```bash
npm install
npm run dev
```

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` with every page pre-rendered to static HTML |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── App.jsx                     Application shell and page orchestration
├── main.jsx                    React entry point
├── components/
│   ├── common/                 Reusable building blocks (buttons, heroes, galleries, sliders)
│   ├── icons/                  SVG icon components
│   └── layout/                 Header, navigation, footer, preloader, transitions, cursor
├── constants/                  Business details, page names, timings, photo paths
├── context/                    Site navigation and lightbox contexts
├── data/                       Page content (services, pricing, hours, gallery images)
├── hooks/                      Behaviour hooks (transitions, scroll reveal, dye brush, header)
├── pages/                      One component per site page
├── seo/                        Page titles, descriptions, social tags and HairSalon structured data
├── entry-server.jsx            Server render entry used to pre-render pages at build time
├── styles/                     Global stylesheet
└── utilities/                  Small shared helpers
public/Photos/                  Image assets (WebP)
source-photos/                  Full-quality originals of the owner and salon photos (not deployed)
public/robots.txt               Crawler rules and sitemap location
Caddyfile                       Production web server configuration used by Railway
scripts/prerenderPages.js       Writes the pre-rendered pages, 404.html and sitemap.xml
```

## Search Engine Optimization

- Every page has its own URL: `/`, `/about/`, `/services/`, `/bridal/`, `/gallery/`, `/contact/`.
- `npm run build` pre-renders each page to static HTML with its own title, meta description, canonical link, Open Graph and Twitter tags, and `HairSalon` JSON-LD structured data.
- `dist/sitemap.xml` is generated on each build; `robots.txt` points crawlers to it.
- Page titles and descriptions live in `src/seo/pageMetadata.js`. Business details live in `src/constants/businessInformation.js`; `WEBSITE_ORIGIN` must match the live domain.

## Analytics

Cloudflare Web Analytics is added to every page at build time by a small plugin in `vite.config.js`, so local development (`npm run dev`) never sends visits. The site token lives in `CLOUDFLARE_WEB_ANALYTICS_TOKEN` in that file. The `Caddyfile` Content-Security-Policy allows `static.cloudflareinsights.com` (script) and `cloudflareinsights.com` (reports).

## Deployment (Railway)

Railway detects the Vite project, runs `npm run build`, and serves `dist/` with Caddy using the `Caddyfile` in the project root. The `Caddyfile` serves each page's folder, returns `404.html` with a 404 status for unknown paths, and adds security and caching headers. `.railwayignore` keeps `source-photos/`, `node_modules/`, `dist/` and `.git/` out of the upload.

```bash
railway login
railway link --project Mane-Attraction --environment production --service frontend
railway up
railway domain
railway domain maneattractionhairdesign.com
```
