import { useState } from "react";
import { flushSync } from "react-dom";

export type FormErrors<Field extends string> = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function textValue(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

export function validateEmail(email: string) {
  if (!email) {
    return "Bitte geben Sie Ihre E-Mail-Adresse ein.";
  }
  if (!EMAIL_PATTERN.test(email)) {
    return "Bitte geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.at.";
  }
  return undefined;
}

export function useFormErrors<Field extends string>(
  fields: readonly Field[],
  validate: (data: FormData) => FormErrors<Field>,
) {
  const [errors, setErrors] = useState<FormErrors<Field>>({});

  function errorProps(field: Field) {
    return errors[field]
      ? { "aria-invalid": true, "aria-describedby": `${field}-fehler` }
      : {};
  }

  function revalidate(event: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) {
    const field = event.currentTarget.name as Field;
    const form = event.currentTarget.form;
    if (!errors[field] || !form) return;
    const fieldError = validate(new FormData(form))[field];
    setErrors((previous) => ({ ...previous, [field]: fieldError }));
  }

  function validateForm(form: HTMLFormElement) {
    const nextErrors = validate(new FormData(form));
    const firstInvalid = fields.find((field) => nextErrors[field]);

    flushSync(() => {
      setErrors(nextErrors);
    });

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return false;
    }
    return true;
  }

  return { errors, errorProps, revalidate, validateForm };
}
