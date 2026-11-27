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
