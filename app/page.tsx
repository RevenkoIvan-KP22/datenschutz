import Image from "next/image";
import AnimatedLogo from "./_components/AnimatedLogo";
import BuyGameLink from "./_components/BuyGameLink";
import styles from "./page.module.css";

const IMAGE_SIZES = "(max-width: 63rem) calc(100vw - 3rem), 60rem";

const PICTURES = [
  {
    src: "/spiel_poster.png",
    width: 1678,
    height: 937,
    alt: "Spielposter: Ein Bogenschütze mit leuchtendem Bogen und einem Runenschwert auf dem Rücken steht nachts auf einer Klippe und blickt über einen Fluss auf eine von Fackeln erleuchtete Burgruine unter dem Vollmond.",
    slogan:
      "Tauche ein in die Fantasy-Welt des Mittelalters, in der Konan, die Kriegerin aus Rimelia, versucht, den Geist des untergegangenen Königreichs wieder zu erwecken, um sich gegen die Unterdrückung durch König Luther IV. zu wehren, nachdem Rimelia den Krieg verloren hat!",
  },
  {
    src: "/game_images/tavern.png",
    width: 1672,
    height: 941,
    alt: "Spielszene: Ein Krieger mit Kapuze und Schwert auf dem Rücken sitzt in einer von Kerzen und einem Kronleuchter beleuchteten Taverne an einem Holztisch.",
    slogan:
      "Erwecke den Geist der gefallenen Rimelia! Gründe die Rebellion und befreie das Land deiner Vorfahren!",
  },
  {
    src: "/game_images/wooden_creature.png",
    width: 1672,
    height: 941,
    alt: "Spielszene: Ein Krieger mit leuchtendem Runenschwert versteckt sich nachts im Wald hinter einem Baum und beobachtet eine riesige Kreatur aus Holz und Stein mit blau leuchtenden Augen.",
    slogan:
      "Kämpfe gegen Fabelwesen, um Boni zu erhalten, deinen Charakter weiterzuentwickeln und mehr über die mythische Atmosphäre zu erfahren!",
  },
  {
    src: "/game_images/roman_helmet.png",
    width: 1672,
    height: 941,
    alt: "Spielszene: Ein Krieger hält in einem dunklen Raum mit Schatztruhe und Marmorbüste einen römischen Helm mit rotem Kamm in den Händen.",
    slogan:
      "Erkunde die Karte, um verschiedene Quests und Orte zu entdecken, an denen unterschiedliche mittelalterliche und mythische Waffen und Rüstungen versteckt sind!",
  },
];

export default function Home() {
  return (
    <main>
      <h1>Revenko Entertainment GmbH</h1>
      <p className={styles.slogan}>&quot;To serve the light within the shadows&quot;</p>
      <audio
        controls
        src="/sound/cinematic-epic-take-1.mp3"
        aria-label="Klangmarke von Revenko Entertainment"
        className={styles.audio}
      />
      <AnimatedLogo />
      <h2>Das Schwerste Stunde</h2>

      {PICTURES.map((picture) => (
        <figure key={picture.src} className={styles.figure}>
          <Image
            src={picture.src}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            sizes={IMAGE_SIZES}
            className={styles.picture}
          />
          <figcaption className={styles.caption}>
            <p className={styles.credit}>Wird mit Chat GPT generiert.</p>
            <p>{picture.slogan}</p>
          </figcaption>
        </figure>
      ))}

      <BuyGameLink />
    </main>
  );
}
