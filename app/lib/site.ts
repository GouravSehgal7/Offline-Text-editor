export const SITE_NAME = "Offline Text Editor";
export const SITE_DESCRIPTION =
  "A free, private offline HTML editor that opens and saves files directly on your device using your browser. No uploads, no accounts, and no server storage.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://offline-text-editor.vercel.app"
).replace(/\/$/, "");

export function siteUrl(path = ""): string {
  return `${SITE_URL}${path ? `/${path.replace(/^\//, "")}` : ""}`;
}
