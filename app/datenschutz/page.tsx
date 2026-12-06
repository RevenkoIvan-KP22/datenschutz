import type { Metadata } from "next";
import styles from "./page.module.css"
import CookieTable from "../_components/CookieTable";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Datenschutz</h1>
        <p>Stand: 06.12.2026</p>

        <h4>1. Verantwortlicher</h4>
        <p>Revenko Entertainment GmbH, Revenko-Gasse 17, 1010 Wien, Österreich</p>
        <p>E-Mail: datenschutz@revenkoentertainment.at; Telefonnummer: +43 664 01234567</p>

        <h4>2. Welche Daten werden bei uns verarbeitet?</h4>
        <ol className={styles['list']}>
          <li>Kontaktdaten: E-Mail-Adresse</li>
          <li>Identifikationsdaten: Vorname, Nachname</li>
          <li>Technische daten: IP-Adresse, Betriebssystem, User-Agent</li>
          <li>Inhalt Ihrer Nachricht vom Kontaktformular</li>
          <li>Vertragsdaten: Spiel, Lizenzschlüssel, Bestellnummer, Rechnung</li>
        </ol>

        <h4>3. Zweck der Verarbeitung</h4>
        <h6>Kontaktdaten: E-Mail-Adresse</h6>
        <p>Wir verarbeiten Ihre E-Mail-Adresse, um den Lizenzschlüssel des Spiels an Ihnen schicken zu können. 
          Wir schicken diese E-Mail-Adresse auch an dem Zahlungsdienstleister.</p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h6>Identifikationsdaten: Vorname, Nachname</h6>
        <p>Die Vorname und Nachname aus dem Kontaktformular sind optional. Wir verarbeiten Ihre Vorname und Nachname, um Sie höflich
          kontaktieren zu können. Die Vorname und Nachname während der Bestellung des Spieles brauchen wir, damit wir diese Daten an 
          dem Zahlungsdienstleister schicken können.</p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h6>Technische daten: IP-Adresse, Betriebssystem, User-Agent</h6>
        <p>Um die Sicherheitsmaßnahmen der Web-Seite implementieren zu können, brauchen wir Ihre IP-Adresse, Betriebssystem und User-Agent.
          Diese Daten erlauben uns, die DDoS-Angriffe zu mitigieren und die Ratenbegrenzung der Web-Seite einzubauen. 
        </p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h6>Inhalt Ihrer Nachricht vom Kontaktformular</h6>
        <p>Wir verarbeiten Ihre Nachricht vom Kontaktformular, um Ihr Anliegen erfüllen zu können. </p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h6>Vertragsdaten: Spiel, Lizenzschlüssel, Bestellnummer, Rechnung</h6>
        <p>Wir verarbeiten diese Daten, um den Kauf abschließen zu können und das Herunterlade-Link und den Lizenzschlüssel des Spiels 
          schicken zu können. </p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h4>4. Cookies</h4>
        <p>Unsere Web-Seite verwendet technische Cookies. Es gibt auch die Statistik-Cookies, die nur nach Ihrem Einwilligung verwendet werden dürfen.</p>
        <CookieTable />

        <h4>5. Hosting</h4>
        <p>Unsere Web-Seite wird bei einem externem Dienstleister gehostet. </p>
        <p>Hoster: Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA</p>
        <p>Server-Standort: Deutschland</p>
        <p>Wir schicken keine Daten an Drittländern.</p>

        <h4>6. Zahlung</h4>
        <p>
          Während des Kaufs des Spieles sollen Sie Ihre Zahlungsdaten bei unserem Zahlungsdienstleister eingeben. 
          Wir schicken an Zahlungsdienstleister Ihre E-Mail-Adresse, Vorname, Nachname und Betrag. Wir erhalten Zuruck das Zahlungsstatus und Transaktion-ID.
          Der Zahlungsdienstleister ist für die Verarbeitung Ihrer Zahlungsdaten verantwortlich. 
        </p>
        <p>Wir sind gemäß Art. 6 Abs. 1 DSGVO berechtigt, diese Daten zu verarbeiten.</p>

        <h4>7. Ihre Rechte</h4>
        <ul className={styles['list']}>
          <li>Gemäß Art. 15 DSGVO haben Sie Recht auf Auskunft.</li>
          <li>Gemäß Art. 16 DSGVO haben Sie Recht auf Berichtigung.</li>
          <li>Gemäß Art. 17 DSGVO haben Sie Recht auf Löschung / Vergessenswerden.</li>
          <li>Gemäß Art. 18 DSGVO haben Sie Recht auf Einschränkung der Verarbeitung.</li>
          <li>Gemäß Art. 20 DSGVO haben Sie Recht auf Datenübertragbarkeit.</li>
          <li>Gemäß Art. 21 DSGVO haben Sie Recht auf Widerspruch.</li>
        </ul>
      </main>
    </div>
  );
}
