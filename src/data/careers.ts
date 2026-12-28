export type Job = { title: string; load: string; start: string; text: string; bring: string[] };

export const jobs: Job[] = [
  { title: "Project architect, housing", load: "80 to 100%", start: "From March", text: "You lead a cooperative project of about 40 homes with Marco, from the permit to the build.", bring: ["Degree in architecture and about five years of practice", "One finished building you can show us in person", "German for the site, English is fine in the studio"] },
  { title: "Interior architect", load: "60 to 80%", start: "From April", text: "You plan flats and joinery with Nina and spend a day a week in workshops.", bring: ["Degree in interior architecture", "Drawings of furniture that was really built", "Patience with old houses"] },
  { title: "Site manager", load: "80 to 100%", start: "As agreed", text: "You run two house sites on the left shore of the lake and tell us when a detail cannot be built.", bring: ["Training in a building trade", "Calm at seven in the morning", "Driving licence"] },
  { title: "Internship, model shop and studio", load: "100%, 6 months", start: "February or August", text: "Half of the week you build models with Beat and Hana. The other half you draw.", bring: ["At least two years of study", "Clean cuts", "A question you want answered"] },
];

export const benefits: [string, string][] = [
  ["Studio hours", "Eight to six, with a full hour for lunch at the long table. Nobody stays late to be seen."],
  ["Part time is normal", "Half of the team works 60 or 80%, partners included."],
  ["One building a year", "Every summer we travel together to see one house and talk about nothing else."],
  ["Your name on the drawing", "Whoever drew it signs it."],
];
