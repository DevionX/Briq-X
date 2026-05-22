import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GridCanvas from "@/components/GridCanvas";

export const metadata: Metadata = {
  title: { default: "BriqX | the Developer Proptech Incubation Center", template: "%s | BriqX" },
  description: "India's first developer-native Proptech incubator. BriqX by the Developer gives founders a real customer, a real site, and a real revenue path from day one.",
  keywords: ["proptech", "incubator", "the Developer", "real estate tech", "startup", "India", "BriqX"],
  authors: [{ name: "the Developer" }],
  openGraph: {
    title: "BriqX | the Developer Proptech Incubation Center",
    description: "India's first developer-native Proptech incubator powered by the Developer's live real estate portfolio.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    title: 'BriqX',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <GridCanvas />
        <Navbar />
        <main style={{ paddingTop: "var(--nav-h)" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
