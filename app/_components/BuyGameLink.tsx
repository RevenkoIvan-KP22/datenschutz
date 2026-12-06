"use client";

import Link from "next/link";
import { setGameInCart } from "./cart";
import buttonStyles from "./button.module.css";

export default function BuyGameLink() {
  return (
    <Link href="/warenkorb" className={buttonStyles.primary} onClick={() => setGameInCart(true)}>
      Spiel kaufen
    </Link>
  );
}
