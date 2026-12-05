import type { Metadata } from "next";
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Über uns",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Über uns</h1>
        <h3>Softwareprodukt</h3>

        <h4>Generelle Beschreibung des Produkts</h4>

        <h4>Welche Funktionen hat Ihre Anwendung?</h4>
        <ul className={styles['list']}>
          <li>Open-World-Action-Rollenspiel mit Fantasy- und Sci-Fi-Merkmalen</li>
          <li>Mehr als 10 Spielcharaktere</li>
          <li>Ganz riesiges Welt mit vielen Spielorten</li>
        </ul>

        <h3>Unternehmen</h3>

        <h4>Unternehmensname</h4>
        <p>Revenko Entertainment GmbH</p>

        <h4>Standort</h4>
        <p>Revenko-Gasse 17, 1010 Wien</p>

        <h4>Anzahl der Mitarbeiter</h4>
        <p>5</p>

        <h4>Geschäftsmodell</h4>
        <p>Einmalverkauf</p>
      </main>
    </div>
  );
}
