import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckIcon, ChevronDownIcon } from "./icons";
import { Button } from "./ui";

const box = "w-full rounded-feld border bg-white px-4 text-base leading-[1.4] text-ink transition-colors duration-300 placeholder:text-stone placeholder:opacity-100 hover:border-ink focus:border-ink";
const edge = (error?: string) => (error ? "border-ink ring-1 ring-ink" : "border-ink/24");
const note = "flex items-start gap-2 text-sm leading-[1.4] font-medium empty:hidden before:content-['!'] before:grid before:size-[18px] before:shrink-0 before:place-items-center before:rounded-full before:bg-ink before:text-xs before:text-white";

type A11y = { id: string; "aria-invalid": boolean; "aria-describedby": string };

/** Label, control and message, tied together for screen readers. */
function Field({ label, error, className = "", children }: { label: string; error?: string; className?: string; children: (a11y: A11y) => ReactNode }) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-note` })}
      <p id={`${id}-note`} className={note}>
        {error}
      </p>
    </div>
  );
}

type Common = { label: string; error?: string; value: string; onChange: (value: string) => void; className?: string };

export const TextField = ({ label, error, value, onChange, className, ...rest }: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) => (
  <Field label={label} error={error} className={className}>
    {(a11y) => <input {...rest} {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 ${box} ${edge(error)}`} />}
  </Field>
);

export const TextArea = ({ label, error, value, onChange, placeholder, className }: Common & { placeholder?: string }) => (
  <Field label={label} error={error} className={className}>
    {(a11y) => <textarea {...a11y} rows={5} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={`py-3.5 ${box} ${edge(error)}`} />}
  </Field>
);

export const SelectField = ({ label, error, value, onChange, options, placeholder, className }: Common & { options: readonly string[]; placeholder: string }) => (
  <Field label={label} error={error} className={className}>
    {(a11y) => (
      <span className="relative block">
        <select {...a11y} value={value} onChange={(e) => onChange(e.target.value)} className={`h-13 appearance-none truncate pr-11 ${box} ${edge(error)}`}>
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
      </span>
    )}
  </Field>
);

type ChoiceProps = Common & { options: readonly string[]; hideLabel?: boolean; note?: (option: string) => string | undefined; disabled?: (option: string) => boolean };

/** Radio group drawn as tiles. */
export function Choices({ label, value, onChange, options, error, className = "", hideLabel, note: detail, disabled }: ChoiceProps) {
  const id = useId();
  return (
    <fieldset aria-describedby={`${id}-note`} aria-invalid={Boolean(error)} className={`min-w-0 ${className}`}>
      <legend className={hideLabel ? "sr-only" : "mb-3 font-medium"}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`relative flex min-h-12 cursor-pointer flex-col justify-center rounded-feld border bg-white px-4 py-2 leading-tight font-medium transition-colors duration-300 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-disabled:pointer-events-none has-disabled:border-ink/10 has-disabled:text-stone/60 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink ${edge(error)}`}
          >
            <input type="radio" name={id} value={o} checked={value === o} disabled={disabled?.(o)} onChange={() => onChange(o)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
            {o}
            {detail?.(o) && <span className="text-sm font-normal opacity-70">{detail(o)}</span>}
          </label>
        ))}
      </div>
      <p id={`${id}-note`} className={`mt-3 ${note}`}>
        {error}
      </p>
    </fieldset>
  );
}

/** The answer after a form. Every form here is a demo, and this says so. */
export const FormResult = ({ title, children, onReset, resetLabel }: { title: string; children: ReactNode; onReset: () => void; resetLabel: string }) => (
  <div role="status" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })} className="flex flex-col items-start gap-5 outline-none">
    <span className="grid size-12 place-items-center rounded-full bg-ink text-white">
      <CheckIcon size={20} />
    </span>
    <p className="t-h3">{title}</p>
    <div className="flex max-w-[560px] flex-col gap-3 text-stone">{children}</div>
    <p className="t-mono border-l border-ink pl-4 normal-case">Demo form: nothing was sent and nothing was stored.</p>
    <Button tone="line" arrow={false} onClick={onReset}>
      {resetLabel}
    </Button>
  </div>
);
