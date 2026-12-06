import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import CookieBanner, { CookieSettingsButton } from "./_components/CookieBanner";
import VisitStatistics from "./_components/VisitStatistics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Revenko Entertainment",
    default: "Revenko Entertainment",
  },
  description:
    "Revenko Entertainment GmbH aus Wien entwickelt ein Open-World-Action-Rollenspiel mit Fantasy-Elementen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={geistSans.variable}>
      <body>
        <CookieBanner />
        <VisitStatistics />
        {children}
        <footer>
          <nav aria-label="Fußzeile">
            <ul>
              <li><Link href="/">Startseite</Link></li>
              <li><Link href="/datenschutz">Datenschutz</Link></li>
              <li><Link href="/lizenz">Lizenz</Link></li>
              <li><Link href="/ueberuns">Über uns</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/impressum">Impressum</Link></li>
              <li><Link href="/barrierefreiheit">Barrierefreiheitserklärung</Link></li>
              <li><Link href="/spiel">Spiel</Link></li>
              <li><Link href="/warenkorb">Warenkorb</Link></li>
              <li><CookieSettingsButton /></li>
            </ul>
          </nav>
        </footer>
      </body>
    </html>
  );
}
