"use client";

import { useState, useSyncExternalStore } from "react";
import { CART_STORAGE_KEY } from "../_components/storageKeys";
import styles from "./page.module.css";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isInCart() {
  return sessionStorage.getItem(CART_STORAGE_KEY) !== null;
}

function setInCart(inCart: boolean) {
  if (inCart) {
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ product: "spiel", quantity: 1 }]));
  } else {
    sessionStorage.removeItem(CART_STORAGE_KEY);
  }
  listeners.forEach((listener) => listener());
}

export default function CartButton() {
  const inCart = useSyncExternalStore(subscribe, isInCart, () => false);
  const [message, setMessage] = useState("");

  function toggle() {
    setInCart(!inCart);
    setMessage(inCart ? "Das Spiel wurde aus dem Warenkorb entfernt." : "Das Spiel wurde in den Warenkorb gelegt.");
  }

  return (
    <div className={styles.cart}>
      <button type="button" onClick={toggle}>
        {inCart ? "Aus dem Warenkorb entfernen" : "In den Warenkorb legen"}
      </button>
      <p role="status">{message}</p>
    </div>
  );
}
