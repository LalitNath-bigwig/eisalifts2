import type { Metadata, Viewport } from "next";
import { Doto, Gilda_Display, Instrument_Sans } from "next/font/google";
import "./globals.css";

const gilda = Gilda_Display({
  variable: "--font-gilda",
  weight: "400",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const doto = Doto({
  variable: "--font-doto",
  weight: ["700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EISA Lifts | Passenger, Home, Hospital & Goods Lifts in India",
  description:
    "EISA Lifts designs, manufactures and installs passenger, home, hospital, MRL and goods lifts in Noida, India. IS and EN81 safety, VVVF drives and single-wire technology.",
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${gilda.variable} ${instrument.variable} ${doto.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
