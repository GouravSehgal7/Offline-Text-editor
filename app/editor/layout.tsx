import type { Metadata } from "next";
import {
  EDITOR_DESCRIPTION,
  EDITOR_TITLE,
  SITE_NAME,
  siteUrl,
} from "../lib/site";

export const metadata: Metadata = {
  title: EDITOR_TITLE,
  description: EDITOR_DESCRIPTION,
  alternates: {
    canonical: siteUrl("/editor"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: EDITOR_TITLE,
    description: EDITOR_DESCRIPTION,
    url: siteUrl("/editor"),
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Writepad — free online notepad for everyday writing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: EDITOR_TITLE,
    description: EDITOR_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function EditorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
