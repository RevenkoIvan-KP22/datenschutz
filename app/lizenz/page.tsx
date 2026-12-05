import type { Metadata } from "next";
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Lizenz",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Lizenz</h1>
      </main>
    </div>
  );
}
