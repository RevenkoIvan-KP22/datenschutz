import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <Image
        src="/logo.svg"
        alt="Logo von Revenko Entertainment"
        width={160}
        height={200}
        loading="eager"
        className={styles.logo}
      />
      <h1>Revenko Entertainment GmbH</h1>
      <nav aria-label="Seitenübersicht">
        <ul className={styles.links}>
          <li><Link href="/datenschutz">Datenschutz</Link></li>
          <li><Link href="/lizenz">Lizenz</Link></li>
          <li><Link href="/ueberuns">Über uns</Link></li>
          <li><Link href="/kontakt">Kontakt</Link></li>
          <li><Link href="/impressum">Impressum</Link></li>
        </ul>

        &quot;To serve the light within the shadows&quot;
      </nav>
    </main>
  );
}
