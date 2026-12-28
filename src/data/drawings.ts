/** Section drawings. 14 units are one metre; the flat ground lies at y = 300. */
export type Drawing = {
  /** Height of the real ground at eleven even steps from left to right */
  ground: number[];
  /** x, y, width, height, floors */
  blocks: [number, number, number, number, number?][];
  /** Glass and thin parts */
  thin?: [number, number, number, number][];
  /** Heavy lines: roofs and slabs that reach past the walls */
  heavy?: string[];
  levels: [y: number, text: string][];
  /** Where the lettering of the levels starts */
  levelX: number;
  /** x, radius */
  trees?: [number, number][];
  water?: { y: number; from: number };
  /** A single storey inside a larger building */
  marked?: [number, number, number, number];
};

export const drawings: Record<string, Drawing> = {
  "villa-seeblick": {
    ground: [254, 260, 268, 278, 288, 292, 294, 300, 342, 366, 374],
    blocks: [[560, 250, 200, 42], [570, 292, 96, 38]],
    thin: [[640, 250, 640, 292], [700, 250, 700, 292]],
    heavy: ["M548 249H804"],
    levels: [[250, "+3.00"], [292, "±0.00"], [330, "−2.70"]],
    levelX: 822,
    trees: [[300, 34], [420, 24]],
    water: { y: 324, from: 968 },
  },
  "schulhaus-curtins": {
    ground: [176, 190, 206, 228, 258, 290, 322, 346, 362, 372, 378],
    blocks: [[640, 262, 140, 50], [540, 220, 240, 42]],
    thin: [[600, 220, 600, 262], [660, 220, 660, 262], [720, 220, 720, 262]],
    heavy: ["M526 222L640 180L796 212"],
    levels: [[180, "+9.40"], [262, "+3.60"], [312, "±0.00"]],
    levelX: 814,
    trees: [[210, 22], [270, 28], [1020, 24]],
  },
  "wohnhof-kanzlei": {
    ground: [296, 297, 298, 299, 300, 300, 301, 302, 303, 304, 305],
    blocks: [[462, 116, 92, 184, 5], [728, 152, 92, 148, 4], [462, 300, 358, 34]],
    levels: [[116, "+13.10"], [152, "+10.60"], [300, "±0.00"]],
    levelX: 838,
    trees: [[610, 26], [676, 32], [330, 22]],
  },
  "bibliothek-am-graben": {
    ground: [282, 284, 287, 290, 293, 297, 303, 310, 316, 320, 323],
    blocks: [[560, 206, 196, 92, 2], [600, 298, 120, 34]],
    thin: [[610, 206, 610, 298], [706, 206, 706, 298]],
    heavy: ["M636 206L650 190H682L696 206", "M756 298H772V303H788V308H804"],
    levels: [[206, "+6.50"], [252, "+3.25"], [298, "±0.00"]],
    levelX: 822,
    trees: [[420, 26], [930, 30], [1010, 24]],
  },
  "haus-am-hang": {
    ground: [120, 140, 164, 196, 238, 288, 338, 378, 402, 412, 416],
    blocks: [[660, 260, 112, 48], [590, 214, 206, 46]],
    thin: [[770, 214, 770, 260], [724, 260, 724, 308]],
    heavy: ["M576 214L806 186V214"],
    levels: [[214, "+6.70"], [260, "+3.40"], [308, "±0.00"]],
    levelX: 824,
    trees: [[240, 20], [360, 26], [1000, 26], [1080, 20]],
  },
  "haus-am-ufer": {
    ground: [236, 242, 250, 262, 274, 284, 300, 336, 366, 378, 386],
    blocks: [[620, 250, 88, 44], [584, 206, 190, 44]],
    thin: [[772, 206, 772, 250], [680, 206, 680, 250]],
    levels: [[206, "+6.30"], [250, "+3.15"], [294, "±0.00"]],
    levelX: 804,
    trees: [[330, 24], [250, 30]],
    water: { y: 322, from: 880 },
  },
  "haus-auf-der-egg": {
    ground: [408, 392, 360, 320, 284, 268, 284, 320, 360, 392, 408],
    blocks: [[610, 224, 100, 46]],
    thin: [[626, 236, 626, 262], [664, 236, 664, 262]],
    heavy: ["M600 228L660 176L720 228"],
    levels: [[176, "+6.70"], [224, "+3.30"], [270, "±0.00"]],
    levelX: 748,
  },
  "haus-nebelgrat": {
    ground: [96, 112, 136, 172, 220, 286, 355, 392, 406, 412, 416],
    blocks: [[620, 236, 90, 60, 2]],
    thin: [[634, 236, 634, 262], [700, 296, 700, 312], [676, 296, 676, 300]],
    heavy: ["M612 240L640 188L718 240"],
    levels: [[188, "+7.70"], [266, "+2.10"], [296, "±0.00"]],
    levelX: 744,
  },
  "wohnung-laenggasse": {
    ground: [300, 300, 300, 300, 300, 300, 300, 300, 300, 300, 300],
    blocks: [[560, 90, 190, 210, 5], [560, 300, 190, 34]],
    heavy: ["M548 92L586 50H724L762 92"],
    marked: [560, 132, 190, 42],
    levels: [[132, "+12.00"], [174, "+9.00"], [300, "±0.00"]],
    levelX: 784,
    trees: [[900, 34], [990, 40], [420, 22]],
  },
  "siedlung-allmend": {
    ground: [262, 267, 273, 279, 285, 291, 298, 305, 312, 318, 322],
    blocks: [[570, 80, 180, 216, 6], [570, 296, 230, 36]],
    thin: [[642, 80, 642, 296], [678, 80, 678, 296]],
    levels: [[80, "+15.40"], [296, "±0.00"], [332, "−2.60"]],
    levelX: 822,
    trees: [[440, 26], [940, 22], [1060, 28]],
  },
};
