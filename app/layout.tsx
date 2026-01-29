import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import Navigation from "@/components/navbar";
import Footer from "@/components/Footer";
import { Providers } from "@/components/providers";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

import "./globals.css";
import FacebookPixel from "@/components/analytics/fb-pixel";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Advantage Labs - Your AI Advantage",
  description:
    "Advantage Labs helps businesses leverage AI to grow revenue, reduce expenses, and make data-based decisions.",
  other: {
    otto: "uuid=465b1b01-d883-49f4-afb5-6af6a1550996; type=cloudflare; enabled=true;",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <GoogleTagManager gtmId="GTM-W3D5B5HL" />

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased `}
      >
        <Providers>
          <Navigation />
          {children}
          <Footer />
          <Script
            src="https://widgets.leadconnectorhq.com/loader.js"
            data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
            data-widget-id="68fc5e2adea5c75e16144879"
            strategy="lazyOnload"
          />
        </Providers>
        <FacebookPixel />
      </body>
      <GoogleAnalytics gaId="G-EDYN96W1B1" />
    </html>
  );
}
