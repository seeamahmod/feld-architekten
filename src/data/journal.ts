import type { PhotoName } from "./photos";

export type Article = {
  slug: string;
  kind: string;
  date: string;
  iso: string;
  title: string;
  summary: string;
  photo: PhotoName;
  alt: string;
  /** How the photo hangs on the article page */
  wide: boolean;
  author: string;
  sections: { title: string; text: string[]; list?: string[] }[];
  /** Pages that go on from here */
  next: { label: string; to: string };
};

/** The first three are the ones in the design. */
export const articles: Article[] = [
  {
    slug: "building-permit-canton-zurich",
    kind: "Guide",
    date: "Nov 2025",
    iso: "2025-11-12",
    title: "How long does a building permit take in canton Zürich?",
    summary: "A step by step look at the Baubewilligung, with the real timelines from our last twelve houses.",
    photo: "drawing-board",
    alt: "House plan on a tilted drawing board under a lamp",
    wide: true,
    author: "Anna Brunner",
    sections: [
      { title: "The short answer", text: ["For a new house, plan for four to six months from the day the file is handed in. The law gives the authority up to four months for new buildings and larger conversions. That clock starts only after the first check of the papers.", "Our fastest house needed eleven weeks. Our slowest needed fourteen months, because a neighbour appealed. Ten of the twelve lay between four and seven months."] },
      { title: "What happens in that time", text: ["First the commune checks if the file is complete. If a paper is missing, it asks for it and nothing moves. Then the poles go up on the plot, so that everybody can see the size of the house. The project is published and lies open for 20 days."], list: ["Check of the papers", "Poles on the plot, before the publication", "Publication and 20 days of public display", "Decision, usually within two months, or four for new buildings", "30 days in which an appeal is possible"] },
      { title: "Where time gets lost", text: ["Not where people think. The authority was late in two of our twelve cases. In seven cases we lost weeks ourselves, or our clients did: a missing signature, a plan of the drains, a tree that nobody had drawn.", "The other thing that costs time is silence. Neighbours who hear about a house from the poles ask for the decision in writing. Neighbours who have held the model in their hands mostly do not."] },
      { title: "What we do now", text: ["We talk to the building office before we draw the final plans. We visit the neighbours three weeks before the poles go up. And we never promise a moving date before the permit is final."] },
    ],
    next: { label: "Open the permit guide", to: "/permit-guide" },
  },
  {
    slug: "timber-hybrid-or-concrete",
    kind: "Materials",
    date: "Sep 2025",
    iso: "2025-09-18",
    title: "Timber hybrid or concrete: what we choose for lake houses",
    summary: "Why we now build most lake houses with a concrete base and a timber upper floor.",
    photo: "concrete-corner",
    alt: "Sharp corner of a fair-faced concrete building against a pale sky",
    wide: true,
    author: "Marco Vitali",
    sections: [
      { title: "Water decides the base", text: ["Close to a lake the ground is wet, sometimes all year. A cellar there is a boat that must not float. Concrete is heavy, it stays put, and it does not mind the water. So everything that touches the ground is concrete. We have not found a better answer."] },
      { title: "Everything above can be lighter", text: ["From the first floor up the question is open again. Timber weighs much less, so the foundation can be smaller. The walls arrive finished on a lorry and stand in a few days. That matters on a narrow shore road where every lorry blocks a neighbour."] },
      { title: "What timber does not do well", text: ["It carries sound. A timber floor between a child's room and a bedroom needs help. We lay a thin layer of concrete on top of the wood. The weight calms the floor and the wood below stays visible. This is what we mean by timber hybrid."] },
      { title: "When we still build it all in concrete", text: ["Haus am Ufer in Weggis stands in the spray. There the shell is concrete up to the roof. It is 45 centimetres thick and needs no paint, no board and no gutter that could tear off. For that place it was the simpler house."] },
      { title: "The honest comparison", text: ["In our last bids the two ways cost almost the same. The difference was time on site: seven weeks less for the timber floors. We choose by ground, access and neighbours. The look comes later."] },
    ],
    next: { label: "See Haus am Ufer", to: "/projects/haus-am-ufer" },
  },
  {
    slug: "inside-the-model-shop",
    kind: "Studio",
    date: "Jun 2025",
    iso: "2025-06-05",
    title: "Inside the model shop at Feld",
    summary: "Card, cork and limewood: why every project here still starts as a physical model.",
    photo: "model-hands",
    alt: "Two hands placing trees beside a finely built architectural model",
    wide: false,
    author: "Lea Zbinden",
    sections: [
      { title: "Thirty square metres, one window", text: ["The model shop is the first room behind the entrance. Beat Schoch and Hana Sato work there. It smells of limewood and coffee. Every visitor has to walk through it, and that is on purpose."] },
      { title: "Card for questions", text: ["The first models are grey card, cut in an hour and thrown away in a week. They answer rough questions. How high? Which way? Does it look at the lake or at the garage next door? We build about fifteen of them for a house."] },
      { title: "Cork for ground", text: ["The plot itself is cork, in layers of one metre. Cork can be cut with a knife, so we can dig. When a client takes the knife and moves the hill, we learn more than in three meetings."] },
      { title: "Limewood for decisions", text: ["The last model is limewood at 1:50. It takes two weeks. By then every window has its place. We photograph it at eye height, with a lamp for the sun, and the photo hangs in the site hut until the house is done."] },
      { title: "Why not on the screen", text: ["We draw on screens all day. But a screen shows one view, and it is always the best one. A model on the table shows its back too. Nobody can hide a bad corner from six people with coffee."] },
    ],
    next: { label: "Meet the team", to: "/team" },
  },
  {
    slug: "how-to-read-a-slope",
    kind: "Guide",
    date: "Apr 2025",
    iso: "2025-04-10",
    title: "How to read a slope before you buy the plot",
    summary: "Four things you can see in good shoes and one hour, long before a surveyor comes.",
    photo: "valley",
    alt: "Meadow slope with a small barn, a winding path and high mountains",
    wide: false,
    author: "Anna Brunner",
    sections: [
      { title: "Steep is a number", text: ["Walk ten metres straight down and note how far you have dropped. One metre is 10%. Three metres is 30%. Up to about 10% you can build almost as on flat ground. Above 25% the slope designs the house with you."] },
      { title: "Look for water", text: ["Water tells the truth about a hill. Look for rushes in the grass, moss on one side of the wall, a cellar window that is always open next door. Come once after three days of rain."] },
      { title: "Find the way in", text: ["A plot with the road above it is a different plot from one with the road below. From above you arrive at the living room and go down to the garden. From below you climb with the shopping. Neither is wrong. But you should know which one you are buying."] },
      { title: "Ask where the snow stays", text: ["Neighbours know this. The last white patch in March is the coldest place on the plot. Do not put the bedroom there. The first dry patch is where the bench goes, and perhaps the kitchen."] },
      { title: "Then look at the map", text: ["The cantons publish maps of natural hazards, and most communes put their zoning plan online. Look at both before you talk about the price."] },
    ],
    next: { label: "Plot and feasibility study", to: "/services/plot-and-feasibility" },
  },
  {
    slug: "what-the-poles-say",
    kind: "Neighbours",
    date: "Mar 2025",
    iso: "2025-03-06",
    title: "What the poles on a plot tell your neighbours",
    summary: "The Baugespann is a full-size drawing in the air. It pays to explain it before it stands.",
    photo: "sketch-hands",
    alt: "Hands sketching a building beside a small model and material samples",
    wide: false,
    author: "Seraina Caduff",
    sections: [
      { title: "A drawing at 1:1", text: ["Before a larger project is published in canton Zürich, its outline has to be marked on the plot. Thin poles show the corners. Small angles at the top show where the roof begins and which way it falls. The Swiss call it Baugespann or Aussteckung."] },
      { title: "It always looks bigger", text: ["Poles have no windows, no colour and no trees. People see a box of air and fill it with their worst idea. We have seen a garden shed look like a hotel."] },
      { title: "So we bring the model", text: ["Three weeks before the poles go up, we ring the bells of all direct neighbours. We bring the cork model with their own houses on it. Most people first look for their kitchen window. Then we talk about that window, and not about architecture."] },
      { title: "What neighbours can do", text: ["During the 20 days of public display anybody affected can ask in writing for the building decision. Whoever does not ask loses the right to appeal later. We tell people this openly. A neighbour who knows his rights is calmer than one who is afraid of missing them."] },
    ],
    next: { label: "Read how a permit works", to: "/permit-guide" },
  },
  {
    slug: "one-shared-courtyard",
    kind: "Housing",
    date: "Jan 2025",
    iso: "2025-01-23",
    title: "What 64 homes can share, and what they should not",
    summary: "Notes from the residents' evenings before Wohnhof Kanzlei was built.",
    photo: "grass-court",
    alt: "Gravel courtyard with a bench and tall grasses between low buildings",
    wide: true,
    author: "Marco Vitali",
    sections: [
      { title: "Seven evenings", text: ["Before we fixed the plans, the cooperative invited its future residents to seven evenings. We brought soup, a floor plan as large as a table, and a box of wooden figures. People put the figures where they wanted to meet. And where they did not."] },
      { title: "Yes to the laundry", text: ["We expected a wish for private washing machines. The opposite came out. People wanted one large laundry with daylight, a table and a door to the courtyard. It is now the busiest room in the house."] },
      { title: "No to the shared roof", text: ["A roof garden was our idea. Nobody moved a figure there. Too windy, too far, and who carries the chairs? We saved the lift stop and spent the money on deeper balconies."] },
      { title: "A bench needs a back", text: ["The first courtyard plan had round seats without backs. One resident, aged 81, sat down on a chair turned sideways and said nothing for a while. All benches now have backs. Most of them stand against a warm wall."] },
      { title: "The rule we kept", text: ["What you use every day, share only if it gets better by sharing. Everything else belongs behind your own door."] },
    ],
    next: { label: "See Wohnhof Kanzlei", to: "/projects/wohnhof-kanzlei" },
  },
  {
    slug: "old-windows",
    kind: "Renovation",
    date: "Nov 2024",
    iso: "2024-11-14",
    title: "Old windows: repair, add a layer or replace",
    summary: "A hundred years old and drafty is not the same as finished. How we decide, window by window.",
    photo: "old-window",
    alt: "Close view of an old window with worn white paint and a metal handle",
    wide: false,
    author: "Nina Hürlimann",
    sections: [
      { title: "Push with your thumb", text: ["Old frames were made of slow-grown wood. Press your thumb into the lower corner, where the rain sits. If the wood is hard, the window can be saved. If it gives way, often only the bottom rail has to be new."] },
      { title: "First, repair", text: ["A joiner takes the wing out, straightens it, renews the putty and adds a thin seal. Linseed paint, three thin coats. The window closes with a soft sound again. This alone stops most of the draught."] },
      { title: "Second, add a layer", text: ["Many old houses had a second window for the winter. We bring it back, on the inside, with modern glass. The old window stays the face of the house. The new one does the work."] },
      { title: "Last, replace", text: ["Sometimes there is nothing left to save, or someone was there before us in 1974. Then we draw a new window with the old proportions and slim bars that are real."] },
      { title: "Ask before you start", text: ["If the building is protected or in an inventory, talk to the conservation office first. That is also good advice if it is not. They have seen more old windows than any of us."] },
    ],
    next: { label: "Work on listed buildings", to: "/services/listed-buildings" },
  },
  {
    slug: "the-stair-comes-first",
    kind: "Design",
    date: "Sep 2024",
    iso: "2024-09-26",
    title: "Why the stair comes before the facade",
    summary: "A stair is the only room everybody uses every day. We draw it before anything else.",
    photo: "plaster-stair",
    alt: "Curved pale stair with a brass handrail and a round roof light",
    wide: false,
    author: "Marco Vitali",
    sections: [
      { title: "The most used room", text: ["Count it for a day. A family of four walks its stair about sixty times. No other room sees everybody. It is where shoes lie, where somebody shouts that the food is ready, and where you hear who came home."] },
      { title: "A step has a feeling", text: ["Swiss architects learn an old rule: two risers and one tread make a stride of about 63 centimetres. 17 and 29 is comfortable. We build a piece of three steps and let the clients walk it with a laundry basket."] },
      { title: "Light from the side", text: ["A lamp above a stair makes shadows on the next step. Daylight from the side draws every edge. In Haus am Hang the window runs along the stair at the same angle. You see the mountains first with your feet, then with your eyes."] },
      { title: "Then the facade", text: ["Once the stair is right, the rooms find their place around it. The windows follow the rooms. When we get to the facade, it is mostly finished. We only tidy it."] },
    ],
    next: { label: "See Haus am Hang", to: "/projects/haus-am-hang" },
  },
];

export const articleBySlug = (slug?: string) => articles.find((a) => a.slug === slug);
