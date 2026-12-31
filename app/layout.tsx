import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "./lib/site";
import Head from "next/head";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  verification: {
    google: 'oaIRMayhGFEGfuqC-Igai2DNQyBCEqr9uCk5CDvIqt8',
  },

  metadataBase: new URL(siteUrl()),
  title: {
    default: `${SITE_NAME} | Private Offline HTML Editor`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "offline html editor",
    "local html editor",
    "offline text editor",
    "browser html editor",
    "edit html files locally",
    "private html editor",
    "no upload html editor",
    "file system access editor",
    "offline web editor",
    "html editor chrome",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "software",
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl("/"),
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Private Offline HTML Editor`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Private Offline HTML Editor`,
    description: SITE_DESCRIPTION,
  },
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
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Head>
        <meta name="google-site-verification" content="oaIRMayhGFEGfuqC-Igai2DNQyBCEqr9uCk5CDvIqt8" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col" suppressHydrationWarning={true}>{children}</body>
      </html>
    </>
  );
}
