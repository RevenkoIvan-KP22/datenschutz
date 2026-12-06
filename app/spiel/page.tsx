import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css"
import CartButton from "./CartButton";
import BuyGameLink from "../_components/BuyGameLink";

export const metadata: Metadata = {
  title: "Spiel",
};

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Spiel</h1>
        <Image
          alt="Spielposter: Ein Bogenschütze mit leuchtendem Bogen und einem Runenschwert auf dem Rücken steht nachts auf einer Klippe und blickt über einen Fluss auf eine von Fackeln erleuchtete Burgruine unter dem Vollmond."
          src="/spiel_poster.png"
          width={1678}
          height={937}
          unoptimized
          className={styles.poster}
          loading="eager"
        />
        <CartButton />
        <table className={styles.requirements}>
          <caption>Systemanforderungen</caption>
          <thead>
            <tr>
              <th scope="col">Komponente</th>
              <th scope="col">Minimum</th>
              <th scope="col">Empfohlen</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Betriebssystem</th>
              <td>Windows 10 (64-Bit)</td>
              <td>Windows 11 (64-Bit)</td>
            </tr>
            <tr>
              <th scope="row">Prozessor</th>
              <td>AMD Ryzen 5 7600 / Intel Core i5-13600K</td>
              <td>AMD Ryzen 7 7800X3D / Intel Core i7-14700K</td>
            </tr>
            <tr>
              <th scope="row">Arbeitsspeicher</th>
              <td>16 GB</td>
              <td>32 GB</td>
            </tr>
            <tr>
              <th scope="row">Grafikkarte</th>
              <td>Intel Arc B580 (12 GB) / AMD Radeon RX 7600 XT (16 GB)</td>
              <td>NVIDIA GeForce RTX 4070 (12 GB) / AMD Radeon RX 7800 XT (16 GB)</td>
            </tr>
            <tr>
              <th scope="row">Speicherplatz</th>
              <td>50 GB verfügbarer Speicherplatz</td>
              <td>50 GB SSD-Speicherplatz</td>
            </tr>
          </tbody>
        </table>
        <BuyGameLink />
      </main>
    </div>
  );
}
