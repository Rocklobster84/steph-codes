import type { Metadata } from "next";
import { Roboto_Mono, Figtree } from "next/font/google";
import "./globals.css";
import "easymde/dist/easymde.min.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/footer-elements/Footer"
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Stephanie Thompson, Web Application Engineer",
  description: "Steph Codes is the portfolio website for Stephanie Thompson.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${robotoMono.variable} ${figtree.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
      <GoogleTagManager gtmId="GTM-TLCX6LQN"/>
      <GoogleAnalytics gaId="G-7LV20PFXZM" />
    </html>
  );
}
