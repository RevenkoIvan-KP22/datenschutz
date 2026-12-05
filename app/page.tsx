import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <h1>Revenko Entertainment GmbH</h1>
      <nav aria-label="Seitenübersicht">
        <ul className={styles.links}>
          <li><Link href="/datenschutz">Datenschutz</Link></li>
          <li><Link href="/lizenz">Lizenz</Link></li>
          <li><Link href="/ueberuns">Über uns</Link></li>
          <li><Link href="/kontakt">Kontakt</Link></li>
          <li><Link href="/impressum">Impressum</Link></li>
        </ul>
      </nav>
    </main>
  );
}
