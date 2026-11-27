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
| `npm run build` | Create a production build in `dist/` |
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
├── services/                   Last visited page persistence
├── styles/                     Global stylesheet
└── utilities/                  Small shared helpers
public/Photos/                  Image assets
```
