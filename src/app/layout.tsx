import { FloatingWhatsApp } from "./social-links";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./luxury-theme.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meersonsgroupofcompanies.com"),
  applicationName: "Meer Sons Group of Companies",
  openGraph: {
    siteName: "Meer Sons Group of Companies",
    type: "website",
    locale: "en_PK",
    title: "Meer Sons Group of Companies | Real Estate & Construction",
    description: "Real estate, construction, property development and business services in Islamabad and Rawalpindi.",
    images: [{ url: "/logo.jpg", alt: "Meer Sons Group of Companies" }],
  },
  title: "Meer Sons Group of Companies | Real Estate & Construction",
  description: "Meer Sons Group of Companies provides professional real estate, property consultancy, construction, development and e-commerce services in Islamabad and Rawalpindi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<FloatingWhatsApp /></body>
    </html>
  );
}
