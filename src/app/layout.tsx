import type { Metadata } from "next";
import { Jost, Public_Sans } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "3R Massfin",
  description:
    "Deburring, polishing, washing and drying machines made in Thane. Send sample parts for a free trial.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} ${publicSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
