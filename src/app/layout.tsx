import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/lib/lenis-provider";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/sections.css";
import "@/styles/animations.css";
import "@/styles/responsive.css";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Rouse Agency",
    template: "%s - Rouse Agency",
  },
  description: "Digital agency - Od koncepcji po wdrożenie tworzymy spójne doświadczenia cyfrowe.",
  openGraph: {
    title: "Rouse Agency",
    description: "Digital agency",
    images: ["https://framerusercontent.com/images/XBTxjLrizez8vNfysBPQAqmr7K0.png"],
  },
  icons: {
    icon: "https://framerusercontent.com/images/PUmsf6Rz2XpIrZSKjK4KWsaiKI.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={dmSans.variable}>
      <body>
        <LenisProvider>
          <Navbar />
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
