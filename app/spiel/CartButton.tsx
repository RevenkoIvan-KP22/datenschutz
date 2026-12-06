"use client";

import { useState, useSyncExternalStore } from "react";
import { isGameInCart, setGameInCart, subscribeCart } from "../_components/cart";
import styles from "./page.module.css";

export default function CartButton() {
  const inCart = useSyncExternalStore(subscribeCart, isGameInCart, () => false);
  const [message, setMessage] = useState("");

  function toggle() {
    setGameInCart(!inCart);
    setMessage(inCart ? "Das Spiel wurde aus dem Warenkorb entfernt." : "Das Spiel wurde in den Warenkorb hinzugefügt.");
  }

  return (
    <div className={styles.cart}>
      <button type="button" onClick={toggle}>
        {inCart ? "Aus dem Warenkorb entfernen" : "In den Warenkorb hinzufügen"}
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
