import { useRef, useState } from "react";
import { clean, focusFirstError, type Errors } from "./validate";

/** Values, messages and the finished state of one form. */
export function useForm<T extends Record<string, string>>(empty: T) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<T>>({});
  const [done, setDone] = useState(false);

  const field = (key: keyof T) => ({
    value: values[key] as string,
    error: errors[key],
    onChange: (value: string) => {
      setValues((now) => ({ ...now, [key]: value }));
      setErrors((now) => ({ ...now, [key]: undefined }));
    },
  });

  /** Shows the messages and moves to the first one. True when there are none. */
  const passes = (found: Errors<T>) => {
    const open = clean(found);
    setErrors(open);
    const ok = Object.keys(open).length === 0;
    if (!ok) focusFirstError(form.current);
    return ok;
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setDone(false);
  };

  return { form, values, field, passes, done, finish: () => setDone(true), reset };
}
