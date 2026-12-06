import type { Metadata } from "next";
import styles from "./page.module.css"
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Impressum</h1>

        <h4>Firmawortlaut</h4>
        <p>Revenko Entertainment GmbH</p>

        <h4>Unternehmensgegenstand</h4>
        <p>Entwicklung von Computerspielen</p>

        <h4>UID-Nummer</h4>
        <p>ATU98765432</p>

        <h4>Firmenbuchnummer</h4>
        <p>987654a</p>
        
        <h4>Firmenbuchgericht</h4>
        <p>Handelsgericht Wien</p>

        <h4>Firmensitz</h4>
        <p>1010 Wien</p>

        <h4>Volle geografische Anschrift</h4>
        <p>Revenko-Gasse 17, 1010 Wien, Österreich</p>

        <h4>Kontaktdaten (Tel, E-Mail) </h4>
        <p>Telefon: +43 664 01234567</p>
        <p>E-Mail-Adresse: info@revenkoentertainment.at</p>

        <h4>Mitgliedschaften bei der Wirtschaftskammerorganisation</h4>
        <p>Mitglied der WKÖ, Wirtschaftskammer Wien, Fachgruppe UBIT</p>

        <h4>Anwendbare Rechtsvorschriften und Zugang dazu</h4>
        <p>Berufsrecht:</p>
        <p>
          <Link href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517">Gewerbeordnung:</Link>
          <Link href="https://ris.bka.gv.at">www.ris.bka.gv.at</Link>
        </p>

        <h4>Aufsichtsbehörde/Gewerbebehörde</h4>
        <p>Magistratisches Bezirksamt für den 1. und 8. Bezirk</p>

        <h4>Berufsbezeichnung</h4>
        <p>Entwickler von Computerspielen</p>

        <h4>Verleihungsstaat</h4>
        <p>Nicht zutreffend</p>
      </main>
    </div>
  );
}
