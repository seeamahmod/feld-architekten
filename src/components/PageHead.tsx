import type { ReactNode } from "react";
import { Label } from "./ui";

/** Opening of an inner page: label on the left, heading on the eight-column axis of the home page. */
export const PageHead = ({ label, title, lead, children }: { label: string; title: string; lead?: string; children?: ReactNode }) => (
  <header className="pt-32 pb-12 lg:pt-45 lg:pb-20">
    <div className="wrap grid gap-x-6 gap-y-6 lg:grid-cols-12">
      <Label className="lg:col-span-4 lg:pt-4">{label}</Label>
      <div className="lg:col-span-8">
        <h1 className="t-page max-w-[16ch] text-balance">{title}</h1>
        {lead && <p className="t-lead mt-6 max-w-[560px] text-stone lg:mt-8">{lead}</p>}
        {children}
      </div>
    </div>
  </header>
);
