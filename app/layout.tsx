import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ description: siteConfig.description, path: "/" }),
  // Each page sets its own. A default here would mark unknown pages as home.
  alternates: undefined,
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <div className="frame">
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
