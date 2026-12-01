import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Managed Cybersecurity & Ransomware Protection in South Africa | Avenlume",
    template: "%s | Avenlume",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Managed Cybersecurity & Ransomware Protection in South Africa | Avenlume",
    description: site.description,
    url: "/",
    siteName: "Avenlume",
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Managed Cybersecurity & Ransomware Protection in South Africa | Avenlume",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1324",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
