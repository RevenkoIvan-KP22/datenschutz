import { CONSENT_COOKIE, STATS_COOKIE } from "./storageKeys";

export type ConsentChoice = "all" | "necessary";

const TWELVE_MONTHS_IN_SECONDS = 60 * 60 * 24 * 365;

const listeners = new Set<() => void>();
let settingsOpen = false;
let returnFocusTo: HTMLElement | null = null;

function readCookie(name: string) {
  const prefix = `${name}=`;
  return document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(prefix))
    ?.slice(prefix.length);
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${value}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${secure}`;
}

function randomId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isBannerVisible() {
  const consent = readCookie(CONSENT_COOKIE);
  return settingsOpen || (consent !== "all" && consent !== "necessary");
}

export function getStatsId() {
  return readCookie(CONSENT_COOKIE) === "all" ? readCookie(STATS_COOKIE) : undefined;
}

export function hasStatisticsConsent() {
  return getStatsId() !== undefined;
}

export function saveConsent(choice: ConsentChoice) {
  writeCookie(CONSENT_COOKIE, choice, TWELVE_MONTHS_IN_SECONDS);

  if (choice === "all") {
    if (!readCookie(STATS_COOKIE)) {
      writeCookie(STATS_COOKIE, randomId(), TWELVE_MONTHS_IN_SECONDS);
    }
  } else {
    writeCookie(STATS_COOKIE, "", 0);
  }

  settingsOpen = false;
  notify();
  returnFocusTo?.focus();
  returnFocusTo = null;
}

export function openConsentSettings(trigger: HTMLElement) {
  returnFocusTo = trigger;
  settingsOpen = true;
  notify();
}
