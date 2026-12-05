"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import CookieTable from "./CookieTable";
import {
  isBannerVisible,
  openConsentSettings,
  saveConsent,
  subscribe,
} from "./consent";
import styles from "./CookieBanner.module.css";

const BANNER_ID = "cookie-banner";

export default function CookieBanner() {
  const visible = useSyncExternalStore(subscribe, isBannerVisible, () => false);

  if (!visible) return null;

  return (
    <section
      id={BANNER_ID}
      className={styles.banner}
      aria-labelledby="cookie-banner-titel"
      tabIndex={-1}
    >
      <div className={styles.inner}>
        <h2 id="cookie-banner-titel">Cookies</h2>
        <p>
          Wir verwenden technisch notwendige Cookies. Ein Statistik-Cookie setzen wir nur, wenn Sie
          &quot;Akzeptieren&quot; wählen. Mehr dazu in unserer <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <details className={styles.details}>
          <summary>Details zu Cookies und Speicher</summary>
          <CookieTable />
        </details>
        <div className={styles.actions}>
          <button type="button" onClick={() => saveConsent("necessary")}>Ablehnen</button>
          <button type="button" onClick={() => saveConsent("all")}>Akzeptieren</button>
        </div>
      </div>
    </section>
  );
}

export function CookieSettingsButton() {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const trigger = event.currentTarget;
    flushSync(() => openConsentSettings(trigger));
    document.getElementById(BANNER_ID)?.focus();
  }

  return (
    <button type="button" className={styles.settingsButton} onClick={handleClick}>
      Cookie-Einstellungen
    </button>
  );
}
