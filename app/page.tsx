import Image from "next/image";
import Link from "next/link";
import AnimatedLogo from "./_components/AnimatedLogo";
import BuyGameLink from "./_components/BuyGameLink";
import styles from "./page.module.css";

const IMAGE_SIZES = "(max-width: 63rem) calc(100vw - 3rem), 60rem";

export default function Home() {
  return (
    <main>
      <AnimatedLogo />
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

      <Image
        src="/spiel_poster.png"
        alt="Spielposter: Ein Bogenschütze mit leuchtendem Bogen und einem Runenschwert auf dem Rücken steht nachts auf einer Klippe und blickt über einen Fluss auf eine von Fackeln erleuchtete Burgruine unter dem Vollmond."
        width={1678}
        height={937}
        sizes={IMAGE_SIZES}
        className={styles.picture}
      />
      <Image
        src="/game_images/tavern.png"
        alt="Spielszene: Ein Krieger mit Kapuze und Schwert auf dem Rücken sitzt in einer von Kerzen und einem Kronleuchter beleuchteten Taverne an einem Holztisch."
        width={1672}
        height={941}
        sizes={IMAGE_SIZES}
        className={styles.picture}
      />
      <Image
        src="/game_images/wooden_creature.png"
        alt="Spielszene: Ein Krieger mit leuchtendem Runenschwert versteckt sich nachts im Wald hinter einem Baum und beobachtet eine riesige Kreatur aus Holz und Stein mit blau leuchtenden Augen."
        width={1672}
        height={941}
        sizes={IMAGE_SIZES}
        className={styles.picture}
      />
      <Image
        src="/game_images/roman_helmet.png"
        alt="Spielszene: Ein Krieger hält in einem dunklen Raum mit Schatztruhe und Marmorbüste einen römischen Helm mit rotem Kamm in den Händen."
        width={1672}
        height={941}
        sizes={IMAGE_SIZES}
        className={styles.picture}
      />
      <BuyGameLink />
    </main>
  );
}
