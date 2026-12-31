import type { Metadata } from "next";
import { siteUrl } from "../lib/site";

const EDITOR_TITLE = "Open the Offline HTML Editor";
const EDITOR_DESCRIPTION =
  "Launch the browser-based offline HTML editor and save files directly to a local folder on your device, with no uploads or accounts.";

export const metadata: Metadata = {
  title: EDITOR_TITLE,
  description: EDITOR_DESCRIPTION,
  alternates: {
    canonical: siteUrl("/editor"),
  },
  openGraph: {
    title: EDITOR_TITLE,
    description: EDITOR_DESCRIPTION,
    url: siteUrl("/editor"),
  },
  twitter: {
    title: EDITOR_TITLE,
    description: EDITOR_DESCRIPTION,
  },
};

export default function EditorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
