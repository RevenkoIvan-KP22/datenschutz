import type { Metadata } from "next";
import Image from "next/image";
import AnimatedLogo from "../_components/AnimatedLogo";
import styles from "./page.module.css"
import Link from "next/link";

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
          <li>Open-World-Action-Rollenspiel mit Fantasy-Merkmalen</li>
          <li>Mehr als 50 Typen von Rüstungen und Kampfmittel</li>
          <li>Eine riesige Welt mit vielen Spielorten</li>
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

        <h4>Beschreibung entwickelter Marken:</h4>

        Revenko Entertainment GmbH verwendet die folgenden Marken:
        <h5>Marke 1</h5>
        <p>Markentyp: Wortbildmarke</p>
        <p>Nizza-Klassen: Klasse 9 (Computersoftware), Klasse 41 (Unterhaltung)</p>
        <p>
          Beschreibung: Eine Wortbildmarke, die die folgenden Elemente enthält: 
          Bogen mit Pfeil und ein Schwert, die einen Buchstaben &quot;X&quot; formen. 
          Unter den Kampfmitteln befinden sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot; 
        </p>
        <p>Urheberhinweise: wurde bei Revenko Entertainment GmbH entwickelt.</p>

        <Image
          src="/logo.svg"
          alt="Logo von Revenko Entertainment"
          width={160}
          height={200}
          className={styles.media}
        />

        <h5>Marke 2</h5>
        <p>Markentyp: Bewegungsmarke</p>
        <p>Nizza-Klassen: Klasse 9 (Computersoftware), Klasse 41 (Unterhaltung)</p>
        <p>
          Beschreibung: Eine Bewegungsmarke, die die folgenden Elemente enthält: 
          Bogen mit Pfeil und ein Schwert, die den Buchstaben &quot;X&quot; formen. 
          Unter den Kampfmitteln befinden sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot;

          Im Laufe der Animation bewegt sich das Schwert zu dem Bogen mit Pfeil, bis sie zusammen den Buchstaben &quot;X&quot; einbauen.
          Danach bewegen sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot; von unten nach oben, bis sie die Kampfmittel erreichen.
        </p>
        <AnimatedLogo />
        <p>Urheberhinweise: wurde bei Revenko Entertainment GmbH entwickelt.</p>

        <h5>Marke 3</h5>
        <p>Markentyp: Klangmarke</p>
        <p>Nizza-Klassen: Klasse 9 (Computersoftware), Klasse 41 (Unterhaltung)</p>
        <p>
          Beschreibung: Eine Klangmarke, die einen modernen Ladevorgang beschreibt.
        </p>
        <p>Urheberhinweise: wurde mithilfe von einem externen Service &quot;Stable Audio&quot; erstellt. Link: <Link href="https://stableaudio.com/">Stable Audio</Link>.</p>
        <audio controls src="/sound/cinematic-epic-take-1.mp3" className={styles.media} />

        <h4>Medien und Lizenzen</h4>
        <table className={styles.licenses}>
          <thead>
            <tr>
              <th scope="col">Medien</th>
              <th scope="col">Urheberrecht</th>
              <th scope="col">Lizenz</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Spielposter, Taverne, Holzkreatur, Römischer Helm</td>
              <td>KI-generiert mit ChatGPT, 27.11.2026</td>
              <td>
                <Link href="https://openai.com/de-DE/policies/eu-terms-of-use">Nutzungsbedingungen für Europa</Link>
              </td>
            </tr>
            <tr>
              <td>Wortbildmarke  und Bewegungsmarke</td>
              <td>Revenko Entertainment GmbH</td>
              <td>Revenko Entertainment GmbH</td>
            </tr>
            <tr>
              <td>Klangmarke</td>
              <td>KI-generiert mit Stable Audio, 06.12.2026</td>
              <td>
                <Link href="https://stableaudio.com/">Nutzungsbedingungen von Stable Audio</Link>
              </td>
            </tr>
            <tr>
              <td>Schriftart &quot;<Link href="https://github.com/vercel/geist-font">Geist</Link>&quot;</td>
              <td>Vercel</td>
              <td>
                <Link href="https://openfontlicense.org/open-font-license-official-text/">SIL Open Font License, Version 1.1.</Link>
              </td>
            </tr>
            <tr>
              <td>Texte</td>
              <td>Revenko Entertainment GmbH</td>
              <td>Revenko Entertainment GmbH</td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  );
}
