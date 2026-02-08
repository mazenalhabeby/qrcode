import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "QR Code Studio - Free QR Code Generator with Logo & Custom Styles",
  description: "Create beautiful, print-ready QR codes with custom styles, colors, and logos. Free online QR code generator with live preview. Download as SVG or PNG for web and print. No signup required.",
  keywords: ["QR code generator", "QR code with logo", "custom QR code", "free QR code maker", "print QR code", "SVG QR code", "PNG QR code", "styled QR code"],
  authors: [{ name: "QR Code Studio" }],
  creator: "QR Code Studio",
  publisher: "QR Code Studio",
  robots: "index, follow",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "QR Code Studio - Free QR Code Generator",
    description: "Create beautiful QR codes with custom styles, colors, and logos. Free online generator with live preview. Download as SVG or PNG.",
    siteName: "QR Code Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Code Studio - Free QR Code Generator",
    description: "Create beautiful QR codes with custom styles, colors, and logos. Free online generator with live preview.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
