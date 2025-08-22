import type React from "react"
import type { Metadata } from "next/server"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "AffiliateHub - Find the Best Products",
  description: "Discover amazing products with detailed reviews and the best deals from trusted retailers.",
  generator: "v0.app",
  keywords: ["affiliate", "products", "reviews", "deals", "shopping", "best prices"],
  authors: [{ name: "AffiliateHub" }],
  creator: "AffiliateHub",
  publisher: "AffiliateHub",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: "AffiliateHub",
    title: "AffiliateHub - Find the Best Products",
    description: "Discover amazing products with detailed reviews and the best deals from trusted retailers.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AffiliateHub - Find the Best Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AffiliateHub - Find the Best Products",
    description: "Discover amazing products with detailed reviews and the best deals from trusted retailers.",
    creator: "@affiliatehub",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${dmSans.style.fontFamily};
  --font-sans: ${dmSans.variable};
}
        `}</style>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Performance hints */}
        <meta name="theme-color" content="#6366f1" />
        <meta name="color-scheme" content="light" />
      </head>
      <body className={dmSans.className}>{children}</body>
    </html>
  )
}
