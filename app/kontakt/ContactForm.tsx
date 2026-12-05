"use client";

import type { FormEvent } from "react";
import styles from "./page.module.css";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="vorname">Vorname</label>
        <input id="vorname" name="vorname" type="text" autoComplete="given-name" />
      </div>

      <div className={styles.field}>
        <label htmlFor="nachname">Nachname</label>
        <input id="nachname" name="nachname" type="text" autoComplete="family-name" />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">E-Mail*</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>

      <div className={styles.field}>
        <label htmlFor="anliegen">Anliegen*</label>
        <textarea id="anliegen" name="anliegen" rows={6} required />
      </div>

      <p>* Pflichtfeld</p>

      <button type="submit">Absenden</button>
    </form>
  );
}
