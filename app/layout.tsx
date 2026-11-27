import type { Metadata } from "next";
import { Fraunces, Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { PageTransition } from "@/components/layout/PageTransition";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.clophy.com"),
  title: {
    default:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    template: "%s | Clophy",
  },
  description:
    "Clophy builds done-for-you systems that turn applications into booked, qualified sales calls for coaches and consultants selling high-ticket offers. Start with a free pipeline assessment and report.",
  openGraph: {
    title:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description:
      "Clophy builds done-for-you systems that turn applications into booked, qualified sales calls for coaches and consultants selling high-ticket offers. Start with a free pipeline assessment and report.",
    url: "https://www.clophy.com",
    siteName: "Clophy",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Clophy | Lead-to-Call Systems for High-Ticket Coaches and Consultants",
    description:
      "Clophy builds done-for-you systems that turn applications into booked, qualified sales calls for coaches and consultants selling high-ticket offers. Start with a free pipeline assessment and report.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${inter.variable} ${interTight.variable}`}
    >
      <body className="bg-cream text-body font-sans antialiased">
        <LoadingScreen />
        <Navbar />
        <PageTransition>
          <main id="main" className="min-h-screen">
            {children}
          </main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
