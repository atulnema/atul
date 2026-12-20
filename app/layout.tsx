import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alphastrix Digital | Growth-focused digital agency in Jabalpur",
    template: "%s | Alphastrix Digital",
  },
  description:
    "Alphastrix Digital builds brands that grow. SEO, local SEO, performance marketing, web design, social and AI, with strategy and execution under one roof.",
  openGraph: {
    title: "Alphastrix Digital",
    description: "Growth-focused digital marketing, design and development from Jabalpur.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#061723",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <body className="grain">
        <Providers>
          <Preloader />
          <SmoothScroll />
          <ScrollProgress />
          <Cursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
