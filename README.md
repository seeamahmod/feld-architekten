# Feld Architekten

Website for Feld Architekten, an architecture and interiors studio in Zürich, built from the Feld Architekten Figma design. It is a concept: not a real architecture practice, and the people, buildings, awards and figures are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- The field: the grid lines of the hero grow from the ground, four of them step aside so the photo can stand between them, and the headline takes its stairs one step at a time
- The slope: on every project page a flat field rises to the real slope of the site, the house sits down on it in section, and the level marks follow
- A small dot walks along the five phases and leaves a filled line; on the process page the same house is drawn five times, more exact each time
- Scale-on-scroll, parallax, scroll-highlight, stagger and count-up taken from the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/projects` · `/projects/:slug` · `/studio` · `/team` · `/services` · `/services/:slug` · `/process` · `/journal` · `/journal/:slug` · `/permit-guide` · `/press` · `/careers` · `/faq` · `/start` · `/site-visit` · `/contact` · `/impressum` · `/datenschutz`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- The section drawings are SVG, made from the numbers in `src/data/drawings.ts` (14 units are one metre).
- The permit guide describes the rules of canton Zürich in general words, checked in December 2026. It is not advice.
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai) (Abubakar, Atelier Aji, Benginur Hajjaj, Bernardo Lickfold, Bruno Pianavia, BuiltByKern, Cayetano Gros, Clemara Studio, Mariate, Milan Bundalo, Néstor Díaz, Nika, Pablo Stanley, Patrick Venegas, rena, Sanna Granqvist, Shaun Duval, Siren Media, Viri Gutiérrez).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
