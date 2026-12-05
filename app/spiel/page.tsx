import Image from "next/image";
import styles from "./page.module.css"

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Spiel</h1>
        <Image
          alt="The game poster."
          src="/spiel_poster.png"
          width={1678}
          height={937}
          unoptimized
          className={styles.poster}
          loading="eager"
        />
      </main>
    </div>
  );
}
