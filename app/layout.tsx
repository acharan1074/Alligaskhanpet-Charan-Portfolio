import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Alligaskhanpetcharan Portfolio",
  description: "Alligaskhanpetcharan's personal portfolio website",
  generator: "v0.dev",
  keywords:
    "Alligaskhanpetcharan, AI Full Stack Developer, Machine Learning, Web Development, Portfolio, React, Python, JavaScript",
  authors: [{ name: "Alligaskhanpetcharan" }],
  creator: "Alligaskhanpetcharan",
  publisher: "Alligaskhanpetcharan",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://alligaskhanpetcharan-portfolio.vercel.app"),
  alternates: {
    canonical: "/",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: "cover",
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark light",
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
    url: "https://alligaskhanpetcharan-portfolio.vercel.app",
    title: "Alligaskhanpetcharan Portfolio",
    description:
      "AI Full Stack Developer specializing in Machine Learning, Web Development, and innovative tech solutions",
    siteName: "Alligaskhanpetcharan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alligaskhanpetcharan Portfolio",
    description:
      "AI Full Stack Developer specializing in Machine Learning, Web Development, and innovative tech solutions",
    creator: "@alligaskhanpetcharan",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Alligaskhanpetcharan Portfolio",
  },
  applicationName: "Alligaskhanpetcharan Portfolio",
  referrer: "origin-when-cross-origin",
  category: "technology",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Mobile-specific meta tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Alligaskhanpetcharan" />
        <meta name="application-name" content="Alligaskhanpetcharan Portfolio" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000000" />

        {/* Prevent automatic detection and formatting of possible phone numbers */}
        <meta name="format-detection" content="telephone=no, date=no, email=no, address=no" />

        {/* iOS Safari specific */}
        <meta name="apple-touch-fullscreen" content="yes" />
        <meta name="apple-mobile-web-app-orientations" content="portrait-any" />

        {/* Android Chrome specific */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-status-bar-style" content="black-translucent" />

        {/* Prevent zoom on input focus (iOS) */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes, viewport-fit=cover"
        />

        {/* Preconnect to external domains for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch for better performance */}
        <link rel="dns-prefetch" href="//vercel.app" />

        <style>{`
/* Mobile-specific optimizations */
body {
  /* Prevent horizontal scroll on mobile */
  overflow-x: hidden;
  /* Better touch scrolling on iOS */
  -webkit-overflow-scrolling: touch;
  /* Prevent text selection on mobile for better UX */
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

/* Allow text selection for content areas */
p, h1, h2, h3, h4, h5, h6, span, div[class*="text"], input, textarea {
  -webkit-user-select: text;
  -moz-user-select: text;
  -ms-user-select: text;
  user-select: text;
}

/* Improve button touch targets on mobile */
button, a, input, textarea {
  /* Minimum touch target size */
  min-height: 44px;
  /* Better touch response */
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
  touch-action: manipulation;
}

/* Remove iOS input styling */
input, textarea, select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  border-radius: 0;
}

/* Prevent zoom on input focus for iOS */
@media screen and (max-width: 768px) {
  input, textarea, select {
    font-size: 16px !important;
  }
}

/* Better focus indicators for accessibility */
*:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
        `}</style>
      </head>
      <body className={geistSans.className}>{children}</body>
    </html>
  )
}
