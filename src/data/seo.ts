import { articles } from "./journal";
import { faqGroups } from "./faq";
import { legalPages } from "./legal";
import { projects } from "./projects";
import { services } from "./services";
import { steps } from "./permit";

export const site = {
  name: "Feld Architekten",
  lang: "en-GB",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_GB",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const ld = (type: string, rest: object) => ({ "@context": "https://schema.org", "@type": type, ...rest });
const list = (name: string, items: string[]) => ld("ItemList", { name, itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item })) });

const projectPages: Record<string, [title: string, description: string]> = {
  "villa-seeblick": ["Villa Seeblick, Küsnacht", "Villa Seeblick in Küsnacht: a one-level house on Lake Zürich with a stone road wall, a long concrete roof and oak doors. Plans, section and materials."],
  "schulhaus-curtins": ["Schulhaus Curtins, Graubünden", "Schulhaus Curtins in Graubünden: a shingled timber school for six classes that stands across the slope like a gate. Section, materials and awards."],
  "wohnhof-kanzlei": ["Wohnhof Kanzlei, 64 homes", "Wohnhof Kanzlei in Zürich: 64 cooperative homes in timber hybrid around one shared courtyard on a former tram depot. Section, facts and materials."],
  "bibliothek-am-graben": ["Bibliothek am Graben", "Bibliothek am Graben in St. Gallen: a public library with a concrete frame, books at the glass and wide steps to sit on. Section, facts and materials."],
  "haus-am-hang": ["Haus am Hang, Rüschlikon", "Haus am Hang in Rüschlikon: a concrete and timber house on a 38% slope above Lake Zürich, with most of the meadow left whole. Section and materials."],
  "haus-am-ufer": ["Haus am Ufer, Weggis", "Haus am Ufer in Weggis: a small dark concrete house on the rocks of Lake Lucerne, built so the storm can go under it. Section, facts and materials."],
  "haus-auf-der-egg": ["Haus auf der Egg, Toggenburg", "Haus auf der Egg in the Toggenburg: a solid timber house on a windy hilltop that replaced an old farmhouse on the same footprint. Section and materials."],
  "haus-nebelgrat": ["Haus Nebelgrat, a refuge", "Haus Nebelgrat in canton Schwyz: a timber mountain refuge for twelve people, prefabricated in the valley and flown in. Section, facts and materials."],
  "wohnung-laenggasse": ["Wohnung Länggasse, Bern", "Wohnung Länggasse in Bern: a flat from around 1900 brought back to its first version, with repaired oak floors, stucco and one new bathroom."],
  "siedlung-allmend": ["Siedlung Allmend, 38 homes", "Siedlung Allmend in Luzern: 38 rental homes on the footprint of twelve garages, with a glazed stair hall and deep balconies. Section and materials."],
};

const servicePages: Record<string, [title: string, description: string]> = {
  "private-houses": ["Private house architects", "New private houses on steep, narrow or wet sites in Switzerland. Two site visits, three models, one lead architect and joinery drawn with the house."],
  "housing-and-cooperatives": ["Cooperative housing", "Architecture for cooperatives, towns and pension funds: 20 to 120 homes, workshops with residents and rents shown on every plan. Based in Zürich."],
  "schools-and-public-buildings": ["Schools and libraries", "Schools, libraries and halls for Swiss communes. We write the room programme with teachers and caretakers and test one room at full size first."],
  "interiors-and-renovation": ["Interiors and renovation", "Renovation and interior design for flats and houses from 1880 to 1980. We open three places, draw what stays and use only a few good materials."],
  "plot-and-feasibility": ["Plot and feasibility study", "Before you buy land in Switzerland: zoning, slope, access, hazards and a first cost range in ten pages, within two to three weeks, at a fixed price."],
  "listed-buildings": ["Listed building renovation", "Renovation of listed and inventoried houses in Switzerland, planned with the conservation office from the first week. Research, repair and new parts."],
  "energy-renovation": ["Energy renovation", "Energy renovation for older houses: insulation, windows and heating planned as one job, in the right order, without losing the face of the house."],
  "site-management": ["Site management", "Site management near Zürich for our own houses and for other offices: tenders, weekly meetings, open cost notes and an empty defects list at handover."],
};

const articlePages: Record<string, [title: string, description: string]> = {
  "building-permit-canton-zurich": ["Building permit in Zürich", "How long a Baubewilligung takes in canton Zürich, step by step: first check, poles, 20 days of display, the decision and 30 days for appeals."],
  "timber-hybrid-or-concrete": ["Timber hybrid or concrete", "What we choose for lake houses and why: concrete where the ground is wet, timber above, and a thin concrete layer that keeps the floors quiet."],
  "inside-the-model-shop": ["Inside the model shop", "Card for questions, cork for the ground, limewood for decisions: a visit to the model shop of an architecture studio in Zürich Kreis 4."],
  "how-to-read-a-slope": ["How to read a slope", "Buying a plot on a hill? How to measure the slope with your feet, find water, judge the way in and see where the snow stays, in one hour."],
  "what-the-poles-say": ["What a Baugespann tells", "The poles on a Swiss building plot show a house at full size. What the Baugespann means, what neighbours can do and why we bring a model first."],
  "one-shared-courtyard": ["What 64 homes can share", "Seven evenings with future residents of a Zürich housing cooperative: yes to a shared laundry, no to the roof garden, and benches need a back."],
  "old-windows": ["Old windows: repair or replace", "Old wooden windows can often be saved. How we decide between repair, a second layer on the inside and a new window, and who to ask first."],
  "the-stair-comes-first": ["Why the stair comes first", "Why we draw the stair before the facade: the most used room of a house, the 63 centimetre stride, daylight from the side and what follows."],
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Architects in Zürich", description: "Architecture and interiors studio in Zürich Kreis 4 since 2011. Houses, schools and housing across Switzerland, designed around light, slope and people." },
  {
    path: "/projects",
    title: "Houses, schools, housing",
    description: "Ten selected projects from 2019 to 2025: lake houses, a mountain school, cooperative housing, a library and a refuge. Filter by type, canton and material.",
    jsonLd: [list("Selected projects", projects.map((p) => p.name))],
  },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, title: projectPages[p.slug][0], description: projectPages[p.slug][1] })),
  { path: "/studio", title: "Architecture studio, Kreis 4", description: "The studio behind 46 buildings in six cantons: how we think about light, slope and people, where we work in Zürich Kreis 4, and our list of awards." },
  { path: "/team", title: "Partners and team", description: "Anna Brunner and Marco Vitali lead Feld with 22 architects, interior designers, site managers and model makers in Zürich. Meet all 24 people." },
  {
    path: "/services",
    title: "Architecture services",
    description: "Eight ways we work: private houses, housing, schools, interiors, plot studies, listed buildings, energy renovation and site management in Switzerland.",
    jsonLd: [list("Services", services.map((s) => s.name))],
  },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    title: servicePages[s.slug][0],
    description: servicePages[s.slug][1],
    jsonLd: [ld("Service", { name: s.name, description: s.short, areaServed: "Switzerland" })],
  })),
  { path: "/process", title: "Our process in five phases", description: "From the first site visit to the handover in five phases: site study, concept, permit, detail and tender, build. What we do, what you do and what you get." },
  { path: "/journal", title: "Notes on building", description: "Articles on building in Switzerland: permits in canton Zürich, slopes, timber and concrete, old windows, shared courtyards and the work in our model shop." },
  ...articles.map((a) => ({
    path: `/journal/${a.slug}`,
    title: articlePages[a.slug][0],
    description: articlePages[a.slug][1],
    jsonLd: [ld("Article", { headline: a.title, description: a.summary, datePublished: a.iso, inLanguage: site.lang, author: { "@type": "Person", name: a.author } })],
  })),
  {
    path: "/permit-guide",
    title: "Zürich building permit guide",
    description: "The building permit in canton Zürich in eight steps: papers, first check, poles, 20 days of display, decision, appeals and release, with time limits.",
    jsonLd: [list("Building permit in canton Zürich, step by step", steps.map((s) => s.name))],
  },
  { path: "/press", title: "Press kit and studio facts", description: "Facts about the studio, three texts of different length to copy, and simple rules for the name and the logo. For journalists, juries and publishers." },
  { path: "/careers", title: "Architecture jobs in Zürich", description: "Four open roles in our Zürich studio: project architect, interior architect, site manager and an internship between model shop and drawing table." },
  {
    path: "/faq",
    title: "Questions about architects",
    description: "What an architect costs in Switzerland, how long a house takes, what a first visit includes, who your contact is and what happens if costs rise.",
    jsonLd: [ld("FAQPage", { mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })],
  },
  { path: "/start", title: "Start a building project", description: "Tell us about your building project in four short steps: what you want to build, where it is, how large it may be and how we can reach you." },
  { path: "/site-visit", title: "Book a free site visit", description: "Choose a weekday and a time for a free first visit. One hour on your plot or in your flat, with Anna or Marco, and an honest opinion at the end." },
  { path: "/contact", title: "Contact and newsletter", description: "Write to our architecture studio at Hohlstrasse in Zürich Kreis 4, find out who answers what, follow our work or subscribe to four letters a year." },
  ...legalPages.map((p) => ({
    path: p.path,
    title: p.path === "/impressum" ? "Impressum and legal notice" : "Datenschutz and privacy",
    description:
      p.path === "/impressum"
        ? "Feld Architekten is a concept website, not a real practice. Who made it, which names and numbers are invented and where the pictures come from."
        : "No cookies, no tracking and no forms that are sent anywhere. What this concept website and its hosting provider see, and which rights you have.",
  })),
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
