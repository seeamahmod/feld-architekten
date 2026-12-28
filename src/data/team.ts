import type { PhotoName } from "./photos";

export type Partner = { name: string; place: string; role: string; quote: string; photo: PhotoName; alt: string; bio: string[] };

export const partners: Partner[] = [
  {
    name: "Anna Brunner",
    place: "Zürich",
    role: "Founding partner, dipl. Arch. ETH",
    quote: "“A good house should feel finished on the day you move in, and better after twenty winters.”",
    photo: "anna-brunner",
    alt: "Portrait of Anna Brunner in a black roll-neck jumper beside a concrete wall",
    bio: ["Anna grew up above a joinery in the Zürcher Oberland. She leads the private houses, the library and everything with an old floor.", "She draws with a soft pencil and carries a folding rule, also on holiday."],
  },
  {
    name: "Marco Vitali",
    place: "Zürich",
    role: "Partner, housing and schools",
    quote: "“We design the stair before the facade. It is where a family meets every morning.”",
    photo: "marco-vitali",
    alt: "Portrait of Marco Vitali with round glasses and a grey shirt before an oak wall",
    bio: ["Marco comes from Bellinzona and learned bricklaying before he studied. He leads housing, schools and buildings in the mountains.", "On Thursdays he runs the model review. It starts at four and ends with soup."],
  },
];

/** 22 people, together with the partners 24. */
export const team: { group: string; people: [name: string, role: string][] }[] = [
  {
    group: "Architecture",
    people: [["Lea Zbinden", "Project architect"], ["Jonas Frei", "Project architect"], ["Seraina Caduff", "Project architect"], ["Noah Imhof", "Project architect"], ["Elif Demir", "Project architect"], ["Tobias Rohr", "Architect"], ["Chiara Bernasconi", "Architect"], ["Yannick Favre", "Architect"], ["Mira Stojanovic", "Architect"], ["Paul Aebi", "Architect"]],
  },
  {
    group: "Interiors",
    people: [["Nina Hürlimann", "Head of interiors"], ["Sofia Marques", "Interior architect"], ["Kaspar Lüthi", "Interior architect"], ["Aline Morand", "Materials and colour"]],
  },
  {
    group: "Site and costs",
    people: [["Reto Gasser", "Head of site management"], ["Dario Keller", "Site manager"], ["Petra Wyss", "Costs and tenders"]],
  },
  {
    group: "Model shop and studio",
    people: [["Beat Schoch", "Model maker"], ["Hana Sato", "Model maker"], ["Laura Bischof", "Studio manager"], ["Simon Egli", "Apprentice draughtsman"], ["Amélie Roth", "Apprentice draughtswoman"]],
  },
];
