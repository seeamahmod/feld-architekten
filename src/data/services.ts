import type { PhotoName } from "./photos";

export type Service = {
  slug: string;
  n: string;
  name: string;
  /** Two lines in the list */
  short: string;
  tags: string[];
  photo: PhotoName;
  alt: string;
  title: string;
  intro: string;
  steps: [title: string, text: string][];
  fits: string[];
  not: string;
  time: string;
  fee: string;
  projects: string[];
};

export const services: Service[] = [
  {
    slug: "private-houses",
    n: "01",
    name: "Private houses",
    short: "New houses and villas on difficult sites, from first sketch to the keys. We usually take on four a year.",
    tags: ["Site and light study", "Permit drawings", "Interiors and joinery"],
    photo: "oak-stair",
    alt: "Oak stair along a concrete wall with a long window to the mountains",
    title: "A house for one family and one piece of ground",
    intro: "We like plots that others turn down: too steep, too narrow, too close to the water. A difficult site makes many decisions for you. We help you hear them.",
    steps: [["Two visits", "Morning and evening, before anyone draws a line."], ["Three models", "The same plot, three answers, one week at your kitchen table."], ["One architect", "Anna or Marco leads your house from the first visit to the handover."], ["Joinery included", "Kitchen, wardrobes and stairs are drawn with the house, not after it."]],
    fits: ["You own a plot or are about to buy one", "You want to live in the house, not sell it", "You have about two years"],
    not: "If you need a house within a year, a good prefabricated builder is the better choice.",
    time: "22 to 30 months",
    fee: "Fixed fee for each phase",
    projects: ["villa-seeblick", "haus-am-hang", "haus-am-ufer"],
  },
  {
    slug: "housing-and-cooperatives",
    n: "02",
    name: "Housing and cooperatives",
    short: "Homes that many people can afford and nobody wants to leave. We work with cooperatives, towns and pension funds.",
    tags: ["Competitions", "Residents' workshops", "Timber hybrid"],
    photo: "wohnhof-kanzlei",
    alt: "Shared courtyard with trees and benches between apartment houses",
    title: "Many homes, one front door feeling",
    intro: "Good housing is decided by small things. Where the pram stands. Whether you can hear the lift. If you meet your neighbour or only his music. We start with those.",
    steps: [["Listen first", "Evenings with future residents, before the room list is fixed."], ["Count honestly", "Rent per month is on every plan, next to the square metres."], ["Repeat well", "A few good types, repeated, cost less than many clever ones."], ["Stay", "We visit after one, three and ten years and publish what failed."]],
    fits: ["20 to 120 homes", "A cooperative, foundation, town or fund", "Rents matter as much as the facade"],
    not: "We do not plan flats that are sold before anyone has lived in them.",
    time: "4 to 6 years with competition",
    fee: "By phase, after the competition rules",
    projects: ["wohnhof-kanzlei", "siedlung-allmend"],
  },
  {
    slug: "schools-and-public-buildings",
    n: "03",
    name: "Schools and public buildings",
    short: "Classrooms, libraries and halls that a village can use from seven in the morning until the choir goes home.",
    tags: ["Room programme", "Building in stages", "Local timber"],
    photo: "schulhaus-curtins",
    alt: "Timber school with children on the path in winter",
    title: "Rooms that belong to everybody",
    intro: "A school is also a voting place, a stage and a shelter. We plan for the whole week, not only for the timetable.",
    steps: [["Write the programme", "With teachers, caretakers and the people who will clean it."], ["Test one room", "We build a corner of the classroom at full size."], ["Build in the holidays", "Loud work is planned around lessons."], ["Hand over slowly", "A day with the caretaker for each system in the house."]],
    fits: ["Communes, school boards and foundations", "New buildings and extensions", "Sites that stay open during the work"],
    not: "We do not take part in contests that ask for a full design without pay.",
    time: "3 to 5 years",
    fee: "By phase, after the public tender rules",
    projects: ["schulhaus-curtins", "bibliothek-am-graben"],
  },
  {
    slug: "interiors-and-renovation",
    n: "04",
    name: "Interiors and renovation",
    short: "Flats and houses that need care, not a new personality. We repair first and add only what is missing.",
    tags: ["Survey of the old", "Kitchen and bath", "Craft and repair"],
    photo: "altstadt-window",
    alt: "Quiet living room with a tall old window and a herringbone floor",
    title: "First we find out what is already good",
    intro: "Most rooms do not need more. They need less, and better light. We open the floor in three places, look, and then talk about the budget.",
    steps: [["Open and look", "Three small openings show most surprises before they cost money."], ["Draw what stays", "The first plan shows only what we keep."], ["Few materials", "Three or four in the whole flat, each used in more than one room."], ["Known hands", "Joiners, plasterers and painters we have worked with for years."]],
    fits: ["Flats from about 80 m²", "Houses built between 1880 and 1980", "You can move out for a few months"],
    not: "For a new kitchen alone, a good joiner will serve you faster.",
    time: "8 to 14 months",
    fee: "Fixed fee after the survey",
    projects: ["wohnung-laenggasse", "villa-seeblick"],
  },
  {
    slug: "plot-and-feasibility",
    n: "05",
    name: "Plot and feasibility study",
    short: "Before you sign for a piece of land, we walk it, read the rules and tell you in ten pages what is possible.",
    tags: ["Zoning check", "Slope and access", "First cost range"],
    photo: "valley",
    alt: "Green valley with a small wooden barn and snow-covered peaks",
    title: "Ten pages before you buy",
    intro: "A plot can be beautiful and still be wrong. Distance to the forest, a right of way, a slope that eats the budget: most of it can be known in two weeks.",
    steps: [["Read", "Zoning plan, building rules, land register, natural hazard map."], ["Walk", "One hour on the plot with you, in good shoes."], ["Measure", "Slope, views, sun and access, drawn as one section."], ["Say it", "A clear yes, no, or yes with conditions."]],
    fits: ["You have a plot in mind and a deadline", "You inherited land and do not know what it can carry", "Two plots, one budget"],
    not: "We do not trade land and take no commission from sellers.",
    time: "2 to 3 weeks",
    fee: "Fixed price, credited if we go on together",
    projects: ["haus-am-hang", "haus-auf-der-egg"],
  },
  {
    slug: "listed-buildings",
    n: "06",
    name: "Listed buildings",
    short: "Work on protected and inventoried houses, planned together with the Denkmalpflege from the first week.",
    tags: ["Building history", "Talks with the authority", "Repair plans"],
    photo: "old-window",
    alt: "Old white window frame with worn paint and an iron handle",
    title: "The house was here before us",
    intro: "In canton Zürich an entry in the inventory does not protect a building yet. It says that it is probably worth protecting. That difference decides a lot, so we clear it up first.",
    steps: [["Find the file", "Archive, old plans, photographs, names of former owners."], ["Meet early", "The conservation office is asked before anything is drawn."], ["Mark the layers", "What is old, what is newer, what may go."], ["Repair before replacing", "Often cheaper, almost always better looking."]],
    fits: ["Houses in a cantonal or municipal inventory", "Farmhouses, villas and town flats", "Owners who are curious"],
    not: "We do not help to take a building out of the inventory in order to tear it down.",
    time: "Add 3 to 6 months for research and talks",
    fee: "By the hour until the scope is clear, then fixed",
    projects: ["wohnung-laenggasse", "haus-auf-der-egg"],
  },
  {
    slug: "energy-renovation",
    n: "07",
    name: "Energy renovation",
    short: "Less heat lost, fewer draughts, the same face. We plan insulation, windows and heating as one job.",
    tags: ["Energy concept", "Minergie on request", "Work in stages"],
    photo: "glazing",
    alt: "Sample of a window frame cut open on a workbench beside drawings",
    title: "Warm walls, same face",
    intro: "Many houses lose their character with their heat. We look for the inch of insulation that does the most, and leave the rest of the wall alone.",
    steps: [["Measure a winter", "Bills, temperatures and a thermal camera on a cold morning."], ["Order the steps", "Roof first or windows first? The order saves more than the product."], ["Calculate in public", "Cost, saving and possible subsidies on one page."], ["Do it once", "One scaffold, one dusty season."]],
    fits: ["Houses and small apartment buildings before about 1990", "Heating near the end of its life", "Owners who want to stay"],
    not: "We do not sell a standard package. Some houses only need two weeks of work.",
    time: "9 to 15 months",
    fee: "Fixed fee for each stage",
    projects: ["siedlung-allmend", "wohnung-laenggasse"],
  },
  {
    slug: "site-management",
    n: "08",
    name: "Site management",
    short: "Somebody has to stand in the mud on Tuesday morning. We run the site for our own houses and for other offices.",
    tags: ["Tender and contracts", "Weekly cost note", "Defects list"],
    photo: "timber-frame",
    alt: "Two builders in a timber frame opening with sunlit trees behind",
    title: "Tuesday, seven in the morning, on site",
    intro: "A good drawing is half of the house. The other half is made by about forty people who need answers the same day. We give them.",
    steps: [["Fix the order", "Who comes when, written so that every trade can read it."], ["Meet weekly", "Same day, same hour, half an hour standing."], ["Show the money", "Costs so far, costs to come, no surprises kept in a drawer."], ["Close the list", "Handover means the defects list is empty, not that it is long."]],
    fits: ["Houses and small housing projects", "Offices without their own site team", "Sites within ninety minutes of Zürich"],
    not: "We do not take over a site that has stopped because of a legal dispute.",
    time: "As long as the build",
    fee: "Fixed monthly fee",
    projects: ["haus-am-hang", "wohnhof-kanzlei"],
  },
];

export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug);
