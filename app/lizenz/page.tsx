import type { Metadata } from "next";
import styles from "./page.module.css"
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lizenz",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Lizenzbedingungen für Das Schwerste Stunde</h1>
        <p>Stand: 06.12.2026</p>

        <h3>Vertragsparteien</h3>
        <p>Lizenzgeber:</p>
        <p>Revenko Entertainment GmbH, Revenko-Gasse 17, 1010 Wien, Österreich</p>
        <p>E-Mail: lizenz@revenkoentertainment.at; Telefonnummer: +43 664 01234568</p>

        <h3>Vergütung</h3>
        <p>Das Spiel ist einmal bei dem Kauf zu bezahlen und zwar kostet 60 Euro (inkl. USt.). Es gibt keine sonstige Zahlungen.</p>
        
        <h3>Lizenzgewährung</h3>
        <p>Mit dem Kauf bekommen Sie eine nicht-exklusive, weltweite, unbefristete Lizenz für private Nutzung bis auf 2 verschiedene Geräten.
          Die Lizenz enthält auch regelmäßige Updates des Spieles.
        </p>

        <h3>Beschränkungen</h3>
        <p>Es ist nicht gestattet:</p>
        <ul className={styles['list']}>
          <li>das Spiel zu vermieten oder zu verleihen oder die Lizenz an Dritte weitergeben;</li>
          <li>den Programmcode des Spieles zu ändern oder das Spiel zu dekompilieren, 
            außer im Punkt 2 der Section &quot;Gezetzlich erlaubte Nutzungen&quot; beschriebener Situation;</li>
          <li>Urheberrechtlichbezogene oder Markenhinweise zu entfernen.</li>
        </ul>

        <h3>Gezetzlich erlaubte Nutzungen</h3>
        <p>Ihre Rechte:</p>
        <ol className={styles['list']}>  
          <li>Sie dürfen die Funktionalität des Programs benutzen.</li>
          <li>Sie dürfen den Programmcode des Spieles zu ändern oder das Spiel zu dekompilieren, um das Fehlerbehebung gemäß §40e UrhG ermöglichen zu können.</li>
          <li>Sie dürfen eine eigene Kopie des Spieles zur private Nutzung machen.</li>
        </ol>

        <h3>Verbleidende Rechte</h3>
        <p>Alle Rechte am Spiel, am Programmcode, Musik und Text und an Grafiken bleiben bei Revenko Entertainment GmbH.</p>

        <h3>Urhebernennung</h3>
        <p>Das Spiel enthält Werke Dritter. Diese Lizenzen und Urheberrechte finden Sie unter <li><Link href="/ueberuns">Über uns</Link>.</li></p>

        <h3>Haftungsbeschränkungen</h3>
        <ol className={styles['list']}>
          <li>Der Entwickler übernimmt keine Gewähr über die ganzzeitige Verfügbarkeit der Web-Seite und die komplette Fehlerfreiheit des Spiels.</li>
          <li>Der Entwickler haftet nicht über die Datenverluste oder technische Störungen. </li>
          <li>Der Entwickler haftet nicht über die Inkompatibilitäten mit dem Betriebssystem oder Geräten des Benutzers.</li>
        </ol>
      </main>
    </div>
  );
}
