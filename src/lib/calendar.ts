export type Day = { key: string; date: number; open: boolean; label: string };

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Weekends, the days between Christmas and 2 January, 1 May and 1 August. */
function closed(d: Date) {
  const day = `${d.getMonth() + 1}-${d.getDate()}`;
  const month = d.getMonth() + 1;
  return d.getDay() % 6 === 0 || (month === 12 && d.getDate() >= 24) || day === "1-1" || day === "1-2" || day === "5-1" || day === "8-1";
}

/** One month as weeks that start on Monday. Days before the first free one are closed. Only call this in the browser. */
export function monthOf(offset: number, today = new Date()) {
  const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const earliest = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const days: Day[] = Array.from({ length: count }, (_, i) => {
    const d = new Date(first.getFullYear(), first.getMonth(), i + 1);
    return { key: keyOf(d), date: i + 1, open: d >= earliest && !closed(d), label: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) };
  });
  return { name: first.toLocaleDateString("en-GB", { month: "long", year: "numeric" }), blanks: (first.getDay() + 6) % 7, days };
}

export const times = ["08:30", "10:30", "13:30", "16:00"];

/** An invented diary: some times are taken, always the same ones for the same day. */
export const taken = (day: string, time: string) => (Number(day.slice(-2)) * 7 + times.indexOf(time) * 5) % 6 === 0;
