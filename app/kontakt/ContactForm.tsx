"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import FieldError from "../_components/FieldError";
import { textValue, useFormErrors, validateEmail, type FormErrors } from "../_components/formValidation";
import styles from "../_components/form.module.css";

type ValidatedField = "email" | "anliegen";

const VALIDATED_FIELDS: ValidatedField[] = ["email", "anliegen"];

function validate(data: FormData): FormErrors<ValidatedField> {
  return {
    email: validateEmail(textValue(data, "email")),
    anliegen: textValue(data, "anliegen") ? undefined : "Bitte beschreiben Sie Ihr Anliegen.",
  };
}

export default function ContactForm() {
  const { errors, errorProps, revalidate, validateForm } = useFormErrors(VALIDATED_FIELDS, validate);
  const [status, setStatus] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!validateForm(form)) {
      setStatus("");
      return;
    }

    setStatus("Vielen Dank für Ihre Nachricht! Wir melden uns so bald wie möglich.");
    form.reset();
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
          onBlur={revalidate}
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
          onBlur={revalidate}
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
