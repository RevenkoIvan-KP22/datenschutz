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

        <h4>Beschreibung entwickelter Marken:</h4>

        Revenko Entertainment GmbH verwendet die folgenden Marken:
        <h5>Marke 1</h5>
        <p>Markentyp: Wortbildmarke</p>
        <p>Nizza-Klassen: Klasse 9 (Computersoftware), Klasse 41 (Unterhaltung)</p>
        <p>
          Beschreibung: Eine Wortbildmarke, die die foldenden Elemente enthält: 
          Bogen mit Pfeil und ein Schwert, die eine Buchstabe &quot;X&quot; formen. 
          Unter der Kampfsmittel befinden sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot; 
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
          Beschreibung: Eine Bewegungsmarke, die die foldenden Elemente enthält: 
          Bogen mit Pfeil und ein Schwert, die die Buchstabe &quot;X&quot; formen. 
          Unter der Kampfsmittel befinden sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot;

          Im Laufe der Animation bewegt sich das Schwert zu dem Bogen mit Pfeil, bis sie zusammen die Buchstabe &quot;X&quot; einbauen.
          Danach bewegen sich die Wörter &quot;Revenko&quot; und &quot;Entertainment&quot; von unten nach oben, bis sie die Kampfsmittel erreichen.
        </p>
        <AnimatedLogo />
        <p>Urheberhinweise: wurde bei Revenko Entertainment GmbH entwickelt.</p>

        <h5>Marke 3</h5>
        <p>Markentyp: Klangmarke</p>
        <p>Nizza-Klassen: Klasse 9 (Computersoftware), Klasse 41 (Unterhaltung)</p>
        <p>
          Beschreibung: Eine Klangmarke, die einen modernen Ladevorgang beschreibt.
        </p>
        <p>Urheberhinweise: wurde mithilfe von einem externem Service &quot;Stable Audio&quot; erstellt. Link: <Link href="https://stableaudio.com/">Stable Audio</Link>.</p>
        <audio controls src="/sound/cinematic-epic-take-1.mp3" className={styles.media} />
      </main>
    </div>
  );
}
