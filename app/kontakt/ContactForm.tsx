"use client";

import { useState, type FocusEvent, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import styles from "./page.module.css";
import Link from "next/link";

type ValidatedField = "email" | "anliegen";
type Errors = Partial<Record<ValidatedField, string>>;

const VALIDATED_FIELDS: ValidatedField[] = ["email", "anliegen"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const email = String(data.get("email") ?? "").trim();
  const anliegen = String(data.get("anliegen") ?? "").trim();

  if (!email) {
    errors.email = "Bitte geben Sie Ihre E-Mail-Adresse ein.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.at.";
  }

  if (!anliegen) {
    errors.anliegen = "Bitte beschreiben Sie Ihr Anliegen.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={styles.error}>
      <strong>Fehler:</strong> {message}
    </p>
  );
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function errorProps(field: ValidatedField) {
    return errors[field]
      ? { "aria-invalid": true, "aria-describedby": `${field}-fehler` }
      : {};
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(new FormData(form));
    const firstInvalid = VALIDATED_FIELDS.find((field) => nextErrors[field]);

    flushSync(() => {
      setErrors(nextErrors);
      setStatus(firstInvalid ? "" : "Vielen Dank für Ihre Nachricht! Wir melden uns so bald wie möglich.");
    });

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    form.reset();
  }

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget.name as ValidatedField;
    const form = event.currentTarget.form;
    if (!errors[field] || !form) return;
    const fieldError = validate(new FormData(form))[field];
    setErrors((previous) => ({ ...previous, [field]: fieldError }));
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <p>Felder mit * sind Pflichtfelder.</p>

      <div className={styles.field}>
        <label htmlFor="vorname">Vorname</label>
        <input id="vorname" name="vorname" type="text" autoComplete="given-name" />
      </div>

      <div className={styles.field}>
        <label htmlFor="nachname">Nachname</label>
        <input id="nachname" name="nachname" type="text" autoComplete="family-name" />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">E-Mail <span aria-hidden="true">*</span></label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          onBlur={handleBlur}
          {...errorProps("email")}
        />
        <FieldError id="email-fehler" message={errors.email} />
      </div>

      <div className={styles.field}>
        <label htmlFor="anliegen">Anliegen <span aria-hidden="true">*</span></label>
        <textarea
          id="anliegen"
          name="anliegen"
          rows={6}
          required
          onBlur={handleBlur}
          {...errorProps("anliegen")}
        />
        <FieldError id="anliegen-fehler" message={errors.anliegen} />
      </div>

      <p>Wir werden Ihre Daten zur Bearbeitung Ihrer Anfrage verarbeiten. <Link href="/datenschutz">Datenschutzerklärung</Link></p>

      <button type="submit">Absenden</button>

      <p role="status">{status}</p>
    </form>
  );
}
