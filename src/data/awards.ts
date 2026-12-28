export type Award = { year: number; title: string; slug: string };

/** The first five stand on the home page, in the order of the design. */
export const awards: Award[] = [
  { year: 2025, title: "Zurich Housing Award, winner", slug: "wohnhof-kanzlei" },
  { year: 2024, title: "Alpine Timber Prize, winner", slug: "schulhaus-curtins" },
  { year: 2024, title: "European Concrete Review, shortlist", slug: "haus-am-hang" },
  { year: 2023, title: "Lake Architecture Medal", slug: "villa-seeblick" },
  { year: 2022, title: "Swiss Schoolhouse Prize, honourable mention", slug: "schulhaus-curtins" },
  { year: 2022, title: "Bern Renovation Prize, commendation", slug: "wohnung-laenggasse" },
  { year: 2021, title: "Small Alpine Buildings, winner", slug: "haus-nebelgrat" },
  { year: 2021, title: "Public Rooms Prize, shortlist", slug: "bibliothek-am-graben" },
  { year: 2020, title: "House by the Water, commendation", slug: "haus-am-ufer" },
  { year: 2020, title: "Young Timber Prize, winner", slug: "haus-auf-der-egg" },
  { year: 2019, title: "Fair Rent Housing Prize, honourable mention", slug: "siedlung-allmend" },
];
