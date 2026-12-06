import { CART_STORAGE_KEY } from "./storageKeys";

export const GAME = {
  id: "spiel",
  name: "Spiel (Vollversion, digitaler Download)",
  price: "60,00 €",
  vat: "10,00 €",
};

const listeners = new Set<() => void>();

export function subscribeCart(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isGameInCart() {
  return sessionStorage.getItem(CART_STORAGE_KEY) !== null;
}

export function setGameInCart(inCart: boolean) {
  if (inCart) {
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ product: GAME.id, quantity: 1 }]));
  } else {
    sessionStorage.removeItem(CART_STORAGE_KEY);
  }
  listeners.forEach((listener) => listener());
}
