import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Revenko Entertainment GmbH</h1>
        <Link href="/datenschutz">Datenschutz</Link>
        <Link href="/lizenz">Lizenz</Link>
        <Link href="/ueberuns">About us</Link>
        <Link href="/kontakt">Kontakt</Link>
        <Link href="/impressum">Impressum</Link>
      </main>
    </div>
  );
}
