import { CART_STORAGE_KEY, CONSENT_COOKIE, STATS_COOKIE } from "./storageKeys";
import styles from "./CookieTable.module.css";

const ENTRIES = [
  {
    name: CONSENT_COOKIE,
    type: "Cookie",
    purpose: "Speichert Ihre Auswahl im Cookie-Banner",
    duration: "12 Monate",
    category: "Technisch notwendig",
    setWhen: "Wenn Sie einen Button im Banner anklicken",
  },
  {
    name: CART_STORAGE_KEY,
    type: "sessionStorage",
    purpose: "Inhalte des Warenkorbs",
    duration: "Bis der Tab geschlossen wird",
    category: "Technisch notwendig",
    setWhen: "Wenn das Spiel in den Warenkorb hinzugefügt wird",
  },
  {
    name: STATS_COOKIE,
    type: "Cookie",
    purpose: "Analyse von Dauer und Häufigkeit des Besuchs der Web-Seite",
    duration: "12 Monate",
    category: "Sitzunganalyze",
    setWhen: "Nur nach \"Akzeptieren\"",
  },
];

export default function CookieTable() {
  return (
    <div className={styles.wrapper} role="region" aria-label="Tabelle: Cookies und Speicher" tabIndex={0}>
      <table className={styles.table}>
        <caption>Cookies und lokaler Speicher</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Art</th>
            <th scope="col">Zweck</th>
            <th scope="col">Speicherdauer</th>
            <th scope="col">Kategorie</th>
            <th scope="col">Wird gesetzt</th>
          </tr>
        </thead>
        <tbody>
          {ENTRIES.map((entry) => (
            <tr key={entry.name}>
              <th scope="row">{entry.name}</th>
              <td>{entry.type}</td>
              <td>{entry.purpose}</td>
              <td>{entry.duration}</td>
              <td>{entry.category}</td>
              <td>{entry.setWhen}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
