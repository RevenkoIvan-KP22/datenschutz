import type { Metadata } from "next";
import styles from "./page.module.css"
import ContactForm from "./ContactForm"

export const metadata: Metadata = {
  title: "Kontakt",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Kontakt-Seite</h1>
        <ContactForm />
      </main>
    </div>
  );
}
