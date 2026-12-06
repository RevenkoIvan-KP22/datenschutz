import type { Metadata } from "next";
import Checkout from "./Checkout";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Warenkorb",
};

export default function Warenkorb() {
  return (
    <main>
      <h1>Warenkorb</h1>
      <p className={styles.notice}>Demo-Shop – es findet keine echte Zahlung statt.</p>
      <Checkout />
    </main>
  );
}
