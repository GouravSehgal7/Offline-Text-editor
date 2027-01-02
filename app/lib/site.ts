export const SITE_NAME = "Writepad";
export const SITE_TAGLINE = "Free Online Notepad";

export const HOME_TITLE_BASE = "Free Online Notepad – Local Writing Pad for Everyday Text";
export const HOME_TITLE = `${HOME_TITLE_BASE} | ${SITE_NAME}`;
export const HOME_DESCRIPTION =
  "Write, edit and format everyday text directly in your browser. A free, private writing pad with local folder and .html file support and no account required.";

export const EDITOR_TITLE_BASE = "Open the Free Online Notepad";
export const EDITOR_TITLE = `${EDITOR_TITLE_BASE} | ${SITE_NAME}`;
export const EDITOR_DESCRIPTION =
  "Launch Writepad, a free browser-based writing pad for everyday text. Edit formatted documents and save .html files directly to a local folder on your device, with no uploads or account.";

export const SITE_DESCRIPTION = HOME_DESCRIPTION;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://offline-text-editor.vercel.app"
).replace(/\/$/, "");

export function siteUrl(path = ""): string {
  return `${SITE_URL}${path ? `/${path.replace(/^\//, "")}` : ""}`;
}
