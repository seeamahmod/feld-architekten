import type { Partner } from "../data/team";
import { Frame } from "./Photo";

export const PartnerCard = ({ partner: p }: { partner: Partner }) => (
  <article className="flex flex-col gap-4">
    <Frame name={p.photo} alt={p.alt} ratio="424 / 520" sizes="(min-width: 1366px) 424px, (min-width: 640px) 50vw, 100vw" />
    <div className="flex items-end justify-between gap-4">
      <h3 className="t-card">{p.name}</h3>
      <p className="t-mono text-stone">{p.place}</p>
    </div>
    <p className="t-mono text-stone">{p.role}</p>
    <p className="text-stone">{p.quote}</p>
  </article>
);
