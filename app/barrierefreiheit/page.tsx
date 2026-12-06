import type { Metadata } from "next";
import styles from "./page.module.css"
import Link from "next/link";

export const metadata: Metadata = {
  title: "Barrierefreiheitserklärung",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Barrierefreiheitserklärung</h1>

        <h4>Erklärung zur Barrierefreiheit</h4>
        <p>Die Revenko Entertainment GmbH möchte sicherstellen, dass unsere Web-Seite den Normen des Barrierefreiheits-Gesetzes entspricht.</p>

        <h4>Stand der Vereinbarkeit</h4>
        <p>Diese Website ist mit den WCAG 2.2, Konformitätsstufe AA, teilweise vereinbar.</p>

        <ul className={styles['list']}>
          <li>Alle Bildern haben Alternativtexte.</li>
          <li>Unsere Klangmarke startet nicht automatisch.</li>
          <li>Die Logo-Animation wird nicht sich animieren, falls &quot;Animationswirkungen&quot; deaktiviert ist.</li>
          <li>Die Website lässt sich auf 200% vergrößern, ohne dass Inhalte verloren gehen.</li>
        </ul>

        <h4>Auflistung nicht barrierefreier Inhalte</h4>
        <ul className={styles['list']}>
          <li>
            Auf der Startseite ist der Leitspruch &quot;To serve the light within the shadows&quot; nicht als englischsprachig ausgezeichnet.
            (WCAG 3.1.2 - AA)
          </li>
          <li>Die Klangmarke auf der Seite &quot;Über uns&quot; ist nur kurz beschrieben. Es gibt keine vollständige Textalternative. (WCAG 1.2.1)</li>
        </ul>

        <h4>Erstellung dieser Erklärung zur Barrierefreiheit</h4>
        <p>Diese Erklärung würde am 06.12.2026 erstellt und wird mit WAVE geprüft.</p>

        <h4>Feedback</h4>
        Falls Sie irgendwelche Fragen, Beschwerden oder Wünschen haben, melden Sie sich bei uns:
        <ul className={styles['list']}>
          <li><Link href="/kontakt">Kontaktformular</Link></li>
          <li>Telefon: +43 664 45678901</li>
          <li>E-Mail: barrierefreiheit@revenkoentertainment.at</li>
        </ul>
        
        <h4>Durchsetzungsverfahren</h4>

        <p>Wenn Sie mit der Antwort von oben genannten Kontakten nicht zufrieden sind, könnten Sie sich an die Österreichische Forschungsförderungsgesellschaft beschwerden.</p>
        <Link href="https://www.digitalbarrierefrei.at/de/beschwerdestelle/kontaktformular-beschwerdestelle">Beschwerdestelle</Link>
      </main>
    </div>
  );
}
