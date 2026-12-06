"use client";

import { useLayoutEffect, useState, useSyncExternalStore, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import FieldError from "../_components/FieldError";
import { GAME, isGameInCart, setGameInCart, subscribeCart } from "../_components/cart";
import { textValue, useFormErrors, validateEmail, type FormErrors } from "../_components/formValidation";
import buttonStyles from "../_components/button.module.css";
import formStyles from "../_components/form.module.css";
import styles from "./page.module.css";

type CheckoutField = "vorname" | "nachname" | "email";

type Order = {
  number: string;
  licenseKey: string;
  name: string;
  email: string;
};

const CHECKOUT_FIELDS: CheckoutField[] = ["vorname", "nachname", "email"];
const DIGITS = "0123456789";
const KEY_CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function validate(data: FormData): FormErrors<CheckoutField> {
  return {
    vorname: textValue(data, "vorname") ? undefined : "Bitte geben Sie Ihren Vornamen ein.",
    nachname: textValue(data, "nachname") ? undefined : "Bitte geben Sie Ihren Nachnamen ein.",
    email: validateEmail(textValue(data, "email")),
  };
}

function randomString(characters: string, length: number) {
  return Array.from(
    crypto.getRandomValues(new Uint32Array(length)),
    (value) => characters[value % characters.length],
  ).join("");
}

function createOrder(data: FormData): Order {
  return {
    number: `RE-${randomString(DIGITS, 8)}`,
    licenseKey: Array.from({ length: 4 }, () => randomString(KEY_CHARACTERS, 4)).join("-"),
    name: `${textValue(data, "vorname")} ${textValue(data, "nachname")}`,
    email: textValue(data, "email"),
  };
}

export default function Checkout() {
  const inCart = useSyncExternalStore<boolean | null>(subscribeCart, isGameInCart, () => null);
  const [order, setOrder] = useState<Order | null>(null);
  const { errors, errorProps, revalidate, validateForm } = useFormErrors(CHECKOUT_FIELDS, validate);

  useLayoutEffect(() => {
    return () => {
      setOrder(null);
    };
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateForm(form)) return;

    const newOrder = createOrder(new FormData(form));
    flushSync(() => {
      setOrder(newOrder);
      setGameInCart(false);
    });
    document.getElementById("bestaetigung-titel")?.focus();
  }

  if (inCart === null) return null;

  if (order && !inCart) return <Confirmation order={order} />;

  if (!inCart) {
    return (
      <>
        <p>Ihr Warenkorb ist leer.</p>
        <p><Link href="/spiel">Zum Spiel</Link></p>
      </>
    );
  }

  return (
    <>
      <h2>Ihre Bestellung</h2>
      <table className={styles.summary}>
        <thead>
          <tr>
            <th scope="col">Produkt</th>
            <th scope="col">Menge</th>
            <th scope="col">Preis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{GAME.name}</td>
            <td>1</td>
            <td>{GAME.price}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2}>Gesamtpreis inkl. 20 % USt. ({GAME.vat})</th>
            <td>{GAME.price}</td>
          </tr>
        </tfoot>
      </table>
      <p>Lieferung als digitaler Download, es fallen keine Versandkosten an.</p>

      <h2>Ihre Daten</h2>
      <form className={formStyles.form} onSubmit={handleSubmit} noValidate aria-label="Bestellformular">
        <p>Felder mit * sind Pflichtfelder.</p>

        <div className={formStyles.field}>
          <label htmlFor="vorname">Vorname <span aria-hidden="true">*</span></label>
          <input
            id="vorname"
            name="vorname"
            type="text"
            autoComplete="given-name"
            required
            onBlur={revalidate}
            {...errorProps("vorname")}
          />
          <FieldError id="vorname-fehler" message={errors.vorname} />
        </div>

        <div className={formStyles.field}>
          <label htmlFor="nachname">Nachname <span aria-hidden="true">*</span></label>
          <input
            id="nachname"
            name="nachname"
            type="text"
            autoComplete="family-name"
            required
            onBlur={revalidate}
            {...errorProps("nachname")}
          />
          <FieldError id="nachname-fehler" message={errors.nachname} />
        </div>

        <div className={formStyles.field}>
          <label htmlFor="email">E-Mail <span aria-hidden="true">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            onBlur={revalidate}
            {...errorProps("email")}
          />
          <FieldError id="email-fehler" message={errors.email} />
        </div>

        <p>
          Wir verarbeiten Ihre Daten, um Ihre Bestellung abzuwickeln. Mehr dazu in der{" "}
          <Link href="/datenschutz">Datenschutzerklärung</Link>. Es gelten unsere{" "}
          <Link href="/lizenz">Lizenzbedingungen</Link>.
        </p>

        <p><strong>Gesamtpreis: {GAME.price}</strong> (inkl. 20 % USt.)</p>

        <button type="submit" className={buttonStyles.primary}>Zahlungspflichtig bestellen</button>
      </form>
    </>
  );
}

function Confirmation({ order }: { order: Order }) {
  const [downloadMessage, setDownloadMessage] = useState("");

  return (
    <>
      <h2 id="bestaetigung-titel" tabIndex={-1}>Vielen Dank für Ihre Bestellung</h2>
      <p>Ihre Zahlung war erfolgreich (Demo).</p>
      <dl className={styles.details}>
        <dt>Bestellnummer</dt>
        <dd>{order.number}</dd>
        <dt>Produkt</dt>
        <dd>{GAME.name}</dd>
        <dt>Gesamtpreis</dt>
        <dd>{GAME.price} (inkl. 20 % USt.)</dd>
        <dt>Name</dt>
        <dd>{order.name}</dd>
        <dt>E-Mail</dt>
        <dd>{order.email}</dd>
        <dt>Lizenzschlüssel</dt>
        <dd><code>{order.licenseKey}</code></dd>
      </dl>
      <p>
        Wir haben Ihnen den Download-Link und den Lizenzschlüssel per E-Mail an {order.email} gesendet.
      </p>
      <button
        type="button"
        className={buttonStyles.primary}
        onClick={() => setDownloadMessage("Es gibt keine Datei zum Herunterladen.")}
      >
        Download
      </button>
      <p role="status">{downloadMessage}</p>
    </>
  );
}
